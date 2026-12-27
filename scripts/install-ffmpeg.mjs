// node scripts/install-ffmpeg.mjs [options]
// Downloads and installs official FFmpeg (Gyan.dev release essentials on Windows)
// into <project>/.tools/ffmpeg/bin/ with mandatory SHA256 verification and zero C-drive temp usage.
import { execFile, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createWriteStream, existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs, promisify } from 'node:util'

const execFileAsync = promisify(execFile)

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = resolve(SCRIPT_DIR, '..')
const TOOLS_DIR = join(PROJECT_ROOT, '.tools')
const TMP_DIR = join(TOOLS_DIR, '.tmp')
const INSTALL_DIR = join(TOOLS_DIR, 'ffmpeg')
const BIN_DIR = join(INSTALL_DIR, 'bin')
const META_PATH = join(INSTALL_DIR, 'install-meta.json')

const IS_WIN = process.platform === 'win32'
const FFMPEG_NAME = IS_WIN ? 'ffmpeg.exe' : 'ffmpeg'
const FFPROBE_NAME = IS_WIN ? 'ffprobe.exe' : 'ffprobe'
const FFMPEG_BIN = join(BIN_DIR, FFMPEG_NAME)
const FFPROBE_BIN = join(BIN_DIR, FFPROBE_NAME)

const DEFAULT_ZIP_URL = 'https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip'
const DEFAULT_SHA256_URL = 'https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip.sha256'
const SHA256_HEX_RE = /^[0-9a-f]{64}$/i

const USAGE = `Usage:
  node scripts/install-ffmpeg.mjs [options]

Options:
  --check               Check whether project-local FFmpeg in .tools/ffmpeg/bin/ is ready (offline)
  --force               Force re-download and overwrite existing .tools/ffmpeg/
  --url <zipUrl>        Override FFmpeg zip download URL (default: Gyan.dev release essentials)
  --sha256 <hex|url>    Override expected SHA256 digest (64-char hex) or checksum URL
  -h, --help            Show this help message

Paths:
  Install binaries: .tools/ffmpeg/bin/
  Install metadata: .tools/ffmpeg/install-meta.json
  Temp cache:       .tools/.tmp/ (deleted immediately after installation or failure)
`

function parseCliArgs() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      check: { type: 'boolean', default: false },
      force: { type: 'boolean', default: false },
      url: { type: 'string' },
      sha256: { type: 'string' },
      help: { type: 'boolean', short: 'h', default: false },
    },
  })

  if (values.help) {
    console.log(USAGE)
    process.exit(0)
  }

  if (positionals.length > 0) {
    console.error(USAGE)
    throw new Error(`Unexpected positional arguments: ${positionals.join(' ')}`)
  }

  if (values.check && values.force) {
    throw new Error('--check and --force cannot be used together.')
  }

  return values
}

function assertHttpUrl(raw, flagName) {
  let parsed
  try {
    parsed = new URL(raw)
  } catch {
    throw new Error(`Invalid URL for ${flagName}: ${raw}`)
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`${flagName} must use http or https protocol, got: ${parsed.protocol}`)
  }
  return parsed.toString()
}

function getBinaryVersionLine(binPath) {
  if (!existsSync(binPath)) return null
  try {
    const stdout = execFileSync(binPath, ['-version'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    })
    const firstLine = stdout.split(/\r?\n/).map(line => line.trim()).find(Boolean)
    return firstLine || 'unknown version'
  } catch {
    return null
  }
}

async function readInstallMeta() {
  if (!existsSync(META_PATH)) return null
  try {
    const raw = await readFile(META_PATH, 'utf8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

async function inspectInstallation() {
  const ffmpegVersion = getBinaryVersionLine(FFMPEG_BIN)
  const ffprobeVersion = getBinaryVersionLine(FFPROBE_BIN)
  const ready = Boolean(ffmpegVersion && ffprobeVersion)
  const meta = ready ? await readInstallMeta() : null
  return { ready, ffmpegVersion, ffprobeVersion, meta }
}

function printReadyStatus(status) {
  console.log(`FFmpeg ready: ${FFMPEG_BIN}`)
  console.log(`  ffmpeg:  ${status.ffmpegVersion}`)
  console.log(`  ffprobe: ${status.ffprobeVersion}`)
  if (status.meta?.installedAt) {
    console.log(`  installedAt: ${status.meta.installedAt}`)
  }
  if (status.meta?.actualSha256) {
    console.log(`  sha256:  ${status.meta.actualSha256}`)
  }
}

function parseSha256Text(text, expectedFileName) {
  const lines = text
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean)

  if (lines.length === 0) {
    throw new Error('Checksum file is empty.')
  }

  const ordered = expectedFileName
    ? [
      ...lines.filter(line => line.toLowerCase().includes(expectedFileName.toLowerCase())),
      ...lines.filter(line => !line.toLowerCase().includes(expectedFileName.toLowerCase())),
    ]
    : lines

  for (const line of ordered) {
    const match = /^([0-9a-f]{64})(?:[\s*]|$)/i.exec(line)
    if (match) return match[1].toLowerCase()
  }

  throw new Error(`Unable to parse a 64-character SHA256 digest from checksum response: ${lines[0]}`)
}

function buildDefaultSha256Url(zipUrl) {
  if (zipUrl === DEFAULT_ZIP_URL) return DEFAULT_SHA256_URL
  const parsed = new URL(zipUrl)
  parsed.pathname = `${parsed.pathname}.sha256`
  return parsed.toString()
}

async function resolveExpectedSha256(sha256Arg, zipUrl) {
  if (sha256Arg) {
    const trimmed = sha256Arg.trim()
    if (SHA256_HEX_RE.test(trimmed)) {
      return {
        expectedSha256: trimmed.toLowerCase(),
        sha256Source: 'cli:--sha256',
      }
    }
    if (/^https?:\/\//i.test(trimmed)) {
      const shaUrl = assertHttpUrl(trimmed, '--sha256')
      const digest = await fetchSha256FromUrl(shaUrl, zipUrl)
      return { expectedSha256: digest, sha256Source: shaUrl }
    }
    throw new Error('--sha256 must be a 64-character hex digest or an http(s) checksum URL.')
  }

  const defaultShaUrl = buildDefaultSha256Url(zipUrl)
  const digest = await fetchSha256FromUrl(defaultShaUrl, zipUrl)
  return { expectedSha256: digest, sha256Source: defaultShaUrl }
}

async function fetchSha256FromUrl(shaUrl, zipUrl) {
  console.log(`Fetching SHA256 checksum: ${shaUrl}`)
  const res = await fetch(shaUrl, { redirect: 'follow' })
  if (!res.ok) {
    throw new Error(
      `Failed to fetch SHA256 checksum (${res.status} ${res.statusText}) from ${shaUrl}. ` +
      'Provide a valid checksum via --sha256 <hex|url>.',
    )
  }
  const text = await res.text()
  let expectedFileName = ''
  try {
    expectedFileName = basename(new URL(zipUrl).pathname)
  } catch {
    expectedFileName = ''
  }
  return parseSha256Text(text, expectedFileName)
}

function formatMiB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`
}

async function downloadAndHash(zipUrl, zipPath) {
  console.log(`Downloading FFmpeg archive: ${zipUrl}`)
  const res = await fetch(zipUrl, { redirect: 'follow' })
  if (!res.ok) {
    throw new Error(`Failed to download FFmpeg archive (${res.status} ${res.statusText}) from ${zipUrl}`)
  }
  if (!res.body) {
    throw new Error(`Empty response body when downloading ${zipUrl}`)
  }

  const totalBytes = Number(res.headers.get('content-length') || 0)
  const hash = createHash('sha256')
  let downloadedBytes = 0
  let nextLogPercent = 20
  let nextLogBytes = 20 * 1024 * 1024

  const hasher = new Transform({
    transform(chunk, _encoding, callback) {
      hash.update(chunk)
      downloadedBytes += chunk.length
      if (totalBytes > 0) {
        const pct = Math.floor((downloadedBytes / totalBytes) * 100)
        if (pct >= nextLogPercent) {
          console.log(`  progress: ${pct}% (${formatMiB(downloadedBytes)} / ${formatMiB(totalBytes)})`)
          while (nextLogPercent <= pct) nextLogPercent += 20
        }
      } else if (downloadedBytes >= nextLogBytes) {
        console.log(`  downloaded: ${formatMiB(downloadedBytes)}`)
        nextLogBytes += 20 * 1024 * 1024
      }
      callback(null, chunk)
    },
  })

  await pipeline(Readable.fromWeb(res.body), hasher, createWriteStream(zipPath))

  const actualSha256 = hash.digest('hex').toLowerCase()
  console.log(`Download complete: ${formatMiB(downloadedBytes)}`)
  return {
    actualSha256,
    resolvedUrl: res.url || zipUrl,
  }
}

async function extractOnWindows(zipPath, binDir, tmpDir) {
  const psScript = [
    "$ErrorActionPreference = 'Stop'",
    'Add-Type -AssemblyName System.IO.Compression.FileSystem',
    '$zipPath = $env:FFMPEG_INSTALL_ZIP',
    '$binDir = $env:FFMPEG_INSTALL_BIN',
    '$zip = [System.IO.Compression.ZipFile]::OpenRead($zipPath)',
    'try {',
    '  $entries = @($zip.Entries | Where-Object { -not [string]::IsNullOrEmpty($_.Name) })',
    '  $extractMap = [ordered]@{}',
    "  $ffmpegEntry = $entries | Where-Object { ($_.FullName -replace '\\\\', '/') -match '(^|/)bin/ffmpeg\\.exe$' } | Select-Object -First 1",
    "  if (-not $ffmpegEntry) { $ffmpegEntry = $entries | Where-Object { $_.Name -ieq 'ffmpeg.exe' } | Select-Object -First 1 }",
    "  if (-not $ffmpegEntry) { throw 'ffmpeg.exe not found in archive.' }",
    "  $extractMap['ffmpeg.exe'] = $ffmpegEntry",
    "  $ffprobeEntry = $entries | Where-Object { ($_.FullName -replace '\\\\', '/') -match '(^|/)bin/ffprobe\\.exe$' } | Select-Object -First 1",
    "  if (-not $ffprobeEntry) { $ffprobeEntry = $entries | Where-Object { $_.Name -ieq 'ffprobe.exe' } | Select-Object -First 1 }",
    "  if (-not $ffprobeEntry) { throw 'ffprobe.exe not found in archive.' }",
    "  $extractMap['ffprobe.exe'] = $ffprobeEntry",
    "  $licenseEntry = $entries | Where-Object { $_.Name -ieq 'LICENSE' -or $_.Name -ieq 'LICENSE.txt' } | Sort-Object { ($_.FullName -replace '\\\\', '/').Split('/').Count } | Select-Object -First 1",
    "  if ($licenseEntry) { $extractMap['LICENSE'] = $licenseEntry }",
    '  $extracted = @()',
    '  foreach ($targetName in $extractMap.Keys) {',
    '    $entry = $extractMap[$targetName]',
    '    $destPath = Join-Path $binDir $targetName',
    '    $inStream = $entry.Open()',
    '    try {',
    '      $outStream = [System.IO.File]::Open($destPath, [System.IO.FileMode]::Create, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)',
    '      try {',
    '        $inStream.CopyTo($outStream)',
    '      } finally {',
    '        $outStream.Dispose()',
    '      }',
    '    } finally {',
    '      $inStream.Dispose()',
    '    }',
    '    $extracted += $targetName',
    '  }',
    "  [Console]::Out.WriteLine(($extracted -join ','))",
    '} finally {',
    '  $zip.Dispose()',
    '}',
  ].join('\n')

  const { stdout } = await execFileAsync(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-Command', psScript],
    {
      windowsHide: true,
      encoding: 'utf8',
      env: {
        ...process.env,
        TEMP: tmpDir,
        TMP: tmpDir,
        TMPDIR: tmpDir,
        FFMPEG_INSTALL_ZIP: zipPath,
        FFMPEG_INSTALL_BIN: binDir,
      },
    },
  )

  return stdout
    .trim()
    .split(',')
    .map(name => name.trim())
    .filter(Boolean)
}

function printNonWindowsGuidance() {
  console.error(
    `Automatic FFmpeg archive installation only supports Windows (win32); current platform is ${process.platform}.`,
  )
  console.error('Install FFmpeg manually using one of the following options:')
  console.error(`  1. Place executable "${FFMPEG_NAME}" and "${FFPROBE_NAME}" into: ${BIN_DIR}`)
  if (process.platform === 'darwin') {
    console.error('  2. Or install via Homebrew: brew install ffmpeg')
  } else {
    console.error('  2. Or install via your system package manager (e.g. apt install ffmpeg)')
  }
  console.error('  3. Or pass --ffmpeg <path> / set FFMPEG_PATH when running promo scripts.')
}

async function main() {
  const options = parseCliArgs()
  const existing = await inspectInstallation()

  if (options.check) {
    if (existing.ready) {
      printReadyStatus(existing)
      process.exit(0)
    }
    console.error(`Project-local FFmpeg is not installed or not runnable in ${BIN_DIR}.`)
    if (!existsSync(FFMPEG_BIN)) console.error(`  missing: ${FFMPEG_BIN}`)
    if (!existsSync(FFPROBE_BIN)) console.error(`  missing: ${FFPROBE_BIN}`)
    console.error('Run "node scripts/install-ffmpeg.mjs" to install.')
    process.exit(1)
  }

  if (!options.force && existing.ready) {
    printReadyStatus(existing)
    process.exit(0)
  }

  if (!IS_WIN) {
    printNonWindowsGuidance()
    process.exit(1)
  }

  const zipUrl = options.url ? assertHttpUrl(options.url, '--url') : DEFAULT_ZIP_URL
  const { expectedSha256, sha256Source } = await resolveExpectedSha256(options.sha256, zipUrl)
  console.log(`Expected SHA256: ${expectedSha256}`)

  await mkdir(TMP_DIR, { recursive: true })
  const zipPath = join(TMP_DIR, `ffmpeg-${process.pid}-${Date.now()}.zip`)

  try {
    const { actualSha256, resolvedUrl } = await downloadAndHash(zipUrl, zipPath)
    console.log(`Actual SHA256:   ${actualSha256}`)

    if (actualSha256 !== expectedSha256) {
      await rm(zipPath, { force: true })
      await rm(TMP_DIR, { recursive: true, force: true })
      throw new Error(
        `SHA256 verification failed! Archive deleted without extraction.\n` +
        `  expected: ${expectedSha256}\n` +
        `  actual:   ${actualSha256}`,
      )
    }

    console.log('SHA256 verified. Extracting binaries to project-local directory...')
    if (options.force) {
      await rm(INSTALL_DIR, { recursive: true, force: true })
    }
    await mkdir(BIN_DIR, { recursive: true })

    const extractedFiles = await extractOnWindows(zipPath, BIN_DIR, TMP_DIR)
    const ffmpegVersion = getBinaryVersionLine(FFMPEG_BIN)
    const ffprobeVersion = getBinaryVersionLine(FFPROBE_BIN)
    if (!ffmpegVersion || !ffprobeVersion) {
      throw new Error(`Extracted binaries failed self-check in ${BIN_DIR}.`)
    }

    const meta = {
      sourceUrl: zipUrl,
      ...(resolvedUrl && resolvedUrl !== zipUrl ? { resolvedUrl } : {}),
      sha256Source,
      expectedSha256,
      actualSha256,
      installedAt: new Date().toISOString(),
      platform: process.platform,
      arch: process.arch,
      ffmpegVersion,
      ffprobeVersion,
      files: extractedFiles,
    }
    await writeFile(META_PATH, `${JSON.stringify(meta, null, 2)}\n`, 'utf8')

    console.log(`FFmpeg installed successfully into ${BIN_DIR}`)
    console.log(`  ffmpeg:  ${ffmpegVersion}`)
    console.log(`  ffprobe: ${ffprobeVersion}`)
    console.log(`  meta:    ${META_PATH}`)
  } finally {
    await rm(TMP_DIR, { recursive: true, force: true })
  }
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exit(1)
})

// node scripts/render-robot-figures.mjs
// Render female (穗序) and male (衡尺) substitute robot minifigures from
// multiple review angles and close-ups, compositing overview & close-up sheets.
import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const project = fileURLToPath(new URL('../', import.meta.url))
const brainDir = 'C:/Users/eb231/.gemini/antigravity/brain/36d1a9c0-4eaf-4798-ac8a-02202d20630c'
const output = join(brainDir, 'scratch/robot-figures')
const { build } = createRequire(import.meta.resolve('vite'))('esbuild')

const OVERVIEW_CELL_W = 800
const OVERVIEW_CELL_H = 640
const OVERVIEW_TITLE_H = 48
const OVERVIEW_IMG_H = OVERVIEW_CELL_H - OVERVIEW_TITLE_H

const CLOSEUP_CELL_W = 900
const CLOSEUP_CELL_H = 720
const CLOSEUP_TITLE_H = 52
const CLOSEUP_IMG_H = CLOSEUP_CELL_H - CLOSEUP_TITLE_H

const OVERVIEW_VIEWS = [
  {
    file: '01-front.png',
    title: '1. 正面全景 · 女版(穗序) / 男版(衡尺)',
    yaw: 0,
    pitch: 10,
    mode: 'pair',
    animated: false,
    fill: 0.84,
  },
  {
    file: '02-front-left.png',
    title: '2. 前左 3/4 · 麻花辫/种子袋/右颈灯点',
    yaw: -38,
    pitch: 16,
    mode: 'pair',
    animated: false,
    fill: 0.84,
  },
  {
    file: '03-front-right.png',
    title: '3. 前右 3/4 · 呆毛/围裙/耳麦/工具袋',
    yaw: 38,
    pitch: 16,
    mode: 'pair',
    animated: false,
    fill: 0.84,
  },
  {
    file: '04-rear-34.png',
    title: '4. 背面 3/4 · 后脑发型与背带/裙褶',
    yaw: 152,
    pitch: 18,
    mode: 'pair',
    animated: false,
    fill: 0.84,
  },
  {
    file: '05-action-pose.png',
    title: '5. 动态测试 · 行走步态与招手避让',
    yaw: 22,
    pitch: 14,
    mode: 'pair',
    animated: true,
    fill: 0.82,
  },
  {
    file: '06-scale-compare.png',
    title: '6. 风格与身高对照 · 农田女 / 穗序 / 衡尺 / 研发男',
    yaw: 16,
    pitch: 12,
    mode: 'lineup',
    animated: false,
    fill: 0.88,
  },
]

const CLOSEUP_VIEWS = [
  {
    file: 'closeup-female.png',
    title: '女版(穗序) · 近景半身特写（前左 3/4）',
    yaw: -24,
    pitch: 10,
    mode: 'closeup-female',
    focusMinY: 1.0,
    focusMaxY: 3.35,
  },
  {
    file: 'closeup-male.png',
    title: '男版(衡尺) · 近景半身特写（前右 3/4）',
    yaw: 24,
    pitch: 10,
    mode: 'closeup-male',
    focusMinY: 1.0,
    focusMaxY: 3.35,
  },
]

const RAINWEAR_VIEWS = [
  {
    file: 'rain-01-front.png',
    title: '1. 雨衣正面 · 女版(穗序) / 男版(衡尺)',
    yaw: 0,
    pitch: 10,
    mode: 'pair',
    rain: true,
    fill: 0.84,
  },
  {
    file: 'rain-02-front-left.png',
    title: '2. 雨衣前左 3/4 · 检查雨帽侧壁与耳麦',
    yaw: -42,
    pitch: 14,
    mode: 'pair',
    rain: true,
    fill: 0.84,
  },
  {
    file: 'rain-03-front-right.png',
    title: '3. 雨衣前右 3/4 · 检查雨帽侧壁与颊灯',
    yaw: 42,
    pitch: 14,
    mode: 'pair',
    rain: true,
    fill: 0.84,
  },
  {
    file: 'rain-04-lineup.png',
    title: '4. 雨衣对照 · 农田女 / 穗序 / 衡尺 / 研发男',
    yaw: 18,
    pitch: 12,
    mode: 'lineup',
    rain: true,
    fill: 0.88,
  },
]

const png = dataUrl => Buffer.from(dataUrl.split(',')[1], 'base64')

const bundle = await build({
  stdin: {
    resolveDir: project,
    contents: `
      import * as T from 'three'
      import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
      import { citizen } from './src/harbor/citizens.ts'
      import { skylight } from './src/harbor/daylight.ts'
      globalThis.robotStudio = (${studio.toString()})(T, RoundedBoxGeometry, citizen, skylight)
    `,
  },
  bundle: true,
  write: false,
  format: 'iife',
})

await mkdir(output, { recursive: true })

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})

try {
  const page = await browser.newPage({ offline: true })
  page.on('pageerror', error => console.error(error))
  page.on('console', message => {
    if (message.type() === 'error') console.error(message.text())
  })
  await page.addScriptTag({ content: bundle.outputFiles[0].text })

  const overviewRendered = []
  for (const view of OVERVIEW_VIEWS) {
    const dataUrl = await page.evaluate(
      spec => window.robotStudio.render(spec),
      { ...view, width: OVERVIEW_CELL_W * 2, height: OVERVIEW_IMG_H * 2 },
    )
    const buffer = png(dataUrl)
    const file = join(output, view.file)
    await writeFile(file, buffer)
    console.log(file)
    overviewRendered.push({ view, buffer })
  }

  const closeupRendered = []
  for (const view of CLOSEUP_VIEWS) {
    const dataUrl = await page.evaluate(
      spec => window.robotStudio.render(spec),
      { ...view, width: CLOSEUP_CELL_W * 2, height: CLOSEUP_IMG_H * 2 },
    )
    const buffer = png(dataUrl)
    const file = join(output, view.file)
    await writeFile(file, buffer)
    console.log(file)
    closeupRendered.push({ view, buffer })
  }

  const rainwearRendered = []
  for (const view of RAINWEAR_VIEWS) {
    const dataUrl = await page.evaluate(
      spec => window.robotStudio.render(spec),
      { ...view, width: OVERVIEW_CELL_W * 2, height: OVERVIEW_IMG_H * 2 },
    )
    const buffer = png(dataUrl)
    const file = join(output, view.file)
    await writeFile(file, buffer)
    console.log(file)
    rainwearRendered.push({ view, buffer })
  }

  await page.evaluate(() => window.robotStudio.dispose())

  const overviewFile = join(output, 'robot-figures-overview.png')
  await composeGrid(page, overviewRendered, {
    cols: 3,
    rows: 2,
    cellW: OVERVIEW_CELL_W,
    cellH: OVERVIEW_CELL_H,
    titleH: OVERVIEW_TITLE_H,
    fontSize: 22,
    outFile: overviewFile,
  })
  await copyFile(overviewFile, join(brainDir, 'robot-figures-overview.png'))
  console.log(join(brainDir, 'robot-figures-overview.png'))

  const closeupFile = join(output, 'robot-figures-closeup.png')
  await composeGrid(page, closeupRendered, {
    cols: 2,
    rows: 1,
    cellW: CLOSEUP_CELL_W,
    cellH: CLOSEUP_CELL_H,
    titleH: CLOSEUP_TITLE_H,
    fontSize: 24,
    outFile: closeupFile,
  })
  await copyFile(closeupFile, join(brainDir, 'robot-figures-closeup.png'))
  console.log(join(brainDir, 'robot-figures-closeup.png'))

  const rainwearFile = join(output, 'robot-figures-rainwear.png')
  await composeGrid(page, rainwearRendered, {
    cols: 2,
    rows: 2,
    cellW: OVERVIEW_CELL_W,
    cellH: OVERVIEW_CELL_H,
    titleH: OVERVIEW_TITLE_H,
    fontSize: 22,
    outFile: rainwearFile,
  })
  await copyFile(rainwearFile, join(brainDir, 'robot-figures-rainwear.png'))
  console.log(join(brainDir, 'robot-figures-rainwear.png'))
} finally {
  await browser.close()
}

async function composeGrid(page, rendered, { cols, rows, cellW, cellH, titleH, fontSize, outFile }) {
  const width = cols * cellW
  const height = rows * cellH
  const imgH = cellH - titleH

  const backdropUrl = await page.evaluate(
    spec => {
      const { cols, cellW, cellH, titleH, width, height, fontSize, titles } = spec
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')

      ctx.fillStyle = '#ece9e2'
      ctx.fillRect(0, 0, width, height)

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `700 ${fontSize}px "Noto Sans SC", "Microsoft YaHei", sans-serif`

      titles.forEach((title, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        const left = col * cellW
        const top = row * cellH

        ctx.fillStyle = '#e2ddd2'
        ctx.fillRect(left, top, cellW, titleH)

        ctx.fillStyle = '#24312b'
        ctx.fillText(title, left + cellW / 2, top + titleH / 2 + 1)

        ctx.fillStyle = '#ccc5b8'
        ctx.fillRect(left, top + titleH - 1, cellW, 1)
      })

      return canvas.toDataURL('image/png')
    },
    { cols, cellW, cellH, titleH, width, height, fontSize, titles: rendered.map(r => r.view.title) },
  )

  const tiles = []
  for (const [i, item] of rendered.entries()) {
    const col = i % cols
    const row = Math.floor(i / cols)
    tiles.push({
      input: await sharp(item.buffer)
        .resize(cellW, imgH, { kernel: sharp.kernel.lanczos3 })
        .png()
        .toBuffer(),
      left: col * cellW,
      top: row * cellH + titleH,
    })
  }

  // Draw crisp 2px grid borders over the composited sheet so every panel is clearly separated.
  const borderOverlayUrl = await page.evaluate(
    ({ cols, rows, cellW, cellH, width, height }) => {
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.strokeStyle = '#c8c1b3'
      ctx.lineWidth = 2
      for (let c = 1; c < cols; c++) {
        ctx.beginPath()
        ctx.moveTo(c * cellW, 0)
        ctx.lineTo(c * cellW, height)
        ctx.stroke()
      }
      for (let r = 1; r < rows; r++) {
        ctx.beginPath()
        ctx.moveTo(0, r * cellH)
        ctx.lineTo(width, r * cellH)
        ctx.stroke()
      }
      ctx.strokeRect(1, 1, width - 2, height - 2)
      return canvas.toDataURL('image/png')
    },
    { cols, rows, cellW, cellH, width, height },
  )

  tiles.push({ input: png(borderOverlayUrl), left: 0, top: 0 })

  await sharp(png(backdropUrl)).composite(tiles).png().toFile(outFile)
  console.log(outFile)
}

function studio(T, RoundedBoxGeometry, citizen, skylight) {
  const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap

  const scene = new T.Scene()
  scene.background = new T.Color(0xece9e2)

  const envTarget = skylight(renderer)
  scene.environment = envTarget.texture
  scene.environmentIntensity = 0.56

  const sky = new T.HemisphereLight(0xfffdf8, 0xb8c0cc, 0.92)
  const key = new T.DirectionalLight(0xfff3de, 2.35)
  const fill = new T.DirectionalLight(0xdbe8f8, 0.78)
  const rim = new T.DirectionalLight(0xfff8eb, 0.52)

  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -5.5, right: 5.5, bottom: -5.5, top: 5.5, near: 1, far: 30 })
  key.shadow.camera.updateProjectionMatrix()
  Object.assign(key.shadow, { radius: 2.5, normalBias: 0.012, bias: -0.0002 })

  scene.add(sky, key, fill, rim)

  // Clean warm light studio platforms (pair / lineup / closeup) resting flush at y = 0.
  const plinthMat = new T.MeshStandardMaterial({ color: 0xe6e1d7, roughness: 0.86, metalness: 0 })
  const floorShadowMat = new T.ShadowMaterial({ color: 0x5c574d, opacity: 0.14 })
  const floorGeo = new T.PlaneGeometry(60, 60)
  const floor = new T.Mesh(floorGeo, floorShadowMat)
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.162
  floor.receiveShadow = true
  scene.add(floor)

  const makePlinth = (w, d) => {
    const geo = new RoundedBoxGeometry(w, 0.16, d, 3, 0.055)
    const mesh = new T.Mesh(geo, plinthMat)
    mesh.position.y = -0.08
    mesh.receiveShadow = true
    mesh.castShadow = true
    scene.add(mesh)
    return { mesh, geo }
  }
  const plinthPair = makePlinth(4.6, 2.4)
  const plinthLineup = makePlinth(7.8, 2.4)
  const plinthSingle = makePlinth(2.3, 2.1)

  const robotF = citizen('robot', 'female')
  const robotM = citizen('robot', 'male')
  const fieldF = citizen('field', 'female')
  const researchM = citizen('research', 'male')
  const allFigures = [robotF, robotM, fieldF, researchM]
  for (const fig of allFigures) scene.add(fig.group)

  function aimLights(yawDeg) {
    // Keep key light ~34 deg to the viewer's front-right and high so front, 3/4,
    // and rear views all receive soft dimensional modeling without dark backfaces.
    const base = T.MathUtils.degToRad(yawDeg)
    const keyAng = base + T.MathUtils.degToRad(34)
    const fillAng = base - T.MathUtils.degToRad(58)
    const rimAng = base + T.MathUtils.degToRad(165)

    key.position.set(Math.sin(keyAng) * 9.5, 11.5, Math.cos(keyAng) * 9.5)
    fill.position.set(Math.sin(fillAng) * 9.0, 5.5, Math.cos(fillAng) * 9.0)
    rim.position.set(Math.sin(rimAng) * 8.5, 7.5, Math.cos(rimAng) * 8.5)
  }

  function computeWorldBounds(roots) {
    const box = new T.Box3()
    const point = new T.Vector3()
    const mat = new T.Matrix4()
    for (const root of roots) {
      if (!root.visible) continue
      root.updateMatrixWorld(true)
      root.traverseVisible(obj => {
        if (!obj.isMesh) return
        const pos = obj.geometry?.attributes?.position
        if (!pos || pos.count === 0) return
        if (obj.isSkinnedMesh) {
          if (obj.skeleton) obj.skeleton.update()
          mat.copy(obj.matrixWorld)
          const useSkinned = typeof obj.getVertexPosition === 'function'
          for (let i = 0; i < pos.count; i++) {
            if (useSkinned) obj.getVertexPosition(i, point)
            else point.fromBufferAttribute(pos, i)
            box.expandByPoint(point.applyMatrix4(mat))
          }
        } else {
          mat.copy(obj.matrixWorld)
          for (let i = 0; i < pos.count; i++) {
            box.expandByPoint(point.fromBufferAttribute(pos, i).applyMatrix4(mat))
          }
        }
      })
    }
    return box
  }

  function framePerspective(yawDeg, pitchDeg, width, height, roots, fill = 0.84) {
    const fov = 26
    const aspect = width / height
    const camera = new T.PerspectiveCamera(fov, aspect, 0.1, 120)
    const worldBounds = computeWorldBounds(roots)
    const target = worldBounds.getCenter(new T.Vector3())

    const yaw = T.MathUtils.degToRad(yawDeg)
    const phi = T.MathUtils.degToRad(90 - pitchDeg)
    const dir = new T.Vector3().setFromSphericalCoords(1, phi, yaw)

    // Measure tight projected extent in camera basis to place camera at exact distance.
    camera.position.copy(target).addScaledVector(dir, 20)
    camera.lookAt(target)
    camera.updateMatrixWorld(true)

    const viewBounds = new T.Box3()
    const point = new T.Vector3()
    const mat = new T.Matrix4()
    for (const root of roots) {
      if (!root.visible) continue
      root.updateMatrixWorld(true)
      root.traverseVisible(obj => {
        if (!obj.isMesh) return
        const pos = obj.geometry?.attributes?.position
        if (!pos || pos.count === 0) return
        if (obj.isSkinnedMesh) {
          if (obj.skeleton) obj.skeleton.update()
          mat.multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld)
          const useSkinned = typeof obj.getVertexPosition === 'function'
          for (let i = 0; i < pos.count; i++) {
            if (useSkinned) obj.getVertexPosition(i, point)
            else point.fromBufferAttribute(pos, i)
            viewBounds.expandByPoint(point.applyMatrix4(mat))
          }
        } else {
          mat.multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld)
          for (let i = 0; i < pos.count; i++) {
            viewBounds.expandByPoint(point.fromBufferAttribute(pos, i).applyMatrix4(mat))
          }
        }
      })
    }

    const size = viewBounds.getSize(new T.Vector3())
    const halfFovRad = T.MathUtils.degToRad(fov / 2)
    const tanV = Math.tan(halfFovRad)
    const tanH = tanV * aspect
    const distV = (size.y / 2) / (tanV * fill)
    const distH = (size.x / 2) / (tanH * fill)
    const distance = Math.max(distV, distH) + size.z * 0.45

    // Recenter slightly using view-space center offset so framing is visually balanced.
    const viewCenter = viewBounds.getCenter(new T.Vector3())
    const right = new T.Vector3().setFromMatrixColumn(camera.matrixWorld, 0)
    const up = new T.Vector3().setFromMatrixColumn(camera.matrixWorld, 1)
    target.addScaledVector(right, viewCenter.x).addScaledVector(up, viewCenter.y)

    camera.position.copy(target).addScaledVector(dir, distance)
    camera.lookAt(target)
    camera.updateMatrixWorld(true)
    return camera
  }

  function frameCloseup(yawDeg, pitchDeg, width, height, minY, maxY) {
    const fov = 24
    const aspect = width / height
    const camera = new T.PerspectiveCamera(fov, aspect, 0.1, 80)
    const midY = (minY + maxY) * 0.5
    const spanY = maxY - minY
    const target = new T.Vector3(0, midY, 0.04)

    const yaw = T.MathUtils.degToRad(yawDeg)
    const phi = T.MathUtils.degToRad(90 - pitchDeg)
    const dir = new T.Vector3().setFromSphericalCoords(1, phi, yaw)

    const tanV = Math.tan(T.MathUtils.degToRad(fov / 2))
    const fill = 0.86
    const distance = (spanY / 2) / (tanV * fill) + 0.55

    camera.position.copy(target).addScaledVector(dir, distance)
    camera.lookAt(target)
    camera.updateMatrixWorld(true)
    return camera
  }

  function render(spec) {
    renderer.setSize(spec.width, spec.height, false)
    aimLights(spec.yaw)

    const rain = Boolean(spec.rain)
    for (const fig of allFigures) {
      fig.group.visible = false
      fig.group.position.set(0, 0, 0)
      fig.group.rotation.set(0, 0, 0)
      fig.pose(0, 0, 0, rain)
    }
    plinthPair.mesh.visible = false
    plinthLineup.mesh.visible = false
    plinthSingle.mesh.visible = false

    let camera
    if (spec.mode === 'pair') {
      plinthPair.mesh.visible = true
      robotF.group.visible = true
      robotM.group.visible = true
      robotF.group.position.set(-1.15, 0, 0)
      robotM.group.position.set(1.15, 0, 0)
      if (spec.animated) {
        robotF.pose(0.8, 0.48, 1, rain, undefined, 'wave', 0.45)
        robotM.pose(0.8, 1.05, 1, rain)
      }
      camera = framePerspective(
        spec.yaw,
        spec.pitch,
        spec.width,
        spec.height,
        [robotF.group, robotM.group, plinthPair.mesh],
        spec.fill ?? 0.84,
      )
    } else if (spec.mode === 'lineup') {
      plinthLineup.mesh.visible = true
      fieldF.group.visible = true
      robotF.group.visible = true
      robotM.group.visible = true
      researchM.group.visible = true
      fieldF.group.position.set(-2.7, 0, 0)
      robotF.group.position.set(-0.9, 0, 0)
      robotM.group.position.set(0.9, 0, 0)
      researchM.group.position.set(2.7, 0, 0)
      camera = framePerspective(
        spec.yaw,
        spec.pitch,
        spec.width,
        spec.height,
        [fieldF.group, robotF.group, robotM.group, researchM.group, plinthLineup.mesh],
        spec.fill ?? 0.88,
      )
    } else if (spec.mode === 'closeup-female') {
      plinthSingle.mesh.visible = true
      robotF.group.visible = true
      camera = frameCloseup(spec.yaw, spec.pitch, spec.width, spec.height, spec.focusMinY, spec.focusMaxY)
    } else if (spec.mode === 'closeup-male') {
      plinthSingle.mesh.visible = true
      robotM.group.visible = true
      camera = frameCloseup(spec.yaw, spec.pitch, spec.width, spec.height, spec.focusMinY, spec.focusMaxY)
    }

    renderer.render(scene, camera)
    return renderer.domElement.toDataURL('image/png')
  }

  function dispose() {
    for (const fig of allFigures) fig.dispose()
    plinthPair.geo.dispose()
    plinthLineup.geo.dispose()
    plinthSingle.geo.dispose()
    plinthMat.dispose()
    floorGeo.dispose()
    floorShadowMat.dispose()
    envTarget.dispose()
    renderer.dispose()
  }

  return { render, dispose }
}

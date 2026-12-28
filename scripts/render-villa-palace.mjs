// node scripts/render-villa-palace.mjs
// Render the royal dome single-story garden villa from 6 review angles on an offscreen WebGL canvas
// and composite a 3x2 labeled overview sheet into assets/plot/reviews/villa-palace/.
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const project = fileURLToPath(new URL('../', import.meta.url))
const output = join(project, 'assets/plot/reviews/villa-palace')
const { build } = createRequire(import.meta.resolve('vite'))('esbuild')

const VIEWS = [
  {
    file: 'front-right.png',
    title: '1. 前右 3/4 · 皇家穹顶与对称喷泉花园',
    yaw: 36,
    pitch: 25,
    doorOpen: 0,
    showVisitor: false,
    mode: 'day',
    keyPos: [10, 16, 13],
    rimPos: [-14, 12, -16],
  },
  {
    file: 'door-open-scale.png',
    title: '2. 双门内开 · 人物穿廊入户与红毯门厅',
    yaw: 15,
    pitch: 12,
    doorOpen: 1,
    showVisitor: true,
    mode: 'day',
    keyPos: [7, 15, 14],
    rimPos: [-12, 10, -14],
  },
  {
    file: 'front-left.png',
    title: '3. 前左 3/4 · 列柱门廊、山花徽章与左喷泉',
    yaw: -36,
    pitch: 25,
    doorOpen: 0,
    showVisitor: false,
    mode: 'day',
    keyPos: [-10, 16, 13],
    rimPos: [14, 12, -16],
  },
  {
    file: 'rear-left.png',
    title: '4. 后左 3/4 · 露台栏杆、金爵与后帕拉第奥立面',
    yaw: -142,
    pitch: 25,
    doorOpen: 0,
    showVisitor: false,
    mode: 'day',
    keyPos: [-10, 16, -13],
    rimPos: [14, 12, 16],
  },
  {
    file: 'side-elevation.png',
    title: '5. 正侧微俯 · 一层比例、三联拱窗与穹顶轮廓',
    yaw: 90,
    pitch: 10,
    doorOpen: 0,
    showVisitor: false,
    mode: 'day',
    keyPos: [14, 15, 9],
    rimPos: [-14, 12, -10],
  },
  {
    file: 'night-glow.png',
    title: '6. 黄昏夜景 · 穹顶鼓座、列柱宫灯与门庭暖光',
    yaw: 36,
    pitch: 25,
    doorOpen: 0,
    showVisitor: false,
    mode: 'night',
    keyPos: [9, 16, 12],
    rimPos: [-14, 13, -15],
  },
]

const png = dataUrl => Buffer.from(dataUrl.split(',')[1], 'base64')

// Use Vite's esbuild dependency so rendering stays completely self-contained
// without launching a dev server or emitting temporary bundle files.
const bundle = await build({
  stdin: {
    resolveDir: project,
    contents: `
      import * as T from 'three'
      import { villaPalace } from './src/harbor/villa-palace.ts'
      import { skylight } from './src/harbor/daylight.ts'
      import { lightLines } from './src/harbor/line-light.ts'
      import { waterUniforms } from './src/harbor/water.ts'
      import { visitorModel } from './src/harbor/visitor-model.ts'
      globalThis.villaPalaceStudio = (${studio.toString()})(T, villaPalace, skylight, lightLines, waterUniforms, visitorModel)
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

  const rendered = []
  for (const view of VIEWS) {
    const dataUrl = await page.evaluate(spec => window.villaPalaceStudio.render(spec), view)
    const buffer = png(dataUrl)
    const file = join(output, view.file)
    await writeFile(file, buffer)
    console.log(file)
    rendered.push({ view, buffer })
  }

  await page.evaluate(() => window.villaPalaceStudio.dispose())
  await composeOverview(page, rendered)
} finally {
  await browser.close()
}

// Chrome shapes CJK labels cleanly; sharp downsamples and composites the 3x2 grid.
async function composeOverview(page, rendered) {
  const cols = 3
  const rows = 2
  const cellW = 800
  const cellH = 600
  const margin = 40
  const gapX = 28
  const gapY = 28
  const headerH = 92
  const captionH = 52
  const width = margin * 2 + cols * cellW + (cols - 1) * gapX
  const height = headerH + rows * (cellH + captionH) + (rows - 1) * gapY + margin

  const layout = {
    cols,
    cellW,
    cellH,
    margin,
    gapX,
    gapY,
    headerH,
    captionH,
    width,
    height,
    sheetTitle: '一层皇家穹顶花园别墅 · 多视角静态渲染总览',
    captions: rendered.map(item => item.view.title),
  }

  const backdropUrl = await page.evaluate(spec => {
    const { cols, cellW, cellH, margin, gapX, gapY, headerH, captionH, width, height, sheetTitle, captions } = spec
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')

    ctx.fillStyle = '#f7f5ef'
    ctx.fillRect(0, 0, width, height)

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '700 36px "Noto Sans SC", "Microsoft YaHei", sans-serif'
    const titleWidth = ctx.measureText(sheetTitle).width
    const lineGap = 28
    const lineLeftEnd = width / 2 - titleWidth / 2 - lineGap
    const lineRightStart = width / 2 + titleWidth / 2 + lineGap
    ctx.fillStyle = '#d3cfc3'
    ctx.fillRect(margin, headerH / 2, Math.max(0, lineLeftEnd - margin), 2)
    ctx.fillRect(lineRightStart, headerH / 2, Math.max(0, width - margin - lineRightStart), 2)
    ctx.fillStyle = '#263a2e'
    ctx.fillText(sheetTitle, width / 2, headerH / 2 + 1)

    ctx.font = '600 25px "Noto Sans SC", "Microsoft YaHei", sans-serif'
    captions.forEach((caption, i) => {
      const col = i % cols
      const row = Math.floor(i / cols)
      const left = margin + col * (cellW + gapX)
      const top = headerH + row * (cellH + captionH + gapY)

      ctx.fillStyle = '#ffffff'
      ctx.fillRect(left - 1, top - 1, cellW + 2, cellH + captionH + 2)
      ctx.strokeStyle = '#d7d3c8'
      ctx.lineWidth = 2
      ctx.strokeRect(left - 1, top - 1, cellW + 2, cellH + captionH + 2)

      ctx.fillStyle = '#2c4234'
      ctx.fillText(caption, left + cellW / 2, top + cellH + captionH / 2 + 1)
    })

    return canvas.toDataURL('image/png')
  }, layout)

  const tiles = []
  for (const [i, item] of rendered.entries()) {
    const col = i % cols
    const row = Math.floor(i / cols)
    tiles.push({
      input: await sharp(item.buffer).resize(cellW, cellH).png().toBuffer(),
      left: margin + col * (cellW + gapX),
      top: headerH + row * (cellH + captionH + gapY),
    })
  }

  const overviewFile = join(output, 'overview.png')
  await sharp(png(backdropUrl)).composite(tiles).png().toFile(overviewFile)
  console.log(overviewFile)
}

function studio(T, villaPalace, skylight, lightLines, waterUniforms, visitorModel) {
  const width = 1200
  const height = 900
  const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
  renderer.setSize(width, height, false)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap

  const scene = new T.Scene()
  scene.background = new T.Color(0xf1f5f8)
  const envTarget = skylight(renderer)
  scene.environment = envTarget.texture
  scene.environmentIntensity = 0.68

  const sky = new T.HemisphereLight(0xfffdf9, 0xa9b7de, 1.03)
  const key = new T.DirectionalLight(0xfff1d3, 2.73)
  const rim = new T.DirectionalLight(0xb8ddff, 0.52)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -10, right: 10, bottom: -10, top: 10, near: 1, far: 45 })
  key.shadow.camera.updateProjectionMatrix()
  Object.assign(key.shadow, { radius: 2.2, normalBias: 0.015, bias: -0.0002 })

  const floorMat = new T.ShadowMaterial({ color: 0x425670, opacity: 0.24 })
  const floorGeo = new T.PlaneGeometry(100, 100)
  const floor = new T.Mesh(floorGeo, floorMat)
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.142
  floor.receiveShadow = true
  scene.add(sky, key, rim, floor)

  const house = villaPalace('map')
  house.setDoorOpen(0)

  const visitor = visitorModel(7)
  visitor.update(0, false, 0, 1, 0)
  visitor.root.position.set(0, 0, 1.95)
  visitor.root.rotation.y = Math.PI * 0.84
  visitor.root.visible = false

  const baseplate = createGrassBaseplate(house.root)
  scene.add(baseplate.root, house.root, visitor.root)

  function createGrassBaseplate(buildingRoot) {
    const root = new T.Group()
    root.name = 'grass-baseplate-7x7'

    // Paint a crisp 7x7 brick-style grass plate texture with subtle outer 1-stud margin and grid lines.
    const texSize = 1024
    const canvas = document.createElement('canvas')
    canvas.width = texSize
    canvas.height = texSize
    const ctx = canvas.getContext('2d')
    const cell = texSize / 7

    ctx.fillStyle = '#8cc067'
    ctx.fillRect(0, 0, texSize, texSize)
    ctx.fillStyle = '#7fb35b'
    ctx.fillRect(cell, cell, cell * 5, cell * 5)

    // Deterministic light grass grain so the pad reads naturally without visual noise.
    let seed = 20261221
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 0xffffffff
    }
    for (let i = 0; i < 650; i++) {
      const gx = rand() * texSize
      const gy = rand() * texSize
      const r = 2 + rand() * 5
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 224, 0.045)' : 'rgba(34, 64, 24, 0.04)'
      ctx.beginPath()
      ctx.arc(gx, gy, r, 0, Math.PI * 2)
      ctx.fill()
    }

    // Subtle 1-stud grid seams and stud rings across all 7x7 cells.
    ctx.strokeStyle = 'rgba(42, 74, 31, 0.24)'
    ctx.lineWidth = 2
    for (let i = 1; i < 7; i++) {
      const p = i * cell
      ctx.beginPath()
      ctx.moveTo(p, 0)
      ctx.lineTo(p, texSize)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, p)
      ctx.lineTo(texSize, p)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(42, 74, 31, 0.34)'
    ctx.lineWidth = 4
    ctx.strokeRect(2, 2, texSize - 4, texSize - 4)

    for (let ix = 0; ix < 7; ix++) {
      for (let iz = 0; iz < 7; iz++) {
        const cx = (ix + 0.5) * cell
        const cy = (iz + 0.5) * cell
        const radius = cell * 0.26
        ctx.strokeStyle = 'rgba(255, 255, 232, 0.16)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(cx - 1, cy - 1, radius, 0, Math.PI * 2)
        ctx.stroke()
        ctx.strokeStyle = 'rgba(36, 66, 26, 0.14)'
        ctx.beginPath()
        ctx.arc(cx + 1, cy + 1, radius, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    const topTex = new T.CanvasTexture(canvas)
    topTex.colorSpace = T.SRGBColorSpace
    topTex.anisotropy = 8

    const topMat = new T.MeshStandardMaterial({ map: topTex, roughness: 0.86, metalness: 0 })
    const sideMat = new T.MeshStandardMaterial({ color: 0x6b9b4d, roughness: 0.84, metalness: 0 })
    const bottomMat = new T.MeshStandardMaterial({ color: 0x557b3d, roughness: 0.9, metalness: 0 })
    const slabGeo = new T.BoxGeometry(7, 0.14, 7)
    const slab = new T.Mesh(slabGeo, [sideMat, sideMat, topMat, bottomMat, sideMat, sideMat])
    slab.position.y = -0.07
    slab.receiveShadow = true
    slab.castShadow = true
    root.add(slab)

    // Add low-profile 3D brick-style studs on exposed grass cells not covered by ground-level villa bricks.
    const occupied = collectGroundOccupied(buildingRoot)
    const studCells = []
    for (let ix = -3; ix <= 3; ix++) {
      for (let iz = -3; iz <= 3; iz++) {
        if (!occupied.has(`${ix},${iz}`)) studCells.push([ix, iz])
      }
    }

    const studGeo = new T.CylinderGeometry(0.25, 0.26, 0.038, 16)
    const studMat = new T.MeshStandardMaterial({ color: 0x8bc067, roughness: 0.82, metalness: 0 })
    const studs = new T.InstancedMesh(studGeo, studMat, Math.max(1, studCells.length))
    studs.count = studCells.length
    studs.receiveShadow = true
    studs.castShadow = false
    root.add(studs)

    const dummy = new T.Object3D()
    function setVisitorVisible(visible) {
      for (let i = 0; i < studCells.length; i++) {
        const [ix, iz] = studCells[i]
        const blockedByVisitor = visible && Math.abs(ix) <= 0.6 && Math.abs(iz - 1.95) <= 0.6
        dummy.position.set(ix, 0.019, iz)
        dummy.scale.setScalar(blockedByVisitor ? 0 : 1)
        dummy.updateMatrix()
        studs.setMatrixAt(i, dummy.matrix)
      }
      studs.instanceMatrix.needsUpdate = true
    }
    setVisitorVisible(false)

    function dispose() {
      topTex.dispose()
      topMat.dispose()
      sideMat.dispose()
      bottomMat.dispose()
      slabGeo.dispose()
      studGeo.dispose()
      studMat.dispose()
      root.clear()
    }

    return { root, setVisitorVisible, dispose }
  }

  function collectGroundOccupied(root) {
    root.updateMatrixWorld(true)
    const occupied = new Set()
    const geomBox = new T.Box3()
    const worldMat = new T.Matrix4()
    const instMat = new T.Matrix4()
    const box = new T.Box3()

    const mark = b => {
      if (b.isEmpty() || b.min.y > 0.25 || b.max.y < -0.05) return
      for (let ix = -3; ix <= 3; ix++) {
        for (let iz = -3; iz <= 3; iz++) {
          if (b.max.x >= ix - 0.34 && b.min.x <= ix + 0.34 && b.max.z >= iz - 0.34 && b.min.z <= iz + 0.34) {
            occupied.add(`${ix},${iz}`)
          }
        }
      }
    }

    root.traverseVisible(obj => {
      if (!obj.isMesh || !obj.geometry || isAdditiveOnly(obj.material)) return
      if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox()
      geomBox.copy(obj.geometry.boundingBox)
      if (obj.isInstancedMesh) {
        for (let i = 0; i < obj.count; i++) {
          obj.getMatrixAt(i, instMat)
          const sx = instMat.elements[0] ** 2 + instMat.elements[1] ** 2 + instMat.elements[2] ** 2
          const sy = instMat.elements[4] ** 2 + instMat.elements[5] ** 2 + instMat.elements[6] ** 2
          const sz = instMat.elements[8] ** 2 + instMat.elements[9] ** 2 + instMat.elements[10] ** 2
          if (sx === 0 && sy === 0 && sz === 0) continue
          worldMat.multiplyMatrices(obj.matrixWorld, instMat)
          box.copy(geomBox).applyMatrix4(worldMat)
          mark(box)
        }
      } else {
        box.copy(geomBox).applyMatrix4(obj.matrixWorld)
        mark(box)
      }
    })
    return occupied
  }

  function isAdditiveOnly(material) {
    if (!material) return false
    if (Array.isArray(material)) {
      return material.length > 0 && material.every(m => m.blending === T.AdditiveBlending)
    }
    return material.blending === T.AdditiveBlending
  }

  function applyAtmosphere(mode, keyPos, rimPos) {
    key.position.set(keyPos[0], keyPos[1], keyPos[2])
    rim.position.set(rimPos[0], rimPos[1], rimPos[2])
    if (mode === 'night') {
      lightLines(1)
      if (waterUniforms?.night) waterUniforms.night.value = 1
      scene.background.setHex(0x22324c)
      scene.environmentIntensity = 0.24
      sky.color.setHex(0x6e90cc)
      sky.groundColor.setHex(0x23324d)
      sky.intensity = 0.64
      key.color.setHex(0xa8c8ff)
      key.intensity = 0.88
      rim.color.setHex(0x7ca6eb)
      rim.intensity = 0.46
      floorMat.color.setHex(0x0c1524)
      floorMat.opacity = 0.42
    } else {
      lightLines(0)
      if (waterUniforms?.night) waterUniforms.night.value = 0
      scene.background.setHex(0xf1f5f8)
      scene.environmentIntensity = 0.68
      sky.color.setHex(0xfffdf9)
      sky.groundColor.setHex(0xa9b7de)
      sky.intensity = 1.03
      key.color.setHex(0xfff1d3)
      key.intensity = 2.73
      rim.color.setHex(0xb8ddff)
      rim.intensity = 0.52
      floorMat.color.setHex(0x425670)
      floorMat.opacity = 0.24
    }
  }

  function frameCamera(yaw, pitch, roots, fill = 0.82) {
    const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 120)
    camera.position.setFromSphericalCoords(36, T.MathUtils.degToRad(90 - pitch), T.MathUtils.degToRad(yaw))
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld(true)

    const bounds = new T.Box3()
    const instMat = new T.Matrix4()
    const mat = new T.Matrix4()
    const point = new T.Vector3()

    for (const root of roots) {
      if (!root.visible) continue
      root.updateMatrixWorld(true)
      root.traverseVisible(obj => {
        if (!obj.isMesh || isAdditiveOnly(obj.material)) return
        const positions = obj.geometry?.attributes?.position
        if (!positions || positions.count === 0) return
        if (obj.isInstancedMesh) {
          for (let i = 0; i < obj.count; i++) {
            obj.getMatrixAt(i, instMat)
            const sx = instMat.elements[0] ** 2 + instMat.elements[1] ** 2 + instMat.elements[2] ** 2
            const sy = instMat.elements[4] ** 2 + instMat.elements[5] ** 2 + instMat.elements[6] ** 2
            const sz = instMat.elements[8] ** 2 + instMat.elements[9] ** 2 + instMat.elements[10] ** 2
            if (sx === 0 && sy === 0 && sz === 0) continue
            mat.multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld).multiply(instMat)
            for (let j = 0; j < positions.count; j++) {
              bounds.expandByPoint(point.fromBufferAttribute(positions, j).applyMatrix4(mat))
            }
          }
        } else if (obj.isSkinnedMesh) {
          if (obj.skeleton) obj.skeleton.update()
          mat.multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld)
          const useSkinned = typeof obj.getVertexPosition === 'function'
          for (let j = 0; j < positions.count; j++) {
            if (useSkinned) obj.getVertexPosition(j, point)
            else point.fromBufferAttribute(positions, j)
            bounds.expandByPoint(point.applyMatrix4(mat))
          }
        } else {
          mat.multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld)
          for (let j = 0; j < positions.count; j++) {
            bounds.expandByPoint(point.fromBufferAttribute(positions, j).applyMatrix4(mat))
          }
        }
      })
    }

    const center = bounds.getCenter(new T.Vector3())
    const size = bounds.getSize(new T.Vector3())
    const scale = Math.min((width * fill) / Math.max(size.x, 1e-4), (height * fill) / Math.max(size.y, 1e-4))
    camera.left = center.x - width / (2 * scale)
    camera.right = center.x + width / (2 * scale)
    camera.top = center.y + height / (2 * scale)
    camera.bottom = center.y - height / (2 * scale)
    camera.near = Math.max(0.1, -bounds.max.z - 20)
    camera.far = Math.max(120, -bounds.min.z + 20)
    camera.updateProjectionMatrix()
    return camera
  }

  function render(spec) {
    house.setDoorOpen(spec.doorOpen ?? 0)
    visitor.root.visible = Boolean(spec.showVisitor)
    baseplate.setVisitorVisible(visitor.root.visible)
    applyAtmosphere(spec.mode, spec.keyPos, spec.rimPos)
    const camera = frameCamera(spec.yaw, spec.pitch, [baseplate.root, house.root, visitor.root], 0.82)
    renderer.render(scene, camera)
    return renderer.domElement.toDataURL('image/png')
  }

  function dispose() {
    lightLines(0)
    if (waterUniforms?.night) waterUniforms.night.value = 0
    house.dispose()
    visitor.dispose()
    baseplate.dispose()
    floorGeo.dispose()
    floorMat.dispose()
    envTarget.dispose()
    renderer.dispose()
  }

  return { render, dispose }
}

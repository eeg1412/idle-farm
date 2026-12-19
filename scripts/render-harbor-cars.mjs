// node scripts/render-harbor-cars.mjs [sample]
// Render the real, full-detail harbor cars on a local offscreen WebGL canvas.
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const project = fileURLToPath(new URL('../', import.meta.url))
const output = join(project, 'assets/plot/reviews/harbor-cars')
const sample = process.argv[2] === 'sample'
const { build } = createRequire(import.meta.resolve('vite'))('esbuild')

// Use Vite's esbuild dependency to keep the page self-contained, without
// starting the game, opening a server or writing a bundle into the project.
const bundle = await build({
  stdin: {
    resolveDir: project,
    contents: `
      import * as T from 'three'
      import { trafficCar } from './src/harbor/traffic-cars.ts'
      import { skylight } from './src/harbor/daylight.ts'
      globalThis.renderCar = (${studio.toString()})(T, trafficCar, skylight)
    `,
  },
  bundle: true,
  write: false,
  format: 'iife',
})

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ offline: true })
  page.on('console', message => {
    if (message.type() === 'error') console.error(message.text())
  })
  await page.addScriptTag({ content: bundle.outputFiles[0].text })
  for (const view of ['front', 'side', 'rear', 'reference']) {
    const dir = join(output, view)
    await mkdir(dir, { recursive: true })
    const count = sample ? 1 : view === 'reference' ? 4 : 20
    for (let i = 0; i < count; i++) {
      const style = view === 'reference' ? i : 4 + i
      const angle = view === 'reference' ? 'front' : view
      const url = await page.evaluate(([style, angle]) => window.renderCar(style, angle), [style, angle])
      const file = join(dir, String(i + 1).padStart(2, '0') + '.png')
      await writeFile(file, Buffer.from(url.split(',')[1], 'base64'))
      console.log(file)
    }
  }
} finally {
  await browser.close()
}

function studio(T, trafficCar, skylight) {
  const width = 1200, height = 840
  const renderer = new T.WebGLRenderer({ antialias: true })
  renderer.setSize(width, height, false)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene()
  scene.background = new T.Color(0xf1f5f8)
  scene.environment = skylight(renderer).texture
  scene.environmentIntensity = .68
  const sky = new T.HemisphereLight(0xfffdf9, 0xa9b7de, 1.03)
  const key = new T.DirectionalLight(0xfff1d3, 2.73)
  const rim = new T.DirectionalLight(0xb8ddff, .52)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -4, right: 4, bottom: -4, top: 4, near: 1, far: 20 })
  key.shadow.camera.updateProjectionMatrix()
  Object.assign(key.shadow, { radius: 2, normalBias: .004, bias: -.00008 })
  const floor = new T.Mesh(new T.PlaneGeometry(100, 100),
    new T.ShadowMaterial({ color: 0x425670, opacity: .26 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(sky, key, rim, floor)

  const cars = Array.from({ length: 24 }, (_, style) => {
    const car = trafficCar(style)
    car.update(0, 0)
    car.root.updateMatrixWorld()
    return car.root
  })

  // Measure the visible instances in camera space. Hidden headlight decals
  // must not influence framing. Each angle shares one scale and ground line.
  function cameraFor(yaw, pitch, heightLimit = .93, lift = 0) {
    const camera = new T.OrthographicCamera(-1, 1, 1, -1, .1, 100)
    camera.position.setFromSphericalCoords(20, T.MathUtils.degToRad(90 - pitch), T.MathUtils.degToRad(yaw))
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld()
    const bounds = new T.Box3()
    const matrix = new T.Matrix4(), point = new T.Vector3()
    for (const root of cars) {
      root.traverseVisible(mesh => {
        if (!mesh.isInstancedMesh) return
        const positions = mesh.geometry.attributes.position
        for (let i = 0; i < mesh.count; i++) {
          mesh.getMatrixAt(i, matrix)
          matrix.premultiply(mesh.matrixWorld).premultiply(camera.matrixWorldInverse)
          for (let j = 0; j < positions.count; j++) {
            bounds.expandByPoint(point.fromBufferAttribute(positions, j).applyMatrix4(matrix))
          }
        }
      })
    }
    const center = bounds.getCenter(new T.Vector3())
    const size = bounds.getSize(new T.Vector3())
    const scale = Math.min(width * .78 / size.x, height * heightLimit / size.y)
    center.y -= lift / scale
    camera.left = center.x - width / (2 * scale)
    camera.right = center.x + width / (2 * scale)
    camera.top = center.y + height / (2 * scale)
    camera.bottom = center.y - height / (2 * scale)
    camera.updateProjectionMatrix()
    return camera
  }

  const cameras = { front: cameraFor(34, 24, .89, 20), side: cameraFor(0, 4), rear: cameraFor(214, 24, .89, 20) }
  return (style, angle) => {
    const sign = angle === 'rear' ? -1 : 1
    key.position.set(angle === 'side' ? 1.35 : 3 * sign, 9, 4 * sign)
    rim.position.set(24 * sign, 25, -36 * sign)
    scene.add(cars[style])
    renderer.render(scene, cameras[angle])
    scene.remove(cars[style])
    return renderer.domElement.toDataURL('image/png')
  }
}

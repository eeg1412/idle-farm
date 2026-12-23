import * as T from 'three'
import { brickPlastic, Kit } from './bricks'
import { localRadiance } from './local-radiance'
import { glowQuad, warmHalo } from './plaque-light'
import { addWorkHalo, markWorkLens, setHaloPower } from './lamp-halo'
import { gardenLayouts, hoodRadius, hoodRise, lampDepth, lampVisibility, registerLamp, secondBayShadow } from './lamp-shadows'
import { type Line, ink, oak, wood, gold } from './line-parts'
import { mineGateZ } from './mine-layout'
import { bayLampOffset } from './parking-apron'

const strength = { value: 0 }
const ornamentPower = { value: 0 }
const ornamentGlow = warmHalo(ornamentPower)
const white = new T.Color(0xffffff)
const lens = new T.MeshPhongMaterial({
  emissive: 0xffae46, emissiveIntensity: 0, specular: 0xffecc4, shininess: 62
})

const workLens = lens.clone()
markWorkLens(workLens)
// Still cards render into a transparent target. Use solid glass without
// backdrop coverage encoding or the live clock's emissive intensity.
const daylightLens = lens.clone()
// Use the same plastic and vertex tint as Kit during the day. A corner
// button, flower centre or finial still shades the surface beneath it.
const inset = brickPlastic(), studInset = brickPlastic(true)
const dayInset = brickPlastic(), dayStudInset = brickPlastic(true)
for (const material of [inset,studInset,dayInset,dayStudInset]) {
  material.emissive.setHex(0xffbf62)
  material.emissiveIntensity = 0
}
// Fade the light toward the button's rolled edge. The centre and rim
// vertices are already in the stud profile, so no extra discs or sprites.
const paintStud = studInset.onBeforeCompile
studInset.onBeforeCompile = function(shader, renderer) {
  paintStud.call(this, shader, renderer)
  const varying = 'varying float buttonGlow;\n'
  shader.vertexShader = varying + shader.vertexShader.replace('#include <begin_vertex>', `
    #include <begin_vertex>
    buttonGlow = .09 + 1.65 * max(0., 1. - 4. * dot(position.xz,position.xz));
  `)
  shader.fragmentShader = varying + shader.fragmentShader.replace('#include <emissivemap_fragment>', `
    #include <emissivemap_fragment>
    totalEmissiveRadiance *= buttonGlow;
  `)
}
export type LampView = 'map' | 'preview' | 'card'

// Keep the work lamp and its shadows on the inset. Both previewLamp and
// Buffers copy the shader hook, so their copies still follow lightLines.
const daylightSignFace = brickPlastic()
// Keep one material per layout. Only uniforms differ, so the same program
// works for all sizes, including when a batch copies the shader hook.
export function signLampFace(width: number, height: number, lampX: number, lampY: number) {
  const material = brickPlastic(), paint = material.onBeforeCompile
  const layout = { value: new T.Vector4(width,height,lampX,lampY) }
  material.onBeforeCompile = function(shader,renderer) {
    paint.call(this,shader,renderer)
    shader.uniforms.signPower = strength
    shader.uniforms.signLayout = layout
    shader.vertexShader = 'varying vec3 vSignLocal;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vSignLocal = position;
    `)
    shader.fragmentShader = 'varying vec3 vSignLocal; uniform float signPower; uniform vec4 signLayout;\n' +
      shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        // Blend the two pools without doubling the light where they meet.
        {
          vec2 p = vSignLocal.xy * signLayout.xy;
          vec2 dx = p.xx - vec2(-signLayout.z, signLayout.z);
          float dy = p.y - signLayout.w;
          vec2 wash = 1. / (1. + 4.2 * (dx * dx + dy * dy));
          float warmth = wash.x + wash.y - wash.x * wash.y;
          float front = smoothstep(.35, .49, vSignLocal.z);
          totalEmissiveRadiance += vec3(.46, .25, .085) * signPower * front * warmth;
        }
      `)
  }
  return material
}
const signFace = signLampFace(1.56,1.56,.62,1)

export const lawnPower = (night:number) => T.MathUtils.smoothstep(night,0,.85)

export function lightLines(night: number) {
  strength.value = lawnPower(night)
  lens.emissiveIntensity = workLens.emissiveIntensity = 1.06 * strength.value
  inset.emissiveIntensity = studInset.emissiveIntensity = .86 * strength.value
  ornamentPower.value = .52 * strength.value
  ornamentGlow.visible = strength.value > 0
  setHaloPower(strength.value)
}

function addLens(root:T.Group, glass:Kit, material=lens) {
  const bulb = glass.build(false).children[0] as T.InstancedMesh
  bulb.material = material
  root.add(bulb)
  return bulb
}

export function signLamp(root: T.Group, face: Kit, glass: Kit, view?: LampView, paint = signFace) {
  const inset = face.build().children[0] as T.InstancedMesh
  inset.material = view === 'card' ? daylightSignFace : paint
  root.add(inset)
  addLens(root, glass, view === 'card' ? daylightLens : lens).name = 'line-sign-lamp'
}

export function ornamentGlass(model:T.Group, glass:Kit, view:LampView, halos:T.Matrix4[]) {
  // Reparenting removes children, so walk the original list backwards.
  const pieces = glass.build().children as T.InstancedMesh[]
  for (let i = pieces.length - 1; i >= 0; --i) {
    const part = pieces[i]
    const stud = part.geometry.hasAttribute('color')
    part.material = view === 'card' ? (stud ? dayStudInset : dayInset) : (stud ? studInset : inset)
    model.add(part)
  }
  if (!halos.length || view === 'card') return
  // Assembly packs these depth-tested quads into one static batch. No
  // ground light, depth mask or per-frame transform for upward diffusers.
  const glow = new T.InstancedMesh(glowQuad,ornamentGlow,halos.length)
  glow.name = 'ornament-halo'
  glow.raycast = () => {}
  halos.forEach((matrix,i)=>{
    glow.setMatrixAt(i,matrix)
    glow.setColorAt(i,white)
  })
  model.add(glow)
}

export function lawnLamp(model:T.Group, glass:Kit, view:LampView) {
  const bulb = addLens(model, glass, view === 'card' ? daylightLens : lens)
  // Each socket has one centred glass instance in model space.
  const matrix = new T.Matrix4()
  bulb.getMatrixAt(0,matrix)
  return new T.Vector3().setFromMatrixPosition(matrix)
}

// One anchor per rig (the midpoint for parking). Batches pass it as an
// instance attribute. Placement previews and visiting cars use a uniform.
export function lampCenter(root:T.Group):T.Vector4|undefined {
  const lamp = root.userData.workLamp
  if (!lamp) return
  const pos = lamp.world.copy(lamp.local).applyMatrix4(root.matrixWorld)
  const turn = Math.round(root.rotation.y / (Math.PI/2)) & 3
  return lamp.encoded.set(pos.x,pos.y,pos.z,lamp.layout*4+turn)
}
export function receivesLamp(material:T.Material) {
  return material !== lens && material !== workLens && (material instanceof T.MeshStandardMaterial || material instanceof T.MeshPhongMaterial)
}

export function illuminate(material:T.Material, preview?:T.Vector4) {
  const baseKey = material.customProgramCacheKey()
  const previous = material.onBeforeCompile
  material.customProgramCacheKey = () => baseKey + (preview ? '/work-lamp-preview' : '/work-lamp')
  material.onBeforeCompile = (shader, renderer) => {
    previous.call(material,shader,renderer)
    shader.uniforms.workPower = strength
    shader.uniforms.workDepth = lampDepth
    if (preview) shader.uniforms.workPosition = { value:preview }
    shader.vertexShader = `
      ${preview ? 'uniform' : 'attribute'} vec4 workPosition;
      varying float vWorkCode;
      varying vec3 vWorkLight;
    ` + shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vWorkCode = workPosition.w;
      vWorkLight = (viewMatrix * vec4(workPosition.xyz,1.)).xyz - mvPosition.xyz;
    `)
    shader.fragmentShader = `
      varying vec3 vWorkLight;
      uniform float workPower;
      ${lampVisibility}
      ${localRadiance}
      vec3 workRadiance(vec3 toLamp, vec3 n, vec3 albedo, float turn, float slot) {
        float d2 = max(dot(toLamp,toLamp),.01);
        vec3 L = toLamp * inversesqrt(d2);
        float facing = max(0., dot(n,L));
        if (facing <= 0. || d2 >= 26.) return vec3(0.);
        float visible = workVisibility(toLamp,n,turn,slot);
        float down = smoothstep(-.26,.56,dot(L,viewMatrix[1].xyz));
        return lampRadiance(n,L,albedo,vec3(1.,.56,.205),workPower*(.22+.78*down),
                            facing,visible,lampFalloff(d2,26.,0.));
      }
    ` + shader.fragmentShader.replace('#include <opaque_fragment>',`
      if (workPower > 0.) {
        float code = floor(vWorkCode+.5);
        float turn = mod(code,4.);
        float slot = floor(code*.25);
        if (slot == ${gardenLayouts.parking.toFixed(1)}) {
          // Local +X rotates to +X, -Z, -X, +Z in world space.
          vec3 axis = mod(turn,2.) < .5 ? viewMatrix[0].xyz : -viewMatrix[2].xyz;
          if (turn >= 2.) axis = -axis;
          outgoingLight += workRadiance(vWorkLight + axis * ${bayLampOffset(0).toFixed(1)},normal,diffuseColor.rgb,turn,slot);
          outgoingLight += workRadiance(vWorkLight + axis * ${bayLampOffset(1).toFixed(1)},normal,diffuseColor.rgb,turn,${secondBayShadow.toFixed(1)});
        } else {
          outgoingLight += workRadiance(vWorkLight,normal,diffuseColor.rgb,turn,slot);
        }
      }
      #include <opaque_fragment>
    `)
  }
}

// Only a single preview is ever live. Install the hook once per material,
// including new plant stages, without modifying the shared Kit material.
const previews = new WeakSet<T.Material>()
export function previewLamp(root:T.Group) {
  root.updateMatrixWorld(true)
  const center = lampCenter(root)
  if (!center) return
  root.traverse(node=>{
    if (!(node instanceof T.InstancedMesh)) return
    const original = node.material as T.Material
    if (!receivesLamp(original) || previews.has(original)) return
    // Preview fades already own a material. Keep it so the growth
    // transition continues to update the exact same opacity property.
    if (original.transparent && (node.userData.cropFade !== undefined || node.userData.motionFade !== undefined)) {
      illuminate(original,center)
      previews.add(original)
    } else {
      const material = original.clone()
      material.onBeforeCompile = original.onBeforeCompile
      illuminate(material,center)
      previews.add(material)
      node.material = material
      node.addEventListener('dispose',()=>material.dispose())
    }
  })
}

export function lineLamp(line: Line, kind: string, layout: number, preview: boolean) {
  const k = line.base
  const view = preview ? 'preview' : 'map'
  if (kind === 'M') {
    // A short L-bracket on the lintel raises the glass above the load in front view.
    const z = mineGateZ + 1, y = 4.18
    k.box(0, y, mineGateZ+.34, .28, .43, .24, ink)
    k.box(0, y+.43, z-.31, .34, .15, .96, ink)
    lampHead(line,layout,view,0,y,z,gold,ink)
    return
  }
  const pond = kind === 'F', machine = kind === 'I' || kind === 'P'
  // The pond lantern stands on the landing. On land the post is inset
  // one stud and the bracket reaches along the aisle, clear of the rail.
  const x = pond ? -3 : 2, z = pond ? 3 : 0
  const base = pond ? 1.11 : .4
  const y = base + (machine ? 3.35 : 2.55)
  const lampZ = pond ? z-1 : z+1
  const post = machine ? ink : wood
  const trim = machine ? gold : oak
  k.box(x, base, z, .61, .5, .61, ink)
  k.box(x, base + .5, z, .28, y - base, .28, post)
  k.box(x, base + .5, z, .4, .15, .4, trim)
  k.box(x, y+.43, (z+lampZ)/2, .34, .19, 1.62, post)
  lampHead(line,layout,view,x,y,lampZ,trim,ink)
}

// The gardens provide their own brackets. Keep the glass, shade and halo
// aligned with the same aperture and shadow tests as the work lights.
export function lampHead(line: Line, layout: number, view: LampView, lampX: number, y: number, lampZ: number, trim: number, shade: number) {
  const center = lampHood(line.base,lampX,y,lampZ,trim,shade)
  if (view !== 'card') {
    registerLamp(layout,line.base,center)
    setLampAnchor(line,layout,center)
  }
  lampGlass(line,view,center,y,trim)
}

export function parkingLampHeads(line: Line, view: LampView, y: number, z: number, trim: number, shade: number) {
  const left = lampHood(line.base,bayLampOffset(0),y,z,trim,shade)
  const right = lampHood(line.base,bayLampOffset(1),y,z,trim,shade)
  // Both depth views include both brackets and shades. As for a single
  // lamp, snapshot before fitting the open bezels to avoid ring shadows.
  if (view !== 'card') {
    registerLamp(gardenLayouts.parking,line.base,left)
    registerLamp(secondBayShadow,line.base,right)
    setLampAnchor(line,gardenLayouts.parking,new T.Vector3(0,left.y,z))
  }
  lampGlass(line,view,left,y,trim)
  lampGlass(line,view,right,y,trim)
}

function setLampAnchor(line: Line, layout: number, center: T.Vector3) {
  line.root.userData.workLamp = {
    local:center, world:new T.Vector3(), encoded:new T.Vector4(), layout
  }
}

function lampHood(k: Kit, lampX: number, y: number, lampZ: number, trim: number, shade: number) {
  // A brass socket, rolled dark shade, opal glass and a trim ring.
  // The bracket sits on the socket with continuous solid geometry.
  k.cyl(lampX, y+.385, lampZ, .19, .12, trim)
  k.cyl(lampX, y+.24, lampZ, .46, .165, shade, .235)
  const center=new T.Vector3(lampX,y-.04,lampZ)
  k.cyl(lampX, center.y+hoodRise, lampZ, hoodRadius, .065, shade)
  return center
}

function lampGlass(line: Line, view: LampView, center: T.Vector3, y: number, trim: number) {
  const k = line.base, { x:lampX, z:lampZ } = center
  // The lower end is an open brass bezel, not a solid disk. Its aperture
  // lets the lamp light the work surface without shining through metal.
  const segments=12
  for (let i=0;i<segments;i++) {
    const a=i*2*Math.PI/segments
    k.box(lampX+.31*Math.sin(a),y-.292,lampZ+.31*Math.cos(a),.17,.047,.046,trim,0,0,a)
  }
  const glass = new Kit()
  glass.cyl(lampX, y-.27, lampZ, .293, .48, 0xffebbc)
  if (view === 'card') {
    addLens(line.root,glass,daylightLens)
    return
  }
  const preview = view === 'preview'
  addLens(line.root,glass,preview ? lens : workLens)
  addWorkHalo(line.root,center,preview)
}

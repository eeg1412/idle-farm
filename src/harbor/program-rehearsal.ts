import * as T from 'three'
import {brickPlastic} from './bricks'
import {cardPrograms} from './decoration-cards'
import type {ProgramJob} from './program-warmup.ts'
import {gullPrograms} from './town'

// Programs that otherwise first appear, and compile, in the middle of play.
// Samples only give DeferredPrograms something to compile, and hold on to the
// programs afterwards. Three finds a program by its key, so every sample must
// match its original in all that enters the key: see WebGLPrograms.

// The side that WebGLShadowMap gives a depth material, from its surface.
const casterSide={[T.FrontSide]:T.BackSide,[T.BackSide]:T.FrontSide,[T.DoubleSide]:T.DoubleSide}

// compile() only sees a mesh's own material. Put the depth material there.
// Without a custom one, repeat the settings of Three's internal material.
function caster(source:T.Mesh):T.Mesh{
 const surface=source.material as T.Material
 const depth=source.customDepthMaterial??new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 depth.side=surface.shadowSide??casterSide[surface.side]
 const mesh=source.clone(false)
 mesh.material=depth
 return mesh
}

// Mount in the live part of the map. The group is never shown, so it is not
// drawn, picked or cast.
export function rehearsalRoot():T.Group{
 const root=new T.Group(),gulls=gullPrograms()
 root.name='program-rehearsal'
 // Managers and visitors use the same plastic settings, so one sample is enough.
 const plastic=brickPlastic(true)
 const figure=new T.SkinnedMesh(new T.BufferGeometry(),plastic)
 // Raincoats and hoods are rigid meshes in that plastic, first worn in rain.
 const rainwear=new T.Mesh(new T.BufferGeometry(),plastic)
 // The envelope of the air parcel. Its two-sided panels receive no shadow, so
 // the map adds no sun hook to them.
 const canvas=brickPlastic(true)
 canvas.side=T.DoubleSide
 const panels=new T.InstancedMesh(new T.BufferGeometry(),canvas,1)
 panels.setColorAt(0,new T.Color())
 // The halo around its lamps, and around a manager's lantern in the mine.
 const halo=new T.Sprite(new T.SpriteMaterial({
  map:new T.Texture(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false
 }))
 root.add(gulls,panels,halo,caster(figure),caster(rainwear),caster(panels),caster(gulls.children[0] as T.Mesh))
 // Three's raycaster does not skip hidden objects.
 root.traverse(node=>{node.raycast=()=>{}})
 root.visible=false
 return root
}

// Programs of scenes other than the map.
export function rehearsalJobs():ProgramJob[]{
 return cardPrograms()
}

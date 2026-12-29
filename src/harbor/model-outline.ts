import * as T from 'three'

// How far a model reaches from its origin along the camera's own axes, in
// world units. Up and right are positive.
export type Outline={left:number,right:number,bottom:number,top:number}

// Project the actual brick vertices: boxes around domes, wheels and pitched
// roofs would leave wide gaps. Glows, contact shadows and chimney smoke are not
// part of the solid model, and a raised roof signal is measured by its owner.
export function modelOutline(root:T.Group,camera:T.OrthographicCamera,skip?:T.Object3D,
                             sweep?:(visit:()=>void)=>void):Outline{
 const outline={left:Infinity,right:-Infinity,bottom:Infinity,top:-Infinity}
 const still:T.InstancedMesh[]=[],moving:T.InstancedMesh[]=[]
 function collect(node:T.Object3D,motion:boolean){
  if(node===skip||!node.visible)return
  motion||=!!node.userData.motion
  if(node instanceof T.InstancedMesh&&node.name!=='ornament-halo'&&node.userData.cropFade===undefined&&
     !(node.material instanceof T.ShaderMaterial))(motion?moving:still).push(node)
  for(const child of node.children)collect(child,motion)
 }
 // The root itself may be hidden while it is out of view.
 for(const child of root.children)collect(child,false)
 root.updateWorldMatrix(true,true)
 const origin=new T.Vector3().setFromMatrixPosition(root.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
 const view=new T.Matrix4(),matrix=new T.Matrix4()
 function measure(meshes:T.InstancedMesh[]){
  for(const mesh of meshes){
   const vertices=mesh.geometry.getAttribute('position')
   view.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld)
   for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,matrix)
    const e=matrix.premultiply(view).elements
    const right=e[12]-origin.x,up=e[13]-origin.y
    for(let j=0;j<vertices.count;j++){
     const x=vertices.getX(j),y=vertices.getY(j),z=vertices.getZ(j)
     const u=right+e[0]*x+e[4]*y+e[8]*z,v=up+e[1]*x+e[5]*y+e[9]*z
     if(u<outline.left)outline.left=u
     if(u>outline.right)outline.right=u
     if(v<outline.bottom)outline.bottom=v
     if(v>outline.top)outline.top=v
    }
   }
  }
 }
 measure(still)
 if(sweep&&moving.length){
  sweep(()=>{root.updateWorldMatrix(false,true);measure(moving)})
  root.updateWorldMatrix(false,true)
 }else measure(moving)
 return outline
}

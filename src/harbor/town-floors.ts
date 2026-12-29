import type { Color, Kit } from './bricks'

const cream=0xfff1ce, brass=0xffc643, oak=0xc47638, maple=0xffcd7e
const jade=0x12b38b, mint=0x99ebcc, blue=0x247acc, ivory=0xfffdf1

export function townFloor(k:Kit,id:string,halfWidth:number):void {
  // Integer corners, the same joint and finished height as a .2 Kit tile.
  // The outside step (z=5) stands directly on the ground, clear of the lining.
  function lay(x:number,z:number,w:number,d:number,c:Color){
    const y=z===5?0:.1
    k.flat(x+w/2,y,z+d/2,w-.026,.193-y,d-.026,c)
  }
  function row(z:number,c:Color,d=1){lay(-halfWidth,z,2*halfWidth,d,c)}
  function sides(z:number,d:number,c:Color){
    lay(-halfWidth,z,1,d,c)
    lay(halfWidth-1,z,1,d,c)
  }
  function middle(z:number,d:number,c:Color){lay(-1,z,2,d,c)}

  switch(id){
    case 'field': // Mill planks with staggered end joints.
      for(let z=0;z<5;z++){
        const split=z%2?1:-1
        lay(-2,z,2+split,1,z%2?maple:oak)
        lay(split,z,2-split,1,z%2?oak:0xefa654)
      }
      row(5,oak)
      break
    case 'livestock': // Straw mats between two long stable boards.
      sides(0,5,0xb66539)
      middle(0,2,0xf5b637)
      middle(2,2,0xffdb6c)
      middle(4,1,0xeaa132)
      sides(5,1,oak)
      middle(5,1,maple)
      break
    case 'fish': // Washable sea-blue and foam checker tiles.
      for(let z=0;z<5;z++)for(let x=-2;x<2;x++)
        lay(x,z,1,1,(x+z)%2?0x29bcd9:0xcffaff)
      row(5,blue)
      break
    case 'mine': // Steel treads with the portal's safety markings.
      for(let z=0;z<6;z++){
        sides(z,1,z%2?0xffbb17:0x374359)
        middle(z,1,z%2?0x87a9be:0xc2d4dc)
      }
      break
    case 'processing': // Interlocking pairs of glazed workshop bricks.
      for(const z of [0,2])for(const x of [-2,0]){
        if(x+z===0){
          lay(x,z,1,2,jade)
          lay(x+1,z,1,2,mint)
        }else{
          lay(x,z,2,1,cream)
          lay(x,z+1,2,1,0xffce65)
        }
      }
      row(4,jade)
      row(5,0xffce65)
      break
    case 'refining': // Running bond in fired clay.
      for(const z of [0,2,4]){
        sides(z,1,0xdb6037)
        middle(z,1,0xffaa63)
        lay(-2,z+1,2,1,0xef7c4a)
        lay(0,z+1,2,1,0xd95c35)
      }
      break
    case 'research': // White instrument panels with a blue cross and brass centre.
      for(const z of [0,3]){
        sides(z,2,ivory)
        middle(z,2,0x60d3ff)
      }
      sides(2,1,blue)
      middle(2,1,brass)
      row(5,ivory)
      break
    case 'warehouse': // Twin loading strips along the wider timber deck.
      sides(0,5,0x366695)
      for(const x of [-2,1])lay(x,0,1,5,brass)
      for(let z=0;z<5;z++)middle(z,1,z%2?oak:maple)
      sides(5,1,brass)
      lay(-2,5,4,1,oak)
      break
    case 'operations': // Formal runner down the limestone portico.
      sides(0,5,cream)
      middle(0,4,0xe03b34)
      middle(4,1,brass)
      row(5,cream)
      break
    case 'tasks': // Square parquet panels and a striped sill under the awning.
      for(const z of [0,2]){
        lay(-2,z,2,2,z?maple:oak)
        lay(0,z,2,2,z?oak:maple)
      }
      for(let x=-2;x<2;x++)lay(x,4,1,1,x%2?cream:0xf05138)
      row(5,maple)
      break
    case 'orders': // Stepped green inlay pointing into the counter hall.
      row(0,mint,2)
      sides(2,2,cream)
      middle(2,2,jade)
      row(4,jade)
      sides(5,1,jade)
      middle(5,1,cream)
      break
    case 'commerce': // Cream and emerald checkerboard hall with a brass threshold.
      for(let z=0;z<4;z++)for(let x=-2;x<2;x++)
        lay(x,z,1,1,(x+z)%2?jade:cream)
      row(4,brass)
      sides(5,1,jade)
      middle(5,1,cream)
      break
    case 'construction': // Timber workshop parquet with slate border and brass sill.
      sides(0,4,0x374359)
      for(let z=0;z<4;z++)middle(z,1,z%2?maple:oak)
      row(4,brass)
      sides(5,1,0x374359)
      middle(5,1,oak)
      break
    case 'entertainment': // Red carpet between starry blue and gold border tiles.
      for(let z=0;z<4;z++)sides(z,1,z%2?brass:0x46329b)
      middle(0,4,0xe0356f)
      row(4,brass)
      sides(5,1,0x46329b)
      middle(5,1,0xe0356f)
      break
    case 'house': // Herringbone parquet and a doormat on the porch step.
      for(const z of [0,2])for(const x of [-2,0]){
        if(x+z===0){
          lay(x,z,2,1,oak)
          lay(x,z+1,2,1,maple)
        }else{
          lay(x,z,1,2,maple)
          lay(x+1,z,1,2,oak)
        }
      }
      row(4,cream)
      sides(5,1,0xd4573a)
      middle(5,1,0xffcf6b)
      break
    case 'merchant':
    default: // Same caravan as building()'s default shell.
      row(0,brass)
      sides(1,3,0x963fc7)
      middle(1,1,0xf55799)
      middle(2,1,brass)
      middle(3,1,0xf55799)
      row(4,brass)
      row(5,oak)
      break
  }
}

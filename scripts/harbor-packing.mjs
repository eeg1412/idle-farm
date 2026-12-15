// The production display uses the catalog's authored packaging and visible label.
import names from '../src/locales/zh-CN/items.js';
import {writeFile} from 'node:fs/promises';
const packing={};
for(const [id,name] of Object.entries(names)){
 if(!/^[IP]/.test(id))continue;
 const shape=/瓶装/.test(name)?'bottle':/罐装/.test(name)?'can':/袋装/.test(name)?'bag':
  /盒装/.test(name)?'box':/粉|糖|粒|茶叶/.test(name)?'bag':/汁|液|油|浆|酒|醋/.test(name)?'bottle':
  /膏|泥|酱|蜜/.test(name)?'jar':id.startsWith('P')?'box':'tray';
 packing[id]=shape;
}
await writeFile('src/harbor/packing.json',JSON.stringify(packing,null,2)+'\n');

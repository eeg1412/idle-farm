import { coastalPlots, district, legacyDistrictFront } from './harbor-land.ts';

// Rows run north to south. Both banks read from the town out toward the woods.
// The two columns of blocks are separated by an existing public street.
// A trailing > or < faces away from or toward town, ^ faces north.
const west = [
  [
    'cherry tulips roseArch garden bench cherry',
    'hydrangea bench> path teaTable lamp birch',
    'pergola> path> crossroads path> roseArch> gazebo',
    'garden birdbath path tulips bench^ topiary',
    'cherry garden lamp bench cherry oak',
    'cherry bench> roseArch garden statue cherry',
    'garden fountain path bench< garden topiary',
    'roseArch> path> crossroads path> pergola> gazebo',
    'cherry garden lamp topiary bench^ cherry',
    'oak swing cherry picnic garden oak',
    'bench> garden pergola lamp bench< cherry',
    'path> path> crossroads path> roseArch> fountain',
    'garden statue path garden bench^ topiary',
  ],
  [
    'oak wildflowers lamp pergola maple pine',
    'bench> picnic pond path bench< cypress',
    'path> path> bridge> crossroads path> sundial',
    'birch swing shrub path azalea oak',
    'oak cypress picnic oak maple pine',
    'oak swing garden maple bench< pine',
    'picnic garden lamp pergola topiary oak',
    'path> path> bridge> crossroads path> windmill',
    'maple pond willow path garden cypress',
    'pine oak gazebo lamp bench< maple',
    'well bench> path garden picnic oak',
    'roseArch> path> crossroads path> path> statue',
    'garden cherry pergola swing garden cherry',
  ],
];
const east = [
  [
    'willow pond pergola rockery maple cypress',
    'azalea bench> path zenGarden lamp willow',
    'path> bridge> crossroads path> pergola> gazebo',
    'pond hydrangea path teaTable bench^ maple',
    'willow pond rockery pine maple cypress',
    'maple bench> gazebo willow pond willow',
    'lamp garden path pond rockery pine',
    'path> pergola> crossroads bridge> path> well',
    'willow pond path pond bench^ maple',
    'cherry willow gazebo lamp maple oak',
    'pond rockery path garden picnic cherry',
    'bridge> path> crossroads path> roseArch> statue',
    'pond willow bench^ lamp garden cherry',
  ],
  [
    'pine hedge lamp roseArch oak cypress',
    'birch picnic garden path bench< pine',
    'pergola> path> path> crossroads path> fountain',
    'maple topiary bench^ path wildflowers oak',
    'pine maple oak bench cypress pine',
    'pine rockery maple gazebo bench< cypress',
    'garden picnic garden path swing oak',
    'pergola> path> path> crossroads path> windmill',
    'oak well bench^ path garden maple',
    'cypress topiary statue cherry bench< oak',
    'garden bench> path garden swing maple',
    'path> roseArch> crossroads path> pergola> fountain',
    'cherry lamp path topiary garden cherry',
  ],
];

// Resolve the designs against real production plots once. Only the editable
// decoration records enter a new game. No area or reserved land type is added.
const wings = coastalPlots.filter(p => p.z > district.front);
const distances = [...new Set(wings.map(p => Math.abs(p.x)))].sort((a,b) => a-b);
const rows = [...new Set(wings.map(p => p.z))].sort((a,b) => a-b);
const plan = wings.map(({ x,z }) => {
  const col = distances.indexOf(Math.abs(x));
  const block = (x < 0 ? west : east)[Math.floor(col / 6)];
  const cell = block[rows.indexOf(z)].split(' ')[col % 6];
  const facing = cell.at(-1);
  const turn = facing === '^' ? 2 : facing === '>' ? (x < 0 ? 3 : 1)
    : facing === '<' ? (x < 0 ? 1 : 3) : 0;
  return { kind: turn ? cell.slice(0,-1) : cell, x,z,turn };
});

const expansionPlan = plan.filter(item => item.z < legacyDistrictFront);

export function parkDecorations() {
  return plan.map(item => ({ ...item }));
}

export function expansionParkDecorations() {
  return expansionPlan.map(item => ({ ...item }));
}

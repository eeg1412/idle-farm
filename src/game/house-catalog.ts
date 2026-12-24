export const houseKinds = ['studioCabin', 'villa', 'villaLuxury', 'villaPalace'] as const;
export type HouseKind = typeof houseKinds[number];

export function isHouseKind(kind: unknown): kind is HouseKind {
  return typeof kind === 'string' && (houseKinds as readonly string[]).includes(kind);
}

export const houseRoofColorIds = [
  'terracotta',
  'slate',
  'verdigris',
  'crimson',
  'amber',
  'forest',
  'cobalt',
  'sky',
  'plum',
  'rose',
  'walnut',
  'charcoal',
] as const;
export type HouseRoofColorId = typeof houseRoofColorIds[number];
export type HouseRoofPalette = {
  readonly id: HouseRoofColorId;
  readonly main: number;
  readonly light: number;
  readonly dark: number;
};

export const houseRoofColorCatalog: readonly HouseRoofPalette[] = Object.freeze([
  Object.freeze({ id: 'terracotta', main: 0xd45638, light: 0xe6714c, dark: 0xa63c27 }),
  Object.freeze({ id: 'slate', main: 0x32455c, light: 0x465e7a, dark: 0x223042 }),
  Object.freeze({ id: 'verdigris', main: 0x167c72, light: 0x249d8e, dark: 0x0f5650 }),
  Object.freeze({ id: 'crimson', main: 0xb8293d, light: 0xd44257, dark: 0x871929 }),
  Object.freeze({ id: 'amber', main: 0xd68c24, light: 0xeba93b, dark: 0xa66814 }),
  Object.freeze({ id: 'forest', main: 0x2f7d4a, light: 0x459c62, dark: 0x1f5934 }),
  Object.freeze({ id: 'cobalt', main: 0x2864b5, light: 0x4080d4, dark: 0x1b4685 }),
  Object.freeze({ id: 'sky', main: 0x4998cc, light: 0x6ab3e3, dark: 0x3074a3 }),
  Object.freeze({ id: 'plum', main: 0x6f4b94, light: 0x8b66b3, dark: 0x4f326e }),
  Object.freeze({ id: 'rose', main: 0xd96b8c, light: 0xed8aa8, dark: 0xad4a68 }),
  Object.freeze({ id: 'walnut', main: 0x7a4a2b, light: 0x99623e, dark: 0x57321b }),
  Object.freeze({ id: 'charcoal', main: 0x3d4047, light: 0x555963, dark: 0x26282e }),
]);

export const houseRoofColorById: Readonly<Record<HouseRoofColorId, HouseRoofPalette>> = Object.freeze(
  Object.fromEntries(houseRoofColorCatalog.map((palette) => [palette.id, palette])) as Record<
    HouseRoofColorId,
    HouseRoofPalette
  >,
);

export const defaultHouseRoofColor: Readonly<Record<HouseKind, HouseRoofColorId>> = Object.freeze({
  studioCabin: 'forest',
  villa: 'terracotta',
  villaLuxury: 'slate',
  villaPalace: 'verdigris',
});

export function isHouseRoofColorId(id: unknown): id is HouseRoofColorId {
  return typeof id === 'string' && (houseRoofColorIds as readonly string[]).includes(id);
}

export function resolveHouseRoofColor(kind: HouseKind, roofColor?: HouseRoofColorId): HouseRoofColorId {
  return roofColor !== undefined && isHouseRoofColorId(roofColor) ? roofColor : defaultHouseRoofColor[kind];
}

export function resolveHouseRoofPalette(kind: HouseKind, roofColor?: HouseRoofColorId): HouseRoofPalette {
  return houseRoofColorById[resolveHouseRoofColor(kind, roofColor)];
}

export type RoomRect = { readonly x: number, readonly z: number, readonly w: number, readonly d: number };
export type RoomDef = { id: string, x: number, z: number, w: number, d: number, rects?: readonly RoomRect[] };
export type InteriorDoorDef = { axis: 'x' | 'z', x: number, z: number };
export type ExteriorWindowDef = { wall: 'north' | 'south' | 'east' | 'west', offset: number, span: number };
export type HouseLayoutDef = {
  kind: HouseKind,
  width: number,
  depth: number,
  rooms: readonly RoomDef[],
  entrance: { wall: 'south', x: number, z: number, span: number },
  doors: readonly InteriorDoorDef[],
  windows: readonly ExteriorWindowDef[],
};

const rect = (x: number, z: number, w: number, d: number): RoomRect =>
  Object.freeze({ x, z, w, d });
const room = (id: string, x: number, z: number, w: number, d: number): RoomDef =>
  Object.freeze({ id, x, z, w, d });
const roomL = (id: string, rects: readonly RoomRect[]): RoomDef => {
  if (rects.length === 0) throw new Error(`roomL(${id}) requires at least one rect`);
  let minX = rects[0].x;
  let minZ = rects[0].z;
  let maxX = rects[0].x + rects[0].w;
  let maxZ = rects[0].z + rects[0].d;
  for (let i = 1; i < rects.length; i++) {
    const r = rects[i];
    if (r.x < minX) minX = r.x;
    if (r.z < minZ) minZ = r.z;
    if (r.x + r.w > maxX) maxX = r.x + r.w;
    if (r.z + r.d > maxZ) maxZ = r.z + r.d;
  }
  return Object.freeze({
    id,
    x: minX,
    z: minZ,
    w: maxX - minX,
    d: maxZ - minZ,
    rects: Object.freeze([...rects]),
  });
};
const door = (axis: 'x' | 'z', x: number, z: number): InteriorDoorDef =>
  Object.freeze({ axis, x, z });
const win = (wall: 'north' | 'south' | 'east' | 'west', offset: number, span: number): ExteriorWindowDef =>
  Object.freeze({ wall, offset, span });

export function roomRects(room: RoomDef): readonly RoomRect[] {
  return room.rects ?? [room];
}

export function roomContainsCell(room: RoomDef, x: number, z: number): boolean {
  if (!Number.isInteger(x) || !Number.isInteger(z)) return false;
  for (const r of roomRects(room)) {
    if (x >= r.x && x < r.x + r.w && z >= r.z && z < r.z + r.d) return true;
  }
  return false;
}

export function roomContainsFootprint(
  room: RoomDef,
  x: number,
  z: number,
  w: number,
  d: number,
): boolean {
  if (!Number.isInteger(x) || !Number.isInteger(z) || !Number.isInteger(w) || !Number.isInteger(d)) {
    return false;
  }
  if (w <= 0 || d <= 0) return false;
  for (let cz = z; cz < z + d; cz++) {
    for (let cx = x; cx < x + w; cx++) {
      if (!roomContainsCell(room, cx, cz)) return false;
    }
  }
  return true;
}

export const houseLayouts: Readonly<Record<HouseKind, HouseLayoutDef>> = Object.freeze({
  studioCabin: Object.freeze({
    kind: 'studioCabin',
    width: 6,
    depth: 6,
    rooms: Object.freeze([
      room('washroom', 3, 0, 3, 3),
      roomL('studioRoom', [rect(0, 0, 3, 3), rect(0, 3, 6, 3)]),
    ]),
    entrance: Object.freeze({ wall: 'south', x: 2, z: 5, span: 2 }),
    doors: Object.freeze([
      door('x', 4, 3),
    ]),
    windows: Object.freeze([
      win('north', 1, 1), win('north', 4, 1),
      win('west', 1, 1), win('west', 3, 1),
      win('east', 1, 1), win('east', 4, 1),
      win('south', 1, 1), win('south', 4, 1),
    ]),
  }),
  villa: Object.freeze({
    kind: 'villa',
    width: 10,
    depth: 10,
    rooms: Object.freeze([
      room('bedroom', 0, 0, 4, 6),
      room('kitchen', 4, 0, 3, 6),
      room('bathroom', 7, 0, 3, 3),
      room('toilet', 7, 3, 3, 3),
      room('living', 0, 6, 10, 4),
    ]),
    entrance: Object.freeze({ wall: 'south', x: 4, z: 9, span: 2 }),
    doors: Object.freeze([
      door('x', 2, 6),
      door('x', 5, 6),
      door('x', 8, 6),
      door('z', 7, 1),
      door('x', 8, 3),
    ]),
    windows: Object.freeze([
      win('north', 1, 2), win('north', 5, 1), win('north', 8, 1),
      win('west', 2, 2), win('west', 7, 2),
      win('east', 1, 1), win('east', 4, 1), win('east', 7, 2),
      win('south', 1, 2), win('south', 7, 2),
    ]),
  }),
  villaLuxury: Object.freeze({
    kind: 'villaLuxury',
    width: 14,
    depth: 12,
    rooms: Object.freeze([
      room('bedroom', 0, 0, 5, 6),
      room('study', 5, 0, 4, 6),
      room('bathroom', 9, 0, 3, 6),
      room('toilet', 12, 0, 2, 6),
      room('kitchen', 0, 6, 4, 6),
      room('living', 4, 6, 6, 6),
      room('hobby', 10, 6, 4, 6),
    ]),
    entrance: Object.freeze({ wall: 'south', x: 6, z: 11, span: 2 }),
    doors: Object.freeze([
      door('z', 4, 8),
      door('x', 4, 6),
      door('x', 6, 6),
      door('x', 9, 6),
      door('z', 10, 8),
      door('x', 12, 6),
      door('z', 12, 2),
    ]),
    windows: Object.freeze([
      win('north', 1, 2), win('north', 6, 2), win('north', 10, 1), win('north', 12, 1),
      win('west', 2, 2), win('west', 8, 2),
      win('east', 2, 2), win('east', 8, 2),
      win('south', 1, 2), win('south', 4, 1), win('south', 9, 1), win('south', 11, 2),
    ]),
  }),
  villaPalace: Object.freeze({
    kind: 'villaPalace',
    width: 18,
    depth: 14,
    rooms: Object.freeze([
      room('bedroom', 0, 0, 7, 6),
      room('bathroom', 7, 0, 3, 6),
      room('study', 10, 0, 4, 6),
      room('guestBedroom', 14, 0, 4, 6),
      room('kitchen', 0, 6, 6, 8),
      room('living', 6, 6, 6, 8),
      room('toilet', 12, 6, 3, 3),
      room('guestBathroom', 15, 6, 3, 3),
      room('hobby', 12, 9, 6, 5),
    ]),
    entrance: Object.freeze({ wall: 'south', x: 8, z: 13, span: 2 }),
    doors: Object.freeze([
      door('x', 6, 6),
      door('z', 7, 3),
      door('x', 8, 6),
      door('x', 11, 6),
      door('z', 14, 3),
      door('z', 6, 10),
      door('z', 12, 7),
      door('z', 15, 7),
      door('x', 16, 6),
      door('z', 12, 11),
      door('x', 16, 9),
    ]),
    windows: Object.freeze([
      win('north', 1, 2), win('north', 4, 2), win('north', 8, 1), win('north', 11, 2), win('north', 15, 2),
      win('west', 2, 2), win('west', 8, 2), win('west', 11, 2),
      win('east', 2, 2), win('east', 7, 1), win('east', 10, 2),
      win('south', 1, 2), win('south', 4, 1), win('south', 6, 1), win('south', 11, 1), win('south', 13, 1), win('south', 15, 2),
    ]),
  }),
});

export const defaultFloorId = 'oakPlank';
export const newFloorCatalog = [
  { id: 'walnutRaft', price: 300n },
  { id: 'mapleBasket', price: 300n },
  { id: 'cedarLadder', price: 300n },
  { id: 'bambooMat', price: 300n },
  { id: 'pineCabin', price: 300n },
  { id: 'teakDeck', price: 300n },
  { id: 'ashWeave', price: 300n },
  { id: 'corkPatch', price: 300n },
  { id: 'chestnutRail', price: 300n },
  { id: 'birchSteps', price: 300n },
  { id: 'metroBond', price: 450n },
  { id: 'slateStack', price: 450n },
  { id: 'sandFlag', price: 450n },
  { id: 'lavaPaver', price: 450n },
  { id: 'chalkCross', price: 450n },
  { id: 'clayPinwheel', price: 450n },
  { id: 'jadeSquare', price: 450n },
  { id: 'iceBrick', price: 450n },
  { id: 'basaltTrack', price: 450n },
  { id: 'pearlOctagon', price: 450n },
  { id: 'lemonGingham', price: 500n },
  { id: 'mintRibbon', price: 500n },
  { id: 'coralPlus', price: 500n },
  { id: 'oceanWave', price: 500n },
  { id: 'denimStitch', price: 500n },
  { id: 'lilacBow', price: 500n },
  { id: 'honeyComb', price: 500n },
  { id: 'melonSlice', price: 500n },
  { id: 'cocoaBar', price: 500n },
  { id: 'berryTartan', price: 500n },
  { id: 'inkMaze', price: 500n },
  { id: 'goldKey', price: 500n },
  { id: 'roseBloom', price: 500n },
  { id: 'azureStar', price: 500n },
  { id: 'mossPath', price: 500n },
  { id: 'amberKite', price: 500n },
  { id: 'violetHourglass', price: 500n },
  { id: 'emberArrow', price: 500n },
  { id: 'sunburst', price: 500n },
  { id: 'ivoryFan', price: 500n },
  { id: 'royalSeal', price: 650n },
  { id: 'lagoonDiamond', price: 650n },
  { id: 'opalCompass', price: 650n },
  { id: 'rubyTrefoil', price: 650n },
  { id: 'midnightOrbit', price: 650n },
  { id: 'copperGear', price: 650n },
  { id: 'emeraldKnot', price: 650n },
  { id: 'onyxDeco', price: 650n },
  { id: 'porcelainLotus', price: 650n },
  { id: 'prismQuilt', price: 650n },
] as const;
export const floorCatalog = [
  { id: 'oakPlank', price: 0n, defaultUnlocked: true },
  { id: 'ceramicTile', price: 300n },
  { id: 'herringbone', price: 500n },
  { id: 'marbleCheck', price: 650n },
  { id: 'terrazzo', price: 450n },
  ...newFloorCatalog,
] as const;
export const floorById: Readonly<Record<string, typeof floorCatalog[number]>> = Object.freeze(
  Object.fromEntries(floorCatalog.map((item) => [item.id, item])),
);

export const defaultWallId = 'creamPlaster';
export const newWallCatalog = [
  { id: 'linenBand', price: 300n },
  { id: 'oatBattens', price: 300n },
  { id: 'blushDado', price: 300n },
  { id: 'pineLodge', price: 300n },
  { id: 'bambooScreen', price: 300n },
  { id: 'terracottaBond', price: 300n },
  { id: 'seaShiplap', price: 300n },
  { id: 'cloudBlock', price: 300n },
  { id: 'wickerReed', price: 300n },
  { id: 'cedarSlats', price: 300n },
  { id: 'mintMetro', price: 450n },
  { id: 'indigoCheck', price: 450n },
  { id: 'butterScallop', price: 450n },
  { id: 'melonStripe', price: 450n },
  { id: 'lilacLattice', price: 450n },
  { id: 'oceanTide', price: 450n },
  { id: 'caramelPlaid', price: 450n },
  { id: 'oliveMosaic', price: 450n },
  { id: 'coralBraid', price: 450n },
  { id: 'pearlBeads', price: 450n },
  { id: 'daisyField', price: 500n },
  { id: 'tulipGarden', price: 500n },
  { id: 'fernFrond', price: 500n },
  { id: 'cactusPot', price: 500n },
  { id: 'cherryPair', price: 500n },
  { id: 'lemonTree', price: 500n },
  { id: 'sproutRow', price: 500n },
  { id: 'snowPines', price: 500n },
  { id: 'lotusPond', price: 500n },
  { id: 'autumnMaple', price: 500n },
  { id: 'skyKites', price: 500n },
  { id: 'duskSkyline', price: 500n },
  { id: 'alpinePeaks', price: 500n },
  { id: 'navyAnchor', price: 500n },
  { id: 'rainbowArch', price: 500n },
  { id: 'moonStars', price: 500n },
  { id: 'candyCastle', price: 500n },
  { id: 'pixelHearts', price: 500n },
  { id: 'pianoKeys', price: 500n },
  { id: 'snowFlake', price: 500n },
  { id: 'jadeFret', price: 800n },
  { id: 'rubyVelvet', price: 800n },
  { id: 'brassArcade', price: 800n },
  { id: 'ebonyDeco', price: 800n },
  { id: 'shellInlay', price: 800n },
  { id: 'copperPipes', price: 800n },
  { id: 'sapphireGem', price: 800n },
  { id: 'ivoryPillar', price: 800n },
  { id: 'galaPennant', price: 800n },
  { id: 'sunTemple', price: 800n },
] as const;
export const wallCatalog = [
  { id: 'creamPlaster', price: 0n, defaultUnlocked: true },
  { id: 'sageWainscot', price: 300n },
  { id: 'brickLoft', price: 450n },
  { id: 'blueStripe', price: 500n },
  { id: 'goldPanel', price: 800n },
  ...newWallCatalog,
] as const;
export const wallById: Readonly<Record<string, typeof wallCatalog[number]>> = Object.freeze(
  Object.fromEntries(wallCatalog.map((item) => [item.id, item])),
);

export const entranceDoorKey = 'entrance';
export function doorKeyOf(door: InteriorDoorDef): string {
  return `${door.axis}:${door.x},${door.z}`;
}
export function layoutDoorKeys(layout: HouseLayoutDef): string[] {
  return layout.doors.map(doorKeyOf);
}

export const defaultDoorId = 'oakDoor';
export const newDoorCatalog = [
  { id: 'cedarPlankDoor', price: 300n },
  { id: 'barnBraceDoor', price: 300n },
  { id: 'mapleShakerDoor', price: 300n },
  { id: 'pineCrossDoor', price: 300n },
  { id: 'rattanDoor', price: 300n },
  { id: 'louverDoor', price: 300n },
  { id: 'walnutLadderDoor', price: 300n },
  { id: 'bambooDoor', price: 300n },
  { id: 'honeyBoardDoor', price: 300n },
  { id: 'teakChevronDoor', price: 300n },
  { id: 'mintSlotDoor', price: 400n },
  { id: 'cherryHatchDoor', price: 400n },
  { id: 'indigoGridDoor', price: 400n },
  { id: 'lemonPortDoor', price: 400n },
  { id: 'roseFanDoor', price: 400n },
  { id: 'skyTwinDoor', price: 400n },
  { id: 'reedScreenDoor', price: 400n },
  { id: 'pearlTransomDoor', price: 400n },
  { id: 'amberPaneDoor', price: 400n },
  { id: 'icePixelDoor', price: 400n },
  { id: 'loftSteelDoor', price: 450n },
  { id: 'safeDialDoor', price: 450n },
  { id: 'racingDoor', price: 450n },
  { id: 'copperBoltDoor', price: 450n },
  { id: 'signalDoor', price: 450n },
  { id: 'airlockDoor', price: 450n },
  { id: 'metroDoor', price: 450n },
  { id: 'studioDoor', price: 450n },
  { id: 'circuitDoor', price: 450n },
  { id: 'cargoDoor', price: 450n },
  { id: 'forestDoor', price: 450n },
  { id: 'tulipDoor', price: 450n },
  { id: 'sunsetDoor', price: 450n },
  { id: 'oceanDoor', price: 450n },
  { id: 'snowDoor', price: 450n },
  { id: 'heartDoor', price: 450n },
  { id: 'pawDoor', price: 450n },
  { id: 'pianoDoor', price: 450n },
  { id: 'rocketDoor', price: 450n },
  { id: 'castleDoor', price: 450n },
  { id: 'jadeRingDoor', price: 700n },
  { id: 'rubyCrestDoor', price: 700n },
  { id: 'ebonyStepDoor', price: 700n },
  { id: 'ivoryArchDoor', price: 700n },
  { id: 'peacockDoor', price: 700n },
  { id: 'lotusDoor', price: 700n },
  { id: 'royalCrownDoor', price: 700n },
  { id: 'mosaicDoor', price: 700n },
  { id: 'starGateDoor', price: 700n },
  { id: 'sunRayDoor', price: 700n },
] as const;
export const doorCatalog = [
  { id: 'oakDoor', price: 0n, defaultUnlocked: true },
  { id: 'whiteFrenchDoor', price: 300n },
  { id: 'frostedBathDoor', price: 400n },
  { id: 'archWoodDoor', price: 450n },
  { id: 'gildedPalaceDoor', price: 700n },
  ...newDoorCatalog,
] as const;
export const doorById: Readonly<Record<string, typeof doorCatalog[number]>> = Object.freeze(
  Object.fromEntries(doorCatalog.map((item) => [item.id, item])),
);

export const furnitureCategories = ['kitchen', 'bedroom', 'living', 'bathroom', 'toilet', 'study', 'hobby'] as const;
export type FurnitureCategory = typeof furnitureCategories[number];

export const furnitureSubcategories: Readonly<Record<FurnitureCategory, readonly string[]>> = Object.freeze({
  kitchen: Object.freeze(['kitchenCounter', 'kitchenDining', 'kitchenAppliance', 'kitchenLighting']),
  bedroom: Object.freeze(['bedroomBed', 'bedroomWardrobe', 'bedroomVanity', 'bedroomLighting']),
  living: Object.freeze(['livingSofa', 'livingTableTv', 'livingDecor', 'livingLighting']),
  bathroom: Object.freeze(['bathroomTub', 'bathroomVanity', 'bathroomLighting']),
  toilet: Object.freeze(['toiletFixture', 'toiletStorage', 'toiletLighting']),
  study: Object.freeze(['studyDesk', 'studyBookcase', 'studyLighting']),
  hobby: Object.freeze(['hobbyMusicArt', 'hobbyGameMedia', 'hobbyCraftSport', 'hobbyLighting']),
});

export type FurnitureLayer = 'solid' | 'floor' | 'wall' | 'ceiling';
export type FurnitureLightSpec = {
  readonly color: number,
  readonly intensity: number,
  readonly distance: number,
  readonly y: number,
  readonly priority: number,
};
export type FurnitureDef = {
  id: string,
  category: FurnitureCategory,
  sub: string,
  w: number,
  d: number,
  layer: FurnitureLayer,
  price: bigint,
  lamp?: boolean,
  light?: FurnitureLightSpec,
};

const light = (
  color: number,
  intensity: number,
  distance: number,
  y: number,
  priority: number,
): FurnitureLightSpec => Object.freeze({ color, intensity, distance, y, priority });

const item = (
  id: string,
  category: FurnitureCategory,
  sub: string,
  w: number,
  d: number,
  layer: FurnitureLayer,
  price: bigint,
  lightSpec?: FurnitureLightSpec,
): FurnitureDef => Object.freeze(
  lightSpec
    ? { id, category, sub, w, d, layer, price, lamp: true, light: lightSpec }
    : { id, category, sub, w, d, layer, price },
);

export const furnitureCatalog: readonly FurnitureDef[] = Object.freeze([
  // kitchen — kitchenCounter
  item('kcGasStove', 'kitchen', 'kitchenCounter', 2, 1, 'solid', 120n),
  item('kcBrickHearth', 'kitchen', 'kitchenCounter', 2, 1, 'solid', 160n),
  item('kcSteelPrep', 'kitchen', 'kitchenCounter', 2, 1, 'solid', 150n),
  item('kcMarbleIsland', 'kitchen', 'kitchenCounter', 2, 2, 'solid', 280n),
  item('kcBakeryBench', 'kitchen', 'kitchenCounter', 2, 1, 'solid', 180n),
  // kitchen — kitchenDining
  item('kdOakFour', 'kitchen', 'kitchenDining', 2, 2, 'solid', 160n),
  item('kdRoundCafe', 'kitchen', 'kitchenDining', 2, 2, 'solid', 140n),
  item('kdLongFarm', 'kitchen', 'kitchenDining', 3, 2, 'solid', 240n),
  item('kdFrenchWhite', 'kitchen', 'kitchenDining', 2, 2, 'solid', 220n),
  item('kdBanquetMarble', 'kitchen', 'kitchenDining', 3, 2, 'solid', 340n),
  // kitchen — kitchenAppliance
  item('kaMintFridge', 'kitchen', 'kitchenAppliance', 1, 1, 'solid', 140n),
  item('kaDoubleFridge', 'kitchen', 'kitchenAppliance', 2, 1, 'solid', 220n),
  item('kaCoffeeBar', 'kitchen', 'kitchenAppliance', 1, 1, 'solid', 150n),
  item('kaOvenTower', 'kitchen', 'kitchenAppliance', 1, 1, 'solid', 180n),
  item('kaWaterStation', 'kitchen', 'kitchenAppliance', 1, 1, 'solid', 100n),
  // kitchen — kitchenLighting
  item('klWarmBarSconce', 'kitchen', 'kitchenLighting', 1, 1, 'wall', 90n, light(0xfff0d4, 1.7, 7.5, 1.95, 1)),
  item('klCopperGooseneck', 'kitchen', 'kitchenLighting', 1, 1, 'wall', 120n, light(0xffd185, 1.9, 8, 2.05, 1)),
  item('klDiningFloorArc', 'kitchen', 'kitchenLighting', 1, 1, 'solid', 160n, light(0xffd996, 2.6, 10.5, 2.45, 2)),
  item('klMasonJarLamp', 'kitchen', 'kitchenLighting', 1, 1, 'solid', 100n, light(0xffc26e, 1.3, 6.5, 1.45, 1)),
  item('klMarblePillarLamp', 'kitchen', 'kitchenLighting', 1, 1, 'solid', 180n, light(0xffe6bd, 2.0, 8.5, 1.75, 2)),
  item('klFlushPanelCeiling', 'kitchen', 'kitchenLighting', 2, 1, 'ceiling', 160n, light(0xf4faff, 22.5, 17.5, 3.55, 3)),
  item('klTrackSpotCeiling', 'kitchen', 'kitchenLighting', 2, 1, 'ceiling', 200n, light(0xfff4df, 20.5, 16.5, 3.45, 3)),

  // bedroom — bedroomBed
  item('bbOakSingle', 'bedroom', 'bedroomBed', 1, 2, 'solid', 120n),
  item('bbCozyDouble', 'bedroom', 'bedroomBed', 2, 2, 'solid', 200n),
  item('bbFrenchIron', 'bedroom', 'bedroomBed', 2, 2, 'solid', 260n),
  item('bbCanopyGrand', 'bedroom', 'bedroomBed', 2, 3, 'solid', 380n),
  item('bbTatamiLow', 'bedroom', 'bedroomBed', 2, 2, 'solid', 180n),
  // bedroom — bedroomWardrobe
  item('bwOakDouble', 'bedroom', 'bedroomWardrobe', 2, 1, 'solid', 160n),
  item('bwWhiteLouver', 'bedroom', 'bedroomWardrobe', 2, 1, 'solid', 190n),
  item('bwWalnutChest', 'bedroom', 'bedroomWardrobe', 2, 1, 'solid', 150n),
  item('bwGlassDisplay', 'bedroom', 'bedroomWardrobe', 2, 1, 'solid', 240n),
  item('bwCarvedArmoire', 'bedroom', 'bedroomWardrobe', 2, 1, 'solid', 300n),
  // bedroom — bedroomVanity
  item('bvOakNightstand', 'bedroom', 'bedroomVanity', 1, 1, 'solid', 70n, light(0xffcf82, 1.1, 5.5, 1.35, 0)),
  item('bvCreamDresser', 'bedroom', 'bedroomVanity', 2, 1, 'solid', 160n),
  item('bvOvalVanity', 'bedroom', 'bedroomVanity', 2, 1, 'solid', 200n, light(0xfff0d6, 1.25, 6, 1.8, 0)),
  item('bvLampSideboard', 'bedroom', 'bedroomVanity', 1, 1, 'solid', 90n, light(0xffd48c, 1.25, 6, 1.55, 0)),
  item('bvFullMirror', 'bedroom', 'bedroomVanity', 1, 1, 'solid', 110n),
  // bedroom — bedroomLighting
  item('blPleatedFloor', 'bedroom', 'bedroomLighting', 1, 1, 'solid', 140n, light(0xffd084, 2.4, 10, 2.35, 2)),
  item('blMoonNightLamp', 'bedroom', 'bedroomLighting', 1, 1, 'solid', 110n, light(0xffe7bd, 1.1, 6, 1.35, 1)),
  item('blBrassWallSconce', 'bedroom', 'bedroomLighting', 1, 1, 'wall', 100n, light(0xffca7a, 1.5, 7, 1.85, 1)),
  item('blPaperLanternTall', 'bedroom', 'bedroomLighting', 1, 1, 'solid', 130n, light(0xffca75, 2.1, 9, 2.15, 2)),
  item('blCrystalBedside', 'bedroom', 'bedroomLighting', 1, 1, 'solid', 200n, light(0xffe2ad, 1.6, 7.5, 1.5, 1)),
  item('blCloudFlushCeiling', 'bedroom', 'bedroomLighting', 2, 2, 'ceiling', 220n, light(0xffe4b8, 18.5, 15, 3.5, 3)),
  item('blStarryRingCeiling', 'bedroom', 'bedroomLighting', 2, 2, 'ceiling', 260n, light(0xffefd2, 20, 16, 3.5, 3)),

  // living — livingSofa
  item('lsCreamLoveseat', 'living', 'livingSofa', 2, 1, 'solid', 160n),
  item('lsCaramelLeather', 'living', 'livingSofa', 3, 1, 'solid', 260n),
  item('lsSageSectional', 'living', 'livingSofa', 3, 2, 'solid', 340n),
  item('lsVelvetChaise', 'living', 'livingSofa', 2, 1, 'solid', 220n),
  item('lsGreyArmchair', 'living', 'livingSofa', 1, 1, 'solid', 110n),
  // living — livingTableTv
  item('ltOakCoffee', 'living', 'livingTableTv', 2, 1, 'solid', 100n),
  item('ltMarbleOval', 'living', 'livingTableTv', 2, 1, 'solid', 160n),
  item('ltMinimalTv', 'living', 'livingTableTv', 2, 1, 'solid', 200n),
  item('ltFireplaceTv', 'living', 'livingTableTv', 3, 1, 'solid', 360n, light(0xff7a2e, 1.65, 7.5, 0.95, 0)),
  item('ltVinylConsole', 'living', 'livingTableTv', 2, 1, 'solid', 180n),
  // living — livingDecor
  item('ldGeoRug', 'living', 'livingDecor', 2, 2, 'floor', 80n),
  item('ldPersianRug', 'living', 'livingDecor', 3, 2, 'floor', 140n),
  item('ldRoundPlushRug', 'living', 'livingDecor', 2, 2, 'floor', 100n),
  item('ldFiddleFig', 'living', 'livingDecor', 1, 1, 'solid', 90n),
  item('ldMonsteraPot', 'living', 'livingDecor', 1, 1, 'solid', 80n),
  // living — livingLighting
  item('llArchMarbleFloor', 'living', 'livingLighting', 1, 1, 'solid', 240n, light(0xffe8c2, 3.1, 12.5, 2.65, 2)),
  item('llTripodLinenFloor', 'living', 'livingLighting', 1, 1, 'solid', 160n, light(0xffd691, 2.6, 11, 2.35, 2)),
  item('llTiffanyStandLamp', 'living', 'livingLighting', 1, 1, 'solid', 220n, light(0xffb95c, 2.2, 9.5, 2.3, 2)),
  item('llLinearWallLight', 'living', 'livingLighting', 2, 1, 'wall', 180n, light(0xffe8c4, 2.2, 9.5, 2.1, 1)),
  item('llTorchereGold', 'living', 'livingLighting', 1, 1, 'solid', 260n, light(0xffdf9e, 3.0, 12, 2.75, 2)),
  item('llCrystalFlushCeiling', 'living', 'livingLighting', 2, 2, 'ceiling', 360n, light(0xfff2d8, 27, 20, 3.35, 3)),
  item('llMolecularCeiling', 'living', 'livingLighting', 2, 2, 'ceiling', 320n, light(0xffe3b0, 25, 19, 3.35, 3)),

  // bathroom — bathroomTub
  item('btFreeTub', 'bathroom', 'bathroomTub', 2, 1, 'solid', 200n),
  item('btClawfootTub', 'bathroom', 'bathroomTub', 2, 1, 'solid', 260n),
  item('btGlassShower', 'bathroom', 'bathroomTub', 2, 2, 'solid', 240n),
  item('btHinokiTub', 'bathroom', 'bathroomTub', 2, 2, 'solid', 280n),
  item('btSpaJacuzzi', 'bathroom', 'bathroomTub', 2, 2, 'solid', 380n),
  // bathroom — bathroomVanity
  item('bnPedestalSink', 'bathroom', 'bathroomVanity', 1, 1, 'solid', 100n),
  item('bnOakMirrorVanity', 'bathroom', 'bathroomVanity', 2, 1, 'solid', 180n, light(0xf4faff, 1.35, 6, 1.9, 0)),
  item('bnDoubleMarble', 'bathroom', 'bathroomVanity', 2, 1, 'solid', 280n, light(0xf4faff, 1.5, 6.5, 1.9, 0)),
  item('bnCeramicCabinet', 'bathroom', 'bathroomVanity', 1, 1, 'solid', 140n),
  item('bnBrassVintage', 'bathroom', 'bathroomVanity', 2, 1, 'solid', 240n, light(0xffe3b0, 1.35, 6, 1.9, 0)),
  // bathroom — bathroomLighting
  item('btlMirrorBarLight', 'bathroom', 'bathroomLighting', 2, 1, 'wall', 140n, light(0xf5fbff, 2.4, 9.5, 2.15, 2)),
  item('btlGlobeWallSconce', 'bathroom', 'bathroomLighting', 1, 1, 'wall', 110n, light(0xfff6e8, 1.7, 7.5, 2.0, 1)),
  item('btlTwinBrassSconce', 'bathroom', 'bathroomLighting', 1, 1, 'wall', 150n, light(0xffe7bf, 2.1, 8.5, 2.05, 1)),
  item('btlSpaCandlePillar', 'bathroom', 'bathroomLighting', 1, 1, 'solid', 130n, light(0xffa94d, 1.0, 5.5, 1.15, 0)),
  item('btlWaterproofTower', 'bathroom', 'bathroomLighting', 1, 1, 'solid', 160n, light(0xf4f9ff, 2.2, 9, 2.0, 2)),
  item('btlHeaterPanelCeiling', 'bathroom', 'bathroomLighting', 2, 1, 'ceiling', 210n, light(0xf0f8ff, 20, 15.5, 3.6, 3)),
  item('btlMistRoundCeiling', 'bathroom', 'bathroomLighting', 1, 1, 'ceiling', 150n, light(0xf6fbff, 17.5, 14.5, 3.6, 3)),

  // toilet — toiletFixture
  item('tfClassicWhite', 'toilet', 'toiletFixture', 1, 1, 'solid', 100n),
  item('tfSmartBidet', 'toilet', 'toiletFixture', 1, 1, 'solid', 220n),
  item('tfVintageHighTank', 'toilet', 'toiletFixture', 1, 1, 'solid', 160n),
  item('tfWallHung', 'toilet', 'toiletFixture', 1, 1, 'solid', 180n),
  item('tfCreamRound', 'toilet', 'toiletFixture', 1, 1, 'solid', 130n),
  // toilet — toiletStorage
  item('tsSlimRack', 'toilet', 'toiletStorage', 1, 1, 'solid', 70n),
  item('tsMirrorWallCab', 'toilet', 'toiletStorage', 1, 1, 'wall', 110n),
  item('tsLaundryHamper', 'toilet', 'toiletStorage', 1, 1, 'solid', 80n),
  item('tsTowelWarmer', 'toilet', 'toiletStorage', 1, 1, 'wall', 120n),
  item('tsCleanCloset', 'toilet', 'toiletStorage', 1, 1, 'solid', 110n),
  // toilet — toiletLighting
  item('tlSensorNightLight', 'toilet', 'toiletLighting', 1, 1, 'wall', 80n, light(0xffb45c, 0.75, 4.5, 0.85, 0)),
  item('tlCylWallLamp', 'toilet', 'toiletLighting', 1, 1, 'wall', 100n, light(0xffe8c4, 1.5, 7, 1.95, 1)),
  item('tlWoodBracketLamp', 'toilet', 'toiletLighting', 1, 1, 'wall', 110n, light(0xffefd4, 1.6, 7.5, 1.95, 1)),
  item('tlSlimCornerLamp', 'toilet', 'toiletLighting', 1, 1, 'solid', 120n, light(0xffe3b5, 1.8, 8, 2.1, 1)),
  item('tlFrostedTubeWall', 'toilet', 'toiletLighting', 1, 1, 'wall', 130n, light(0xf5faff, 2.0, 8.5, 2.05, 1)),
  item('tlMiniDomeCeiling', 'toilet', 'toiletLighting', 1, 1, 'ceiling', 110n, light(0xfffaf0, 14.5, 11.5, 3.6, 3)),
  item('tlWoodSquareCeiling', 'toilet', 'toiletLighting', 1, 1, 'ceiling', 130n, light(0xffedd0, 15.5, 12.5, 3.58, 3)),

  // study — studyDesk
  item('sdOakStudy', 'study', 'studyDesk', 2, 1, 'solid', 150n, light(0xfff2d6, 1.2, 5.8, 1.5, 0)),
  item('sdDualGaming', 'study', 'studyDesk', 2, 1, 'solid', 240n, light(0x6bc4ff, 1.15, 5.5, 1.55, 0)),
  item('sdExecutiveWood', 'study', 'studyDesk', 3, 2, 'solid', 340n, light(0xffe4b3, 1.35, 6.2, 1.55, 0)),
  item('sdStandingDesk', 'study', 'studyDesk', 2, 1, 'solid', 180n),
  item('sdDraftingTable', 'study', 'studyDesk', 2, 1, 'solid', 170n, light(0xfff9eb, 1.25, 5.8, 1.6, 0)),
  // study — studyBookcase
  item('sbFiveTierOak', 'study', 'studyBookcase', 2, 1, 'solid', 150n),
  item('sbArchFrench', 'study', 'studyBookcase', 2, 1, 'solid', 220n),
  item('sbStepDisplay', 'study', 'studyBookcase', 2, 1, 'solid', 170n),
  item('sbGlassCollector', 'study', 'studyBookcase', 2, 1, 'solid', 260n, light(0xffebd0, 1.1, 5.5, 2.0, 0)),
  item('sbVinylMagRack', 'study', 'studyBookcase', 1, 1, 'solid', 100n),
  // study — studyLighting
  item('slBankerFloorLamp', 'study', 'studyLighting', 1, 1, 'solid', 180n, light(0xe8f5d6, 2.4, 10, 2.3, 2)),
  item('slArchitectSwing', 'study', 'studyLighting', 1, 1, 'wall', 130n, light(0xfffcf2, 2.1, 8.5, 1.95, 1)),
  item('slReadingColumn', 'study', 'studyLighting', 1, 1, 'solid', 150n, light(0xfff8ea, 2.9, 11.5, 2.55, 2)),
  item('slPictureGalleryLight', 'study', 'studyLighting', 2, 1, 'wall', 160n, light(0xffe9c2, 2.0, 8.5, 2.3, 1)),
  item('slSmartRingFloor', 'study', 'studyLighting', 1, 1, 'solid', 200n, light(0xf8fbff, 3.0, 12, 2.45, 2)),
  item('slFullSpecCeiling', 'study', 'studyLighting', 2, 1, 'ceiling', 240n, light(0xfffdf8, 23.5, 18, 3.55, 3)),
  item('slOakFrameCeiling', 'study', 'studyLighting', 2, 2, 'ceiling', 260n, light(0xfff1d8, 21.5, 17, 3.55, 3)),

  // hobby — hobbyMusicArt
  item('hmUprightPiano', 'hobby', 'hobbyMusicArt', 2, 1, 'solid', 280n),
  item('hmGrandPiano', 'hobby', 'hobbyMusicArt', 3, 2, 'solid', 400n),
  item('hmArtEasel', 'hobby', 'hobbyMusicArt', 1, 1, 'solid', 110n),
  item('hmGuitarAmp', 'hobby', 'hobbyMusicArt', 1, 1, 'solid', 140n),
  item('hmPotteryWheel', 'hobby', 'hobbyMusicArt', 1, 1, 'solid', 150n),
  // hobby — hobbyGameMedia
  item('hgRetroArcade', 'hobby', 'hobbyGameMedia', 1, 1, 'solid', 200n, light(0x78c8ff, 1.1, 5.2, 1.7, 0)),
  item('hgPoolTable', 'hobby', 'hobbyGameMedia', 3, 2, 'solid', 360n),
  item('hgBoardGameTable', 'hobby', 'hobbyGameMedia', 2, 2, 'solid', 180n),
  item('hgProjectorScreen', 'hobby', 'hobbyGameMedia', 2, 1, 'wall', 220n),
  item('hgMiniBar', 'hobby', 'hobbyGameMedia', 2, 1, 'solid', 260n, light(0xffb85c, 1.25, 6, 1.6, 0)),
  // hobby — hobbyCraftSport
  item('hcTreadmill', 'hobby', 'hobbyCraftSport', 2, 1, 'solid', 220n),
  item('hcSpinBike', 'hobby', 'hobbyCraftSport', 1, 1, 'solid', 160n),
  item('hcDumbbellRack', 'hobby', 'hobbyCraftSport', 2, 1, 'solid', 140n),
  item('hcSewingBench', 'hobby', 'hobbyCraftSport', 2, 1, 'solid', 170n, light(0xfff5de, 1.15, 5.5, 1.5, 0)),
  item('hcSucculentStand', 'hobby', 'hobbyCraftSport', 1, 1, 'solid', 110n),
  // hobby — hobbyLighting
  item('hlStudioSoftbox', 'hobby', 'hobbyLighting', 1, 1, 'solid', 190n, light(0xffffff, 3.4, 12.5, 2.35, 2)),
  item('hlNeonWallBar', 'hobby', 'hobbyLighting', 2, 1, 'wall', 170n, light(0xff5cd6, 2.1, 9, 2.0, 1)),
  item('hlRgbCornerPole', 'hobby', 'hobbyLighting', 1, 1, 'solid', 180n, light(0x4ce2ff, 2.2, 9.5, 2.0, 1)),
  item('hlStageSpotlight', 'hobby', 'hobbyLighting', 1, 1, 'solid', 220n, light(0xfff0c8, 3.1, 12, 2.45, 2)),
  item('hlLavaAmbientLamp', 'hobby', 'hobbyLighting', 1, 1, 'solid', 140n, light(0xff6e38, 1.35, 6.5, 1.45, 1)),
  item('hlHaloRgbCeiling', 'hobby', 'hobbyLighting', 2, 2, 'ceiling', 280n, light(0xdcebff, 22, 17.5, 3.5, 3)),
  item('hlGeoGridCeiling', 'hobby', 'hobbyLighting', 2, 2, 'ceiling', 300n, light(0xf4f7ff, 23, 18, 3.5, 3)),
]);

export const furnitureById: Readonly<Record<string, FurnitureDef>> = Object.freeze(
  Object.fromEntries(furnitureCatalog.map((def) => [def.id, def])),
);

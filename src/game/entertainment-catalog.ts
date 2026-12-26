export const entertainmentKinds = ['mahjongParlor', 'boardGameClub'] as const;

export type EntertainmentKind = (typeof entertainmentKinds)[number];

const entertainmentKindSet: ReadonlySet<string> = new Set(entertainmentKinds);

export function isEntertainmentKind(kind: string): kind is EntertainmentKind {
  return typeof kind === 'string' && entertainmentKindSet.has(kind);
}

export const entertainmentBuildPrice = 1_500n;

export type EntertainmentDefinition = {
  readonly kind: EntertainmentKind;
  readonly icon: string;
  readonly buildCost: bigint;
  readonly maxCount: bigint;
};

export const entertainmentDefinitions: Readonly<Record<EntertainmentKind, EntertainmentDefinition>> = Object.freeze({
  mahjongParlor: Object.freeze({
    kind: 'mahjongParlor',
    icon: 'mahjong-sign',
    buildCost: entertainmentBuildPrice,
    maxCount: 1n,
  }),
  boardGameClub: Object.freeze({
    kind: 'boardGameClub',
    icon: 'boardgame-sign',
    buildCost: entertainmentBuildPrice,
    maxCount: 1n,
  }),
});

export const entertainmentDefinitionList: readonly EntertainmentDefinition[] = Object.freeze(
  entertainmentKinds.map((kind) => entertainmentDefinitions[kind]),
);

import { countDecorations } from '../game/decoration-economy.ts';
import { managerCapsuleLimit, type HouseCapsuleEntry } from '../game/house-capsules.ts';
import { houseKinds, type HouseKind } from '../game/house-catalog.ts';
import { getHouseInterior, type HouseQualification } from '../game/house-interior.ts';
import { t } from '../i18n/index.ts';
import { buildButton, buildOffer, buildPriceRow, placedBuildingButtons } from './building-cards.ts';
import { compact } from './numbers.ts';

// Copies of one house kind the map takes (decorationAtLimit in src/game/decoration-economy.ts).
const housesPerKind = 3;
// public/ui-icons/<id>.webp; canvas-ui.ts registers these ids.
export const houseKindIcons: Record<HouseKind, string> = {
  studioCabin: 'house-type-studio-cabin',
  villa: 'house-type-villa',
  villaLuxury: 'house-type-villa-luxury',
  villaPalace: 'house-type-villa-palace',
};
const capsuleRow = { icon: 'time-capsule', valueIcon: true, compact: true, noWrap: true };

export function houseDisplayName(world, house): string {
  return getHouseInterior(world, house?.instanceId)?.name || t('harbor.' + house.kind);
}

// Names of the furniture groups (as in the decorate drawer) a house still needs to be livable.
export function missingHouseFurniture(qualification: HouseQualification): string[] {
  const groups: [boolean, string][] = [
    [qualification.hasBed, 'bedroomBed'],
    [qualification.hasToilet, 'toiletFixture'],
    [qualification.hasBath, 'bathroomTub'],
    [qualification.hasStove, 'kitchenCounter'],
    [qualification.hasDiningTable, 'kitchenDining'],
  ];
  return groups.filter(([owned]) => !owned).map(([, sub]) => t('house.subs.' + sub));
}

function renderOverview(ui, limit) {
  ui.card((card) => {
    card.heading(t('housing.overview.title'), { size: 18 });
    card.row(t('housing.overview.tomorrow'), compact(limit.total), {
      ...capsuleRow, tone: 'green', help: ui.pageHelp?.('houseCapsules', 'house'),
    });
  }, { padding: 10, gap: 6 });
}

function renderHouse(cell, ui, entry: HouseCapsuleEntry) {
  const { instanceId, kind, qualification, rooms, furnishedRooms, quota, fullQuota } = entry;
  cell.card((card) => {
    card.item(houseKindIcons[kind], houseDisplayName(ui.w, entry), t('harbor.' + kind), {
      iconSize: 40,
      titleSize: 16,
      badges: [qualification.qualified
        ? { label: t('housing.house.qualified'), tone: 'green' }
        : { label: t('housing.house.unqualified'), tone: 'danger' }],
      badgeSize: 12,
    });
    // Furnished rooms add to the quota only once the house is livable.
    if (qualification.qualified) {
      card.row(t('housing.house.furnished'), t('housing.house.rooms', {
        done: compact(furnishedRooms), total: compact(rooms.length),
      }), { compact: true, noWrap: true });
    }
    card.row(t('housing.house.quota'), `${compact(quota)} / ${compact(fullQuota)}`, capsuleRow);
  }, {
    padding: 8,
    gap: 5,
    showArrow: false,
    footer: (footer) => placedBuildingButtons(footer, ui, instanceId),
  });
}

function renderKind(cell, ui, kind: HouseKind, counts) {
  const offer = buildOffer(ui.w, kind, counts);
  cell.card((card) => {
    card.item(houseKindIcons[kind], t('harbor.' + kind), undefined, { iconSize: 40, titleSize: 16 });
    card.row(t('housing.kinds.built'), `${compact(counts[kind] ?? 0n)} / ${housesPerKind}`, { compact: true, noWrap: true });
    buildPriceRow(card, offer);
  }, {
    padding: 8,
    gap: 5,
    style: 'subtle',
    showArrow: false,
    footer: (footer) => buildButton(footer, ui, offer),
  });
}

export function renderHousing(ui) {
  const limit = managerCapsuleLimit(ui.w);
  const counts = countDecorations(ui.w.decorations ?? []);
  renderOverview(ui, limit);
  if (limit.houses.length) {
    ui.heading(t('housing.house.heading'), { size: 18 });
    // Two houses a row; one left over takes the whole row.
    const paired = limit.houses.length - limit.houses.length % 2;
    if (paired) {
      ui.scrollList(limit.houses.slice(0, paired), (cell, entry) => renderHouse(cell, ui, entry), {
        columns: 2, equalHeight: true,
      });
    }
    ui.scrollList(limit.houses.slice(paired), (cell, entry) => renderHouse(cell, ui, entry));
  }
  ui.heading(t('housing.kinds.heading'), { size: 18 });
  ui.scrollList(houseKinds, (cell, kind) => renderKind(cell, ui, kind, counts), { columns: 'auto', equalHeight: true });
}

import { countDecorations } from '../game/decoration-economy.ts';
import { entertainmentIncome } from '../game/entertainment-business.ts';
import { entertainmentDefinitions, entertainmentKinds, type EntertainmentKind } from '../game/entertainment-catalog.ts';
import { t } from '../i18n/index.ts';
import { buildButton, buildOffer, buildPriceRow, placedBuildingButtons } from './building-cards.ts';
import { compact } from './numbers.ts';

const mutedSmall = { muted: true, fontSize: 13 };
const incomeRow = { icon: 'decoration-shell', valueIcon: true, compact: true, noWrap: true };

// Income is counted in 1/10,000 platinum coins. One decimal, cut off instead of rounded up.
export function incomeText(bp: bigint): string {
  const tenths = bp / 1_000n;
  const whole = tenths / 10n;
  return whole >= 10_000n ? compact(whole) : `${compact(whole)}.${tenths % 10n}`;
}

function renderOverview(ui, income) {
  ui.card((card) => {
    card.heading(t('entertainmentBusiness.overview.title'), { size: 18 });
    card.row(t('entertainmentBusiness.overview.hourly'), incomeText(income.hourlyBpTotal), {
      ...incomeRow, tone: 'green', help: ui.pageHelp?.('entertainmentIncome', 'entertainment'),
    });
  }, { padding: 10, gap: 6 });
}

function renderBuilding(cell, ui, kind: EntertainmentKind, income, counts) {
  const building = ui.w.decorations?.find((item) => item.kind === kind);
  const offer = building ? undefined : buildOffer(ui.w, kind, counts);
  const badge = building
    ? { label: t('entertainmentBusiness.status.open'), tone: 'green' }
    : { label: t(offer.stock > 0n ? 'entertainmentBusiness.status.stored' : 'entertainmentBusiness.status.unbuilt'), tone: 'plain' };
  cell.card((card) => {
    card.item(entertainmentDefinitions[kind].icon, t('harbor.' + kind), undefined, {
      iconSize: 40, titleSize: 16, badges: [badge], badgeSize: 12,
    });
    if (building) {
      card.row(t('entertainmentBusiness.overview.hourly'), incomeText(income.hourlyBpEach), incomeRow);
    } else {
      card.text(t('entertainmentBusiness.status.unbuiltHint'), mutedSmall);
      buildPriceRow(card, offer);
    }
  }, {
    padding: 8,
    gap: 5,
    style: building ? undefined : 'subtle',
    showArrow: false,
    footer: (footer) => {
      if (building) placedBuildingButtons(footer, ui, building.instanceId);
      else buildButton(footer, ui, offer);
    },
  });
}

export function renderEntertainment(ui) {
  const income = entertainmentIncome(ui.w);
  const counts = countDecorations(ui.w.decorations ?? []);
  renderOverview(ui, income);
  ui.heading(t('entertainmentBusiness.list.heading'), {
    size: 18,
    aside: t('commerce.list.count', {
      built: compact(entertainmentKinds.filter((kind) => counts[kind]).length), total: compact(entertainmentKinds.length),
    }),
    asideNoWrap: true,
  });
  ui.scrollList(entertainmentKinds, (cell, kind) => renderBuilding(cell, ui, kind, income, counts), {
    columns: 'auto', equalHeight: true,
  });
}

import { countDecorations, decorationAtLimit, decorationQuote } from '../game/decoration-economy.ts';
import { t } from '../i18n/index.ts';
import { compact } from './numbers.ts';

// Building buttons shared by the shop, entertainment and house management pages.

export type BuildOffer = {
  readonly kind: string;
  readonly stock: bigint;
  readonly cost: bigint;
  readonly atLimit: boolean;
  readonly affordable: boolean;
};

// Pass one `placed` count for a whole list.
export function buildOffer(world, kind: string, placed = countDecorations(world.decorations ?? [])): BuildOffer {
  const { stock, cost } = decorationQuote(world, kind, null, placed);
  return {
    kind, stock, cost, atLimit: decorationAtLimit(kind, placed), affordable: (world.decorationShells ?? 0n) >= cost,
  };
}

export function shellShortfallReason(cost: bigint, shells: bigint): string {
  const missing = cost > shells ? cost - shells : 1n;
  return t('commerce.reason.shellShort', { amount: compact(missing) });
}

// The price of a building that would be bought; a stored or fully built kind has none.
export function buildPriceRow(target, offer: BuildOffer) {
  if (offer.atLimit || offer.stock > 0n) return;
  target.row(t('commerce.upgrade.cost'), compact(offer.cost), {
    icon: 'decoration-shell', valueIcon: true, iconBeforeValue: true, compact: true, noWrap: true,
    tone: offer.affordable ? undefined : 'danger',
  });
}

// 「前往建造」, or 「去摆放」 (free) while one is in storage. Both start placement on the map.
export function buildButton(target, ui, offer: BuildOffer, guide?: string) {
  const { kind, stock, cost, atLimit, affordable } = offer;
  const label = atLimit ? 'commerce.actions.fullyBuilt' : !affordable ? 'harbor.shellShort'
    : stock > 0n ? 'commerce.actions.goPlace' : 'commerce.actions.goBuild';
  target.button(t(label), () => ui.openBuildOnMap?.(kind), {
    tone: atLimit ? 'plain' : 'gold',
    disabled: atLimit || !affordable,
    reason: atLimit ? t('harbor.decorLimit')
      : affordable ? undefined : shellShortfallReason(cost, ui.w.decorationShells ?? 0n),
    guide,
  });
}

// A placed house or entertainment building: go inside, or see it on the map with its action bubble.
export function placedBuildingButtons(target, ui, instanceId: number) {
  target.buttons([
    { label: t('commerce.actions.enter'), tone: 'gold', onClick: () => ui.enterBuilding(instanceId) },
    { label: t('commerce.actions.viewOnMap'), onClick: () => ui.showBuildingOnMap(instanceId) },
  ], { style: 'production' });
}

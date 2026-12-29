import {
  availableToStockShop,
  commerceTrafficBonus,
  isShopPlaced,
  shopEffectiveRateBp,
  shopMarketingUpgradeOffer,
  shopMarkupBreakdown,
  shopRemainingSellMs,
  shopRestockStrategies,
  shopStockVisualTier,
  shopStorageUpgradeOffer,
  shopTotalStock,
  shopUnitPrice,
  type ShopRestockStrategy,
} from '../game/commerce.ts';
import { countDecorations, decorationQuote } from '../game/decoration-economy.ts';
import { marketRate } from '../game/market.ts';
import {
  isShopKind,
  itemsForShop,
  shopDefinitions,
  shopKinds,
  shopStorageCapacity,
  type ShopKind,
  type ShopStockTier,
} from '../game/shop-catalog.ts';
import { itemName } from '../i18n/game-text.ts';
import { t } from '../i18n/index.ts';
import { roboticLine } from './manager-dialogue.ts';
import { compact } from './numbers.ts';
import { remainingTime } from './production-pages.ts';

const mutedSmall = { muted: true, fontSize: 13 };
const tierTones: Readonly<Record<ShopStockTier, string>> = {
  0: 'danger',
  1: 'orange',
  2: 'gold',
  3: 'teal',
  4: 'green',
};

// Stored shop levels start at 0 (no upgrades yet); players see them starting at 1.
// Special case: new level systems start at 1 everywhere, see docs/development.md「等级初始值」.
function displayedShopLevel(level: number): number {
  return level + 1;
}

function formatBpMultiplier(bp: number): string {
  return (bp / 10_000).toFixed(2);
}

function formatRatePerMinute(rateBp: bigint): string {
  const whole = rateBp / 10_000n;
  const rem = rateBp % 10_000n;
  if (rem === 0n || whole >= 10_000n) return compact(whole);
  const hundredths = Number((rem * 100n) / 10_000n);
  if (hundredths <= 0) return compact(whole);
  const frac = String(hundredths).padStart(2, '0').replace(/0+$/, '');
  return `${compact(whole)}.${frac}`;
}

function compareBigIntDesc(a: bigint, b: bigint): number {
  return a > b ? -1 : a < b ? 1 : 0;
}

function compareIds(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function hasPlacedShop(world): boolean {
  return shopKinds.some((kind) => isShopPlaced(world, kind));
}

export function shopManagerHint(world, shopKind: ShopKind, role: string, gender: string) {
  const shop = world?.commerce?.shops?.[shopKind];
  const capacity = shopStorageCapacity(shop?.storageLevel ?? 0, shopKind);
  const total = shopTotalStock(world, shopKind);
  const rateBp = shopEffectiveRateBp(world, shopKind);
  const voice = role === 'robot' ? 'robot' : gender;
  const shopName = t(`commerce.shops.${shopKind}`);
  let key: 'emptyRestockable' | 'emptyNoGoods' | 'full' | 'selling';
  let params: Record<string, string>;
  if (total <= 0n) {
    const hasRestockable = itemsForShop(shopKind).some((id) => availableToStockShop(world, id) > 0n);
    key = hasRestockable ? 'emptyRestockable' : 'emptyNoGoods';
    params = { shop: shopName };
  } else if (capacity > 0n && total >= capacity) {
    key = 'full';
    params = { shop: shopName, rate: formatRatePerMinute(rateBp) };
  } else {
    key = 'selling';
    params = { shop: shopName, stock: compact(total), rate: formatRatePerMinute(rateBp) };
  }
  const text = t(`commerce.shopHint.${key}.${voice}`, params);
  const emphasis = [...new Set(Array.from(text.matchAll(/「([^」]+)」/g), (match) => match[1]))];
  const hint = { text, emphasis };
  return role === 'robot' ? roboticLine(hint) : hint;
}

function shopCanRestock(world, kind: ShopKind): boolean {
  if (!isShopPlaced(world, kind)) return false;
  const level = world?.commerce?.shops?.[kind]?.storageLevel ?? 0;
  const capacity = shopStorageCapacity(level, kind);
  if (shopTotalStock(world, kind) >= capacity) return false;
  return itemsForShop(kind).some((id) => availableToStockShop(world, id) > 0n);
}

// The 「预计售完」 times as drawn. They follow the commerce clock without any other change of the world, so
// the view rebuilds the page or shop dialog showing them when one of these texts changes.
export function shopRemainingTexts(world, kinds: readonly ShopKind[]): (string | null)[] {
  return kinds.map((kind) => {
    const remainingMs = shopRemainingSellMs(world, kind);
    return remainingMs === null ? null : remainingTime(remainingMs);
  });
}

// 商业管理楼屋顶感叹号提醒：存在已建商店、该店库存为 0 且总仓有该店可安全补货商品时点亮。
export function hasCommerceRestockAlert(world): boolean {
  if (!world?.decorations?.length) return false;
  for (const kind of shopKinds) {
    if (!isShopPlaced(world, kind)) continue;
    if (shopTotalStock(world, kind) > 0n) continue;
    if (itemsForShop(kind).some((id) => availableToStockShop(world, id) > 0n)) return true;
  }
  return false;
}

function shellShortfallReason(cost: bigint, shells: bigint): string {
  const missing = cost > shells ? cost - shells : 1n;
  return t('commerce.reason.shellShort', { amount: compact(missing) });
}

function renderOverview(ui, placedKinds: ShopKind[]) {
  const markup = shopMarkupBreakdown(ui.w);
  const traffic = commerceTrafficBonus(ui.w);
  const anyRestockable = placedKinds.some((kind) => shopCanRestock(ui.w, kind));
  const restockReason = placedKinds.length === 0
    ? t('commerce.reason.noPlacedShops')
    : t('commerce.reason.nothingToRestock');

  ui.card((card) => {
    card.heading(t('commerce.overview.title'), { size: 18 });
    card.row(
      t('commerce.overview.markupLabel'),
      t('commerce.overview.markupTotal', { total: formatBpMultiplier(markup.totalExtraBp) }),
      {
        compact: true,
        noWrap: true,
        tone: 'green',
        divider: true,
        help: ui.pageHelp?.('commerceMarkup', 'commerce'),
      },
    );
    card.row(
      t('commerce.overview.speedLabel'),
      t('commerce.overview.speedTotal', { percent: compact(Math.round(traffic.bonusBp / 100)) }),
      {
        compact: true,
        noWrap: true,
        tone: traffic.bonusBp > 0 ? 'green' : undefined,
        help: ui.pageHelp?.('commerceSpeed', 'commerce'),
      },
    );
  }, { padding: 10, gap: 6 });

  ui.button(
    t('commerce.actions.restockAll'),
    () => ui.action('restockAllShops'),
    { tone: 'gold', disabled: !anyRestockable, reason: restockReason },
  );
}

function renderShopList(ui, placedSet: ReadonlySet<ShopKind>) {
  ui.heading(t('commerce.list.heading'), {
    size: 18,
    aside: t('commerce.list.count', { built: compact(placedSet.size), total: compact(shopKinds.length) }),
    asideNoWrap: true,
  });

  const placedCounts = countDecorations(ui.w.decorations ?? []);
  const shells: bigint = ui.w.decorationShells ?? 0n;

  ui.scrollList(shopKinds, (cell, kind) => {
    const def = shopDefinitions[kind];
    const placed = placedSet.has(kind);
    const shop = ui.w.commerce?.shops?.[kind];
    const capacity = shopStorageCapacity(shop?.storageLevel ?? 0, kind);
    const total = shopTotalStock(ui.w, kind);
    const tier = shopStockVisualTier(ui.w, kind);
    const rateBp = shopEffectiveRateBp(ui.w, kind);
    const remainingMs = placed ? shopRemainingSellMs(ui.w, kind) : null;

    const badges = placed
      ? [
          { label: t('commerce.status.open'), tone: 'green' },
          { label: t(`commerce.tiers.${tier}`), tone: tierTones[tier] },
        ]
      : [{ label: t('commerce.status.unbuilt'), tone: 'plain' }];

    cell.card((card) => {
      card.item(def.icon, t(`commerce.shops.${kind}`), undefined, {
        iconSize: 40,
        titleSize: 16,
        badges,
        badgeSize: 12,
      });
      if (placed) {
        card.row(
          t('commerce.status.rateLabel'),
          t('commerce.status.perMinute', { rate: formatRatePerMinute(rateBp) }),
          { compact: true, noWrap: true },
        );
        card.row(t('commerce.status.stockLabel'), `${compact(total)} / ${compact(capacity)}`, {
          compact: true,
          noWrap: true,
        });
        if (remainingMs != null) {
          card.row(t('commerce.status.remainingLabel'), remainingTime(remainingMs), { compact: true, noWrap: true });
        }
        const fraction = capacity > 0n ? Math.min(1, Number((total * 1000n) / capacity) / 1000) : 0;
        card.goalProgress(fraction, { complete: total >= capacity && capacity > 0n });
      } else {
        card.text(t('commerce.status.unbuiltHint'), mutedSmall);
      }
    }, {
      padding: 8,
      gap: 5,
      style: placed ? undefined : 'subtle',
      showArrow: false,
      onClick: placed ? () => openShopDetail(ui, kind) : undefined,
      footer: (footer) => {
        if (placed) {
          footer.button(
            t('commerce.actions.viewShop'),
            () => openShopDetail(ui, kind),
            { tone: 'plain', guide: `commerce:open:${kind}` },
          );
        } else {
          const quote = decorationQuote(ui.w, kind, null, placedCounts);
          const affordable = shells >= quote.cost;
          footer.button(
            t(affordable ? 'commerce.actions.goBuild' : 'harbor.shellShort'),
            () => ui.openBuildCommerce?.(kind),
            {
              tone: 'gold',
              disabled: !affordable,
              reason: affordable ? undefined : shellShortfallReason(quote.cost, shells),
              guide: `commerce:build:${kind}`,
            },
          );
        }
      },
    });
  }, { columns: 'auto', equalHeight: true });
}

function renderUpgradeCards(ui, shopKind: ShopKind) {
  const storageOffer = shopStorageUpgradeOffer(ui.w, shopKind);
  const marketingOffer = shopMarketingUpgradeOffer(ui.w, shopKind);
  const traffic = commerceTrafficBonus(ui.w);
  const shells: bigint = ui.w.decorationShells ?? 0n;

  ui.scrollList(['storage', 'marketing'] as const, (cell, mode) => {
    if (mode === 'storage' && storageOffer) {
      const badges = [
        {
          label: storageOffer.atMax
            ? t('commerce.upgrade.maxed')
            : t('commerce.upgrade.level', { level: compact(displayedShopLevel(storageOffer.level)) }),
          tone: storageOffer.atMax ? 'green' : 'blue',
        },
      ];
      cell.card((card) => {
        card.heading(t('commerce.upgrade.storageTitle'), { size: 16 });
        card.badges(badges);
        card.row(
          t('commerce.upgrade.capacity'),
          storageOffer.atMax
            ? compact(storageOffer.currentCapacity)
            : t('commerce.upgrade.change', {
                from: compact(storageOffer.currentCapacity),
                to: compact(storageOffer.nextCapacity),
              }),
          { compact: true, noWrap: true },
        );
        if (!storageOffer.atMax) {
          card.row(t('commerce.upgrade.cost'), compact(storageOffer.cost), {
            icon: 'decoration-shell',
            valueIcon: true,
            iconBeforeValue: true,
            compact: true,
            noWrap: true,
            tone: storageOffer.affordable ? 'green' : 'danger',
          });
        }
      }, {
        padding: 8,
        gap: 5,
        showArrow: false,
        footer: (footer) => {
          footer.button(
            t(storageOffer.atMax ? 'commerce.upgrade.maxed' : 'commerce.upgrade.button'),
            () => ui.action('upgradeShopStorage', shopKind, storageOffer.cost),
            {
              tone: storageOffer.atMax ? 'plain' : 'gold',
              disabled: storageOffer.atMax || !storageOffer.affordable,
              reason: storageOffer.atMax
                ? t('commerce.reason.atMax')
                : shellShortfallReason(storageOffer.cost, shells),
              guide: `commerce:upgradeStorage:${shopKind}`,
            },
          );
        },
      });
      return;
    }

    if (mode === 'marketing' && marketingOffer) {
      const currentActualBp = marketingOffer.currentBaseRate * BigInt(traffic.multiplierBp);
      const nextActualBp = marketingOffer.nextBaseRate * BigInt(traffic.multiplierBp);
      const badges = [
        {
          label: marketingOffer.atMax
            ? t('commerce.upgrade.maxed')
            : t('commerce.upgrade.level', { level: compact(displayedShopLevel(marketingOffer.level)) }),
          tone: marketingOffer.atMax ? 'green' : 'blue',
        },
      ];
      cell.card((card) => {
        card.heading(t('commerce.upgrade.marketingTitle'), { size: 16 });
        card.badges(badges);
        card.row(
          t('commerce.upgrade.actualRate'),
          marketingOffer.atMax
            ? t('commerce.status.perMinute', { rate: formatRatePerMinute(currentActualBp) })
            : t('commerce.upgrade.change', {
                from: formatRatePerMinute(currentActualBp),
                to: formatRatePerMinute(nextActualBp),
              }),
          { compact: true, noWrap: true, tone: 'green' },
        );
        if (!marketingOffer.atMax) {
          card.row(t('commerce.upgrade.cost'), compact(marketingOffer.cost), {
            icon: 'decoration-shell',
            valueIcon: true,
            iconBeforeValue: true,
            compact: true,
            noWrap: true,
            tone: marketingOffer.affordable ? 'green' : 'danger',
          });
        }
      }, {
        padding: 8,
        gap: 5,
        showArrow: false,
        footer: (footer) => {
          footer.button(
            t(marketingOffer.atMax ? 'commerce.upgrade.maxed' : 'commerce.upgrade.button'),
            () => ui.action('upgradeShopMarketing', shopKind, marketingOffer.cost),
            {
              tone: marketingOffer.atMax ? 'plain' : 'gold',
              disabled: marketingOffer.atMax || !marketingOffer.affordable,
              reason: marketingOffer.atMax
                ? t('commerce.reason.atMax')
                : shellShortfallReason(marketingOffer.cost, shells),
              guide: `commerce:upgradeMarketing:${shopKind}`,
            },
          );
        },
      });
    }
  }, { columns: 'auto', equalHeight: true });
}

function renderShopDetail(ui, shopKind: ShopKind) {
  const def = shopDefinitions[shopKind];
  const shop = ui.w.commerce?.shops?.[shopKind];
  const capacity = shopStorageCapacity(shop?.storageLevel ?? 0, shopKind);
  const total = shopTotalStock(ui.w, shopKind);
  const free = capacity > total ? capacity - total : 0n;
  const tier = shopStockVisualTier(ui.w, shopKind);
  const rateBp = shopEffectiveRateBp(ui.w, shopKind);
  const remainingMs = shopRemainingSellMs(ui.w, shopKind);
  const strategy: ShopRestockStrategy = shop?.restockStrategy ?? 'highestPrice';
  const restockable = shopCanRestock(ui.w, shopKind);

  // 顶部商店状态区（复刻产线详情布局：左侧图标+移动按钮、竖线分隔、右侧店名与徽章，下方库存进度）
  ui.feature(def.icon, (copy) => {
    copy.heading(t(`commerce.shops.${shopKind}`), { size: 21 });
    copy.badges([
      { label: t(`commerce.tiers.${tier}`), tone: tierTones[tier] },
      { label: t('commerce.status.perMinute', { rate: formatRatePerMinute(rateBp) }), tone: 'blue' },
    ], { style: 'production' });
  }, {
    ratio: 0.25,
    align: 'center',
    moveAction: {
      icon: 'harbor-build',
      label: t('commerce.actions.moveShop'),
      run: () => ui.editShopOnMap?.(shopKind),
    },
  });
  const fraction = capacity > 0n ? Math.min(1, Number((total * 1000n) / capacity) / 1000) : 0;
  ui.row(t('commerce.status.stockLabel'), `${compact(total)} / ${compact(capacity)}`, {
    compact: true,
    noWrap: true,
  });
  if (remainingMs != null) {
    ui.row(t('commerce.status.remainingLabel'), remainingTime(remainingMs), {
      compact: true,
      noWrap: true,
    });
  }
  ui.goalProgress(fraction, { complete: total >= capacity && capacity > 0n });

  // 卡片 2：一键补货专属组（策略选择 + 一键补货按钮）
  ui.card((card) => {
    card.heading(t('commerce.strategy.groupTitle'), { size: 16 });
    card.tabs(
      shopRestockStrategies.map((key) => ({ key, label: t(`commerce.strategy.${key}`) })),
      strategy,
      (next: ShopRestockStrategy) => {
        if (next === strategy) return;
        void ui.action('setShopRestockStrategy', shopKind, next);
      },
      { style: 'segmented', compact: true, keepScroll: true },
    );
    card.button(
      t('commerce.actions.restock'),
      () => ui.action('restockShop', shopKind),
      {
        tone: 'gold',
        disabled: !restockable,
        reason: free <= 0n ? t('commerce.reason.shopFull') : t('commerce.reason.nothingToRestock'),
        guide: `commerce:restock:${shopKind}`,
      },
    );
  }, { padding: 10, gap: 6 });

  // 库存与营销升级区
  renderUpgradeCards(ui, shopKind);

  // 当前店内库存列表
  ui.heading(t('commerce.stock.heading', { count: compact(total), cap: compact(capacity) }), {
    size: 17,
    aside: remainingMs != null ? remainingTime(remainingMs) : undefined,
    asideNoWrap: true,
  });
  const stockedEntries = Object.entries(shop?.stock ?? {})
    .filter(([, qty]) => typeof qty === 'bigint' && qty > 0n)
    .map(([id, qty]) => ({
      id,
      qty: qty as bigint,
      price: shopUnitPrice(ui.w, id),
      rate: marketRate(ui.w, id),
    }))
    .sort((a, b) => compareBigIntDesc(a.price, b.price) || compareIds(a.id, b.id));

  if (!stockedEntries.length) {
    ui.empty(t('commerce.stock.empty'), { height: 72 });
  } else {
    ui.scrollList(stockedEntries, (cell, entry) => {
      const half = entry.qty >= 2n ? entry.qty / 2n : 0n;
      cell.card((card) => {
        card.item(
          entry.id,
          itemName(entry.id),
          t('commerce.stock.itemDetail', { count: compact(entry.qty), price: compact(entry.price) }),
          { iconSize: 40, titleSize: 16, marketRate: entry.rate || undefined },
        );
        card.buttons([
          ...(half > 0n
            ? [{
                label: t('commerce.stock.withdrawHalf'),
                onClick: () => ui.action('withdrawFromShop', shopKind, entry.id, half),
              }]
            : []),
          {
            label: t('commerce.stock.withdrawAll'),
            onClick: () => ui.action('withdrawFromShop', shopKind, entry.id, entry.qty),
          },
        ], { style: 'production' });
      }, { padding: 8, gap: 6, showArrow: false });
    });
  }

  // 可上架商品列表（手动补货）
  ui.heading(t('commerce.restockList.heading'), { size: 17 });
  const manualCandidates = itemsForShop(shopKind)
    .filter((id) => (ui.w.inventory?.[id] ?? 0n) > 0n)
    .map((id) => ({
      id,
      owned: (ui.w.inventory[id] ?? 0n) as bigint,
      price: shopUnitPrice(ui.w, id),
      rate: marketRate(ui.w, id),
    }))
    .sort((a, b) => compareBigIntDesc(a.price, b.price) || compareIds(a.id, b.id));

  if (!manualCandidates.length) {
    ui.empty(t('commerce.restockList.empty'), { height: 72 });
  } else {
    ui.scrollList(manualCandidates, (cell, entry) => {
      const maxDeposit = entry.owned < free ? entry.owned : free;
      const shopFull = free <= 0n;
      cell.card((card) => {
        card.item(
          entry.id,
          itemName(entry.id),
          t('commerce.restockList.itemDetail', { count: compact(entry.owned), price: compact(entry.price) }),
          { iconSize: 40, titleSize: 16, marketRate: entry.rate || undefined },
        );
        const actions = [];
        if (shopFull) {
          actions.push({
            label: t('commerce.restockList.shopFull'),
            disabled: true,
            reason: t('commerce.reason.shopFull'),
            onClick: () => {},
          });
        } else {
          if (maxDeposit >= 2n) {
            const halfDeposit = maxDeposit / 2n;
            actions.push({
              label: t('commerce.restockList.depositHalf', { count: compact(halfDeposit) }),
              onClick: () => ui.action('depositToShop', shopKind, entry.id, halfDeposit),
            });
          }
          actions.push({
            label: t(
              entry.owned <= free ? 'commerce.restockList.depositAll' : 'commerce.restockList.fillShelf',
              { count: compact(maxDeposit) },
            ),
            tone: 'gold',
            onClick: () => ui.action('depositToShop', shopKind, entry.id, maxDeposit),
          });
        }
        card.buttons(actions, { style: 'production' });
      }, { padding: 8, gap: 6, showArrow: false });
    });
  }
}

export function openShopDetail(ui, shopKind: ShopKind) {
  if (!isShopKind(shopKind) || !isShopPlaced(ui.w, shopKind)) return;
  ui.dialog(
    () => t(`commerce.shops.${shopKind}`),
    (dlg) => renderShopDetail(dlg, shopKind),
    { flow: 'commerce-shop', shopKind, available: (w) => isShopPlaced(w, shopKind) },
  );
}

export function renderCommerce(ui) {
  const placedKinds = shopKinds.filter((kind) => isShopPlaced(ui.w, kind));
  const placedSet = new Set<ShopKind>(placedKinds);

  renderOverview(ui, placedKinds);
  renderShopList(ui, placedSet);

  if (isShopKind(ui.local.openShopKind)) {
    const pendingShop = ui.local.openShopKind;
    delete ui.local.openShopKind;
    if (placedSet.has(pendingShop)) {
      openShopDetail(ui, pendingShop);
    }
  }
}

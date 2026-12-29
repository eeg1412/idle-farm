// Display names of the internal page and tab keys (src/view/navigation.ts routes). The keys,
// route slugs and URLs keep their values; only what the player reads comes from the nav pack.
import { t } from './index.ts';

const pageKeys = {
  庄园: 'estate',
  工坊: 'workshop',
  田地: 'fields',
  畜牧: 'livestock',
  鱼塘: 'fish',
  矿洞: 'mining',
  料坊: 'processing',
  工房: 'refining',
  仓库: 'warehouse',
  订单中心: 'orders',
  行脚商: 'merchant',
  商业: 'commerce',
  娱乐: 'entertainment',
  房屋: 'house',
  买入: 'merchantBuy',
  卖出: 'merchantSell',
  远征: 'merchantExpedition',
  研究: 'research',
  品种配方: 'recipes',
  品质: 'quality',
  经营改良: 'efficiency',
  经营: 'management',
  角色管理: 'managers',
  成就: 'achievements',
  统计: 'statistics',
  出售庄园历史: 'farmSaleHistory',
  图鉴: 'catalog',
  用途: 'catalogUses',
  任务: 'tasks',
  未完成: 'tasksActive',
  已完成: 'tasksDone',
  设置: 'settings',
  出售庄园: 'farmSale',
};
const warned = new Set();

function developmentBuild() {
  try { return Boolean(import.meta.env?.DEV); } catch { return false; }
}

export function pageLabel(pageId) {
  if (pageId === '未达成' || pageId === '已达成') {
    return t(pageId === '已达成' ? 'management.achievements.tabs.done' : 'management.achievements.tabs.open');
  }
  const key = pageKeys[pageId];
  if (key) return t(`nav.${key}`);
  if (developmentBuild() && !warned.has(pageId)) {
    warned.add(pageId);
    console.warn(`[i18n] no nav text for page: ${pageId}`);
  }
  return String(pageId);
}

// The home page (internal key 庄园) as the menu names it: 「大地图」.
export function homeLabel() {
  return t('nav.map');
}

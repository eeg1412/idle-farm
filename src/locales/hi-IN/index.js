// 印度印地语语言包入口，面向所有印地语用户。汇总全部分类与排版信息，由 src/i18n/index.js 动态加载。
import common from './common.js';
import boot from './boot.js';
import save from './save.js';
import nav from './nav.js';
import hud from './hud.js';
import language from './language.js';
import estate from './estate.js';
import management from './management.js';
import production from './production.js';
import research from './research.js';
import managers from './managers.js';
import dialogue from './dialogue.js';
import help from './help.js';
import orders from './orders.js';
import merchant from './merchant.js';
import onboarding from './onboarding.js';
import harbor from './harbor.js';
import game from './game.js';
import items from './items.js';
import subjects from './subjects.js';

export default {
  // 只含排版设置；语言代码、自称名与覆盖的浏览器语言登记在 src/i18n/index.js 的 locales。
  meta: {
    fontFamily: '"Noto Sans Devanagari", Mangal, "Kohinoor Devanagari", system-ui, sans-serif',
    lineBreak: 'word',
  },
  messages: {
    harbor,
    common, boot, save, nav, hud, language, estate, management, production, research,
    managers, dialogue, help, orders, merchant, onboarding, game, items, subjects,
  },
};

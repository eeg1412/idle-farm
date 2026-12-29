// 印度印地语语言包入口，面向所有印地语用户。汇总全部分类与排版信息，由 src/i18n/index.ts 动态加载。
import common from './common.ts';
import boot from './boot.ts';
import save from './save.ts';
import cloudSave from './cloudSave.ts';
import nav from './nav.ts';
import hud from './hud.ts';
import language from './language.ts';
import estate from './estate.ts';
import management from './management.ts';
import production from './production.ts';
import research from './research.ts';
import managers from './managers.ts';
import dialogue from './dialogue.ts';
import help from './help.ts';
import orders from './orders.ts';
import merchant from './merchant.ts';
import commerce from './commerce.ts';
import entertainmentBusiness from './entertainmentBusiness.ts';
import housing from './housing.ts';
import onboarding from './onboarding.ts';
import playGuide from './playGuide.ts';
import harbor from './harbor.ts';
import house from './house.ts';
import mahjong from './mahjong.ts';
import boardgame from './boardgame.ts';
import entertainment from './entertainment.ts';
import manorProfile from './manorProfile.ts';
import game from './game.ts';
import items from './items.ts';
import subjects from './subjects.ts';

export default {
  // 只含排版设置；语言代码、自称名与覆盖的浏览器语言登记在 src/i18n/index.ts 的 locales。
  meta: {
    fontFamily: '"Noto Sans Devanagari", Mangal, "Kohinoor Devanagari", system-ui, sans-serif',
    lineBreak: 'word',
  },
  messages: {
    harbor,
    house,
    mahjong,
    boardgame,
    entertainment,
    manorProfile,
    common, boot, save, cloudSave, nav, hud, language, estate, management, production, research,
    managers, dialogue, help, orders, merchant, commerce, entertainmentBusiness, housing, onboarding, playGuide, game, items, subjects,
  },
};

// 对局词条分组：麻将馆、桌游社与两者共用的战绩统计。由 src/i18n/index.ts 的 loadTextGroup('games') 动态加载。
import mahjong from './mahjong.ts';
import boardgame from './boardgame.ts';
import entertainment from './entertainment.ts';

export default { mahjong, boardgame, entertainment };

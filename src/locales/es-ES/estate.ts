// Español de España para todas las variantes de español (es).
export default {
  // 用途：大地图行脚商上方气泡，远征已装货未出发时显示（文字区约 116px，12px 字，单行缩小）｜上限：全角 9／半角 17
  merchantCart: '¡Cargado, sin partir!',
  mapWish: {
    // 用途：大地图心愿台词中多个心愿物品之间的分隔符（台词的 {item} 为「行内图标 + 物品名」以此连接）｜上限：全角 1／半角 2
    itemSeparator: ', ',
  },
  surprise: {
    // 用途：大地图拾遗的时空胶囊奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    capsules: 'Cápsulas espaciotemporales +{count}',
    // 用途：大地图拾遗的普通研发点奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    research: 'Puntos básicos de investigación +{count}',
    // 用途：大地图拾遗的铂金币奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    shells: 'Monedas de platino +{count}',
    // 用途：大地图拾遗的产线快进奖励飘字，物品名与秒数在图标右侧（文字区 276px，14px 字，单行缩小）｜上限：全角 19／半角 35（含物品名与秒数）
    progress: 'Acelerado: {itemName} +{seconds} s',
  },
};

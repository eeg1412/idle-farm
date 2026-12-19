// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。
// 大地图词条：src/harbor/interface.ts（任务指引气泡）、src/view/canvas-ui.ts（行脚商气泡、心愿物品分隔符）与 src/view/estate-surprise.ts（拾遗飘字）。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），均向下取整。
export default {
  // 用途：大地图行脚商上方气泡，远征已装货未出发时显示（文字区约 116px，12px 字，单行缩小）｜上限：全角 9／半角 17
  merchantCart: 'Carregado, não partiu!',
  mapWish: {
    // 用途：大地图心愿台词中多个心愿物品之间的分隔符（台词的 {item} 为「行内图标 + 物品名」以此连接）｜上限：全角 1／半角 2
    itemSeparator: ', ',
  },
  surprise: {
    // 用途：大地图拾遗的时空胶囊奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    capsules: 'Cápsulas do tempo +{count}',
    // 用途：大地图拾遗的普通研发点奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    research: 'Pontos de pesquisa básicos +{count}',
    // 用途：大地图拾遗的装饰贝奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    shells: 'Conchas decorativas +{count}',
    // 用途：大地图拾遗的产线快进奖励飘字，物品名与秒数在图标右侧（文字区 276px，14px 字，单行缩小）｜上限：全角 19／半角 35（含物品名与秒数）
    progress: 'Acelerado: {itemName} +{seconds} s',
  },
};

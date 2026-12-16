// 越南语，覆盖全部越南语标签（vi）。
export default {
  // 用途：任务建筑上方的新手任务指引气泡，name 为任务名称（文字区约 116px，12px 字，单行缩小）｜上限：全角 9／半角 17（含任务名）
  guideTask: 'Nhiệm vụ · {name}',
  // 用途：大地图行脚商上方气泡，远征已装货未出发时显示（文字区约 116px，12px 字，单行缩小）｜上限：全角 9／半角 17
  merchantCart: 'Đã chất hàng, chưa xuất phát!',
  mapWish: {
    // 用途：大地图心愿台词中多个心愿物品之间的分隔符（台词的 {item} 为「行内图标 + 物品名」以此连接）｜上限：全角 1／半角 2
    itemSeparator: ', ',
  },
  surprise: {
    // 用途：大地图拾遗的时空胶囊奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    capsules: 'Viên nang thời không +{count}',
    // 用途：大地图拾遗的普通研发点奖励飘字（文字区 296px，14px 字，单行缩小）｜上限：全角 21／半角 38（含数量）
    research: 'Điểm NC thường +{count}',
    // 用途：大地图拾遗的产线快进奖励飘字，物品名与秒数在图标右侧（文字区 276px，14px 字，单行缩小）｜上限：全角 19／半角 35（含物品名与秒数）
    progress: 'Tăng tốc: {itemName} +{seconds} giây',
  },
};

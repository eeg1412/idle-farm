// 娱乐管理页分类词条：营业收入概览、娱乐建筑卡片与状态；help 分组为页面「？」与管理员讲解。
// 上限按 320 逻辑像素竖屏推算：页面内容宽约 288px，卡片内容宽约 268–272px。
export default {
  overview: {
    // 用途：娱乐页顶部概览卡标题（卡片内宽约 268px，18px 字）｜上限：全角 14／半角 27
    title: 'Thu nhập',
    // 用途：概览卡（右侧附「？」按钮）与已建娱乐建筑卡片的每小时收入行名，右侧为铂金币图标与数字（并排卡片内宽约 124px，与数字同行缩小，16px 字）｜上限：全角 6／半角 11
    hourly: 'Mỗi giờ',
  },
  list: {
    // 用途：娱乐页建筑列表标题（宽约 190px，18px 字）｜上限：全角 10／半角 19
    heading: 'Công trình giải trí',
  },
  status: {
    // 用途：娱乐建筑卡片状态徽章：已摆放并自动营业（12px 字）｜上限：全角 5／半角 10
    open: 'Đang mở',
    // 用途：娱乐建筑卡片状态徽章：未建造且没有库存（12px 字）｜上限：全角 5／半角 10
    unbuilt: 'Chưa xây',
    // 用途：娱乐建筑卡片状态徽章：已收回，库存中（12px 字）｜上限：全角 5／半角 10
    stored: 'Trong kho',
    // 用途：未摆放的娱乐建筑卡片说明灰字（并排卡片内宽约 124px，13px 字，可换行）｜上限：每行全角 9／半角 18，最多 2 行
    unbuiltHint: 'Xây xong sẽ tự kinh doanh',
  },
  help: {
    income: {
      // 用途：娱乐页概览卡「收入加成」行「？」由管理员（女）在头顶气泡讲解，{base} 为单座娱乐建筑每天基础铂金币（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quán giải trí kiếm {base} xu bạch kim/ngày, nhận mỗi giờ. Thiện cảm mình +5%/cấp; bãi đỗ xe, nhà trọ +5%; lều +1%, cộng gộp nhé.',
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Quán giải trí kiếm {base} xu bạch kim/ngày, trả mỗi giờ. Thiện cảm tôi +5%/cấp; bãi đỗ xe, nhà trọ +5%; lều +1%, cộng thẳng.',
      // 用途：同上（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Gốc mỗi công trình: {base} xu bạch kim/ngày, nhận mỗi giờ. Thiện cảm quản lý +5%/cấp; bãi đỗ xe, nhà trọ +5%; lều +1%, cộng dồn.',
    },
  },
};

// 房屋管理页分类词条：回礼胶囊上限概览、房屋卡片与房型卡片；help 分组为页面「？」与管理员讲解。
// 上限按 320 逻辑像素竖屏推算：页面内容宽约 288px，卡片内容宽约 268–272px。
export default {
  overview: {
    // 用途：房屋页顶部概览卡标题（卡片内宽约 268px，18px 字）｜上限：全角 14／半角 27
    title: 'Viên nang đáp lễ',
    // 用途：概览卡全部管理员明日回礼胶囊合计上限行名，右侧附「？」按钮（左列约 130px，16px 字）｜上限：全角 7／半角 14
    tomorrow: 'Giới hạn mai',
  },
  house: {
    // 用途：房屋页已摆放房屋列表标题（宽约 288px，18px 字）｜上限：全角 15／半角 28
    heading: 'Nhà của tôi',
    // 用途：房屋卡片状态徽章：达到入住条件（12px 字）｜上限：全角 5／半角 10
    qualified: 'Ở được',
    // 用途：房屋卡片状态徽章：未达到入住条件（12px 字）｜上限：全角 5／半角 10
    unqualified: 'Chưa đủ',
    // 用途：房屋卡片已布置房间数行名（左列约 150px，16px 字）｜上限：全角 8／半角 16
    furnished: 'Đã bày trí',
    // 用途：房屋卡片已布置房间数值，{done}、{total} 为数字（右列约 100px，16px 字）｜上限：全角 6／半角 11
    rooms: '{done}/{total} phòng',
    // 用途：房屋卡片提供的胶囊额度行名，右侧为胶囊图标与「额度 / 满额」（左列约 130px，16px 字）｜上限：全角 7／半角 14
    quota: 'Hạn mức',
  },
  kinds: {
    // 用途：房屋页房型列表标题（宽约 288px，18px 字）｜上限：全角 15／半角 28
    heading: 'Kiểu nhà',
    // 用途：房型卡片已建数量行名，右侧为「数量 / 3」（并排卡片左列约 60px，16px 字）｜上限：全角 4／半角 7
    built: 'Đã xây',
  },
  help: {
    capsules: {
      // 用途：房屋页概览卡「明日上限」行「？」由管理员（女）在头顶气泡讲解，{base} 为保底个数（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Gốc {base}, nhà đủ chuẩn cộng thêm, thiện cảm mình +2%/cấp. Mỗi phòng 2 nội thất khác nhau, trừ đèn; bày đủ là đầy, mai áp dụng!',
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Gốc {base}, nhà đủ chuẩn cộng thêm, thiện cảm tôi +2%/cấp. Mỗi phòng 2 nội thất khác nhau, trừ đèn; bày đủ là đầy, mai áp dụng.',
      // 用途：同上（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Gốc {base}, nhà đủ chuẩn cộng thêm, thiện cảm quản lý +2%/cấp. Mỗi phòng 2 nội thất khác nhau, trừ đèn; đủ là tối đa, mai áp dụng.',
    },
  },
};

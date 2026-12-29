// 越南语，覆盖全部越南语标签（vi）。
export default {
  document: {
    // 用途：浏览器标签页标题（浏览器标签，不占画布）｜上限：全角 16／半角 30
    title: 'Trang Trại Nhàn Rỗi · Idle Manor',
    // 用途：游戏画布的无障碍名称（读屏朗读，不占画布）｜上限：全角 16／半角 30
    canvasLabel: 'Trang Trại Nhàn Rỗi',
  },
  loading: {
    // 用途：加载页进度条下方说明，世界尚未就绪时的标题（说明框宽 288px，约 12.5px 字，可换行）｜上限：每行全角 23／半角 41，最多 2 行
    preparing: 'Đang chuẩn bị trang trại',
    // 用途：加载页进度说明，参数为已完成数与总数（说明框宽 288px，约 12.5px 字）｜上限：全角 23／半角 41
    progress: 'Đang tải {completed} / {total}',
    // 用途：加载页资源失败说明（说明框宽 288px，约 12.5px 字，可换行）｜上限：每行全角 23／半角 41，最多 2 行
    failed: 'Một số tài nguyên chưa tải được. Hãy thử lại.',
    // 用途：加载页重试按钮（按钮宽 130px，16px 字）｜上限：全角 8／半角 14
    retry: 'Tải lại',
    // 用途：加载页查看存档问题按钮（按钮宽 140px，14px 字）｜上限：全角 10／半角 18
    showProblem: 'Xem lỗi bản lưu',
  },
  status: {
    // 用途：启动与离线结算进行中的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    settling: 'Đang tổng hợp thu hoạch',
    // 用途：存档被其他页面更新后的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    staleTitle: 'Bản lưu đã được cập nhật ở trang khác',
    // 用途：存档被其他页面更新后的说明正文（居中卡片正文宽约 296px，16px 字，居中）｜上限：多行，单段建议全角 40 以内
    staleMessage: 'Hãy trở lại trang đang chơi để tiếp tục.',
    // 用途：存档无法读取时的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    unreadable: 'Không đọc được bản lưu này',
    // 用途：启动失败可重试时的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    openFailed: 'Chưa thể mở trang trại',
    // 用途：存档损坏但有备份时的说明正文（居中卡片正文宽约 296px，16px 字，居中）｜上限：多行，单段建议全角 40 以内
    backupLoss: 'Tiến độ sau lần sao lưu có thể bị mất.',
    // 用途：存档损坏且无备份时的说明正文（居中卡片正文宽约 296px，16px 字，居中）｜上限：多行，单段建议全角 40 以内
    noBackup: 'Không có bản lưu trước đó.',
    // 用途：回到前台后离线收获保存失败的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    offlineSaveFailed: 'Chưa thể lưu thu hoạch ngoại tuyến',
  },
  offline: {
    // 用途：离开期间收获弹窗标题（弹窗标题宽约 200px，22px 字）｜上限：全角 9／半角 16
    title: 'Thu hoạch khi vắng mặt',
    // 用途：离开期间收获弹窗的结算时长行名（行名宽约 120px，15px 字）｜上限：全角 8／半角 14
    duration: 'Thời gian tính',
    // 用途：离开期间收获弹窗的分组标题（弹窗内容宽约 260px，22px 字）｜上限：全角 11／半角 21
    produced: 'Sản lượng thực tế',
    // 用途：离开期间收获弹窗的分组标题（弹窗内容宽约 260px，22px 字）｜上限：全角 11／半角 21
    inventoryDelta: 'Thay đổi ròng trong kho',
    // 用途：离线收获弹窗中商店售出商品分组标题（弹窗宽 284px，17px 字）｜上限：全角 15／半角 28
    shopSales: 'Bán tại cửa hàng',
    // 用途：离线收获弹窗中商店收入金币行名｜上限：全角 8／半角 15
    shopRevenue: 'Thu cửa hàng',
    // 用途：离线收获弹窗中娱乐建筑营业收入（铂金币）行名｜上限：全角 8／半角 15
    entertainmentShells: 'Thu giải trí',
    // 用途：关闭收获汇总失败的顶部提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    closeFailed: 'Chưa thể đóng bảng thu hoạch. Hãy thử lại.',
  },
  toast: {
    // 用途：新手引导完成后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    dailyTasks: "Đã mở nhiệm vụ hằng ngày",
    // 用途：顶部提示内的成就奖励分组名（226px，15px 字，后接奖励）｜上限：全角 6／半角 10
    achievementRewards: "Thành tựu",
    // 用途：顶部提示内的每日奖励分组名（226px，15px 字，后接奖励）｜上限：全角 6／半角 10
    dailyRewards: "Thưởng ngày",
    // 用途：顶部提示内的奖励分组名，后接奖励图标与数量（提示文字区宽 226px，15px 字）｜上限：全角 6／半角 10
    taskRewards: 'Thưởng nhiệm vụ',
    // 用途：顶部提示内的奖励分组名，后接奖励图标与数量（提示文字区宽 226px，15px 字）｜上限：全角 6／半角 10
    orderRewards: 'Thưởng đơn hàng',
    // 用途：中央奖励提示底部的关闭提示（288px，14px 字）｜上限：全角 20／半角 37
    dismissRewards: 'Chạm vào bất kỳ đâu để đóng',
    // 用途：重置今日行情后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    marketReset: 'Đã đặt lại giá hôm nay',
    // 用途：开发测试模式发放完成后的顶部提示，仅开发构建出现（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    developmentGranted: 'Đã nhận thưởng thử nghiệm',
    // 用途：使用时空胶囊后的中央浮字，duration 为实际快进时长（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    capsulesUsed: 'Đã tua {duration}',
    // 用途：领取时空胶囊后的中央浮字，参数为已格式化数量（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    capsulesGained: '+{amount} viên nang thời không',
    // 用途：向行脚商买入后的顶部提示，参数为件数、物品名称与金额（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 3 行
    merchantBought: 'Đã mua {count} {item} · −{total} vàng',
    // 用途：向行脚商卖出后的顶部提示，参数为件数、物品名称与金额（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 3 行
    merchantSold: 'Đã bán {count} {item} · +{total} vàng',
    // 用途：经营改良升级后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    techUpgraded: 'Cải tiến đã có hiệu lực',
    // 用途：出售庄园后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    newRun: 'Đã bắt đầu lượt mới',
    // 用途：出售商品后的中央浮字，参数为已格式化金币数（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    coinsGained: '+{amount} vàng',
    // 用途：交付订单后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 6／半角 10
    delivered: 'Đã giao',
    // 用途：在地图上进入房屋、麻将馆或桌游社，下载超过 0.3 秒时的顶部提示，下载结束即撤下（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    entering: "Đang vào…",
    // 用途：在地图上进入房屋、麻将馆或桌游社时下载失败的顶部提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 3 行
    enterFailed: "Chưa vào được. Hãy kết nối mạng rồi thử lại",
    buyFacility: {
      // 用途：购买田地后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      C: 'Đã mua đất',
      // 用途：购买养殖场后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      L: 'Đã mua trại chăn nuôi',
      // 用途：购买鱼塘后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      F: 'Đã mua ao cá',
      // 用途：购买矿洞后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      M: 'Đã mua mỏ',
    },
    buyStation: {
      // 用途：增设料坊工位后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      I: 'Đã thêm ô sơ chế',
      // 用途：增设工房工位后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      R: 'Đã thêm ô chế tạo',
    },
    // 用途：升级设施、工位或批次后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    upgraded: 'Đã nâng cấp',
    // 用途：安排产线后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    assigned: 'Đã bố trí',
    // 用途：按订单排产后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    ordersScheduled: 'Đã lên lịch sản xuất',
    // 用途：执行智能排产后的中央浮字，count 为调整的产线条数（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    autoPlanned: 'Đã chỉnh {count} dây chuyền',
    // 用途：执行产线升级后的中央浮字，count 为等级提高的产线条数（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    linesUpgraded: 'Đã nâng cấp {count} dây chuyền',
    // 用途：清空产线后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    cleared: 'Đã dọn trống',
    // 用途：保存仓库留存数量后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    reserveSaved: 'Đã lưu lượng giữ lại',
    // 用途：一键领取回礼时回礼已变化的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    giftsChanged: 'Quà đáp lễ đã thay đổi. Hãy nhận lại.',
    // 用途：出售、研究或批次升级时报价已变化的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    quoteChanged: 'Báo giá đã đổi. Hãy xác nhận lại.',
    // 用途：其他操作条件已变化的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    conditionChanged: 'Điều kiện đã đổi. Hãy xác nhận lại.',
    // 用途：操作保存失败的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    saveFailed: 'Chưa thể lưu. Hãy thử lại sau.',
    // 用途：定时或切后台保存失败的顶部提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    autosaveFailed: 'Chưa thể lưu tiến độ',
  },
  update: {
    // 用途：游戏更新确认失败提示，版本已变化（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    stale: 'Phiên bản đã đổi. Hãy thử lại sau.',
    // 用途：游戏更新前保存失败提示（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    saveFailed: 'Chưa thể lưu. Hãy thử lại sau.',
    // 用途：游戏更新时页面在后台的提示（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    hidden: 'Trở lại trò chơi rồi thử lại.',
    // 用途：游戏更新接管失败提示（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    failed: 'Chưa thể cập nhật. Hãy thử lại sau.',
  },
};

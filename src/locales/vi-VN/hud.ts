// 越南语，覆盖全部越南语标签（vi）。
export default {
  update: {
    // 用途：游戏更新弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
    title: 'Cập nhật trò chơi',
    // 用途：游戏更新弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    ready: 'Phiên bản mới đã sẵn sàng. Bạn có muốn cập nhật trò chơi ngay không?',
    // 用途：游戏更新弹窗状态行，点更新后保存中（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    saving: 'Đang lưu và cập nhật…',
    // 用途：游戏更新弹窗状态行，即将重新打开（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    opening: 'Đang mở phiên bản mới…',
    // 用途：游戏更新弹窗状态行，更新失败（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    failed: 'Chưa thể cập nhật. Hãy thử lại sau.',
    // 用途：游戏更新弹窗状态行，弹窗打开期间版本又变化（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    changed: 'Phiên bản đã đổi. Hãy thử lại sau.',
    // 用途：游戏更新弹窗底部按钮，关闭弹窗（文字宽 106px，16px 字）｜上限：全角 6／半角 12
    later: 'Để sau',
    // 用途：游戏更新弹窗底部确认按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
    confirm: 'Cập nhật',
    // 用途：更新按钮置灰时点击浮动红字，版本已过期（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    staleReason: 'Đã có bản mới hơn. Hãy mở lại.',
    // 用途：更新按钮置灰时点击浮动红字，暂不可更新（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    unavailableReason: 'Hiện chưa thể cập nhật',
  },
  // 用途：行脚商货品刷新时的居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
  merchantRestocked: 'Thương nhân lưu động đã đổi hàng',
  // 用途：行脚商货品刷新时的居中确认窗正文（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  merchantRestockedBody: 'Hàng bày bán và mặt hàng cần mua đều đã đổi mới. Bạn xem ngay nhé!',
  save: {
    // 用途：存档操作被拒时返回给设置页显示的提示，正在处理中（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    busy: 'Đang xử lý bản lưu. Vui lòng chờ.',
    // 用途：存档操作被拒时返回给设置页显示的提示，当前环境不支持（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    unavailable: 'Hiện không thể thực hiện thao tác này.',
  },
  manager: {
    // 用途：管理员横幅气泡底部「收回礼」按钮（文字区约 150px，15px 字，单行缩放）｜上限：全角 10／半角 18
    claim: 'Nhận quà',
  },
  countdown: {
    // 用途：倒计时行无进行中批次时的值（值区约 100px，16px 字，与名称同行缩放）｜上限：全角 6／半角 11
    paused: 'Tạm dừng',
    // 用途：倒计时行预留宽度的样本文字，不直接显示，须与最长的分秒倒计时格式等宽｜上限：与倒计时格式相同
    widthSample: '999 phút 59 giây',
  },
  material: {
    // 用途：材料表首列表头（列宽约 111px，13px 字）｜上限：全角 8／半角 15
    name: 'Nguyên liệu',
    // 用途：材料表「持有」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    owned: 'Đang có',
    // 用途：工位材料表「可用」列表头，库存扣除留存与行脚商预留（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    available: 'Khả dụng',
    // 用途：材料表「所需」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    needed: 'Cần',
  },
  recovery: {
    // 用途：启动／存档恢复页标题，未提供状态标题时（居中卡片内宽约 280px，20px 字，可换行）｜上限：全角 13／半角 25
    preparing: 'Đang chuẩn bị trang trại',
    // 用途：存档恢复页备份时间行名称（名称列约 161px，15px 字）｜上限：全角 10／半角 19
    backupTime: 'Thời điểm sao lưu',
    // 用途：存档恢复页确认恢复按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmRestore: 'Xác nhận khôi phục',
    // 用途：存档恢复页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    restore: 'Khôi phục bản trước',
    // 用途：存档读取失败页整行重试按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    retry: 'Đọc lại bản lưu',
    // 用途：删除不支持的存档前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    deleteWarning: 'Thao tác này sẽ xóa bản lưu và bản sao lưu hiện tại rồi bắt đầu ở trang trại mới.',
    // 用途：新建经营记录前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    replaceWarning: 'Thao tác này sẽ xóa bản lưu không đọc được.',
    // 用途：确认删除存档按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmDelete: 'Xác nhận xóa',
    // 用途：确认新建经营记录按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmReplace: 'Xác nhận tạo mới',
    // 用途：存档格式不匹配页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    delete: 'Xóa bản lưu',
    // 用途：存档无法读取页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    replace: 'Tạo bản lưu mới',
  },
  import: {
    // 用途：导入弹窗粘贴内容无法读取时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableText: 'Không đọc được nội dung nhập.',
    // 用途：导入弹窗拖入的不是单个 JSON 文件时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    dropJson: 'Hãy kéo một tệp bản lưu JSON vào đây.',
    // 用途：导入弹窗拖入文件读取失败时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableFile: 'Không đọc được tệp bản lưu.',
  },
};

// 越南语，覆盖全部越南语标签（vi）。
export default {
  // 用途：导入存档预览的版本行值，存档未写版本时显示（行值宽约 140px，15px 字）｜上限：全角 9／半角 16
  unknownVersion: 'Chưa ghi',
  // 用途：导出文件选择器的文件类型说明（系统文件选择窗口，不占画布）｜上限：全角 16／半角 30
  fileType: 'Bản lưu Trang Trại Nhàn Rỗi',
  error: {
    // 用途：导入或启动时存档格式不匹配的说明（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    formatMismatch: 'Định dạng bản lưu không khớp với trò chơi hiện tại.',
    // 用途：导入内容不是合法 JSON 的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidJson: 'Không đọc được bản lưu. Hãy chọn tệp bản lưu đầy đủ.',
    // 用途：导入内容不是本游戏存档的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidFormat: 'Tệp này không phải bản lưu do Trang Trại Nhàn Rỗi xuất. Hãy chọn lại.',
    // 用途：开发与正式存档互导的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    environmentMismatch: 'Bản lưu thử nghiệm và bản lưu chính thức không thể nhập chéo.',
    // 用途：导入存档数据损坏的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    corruptRecord: 'Dữ liệu lưu bị thiếu hoặc hỏng nên không thể nhập.',
    // 用途：导入内容为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyText: 'Bản lưu trống. Hãy chọn lại tệp hoặc dán bản lưu đầy đủ.',
    // 用途：确认导入时候选存档已失效的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    candidateExpired: 'Hãy đọc lại bản lưu trước khi xác nhận nhập.',
    // 用途：整理导出内容失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    packFailed: 'Chưa thể chuẩn bị bản lưu. Hãy thử lại sau.',
    // 用途：所选存档文件为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyFile: 'Tệp trống. Hãy chọn một tệp bản lưu đầy đủ.',
    // 用途：浏览器不能读取文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readUnsupported: 'Trình duyệt không đọc được tệp. Hãy dán văn bản bản lưu.',
    // 用途：读取所选文件失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: 'Không đọc được tệp đã chọn. Hãy chọn lại hoặc dán bản lưu.',
    // 用途：浏览器不支持文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerUnsupported: 'Trình duyệt không hỗ trợ chọn tệp. Hãy dán văn bản hoặc kéo tệp JSON vào bảng này.',
    // 用途：页面无权打开文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    pickerDenied: 'Trang này không có quyền chọn tệp, có thể do chế độ riêng tư hoặc giới hạn quyền. Hãy dán văn bản hoặc kéo tệp JSON vào bảng này.',
    // 用途：文件选择器打开失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerFailed: 'Không mở được hộp chọn tệp. Hãy thử lại hoặc dán văn bản hay kéo tệp JSON vào bảng này.',
    // 用途：无权访问所选文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    readDenied: 'Không truy cập được tệp đã chọn, có thể do chế độ riêng tư hoặc giới hạn quyền. Hãy chọn lại, dán văn bản hoặc kéo tệp JSON vào bảng này.',
    // 用途：读取剪贴板失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clipboardRead: 'Không đọc được bộ nhớ tạm. Hãy dán bản lưu hoặc kéo tệp vào bảng bản lưu.',
    // 用途：复制存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: 'Không sao chép được bản lưu. Hãy tải tệp về để lưu.',
    // 用途：下载存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: 'Không tải được bản lưu. Hãy sao chép để lưu.',
    // 用途：存档已被其他页面更新时的导入导出提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    staleElsewhere: 'Bản lưu đã được cập nhật ở trang khác. Hãy trở lại trang đang chơi.',
    // 用途：经营记录未就绪时导出的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportNotReady: 'Bản lưu chưa sẵn sàng. Hãy xuất lại sau.',
    // 用途：导出失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFailed: 'Chưa thể xuất bản lưu. Hãy thử lại sau.',
    // 用途：导入时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importChanged: 'Tiến độ đã đổi. Hãy đọc lại bản lưu.',
    // 用途：导入失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: 'Chưa thể nhập bản lưu. Hãy thử lại sau.',
    // 用途：清除存档时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearChanged: 'Tiến độ đã đổi. Hãy xác nhận lại.',
    // 用途：清除存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: 'Chưa thể xóa bản lưu. Hãy thử lại sau.',
    // 用途：删除无法读取的存档失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    deleteFailed: 'Chưa thể xóa tệp lưu. Hãy thử lại sau.',
    // 用途：新建经营记录失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    createFailed: 'Chưa thể tạo bản lưu mới',
  },
  // 用途：导入存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：全角 17／半角 31
  imported: 'Đã nhập bản lưu',
  // 用途：清除存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
  cleared: 'Đã xóa bản lưu. Trang trại mới đã sẵn sàng.',
};

// 存档词条：存档导入、导出、清除与恢复过程中的提示，以及导出包缺失版本时的显示值。 本包供所有英语用户使用，以美国英语为准。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），向下取整。
// 存档面板提示正文宽约 260px、15px 字，可换行；顶部提示条文字区宽 226px、15px 字，可换行。
export default {
  // 用途：导入存档预览的版本行值，存档未写版本时显示（行值宽约 140px，15px 字）｜上限：全角 9／半角 16
  unknownVersion: "Unknown",
  // 用途：导出文件选择器的文件类型说明（系统文件选择窗口，不占画布）｜上限：全角 16／半角 30
  fileType: "Idle Manor Save",
  error: {
    // 用途：导入或启动时存档格式不匹配的说明（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    formatMismatch: "Incompatible save format.",
    // 用途：导入内容不是合法 JSON 的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidJson: "Couldn't read the save. Select a complete file.",
    // 用途：导入内容不是本游戏存档的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidFormat: "Select a save exported from Idle Manor.",
    // 用途：开发与正式存档互导的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    environmentMismatch: "Development and release saves are incompatible.",
    // 用途：导入存档数据损坏的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    corruptRecord: "The save is incomplete or corrupt.",
    // 用途：导入内容为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyText: "Empty save. Select another file or paste a complete save.",
    // 用途：确认导入时候选存档已失效的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    candidateExpired: "Read the save again before importing.",
    // 用途：整理导出内容失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    packFailed: "Couldn't prepare the save. Try again later.",
    // 用途：所选存档文件为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyFile: "Empty save file. Select a complete one.",
    // 用途：浏览器不能读取文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readUnsupported: "This browser can't read save files. Paste the save text.",
    // 用途：读取所选文件失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: "Couldn't read the file. Select another or paste the save text.",
    // 用途：浏览器不支持文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerUnsupported: "This browser can't open a file picker. Paste save text or drop a JSON file here.",
    // 用途：页面无权打开文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    pickerDenied: "File access denied. Paste save text or drop a JSON save file here.",
    // 用途：文件选择器打开失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerFailed: "Couldn't open the file picker. Try again, paste save text, or drop a JSON save file here.",
    // 用途：无权访问所选文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    readDenied: "Couldn't access this file. Select it again, paste save text, or drop a JSON save file here.",
    // 用途：读取剪贴板失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clipboardRead: "Couldn't read the clipboard. Paste the save or drop the file in the save panel.",
    // 用途：复制存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: "Couldn't copy the save. Download it instead.",
    // 用途：下载存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: "Couldn't download the save. Copy it instead.",
    // 用途：存档已被其他页面更新时的导入导出提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    staleElsewhere: "Your save changed in another tab. Return to the active tab.",
    // 用途：经营记录未就绪时导出的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportNotReady: "Your save is getting ready. Try exporting in a moment.",
    // 用途：导出失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFailed: "Couldn't export the save. Try again later.",
    // 用途：导入时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importChanged: "Your save has changed. Read it again.",
    // 用途：导入失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: "Couldn't import the save. Try again later.",
    // 用途：清除存档时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearChanged: "Your save has changed. Confirm again.",
    // 用途：清除存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: "Couldn't clear the save. Try again later.",
    // 用途：删除无法读取的存档失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    deleteFailed: "Couldn't delete the save. Try again later.",
    // 用途：新建经营记录失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    createFailed: "Couldn't create a new save.",
  },
  // 用途：导入存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：全角 17／半角 31
  imported: "Save imported",
  // 用途：清除存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
  cleared: "Save cleared. Your new manor is ready.",
};

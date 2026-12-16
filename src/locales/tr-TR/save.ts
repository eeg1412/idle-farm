// 存档词条：存档导入、导出、清除与恢复过程中的提示，以及导出包缺失版本时的显示值。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），向下取整。
// 存档面板提示正文宽约 260px、15px 字，可换行；顶部提示条文字区宽 226px、15px 字，可换行。
export default {
  // 用途：导入存档预览的版本行值，存档未写版本时显示（行值宽约 140px，15px 字）｜上限：全角 9／半角 16
  unknownVersion: 'Belirtilmemiş',
  // 用途：导出文件选择器的文件类型说明（系统文件选择窗口，不占画布）｜上限：全角 16／半角 30
  fileType: 'Konak Çiftliği Kaydı',
  error: {
    // 用途：导入或启动时存档格式不匹配的说明（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    formatMismatch: 'Kayıt biçimi oyunla uyumsuz.',
    // 用途：导入内容不是合法 JSON 的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidJson: 'Kayıt okunamadı. Tam bir kayıt dosyası seç.',
    // 用途：导入内容不是本游戏存档的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidFormat: 'Konak Çiftliği\'nin dışa aktardığı bir kayıt seç.',
    // 用途：开发与正式存档互导的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    environmentMismatch: 'Geliştirme ve yayın kayıtları birbiriyle uyumsuz.',
    // 用途：导入存档数据损坏的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    corruptRecord: 'Kayıt eksik ya da bozuk. İçe aktarılamadı.',
    // 用途：导入内容为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyText: 'Kayıt boş. Dosya seç veya tam kaydı yapıştır.',
    // 用途：确认导入时候选存档已失效的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    candidateExpired: 'İçe aktarmadan önce kaydı yeniden oku.',
    // 用途：整理导出内容失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    packFailed: 'Kayıt hazırlanamadı. Sonra tekrar dene.',
    // 用途：所选存档文件为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyFile: 'Dosya boş. Tam bir kayıt dosyası seç.',
    // 用途：浏览器不能读取文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readUnsupported: 'Tarayıcı dosyayı okuyamıyor. Kayıt metnini yapıştır.',
    // 用途：读取所选文件失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: 'Dosya okunamadı. Başka dosya seç veya kayıt metnini yapıştır.',
    // 用途：浏览器不支持文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerUnsupported: 'Tarayıcı dosya seçemiyor. Kayıt metnini yapıştır veya buraya JSON dosyası sürükle.',
    // 用途：页面无权打开文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    pickerDenied: 'Dosya seçimine izin verilmedi. Kayıt metnini yapıştır veya buraya JSON dosyası sürükle.',
    // 用途：文件选择器打开失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerFailed: 'Dosya seçici açılamadı. Tekrar dene, kayıt metnini yapıştır veya buraya JSON dosyası sürükle.',
    // 用途：无权访问所选文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    readDenied: 'Dosyaya erişilemedi. Yeniden seç, kayıt metnini yapıştır veya buraya JSON dosyası sürükle.',
    // 用途：读取剪贴板失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clipboardRead: 'Pano okunamadı. Kayıt paneline metni yapıştır veya dosyayı sürükle.',
    // 用途：复制存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: 'Kayıt kopyalanamadı. Dosya olarak indir.',
    // 用途：下载存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: 'Kayıt indirilemedi. Kopyalayarak sakla.',
    // 用途：存档已被其他页面更新时的导入导出提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    staleElsewhere: 'Kayıt başka sekmede güncellendi. Etkin sekmeye dön.',
    // 用途：经营记录未就绪时导出的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportNotReady: 'Kayıt hazırlanıyor. Biraz sonra dışa aktar.',
    // 用途：导出失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFailed: 'Kayıt dışa aktarılamadı. Sonra tekrar dene.',
    // 用途：导入时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importChanged: 'Kayıt değişti. Yeniden oku.',
    // 用途：导入失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: 'Kayıt içe aktarılamadı. Sonra tekrar dene.',
    // 用途：清除存档时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearChanged: 'Kayıt değişti. Yeniden onayla.',
    // 用途：清除存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: 'Kayıt temizlenemedi. Sonra tekrar dene.',
    // 用途：删除无法读取的存档失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    deleteFailed: 'Kayıt silinemedi. Sonra tekrar dene.',
    // 用途：新建经营记录失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    createFailed: 'Yeni kayıt oluşturulamadı.',
  },
  // 用途：导入存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：全角 17／半角 31
  imported: 'Kayıt içe aktarıldı',
  // 用途：清除存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
  cleared: 'Kayıt silindi. Yeni çiftliğin hazır.',
};

// Español de España para todas las variantes de español (es).
export default {
  // 用途：导入存档预览的版本行值，存档未写版本时显示（行值宽约 140px，15px 字）｜上限：全角 9／半角 16
  unknownVersion: 'Sin indicar',
  // 用途：导出文件选择器的文件类型说明（系统文件选择窗口，不占画布）｜上限：全角 16／半角 30
  fileType: 'Partida de Idle Manor',
  error: {
    // 用途：导入或启动时存档格式不匹配的说明（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    formatMismatch: 'El formato de la partida es incompatible con esta versión.',
    // 用途：导入内容不是合法 JSON 的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidJson: 'No se puede leer la partida. Selecciona un archivo completo.',
    // 用途：导入内容不是本游戏存档的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidFormat: 'Selecciona un archivo exportado desde Idle Manor.',
    // 用途：开发与正式存档互导的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    environmentMismatch: 'Las partidas de desarrollo y de producción se guardan por separado. Importa una del entorno actual.',
    // 用途：导入存档数据损坏的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    corruptRecord: 'La partida está incompleta o dañada.',
    // 用途：导入内容为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyText: 'Selecciona un archivo con datos o pega la partida completa.',
    // 用途：确认导入时候选存档已失效的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    candidateExpired: 'Vuelve a cargar los datos antes de confirmar la importación.',
    // 用途：整理导出内容失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    packFailed: 'No se ha podido preparar la partida. Inténtalo más tarde.',
    // 用途：所选存档文件为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyFile: 'El archivo está vacío. Selecciona un archivo completo.',
    // 用途：浏览器不能读取文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readUnsupported: 'Este navegador no puede leer el archivo. Pega el texto de la partida.',
    // 用途：读取所选文件失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: 'No se ha podido leer el archivo. Elige otro o pega el texto de la partida.',
    // 用途：浏览器不支持文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerUnsupported: 'Este navegador no admite la selección de archivos. Pega el texto de la partida o arrastra un archivo JSON hasta aquí.',
    // 用途：页面无权打开文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    pickerDenied: 'La selección de archivos está bloqueada. Revisa los permisos o pega el texto de la partida o arrastra aquí un archivo JSON.',
    // 用途：文件选择器打开失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerFailed: 'No se ha abierto el selector de archivos. Reinténtalo, pega el texto de la partida o arrastra aquí un archivo JSON.',
    // 用途：无权访问所选文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    readDenied: 'No se puede acceder al archivo. Revisa los permisos, elige otro archivo o pega el texto de la partida.',
    // 用途：读取剪贴板失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clipboardRead: 'No se puede leer el portapapeles. Pega la partida en el panel o arrastra el archivo.',
    // 用途：复制存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: 'No se ha podido copiar la partida. Usa la opción de descarga.',
    // 用途：下载存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: 'No se ha podido descargar la partida. Usa la opción de copia.',
    // 用途：存档已被其他页面更新时的导入导出提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    staleElsewhere: 'La partida se ha actualizado en otra página. Vuelve a la página activa.',
    // 用途：经营记录未就绪时导出的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportNotReady: 'La partida aún se está cargando. Exporta más tarde.',
    // 用途：导出失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFailed: 'No se ha podido exportar la partida. Inténtalo más tarde.',
    // 用途：导入时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importChanged: 'La partida ha cambiado. Vuelve a cargar los datos.',
    // 用途：导入失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: 'No se ha podido importar la partida. Inténtalo más tarde.',
    // 用途：清除存档时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearChanged: 'La partida ha cambiado. Confirma de nuevo.',
    // 用途：清除存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: 'No se ha podido reiniciar la partida. Inténtalo más tarde.',
    // 用途：删除无法读取的存档失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    deleteFailed: 'No se ha podido borrar la partida. Inténtalo más tarde.',
    // 用途：新建经营记录失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    createFailed: 'No se ha podido crear una partida nueva',
  },
  // 用途：导入存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：全角 17／半角 31
  imported: 'Partida importada',
  // 用途：清除存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
  cleared: 'Partida reiniciada. La finca nueva ya está lista',
};

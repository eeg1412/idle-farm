// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。存档词条：存档导入、导出、清除与恢复过程中的提示，以及导出包缺失版本时的显示值。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），向下取整。
// 存档面板提示正文宽约 260px、15px 字，可换行；顶部提示条文字区宽 226px、15px 字，可换行。
export default {
  // 用途：导入存档预览的版本行值，存档未写版本时显示（行值宽约 140px，15px 字）｜上限：全角 9／半角 16
  unknownVersion: 'Sem identificação',
  // 用途：导出文件选择器的文件类型说明（系统文件选择窗口，不占画布）｜上限：全角 16／半角 30
  fileType: 'Save do Idle Manor',
  error: {
    // 用途：导入或启动时存档格式不匹配的说明（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    formatMismatch: 'O formato do save é incompatível com esta versão do jogo.',
    // 用途：导入内容不是合法 JSON 的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidJson: 'Não foi possível ler o save. Selecione o arquivo completo.',
    // 用途：导入内容不是本游戏存档的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    invalidFormat: 'Este arquivo não foi exportado pelo Idle Manor. Escolha outro.',
    // 用途：开发与正式存档互导的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    environmentMismatch: 'Saves de desenvolvimento e de produção pertencem a ambientes diferentes.',
    // 用途：导入存档数据损坏的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    corruptRecord: 'O save está incompleto ou corrompido.',
    // 用途：导入内容为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyText: 'O save está vazio. Selecione outro arquivo ou cole o save completo.',
    // 用途：确认导入时候选存档已失效的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    candidateExpired: 'Leia o save de novo antes de confirmar a importação.',
    // 用途：整理导出内容失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    packFailed: 'Não foi possível preparar o save. Tente mais tarde.',
    // 用途：所选存档文件为空的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    emptyFile: 'O arquivo está vazio. Selecione um save completo.',
    // 用途：浏览器不能读取文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readUnsupported: 'O navegador não consegue ler o arquivo. Cole o texto do save.',
    // 用途：读取所选文件失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    readFailed: 'Não foi possível ler o arquivo. Selecione outro ou cole o texto do save.',
    // 用途：浏览器不支持文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerUnsupported: 'O navegador não permite selecionar arquivos. Cole o save neste painel ou arraste um JSON.',
    // 用途：页面无权打开文件选择器的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    pickerDenied: 'A página não tem permissão para selecionar arquivos, possivelmente por causa do modo privado ou das permissões do navegador. Cole o save neste painel ou arraste um JSON.',
    // 用途：文件选择器打开失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 3 行
    pickerFailed: 'Não foi possível abrir o seletor. Tente de novo, cole o save neste painel ou arraste um JSON.',
    // 用途：无权访问所选文件的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 4 行
    readDenied: 'Não foi possível acessar o arquivo, possivelmente por causa do modo privado ou das permissões do navegador. Escolha outro, cole o save neste painel ou arraste um JSON.',
    // 用途：读取剪贴板失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clipboardRead: 'Não foi possível ler a área de transferência. Cole o texto no painel ou arraste o arquivo.',
    // 用途：复制存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    copyFailed: 'Não foi possível copiar o save. Use a opção de baixar.',
    // 用途：下载存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    downloadFailed: 'Não foi possível baixar o save. Use a opção de copiar.',
    // 用途：存档已被其他页面更新时的导入导出提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    staleElsewhere: 'O progresso foi atualizado em outra página. Volte à página em que estava jogando.',
    // 用途：经营记录未就绪时导出的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportNotReady: 'O progresso ainda está sendo carregado. Exporte mais tarde.',
    // 用途：导出失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    exportFailed: 'Não foi possível exportar o save. Tente mais tarde.',
    // 用途：导入时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importChanged: 'O progresso mudou. Leia o save de novo.',
    // 用途：导入失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    importFailed: 'Não foi possível importar o save. Tente mais tarde.',
    // 用途：清除存档时经营记录已变化的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearChanged: 'O progresso mudou. Confirme de novo.',
    // 用途：清除存档失败的提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
    clearFailed: 'Não foi possível zerar o progresso. Tente mais tarde.',
    // 用途：删除无法读取的存档失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    deleteFailed: 'Não foi possível apagar o save. Tente mais tarde.',
    // 用途：新建经营记录失败时的顶部提示（提示文字区宽 226px，15px 字）｜上限：每行全角 15／半角 27，最多 2 行
    createFailed: 'Não foi possível iniciar um novo jogo',
  },
  // 用途：导入存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：全角 17／半角 31
  imported: 'Save importado',
  // 用途：清除存档成功提示（存档面板正文宽约 260px，15px 字）｜上限：每行全角 17／半角 31，最多 2 行
  cleared: 'Progresso zerado. A nova fazenda está pronta.',
};

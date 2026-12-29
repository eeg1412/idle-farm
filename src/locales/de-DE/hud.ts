// 标准德语（de-DE），适用于所有德语用户。
// 覆盖：游戏更新弹窗、行脚商换货弹窗、存档操作忙碌提示、管理员横幅收礼按钮、倒计时行、材料表、
// 启动／存档恢复页、存档导入拖放提示。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），均向下取整。
export default {
  update: {
    // 用途：游戏更新弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
    title: 'Spielupdate',
    // 用途：游戏更新弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    ready: 'Eine neue Version ist bereit. Möchtest du das Spiel jetzt aktualisieren?',
    // 用途：游戏更新弹窗状态行，点更新后保存中（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    saving: 'Wird gespeichert und aktualisiert …',
    // 用途：游戏更新弹窗状态行，即将重新打开（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    opening: 'Neue Version wird geöffnet …',
    // 用途：游戏更新弹窗状态行，更新失败（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    failed: 'Update fehlgeschlagen. Versuche es später erneut.',
    // 用途：游戏更新弹窗状态行，弹窗打开期间版本又变化（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    changed: 'Die Version hat sich geändert. Versuche es später erneut.',
    // 用途：游戏更新弹窗底部按钮，关闭弹窗（文字宽 106px，16px 字）｜上限：全角 6／半角 12
    later: 'Später',
    // 用途：游戏更新弹窗底部确认按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
    confirm: 'Aktualisieren',
    // 用途：更新按钮置灰时点击浮动红字，版本已过期（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    staleReason: 'Eine neuere Version ist da. Öffne das Spiel erneut.',
    // 用途：更新按钮置灰时点击浮动红字，暂不可更新（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    unavailableReason: 'Update derzeit nicht verfügbar',
  },
  // 用途：行脚商货品刷新时的居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
  merchantRestocked: 'Neues Sortiment beim Wanderhändler',
  // 用途：行脚商货品刷新时的居中确认窗正文（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  merchantRestockedBody: 'Das Angebot und die Gesuche sind ganz neu. Schau sie dir an!',
  save: {
    // 用途：存档操作被拒时返回给设置页显示的提示，正在处理中（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    busy: 'Spielstand wird verarbeitet …',
    // 用途：存档操作被拒时返回给设置页显示的提示，当前环境不支持（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    unavailable: 'Diese Aktion ist derzeit nicht verfügbar.',
  },
  manager: {
    // 用途：管理员横幅气泡底部「收回礼」按钮（文字区约 150px，15px 字，单行缩放）｜上限：全角 10／半角 18
    claim: 'Gabe abholen',
  },
  countdown: {
    // 用途：倒计时行无进行中批次时的值（值区约 100px，16px 字，与名称同行缩放）｜上限：全角 6／半角 11
    paused: 'Pausiert',
    // 用途：倒计时行预留宽度的样本文字，不直接显示，须与最长的分秒倒计时格式等宽｜上限：与倒计时格式相同
    widthSample: '999 Min. 59 Sek.',
  },
  material: {
    // 用途：材料表首列表头（列宽约 111px，13px 字）｜上限：全角 8／半角 15
    name: 'Material',
    // 用途：材料表「持有」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    owned: 'Vorrat',
    // 用途：工位材料表「可用」列表头，库存扣除留存与行脚商预留（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    available: 'Verfügbar',
    // 用途：材料表「所需」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    needed: 'Bedarf',
  },
  recovery: {
    // 用途：启动／存档恢复页标题，未提供状态标题时（居中卡片内宽约 280px，20px 字，可换行）｜上限：全角 13／半角 25
    preparing: 'Gut wird vorbereitet',
    // 用途：存档恢复页备份时间行名称（名称列约 161px，15px 字）｜上限：全角 10／半角 19
    backupTime: 'Sicherungszeit',
    // 用途：存档恢复页确认恢复按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmRestore: 'Wiederherstellen',
    // 用途：存档恢复页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    restore: 'Letzten Stand laden',
    // 用途：存档读取失败页整行重试按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    retry: 'Erneut laden',
    // 用途：删除不支持的存档前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    deleteWarning: 'Dabei werden Spielstand und Sicherung gelöscht. Du beginnst mit einem neuen Gut.',
    // 用途：新建经营记录前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    replaceWarning: 'Ein neues Gut ersetzt den unlesbaren Spielstand.',
    // 用途：确认删除存档按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmDelete: 'Löschen bestätigen',
    // 用途：确认新建经营记录按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmReplace: 'Neustart bestätigen',
    // 用途：存档格式不匹配页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    delete: 'Spielstand löschen',
    // 用途：存档无法读取页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    replace: 'Neues Gut anlegen',
  },
  import: {
    // 用途：导入弹窗粘贴内容无法读取时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableText: 'Importdaten sind unlesbar.',
    // 用途：导入弹窗拖入的不是单个 JSON 文件时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    dropJson: 'Ziehe eine JSON-Spielstanddatei hierher.',
    // 用途：导入弹窗拖入文件读取失败时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableFile: 'Spielstanddatei ist unlesbar.',
  },
};

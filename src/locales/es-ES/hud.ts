// Español de España para todas las variantes de español (es).
export default {
  update: {
    // 用途：游戏更新弹窗标题｜上限：全角 7／半角 13
    title: 'Actualización',
    // 用途：游戏更新弹窗正文（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    ready: 'Ya está lista la nueva versión.',
    // 用途：游戏更新弹窗状态行，点更新后保存中（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    saving: 'Guardando y actualizando…',
    // 用途：游戏更新弹窗状态行，即将重新打开（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    opening: 'Abriendo la nueva versión…',
    // 用途：游戏更新弹窗状态行，更新失败（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    failed: 'No se ha podido actualizar. Inténtalo más tarde.',
    // 用途：游戏更新弹窗状态行，弹窗打开期间版本又变化（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    changed: 'La versión ha cambiado. Inténtalo más tarde.',
    // 用途：游戏更新弹窗底部按钮，关闭弹窗（文字区约 131px，18px 字）｜上限：全角 7／半角 13
    later: 'Más tarde',
    // 用途：游戏更新弹窗底部确认按钮（文字区约 131px，18px 字）｜上限：全角 7／半角 13
    confirm: 'Actualizar',
    // 用途：更新按钮置灰时点击浮动红字，版本已过期（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    staleReason: 'Hay otra versión. Vuelve a abrir el juego',
    // 用途：更新按钮置灰时点击浮动红字，暂不可更新（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    unavailableReason: 'La actualización aún no está disponible',
  },
  // 用途：行脚商货品刷新时的居中弹窗标题｜上限：全角 7／半角 13
  merchantRestocked: 'El mercader ha renovado sus existencias',
  save: {
    // 用途：存档操作被拒时返回给设置页显示的提示，正在处理中（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    busy: 'Procesando la partida…',
    // 用途：存档操作被拒时返回给设置页显示的提示，当前环境不支持（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    unavailable: 'Esta operación no está disponible ahora.',
  },
  manager: {
    // 用途：管理员横幅气泡底部「收回礼」按钮（文字区约 150px，15px 字，单行缩放）｜上限：全角 10／半角 18
    claim: 'Recoger',
  },
  countdown: {
    // 用途：倒计时行无进行中批次时的值（值区约 100px，16px 字，与名称同行缩放）｜上限：全角 6／半角 11
    paused: 'En pausa',
    // 用途：倒计时行预留宽度的样本文字，不直接显示，须与最长的分秒倒计时格式等宽｜上限：与倒计时格式相同
    widthSample: '999 min 59 s',
  },
  material: {
    // 用途：材料表首列表头（列宽约 111px，13px 字）｜上限：全角 8／半角 15
    name: 'Material',
    // 用途：材料表「持有」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    owned: 'En stock',
    // 用途：工位材料表「可用」列表头，库存扣除留存与行脚商预留（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    available: 'Usable',
    // 用途：材料表「所需」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    needed: 'Necesario',
    // 用途：窄屏材料行下方的整行按钮（文字区约 180px，18px 字）｜上限：全角 10／半角 18
    viewSource: 'Ver origen',
  },
  recovery: {
    // 用途：启动／存档恢复页标题，未提供状态标题时（内容宽约 304px，22px 字）｜上限：全角 13／半角 25
    preparing: 'Preparando la finca',
    // 用途：存档恢复页备份时间行名称（名称列约 161px，15px 字）｜上限：全角 10／半角 19
    backupTime: 'Fecha de la copia',
    // 用途：存档恢复页确认恢复按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmRestore: 'Confirmar restauración',
    // 用途：存档恢复页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    restore: 'Restaurar última partida',
    // 用途：存档读取失败页整行重试按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    retry: 'Volver a cargar',
    // 用途：删除不支持的存档前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    deleteWarning: 'Se borrarán la partida actual y su copia. Empezarás con una finca nueva.',
    // 用途：新建经营记录前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    replaceWarning: 'Al crear una partida se borrará la partida ilegible.',
    // 用途：确认删除存档按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmDelete: 'Confirmar borrado',
    // 用途：确认新建经营记录按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmReplace: 'Confirmar nueva partida',
    // 用途：存档格式不匹配页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    delete: 'Borrar partida',
    // 用途：存档无法读取页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    replace: 'Nueva partida',
  },
  import: {
    // 用途：导入弹窗粘贴内容无法读取时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableText: 'No se han podido leer los datos.',
    // 用途：导入弹窗拖入的不是单个 JSON 文件时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    dropJson: 'Arrastra un archivo de partida en formato JSON.',
    // 用途：导入弹窗拖入文件读取失败时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableFile: 'No se ha podido leer el archivo de partida.',
  },
};

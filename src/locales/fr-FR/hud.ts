// 法国标准法语，覆盖 fr。
// 画布通用界面词条：src/view/canvas-ui.ts 内绘制的通用文字。
// 覆盖：游戏更新弹窗、行脚商换货弹窗、存档操作忙碌提示、管理员横幅收礼按钮、倒计时行、材料表、
// 启动／存档恢复页、存档导入拖放提示。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），均向下取整。
export default {
  update: {
    // 用途：游戏更新弹窗标题（宽 256px，20px 字）｜上限：全角 12／半角 23
    title: "Mise à jour",
    // 用途：游戏更新弹窗正文（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    ready: "La nouvelle version est prête. Voulez-vous mettre le jeu à jour maintenant ?",
    // 用途：游戏更新弹窗状态行，点更新后保存中（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    saving: "Sauvegarde et mise à jour…",
    // 用途：游戏更新弹窗状态行，即将重新打开（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    opening: "Ouverture de la nouvelle version…",
    // 用途：游戏更新弹窗状态行，更新失败（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    failed: "Mise à jour indisponible. Réessayez plus tard.",
    // 用途：游戏更新弹窗状态行，弹窗打开期间版本又变化（宽 256px，16px 字）｜上限：每行全角 16／半角 29，多行随可用高度缩放
    changed: "Version modifiée. Réessayez plus tard.",
    // 用途：游戏更新弹窗底部按钮，关闭弹窗（文字宽 106px，16px 字）｜上限：全角 6／半角 12
    later: "Plus tard",
    // 用途：游戏更新弹窗底部确认按钮（文字宽 106px，16px 字）｜上限：全角 6／半角 12
    confirm: "Mettre à jour",
    // 用途：更新按钮置灰时点击浮动红字，版本已过期（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    staleReason: "Nouvelle version disponible. Rouvrez le jeu.",
    // 用途：更新按钮置灰时点击浮动红字，暂不可更新（浮动小字宽约 210px，15px 字）｜上限：全角 14／半角 25（式样要求 2–8 字短句）
    unavailableReason: "Mise à jour indisponible",
  },
  // 用途：行脚商货品刷新时的居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
  merchantRestocked: "Offres du marchand renouvelées",
  // 用途：行脚商货品刷新时的居中确认窗正文（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
  merchantRestockedBody: "Les offres et les demandes du marchand sont toutes nouvelles. Allez vite voir !",
  save: {
    // 用途：存档操作被拒时返回给设置页显示的提示，正在处理中（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    busy: "Traitement de la sauvegarde…",
    // 用途：存档操作被拒时返回给设置页显示的提示，当前环境不支持（内容区约 284px，15px 字）｜上限：多行，单段建议全角 18 以内
    unavailable: "Action indisponible pour cette sauvegarde.",
  },
  manager: {
    // 用途：管理员横幅气泡底部「收回礼」按钮（文字区约 150px，15px 字，单行缩放）｜上限：全角 10／半角 18
    claim: "Prendre le cadeau",
  },
  countdown: {
    // 用途：倒计时行无进行中批次时的值（值区约 100px，16px 字，与名称同行缩放）｜上限：全角 6／半角 11
    paused: "En pause",
    // 用途：倒计时行预留宽度的样本文字，不直接显示，须与最长的分秒倒计时格式等宽｜上限：与倒计时格式相同
    widthSample: "999 min 59 s",
  },
  material: {
    // 用途：材料表首列表头（列宽约 111px，13px 字）｜上限：全角 8／半角 15
    name: "Matériau",
    // 用途：材料表「持有」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    owned: "En stock",
    // 用途：工位材料表「可用」列表头，库存扣除留存与行脚商预留（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    available: "Dispo",
    // 用途：材料表「所需」列表头（列宽约 68px，13px 字）｜上限：全角 5／半角 9
    needed: "Requis",
  },
  recovery: {
    // 用途：启动／存档恢复页标题，未提供状态标题时（居中卡片内宽约 280px，20px 字，可换行）｜上限：全角 13／半角 25
    preparing: "Préparation du manoir",
    // 用途：存档恢复页备份时间行名称（名称列约 161px，15px 字）｜上限：全角 10／半角 19
    backupTime: "Date de la copie",
    // 用途：存档恢复页确认恢复按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmRestore: "Confirmer",
    // 用途：存档恢复页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    restore: "Restaurer la copie",
    // 用途：存档读取失败页整行重试按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    retry: "Relire la sauvegarde",
    // 用途：删除不支持的存档前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    deleteWarning: "La suppression efface la sauvegarde et sa copie. Vous repartirez avec un nouveau manoir.",
    // 用途：新建经营记录前的说明（内容宽约 304px，15px 字）｜上限：多行，单段建议全角 20 以内
    replaceWarning: "Créer une sauvegarde effacera celle qui est illisible.",
    // 用途：确认删除存档按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmDelete: "Confirmer",
    // 用途：确认新建经营记录按钮（两按钮并排，文字区约 141px，18px 字）｜上限：全角 7／半角 14
    confirmReplace: "Confirmer",
    // 用途：存档格式不匹配页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    delete: "Supprimer",
    // 用途：存档无法读取页整行按钮（文字区约 296px，18px 字）｜上限：全角 16／半角 29
    replace: "Nouvelle sauvegarde",
  },
  import: {
    // 用途：导入弹窗粘贴内容无法读取时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableText: "Données à importer illisibles.",
    // 用途：导入弹窗拖入的不是单个 JSON 文件时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    dropJson: "Déposez une sauvegarde JSON.",
    // 用途：导入弹窗拖入文件读取失败时的 Toast（文字区约 226px，15px 字）｜上限：多行，每行全角 15／半角 27，建议 1 行
    unreadableFile: "Fichier de sauvegarde illisible.",
  },
};

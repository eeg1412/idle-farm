// 标准德语（de-DE），适用于所有德语用户。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），向下取整。
// 顶部提示条文字区宽 226px、15px 字，可换行；中央浮字宽 210px、17px 字，可换行。
export default {
  document: {
    // 用途：浏览器标签页标题（浏览器标签，不占画布）｜上限：全角 16／半角 30
    title: 'Idle Manor',
    // 用途：游戏画布的无障碍名称（读屏朗读，不占画布）｜上限：全角 16／半角 30
    canvasLabel: 'Idle Manor',
  },
  loading: {
    // 用途：加载页进度条下方说明，世界尚未就绪时的标题（说明框宽 288px，约 12.5px 字，可换行）｜上限：每行全角 23／半角 41，最多 2 行
    preparing: 'Gut wird vorbereitet',
    // 用途：加载页进度说明，参数为已完成数与总数（说明框宽 288px，约 12.5px 字）｜上限：全角 23／半角 41
    progress: 'Lädt {completed} / {total}',
    // 用途：加载页资源失败说明（说明框宽 288px，约 12.5px 字，可换行）｜上限：每行全角 23／半角 41，最多 2 行
    failed: 'Einige Inhalte fehlen. Versuche es erneut.',
    // 用途：加载页重试按钮（按钮宽 130px，16px 字）｜上限：全角 8／半角 14
    retry: 'Erneut laden',
    // 用途：加载页查看存档问题按钮（按钮宽 140px，14px 字）｜上限：全角 10／半角 18
    showProblem: 'Spielstand prüfen',
  },
  status: {
    // 用途：启动与离线结算进行中的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    settling: 'Ernte wird abgerechnet',
    // 用途：存档被其他页面更新后的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    staleTitle: 'Spielstand in anderem Tab aktualisiert',
    // 用途：存档被其他页面更新后的说明正文（居中卡片正文宽约 296px，16px 字，居中）｜上限：多行，单段建议全角 40 以内
    staleMessage: 'Wechsle zum aktiven Tab zurück.',
    // 用途：存档无法读取时的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    unreadable: 'Dieser Spielstand ist unlesbar',
    // 用途：启动失败可重试时的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    openFailed: 'Gut konnte nicht geöffnet werden',
    // 用途：存档损坏但有备份时的说明正文（居中卡片正文宽约 296px，16px 字，居中）｜上限：多行，单段建议全角 40 以内
    backupLoss: 'Fortschritte seit der Sicherung können verloren gehen.',
    // 用途：存档损坏且无备份时的说明正文（居中卡片正文宽约 296px，16px 字，居中）｜上限：多行，单段建议全角 40 以内
    noBackup: 'Kein früherer Spielstand verfügbar.',
    // 用途：回到前台后离线收获保存失败的状态标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    offlineSaveFailed: 'Offline-Ertrag konnte nicht gespeichert werden',
  },
  offline: {
    // 用途：离开期间收获弹窗标题（弹窗标题宽约 200px，22px 字）｜上限：全角 9／半角 16
    title: 'Offline-Ertrag',
    // 用途：离开期间收获弹窗的结算时长行名（行名宽约 120px，15px 字）｜上限：全角 8／半角 14
    duration: 'Abgerechnete Zeit',
    // 用途：离开期间收获弹窗的分组标题（弹窗内容宽约 260px，22px 字）｜上限：全角 11／半角 21
    produced: 'Erzeugt',
    // 用途：离开期间收获弹窗的分组标题（弹窗内容宽约 260px，22px 字）｜上限：全角 11／半角 21
    inventoryDelta: 'Lageränderung',
    // 用途：离线收获弹窗中商店售出商品分组标题（弹窗宽 284px，17px 字）｜上限：全角 15／半角 28
    shopSales: 'Ladenverkäufe',
    // 用途：离线收获弹窗中商店收入金币行名｜上限：全角 8／半角 15
    shopRevenue: 'Ladenerlös',
    // 用途：离线收获弹窗中娱乐建筑营业收入（铂金币）行名｜上限：全角 8／半角 15
    entertainmentShells: 'Freizeiterlös',
    // 用途：关闭收获汇总失败的顶部提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    closeFailed: 'Übersicht konnte nicht geschlossen werden. Versuche es erneut.',
  },
  toast: {
    // 用途：新手引导完成后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    dailyTasks: "Tagesaufgaben verfügbar",
    // 用途：顶部提示内的成就奖励分组名（226px，15px 字，后接奖励）｜上限：全角 6／半角 10
    achievementRewards: "Erfolg",
    // 用途：顶部提示内的每日奖励分组名（226px，15px 字，后接奖励）｜上限：全角 6／半角 10
    dailyRewards: "Tagesbonus",
    // 用途：顶部提示内的奖励分组名，后接奖励图标与数量（提示文字区宽 226px，15px 字）｜上限：全角 6／半角 10
    taskRewards: 'Aufgabenbelohnung',
    // 用途：顶部提示内的奖励分组名，后接奖励图标与数量（提示文字区宽 226px，15px 字）｜上限：全角 6／半角 10
    orderRewards: 'Auftragsbelohnung',
    // 用途：中央奖励提示底部的关闭提示（288px，14px 字）｜上限：全角 20／半角 37
    dismissRewards: 'Zum Schließen irgendwo tippen',
    // 用途：重置今日行情后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    marketReset: 'Tagespreise zurückgesetzt',
    // 用途：开发测试模式发放完成后的顶部提示，仅开发构建出现（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    developmentGranted: 'Testbelohnungen erhalten',
    // 用途：使用时空胶囊后的中央浮字，duration 为实际快进时长（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    capsulesUsed: '{duration} vorgespult',
    // 用途：领取时空胶囊后的中央浮字，参数为已格式化数量（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    capsulesGained: '+{amount} Zeitkapseln',
    // 用途：向行脚商买入后的顶部提示，参数为件数、物品名称与金额（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 3 行
    merchantBought: '{count} × {item} gekauft · −{total} Goldmünzen',
    // 用途：向行脚商卖出后的顶部提示，参数为件数、物品名称与金额（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 3 行
    merchantSold: '{count} × {item} verkauft · +{total} Goldmünzen',
    // 用途：经营改良升级后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    techUpgraded: 'Verbesserung aktiv',
    // 用途：出售庄园后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    newRun: 'Neuer Durchlauf gestartet',
    // 用途：出售商品后的中央浮字，参数为已格式化金币数（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    coinsGained: '+{amount} Goldmünzen',
    // 用途：交付订单后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 6／半角 10
    delivered: 'Geliefert',
    // 用途：在地图上进入房屋、麻将馆或桌游社，下载超过 0.3 秒时的顶部提示，下载结束即撤下（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
    entering: "Wird betreten…",
    // 用途：在地图上进入房屋、麻将馆或桌游社时下载失败的顶部提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 3 行
    enterFailed: "Betreten nicht möglich. Geh online und versuche es noch einmal.",
    buyFacility: {
      // 用途：购买田地后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      C: 'Feld gekauft',
      // 用途：购买养殖场后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      L: 'Stall gekauft',
      // 用途：购买鱼塘后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      F: 'Fischteich gekauft',
      // 用途：购买矿洞后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      M: 'Bergwerk gekauft',
    },
    buyStation: {
      // 用途：增设料坊工位后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      I: 'Verarbeitungsplatz ergänzt',
      // 用途：增设工房工位后的顶部提示（提示文字区宽 226px，15px 字）｜上限：全角 15／半角 27
      R: 'Fertigungsplatz ergänzt',
    },
    // 用途：升级设施、工位或批次后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    upgraded: 'Ausgebaut',
    // 用途：安排产线后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    assigned: 'Zugewiesen',
    // 用途：按订单排产后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    ordersScheduled: 'Eingeplant',
    // 用途：执行智能排产后的中央浮字，count 为调整的产线条数（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    autoPlanned: '{count} Linien angepasst',
    // 用途：执行产线升级后的中央浮字，count 为等级提高的产线条数（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    linesUpgraded: '{count} Linien ausgebaut',
    // 用途：清空产线后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    cleared: 'Geleert',
    // 用途：保存仓库留存数量后的中央浮字（浮字宽 210px，17px 字）｜上限：全角 12／半角 22
    reserveSaved: 'Mindestbestand gesetzt',
    // 用途：一键领取回礼时回礼已变化的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    giftsChanged: 'Gaben geändert. Hole sie erneut ab.',
    // 用途：出售、研究或批次升级时报价已变化的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    quoteChanged: 'Angebot aktualisiert. Bestätige erneut.',
    // 用途：其他操作条件已变化的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    conditionChanged: 'Bedingungen geändert. Bestätige erneut.',
    // 用途：操作保存失败的提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    saveFailed: 'Speichern fehlgeschlagen. Versuche es später erneut.',
    // 用途：定时或切后台保存失败的顶部提示（提示文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    autosaveFailed: 'Automatisches Speichern fehlgeschlagen',
  },
  update: {
    // 用途：游戏更新确认失败提示，版本已变化（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    stale: 'Die Version hat sich geändert. Versuche es später erneut.',
    // 用途：游戏更新前保存失败提示（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    saveFailed: 'Speichern fehlgeschlagen. Versuche es später erneut.',
    // 用途：游戏更新时页面在后台的提示（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    hidden: 'Kehre zum Spiel zurück und versuche es erneut.',
    // 用途：游戏更新接管失败提示（更新弹窗正文宽约 260px，15px 字，可换行）｜上限：每行全角 17／半角 31，最多 2 行
    failed: 'Update fehlgeschlagen. Versuche es später erneut.',
  },
};

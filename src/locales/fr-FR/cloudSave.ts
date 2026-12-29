// 法国标准法语，覆盖 fr。
// 云存档词条：角落保存提示、设置页「存档管理」云存档区块、同步码、历史存档、选择存档与其他设备接管页。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），向下取整。
// 存档区块内容宽约 260px；整行按钮文字区约 240px，两个并排按钮各约 130px、文字区约 122px，
// 按钮同一行共用字号，放不下时整行一起缩小。
export default {
  indicator: {
    // 用途：角落保存提示，正在上传（单行，13px 字，宽约 250px，超宽缩小字号）｜上限：全角 10／半角 20
    saving: "Envoi vers le cloud",
    // 用途：角落保存提示，上传成功；点击「立即同步」成功后的提示条（单行，13px 字，宽约 250px，超宽缩小字号）｜上限：全角 10／半角 20
    saved: "Sauvé dans le cloud",
    // 用途：角落保存提示，上传失败（单行，13px 字，宽约 250px，超宽缩小字号）｜上限：全角 10／半角 20
    failed: "Cloud : envoi échoué",
  },
  // 用途：「云存档」分区标题（宽约 200px，20px 字）｜上限：全角 10／半角 18
  title: "Cloud",
  status: {
    // 用途：云存档行值，未开启（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    off: "Désactivé",
    // 用途：云存档行值，正在创建云存档（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    enabling: "Activation",
    // 用途：云存档行值，正在用同步码连接（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    linking: "Connexion",
    // 用途：云存档行值，正在上传（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    syncing: "Synchronisation",
    // 用途：云存档状态行左侧，已同步，右侧为精确到秒的同步时间（行名宽约 110px，16px 字，超宽整行缩小）｜上限：全角 6／半角 12
    synced: "À jour",
    // 用途：云存档行值，已开启但还没有成功同步过（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    waiting: "En attente",
    // 用途：云存档行值，上次保存失败，红色（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    failed: "Envoi échoué",
  },
  time: {
    // 用途：当天的时刻，参数为已格式化的时:分:秒（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    today: "Auj. {time}",
    // 用途：前一天的时刻，参数为已格式化的时:分:秒（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    yesterday: "Hier {time}",
  },
  detail: {
    // 用途：失败时的行名，后接最后一次成功同步的时间（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    lastSynced: "Envoi réussi",
    // 用途：失败时「最后同步」的行值，还没有成功同步过（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    never: "Jamais",
    // 用途：失败时的行名，后接下次自动重试的时刻（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    retry: "Nouvel essai",
  },
  failure: {
    // 用途：失败原因，断网（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    offline: "Hors ligne. Synchro dès le retour de la connexion.",
    // 用途：开启、连接或恢复时断网，没有自动重试（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    offlineOnce: "Pas de connexion Internet",
    // 用途：失败原因，请求失败或超时（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    unreachable: "Cloud injoignable",
    // 用途：失败原因，服务端暂时无法处理，会自动重试（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    busy: "Cloud surchargé. Nouvel essai automatique sous peu.",
    // 用途：开启、连接或恢复时服务端暂时无法处理，没有自动重试（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    busyOnce: "Cloud surchargé. Réessayez plus tard.",
    // 用途：失败原因，服务端停用（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    disabled: "Service cloud suspendu",
    // 用途：失败原因，本机游戏版本低于云端存档（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    outdated: "Mettez d’abord le jeu à jour",
    // 用途：开启失败，当天创建数已满（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    createLimit: "Quota du jour atteint. Réessayez demain.",
    // 用途：失败原因，同步码没有对应的云存档（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    notFound: "Sauvegarde cloud introuvable",
    // 用途：失败原因，云端存档未通过读档校验（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    broken: "Sauvegarde cloud illisible",
    // 用途：失败原因，存档超过上传上限（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    tooLarge: "Sauvegarde trop lourde pour l’envoi",
  },
  action: {
    // 用途：未开启时的按钮，点击直接创建云存档（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    enable: "Activer",
    // 用途：未开启时的按钮，打开同步码输入框（整行或两个并排按钮，并排时文字区约 122px，最大 23px 字，超宽整行缩小）｜上限：全角 6／半角 12
    link: "J’ai un code",
    // 用途：立即上传（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    syncNow: "Synchro",
    // 用途：失败后立即重试，历史存档读取失败时重新读取（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    retry: "Relancer",
    // 用途：游戏版本过低时的按钮，更新到新版（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    update: "MàJ",
    // 用途：云端存档已不存在时的按钮，重新创建云存档（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    reenable: "Activer",
    // 用途：存档过大时的按钮，打开导出存档弹窗（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    export: "Exporter",
  },
  code: {
    // 用途：同步码弹窗标题；存档区块的并排按钮，打开该弹窗（标题栏宽约 200px，22px 字）｜上限：全角 9／半角 16
    title: "Code de synchro",
    // 用途：同步码弹窗整行按钮（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    copy: "Copier le code",
    // 用途：复制成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    copied: "Code copié",
    // 用途：复制失败的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    copyFailed: "Copie impossible. Notez le code à la main.",
    // 用途：同步码弹窗说明（宽约 270px，15px 字，可换行）｜上限：每行全角 18／半角 32，最多 3 行
    note: "Pour continuer sur un autre appareil ou après effacement des données du navigateur. Gardez-le secret.",
    // 用途：同步码弹窗底部按钮，只移除本机的同步信息（两个并排按钮，文字区约 122px，最大 18px 字）｜上限：全角 6／半角 12
    unlink: "Déconnecter",
    // 用途：在本机关闭成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    unlinked: "Cloud déconnecté sur cet appareil",
    // 用途：同步码弹窗底部红色按钮，也作为删除确认窗标题（两个并排按钮，文字区约 122px，最大 18px 字）｜上限：全角 6／半角 12
    remove: "Supprimer",
    // 用途：删除确认窗正文（宽约 256px，16px 字，可换行）｜上限：每行全角 16／半角 29，最多 6 行
    removeBody: "La sauvegarde cloud et son historique seront supprimés définitivement. La sauvegarde locale sera conservée. Voulez-vous vraiment les supprimer ?",
    // 用途：删除确认窗的红色确认按钮（宽约 106px，最大 17px 字）｜上限：全角 6／半角 11
    removeConfirm: "Supprimer",
    // 用途：删除确认窗正在执行时的提示（宽约 256px，16px 字）｜上限：全角 16／半角 29
    removing: "Suppression",
    // 用途：删除成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    removed: "Sauvegarde cloud supprimée",
  },
  link: {
    // 用途：输入同步码窗口标题（标题栏宽约 220px，20px 字）｜上限：全角 11／半角 20
    title: "Saisir le code",
    // 用途：同步码格式不对时输入框上方的提示（宽约 280px，16px 字）｜上限：全角 17／半角 31
    invalid: "Saisissez les 16 caractères",
  },
  history: {
    // 用途：历史存档弹窗标题；存档区块的并排按钮，打开该弹窗（标题栏宽约 200px，22px 字）｜上限：全角 9／半角 16
    title: "Historique",
    // 用途：历史存档读取中的占位文字（宽约 240px，15px 字）｜上限：全角 16／半角 29
    loading: "Chargement",
    // 用途：没有历史存档的占位文字（宽约 240px，15px 字）｜上限：全角 16／半角 29
    empty: "Historique vide",
    // 用途：历史存档来源，每小时自动备份（行值宽约 110px，17px 字，可换行）｜上限：每行全角 6／半角 11，最多 2 行
    hourly: "Copie auto",
    // 用途：历史存档来源，选择存档、导入、清除或恢复时被换下（行值宽约 110px，17px 字，可换行）｜上限：每行全角 6／半角 11，最多 2 行
    replaced: "Remplacée",
    // 用途：历史存档每行右侧按钮，也作为恢复确认窗的确认按钮（按钮文字区约 80px，16px 字）｜上限：全角 5／半角 9
    restore: "Restaurer",
    // 用途：恢复确认窗标题（标题栏宽约 220px，20px 字）｜上限：全角 11／半角 20
    restoreTitle: "Restaurer la copie",
    // 用途：恢复确认窗正文（宽约 256px，16px 字，可换行）｜上限：每行全角 16／半角 29，最多 4 行
    restoreBody: "La sauvegarde actuelle ira d’abord dans l’historique, puis celle-ci la remplacera. Voulez-vous la restaurer ?",
    // 用途：恢复确认窗正在执行时的提示（宽约 256px，16px 字）｜上限：全角 16／半角 29
    restoring: "Restauration",
    // 用途：恢复成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    restored: "Sauvegarde restaurée",
  },
  summary: {
    // 用途：选择存档的行名，后接最后一次操作的时间（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    lastPlayed: "Dern. action",
    // 用途：历史存档与选择存档的行名，后接金币数（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    coins: "Pièces d’or",
    // 用途：历史存档与选择存档的行名，后接出售庄园次数（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    runs: "Manoirs vendus",
    // 用途：选择存档的行名，后接已研发品项数（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    unlocked: "Articles étudiés",
  },
  choice: {
    // 用途：选择存档页标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    title: "Choisissez la sauvegarde à reprendre",
    // 用途：选择存档页的本机卡片标题（宽约 270px，20px 字，单行，超宽缩小；推荐时右侧有标签）；存档管理的本机存档分区标题（宽约 270px，20px 字）｜上限：全角 12／半角 22
    local: "Sauvegarde locale",
    // 用途：选择存档页的云端卡片标题（宽约 270px，20px 字，单行，超宽缩小；推荐时右侧有标签）｜上限：全角 12／半角 22
    cloud: "Sauvegarde cloud",
    // 用途：选择存档页本机卡片的按钮（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    useLocal: "Utiliser la locale",
    // 用途：选择存档页云端卡片的按钮（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    useCloud: "Utiliser le cloud",
    // 用途：选定后该卡片按钮显示的执行状态（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    loading: "Chargement",
    // 用途：选择存档页被推荐的卡片标题右侧的金色标签（最宽约 130px，16px 字，单行，超宽缩小）｜上限：全角 6／半角 11
    recommended: 'Conseillée',
    // 用途：选择存档页卡片上方的推荐理由，{save} 为「本机存档」或「云端存档」的标题，长期进度领先的项数更多（宽约 300px，15px 字，可换行）｜上限：每行全角 20／半角 36，最多 2 行
    byProgress: 'Conseillée : 「{save}」. Progression globale supérieure',
    // 用途：同上，领先项数相同时按最后操作时间推荐｜上限：每行全角 20／半角 36，最多 2 行
    byTime: 'Conseillée : 「{save}」. Niveau proche, jouée plus tard',
    // 用途：同上，进度与时间都分不出先后时不推荐｜上限：每行全角 20／半角 36，最多 2 行
    even: 'Progression similaire. Les deux conviennent',
    // 用途：选择存档页底部说明（宽约 300px，15px 字，可换行）｜上限：每行全角 20／半角 36，最多 2 行
    note: "L’autre restera jusqu’à 30 jours dans l’historique.",
  },
  takenOver: {
    // 用途：云存档被其他设备接管后的状态页标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    title: "Partie reprise sur un autre appareil",
    // 用途：其他设备接管状态页说明（居中卡片正文宽约 296px，16px 字，可换行）｜上限：每行全角 18／半角 33，最多 3 行
    message: "Cet appareil ne sauvegarde plus. Si vous continuez ici, l’autre appareil ne sauvegardera plus.",
    // 用途：其他设备接管状态页的按钮（宽约 300px，最大 18px 字）｜上限：全角 16／半角 29
    resume: "Continuer ici",
  },
  // 用途：已开启云存档时，导入与清除存档确认弹窗增加的说明（宽约 270px，15px 字，可换行）｜上限：每行全角 18／半角 32，最多 2 行
  replaceNote: "Remplace aussi celle du cloud. L’ancienne est gardée jusqu’à 30 jours.",
};

// Español de España para todas las variantes de español (es).
// 云存档词条：角落保存提示、设置页「存档管理」云存档区块、同步码、历史存档、选择存档与其他设备接管页。
// 上限按 320 逻辑像素竖屏计算：全角 = 容器宽 ÷ 字号，半角 = 容器宽 ÷（字号 × 0.55），向下取整。
// 存档区块内容宽约 260px；整行按钮文字区约 240px，两个并排按钮各约 130px、文字区约 122px，
// 按钮同一行共用字号，放不下时整行一起缩小。
export default {
  indicator: {
    // 用途：角落保存提示，正在上传（单行，13px 字，宽约 250px，超宽缩小字号）｜上限：全角 10／半角 20
    saving: 'Guardando en la nube',
    // 用途：角落保存提示，上传成功；点击「立即同步」成功后的提示条（单行，13px 字，宽约 250px，超宽缩小字号）｜上限：全角 10／半角 20
    saved: 'Guardado en la nube',
    // 用途：角落保存提示，上传失败（单行，13px 字，宽约 250px，超宽缩小字号）｜上限：全角 10／半角 20
    failed: 'Fallo en la nube',
  },
  // 用途：「云存档」分区标题（宽约 200px，20px 字）｜上限：全角 10／半角 18
  title: 'Nube',
  status: {
    // 用途：云存档行值，未开启（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    off: 'Desactivada',
    // 用途：云存档行值，正在创建云存档（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    enabling: 'Activando',
    // 用途：云存档行值，正在用同步码连接（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    linking: 'Conectando',
    // 用途：云存档行值，正在上传（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    syncing: 'Guardando',
    // 用途：云存档状态行左侧，已同步，右侧为精确到秒的同步时间（行名宽约 110px，16px 字，超宽整行缩小）｜上限：全角 6／半角 12
    synced: 'Al día',
    // 用途：云存档行值，已开启但还没有成功同步过（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    waiting: 'Pendiente',
    // 用途：云存档行值，上次保存失败，红色（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    failed: 'No guardada',
  },
  time: {
    // 用途：当天的时刻，参数为已格式化的时:分:秒（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    today: 'Hoy, {time}',
    // 用途：前一天的时刻，参数为已格式化的时:分:秒（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    yesterday: 'Ayer, {time}',
  },
  detail: {
    // 用途：失败时的行名，后接最后一次成功同步的时间（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    lastSynced: 'Última sinc.',
    // 用途：失败时「最后同步」的行值，还没有成功同步过（行值宽约 140px，16px 字）｜上限：全角 8／半角 15
    never: 'Nunca',
    // 用途：失败时的行名，后接下次自动重试的时刻（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    retry: 'Reintento',
  },
  failure: {
    // 用途：失败原因，断网（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    offline: 'Sin conexión. Se guardará en la nube al reconectarte.',
    // 用途：开启、连接或恢复时断网，没有自动重试（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    offlineOnce: 'Sin conexión a internet',
    // 用途：失败原因，请求失败或超时（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    unreachable: 'No se puede conectar con la nube',
    // 用途：失败原因，服务端暂时无法处理，会自动重试（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    busy: 'La nube está saturada. Se reintentará en breve.',
    // 用途：开启、连接或恢复时服务端暂时无法处理，没有自动重试（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    busyOnce: 'La nube está saturada. Inténtalo más tarde.',
    // 用途：失败原因，服务端停用（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    disabled: 'Servicio de la nube suspendido',
    // 用途：失败原因，本机游戏版本低于云端存档（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    outdated: 'Actualiza antes el juego',
    // 用途：开启失败，当天创建数已满（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    createLimit: 'Cupo de hoy completo. Inténtalo mañana.',
    // 用途：失败原因，同步码没有对应的云存档（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    notFound: 'Partida en la nube no encontrada',
    // 用途：失败原因，云端存档未通过读档校验（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    broken: 'No se puede leer la partida de la nube',
    // 用途：失败原因，存档超过上传上限（区块正文宽约 236px，15px 字，可换行）｜上限：每行全角 15／半角 28，最多 2 行
    tooLarge: 'La partida es demasiado grande para subirla',
  },
  action: {
    // 用途：未开启时的按钮，点击直接创建云存档（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    enable: 'Activar nube',
    // 用途：未开启时的按钮，打开同步码输入框（整行或两个并排按钮，并排时文字区约 122px，最大 23px 字，超宽整行缩小）｜上限：全角 6／半角 12
    link: 'Usar código',
    // 用途：立即上传（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    syncNow: 'Guardar',
    // 用途：失败后立即重试，历史存档读取失败时重新读取（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    retry: 'Repetir',
    // 用途：游戏版本过低时的按钮，更新到新版（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    update: 'Actualizar',
    // 用途：云端存档已不存在时的按钮，重新创建云存档（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    reenable: 'Activar',
    // 用途：存档过大时的按钮，打开导出存档弹窗（整行按钮，文字区约 240px，最大 23px 字，超宽缩小）｜上限：全角 10／半角 18
    export: 'Exportar',
  },
  code: {
    // 用途：同步码弹窗标题；存档区块的并排按钮，打开该弹窗（标题栏宽约 200px，22px 字）｜上限：全角 9／半角 16
    title: 'Código de nube',
    // 用途：同步码弹窗整行按钮（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    copy: 'Copiar código',
    // 用途：复制成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    copied: 'Código copiado',
    // 用途：复制失败的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    copyFailed: 'No se ha podido copiar. Apunta el código a mano.',
    // 用途：同步码弹窗说明（宽约 270px，15px 字，可换行）｜上限：每行全角 18／半角 32，最多 3 行
    note: 'Úsalo para seguir en otro dispositivo o tras borrar los datos del navegador. No lo compartas.',
    // 用途：同步码弹窗底部按钮，只移除本机的同步信息（两个并排按钮，文字区约 122px，最大 18px 字）｜上限：全角 6／半角 12
    unlink: 'Desconectar',
    // 用途：在本机关闭成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    unlinked: 'Nube desconectada en este dispositivo',
    // 用途：同步码弹窗底部红色按钮，也作为删除确认窗标题（两个并排按钮，文字区约 122px，最大 18px 字）｜上限：全角 6／半角 12
    remove: 'Borrar nube',
    // 用途：删除确认窗正文（宽约 256px，16px 字，可换行）｜上限：每行全角 16／半角 29，最多 6 行
    removeBody: 'La partida en la nube y su historial se borrarán para siempre. La partida local se conservará. ¿Seguro que quieres borrarlos?',
    // 用途：删除确认窗的红色确认按钮（宽约 106px，最大 17px 字）｜上限：全角 6／半角 11
    removeConfirm: 'Borrar',
    // 用途：删除确认窗正在执行时的提示（宽约 256px，16px 字）｜上限：全角 16／半角 29
    removing: 'Borrando',
    // 用途：删除成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    removed: 'Partida de la nube borrada',
  },
  link: {
    // 用途：输入同步码窗口标题（标题栏宽约 220px，20px 字）｜上限：全角 11／半角 20
    title: 'Usar código de nube',
    // 用途：同步码格式不对时输入框上方的提示（宽约 280px，16px 字）｜上限：全角 17／半角 31
    invalid: 'El código tiene 16 caracteres',
  },
  history: {
    // 用途：历史存档弹窗标题；存档区块的并排按钮，打开该弹窗（标题栏宽约 200px，22px 字）｜上限：全角 9／半角 16
    title: 'Historial',
    // 用途：历史存档读取中的占位文字（宽约 240px，15px 字）｜上限：全角 16／半角 29
    loading: 'Cargando',
    // 用途：没有历史存档的占位文字（宽约 240px，15px 字）｜上限：全角 16／半角 29
    empty: 'El historial está vacío',
    // 用途：历史存档来源，每小时自动备份（行值宽约 110px，17px 字，可换行）｜上限：每行全角 6／半角 11，最多 2 行
    hourly: 'Copia automática',
    // 用途：历史存档来源，选择存档、导入、清除或恢复时被换下（行值宽约 110px，17px 字，可换行）｜上限：每行全角 6／半角 11，最多 2 行
    replaced: 'Sustituida',
    // 用途：历史存档每行右侧按钮，也作为恢复确认窗的确认按钮（按钮文字区约 80px，16px 字）｜上限：全角 5／半角 9
    restore: 'Restaurar',
    // 用途：恢复确认窗标题（标题栏宽约 220px，20px 字）｜上限：全角 11／半角 20
    restoreTitle: 'Restaurar partida',
    // 用途：恢复确认窗正文（宽约 256px，16px 字，可换行）｜上限：每行全角 16／半角 29，最多 4 行
    restoreBody: 'La partida actual irá primero al historial y esta ocupará su lugar. ¿Quieres restaurarla?',
    // 用途：恢复确认窗正在执行时的提示（宽约 256px，16px 字）｜上限：全角 16／半角 29
    restoring: 'Restaurando',
    // 用途：恢复成功的提示条（文字区宽 226px，15px 字，可换行）｜上限：每行全角 15／半角 27，最多 2 行
    restored: 'Partida restaurada',
  },
  summary: {
    // 用途：选择存档的行名，后接最后一次操作的时间（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    lastPlayed: 'Última vez',
    // 用途：历史存档与选择存档的行名，后接金币数（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    coins: 'Monedas',
    // 用途：历史存档与选择存档的行名，后接出售庄园次数（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    runs: 'Fincas vendidas',
    // 用途：选择存档的行名，后接已研发品项数（行名宽约 110px，16px 字）｜上限：全角 6／半角 12
    unlocked: 'Artículos investigados',
  },
  choice: {
    // 用途：选择存档页标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    title: 'Elige la partida para continuar',
    // 用途：选择存档页的本机卡片标题（宽约 270px，20px 字，单行，超宽缩小；推荐时右侧有标签）；存档管理的本机存档分区标题（宽约 270px，20px 字）｜上限：全角 12／半角 22
    local: 'Partida local',
    // 用途：选择存档页的云端卡片标题（宽约 270px，20px 字，单行，超宽缩小；推荐时右侧有标签）｜上限：全角 12／半角 22
    cloud: 'Partida en la nube',
    // 用途：选择存档页本机卡片的按钮（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    useLocal: 'Usar la local',
    // 用途：选择存档页云端卡片的按钮（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    useCloud: 'Usar la de la nube',
    // 用途：选定后该卡片按钮显示的执行状态（宽约 270px，最大 18px 字）｜上限：全角 14／半角 26
    loading: 'Cargando',
    // 用途：选择存档页被推荐的卡片标题右侧的金色标签（最宽约 130px，16px 字，单行，超宽缩小）｜上限：全角 6／半角 11
    recommended: 'Sugerida',
    // 用途：选择存档页卡片上方的推荐理由，{save} 为「本机存档」或「云端存档」的标题，长期进度领先的项数更多（宽约 300px，15px 字，可换行）｜上限：每行全角 20／半角 36，最多 2 行
    byProgress: 'Sugerida: 「{save}」. Tiene más progreso total',
    // 用途：同上，领先项数相同时按最后操作时间推荐｜上限：每行全角 20／半角 36，最多 2 行
    byTime: 'Sugerida: 「{save}」. Progreso similar, jugada después',
    // 用途：同上，进度与时间都分不出先后时不推荐｜上限：每行全角 20／半角 36，最多 2 行
    even: 'El progreso es similar. Puedes elegir cualquiera',
    // 用途：选择存档页底部说明（宽约 300px，15px 字，可换行）｜上限：每行全角 20／半角 36，最多 2 行
    note: 'La otra se conservará en el historial hasta 30 días.',
  },
  takenOver: {
    // 用途：云存档被其他设备接管后的状态页标题（居中卡片标题栏宽约 296px，20px 字，可换行）｜上限：每行全角 13／半角 24，最多 2 行
    title: 'Sigues jugando en otro dispositivo',
    // 用途：其他设备接管状态页说明（居中卡片正文宽约 296px，16px 字，可换行）｜上限：每行全角 18／半角 33，最多 3 行
    message: 'Este dispositivo ya no guarda. Si continúas aquí, el otro dejará de guardar.',
    // 用途：其他设备接管状态页的按钮（宽约 300px，最大 18px 字）｜上限：全角 16／半角 29
    resume: 'Continuar aquí',
  },
  // 用途：已开启云存档时，导入与清除存档确认弹窗增加的说明（宽约 270px，15px 字，可换行）｜上限：每行全角 18／半角 32，最多 2 行
  replaceNote: 'También sustituye la de la nube. La anterior se guarda hasta 30 días.',
};

// 越南语，覆盖全部越南语标签（vi）。
export default {
  // 用途：订单卡与详情中件数，如「12 件」（compact 后的数字作 count）｜上限：全角 8／半角 15
  pieces: '{count} món',
  // 用途：订单卡与订单详情「当前产能」行的值，{count} 为已格式化、带符号的每小时数值（卡内行值区约 140px，16px 字）｜上限：全角 8／半角 15
  perHour: '{count} món/giờ',
  // 用途：放弃订单、胶囊加速弹窗的取消按钮（弹窗两键并排，每键文字区约 122px，16px 字）｜上限：全角 7／半角 13
  keep: 'Để nghĩ thêm',
  // 用途：订单已不存在时详情、排产弹窗的提示与排产受阻原因（弹窗内容 284px，16px 字）｜上限：全角 17／半角 32
  ended: 'Đơn đã kết thúc',
  // 用途：订单页顶部当前倒计时卡片值「还要 {time}」（占位卡内宽 276px，15px 字）｜上限：全角 18／半角 33
  countdown: 'Còn {time}',
  type: {
    // 用途：订单卡商品名下的种类徽章（两枚徽章并排，每枚文字区约 92px，15px 字；缩小视图 11px）｜上限：全角 6／半角 11
    high: 'Đơn giá trị cao',
    // 用途：订单卡种类徽章（同上）｜上限：全角 6／半角 11
    normal: 'Đơn thường',
    // 用途：订单卡种类徽章（同上）｜上限：全角 6／半角 11
    challenge: 'Đơn thử thách',
  },
  origin: {
    // 用途：解锁新配方后生成的挑战订单在种类徽章旁的额外徽章（三枚徽章并排，每枚文字区约 60px，15px 字；缩小视图 11px）｜上限：全角 4／半角 7
    unlock: 'Món mới',
  },
  status: {
    // 用途：订单卡状态徽章（同种类徽章）｜上限：全角 6／半角 11
    open: 'Chưa nhận',
    // 用途：订单卡状态徽章｜上限：全角 6／半角 11
    ready: 'Có thể giao',
    // 用途：订单卡状态徽章｜上限：全角 6／半角 11
    stocking: 'Chờ chuẩn bị hàng',
  },
  rate: {
    // 用途：「当前产能」「标准完成时间」行的红色值（卡内行值区约 140px，16px 字）｜上限：全角 8／半角 15
    notResearched: 'Chưa mở',
    // 用途：「当前产能」「标准完成时间」行的红色值｜上限：全角 8／半角 15
    notArranged: 'Chưa bố trí sản xuất',
    // 用途：「当前产能」行的红色值｜上限：全角 8／半角 15
    noMaterial: 'Thiếu nguyên liệu',
  },
  row: {
    // 用途：订单卡数据行标题（卡内行标题区约 140px，16px 字）｜上限：全角 8／半角 15
    hourly: 'Năng suất hiện tại',
    // 用途：订单卡、详情与排产弹窗数据行标题｜上限：全角 8／半角 15
    eta: 'Dự kiến hoàn thành',
    // 用途：未接受订单卡数据行标题，右侧附「？」按钮（行标题区约 110px，16px 字）｜上限：全角 6／半角 12
    standardTime: 'Thời gian chuẩn',
    // 用途：未接受高额订单卡与详情的数据行标题，值为纯数字（卡内行标题区约 140px，16px 字）｜上限：全角 8／半角 15
    quota: 'Tốn hạn mức',
    // 用途：订单卡数据行标题｜上限：全角 8／半角 15
    required: 'Số lượng cần',
    // 用途：订单卡数据行标题｜上限：全角 8／半角 15
    stock: 'Hàng trong kho',
    // 用途：订单卡报酬组标题｜上限：全角 8／半角 15
    reward: 'Tiền thưởng',
    // 用途：排产弹窗产线数行标题（弹窗行标题区约 142px，16px 字）｜上限：全角 8／半角 16
    lines: 'Dây chuyền',
    // 用途：普通视图订单卡与订单详情「加速所需」数据行标题（卡内行标题区约 140px，16px 字）｜上限：全角 8／半角 15
    accelerateCost: 'Phí tăng tốc',
  },
  eta: {
    // 用途：「预计完成时间」行的绿色值（行值区约 140px，16px 字）｜上限：全角 8／半角 15
    ready: 'Đã hoàn thành',
    // 用途：「预计完成时间」行的灰色值｜上限：全角 8／半角 15
    computing: 'Đang tính',
    // 用途：「预计完成时间」行的红色值｜上限：全角 8／半角 15
    unknown: 'Không tính được',
  },
  time: {
    // 用途：剩余时长（不足 1 小时、整分钟），用于行值与倒计时｜上限：全角 8／半角 15
    minutes: '{minutes} phút',
    // 用途：剩余时长（不足 1 小时、含秒）｜上限：全角 8／半角 15
    minutesSeconds: '{minutes} phút {seconds} giây',
    // 用途：剩余时长（不足 1 分钟）｜上限：全角 8／半角 15
    seconds: '{seconds} giây',
  },
  float: {
    // 用途：替换订单成功后的浮字（页面宽 304px，15px 字）｜上限：全角 20／半角 36
    replaced: 'Đã thay',
  },
  abandon: {
    // 用途：放弃订单居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Bỏ đơn hàng',
    // 用途：放弃订单确认窗正文，item 为物品名、count 为件数（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 6 行
    question: 'Bạn có chắc muốn bỏ đơn 「{item}」×{count} không?',
    // 用途：放弃订单确认窗红色确认按钮（两键并排，每键文字区 106px，16px 字）｜上限：每行全角 6／半角 12，最多 2 行
    confirm: 'Xác nhận bỏ',
    note: {
      // 用途：放弃高额订单的灰色说明（内容 256px，14px 字）｜上限：每行全角 18／半角 33，最多 3 行
      high: 'Đơn hàng sẽ bị hủy và bạn không nhận được thưởng.',
      // 用途：放弃普通订单与新配方挑战的灰色说明（内容 256px，14px 字）｜上限：每行全角 18／半角 33，最多 3 行
      normal: 'Đơn hàng sẽ bị hủy và bạn không nhận được thưởng.',
      // 用途：放弃挑战订单的灰色说明（内容 256px，14px 字）｜上限：每行全角 18／半角 33，最多 4 行
      challenge: 'Đơn hàng sẽ bị hủy, bạn không nhận được thưởng và 2 giờ tới sẽ không có đơn thử thách.',
    },
  },
  place: {
    // 用途：排产受阻原因与排产卡位置名（排产卡两列，每列文字区约 126px，12px 字，后接编号）｜上限：全角 6／半角 12
    C: 'Ruộng',
    // 用途：同上｜上限：全角 6／半角 12
    L: 'Trại chăn nuôi',
    // 用途：同上｜上限：全角 6／半角 12
    F: 'Ao cá',
    // 用途：同上｜上限：全角 6／半角 12
    M: 'Mỏ',
    // 用途：同上｜上限：全角 6／半角 12
    I: 'Ô sơ chế',
    // 用途：同上｜上限：全角 6／半角 12
    P: 'Ô chế tạo',
  },
  blocked: {
    // 用途：排产按钮灰显时点按的红色原因浮字与排产弹窗灰字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    stockReady: 'Kho đủ hàng để giao',
    // 用途：同上，place 为设施名｜上限：全角 18／半角 34
    missingFacility: 'Thiếu {place}',
    // 用途：同上，place 为设施名｜上限：全角 18／半角 34
    noSlot: 'Không có {place} nào trống',
    // 用途：同上，item 为物品名｜上限：全角 18／半角 34
    locked: 'Thiếu công thức 「{item}」',
    // 用途：同上｜上限：全角 18／半角 34
    other: 'Chưa thể lên lịch sản xuất',
  },
  planTab: {
    // 用途：排产弹窗筛选页签（至多三枚并排，每枚文字区约 77px，14px 字）｜上限：全角 5／半角 10
    raw: 'Nguyên liệu',
    // 用途：同上｜上限：全角 5／半角 10
    intermediate: 'Bán thành phẩm',
    // 用途：同上｜上限：全角 5／半角 10
    product: 'Hàng hóa',
  },
  plan: {
    // 用途：订单排产弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Lịch đơn',
    // 用途：排产卡左上位置标签，place 为设施名、number 为序号（文字区约 126px，12px 字）｜上限：全角 10／半角 19
    slot: '{place} {number}',
    // 用途：排产弹窗确认按钮（两键并排，文字区约 122px，16px 字）｜上限：全角 7／半角 13
    confirm: 'Xác nhận lên lịch',
    // 用途：无改动时点按确认按钮的红色原因浮字｜上限：全角 18／半角 34
    noChange: 'Không cần đổi',
    // 用途：排产卡中撤下工位的去向文字，替代新配方的图标与名称（排产卡两列，每列文字区约 126px，14px 粗体）｜上限：全角 9／半角 16
    idle: 'Trống',
    // 用途：排产弹窗「产线」行右侧值，拉杆数量与当前产线数不同时显示，from 为当前产线数、to 为目标产线数（行值区约 142px，16px 字）｜上限：全角 8／半角 16（含数字）
    lineChange: '{from} → {to}',
    // 用途：排产弹窗缺位灰字（每种缺位一行，宽约 284px，15px 字）与排产按钮灰显时点按的红色原因浮字（每种缺位一行，浮字宽 210px，17px 粗体），place 为设施名、count 为缺少的位数；数字与其后词语用不换行空格（U+00A0）连接，浮字换行时不拆开数量短语｜上限：每行全角 12／半角 22（含数字，按浮字宽计）
    short: '{place}: thiếu {count}',
    // 用途：排产弹窗缺位灰字上方的标题行，表示其下缺位为再加 1 条成品产线时所缺（宽约 284px，15px 字）｜上限：全角 18／半角 34
    shortNext: 'Nếu thêm 1 dây chuyền',
    // 用途：订单排产弹窗提示行，确认后智能排产会同时重新配平时显示，count 为将调整的产线条数（宽约 284px，15px 字）｜上限：全角 18／半角 34
    autoRebalance: 'Lịch tự động sẽ chỉnh {count} dây chuyền',
    // 用途：同上，调整含手动产线时显示，count 为将调整的产线条数、manual 为其中手动产线条数（宽约 284px，15px 字，可换行）｜上限：每行全角 18／半角 34，最多 2 行
    autoRebalanceManual: 'Lịch tự động sẽ chỉnh {count} dây chuyền (gồm {manual} thủ công)',
    // 用途：后台计算期间订单排产预览的占位灰字（行宽约 284px），同时作「确认排产」灰显时点按的原因浮字（17px，宽约 260px）｜上限：全角 15／半角 27
    computing: 'Đang tính…',
  },
  action: {
    // 用途：已接受订单卡三键之一「订单排产」（三键并排，每键文字区约 72px，16px 字）｜上限：全角 4／半角 8
    plan: 'Lịch đơn',
    // 用途：已接受订单卡三键之一｜上限：全角 4／半角 8
    deliver: 'Giao hàng',
    // 用途：交付按钮灰显时点按的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    deliverShort: 'Kho chưa đủ hàng để giao đơn này',
    // 用途：已接受订单卡三键之一｜上限：全角 4／半角 8
    abandon: 'Bỏ đơn',
    // 用途：未接受订单卡两键之一（两键并排，每键文字区约 120px，16px 字）｜上限：全角 7／半角 13
    deliverNow: 'Giao ngay',
    // 用途：未接受订单卡两键之一｜上限：全角 7／半角 13
    accept: 'Nhận đơn',
    // 用途：未接受订单卡两键之一｜上限：全角 7／半角 13
    replace: 'Đổi đơn',
    // 用途：替换按钮灰显时点按的红色原因浮字｜上限：全角 18／半角 34
    replaceUsedUp: 'Hôm nay đã hết lượt đổi đơn',
    // 用途：同上（高额、普通订单；挑战订单不显示替换按钮）｜上限：全角 18／半角 34
    replaceNoCandidate: 'Sản xuất thêm các mặt hàng khác để đổi đơn',
    // 用途：未接受／已接受订单卡三键之一「加速」，按钮内上行显示（三键并排，每键文字区约 76px，15px 字）｜上限：全角 5／半角 9
    accelerate: 'Tăng tốc',
  },
  chain: {
    // 用途：订单详情生产链节点状态，count 为所需件数（节点文字区约 88px，11px 字）｜上限：全角 8／半角 14
    need: 'Cần {count}',
    // 用途：同上，未解锁节点｜上限：全角 8／半角 14
    needLocked: 'Chưa mở · Cần {count}',
  },
  detail: {
    // 用途：订单详情弹窗标题（标题区 192px，26px 字）｜上限：全角 7／半角 13
    title: 'Chi tiết đơn hàng',
    // 用途：订单详情生产链小标题（17px 字，宽约 270px）｜上限：全角 8／半角 15
    chain: 'Chuỗi sản xuất',
  },
  placeholder: {
    // 用途：空位占位卡标题（卡内文字宽 276px，15px 粗体）｜上限：全角 18／半角 33
    firstProduct: 'Làm xong mặt hàng đầu tiên để có đơn hàng',
    // 用途：首件商品制作中的倒计时，item 为物品名、time 为剩余时长（276px，15px 字）｜上限：全角 18／半角 33
    firstProductBatch: '{item} còn {time}',
    // 用途：占位卡灰色提示（276px，13px 字）｜上限：每行全角 21／半角 38，最多 2 行
    firstProductHint: 'Đến ô chế tạo làm hàng nhé',
    // 用途：占位卡标题｜上限：全角 18／半角 33
    afterFirst: 'Chưa bắt đầu nhận đơn',
    // 用途：占位卡提示，minutes 为分钟数｜上限：每行全角 21／半角 38，最多 2 行
    afterFirstHint: 'Làm xong mặt hàng đầu tiên rồi đợi khoảng {minutes} phút',
    // 用途：占位卡标题｜上限：全角 18／半角 33
    noCandidate: 'Thiếu mặt hàng có thể nhận đơn',
    // 用途：占位卡提示｜上限：每行全角 21／半角 38，最多 2 行
    noCandidateHint: 'Sản xuất thêm các mặt hàng khác để nhận thêm đơn',
    // 用途：占位卡标题｜上限：全角 18／半角 33
    slotsFull: 'Đã nhận đủ đơn hàng',
    // 用途：占位卡提示｜上限：每行全角 21／半角 38，最多 2 行
    slotsFullHint: 'Giao hoặc bỏ một đơn để có đơn mới',
    // 用途：占位卡标题｜上限：全角 18／半角 33
    tomorrow: 'Hôm nay hết lượt',
    // 用途：占位卡提示｜上限：每行全角 21／半角 38，最多 2 行
    tomorrowHint: 'Ngày mai sẽ có đơn mới',
    // 用途：定时出单占位卡标题｜上限：全角 18／半角 33
    scheduled: 'Đơn tiếp theo đang trên đường',
    // 用途：挑战订单冷却占位卡标题｜上限：全角 18／半角 33
    cooldown: 'Đơn thử thách đang tạm dừng',
  },
  rush: {
    // 用途：出单加速居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    orderTitle: 'Tăng tốc đơn hàng',
    // 用途：胶囊加速确认窗（出单、挑战冷却、订单与商队加速）消耗牌上行说明，下行为胶囊图标与数量（文字区 224px，14px 字，矮屏 13px，单行）｜上限：全角 16／半角 29
    costLabel: 'Tốn viên nang thời không',
    // 用途：出单加速确认窗正文，上方消耗牌写明消耗时空胶囊及数量（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
    orderQuestion: 'Đơn tiếp theo sẽ đến ngay. Bạn có muốn tăng tốc không?',
    // 用途：出单加速已不可用时确认窗的灰色正文（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 2 行
    orderEnded: 'Hiện không thể tăng tốc đơn hàng',
    // 用途：挑战冷却加速居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    challengeTitle: 'Tăng tốc đơn thử thách',
    // 用途：挑战冷却加速确认窗正文，上方消耗牌写明消耗时空胶囊及数量（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 3 行
    challengeQuestion: 'Đơn thử thách sẽ có lại ngay. Bạn có muốn tăng tốc không?',
    // 用途：挑战冷却已结束时确认窗的灰色正文（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 2 行
    challengeEnded: 'Đơn thử thách đã có trở lại',
    // 用途：占位卡加速按钮中胶囊图标前的文字（按钮约 160px，扣除图标与数字后约 80px，16px 字）｜上限：全角 5／半角 9
    buttonPrefix: 'Tăng tốc (',
    // 用途：加速按钮中胶囊图标后的数量，count 为缩写数字｜上限：全角 3／半角 7（不含数字）
    buttonCount: '{count})',
    // 用途：加速按钮灰显时点按的红色原因浮字（宽约 284px，15px 字），兼作加速确认窗灰色确认键的浮字｜上限：全角 18／半角 34
    short: 'Thiếu viên nang thời không',
  },
  accelerate: {
    // 用途：订单时空胶囊加速居中确认窗标题（标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'Tăng tốc giao đơn',
    // 用途：订单加速确认窗正文，上方消耗牌写明消耗时空胶囊及数量，item 为商品名、count 为件数（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 7 行
    question: 'Đơn 「{item}」×{count} sẽ hoàn thành và được giao ngay. Bạn có muốn tăng tốc không?',
    // 用途：订单加速确认窗打开期间库存已够时的正文，item 为商品名、count 为件数（内容 256px，16px 字）｜上限：每行全角 16／半角 29，最多 8 行
    readyQuestion: 'Kho đã đủ hàng, không tốn viên nang thời không. Bạn có muốn giao ngay đơn 「{item}」×{count} không?',
    // 用途：未接受高额订单额度不足时点击灰显加速按钮的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    noBudget: 'Hạn mức hôm nay không đủ',
  },
  summary: {
    // 用途：订单页顶部数据行标题（行标题区约 152px，15px 字）｜上限：全角 10／半角 18
    quotaToday: 'Hạn mức hôm nay',
    // 用途：订单页顶部数据行标题｜上限：全角 10／半角 18
    replacedToday: 'Lượt đổi hôm nay',
    // 用途：今日已用／上限的值，used、limit 为数字｜上限：全角 10／半角 18
    used: '{used} / {limit}',
  },
  view: {
    // 用途：订单页视图切换两键之一（两键并排，每键文字区约 128px，16px 字）｜上限：全角 8／半角 14
    shrink: 'Thu nhỏ',
    // 用途：同上｜上限：全角 8／半角 14
    enlarge: 'Phóng to',
    // 用途：缩小键灰显时的红色原因浮字（宽约 284px，15px 字）｜上限：全角 18／半角 34
    shrinkDone: 'Đã ở chế độ thu nhỏ',
    // 用途：放大键灰显时的红色原因浮字｜上限：全角 18／半角 34
    enlargeDone: 'Đã ở chế độ phóng to',
  },
  compactCard: {
    // 用途：缩小视图订单卡件数行，count 为件数（两列卡，每卡文字区约 126px，13px 字）｜上限：全角 9／半角 17
    need: 'Cần {count} món',
    // 用途：缩小视图未接受高额订单卡的占用额度行，count 为数字（两列卡，每卡文字区约 126px，13px 字）｜上限：全角 9／半角 17（不含数字）
    quota: 'Hạn mức {count}',
    // 用途：缩小视图订单卡报酬行开头标签，后接报酬图标与数字（13px 字）｜上限：全角 3／半角 6
    reward: 'Tiền thưởng:',
  },
  help: {
    standardTime: {
      // 用途：「标准完成时间」行「？」由订单管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đâu phải hạn giao! Tôi tính lúc mọi ô chế tạo chạy hết sức làm trọn đơn, chưa trừ hàng sẵn hay tính giờ chuẩn bị nguyên liệu.',
      // 用途：同上（男）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mọi ô chế tạo chạy hết sức thì làm trọn đơn mất chừng này. Tôi chưa trừ hàng có sẵn. Bạn nhớ chừa giờ chuẩn bị nguyên liệu.',
    },
  },
};

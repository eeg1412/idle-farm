// 越南语，覆盖全部越南语标签（vi）。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Cấp {level}',
    // 用途：金币余额表行名（15px，宽约 120px）｜上限：全角 8／半角 14
    coin: 'Vàng',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'Điểm NC cao cấp',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Điểm NC thường',
    // 用途：前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Nghiên cứu trước',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Chưa đạt',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Xác nhận nâng cấp',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Đang nâng cấp…',
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: 'Chưa đủ vàng',
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: 'Thiếu {amount} vàng',
    // 用途：研发按钮禁用原因｜上限：全角 15／半角 27
    researchLocked: 'Chưa xong nghiên cứu tiên quyết',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Chưa đủ cấp công nghệ tiên quyết',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'Chưa đủ điểm NC cao cấp',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Chưa đủ điểm NC thường',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Chưa nghiên cứu giống nào',
  },
  time: {
    // 用途：研发详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: '{s} giây',
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: '{m} phút',
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: '{m} phút {s} giây',
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Tất cả',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Nguyên liệu',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Bán thành phẩm',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Hàng hóa',
  },
  cropUse: {
    // 用途：查找节点弹窗作物用途筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Mọi công dụng',
    // 用途：同上，纺织与染料｜上限：全角 4／半角 7
    textile: 'Dệt và nhuộm',
    // 用途：同上，药草｜上限：全角 4／半角 7
    herb: 'Dược liệu',
    // 用途：同上，酿造｜上限：全角 4／半角 7
    brew: 'Lên men',
  },
  statusFilter: {
    // 用途：查找节点弹窗研发状态筛选页签（15px，三列约 85px）｜上限：全角 5／半角 10
    all: 'Mọi trạng thái',
    // 用途：同上，已研发｜上限：全角 5／半角 10
    done: 'Đã nghiên cứu',
    // 用途：同上，可研发｜上限：全角 5／半角 10
    ready: 'Có thể nghiên cứu',
  },
  status: {
    // 用途：研发节点状态（树卡片 10.5px，卡内宽约 92px；详情徽章 15px）｜上限：全角 8／半角 15
    done: 'Đã nghiên cứu',
    // 用途：同上，可研发｜上限：全角 8／半角 15
    ready: 'Có thể nghiên cứu',
    // 用途：同上，金币不足｜上限：全角 8／半角 15
    poor: 'Thiếu vàng',
    // 用途：同上，前置未完成｜上限：全角 8／半角 15
    locked: 'Thiếu điều kiện',
    // 用途：研发前置行值「未研发」（15px，宽约 100px）｜上限：全角 6／半角 12
    notDone: 'Chưa nghiên cứu',
  },
  recipe: {
    // 用途：研发详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Mở khóa',
    // 用途：研发详情行标签「单价」｜上限：全角 6／半角 12
    unitPrice: 'Đơn giá',
    // 用途：研发详情行标签「每批总价」｜上限：全角 6／半角 12
    batchTotal: 'Tổng giá mỗi mẻ',
    // 用途：研发详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Chu kỳ cơ bản',
    // 用途：研发详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Thời lượng cơ bản',
    // 用途：查看科技树按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Xem cây công nghệ',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Xem nguồn',
    // 用途：研发按钮（整宽约 270px）｜上限：全角 17／半角 31
    research: 'Nghiên cứu',
  },
  quality: {
    // 用途：品质抽取结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Kết quả rút chất lượng',
    // 用途：抽取结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Đã rút',
    // 用途：抽取次数值｜上限：全角 8／半角 15
    times: '{count} lượt',
    // 用途：抽取结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} cấp',
    // 用途：品质页说明，各订单普通研发点与每抽消耗（13px，宽约 290px）｜上限：每行全角 22／半角 40，最多 4 行
    note: 'Giao đơn để nhận điểm NC thường. Đơn thường {normal} / giá trị cao {high} / thử thách {challenge}. Mỗi lượt rút tốn {cost} điểm và tăng chất lượng của một mặt hàng đã nghiên cứu ngẫu nhiên.',
    // 用途：抽取一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Rút một lượt',
    // 用途：全部抽取按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Rút hết ({count} lượt)',
    // 用途：已研发品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Chất lượng mặt hàng đã nghiên cứu',
    // 用途：品质列表行状态（13px，宽约 100px）｜上限：全角 7／半角 14
    level: 'Chất lượng cấp {level}',
  },
  tech: {
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Cấp {level} · Tối đa',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Có thể xem',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Chưa mở',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} cấp {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: 'Đã nghiên cứu {name}',
    // 用途：研发树经营改良节点状态，点数不足（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    statusShort: 'Cấp {level} · Thiếu điểm',
    // 用途：同上，已满级｜上限：全角 8／半角 15
    statusMaxed: 'Cấp {level} · Tối đa',
    // 用途：同上，条件未满足｜上限：全角 8／半角 15
    statusLocked: 'Cấp {level} · Thiếu điều kiện',
    // 用途：同上，可升级｜上限：全角 8／半角 15
    statusReady: 'Cấp {level} · Có thể nâng',
  },
  // 用途：经营改良效果名（详情弹窗效果行标签，15px，宽约 270px 堆叠排列）｜上限：全角 18／半角 32
  techEffects: {
    // 用途：商品配方研发减免｜上限：全角 18／半角 32
    recipeDiscount: 'Giảm vàng nghiên cứu công thức hàng hóa',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Hệ số quy đổi sản lượng sau này sang điểm NC cao cấp',
    // 用途：工坊提速｜上限：全角 18／半角 32
    workshopSpeed: 'Tăng tốc độ sơ chế và chế tạo',
    // 用途：代管｜上限：全角 18／半角 32
    delegation: 'Giới hạn tính sản xuất ngoại tuyến',
    // 用途：普通研发点倍率｜上限：全角 18／半角 32
    basicResearchRate: 'Hệ số điểm NC thường nhận khi giao đơn',
    // 用途：农业购置｜上限：全角 18／半角 32
    cropBuy: 'Giảm giá mua đất',
    // 用途：农业升级｜上限：全角 18／半角 32
    cropUpgrade: 'Giảm phí nâng cấp ruộng',
    // 用途：农业产量｜上限：全角 18／半角 32
    cropYield: 'Tăng sản lượng mỗi mẻ ở ruộng',
    // 用途：农业研发｜上限：全角 18／半角 32
    cropResearch: 'Giảm vàng nghiên cứu cây trồng và công thức sơ chế nông sản',
    // 用途：农业加工｜上限：全角 18／半角 32
    cropProcessing: 'Tăng tốc độ sơ chế bán thành phẩm nông nghiệp',
    // 用途：农业周期｜上限：全角 18／半角 32
    cropCycle: 'Tăng tốc độ sản xuất ở ruộng',
    // 用途：农业精制｜上限：全角 18／半角 32
    cropRefining: 'Tăng tốc độ chế tạo hàng có nguồn nông nghiệp',
    // 用途：畜牧购置｜上限：全角 18／半角 32
    livestockBuy: 'Giảm giá mua trại chăn nuôi',
    // 用途：畜牧升级｜上限：全角 18／半角 32
    livestockUpgrade: 'Giảm phí nâng cấp trại chăn nuôi',
    // 用途：畜牧产量｜上限：全角 18／半角 32
    livestockYield: 'Tăng sản lượng mỗi mẻ ở trại',
    // 用途：畜牧研发｜上限：全角 18／半角 32
    livestockResearch: 'Giảm vàng nghiên cứu vật nuôi và công thức sơ chế chăn nuôi',
    // 用途：畜牧加工｜上限：全角 18／半角 32
    livestockProcessing: 'Tăng tốc độ sơ chế bán thành phẩm chăn nuôi',
    // 用途：畜牧周期｜上限：全角 18／半角 32
    livestockCycle: 'Tăng tốc độ sản xuất ở trại',
    // 用途：畜牧精制｜上限：全角 18／半角 32
    livestockRefining: 'Tăng tốc độ chế tạo hàng có nguồn chăn nuôi',
    // 用途：水产购置｜上限：全角 18／半角 32
    fishBuy: 'Giảm giá mua ao cá',
    // 用途：水产升级｜上限：全角 18／半角 32
    fishUpgrade: 'Giảm phí nâng cấp ao cá',
    // 用途：水产产量｜上限：全角 18／半角 32
    fishYield: 'Tăng sản lượng mỗi mẻ ở ao cá',
    // 用途：水产研发｜上限：全角 18／半角 32
    fishResearch: 'Giảm vàng nghiên cứu giống cá và công thức sơ chế thủy sản',
    // 用途：水产加工｜上限：全角 18／半角 32
    fishProcessing: 'Tăng tốc độ sơ chế bán thành phẩm thủy sản',
    // 用途：水产周期｜上限：全角 18／半角 32
    fishCycle: 'Tăng tốc độ nuôi ở ao cá',
    // 用途：水产精制｜上限：全角 18／半角 32
    fishRefining: 'Tăng tốc độ chế tạo hàng có nguồn thủy sản',
    // 用途：矿业购置｜上限：全角 18／半角 32
    miningBuy: 'Giảm giá mua mỏ',
    // 用途：矿业升级｜上限：全角 18／半角 32
    miningUpgrade: 'Giảm phí nâng cấp mỏ',
    // 用途：矿业产量｜上限：全角 18／半角 32
    miningYield: 'Tăng sản lượng mỗi mẻ ở mỏ',
    // 用途：矿业研发｜上限：全角 18／半角 32
    miningResearch: 'Giảm vàng nghiên cứu khoáng sản và công thức sơ chế',
    // 用途：矿业加工｜上限：全角 18／半角 32
    miningProcessing: 'Tăng tốc độ sơ chế bán thành phẩm khai khoáng',
    // 用途：矿业周期｜上限：全角 18／半角 32
    miningCycle: 'Tăng tốc độ khai thác ở mỏ',
    // 用途：矿业精制｜上限：全角 18／半角 32
    miningRefining: 'Tăng tốc độ chế tạo hàng có nguồn khai khoáng',
    // 用途：市场预测｜上限：全角 18／半角 32
    marketForecast: 'Mức giá đầu ngày mai',
    // 用途：市场操纵｜上限：全角 18／半角 32
    marketManipulation: 'Lượt đặt lại giá mỗi ngày',
    // 用途：市场推广｜上限：全角 18／半角 32
    marketPromotion: 'Xác suất giá tăng khi biến động',
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Hệ số giá bán tối đa của giá mới',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Lượt đổi hàng thủ công mỗi ngày',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Giá bán của thương nhân so với giá kho',
    // 用途：商路拓展｜上限：全角 18／半角 32
    orderExpansion: 'Giới hạn đơn mới mỗi ngày và đơn giá trị cao cùng lúc',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Lượt đổi đơn mỗi ngày',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Hệ số thưởng đơn giá trị cao và thử thách',
  },
  finder: {
    // 用途：查找节点弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Tìm mục',
    // 用途：查找结果为空（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Không có mục khớp bộ lọc',
  },
  tree: {
    // 用途：研发树工具条查找按钮（15px，按钮宽约 100px）｜上限：全角 6／半角 12
    find: 'Tìm mục',
    // 用途：研发树工具条「只看可研发」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggle: 'Có thể nghiên cứu',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Chỉ hiện mục có thể nâng cấp',
    // 用途：研发树图例，仅显示可研发｜上限：全角 22／半角 41
    readyOnlyRecipe: 'Chỉ hiện mục có thể nghiên cứu',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Xanh đã xong · Vàng nâng cấp được · Tổng {count} mục',
    // 用途：研发树缩到色块时的图例（品种配方）｜上限：全角 22／半角 41
    markerRecipe: 'Xanh đã xong · Vàng nghiên cứu được · Tổng {count} mục',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Nét nâu: Tiên quyết · Nét xanh: Kế tiếp',
    // 用途：品种配方树图例｜上限：全角 22／半角 41
    legend: 'Tiên quyết ở trên · Nét nâu: Tiên quyết · Nét xanh: Kế tiếp',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'Chưa có mục để nâng cấp',
    // 用途：研发树空状态，只看可研发｜上限：全角 17／半角 31
    emptyReadyRecipe: 'Chưa có mục để nghiên cứu',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'Chưa có mục nghiên cứu',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Hiện chưa thể nâng cấp mục nào',
    // 用途：缩放按钮禁用原因，只看可研发且为空｜上限：全角 15／半角 27
    noneReadyRecipe: 'Hiện chưa thể nghiên cứu mục nào',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Ở đây còn trống',
  },
};

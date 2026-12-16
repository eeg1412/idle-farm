// Tiếng Việt (vi-VN), áp dụng cho các trình duyệt chọn tiếng Việt (vi).
// 管理员帮助正文：新手任务引导、排产／购置／升级提示、研发引导、页面介绍与各角色页面情境提示，以及其中引用的设施、按钮名称与强调词。
// 「」内为按钮或页面名称，界面按「」自动标红；译文中按钮名称须与对应按钮文字一致，并保留可识别的引号。
// 「管理员气泡」：320 逻辑像素竖屏下管理员横幅气泡，文字宽约 165px，基准 14px 字，3 行内放下，超出整体缩小字号；
// 单行约全角 11／半角 21，故正文上限写作「多行，单段建议全角 33 以内（管理员气泡）」。
// 参数：{slot} 为「第 N 个 设施」短语（见 format.slot）；{name}、{item} 为物品名；{purchase}、{button} 为按钮名；
// {place} 为设施名或页面名；{target} 为目标等级；{what} 为扩建对象（addMore）或研究可解锁的对象类别（见 research.targets）；{minutes}、{left} 为已格式化数字；{branch} 为来源分类名；
// {next} 为下一项任务的完整引导句；{text} 为引导正文。
export default {
  format: {
    // 用途：引导句中的工位序号短语，{index} 为序号，{place} 为设施名，如「第2个料坊位」｜上限：全角 8／半角 14
    slot: '{place} số {index}',
  },
  // 用途：引导句中的设施名称，按设施种类 C 田地／L 畜牧／F 鱼塘／M 矿洞／I 料坊／P 工房｜上限：全角 4／半角 8
  places: { C: 'ruộng', L: 'trại chăn nuôi', F: 'ao cá', M: 'mỏ', I: 'ô sơ chế', P: 'ô chế tạo' },
  // 用途：引导句中引用的购置按钮名称，须与各生产页购置按钮文字一致｜上限：全角 6／半角 12
  purchases: { C: 'Mua đất', L: 'Mua trại chăn nuôi', F: 'Mua ao cá', M: 'Mua mỏ', I: 'Thêm ô sơ chế', P: 'Thêm ô chế tạo' },
  // 用途：扩建引导中的扩建对象（田地、料坊、工房）｜上限：全角 6／半角 12
  additions: { C: 'một thửa ruộng', I: 'một ô sơ chế', P: 'một ô chế tạo' },
  // 用途：引导句中引用的空位排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  assignments: { C: 'Gieo hạt', L: 'Bắt đầu nuôi', F: 'Bắt đầu nuôi', M: 'Khai thác', I: 'Chọn công thức', P: 'Chọn công thức' },
  // 用途：引导句中引用的更换排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  replacements: { C: 'Đổi cây', L: 'Đổi giống', F: 'Đổi giống', M: 'Đổi loại khoáng sản', I: 'Đổi công thức', P: 'Đổi công thức' },
  buttons: {
    // 用途：引导句中引用的「批量管理」按钮名称，须与生产页按钮文字一致｜上限：全角 5／半角 10
    batchManage: 'Quản lý hàng loạt',
    // 用途：工位缺料提示中引用的「查看来源」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    viewSource: 'Xem nguồn',
    // 用途：工位闲置提示中引用的「选择配方」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    chooseRecipe: 'Chọn công thức',
  },
  emphasis: {
    // 用途：买卖未开放提示中额外标红的词，须与行脚商页买入／卖出条件卡标题（merchant.gate.title）一致｜上限：全角 6／半角 12
    merchantConditions: "Điều kiện mua bán",
  },
  // 用途：田地／畜牧／鱼塘／矿洞页尚无设施时提示中额外标红的词（未出现在正文中的词不显示）｜上限：每项全角 6／半角 12
  facilityEmphasis: {
    field: ['Mua đất', 'gieo hạt', 'xuống giống', 'thêm ruộng'],
    livestock: ['Mua trại chăn nuôi', 'chọn con giống', 'vật nuôi phù hợp', 'xây trại chăn nuôi', 'thêm trại chăn nuôi'],
    fish: ['Mua ao cá', 'chọn cá', 'giống cá', 'đào ao', 'thêm ao'],
    mine: ['Mua mỏ', 'chọn quặng', 'loại quặng', 'mua mỏ', 'chuẩn bị mỏ'],
  },
  // 排产、购置、升级引导。robot 为夜班代工机器人（男女共用）；其余按角色与性别。
  // 缺少的条目由代码按固定规则回退（addMore 用本角色 buy，其他用 tasks 同性别），各语言保持与简体中文相同的键集合。
  production: {
    robot: {
      // 用途：机器人·尚无生产位置时的购置引导（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buy: 'Chưa có chỗ sản xuất. Chọn 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Cần thêm chỗ sản xuất. Chọn 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Cần thêm {what}. Chọn 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Thiếu tiền. Vào Kho 「Bán」 hàng rồi quay lại 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Thiếu tiền nâng cấp. Vào Kho 「Bán」 hàng rồi mở 「Quản lý hàng loạt」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: '{slot} đang trống. Bấm 「{button}」, chọn 「{name}」.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} đang trống. Bấm 「{button}」 để chọn giống.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 còn khóa. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, rút trúng rồi quay lại.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Đang làm 「{name}」. Hết giờ tự nhập kho và tính vào nhiệm vụ.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Đã xếp 「{name}」. Đủ liệu tự làm, xong tự nhập kho.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 lấy đủ liệu để làm 「{name}」.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 lấy đủ liệu để chạy mẻ.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} đang chờ. Bấm 「Chọn công thức」 để sản xuất.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Cần {place} cấp {target}. Vào 「Quản lý hàng loạt」, chọn ô, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: '{place} có thể nâng. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Cần chỗ sản xuất trước. Bấm 「{purchase}」, thấy vừa giá thì 「Xác nhận mua」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Xây thêm nhé. Bấm 「{purchase}」, thấy vừa giá thì 「Xác nhận mua」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Thêm {what} nhé. Bấm 「{purchase}」, thấy vừa giá thì 「Xác nhận mua」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Còn thiếu ít tiền. Vào Kho 「Bán」 vài món, đủ thì bấm 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu ít tiền nâng cấp. Vào Kho 「Bán」 vài món, đủ thì mở 「Quản lý hàng loạt」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Dùng {slot} nhé. Bấm 「{button}」, chọn 「{name}」.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi quay lại xếp nhé.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Đang làm 「{name}」. Chờ hết giờ, nhập kho là được tính.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」 rồi. Đủ liệu tự làm, xong tự vào kho.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 tìm liệu để làm 「{name}」.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 tìm đủ liệu là mẻ chạy.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần {place} cấp {target}. Vào 「Quản lý hàng loạt」, chọn ô, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng {place} để có thêm sản lượng. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Chưa có chỗ sản xuất. Bấm 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm một chỗ. Bấm 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Thêm {what}. Bấm 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền mua. Vào Kho 「Bán」 hàng, đủ thì bấm 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu tiền nâng cấp. Vào Kho 「Bán」 hàng, đủ thì mở 「Quản lý hàng loạt」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Xếp 「{name}」 vào {slot}. Bấm 「{button}」 để chọn.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Mở 「{name}」 trước. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi quay lại.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Đang làm 「{name}」. Chờ hết mẻ. Nhiệm vụ tính lúc nhập kho.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」. Đủ liệu tự làm, xong tự vào kho.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Dùng 「Xem nguồn」 tìm đủ liệu để làm 「{name}」.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」. Dùng 「Xem nguồn」 lấy đủ liệu cho mẻ.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần {place} cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Có thể nâng {place}. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ruộng để trồng nhiều hơn. Bấm 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu ít tiền mua ruộng. Vào Kho 「Bán」 vài món, đủ thì bấm 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu ít tiền nâng cấp. Vào Kho 「Bán」 vài món, đủ thì mở 「Quản lý hàng loạt」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} còn trống. Bấm 「{button}」 để gieo 「{name}」 nhé.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có hạt 「{name}」. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, biết đâu trúng đấy.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn. Hết giờ, thu hoạch tự vào Kho.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã chọn 「{name}」. Đủ liệu thì gieo, chín tự vào Kho.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần ruộng cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng ruộng để thu nhiều hơn. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ruộng. Bấm 「{purchase}」, coi kỹ giá rồi 「Xác nhận mua」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền thì vào Kho 「Bán」 bớt hàng, đủ rồi bấm 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu tiền thì vào Kho 「Bán」 bớt hàng, đủ rồi mở 「Quản lý hàng loạt」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Uổng đất {slot}. Bấm 「{button}」, gieo 「{name}」.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có hạt 「{name}」. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi trồng.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Để 「{name}」 lớn. Hết giờ, tự vào Kho.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」. Đủ liệu tự gieo, chín tự nhập kho.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần ruộng cấp {target}. Vào 「Quản lý hàng loạt」 chọn ruộng, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng ruộng để thu nhiều hơn. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm trại chăn nuôi nhé! Bấm 「{purchase}」「Xác nhận mua」 rồi chọn con giống!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Xây thêm trại để nuôi nhiều con nhé! Bấm 「{purchase}」「Xác nhận mua」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ôi, thiếu ít tiền! Vào Kho 「Bán」 hàng, đủ rồi quay lại 「{purchase}」 nhé!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ôi, thiếu tiền nâng cấp! Vào Kho 「Bán」 hàng, đủ rồi mở 「Quản lý hàng loạt」 nhé!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} trống trơn! Bấm 「{button}」 đón 「{name}」 vào nào!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Muốn nuôi 「{name}」? Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, rút trúng nó nhé!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang ăn ngon lành! Hết giờ là có hàng trong Kho!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」! Đủ liệu tự nuôi, xong tự vào Kho!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần trại cấp {target}! Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」「Xác nhận nâng cấp」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng trại nào! Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Xây trại cho vật nuôi trước. Bấm 「{purchase}」, thấy vừa giá thì 「Xác nhận mua」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Xây thêm trại cho rộng. Bấm 「{purchase}」, thấy vừa giá thì 「Xác nhận mua」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu ít tiền. Cứ vào Kho 「Bán」 hàng, đủ rồi bấm 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu ít tiền nâng cấp. Cứ vào Kho 「Bán」 hàng, đủ rồi mở 「Quản lý hàng loạt」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} còn trống. Nuôi 「{name}」 nhé? Bấm 「{button}」 để chọn.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi nuôi.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Đang nuôi 「{name}」. Cứ chờ hết giờ, hàng tự vào Kho.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」. Đủ liệu tự nuôi, xong tự vào Kho.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần trại cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng trại để có thêm hàng. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Mua ao, nuôi cá để tôi! Bấm 「{purchase}」 rồi 「Xác nhận mua」!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm ao nữa tôi cũng lo được! Bấm 「{purchase}」 rồi 「Xác nhận mua」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền? Vào Kho 「Bán」 một mẻ, đủ rồi bấm 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu tiền nâng? Vào Kho 「Bán」 một mẻ, đủ rồi mở 「Quản lý hàng loạt」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Nuôi 「{name}」 ở {slot}! Bấm 「{button}」 rồi chọn!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng là tôi nuôi ngay!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn, tôi trông mẻ này! Hết giờ tự vào Kho.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」! Đủ liệu tự nuôi, xong tự vào Kho.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần ao cấp {target}! Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」「Xác nhận nâng cấp」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng ao nào! Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Cá cần ao chứ. Bấm 「{purchase}」, vừa giá thì 「Xác nhận mua」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Một ao chật quá. Bấm 「{purchase}」, vừa giá thì 「Xác nhận mua」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ví còn nông hơn ao. Vào Kho 「Bán」 ít hàng rồi quay lại 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ví chưa đủ sức nâng ao. Vào Kho 「Bán」 ít hàng rồi mở 「Quản lý hàng loạt」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} vắng quá. Bấm 「{button}」 thả 「{name}」 vào nhé.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa thì có câu cũng chẳng được. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 thử vận may.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn. Giục thì cá cũng chẳng bơi nhanh hơn. Hết giờ tự vào Kho.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」. Đủ liệu tự nuôi, khỏi vớt cá khi nhập kho.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Lần này cần ao cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ao nâng được rồi. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Mua mỏ trước. Bấm 「{purchase}」「Xác nhận mua」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Mở thêm mỏ. Bấm 「{purchase}」「Xác nhận mua」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền… Vào Kho 「Bán」 hàng rồi quay lại 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu tiền nâng… Vào Kho 「Bán」 hàng rồi mở 「Quản lý hàng loạt」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot}. Bấm 「{button}」, chọn 「{name}」.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」… còn khóa. Trang Nghiên cứu, 「Nghiên cứu 1 lần」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Đang đào 「{name}」. Chờ hết giờ, tự nhập kho.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 xếp rồi. Đủ liệu tự đào, tự vào Kho.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần mỏ cấp {target}. Mở 「Quản lý hàng loạt」, chọn mỏ, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Mỏ nâng được. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Có mỏ mới khai thác được. Bấm 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mở thêm mỏ. Bấm 「{purchase}」, xem giá rồi 「Xác nhận mua」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu vàng. Vào Kho 「Bán」 bớt hàng, đủ thì bấm 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng nâng cấp. Vào Kho 「Bán」 bớt hàng, đủ thì mở 「Quản lý hàng loạt」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Khai thác ở {slot}. Bấm 「{button}」, chọn 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa thể đào 「{name}」. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi quay lại.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Để 「{name}」 đào tiếp. Hết giờ tự vào Kho.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã chọn 「{name}」. Đủ liệu tự đào, xong tự vào Kho.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần mỏ cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng mỏ để đào nhiều hơn. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thiếu ô. Bấm 「{purchase}」「Xác nhận mua」 rồi làm.',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền. Vào Kho 「Bán」 hàng rồi bấm 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu tiền nâng. Vào Kho 「Bán」 hàng rồi mở 「Quản lý hàng loạt」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Đặt 「{name}」 ở {slot}. Bấm 「{button}」 để chọn.',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa. Trang Nghiên cứu, bấm 「Nghiên cứu 1 lần」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Đang làm 「{name}」. Hết giờ tự vào Kho.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」. Đủ liệu tự làm, xong tự vào Kho.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 tìm liệu để làm 「{name}」.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 tìm đủ liệu để chạy mẻ.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} trống. Bấm 「Chọn công thức」.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần {place} cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng được {place}. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Muốn thêm mẻ thì thêm ô. Bấm 「{purchase}」 xem giá rồi 「Xác nhận mua」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Còn thiếu tiền thêm ô. Vào Kho 「Bán」 hàng, đủ thì bấm 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Còn thiếu tiền nâng. Vào Kho 「Bán」 hàng, đủ thì mở 「Quản lý hàng loạt」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Làm 「{name}」 ở {slot} nhé. Bấm 「{button}」, chọn trong danh sách.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa biết cách làm 「{name}」. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi quay lại.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 cần thêm chút thời gian. Xong mẻ tự vào Kho.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã chọn 「{name}」. Đợi đủ liệu, mẻ tự chạy và nhập kho.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} cần 「{item}」. Bấm 「Xem nguồn」 để biết lấy ở đâu. Đủ liệu sẽ làm 「{name}」.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} cần 「{item}」. Bấm 「Xem nguồn」 để tìm đủ liệu cho mẻ.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Muốn làm gì ở {slot}? Bấm 「Chọn công thức」 rồi chuẩn bị liệu nhé.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Nhiệm vụ cần {place} cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng {place} để mỗi mẻ nhiều hơn. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô chế tạo. Bấm 「{purchase}」, xem kỹ giá rồi 「Xác nhận mua」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu vàng. Vào Kho 「Bán」 hàng, đủ thì bấm 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng nâng cấp. Vào Kho 「Bán」 hàng, đủ thì mở 「Quản lý hàng loạt」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} còn sạch, làm 「{name}」 nhé. Bấm 「{button}」 để chọn.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có công thức 「{name}」. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Để 「{name}」 làm tiếp. Hết giờ thành phẩm tự vào Kho.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã chọn 「{name}」. Đủ liệu tự làm, thành phẩm tự vào Kho.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」, đủ liệu sẽ chạy mẻ.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} còn trống. Bấm 「Chọn công thức」 để chọn món.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần {place} cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng {place} để làm nhiều hơn. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Muốn thêm mẻ thì thêm ô. Bấm 「{purchase}」, xem kỹ giá rồi 「Xác nhận mua」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền thì vào Kho 「Bán」 hàng, đủ rồi bấm 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu tiền nâng thì vào Kho 「Bán」 hàng, đủ rồi mở 「Quản lý hàng loạt」.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tôi chỉ bạn làm 「{name}」. Ở {slot}, bấm 「{button}」 rồi chọn từ danh sách.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có công thức 「{name}」. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi mới làm.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 chưa tới lửa, chờ nhé. Hết giờ, thành phẩm tự vào Kho.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã chọn 「{name}」 thì theo công thức ấy. Đủ liệu tự làm, thành phẩm tự vào Kho.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 tìm cho đủ, mẻ sẽ chạy.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Muốn học món nào? {slot} trống, bấm 「Chọn công thức」 để chọn.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Cần {place} cấp {target}. Chọn trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」, từng cấp một.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Nâng {place} để làm được nhiều hơn. Bấm 「Quản lý hàng loạt」「Chọn tất cả」「Nâng cấp」「Xác nhận nâng cấp」.',
      },
    },
  },
  // 研究引导分句：按顺序拼接 here／go／away（所在页面）、lack／points（普通研发点不足时），各为完整句。
  // {what} 为 targets 中的解锁对象类别；研究抽取有随机性，分句只说「有机会解锁」，不点名具体项目。
  research: {
    // 用途：研究引导分句与无品种购置提示中的解锁对象类别，按 L 牲畜／F 鱼／M 矿／IL 畜牧加工／IF 水产加工／IM 矿业加工／
    // mixed 多来源商品／product 商品｜上限：每项全角 8／半角 15
    targets: {
      L: 'giống vật nuôi', F: 'giống cá', M: 'loại khoáng sản', IL: 'công thức chế biến chăn nuôi',
      IF: 'công thức chế biến thủy sản', IM: 'công thức chế biến khoáng sản', mixed: 'công thức hàng đa nguồn',
      product: 'công thức hàng bán',
    },
    robot: {
      // 用途：机器人·在研究页时的研究操作分句｜上限：单句建议全角 30 以内（管理员气泡）
      here: 'Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 nhiều lần, có cơ hội mở {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 nhiều lần, có cơ hội mở {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Thiếu điểm NC thường. Hãy giao đơn trước.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Bấm 「Nghiên cứu 1 lần」 ở đây vài lần, có cơ hội mở {what}.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Bấm 「Nghiên cứu 1 lần」 vài lần, có cơ hội mở {what}.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Sang trang Nghiên cứu thử vài lần, có cơ hội mở {what}.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Chưa đủ điểm NC thường, đi giao đơn trước nhé.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Bấm 「Nghiên cứu 1 lần」 vài lần, có tỉ lệ mở {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Nghiên cứu 1 lần」 vài lần, có tỉ lệ mở {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Sang trang Nghiên cứu thử vài lần, có tỉ lệ mở {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Thiếu điểm NC thường. Giao đơn trước.',
    },
  },
  // 新手任务引导，按任务 ID。robot、female、male 为通用版本（female／male 由任务管理员等未专设台词的角色使用）；
  // roles.<角色> 为该角色专设台词，缺少的条目回退到同性别通用版本。
  // orderWaiting 三种形态：无后续任务、Next 接下一项引导、Go 先说前往的页面再接引导。
  // recipeNext、collectLocked、processingLocked、mixedLocked、purchaseLocked 之后接研究引导分句；breadLack 之后接普通研发点不足分句。
  // purchaseLocked：养殖场／鱼塘／矿洞所属类别尚无已解锁品种、不能购置时，{what} 为解锁对象类别（见 research.targets），{purchase} 为购置按钮名。
  tasks: {
    robot: {
      // 用途：机器人·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Trên thẻ đơn đã nhận, nhấn 「Lên lịch sản xuất」 rồi 「Xác nhận lên lịch」.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Nhận 「Đơn thử thách」. Đủ hàng thì nhấn 「Giao hàng」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Chưa mở viễn hành. Đã làm {count}/10 loại nguyên liệu và bán thành phẩm.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Nhấn 「Xếp tự động」, chọn tuyến rồi 「Khởi hành」. Sau khi về, nhấn 「Nhận thưởng」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa mở mua bán. Xem 「Điều kiện mua bán」 trong thẻ 「Mua」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Nhấn 「Xác nhận mua」 trong 「Mua」 hoặc 「Xác nhận bán」 trong 「Bán」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Chưa mở giá thị trường. Tổng giá trị sản xuất lượt này cần đạt {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Bán một mặt hàng trong thẻ 「Tăng giá」 của 「Giá thị trường」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Chọn người trong 「Nhân vật」. Nhấn 「Tặng quà」 rồi 「Xác nhận tặng」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Có quà đáp lễ. Mở hồ sơ tương ứng trong 「Nhân vật」 và nhấn 「Nhận quà」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Quà đáp lễ đến hôm sau. Hãy tặng quà trước.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Thiếu mốc 100 viên nang thời không. Nguồn: quà đáp lễ, hòm bóng bay, nhiệm vụ.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Khi sản xuất, nhấn 「Tăng tốc」 ở cuối trang, chọn số lượng rồi nhấn 「Tăng tốc」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Hòm bóng bay xuất hiện ngẫu nhiên trên Bản đồ. Chạm để nhận.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Mở công thức 「Bánh mì quê đóng túi」. Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 là mở.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Chọn một đơn rồi 「Nhận đơn」. Đủ hàng, bấm 「Giao hàng」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Chưa tính giờ ra đơn. Cho một mẻ thành phẩm nhập kho trước.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Dự kiến có đơn mới sau {minutes} phút.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Dự kiến có đơn mới sau {minutes} phút. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Dự kiến có đơn mới sau {minutes} phút. Đến 「{place}」. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Có đơn đủ hàng. Mở đơn rồi bấm 「Giao hàng」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Còn thiếu {left} 「{item}」. Đủ hàng thì bấm 「Giao hàng」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: 'Tạm chưa mở được 「{name}」.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Thiếu điểm NC thường, hãy giao đơn trước.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Vào Kho 「Bán」, chọn số lượng rồi 「Xác nhận bán」. Hoặc đủ hàng thì 「Giao hàng」 trong Đơn hàng.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Mở 「Mía」. Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 là mở.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Mới có lúa mì. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 mở 「Mía」, rồi về Ruộng bấm 「Đổi cây」 và chọn mía.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Mở chi tiết một món, chọn 「Lượng giữ lại」, nhập số lớn hơn 0 rồi 「Lưu」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Mở 3 công thức hàng bán. Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」, trúng công thức hàng mới là được tính.',
      // 用途：机器人·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Chưa đủ công thức hàng bán.',
      // 用途：机器人·图鉴20种任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Mở 20 loại cho Danh mục. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, món mới trúng được tự ghi vào.',
      // 用途：机器人·分支品种未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Chưa mở giống {branch}.',
      // 用途：机器人·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Chưa mở công thức chế biến {branch}.',
      // 用途：机器人·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Chưa mở công thức hàng đa nguồn.',
      // 用途：机器人·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Chưa mở {what} nào, chưa thể 「{purchase}」.',
      // 用途：机器人·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Chưa đủ giá trị sản xuất để bàn giao. Sản xuất tiếp. Khi đủ, xem tiền thu và mục đặt lại ở 「Bán trang trại」 rồi 「Xác nhận bán」.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Đủ giá trị sản xuất để bàn giao. Xem tiền thu và mục đặt lại ở 「Bán trang trại」 rồi 「Xác nhận bán」.',
      // 用途：机器人·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Chưa thể bàn giao. Hoàn tất chuỗi nhập môn trong 「Nhiệm vụ」.',
      // 用途：机器人·首次经营改良任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Chọn mục chưa tối đa trong 「Cải tiến」, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：机器人·升级代管时长任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Chọn 「Thời gian trông nom」 trong 「Cải tiến」, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：机器人·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Thiếu điểm NC cao cấp. 「Bán trang trại」 để lấy điểm rồi chọn mục trong 「Cải tiến」, bấm 「Xác nhận nâng cấp」.',
      // 用途：机器人·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Bán trang trại」 lấy điểm NC cao cấp. Vào 「Cải tiến」 chọn 「Thời gian trông nom」 rồi 「Xác nhận nâng cấp」.',
      // 用途：机器人·任务卡送到仓库赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earn: 'Thiếu vàng. 「Bán」 bớt hàng. Đủ vàng, về 「{place}」 bấm 「{button}」.',
      // 用途：机器人·仓库页金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earnDone: 'Đã đủ vàng. Về 「{place}」 bấm 「{button}」.',
      // 用途：机器人·研究页该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDone: 'Mục tiêu đã mở. Về 「{place}」 để xếp sản xuất.',
      // 用途：机器人·研究页该购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDonePurchase: 'Đã mở giống cần dùng. Về 「{place}」 bấm 「{purchase}」.',
    },
    female: {
      // 用途：女管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Nhấn 「Lên lịch sản xuất」 rồi 「Xác nhận lên lịch」 trên thẻ đơn đã nhận. Dây chuyền sẽ lo hàng.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Khi thấy 「Đơn thử thách」 ở Đơn hàng, nhận ngay. Đủ hàng thì nhấn 「Giao hàng」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Viễn hành cần sản xuất 10 loại nguyên liệu hoặc bán thành phẩm. Đã có {count} loại.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Trong 「Viễn hành」, nhấn 「Xếp tự động」, chọn đường rồi 「Khởi hành」. Về thì 「Nhận thưởng」.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa mở mua bán. Cần đạt cả hai 「Điều kiện mua bán」 trong 「Mua」 nhé.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Chọn món trong 「Mua」 rồi nhấn 「Xác nhận mua」, hoặc vào 「Bán」 nhấn 「Xác nhận bán」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Tổng giá trị sản xuất lượt này đạt {value} sẽ mở 「Giá thị trường」 ở Kho. Cứ sản xuất tiếp nhé.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Mở 「Giá thị trường」 trong Kho. Chọn món còn hàng ở 「Tăng giá」 để bán.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Trong 「Nhân vật」, chọn một người và nhấn 「Tặng quà」. Chọn quà rồi 「Xác nhận tặng」.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Có quà đáp lễ rồi! Mở hồ sơ người ấy ở 「Nhân vật」 và nhấn 「Nhận quà」.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Người nhận quà sẽ đáp lễ hôm sau. Hôm nay tặng một món nhé.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Chưa đủ 100 viên nang thời không. Nhận từ quà đáp lễ, hòm bóng bay và vài nhiệm vụ.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Khi đang sản xuất, nhấn 「Tăng tốc」 cuối trang cơ sở. Chọn số lượng rồi nhấn 「Tăng tốc」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Thỉnh thoảng có hòm bóng bay trên Bản đồ. Chạm để nhận nhé.",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Mở công thức trước, làm bánh sau. Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 là học được 「Bánh mì quê đóng túi」.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Chọn một đơn, bấm 「Nhận đơn」. Đủ hàng trong Kho thì 「Giao hàng」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Làm một mẻ hàng, nhập kho rồi hẵng xem đơn nhé.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Còn {minutes} phút mới có đơn. Làm việc khác trước nhé.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Còn {minutes} phút mới có đơn. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Còn {minutes} phút mới có đơn. Đến 「{place}」 trước nhé. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Đủ hàng rồi, mở đơn và bấm 「Giao hàng」 nhé.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Đã nhận đơn, còn thiếu {left} {item}. Đủ hàng thì 「Giao hàng」 nhé.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Còn thiếu chút nữa mới mở được 「{name}」.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Vào Kho bấm 「Bán」 rồi 「Xác nhận bán」, hoặc gom đủ hàng để giao đơn đã nhận.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Mở mía trước nhé. Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 là xong.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Giờ chỉ trồng được lúa mì. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 mở 「Mía」, rồi về Ruộng bấm 「Đổi cây」 chọn mía.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Chừa liệu cho mẻ sau nhé. Mở chi tiết món, bấm 「Lượng giữ lại」, nhập số lớn hơn 0 rồi 「Lưu」.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Cần mở tổng cộng 3 công thức hàng bán. Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 vài lần, trúng công thức hàng mới là tính.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Mở thêm một công thức hàng bán nhé.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Danh mục cần 20 loại đã mở. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, món mới trúng đều được ghi vào.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: '{branch} chưa có giống.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: '{branch} chưa có công thức chế biến.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Chưa có công thức hàng đa nguồn.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Chưa có {what}, tạm chưa thể 「{purchase}」 nhé.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Cứ sản xuất tiếp cho đủ giá trị bàn giao. Mở 「Bán trang trại」 xem tiền thu và mục đặt lại rồi 「Xác nhận bán」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Đủ giá trị để bàn giao rồi. Xem tiền dự thu và mục đặt lại, bấm 「Bán trang trại」 rồi 「Xác nhận bán」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Làm hết chuỗi nhập môn trong 「Nhiệm vụ」 rồi hẵng bàn giao nhé.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Cải tiến một mục nhé. Vào 「Cải tiến」, chọn mục chưa tối đa, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Nâng 「Thời gian trông nom」 nhé. Chọn trong 「Cải tiến」, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Bán trang trại」 mới có điểm NC cao cấp. Có điểm rồi chọn mục trong 「Cải tiến」 và 「Xác nhận nâng cấp」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Bán trang trại」 lấy điểm NC cao cấp nhé. Trong 「Cải tiến」 chọn 「Thời gian trông nom」, bấm 「Xác nhận nâng cấp」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Với đơn đã nhận, nhấn 「Lên lịch sản xuất」 rồi 「Xác nhận lên lịch」 để dành riêng dây chuyền.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Thấy 「Đơn thử thách」 thì nhận. Đủ hàng nhấn 「Giao hàng」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Phải làm 10 loại nguyên liệu hoặc bán thành phẩm. Mới có {count} loại.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Vào 「Viễn hành」 nhấn 「Xếp tự động」, chọn tuyến rồi 「Khởi hành」. Về nhớ 「Nhận thưởng」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa giao dịch được. Xem 「Điều kiện mua bán」 trong 「Mua」, phải đủ cả hai.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Giao dịch với thương nhân. 「Xác nhận mua」 hay 「Xác nhận bán」 đều được.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Lượt này cần sản xuất đủ giá trị {value} để mở 「Giá thị trường」 ở Kho. Tiếp tục đi.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Ở Kho, bấm 「Giá thị trường」, xem 「Tăng giá」 rồi bán món còn hàng.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Vào 「Nhân vật」, chọn người, 「Tặng quà」, chọn đồ rồi 「Xác nhận tặng」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Quà đáp lễ tới rồi. Mở hồ sơ ở 「Nhân vật」 rồi 「Nhận quà」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Hôm nay tặng, mai nhận quà đáp lễ.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Chưa đủ 100 viên nang. Gom từ quà đáp lễ và hòm bóng bay.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Dây chuyền đang chạy? Nhấn 「Tăng tốc」 dưới cùng, chọn số lượng rồi 「Tăng tốc」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Thấy hòm bóng bay trên Bản đồ thì chạm để lấy.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Chỉ mở công thức 「Bánh mì quê đóng túi」, sản xuất sau. Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Bấm 「Nhận đơn」, nhớ số lượng. Đủ hàng trong Kho thì 「Giao hàng」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Làm xong một mẻ cho vào Kho rồi xem đơn.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Còn {minutes} phút. Đợi đơn mới rồi nhận.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Còn {minutes} phút mới có đơn. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Còn {minutes} phút mới có đơn. Đến 「{place}」 trước. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Có đơn đủ hàng. Bấm 「Giao hàng」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Còn thiếu {left} {item}. Gom đủ rồi bấm 「Giao hàng」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Tạm thời chưa mở được 「{name}」.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Bán một món. Chọn 「Xác nhận bán」 trong Kho hoặc 「Giao hàng」 trong Đơn hàng.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Cần mở 「Mía」. Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Chỉ có lúa mì. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 mở 「Mía」, về Ruộng bấm 「Đổi cây」 chọn nó. Hai bước.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Cần lưu mức giữ lại lớn hơn 0. Mở chi tiết món, bấm 「Lượng giữ lại」, nhập số rồi 「Lưu」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Cần mở 3 công thức hàng bán, chỉ sản xuất thì không tính. Ở 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」, trúng công thức hàng mới mới tính.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Cần mở thêm công thức hàng bán.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Danh mục cần 20 loại đã mở. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, món mới trúng đều tính.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: '{branch} chưa có giống đã mở.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Thiếu công thức chế biến {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Chưa có công thức hàng đa nguồn.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Không có {what}, 「{purchase}」 chưa được.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Cần thêm giá trị sản xuất. Khi đủ, vào 「Bán trang trại」 xem tiền thu và mục đặt lại rồi 「Xác nhận bán」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Đủ giá trị. Xem tiền dự thu và mục đặt lại, bấm 「Bán trang trại」 rồi 「Xác nhận bán」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Chưa xong nhập môn. Hoàn thành chuỗi chính trong 「Nhiệm vụ」 trước khi bàn giao.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Cần tăng một cấp. Chọn mục chưa tối đa trong 「Cải tiến」, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Cần tăng 「Thời gian trông nom」. Chọn trong 「Cải tiến」, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'Chỉ 「Bán trang trại」 mới có điểm NC cao cấp. Có điểm thì chọn mục trong 「Cải tiến」 và 「Xác nhận nâng cấp」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'Chỉ 「Bán trang trại」 mới có điểm NC cao cấp. Vào 「Cải tiến」 chọn 「Thời gian trông nom」 rồi 「Xác nhận nâng cấp」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Công thức bánh mì trông thế nào nhỉ, tò mò không? Bấm 「Nghiên cứu 1 lần」 là học được 「Bánh mì quê đóng túi」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Tiếp theo là mía! Bấm 「Nghiên cứu 1 lần」, mở ngay.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Mở thêm công thức để làm thêm hàng! Bấm 「Nghiên cứu 1 lần」 vài lần, trúng công thức hàng mới là tính, đủ 3 món!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Cải tiến xong sẽ ra sao nhỉ? Chọn mục chưa tối đa trong 「Cải tiến」, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Thử kéo dài thời gian trông nom nhé! Vào 「Cải tiến」 chọn 「Thời gian trông nom」, đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Chưa mở được 「{name}」. Còn thiếu gì nhỉ?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Mở thêm một công thức hàng bán nhé!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Giống {branch} đang giấu trong nghiên cứu đó!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Có tò mò về công thức chế biến {branch} không?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Phối các nguồn lại sẽ ra món gì nhỉ?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Không có {what} thì 「{purchase}」 sao được!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Điểm NC cao cấp từ đâu? 「Bán trang trại」! Có điểm rồi vào 「Cải tiến」, bấm 「Xác nhận nâng cấp」.',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Muốn trông nom lâu hơn? 「Bán trang trại」 lấy điểm NC cao cấp rồi chọn 「Thời gian trông nom」「Xác nhận nâng cấp」.',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Mục này mở rồi! Về 「{place}」 xếp sản xuất, xem ra sao nhé!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Mở giống rồi! Về 「{place}」 bấm 「{purchase}」, bắt tay làm ngay thôi!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Chỉ cần mở công thức, chưa cần làm bánh. Bấm 「Nghiên cứu 1 lần」 là 「Bánh mì quê đóng túi」 được mở.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Mục tiêu là 「Mía」. Bấm 「Nghiên cứu 1 lần」 là mở.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Tính đến 3 công thức hàng bán đã mở. Bấm 「Nghiên cứu 1 lần」, trúng công thức hàng mới mới tính.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Dùng điểm NC cao cấp. Chọn mục chưa tối đa trong 「Cải tiến」, đủ điểm thì 「Xác nhận nâng cấp」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Chọn 「Thời gian trông nom」 trong 「Cải tiến」. Ừm… đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Hiện chưa mở được 「{name}」.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Chưa có 3 công thức hàng bán.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Giống {branch} phải mở bằng nghiên cứu.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Chế biến {branch} còn thiếu công thức.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Hàng đa nguồn chưa có công thức.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Không có {what}, tạm chưa thể 「{purchase}」.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'Chỉ 「Bán trang trại」 mới có điểm NC cao cấp. Có điểm thì vào 「Cải tiến」, bấm 「Xác nhận nâng cấp」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Chỉ 「Bán trang trại」 mới có điểm NC cao cấp. Vào 「Cải tiến」 chọn 「Thời gian trông nom」 rồi 「Xác nhận nâng cấp」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Mục này đã mở. Về 「{place}」 xếp sản xuất.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Giống đã mở. Về 「{place}」 bấm 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Bán ở đây, chọn số lượng rồi 「Xác nhận bán」. Đủ hàng thì 「Giao hàng」 đơn đã nhận cũng tính.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Mở chi tiết món, bấm 「Lượng giữ lại」, nhập số lớn hơn 0 rồi 「Lưu」. Giữ bao nhiêu tùy bạn.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Thiếu tiền thì chọn vài món 「Bán」. Đủ rồi về 「{place}」 bấm 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Tôi so sổ rồi, đủ vàng. Về 「{place}」 bấm 「{button}」 nhé.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Ừm… ở Kho bấm 「Bán」, chọn lượng rồi 「Xác nhận bán」. Đủ hàng để 「Giao hàng」 cũng được.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Tôi muốn chừa liệu… Mở chi tiết món, bấm 「Lượng giữ lại」, nhập số lớn hơn 0 rồi 「Lưu」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Ừm… còn thiếu vàng. Chọn vài món 「Bán」. Đủ rồi về 「{place}」 bấm 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Vàng… đủ rồi. Về 「{place}」 bấm 「{button}」 là được.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Danh mục cần 20 loại đã mở. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, món mới trúng đều được ghi vào.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Sản xuất thêm cho đủ giá trị bàn giao. Đủ rồi, vào 「Bán trang trại」 xem tiền thu và mục đặt lại, bấm 「Xác nhận bán」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Có thể bàn giao rồi. Xem tiền dự thu và mục đặt lại, bấm 「Bán trang trại」 rồi 「Xác nhận bán」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Cần xong nhập môn trước khi bàn giao. Về 「Nhiệm vụ」 hoàn thành chuỗi chính nhé.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Còn thiếu mấy loại? Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, món mới trúng đều tính. Đủ 20 loại là xong.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Muốn bàn giao ngay à? Sản xuất thêm cho đủ giá trị, rồi 「Bán trang trại」 xem tiền thu và 「Xác nhận bán」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Vòng tới tính sao? Xem tiền dự thu và mục đặt lại. Quyết rồi thì 「Bán trang trại」「Xác nhận bán」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Muốn bàn giao rồi à? Quay lại 「Nhiệm vụ」 làm hết chuỗi nhập môn rồi bàn tiếp.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Nhìn tôi làm gì, xem đơn đi. Muốn nhận thì 「Nhận đơn」, đủ hàng thì 「Giao hàng」.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Đứng ở quầy cũng chẳng ra hàng. Làm một mẻ cho vào Kho rồi quay lại.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Còn {minutes} phút mới có đơn… Đứng lâu mỏi chân, ngồi đi.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Còn {minutes} phút mới có đơn. Đừng đứng chờ, {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Còn {minutes} phút mới có đơn. Đến 「{place}」 đi. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Tôi giữ đơn rồi. Thiếu {left} {item}, đừng đếm sai nữa nhé.',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Tôi đếm đủ rồi. Còn chờ gì? Bấm 「Giao hàng」 đi.',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Xem kỹ số lượng. Muốn nhận thì 「Nhận đơn」, đủ hàng thì 「Giao hàng」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Muốn đổi cây à? Chỉ có lúa mì. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 mở 「Mía」, về Ruộng bấm 「Đổi cây」 rồi chọn mía.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Chưa có giống khác. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 mở 「Mía」, về Ruộng bấm 「Đổi cây」 rồi chọn nó.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Mở một giống vật nuôi trước nhé!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có bé nào để nuôi, trại đợi chút nhé!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Chưa nghiên cứu con giống.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có giống để nuôi, trại chưa vội.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Mở giống cá trước, nuôi để tôi lo!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có giống cá, ao để sau nhé!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Chưa có giống, đứng chờ cũng chẳng có cá.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Không có giống cá, mua ao về cũng chỉ nuôi nước.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Mở loại khoáng sản trước.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Chưa có khoáng sản. Mỏ, chưa mua được.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Nghiên cứu loại khoáng sản rồi khai thác.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có loại khoáng sản, tạm chưa mua được mỏ.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Thiếu công thức chế biến {branch}.' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Học công thức chế biến {branch} trước nhé.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Muốn làm hàng đa nguồn, lấy công thức trước.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Hàng đa nguồn thì bắt đầu từ công thức.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Đến 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Đến 「{place}」 trước nhé. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Việc này làm ở 「{place}」. {text}',
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: 'Nhiệm vụ 「{task}」. {text}',
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: '「{name}」 chưa được xếp lịch sản xuất. Bấm 「{button}」 tại {slot}.',
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Loại ô này đủ cấp. Sang loại kia, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Loại ô này đủ cấp rồi. Sang loại kia, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Loại ô này đủ cấp. Sang loại kia, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ô sơ chế đủ cấp rồi. Sang loại kia, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ô sơ chế đủ cấp. Sang loại kia, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ô chế tạo đủ cấp. Sang loại kia, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ô chế tạo đủ cấp. Đến lượt loại kia. Bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
    },
  },
  // 研究页「研究」页签与经营改良提示；qualityAll 在可研究多次时追加在 quality 之后，{name} 为经营改良名称。
  researchHelp: {
    robot: {
      // 用途：机器人·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Đủ điểm NC thường. Bấm 「Nghiên cứu 1 lần」.',
      // 用途：机器人·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Bấm 「Nghiên cứu hết」 để làm hàng loạt.',
      // 用途：机器人·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Có thể nâng 「{name}」 trong 「Cải tiến」. Xem hiệu quả và giá rồi 「Xác nhận nâng cấp」.',
    },
    female: {
      // 用途：芙缇·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Đủ điểm NC thường để nghiên cứu! Ra gì nhỉ? Bấm 「Nghiên cứu 1 lần」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Nôn nóng thì bấm 「Nghiên cứu hết」.',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Có thể nâng 「{name}」 trong 「Cải tiến」! Xem hiệu quả rồi 「Xác nhận nâng cấp」 nhé!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Đủ điểm NC thường cho một lần. Bấm 「Nghiên cứu 1 lần」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Muốn dùng hết điểm thì 「Nghiên cứu hết」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Đủ điều kiện nâng 「{name}」 trong 「Cải tiến」. Xem hiệu quả và giá rồi 「Xác nhận nâng cấp」.',
    },
  },
  // 庄园管理员在角色管理、成就、统计、出售庄园历史、图鉴、出售庄园、设置页的页面介绍。
  introductions: {
    robot: {
      // 用途：机器人·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Đã tải hồ sơ. Xem thành tựu đã đạt và chưa đạt.",
      // 用途：机器人·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Đã tải danh sách. Xem Thiện cảm, Mong muốn hôm nay, Tặng quà hoặc Đổi nhân vật.',
      // 用途：机器人·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Đã tổng hợp dữ liệu. Xem tình trạng sản xuất, giá trị tồn kho và tổng thu nhập.',
      // 用途：机器人·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Đã tải lịch sử bàn giao. Xem ngày bán và giá trị sản xuất mỗi lần.',
      // 用途：机器人·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Đã tải danh mục. Tra nguyên liệu, nguồn, công dụng và điều kiện nghiên cứu.',
      // 用途：机器人·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Sẵn sàng bàn giao. Xem điểm NC cao cấp dự kiến và thiết lập vòng mới.',
      // 用途：机器人·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Đã tải Cài đặt. Chỉnh âm thanh hoặc quản lý bản lưu.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Mọi thành quả đều ở đây. Nhìn là biết mục tiêu tiếp theo!",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Ở đây có Thiện cảm và Mong muốn hôm nay. Bạn cũng có thể Tặng quà và Đổi nhân vật. Cứ từ từ làm quen nhé.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Xem tình trạng sản xuất, giá trị tồn kho và tổng thu nhập. Nhìn là biết cần chăm chỗ nào.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Ngày bán và giá trị sản xuất các lần bán Trang trại đều ở đây.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Tra nguyên liệu, nguồn và công dụng. Món chưa có vẫn xem được điều kiện nghiên cứu.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Trước khi bán, xem điểm NC cao cấp dự kiến và thiết lập vòng mới nhé.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Âm thanh và bản lưu ở đây. Chỉnh theo ý bạn nhé.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Đây là bảng thành tích của bạn. Còn thiếu gì? Chọn một mục rồi theo đuổi nhé.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Muốn gặp ai trước? Thiện cảm, Mong muốn hôm nay, Tặng quà và Đổi nhân vật đều ở đây.',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Tình trạng sản xuất, giá trị tồn kho, tổng thu nhập đây rồi. Chỗ nào cần làm thêm nào?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Xem sổ cũ à? Đây là ngày bán và giá trị sản xuất của từng vòng.',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Muốn làm gì thì tra nguyên liệu, nguồn và công dụng ở đây. Món chưa có thì xem điều kiện nghiên cứu.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Vòng tới tính sao? Xem điểm NC cao cấp dự kiến và thiết lập vòng mới rồi bàn nhé.',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Chỉnh âm thanh, nhập hay xuất bản lưu đều ở đây.',
    },
  },
  // 用途：页面介绍中额外标红的关键词，须与对应介绍正文中的写法一致（未出现的词不显示）｜上限：每项全角 6／半角 12
  introductionEmphasis: {
    // 用途：成就页介绍额外标红词（管理员气泡）｜上限：每项全角 6／半角 12
    achievements: [],
    managers: ['Thiện cảm', 'Mong muốn hôm nay', 'Tặng quà', 'Đổi nhân vật'],
    settings: ['âm thanh', 'bản lưu'],
    statistics: ['tình trạng sản xuất', 'giá trị tồn kho', 'tổng thu nhập'],
    saleHistory: ['ngày bán', 'giá trị sản xuất'],
    codex: ['nguyên liệu', 'nguồn', 'công dụng', 'điều kiện nghiên cứu'],
    farmSale: ['điểm NC cao cấp', 'thiết lập vòng mới'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} chưa trồng gì. Bấm 「{button}」 rồi chọn giống, xem cây lớn nhé.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} trống. Bấm 「{button}」 chọn hạt đem gieo đi.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} chưa có con nào! Bấm 「{button}」 đón một bé nhé!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} trống, còn nuôi thêm được. Bấm 「{button}」 chọn giống nhé.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} trống, ao này cũng để tôi lo! Bấm 「{button}」 chọn cá.',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} sẵn sàng, cá chưa đến điểm danh. Bấm 「{button}」 chọn giống.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot}… chưa xếp. Bấm 「{button}」 chọn loại khoáng sản.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} chưa khai thác. Bấm 「{button}」 chọn loại khoáng sản để đào.',
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: 'Chọn 「{purchase}」, xem giá rồi bấm 「Xác nhận mua」.',
    // 用途：机器人·尚无养殖场／鱼塘／矿洞且该类无已解锁品种时的提示，{what} 为解锁对象类别（见 research.targets）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchaseLocked: 'Không tìm thấy {what} khả dụng. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 nhiều lần, có cơ hội mở khóa.',
    // 用途：机器人·仓库页某物品今日售价下调，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseDown: 'Giá bán 「{name}」 tại Kho giảm hôm nay. Bấm 「Bán」 xem số lượng và giá.',
    // 用途：机器人·仓库页某物品今日售价上调｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseUp: 'Giá bán 「{name}」 tại Kho tăng hôm nay. Bấm 「Bán」 xem số lượng và giá.',
    // 用途：机器人·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
    research: 'Đủ điểm NC thường. Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」.',
    // 用途：机器人·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchant: "Mua bán chưa mở. Xem mục còn thiếu trong 「Điều kiện mua bán」.",
    // 用途：机器人·远征页签未开放（行脚商页「远征」页签，指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchantExpedition: "Viễn hành chưa mở. Xem mục còn thiếu trong 「Điều kiện viễn hành」.",
    orders: {
      // 用途：机器人·订单中心有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Có đơn đủ hàng. Mở đơn rồi bấm 「Giao hàng」.',
      // 用途：机器人·订单中心有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      pending: 'Có đơn mới. Xem số lượng và tiền công rồi bấm 「Nhận đơn」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Danh sách đang trống. Đơn mới sẽ hiện ở đây.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Tiếp theo là 「{name}」. Làm xong rồi nhận việc sau nhé.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Tiếp theo là 「{name}」. Xem kỹ yêu cầu rồi làm.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Muốn bàn giao thì vào 「Bán trang trại」 xem điểm NC cao cấp dự kiến, tính vòng sau rồi quyết nhé.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Muốn sang vòng mới à? Xem điểm NC cao cấp dự kiến ở 「Bán trang trại」 rồi gọi tôi bàn.' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Còn chuồng trống! Bấm 「Bắt đầu nuôi」 chọn một bé nhé!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Thêm trại chăn nuôi nhé! Bấm 「Mua trại chăn nuôi」「Xác nhận mua」 rồi nuôi nào!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có bé nào để nuôi! Sang trang Nghiên cứu thử vài lần, có cơ hội mở giống vật nuôi đó!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Chuồng này còn trống. Bấm 「Bắt đầu nuôi」 rồi chọn vật nuôi phù hợp.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Cần chỗ cho vật nuôi. Bấm 「Mua trại chăn nuôi」, vừa giá thì 「Xác nhận mua」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có giống để nuôi. Sang trang Nghiên cứu thử vài lần, có cơ hội mở giống vật nuôi.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ruộng còn trống. Bấm 「Gieo hạt」 chọn giống rồi xem cây lớn nhé.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Mua ruộng trước nhé. Bấm 「Mua đất」, xem giá rồi 「Xác nhận mua」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Có ruộng thì gieo. Bấm 「Gieo hạt」 chọn giống. Có gieo mới có thu.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Chưa có ruộng. Bấm 「Mua đất」, xem kỹ giá rồi 「Xác nhận mua」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Mỏ trống. Bấm 「Khai thác」, chọn loại khoáng sản.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Mua mỏ trước. Bấm 「Mua mỏ」「Xác nhận mua」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Chưa có khoáng sản. Trang Nghiên cứu, thử vài lần. Có cơ hội mở.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Có mỏ rồi, còn thiếu loại khoáng sản. Bấm 「Khai thác」 để chọn.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Cần mỏ để đào. Bấm 「Mua mỏ」, xem giá rồi 「Xác nhận mua」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có loại khoáng sản, chưa mua được mỏ. Sang trang Nghiên cứu thử vài lần, có cơ hội mở loại khoáng sản.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ao này để tôi lo! Bấm 「Bắt đầu nuôi」 chọn giống cá!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Mua ao trước! Bấm 「Mua ao cá」 rồi 「Xác nhận mua」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có giống cá để nuôi! Sang trang Nghiên cứu thử vài lần, có cơ hội mở giống cá, lúc đó để tôi lo!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Có ao rồi, cá chưa đến điểm danh. Bấm 「Bắt đầu nuôi」 chọn giống.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Cá cần ao. Bấm 「Mua ao cá」, vừa giá thì 「Xác nhận mua」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Không có giống cá, mua ao về cũng chỉ nuôi nước. Sang trang Nghiên cứu thử vài lần, có cơ hội mở giống cá.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Thiếu 「{name}」. Bấm 「Xem nguồn」 lấy cho đủ, mẻ sẽ chạy.',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô còn trống. Bấm 「Chọn công thức」 để làm.',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Mẻ này thiếu 「{name}」. Bấm 「Xem nguồn」 tìm liệu, đủ thì mẻ tự chạy.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Chọn công thức trước nhé. Bấm 「Chọn công thức」 rồi cứ theo đó mà làm.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Thiếu 「{name}」. Bấm 「Xem nguồn」 lấy cho đủ, mẻ sẽ chạy.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô chế tạo còn trống. Bấm 「Chọn công thức」 để chọn món rồi chuẩn bị liệu.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Công thức thiếu 「{name}」. Bấm 「Xem nguồn」 tìm cho đủ, mẻ sẽ chạy.',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Muốn học làm gì? Bấm 「Chọn công thức」, tôi chỉ từ đó.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 giảm giá hôm nay. Muốn bán thì bấm 「Bán」 xem số lượng và giá.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 tăng giá hôm nay. Bấm 「Bán」, số lượng tùy bạn.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Ừm… 「{name}」 hôm nay rẻ hơn. Muốn bán thì bấm 「Bán」 xem số lượng và giá.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 tăng giá rồi… Tôi vừa xem sổ. Muốn bán thì bấm 「Bán」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Đủ điểm NC thường rồi! Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」, biết đâu ra công thức mới!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Đủ điểm NC thường. Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Chưa mua bán được đâu. Xem 「Điều kiện mua bán」 còn thiếu gì, đủ rồi quay lại buôn bán nhé!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Đoàn buôn chưa sẵn sàng đâu. Xem 「Điều kiện viễn hành」 còn thiếu gì, đủ rồi mình lên đường nhé!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Chưa mua bán được, khoan chọn hàng. Xem 「Điều kiện mua bán」, đủ rồi quay lại nhé.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Đoàn buôn chưa sẵn sàng, khoan đã. Xem 「Điều kiện viễn hành」, đủ rồi hãy lên đường.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Tôi đếm đủ rồi. Còn đứng đó? Bấm 「Giao hàng」 đi.',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Đơn mới đây. Xem kỹ số lượng, muốn nhận thì 「Nhận đơn」. Đừng nhìn tôi mãi.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Chưa có đơn. Đừng đứng chờ ở quầy, có đơn sẽ bày ra.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đủ hàng cho đơn này. Bấm 「Giao hàng」 để xong việc đã nhận.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Có người gửi đơn mới. Xem số lượng và tiền công, muốn làm thì 「Nhận đơn」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Chưa ai gửi đơn. Có đơn mới sẽ hiện ở đây, lúc đó quay lại nhé.',
      },
    },
  },
};

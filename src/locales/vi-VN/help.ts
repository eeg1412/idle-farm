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
      buy: 'Bấm 「{purchase}」, 「Chọn chỗ」. Chọn xong bấm 「Đặt」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Thêm cơ sở. Bấm 「{purchase}」, 「Chọn chỗ」, 「Đặt」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Thêm {what}. Bấm 「{purchase}」, 「Chọn chỗ」, 「Đặt」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Thiếu tiền. Vào Kho 「Bán」 hàng rồi quay lại 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Thiếu tiền nâng cấp. Vào Kho 「Bán」 hàng rồi mở 「Quản lý hàng loạt」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Ở {slot}, bấm 「{button}」, chọn 「{name}」.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} đang trống. Bấm 「{button}」 để chọn giống.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 còn khóa. Vào trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, rút trúng rồi quay lại.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Đang sản xuất 「{name}」. Hết giờ tự nhập Kho.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Đã xếp 「{name}」. Hoàn thành sẽ tự nhập Kho.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} thiếu 「{item}」 để làm 「{name}」. Bấm 「Xem nguồn」.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} không đủ 「{item}」. Bấm 「Xem nguồn」.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} đang chờ. Bấm 「Chọn công thức」 để sản xuất.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Cần {place} cấp {target}. Vào 「Quản lý hàng loạt」, chọn ô, bấm 「Nâng cấp」「Xác nhận nâng cấp」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: 'Chọn {place} trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」, ưng thì 「Đặt」 nha.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Xây thêm nhé! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Thêm {what} nhé! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu vàng rồi. Bạn qua Kho 「Bán」 hàng rồi bấm 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng. Bạn qua Kho 「Bán」 hàng rồi về 「Quản lý hàng loạt」.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bấm 「{button}」 rồi chọn 「{name}」 nha.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 chưa mở. Bạn thử 「Nghiên cứu 1 lần」, trúng rồi về xếp.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Mẻ 「{name}」 bắt đầu rồi. Hết giờ, hàng tự vào Kho.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta xếp 「{name}」 rồi, xong mẻ hàng sẽ tự vào Kho.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」 để làm 「{name}」. Bạn bấm 「Xem nguồn」.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」 đấy. Bấm 「Xem nguồn」 tìm nhé.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 {place} lên {target} rồi 「Xác nhận nâng cấp」 nhé!',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn {place} ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nha!',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」, xem kỹ trước khi 「Đặt」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm một chỗ nhé. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Thêm {what}. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn vào Kho 「Bán」 hàng, đủ vàng rồi bấm 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Bạn qua Kho 「Bán」 hàng cho đủ vàng rồi về 「Quản lý hàng loạt」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bạn bấm 「{button}」 và chọn 「{name}」 nhé.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa. Bạn bấm 「Nghiên cứu 1 lần」, mở rồi về xếp.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Mẻ 「{name}」 đã bắt đầu. Hết giờ, hàng tự vào Kho.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta đã xếp 「{name}」. Xong mẻ, hàng sẽ tự vào Kho.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」 để làm 「{name}」. Bấm 「Xem nguồn」 nhé.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 xem lấy ở đâu nhé.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Vào 「Quản lý hàng loạt」, 「Nâng cấp」 {place} lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn {place} ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ruộng nhé. Bấm 「{purchase}」 rồi 「Chọn chỗ」 và 「Đặt」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn qua Kho 「Bán」 vài món, đủ vàng rồi về bấm 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Bạn 「Bán」 ít hàng ở Kho, đủ vàng rồi về 「Quản lý hàng loạt」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bấm 「{button}」 trồng 「{name}」 nhé.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta chưa có hạt 「{name}」. Bạn thử 「Nghiên cứu 1 lần」 nhé.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn dần. Hết giờ, nông sản tự vào Kho.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta chọn 「{name}」 rồi. Cây chín, nông sản tự vào Kho.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 ruộng lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn ruộng ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ruộng đi. Bấm 「{purchase}」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn qua Kho 「Bán」 bớt hàng, đủ vàng hẵng bấm 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng, bạn 「Bán」 bớt hàng ở Kho rồi về 「Quản lý hàng loạt」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Vào {slot} bấm 「{button}」 trồng 「{name}」 đi.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta chưa có hạt 「{name}」. Bạn bấm 「Nghiên cứu 1 lần」 thử xem.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lên. Hết giờ, nông sản tự vào Kho, nhàn lắm.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta chọn 「{name}」 rồi, cây chín là nông sản tự vào Kho.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn ruộng ở 「Quản lý hàng loạt」, 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 ruộng, tính tiền rồi 「Xác nhận nâng cấp」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 nha! 「Chọn chỗ」 rồi 「Đặt」 luôn!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Xây thêm đi! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」 nha!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ôi, thiếu vàng! Qua Kho 「Bán」 ít hàng rồi bấm 「{purchase}」 nha!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng rồi! Qua Kho 「Bán」 hàng rồi về 「Quản lý hàng loạt」!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bấm 「{button}」 ở {slot} nha! Nuôi 「{name}」 nào!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Bạn muốn nuôi 「{name}」 à? Thử 「Nghiên cứu 1 lần」 xem!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ta nuôi 「{name}」 rồi! Hết giờ, sản phẩm tự vào Kho!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta chọn 「{name}」 rồi! Mình chăm cho, bạn cứ đợi thu thôi!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Vào 「Quản lý hàng loạt」, 「Nâng cấp」 trại lên {target} rồi 「Xác nhận nâng cấp」 nha!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn trại ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nha!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」, 「Chọn chỗ」 ưng ý rồi 「Đặt」 nhé.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm trại thôi. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn cứ qua Kho 「Bán」 ít hàng, đủ vàng rồi bấm 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Bạn 「Bán」 ít hàng ở Kho, đủ vàng hẵng về 「Quản lý hàng loạt」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Nuôi 「{name}」 ở {slot} hay đấy. Bấm 「{button}」 chọn nhé.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa. Bạn thử 「Nghiên cứu 1 lần」, mở rồi ta nuôi.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn đều. Hết giờ, sản phẩm tự vào Kho.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Lứa 「{name}」 này tôi chăm, bạn cứ yên tâm chờ thu.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 trại lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Vào 「Quản lý hàng loạt」 chọn trại, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 là xong.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」, còn lại để tôi!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm ao! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」 nào!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu vàng à? Bạn qua Kho 「Bán」 hàng rồi bấm 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng! Mau qua Kho 「Bán」 hàng rồi về 「Quản lý hàng loạt」!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bạn bấm 「{button}」 ở {slot}, chọn 「{name}」 nào!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa. Thử 「Nghiên cứu 1 lần」, mở rồi tôi nuôi!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Tôi trông lứa 「{name}」 này! Hết giờ cá tự vào Kho!',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chọn 「{name}」 rồi! Tôi nuôi, bạn cứ chờ kéo lưới thôi!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Vào 「Quản lý hàng loạt」, 「Nâng cấp」 ao lên {target} rồi 「Xác nhận nâng cấp」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn ao ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nào!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」, ưng đâu 「Đặt」 đấy.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Đào thêm ao đi! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ví cạn rồi! Bạn qua Kho 「Bán」 ít hàng rồi bấm 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ví cạn rồi! Ta 「Bán」 ít hàng ở Kho rồi về 「Quản lý hàng loạt」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} nuôi 「{name}」 nhé? Bấm 「{button}」 chọn đi nào.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 còn khóa, câu sao được! Thử 「Nghiên cứu 1 lần」 đi.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Giục 「{name}」 cũng vô ích! Hết giờ cá tự vào Kho.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Xếp 「{name}」 rồi. Đến lúc kéo lưới cứ để tôi!',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 ao lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn ao ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 là xong.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Bấm 「{purchase}」 rồi 「Chọn chỗ」 và 「Đặt」 nhé.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Thêm mỏ nhé. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn 「Bán」 ít hàng ở Kho. Đủ vàng rồi bấm 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng. Bạn 「Bán」 hàng ở Kho rồi về 「Quản lý hàng loạt」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bấm 「{button}」… rồi chọn 「{name}」 nhé.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 chưa mở… Bạn thử 「Nghiên cứu 1 lần」 nhé.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Tôi đang đào 「{name}」. Hết giờ quặng tự vào Kho.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '…Ta chọn 「{name}」 rồi. Đào xong quặng sẽ vào Kho.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Vào 「Quản lý hàng loạt」, 「Nâng cấp」 mỏ lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn mỏ ở 「Quản lý hàng loạt」… 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」. Xem kỹ rồi bấm 「Đặt」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mở thêm mỏ. Bấm 「{purchase}」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn vào Kho 「Bán」 hàng. Đủ vàng mới bấm 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Bạn 「Bán」 hàng ở Kho cho đủ vàng rồi về 「Quản lý hàng loạt」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bạn vào {slot} bấm 「{button}」 rồi chọn 「{name}」.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta chưa đào được 「{name}」. Bạn thử 「Nghiên cứu 1 lần」.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Ta đang khai thác 「{name}」. Hết giờ quặng tự vào Kho.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta sẽ khai thác 「{name}」. Đào xong quặng tự vào Kho.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 mỏ lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn mỏ ở 「Quản lý hàng loạt」, 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu vàng! Mau vào Kho 「Bán」 hàng, đủ rồi bấm 「{purchase}」!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ta 「Bán」 hàng ở Kho cho đủ vàng rồi về 「Quản lý hàng loạt」!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tại {slot}, bạn bấm 「{button}」 chọn 「{name}」 ngay!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 chưa mở! Mau thử 「Nghiên cứu 1 lần」!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Mẻ 「{name}」 đã chạy! Hết giờ hàng tự vào Kho.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」! Đủ nguyên liệu, ô tự chạy, hàng tự vào Kho.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} làm 「{name}」 thiếu 「{item}」! Bạn bấm 「Xem nguồn」!',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」! Mau bấm 「Xem nguồn」 tìm cho đủ!',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} còn rảnh! Bạn mau bấm 「Chọn công thức」 đi!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Vào 「Quản lý hàng loạt」, 「Nâng cấp」 {place} lên {target} rồi 「Xác nhận nâng cấp」!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Vào 「Quản lý hàng loạt」 chọn {place}, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô nhé. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn qua Kho 「Bán」 ít hàng, đủ vàng hẵng bấm 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Bạn 「Bán」 ít hàng ở Kho, đủ vàng rồi về 「Quản lý hàng loạt」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Làm 「{name}」 ở {slot} nhé. Bấm 「{button}」 chọn thôi.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta thiếu công thức 「{name}」. Bạn thử 「Nghiên cứu 1 lần」 nhé.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Mẻ 「{name}」 cần thêm chút thời gian. Xong hàng tự vào Kho.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta chọn 「{name}」 rồi. Đủ nguyên liệu, ô tự chạy, hàng vào Kho.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」 để làm 「{name}」. Bạn bấm 「Xem nguồn」.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} còn thiếu 「{item}」. Bấm 「Xem nguồn」 xem lấy ở đâu nhé.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bạn bấm 「Chọn công thức」 ở {slot} rồi ta lo nguyên liệu.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 {place} lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Vào 「Quản lý hàng loạt」 chọn {place}, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô nhé. Bấm 「{purchase}」 rồi 「Chọn chỗ」, ưng thì 「Đặt」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn qua Kho 「Bán」 hàng trước, đủ vàng rồi bấm 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Bạn vào Kho 「Bán」 hàng cho đủ vàng rồi về 「Quản lý hàng loạt」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Làm 「{name}」 ở {slot} nhé. Bấm 「{button}」 chọn công thức.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta thiếu công thức 「{name}」. Bạn bấm 「Nghiên cứu 1 lần」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Tôi đang làm 「{name}」. Đừng làm bẩn. Xong hàng tự vào Kho.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Ta chốt 「{name}」 rồi. Đủ nguyên liệu, ô tự chạy, hàng tự vào Kho.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bạn bấm 「Xem nguồn」 rồi chuẩn bị.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bàn ở {slot} còn trống. Bạn bấm 「Chọn công thức」 trước.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」, 「Nâng cấp」 {place} lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn {place} ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô đi! Bấm 「{purchase}」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Bạn 「Bán」 bớt hàng ở Kho, đủ vàng rồi về bấm 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Bạn 「Bán」 bớt hàng ở Kho, đủ vàng rồi về 「Quản lý hàng loạt」.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Muốn học làm 「{name}」? Tới {slot} bấm 「{button}」 chọn đi.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta thiếu công thức 「{name}」. Bạn thử 「Nghiên cứu 1 lần」 đi.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 chưa xong, cứ bình tĩnh. Hết giờ sẽ tự vào Kho.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chốt 「{name}」! Đủ nguyên liệu, ô tự chạy, hàng tự vào Kho.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bạn bấm 「Xem nguồn」 tìm cho đủ!',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bạn muốn học món nào? Bấm 「Chọn công thức」 ở {slot}.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Vào 「Quản lý hàng loạt」, 「Nâng cấp」 {place} lên {target} rồi 「Xác nhận nâng cấp」 đi.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn {place} ở 「Quản lý hàng loạt」, 「Nâng cấp」 rồi 「Xác nhận nâng cấp」!',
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
      here: 'Bấm 「Nghiên cứu 1 lần」 để có cơ hội mở {what}.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Vào Nghiên cứu, bấm 「Nghiên cứu 1 lần」 để có cơ hội mở {what}.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Thiếu điểm NC thường. Hoàn thành nhiệm vụ hoặc giao đơn.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Bạn thử 「Nghiên cứu 1 lần」 xem có mở được {what} không!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Bạn bấm 「Nghiên cứu 1 lần」, biết đâu mở được {what}.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Bạn qua 「Nghiên cứu」 thử xem có mở được {what} không.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Bạn thiếu điểm NC thường, làm nhiệm vụ hoặc giao đơn nhé.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Bạn bấm 「Nghiên cứu 1 lần」 để có cơ hội mở {what}.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Bạn thử 「Nghiên cứu 1 lần」, có thể mở được {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Bạn vào 「Nghiên cứu」 thử, có cơ hội mở {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Bạn thiếu điểm NC thường. Ta làm nhiệm vụ hoặc giao đơn.',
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
      orderPlan: "Trên thẻ đơn đã nhận, nhấn 「Lịch đơn」 rồi 「Xác nhận lên lịch」.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Đủ hàng cho 「Đơn thử thách」, bấm 「Giao hàng」. Chưa nhận đơn có thể 「Giao ngay」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Chưa mở viễn hành. Vòng này đã làm {count}/10 loại nguyên liệu và bán thành phẩm.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Chọn tuyến, bấm 「Xếp tự động」 rồi 「Khởi hành」. Khi về, bấm 「Nhận thưởng」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa mở mua bán. Xem 「Điều kiện mua bán」 trong thẻ 「Mua」.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Nhấn 「Xác nhận mua」 trong 「Mua」 hoặc 「Xác nhận bán」 trong 「Bán」.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Chưa mở giá thị trường. Tổng giá trị sản xuất lượt này cần đạt {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Bán một mặt hàng trong thẻ 「Tăng giá」 của 「Giá thị trường」.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Chọn nhân vật, bấm 「Tặng quà」. Chọn quà, bấm 「Xác nhận tặng」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Có quà đáp lễ. Mở hồ sơ nhân vật tương ứng, bấm 「Nhận quà」.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Chưa có quà đáp lễ. Kiểm tra vào ngày sau hôm tặng quà.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Thiếu mốc 100 viên nang thời không. Nguồn: quà đáp lễ, hòm bóng bay, nhiệm vụ.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Khi sản xuất, nhấn 「Tăng tốc」 ở cuối trang, chọn số lượng rồi nhấn 「Tăng tốc」.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Hòm bóng bay xuất hiện ngẫu nhiên trên Bản đồ. Chạm để nhận.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Bấm 「Nghiên cứu 1 lần」 mở công thức 「Bánh mì quê đóng túi」.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Đủ hàng bấm 「Giao ngay」. Nếu thiếu bấm 「Nhận đơn」, đủ rồi bấm 「Giao hàng」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Chưa tính giờ ra đơn. Cho một mẻ thành phẩm nhập kho trước.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Không có đơn. Kiểm tra sau {minutes} phút.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Kiểm tra đơn mới sau {minutes} phút. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Xem đơn sau {minutes} phút. Đến 「{place}」 trước. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Có đơn đủ hàng. Mở đơn rồi bấm 「Giao hàng」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Còn thiếu {left} 「{item}」. Đủ hàng thì bấm 「Giao hàng」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: 'Tạm chưa mở được 「{name}」.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Thiếu điểm NC thường. Hoàn thành nhiệm vụ hoặc giao đơn.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Bấm 「Bán」, chọn số lượng rồi bấm 「Xác nhận bán」.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Bấm 「Nghiên cứu 1 lần」. Sau 「Bánh mì quê đóng túi」 là 「Mía」.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Vào 「Nghiên cứu」 mở 「Mía」, về Ruộng bấm 「Gieo hạt」 hoặc 「Đổi cây」.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Mở chi tiết một món, chọn 「Lượng giữ lại」, nhập số lớn hơn 0 rồi 「Lưu」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Cần mở 3 công thức hàng bán. Bấm 「Nghiên cứu 1 lần」. Mở mới sẽ được tính.',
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
      newFarmGate: 'Tổng giá trị sản xuất chưa đạt yêu cầu. Tiếp tục sản xuất.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Kiểm tra lợi ích và mục đặt lại. Bàn giao bằng 「Bán trang trại」 rồi 「Xác nhận bán」.',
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
      orderPlan: "Nhận đơn, xem 「Lịch đơn」 rồi bấm 「Xác nhận lên lịch」 nha.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Đơn thử thách」 đủ hàng? Chưa nhận, bấm 「Giao ngay」. Nhận rồi, bấm 「Giao hàng」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Viễn hành cần 10 loại nguyên liệu hay bán thành phẩm. Vòng này ta làm được {count} loại.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Ở 「Viễn hành」, chọn tuyến, bấm 「Xếp tự động」 rồi 「Khởi hành」. Đoàn về, bấm 「Nhận thưởng」!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa mở quầy. Vào 「Mua」 xem thiếu 「Điều kiện mua bán」 nào nhé.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Vào 「Mua」 chọn hàng rồi 「Xác nhận mua」 hoặc vào 「Bán」 bấm 「Xác nhận bán」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Sản xuất đạt {value} vòng này, Kho sẽ có 「Giá thị trường」!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Ở Kho, mở 「Giá thị trường」 rồi bán món có sẵn ở 「Tăng giá」.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Chọn người, bấm 「Tặng quà」, chọn quà rồi 「Xác nhận tặng」 nhé.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Có quà đáp lễ rồi! Mở hồ sơ người tặng, bấm 「Nhận quà」 nhé.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Hôm sau ngày tặng quà, bạn ghé xem có quà đáp lễ không nhé.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Chưa đủ 100 viên nang thời không. Bạn tích từ quà đáp lễ, hòm bóng bay hay nhiệm vụ.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Khi sản xuất, bấm 「Tăng tốc」 cuối trang, chọn số lượng rồi bấm 「Tăng tốc」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Bạn thấy hòm bóng bay trên Bản đồ thì chạm để nhận quà!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Bấm 「Nghiên cứu 1 lần」 học làm 「Bánh mì quê đóng túi」 nào!',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Đủ hàng, bấm 「Giao ngay」. Thiếu, cứ 「Nhận đơn」, đủ rồi 「Giao hàng」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Qua Xưởng chế tạo làm một mẻ, hàng vào Kho rồi xem đơn nhé.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Bạn quay lại xem đơn mới sau {minutes} phút nhé.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Ta xem đơn sau {minutes} phút nhé. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Ta xem đơn sau {minutes} phút. Bạn qua 「{place}」 trước. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Đơn đủ hàng rồi! Bạn mở đơn, bấm 「Giao hàng」 nhé.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Thiếu {left} 「{item}」 nữa. Đủ thì bấm 「Giao hàng」 nhé.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Chưa mở được 「{name}」 đâu.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Bạn bấm 「Bán」, chọn số lượng rồi 「Xác nhận bán」.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Thử 「Nghiên cứu 1 lần」! Sau 「Bánh mì quê đóng túi」 là 「Mía」!',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Vào 「Nghiên cứu」 mở 「Mía」 rồi về Ruộng 「Đổi cây」 hoặc 「Gieo hạt」.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Mở chi tiết, điền 「Lượng giữ lại」 trên 0 rồi 「Lưu」 nha.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Cần 3 công thức hàng bán. Thử 「Nghiên cứu 1 lần」 nhé.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Chưa đủ 3 công thức hàng bán đâu.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」, mở đủ 20 loại nhé.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Chưa mở được giống nào cho {branch}.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Ta còn thiếu công thức sơ chế {branch}.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ta chưa mở công thức hàng đa nguồn.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ta thiếu {what}, chưa thể 「{purchase}」.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Nhiệm vụ còn thiếu giá trị sản xuất tích lũy. Ta làm tiếp!',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Xem lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」 nhé.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Ta về 「Nhiệm vụ」, xong tuyến chính nhập môn mới bàn giao.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Ở 「Cải tiến」, chọn mục chưa tối đa. Đủ điểm NC cao cấp, bạn bấm 「Xác nhận nâng cấp」.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Vào 「Cải tiến」 chọn 「Thời gian trông nom」. Đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Bán trang trại」 lấy điểm NC cao cấp, vào 「Cải tiến」 chọn mục nâng nhé.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Bán trang trại」 lấy điểm NC cao cấp, vào 「Cải tiến」 nâng 「Thời gian trông nom」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Trên đơn đã nhận, xem 「Lịch đơn」 rồi bấm 「Xác nhận lên lịch」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Đơn thử thách」 đủ hàng, đã nhận thì bấm 「Giao hàng」, chưa nhận thì 「Giao ngay」.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Viễn hành cần làm 10 loại nguyên liệu hay bán thành phẩm. Vòng này ta đã làm {count} loại.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Ở 「Viễn hành」, chọn tuyến, 「Xếp tự động」 rồi 「Khởi hành」. Đoàn về, bạn bấm 「Nhận thưởng」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa giao dịch được. Mời vào 「Mua」 xem 「Điều kiện mua bán」.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Bạn 「Xác nhận mua」 hay 「Xác nhận bán」 một lần đều tính.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Khi giá trị sản xuất vòng này đạt {value}, Kho mới hiện 「Giá thị trường」.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Bạn mở 「Giá thị trường」 ở Kho, bán món sẵn có ở 「Tăng giá」.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Chọn người, bấm 「Tặng quà」. Chọn quà rồi 「Xác nhận tặng」 nhé.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Có quà đáp lễ rồi. Mời mở hồ sơ người tặng, bấm 「Nhận quà」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Hôm sau ngày tặng quà, bạn có thể xem có quà đáp lễ chưa.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Chưa đủ 100 viên nang thời không. Bạn nhận quà đáp lễ, mở hòm bóng bay để tích thêm.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Khi sản xuất, bấm 「Tăng tốc」 cuối trang, chọn số lượng rồi bấm lại 「Tăng tốc」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Hòm bóng bay đôi lúc bay qua Bản đồ. Bạn chạm để nhận.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Bạn bấm 「Nghiên cứu 1 lần」 để mở 「Bánh mì quê đóng túi」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Đủ hàng bấm 「Giao ngay」. Chưa đủ thì 「Nhận đơn」, đủ rồi 「Giao hàng」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Làm một mẻ ở Xưởng chế tạo, nhập Kho rồi xem đơn nhé.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Đợi {minutes} phút, ta quay lại xem có đơn mới không nhé.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: '{minutes} phút nữa ta xem lại đơn. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Xem đơn sau {minutes} phút. Ta đến 「{place}」 trước nhé. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Đơn này đã đủ hàng. Bạn mở đơn rồi bấm 「Giao hàng」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Đơn còn thiếu {left} 「{item}」. Đủ rồi bấm 「Giao hàng」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Ta chưa thể mở 「{name}」.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Bấm 「Bán」, kiểm số lượng rồi 「Xác nhận bán」 nhé.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Bấm 「Nghiên cứu 1 lần」. Sau 「Bánh mì quê đóng túi」 là 「Mía」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Vào 「Nghiên cứu」 mở 「Mía」, về Ruộng 「Gieo hạt」 hoặc 「Đổi cây」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Mở chi tiết, nhập 「Lượng giữ lại」 lớn hơn 0 rồi bấm 「Lưu」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Ta cần 3 công thức hàng bán. Bạn thử 「Nghiên cứu 1 lần」.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Chưa đủ 3 công thức hàng bán.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Vào 「Nghiên cứu」 mở thêm cho đủ 20 loại trong Danh mục nhé.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Chưa có giống cho {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Ta thiếu công thức sơ chế {branch}.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Ta chưa mở công thức hàng đa nguồn.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Ta thiếu {what}, chưa thể 「{purchase}」.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Giá trị sản xuất tích lũy chưa đủ cho nhiệm vụ. Ta làm tiếp.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Kiểm tra lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Ta về 「Nhiệm vụ」 làm xong tuyến chính nhập môn để bàn giao.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Bạn chọn mục chưa tối đa ở 「Cải tiến」, xem điểm NC cao cấp rồi bấm 「Xác nhận nâng cấp」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Ở 「Cải tiến」 chọn 「Thời gian trông nom」. Đủ điểm NC cao cấp thì 「Xác nhận nâng cấp」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Bán trang trại」 có điểm NC cao cấp. Đủ rồi vào 「Cải tiến」 nâng nhé.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Bán trang trại」 lấy điểm NC cao cấp rồi nâng 「Thời gian trông nom」 ở 「Cải tiến」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Muốn học làm 「Bánh mì quê đóng túi」? Bấm 「Nghiên cứu 1 lần」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Thử 「Nghiên cứu 1 lần」 đi! Sau 「Bánh mì quê đóng túi」 là 「Mía」!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Còn thiếu công thức hàng bán cho đủ 3! Thử 「Nghiên cứu 1 lần」?',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Thử hiệu quả mới nhé? Vào 「Cải tiến」 chọn rồi 「Xác nhận nâng cấp」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Muốn trông lâu hơn? Vào 「Cải tiến」 chọn 「Thời gian trông nom」 rồi 「Xác nhận nâng cấp」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ủa, sao 「{name}」 vẫn chưa mở được thế nhỉ?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Chưa đủ 3 công thức hàng bán kìa!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ồ, ta chưa mở giống nào cho {branch} à?',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Ta còn thiếu công thức sơ chế {branch}!',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Ta chưa mở công thức hàng đa nguồn.',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ta thiếu {what}, chưa thể 「{purchase}」!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Bán trang trại」 có điểm NC cao cấp! Đủ là vào 「Cải tiến」 nâng được!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Bán trang trại」 có điểm NC cao cấp! Đủ là nâng được 「Thời gian trông nom」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Oa, mở rồi! Bạn về 「{place}」 xếp sản xuất xem sao!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Mở giống rồi! Về 「{place}」 bấm 「{purchase}」 chọn chỗ nào!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Bạn bấm 「Nghiên cứu 1 lần」 để học làm 「Bánh mì quê đóng túi」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Ừm, 「Mía」 sau 「Bánh mì quê đóng túi」. Thử 「Nghiên cứu 1 lần」 nhé.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Ta cần 3 công thức hàng bán. Bạn thử 「Nghiên cứu 1 lần」.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Ừm, ở 「Cải tiến」 xem hiệu quả và giá, chọn rồi 「Xác nhận nâng cấp」 nhé.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Vào 「Cải tiến」 chọn 「Thời gian trông nom」, xem giá rồi 「Xác nhận nâng cấp」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ừm, ta chưa mở được 「{name}」.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Ta chưa đủ 3 công thức hàng bán.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Giống cho {branch} vẫn chưa mở.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Ừm, ta thiếu công thức sơ chế {branch}.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Ta còn thiếu công thức hàng đa nguồn.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ta thiếu {what}, chưa thể 「{purchase}」.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Bán trang trại」 có điểm NC cao cấp. Đủ rồi vào 「Cải tiến」 chọn mục nâng nhé.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Bán trang trại」 có điểm NC cao cấp. Đủ thì vào 「Cải tiến」 nâng 「Thời gian trông nom」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Mục này đã mở. Bạn về 「{place}」 xếp sản xuất đi.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Giống đã mở. Bạn về 「{place}」 bấm 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Bấm 「Bán」, kiểm số rồi 「Xác nhận bán」. Giao đơn cũng tính nhé.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Mở chi tiết, điền 「Lượng giữ lại」 trên 0 rồi 「Lưu」 là xong!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Bấm 「Bán」 hàng nhé! Đủ vàng về 「{place}」 bấm 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Tách! Vàng đủ rồi! Bạn về 「{place}」 bấm 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Ừm, bấm 「Bán」 chọn số rồi 「Xác nhận bán」 nhé. Giao đơn cũng tính.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Mở chi tiết, nhập 「Lượng giữ lại」 lớn hơn 0 rồi 「Lưu」 nhé.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Ừm, 「Bán」 ít hàng đã nhé. Đủ vàng về 「{place}」 bấm 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Tôi đếm rồi, đủ vàng. Bạn về 「{place}」 bấm 「{button}」 nhé.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Chưa đủ 20 loại. Vào 「Nghiên cứu」 thử 「Nghiên cứu 1 lần」 nhé.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Ta sản xuất thêm cho đủ mốc nhiệm vụ rồi tính chuyện bàn giao.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Xem lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」 nhé.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Bạn về 「Nhiệm vụ」 làm xong tuyến chính nhập môn rồi hãy bàn giao.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Nào, cần 20 loại! Vào 「Nghiên cứu」 thử 「Nghiên cứu 1 lần」 đi!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Còn thiếu giá trị sản xuất cho nhiệm vụ! Ta làm tiếp nhé?',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Vòng sau tính sao? Xem lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Vội thế? Về 「Nhiệm vụ」 làm xong tuyến chính nhập môn đã!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Đủ thì 「Giao ngay」 chứ! Thiếu thì 「Nhận đơn」, đủ mới 「Giao hàng」!',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Chờ suông đâu có hàng! Bạn làm một mẻ nhập Kho rồi quay lại.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Đừng chờ suông, {minutes} phút nữa xem có đơn mới không!',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: '{minutes} phút nữa xem đơn, bạn lo việc khác đi. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: '{minutes} phút nữa xem đơn. Qua 「{place}」 trước đi! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Tôi đếm rồi, còn thiếu {left} 「{item}」. Nhớ chưa?',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Tôi đếm đủ cả rồi! Bạn chưa bấm 「Giao hàng」 đi à?',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Đủ hàng thì 「Giao ngay」 nhé. Thiếu thì 「Nhận đơn」, đủ rồi 「Giao hàng」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Chỉ có lúa mì. Vào 「Nghiên cứu」 mở 「Mía」 rồi 「Gieo hạt」 hoặc 「Đổi cây」 nhé.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Mở 「Mía」 ở 「Nghiên cứu」. Đất trống 「Gieo hạt」, có lúa mì thì 「Đổi cây」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Mình chưa mở được bé nào để nuôi!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Mình chưa mở giống vật nuôi, trại phải đợi thôi!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ta chưa mở giống nào để nuôi.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ta chưa có giống vật nuôi, trại cứ để sau.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ta chưa mở giống cá nào!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa mở giống cá, ta chưa mua ao được!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ta chưa có giống cá, ngóng suông chẳng được đâu.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có giống cá, ao đành chờ vậy.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Ta chưa mở loại quặng nào.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Ta chưa có loại quặng nên chưa mua được mỏ.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ta phải mở loại quặng trước khi khai thác.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Ta chưa mở loại quặng nên chưa mua được mỏ.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Ta thiếu công thức sơ chế {branch}!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Ta chưa học công thức sơ chế {branch}.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Ta chưa mở công thức hàng đa nguồn.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Ta chưa học làm hàng đa nguồn.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Đến 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Bạn qua 「{place}」 trước nhé. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Ta sang 「{place}」. {text}',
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
      female: 'Loại này đủ cấp! Qua loại kia bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Loại này đủ cấp. Ở loại kia, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ô sơ chế đủ cấp! Qua ô chế tạo bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」!',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ô sơ chế đủ cấp. Ở ô chế tạo, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ô chế tạo đủ cấp. Ở ô sơ chế, bấm 「Nâng cấp」, xem giá rồi 「Xác nhận nâng cấp」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Đến lượt ô sơ chế! Bạn bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」.',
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
      quality: 'Đủ điểm NC thường rồi! Bạn thử 「Nghiên cứu 1 lần」 xem!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Bạn cũng có thể bấm 「Nghiên cứu hết」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Nâng được 「{name}」 ở 「Cải tiến」 rồi! Xem hiệu quả rồi 「Xác nhận nâng cấp」.',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Điểm NC thường đã đủ. Bạn bấm 「Nghiên cứu 1 lần」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Muốn rút nhiều lượt, bạn bấm 「Nghiên cứu hết」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「{name}」 ở 「Cải tiến」 nâng được rồi. Xem giá rồi 「Xác nhận nâng cấp」 nhé.',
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
      // 用途：机器人·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Đã tải tổng quan thương mại. Dùng 「Nhập nhanh」, hoặc nâng cấp 「Tồn kho」 và 「Tiếp thị」.',
      // 用途：机器人·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Đã tải tổng quan giải trí. Xem thu nhập, hoặc bấm 「Vào trong」 đến công trình giải trí.',
      // 用途：机器人·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Đã tải tổng quan nhà ở. Xem giới hạn viên nang mỗi ngày, hoặc bấm 「Vào trong」 vào phòng.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Thành tựu của bạn ở đây. Bạn cứ từ từ chọn mục tiêu mới.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Xem Thiện cảm và Mong muốn hôm nay. Bạn chọn người để Tặng quà hay Đổi nhân vật.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Mời xem tình trạng sản xuất, giá trị tồn kho và tổng thu nhập.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Tôi ghi ngày bán và giá trị sản xuất từng lần ở đây.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Bạn tra nguyên liệu, nguồn và công dụng ở đây. Món chưa có cũng xem được điều kiện nghiên cứu.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Bạn xem điểm NC cao cấp dự kiến và thiết lập vòng mới rồi hãy quyết.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Bạn chỉnh âm thanh và quản lý bản lưu ở đây nhé.',
      // 用途：蜜可·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Bạn bấm 「Nhập nhanh」 là đầy kệ ngay, còn nâng được 「Tồn kho」 và 「Tiếp thị」 nữa!',
      // 用途：罗莎·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Mình ghi hết thu nhập các quán giải trí rồi. Bạn bấm 「Vào trong」 chơi với mình nhé.',
      // 用途：琪珂·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Nhà bạn và giới hạn viên nang mỗi ngày ở cả đây! Bấm 「Vào trong」, mình mở cửa cho.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Sổ công trạng của bạn đây! Ta nhắm thành tựu nào tiếp?",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Muốn gặp ai? Xem Thiện cảm và Mong muốn hôm nay, Tặng quà hay Đổi nhân vật ở đây!',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Xem tình trạng sản xuất, giá trị tồn kho và tổng thu nhập rồi bàn nhé!',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Muốn ôn chuyện cũ? Xem ngày bán và giá trị sản xuất từng lần ở đây!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Bạn muốn làm gì? Cứ tra nguyên liệu, nguồn, công dụng! Món chưa có cũng xem được điều kiện nghiên cứu.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Xem điểm NC cao cấp dự kiến và thiết lập vòng mới rồi bàn xem có bán không!',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Bạn muốn chỉnh âm thanh hay nhập, xuất bản lưu?',
      // 用途：克洛·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Tôi tính sổ xong rồi. Bạn bấm 「Nhập nhanh」 để bày hàng, hoặc nâng 「Tồn kho」 và 「Tiếp thị」.',
      // 用途：卢西·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Mọi khoản thu nhập đều kê rõ ở đây, không thiếu một xu. Muốn chơi ván nào, bấm 「Vào trong」.',
      // 用途：诺恩·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Nhà và giới hạn viên nang mỗi ngày đều kê ở đây. Muốn xem nội thất, bấm 「Vào trong」.',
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
    commerce: ['Nhập nhanh', 'Tồn kho', 'Tiếp thị'],
    entertainment: ['thu nhập'],
    house: ['giới hạn viên nang'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} còn trống. Bạn bấm 「{button}」 chọn hạt gieo nhé.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Đừng để phí {slot}! Bạn bấm 「{button}」 chọn hạt đi.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} còn trống! Bấm 「{button}」 chọn giống bạn thích nha!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} còn trống đấy. Bấm 「{button}」 chọn giống nuôi nhé.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} trống kìa! Bấm 「{button}」 chọn cá, tôi nuôi!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ồ, {slot} còn đợi cá tới đấy. Bấm 「{button}」 chọn giống nhé.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} còn trống… Bạn bấm 「{button}」 chọn quặng nhé.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} chưa chạy. Bạn bấm 「{button}」 chọn quặng trước.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Dây chuyền hiện tại đang trống. Bấm 「{button}」 để chọn giống.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'Dây chuyền không đủ 「{item}」. Bấm 「Xem nguồn」.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'Dây chuyền hiện tại đang chờ. Bấm 「Chọn công thức」 để sản xuất.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Ruộng còn trống. Bạn bấm 「{button}」 chọn hạt để gieo nhé.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Đất tốt đừng để phí! Bạn bấm 「{button}」 chọn hạt đi.',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Trại còn trống! Mau bấm 「{button}」 chọn giống bạn thích!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Trại này còn trống, bấm 「{button}」 chọn giống nuôi nhé.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Ao trống kìa! Bấm 「{button}」 chọn giống cá, còn lại để tôi!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Ồ, cá chưa đến trình diện! Bấm 「{button}」 chọn giống đi.',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Mỏ chưa chạy… Bạn bấm 「{button}」 chọn quặng nhé.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Mỏ chưa hoạt động. Bạn bấm 「{button}」 chọn quặng.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Mẻ này thiếu 「{item}」! Mau bấm 「Xem nguồn」 tìm cho đủ!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô sơ chế còn rảnh! Bạn mau bấm 「Chọn công thức」!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Còn thiếu 「{item}」. Bấm 「Xem nguồn」 xem lấy ở đâu nhé.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Muốn làm gì ở đây? Bấm 「Chọn công thức」 rồi ta lo từng thứ nhé.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Còn thiếu 「{item}」. Bấm 「Xem nguồn」 rồi chuẩn bị nguyên liệu.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bàn còn trống. Bạn bấm 「Chọn công thức」 để chọn món.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Mẻ này thiếu 「{item}」. Bạn bấm 「Xem nguồn」 tìm cho đủ!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô chế tạo còn trống. Bấm 「Chọn công thức」 xem muốn học gì.',
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」. Chọn xong bấm 「Đặt」.',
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
      pending: 'Có đơn chưa nhận. Đủ hàng bấm 「Giao ngay」, nếu thiếu bấm 「Nhận đơn」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Danh sách đang trống. Đơn mới sẽ hiện ở đây.',
    },
    commerce: {
      // 用途：机器人·商业页尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noShop: 'Không phát hiện cửa hàng đang mở. Bấm 「Đến xây dựng」 để xây trên bản đồ.',
      // 用途：机器人·商业页有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      restock: 'Có cửa hàng trống kệ và kho tổng còn hàng. Bấm 「Nhập nhanh mọi tiệm」.',
    },
    entertainment: {
      // 用途：机器人·娱乐页尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noBuilding: 'Không phát hiện công trình giải trí. Bấm 「Đến xây dựng」, chọn công trình rồi đặt.',
      // 用途：机器人·娱乐页娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Công trình giải trí đang mở, thu nhập tính mỗi giờ. Bấm 「Vào trong」 để chơi.',
    },
    house: {
      // 用途：机器人·房屋页尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noHouse: 'Không phát hiện nhà ở. Bấm 「Đến xây dựng」, chọn nhà rồi đặt.',
      // 用途：机器人·房屋页有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unqualified: 'Phát hiện nhà chưa đủ chuẩn. Bấm 「Vào trong」 để bổ sung điều kiện còn thiếu.',
      // 用途：机器人·房屋页房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unfurnished: 'Phát hiện phòng chưa bày trí. Đặt 2 nội thất khác nhau mỗi phòng, không tính đèn.',
      // 用途：机器人·房屋页全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Tất cả các phòng đã bày trí xong. Hiện không có mục cần xử lý.',
    },
  },
  // 「全部产线」弹窗管理员横幅的情境提示（help）。none：六类合计没有产线；idle：有空闲产线且「智能排产」可用；
  // plan 用于「智能排产」弹窗、upgrade 用于「产线升级」弹窗。
  // 「」内文字与 harbor.build、production.manage.autoPlan、production.autoPlan.confirm、production.common.upgrade 逐字一致。
  lineOverview: {
    robot: {
      // 用途：夜班代工机器人·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Không phát hiện dây chuyền. Bấm 「Xây dựng」 trên bản đồ để đặt.',
      // 用途：夜班代工机器人·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Phát hiện {count} dây chuyền trống. Bấm 「Lịch tự động」 để xếp việc.',
      // 用途：夜班代工机器人·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Chọn phạm vi. Kiểm tra thay đổi rồi bấm 「Thực hiện」.',
      // 用途：夜班代工机器人·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Kéo thanh trượt để đặt số vàng, sau đó bấm 「Nâng cấp」.',
    },
    female: {
      // 用途：瑟菈·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Ta chưa có dây chuyền nào. Bạn bấm 「Xây dựng」 trên bản đồ nhé.',
      // 用途：瑟菈·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Còn {count} dây chuyền đang trống. Bạn bấm 「Lịch tự động」 giúp nhé.',
      // 用途：瑟菈·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Bạn chọn phạm vi trước, xem qua thay đổi rồi bấm 「Thực hiện」 nhé.',
      // 用途：瑟菈·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Bạn kéo thanh trượt chọn số vàng muốn dùng, rồi bấm 「Nâng cấp」 nhé.',
    },
    male: {
      // 用途：斐洛·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Chưa có dây chuyền nào! Ra bản đồ bấm 「Xây dựng」 mở một cái đi!',
      // 用途：斐洛·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Này, {count} dây chuyền đang rảnh kìa! Bấm 「Lịch tự động」 xếp việc nào!',
      // 用途：斐洛·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Nào nào, chọn phạm vi đi! Thấy thay đổi ưng ý thì bấm 「Thực hiện」!',
      // 用途：斐洛·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Muốn chi bao nhiêu vàng? Kéo thanh trượt rồi bấm 「Nâng cấp」 là xong!',
    },
  },
  // 「存档管理」弹窗的庄园管理员横幅。「」内文字与 cloudSave.action、cloudSave.code.title、management.settings.export 逐字一致。
  saveManager: {
    robot: {
      // 用途：夜班代工机器人·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Chưa bật đám mây. Bấm 「Bật đám mây」; nếu có mã, bấm 「Nhập mã」.',
      // 用途：夜班代工机器人·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Đám mây đã tắt trên máy này. Bấm 「Bật đám mây」 để nối lại bản cũ.',
      // 用途：夜班代工机器人·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Đám mây đang chạy. Vui lòng ghi lại 「Mã đồng bộ」 để đổi máy.',
      // 用途：夜班代工机器人·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Lỗi đám mây. Vui lòng bấm 「{button}」. Tiến độ trên máy vẫn còn.',
      // 用途：夜班代工机器人·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Trước khi đổi máy hoặc xóa trình duyệt, hãy bấm 「Xuất bản lưu」.',
    },
    female: {
      // 用途：瑟菈·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Bạn bấm 「Bật đám mây」 là đổi máy vẫn chơi tiếp được. Có mã rồi thì 「Nhập mã」 nhé.',
      // 用途：瑟菈·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Đám mây đang tắt trên máy này. Bạn bấm 「Bật đám mây」 là nối lại bản cũ.',
      // 用途：瑟菈·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Trang trại tự lưu lên đám mây rồi. Bạn nhớ ghi lại 「Mã đồng bộ」 để đổi máy nhé.',
      // 用途：瑟菈·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Đám mây đang trục trặc, bạn bấm 「{button}」 nhé. Tiến độ trên máy vẫn còn.',
      // 用途：瑟菈·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Trước khi đổi máy hay xóa trình duyệt, bạn bấm 「Xuất bản lưu」 giữ một bản nhé.',
    },
    male: {
      // 用途：斐洛·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Này, bấm 「Bật đám mây」 là đổi máy vẫn chơi tiếp! Có mã rồi? 「Nhập mã」 thôi!',
      // 用途：斐洛·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Đám mây đang tắt trên máy này! Bấm 「Bật đám mây」 là bản cũ về ngay!',
      // 用途：斐洛·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Trang trại tự lưu lên mây rồi! Ghi lại 「Mã đồng bộ」, đổi máy là cần đấy!',
      // 用途：斐洛·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Ôi, đám mây trục trặc! Bạn thử 「{button}」 xem, tiến độ trên máy vẫn còn!',
      // 用途：斐洛·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Sắp đổi máy hay xóa trình duyệt à? Bấm 「Xuất bản lưu」 trước cho chắc!',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Tiếp theo là 「{name}」. Ta làm xong rồi tính tiếp nhé!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Tới 「{name}」 rồi. Ta xem kỹ yêu cầu trước khi làm.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Bạn xem điểm NC cao cấp dự kiến ở 「Bán trang trại」 rồi hãy quyết.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Sang vòng mới à? Xem điểm NC cao cấp ở 「Bán trang trại」 đã!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Chuồng trống kìa! Bấm 「Bắt đầu nuôi」 chọn giống bạn thích!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua trại chăn nuôi」, 「Chọn chỗ」 rồi 「Đặt」 nha!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta chưa có bé nào! Bạn thử Nghiên cứu xem mở được giống gì!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Trại còn trống. Bấm 「Bắt đầu nuôi」 chọn vật nuôi phù hợp.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua trại chăn nuôi」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ta chưa có giống vật nuôi. Bạn thử qua Nghiên cứu xem.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ruộng còn trống. Bạn bấm 「Gieo hạt」 chọn giống nhé.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua đất」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Đất tốt đừng để phí! Bấm 「Gieo hạt」 rồi xuống giống.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua đất」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Mỏ còn trống. Bạn bấm 「Khai thác」 chọn loại quặng nhé.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Bấm 「Mua mỏ」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Ta chưa có loại quặng nào. Bạn qua Nghiên cứu thử xem.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Mỏ sẵn sàng rồi. Bạn bấm 「Khai thác」 chọn quặng.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua mỏ」, 「Chọn chỗ」, xem kỹ rồi 「Đặt」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa mở loại quặng thì chưa mua mỏ được. Bạn thử 「Nghiên cứu」.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ao này tôi lo! Bạn bấm 「Bắt đầu nuôi」 chọn giống cá!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Thêm ao nào! Bấm 「Mua ao cá」, 「Chọn chỗ」 rồi 「Đặt」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có giống cá! Bạn thử 「Nghiên cứu」, mở rồi để tôi!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Cá chưa tới điểm danh! Bạn bấm 「Bắt đầu nuôi」 chọn cá.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua ao cá」, 「Chọn chỗ」 ưng ý rồi 「Đặt」 thôi!',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Ao đành chờ! Bạn thử 「Nghiên cứu」 xem có mở được giống cá.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Mẻ này thiếu 「{name}」! Mau bấm 「Xem nguồn」 tìm cho đủ!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô còn rảnh! Bạn mau bấm 「Chọn công thức」 đi!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Mẻ này thiếu 「{name}」. Bấm 「Xem nguồn」 xem lấy ở đâu nhé.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bạn bấm 「Chọn công thức」 rồi ta làm từng bước.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Còn thiếu 「{name}」. Bấm 「Xem nguồn」 rồi chuẩn bị nguyên liệu.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô trống. Bạn bấm 「Chọn công thức」 rồi lo nguyên liệu.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Ta còn thiếu 「{name}」. Bạn bấm 「Xem nguồn」 tìm cho đủ!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bạn bấm 「Chọn công thức」 đi, tôi dạy từ món bạn chọn!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 giảm giá. Bạn bấm 「Bán」 xem kỹ số lượng và tiền.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 tăng giá! Bạn bấm 「Bán」, bán bao nhiêu tùy bạn.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Ừm… 「{name}」 giảm giá. Bạn bấm 「Bán」 xem số lượng và giá nhé.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Tôi kiểm rồi, 「{name}」 tăng giá. Muốn bán, bạn bấm 「Bán」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Đủ điểm NC thường! Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Đủ điểm NC thường rồi. Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Chưa mở quầy! Xem 「Điều kiện mua bán」, đủ là mở thôi!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Bạn xem 「Điều kiện viễn hành」. Vòng này ta cần làm 10 loại nguyên liệu hoặc bán thành phẩm!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Chưa mua bán được đâu. Xem 「Điều kiện mua bán」, đủ rồi bàn nhé.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Muốn lên đường? Xem 「Điều kiện viễn hành」 là biết thiếu mấy loại.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Tôi đếm đủ cả rồi đấy! Bạn còn chưa bấm 「Giao hàng」 à?',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Đơn mới kìa! Đủ thì 「Giao ngay」, thiếu cứ 「Nhận đơn」 đi!',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Đừng chờ suông! Chưa có đơn, có đơn mới tôi sẽ bày ra.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đơn đủ hàng rồi. Bạn bấm 「Giao hàng」 là ta giữ trọn lời.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Bạn xem kỹ. Đủ hàng 「Giao ngay」, thiếu thì 「Nhận đơn」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Chưa có đơn. Đơn mới sẽ hiện ở đây, bạn ghé lại sau nhé.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: 'Phố còn chưa mở tiệm kìa! Bạn bấm 「Đến xây dựng」 dựng tiệm đi, mình lắc chuông mời khách ngay!',
        // 用途：蜜可·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: 'Keng keng—— có tiệm bán sạch rồi! Bạn mau bấm 「Nhập nhanh mọi tiệm」 nhé!',
      },
      male: {
        // 用途：克洛·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: 'Khu phố chưa có cửa hàng nào. Bạn bấm 「Đến xây dựng」 mở tiệm đầu tiên để đón khách.',
        // 用途：克洛·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: 'Có cửa hàng đã bán hết hàng. Bạn bấm 「Nhập nhanh mọi tiệm」, đừng lãng phí lượng khách.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Chưa có quán giải trí nào cả. Bạn bấm 「Đến xây dựng」 dựng một quán, mình giữ khách giúp bạn.',
        // 用途：罗莎·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Khách chơi vui chẳng nỡ về kìa. Bạn cũng bấm 「Vào trong」 chơi với mình một ván nha.',
      },
      male: {
        // 用途：卢西·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Chưa có quán thì bài tôi biết xáo ở đâu. Bạn bấm 「Đến xây dựng」 mở một chỗ trước nhé.',
        // 用途：卢西·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Khách ngồi kín cả rồi. Bạn bấm 「Vào trong」 làm một ván, tôi hứa không nhìn bài bạn.',
      },
    },
    house: {
      female: {
        // 用途：琪珂·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: 'Ủa, bạn chưa có nhà sao? Bấm 「Đến xây dựng」 chọn một căn, mình đưa chìa khóa cho!',
        // 用途：琪珂·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: 'Có nhà chưa đủ chuẩn kìa! Bạn bấm 「Vào trong」 bổ sung đồ còn thiếu đi.',
        // 用途：琪珂·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: 'Vẫn còn phòng trống trơn! Mỗi phòng chọn 2 nội thất khác nhau là đủ, không tính đèn nhé.',
        // 用途：琪珂·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Phòng nào cũng bày trí xong rồi! Hì hì, mình trốn trong tủ áo chờ bạn về nhà.',
      },
      male: {
        // 用途：诺恩·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: 'Bạn chưa đứng tên căn nhà nào, chìa khóa tôi để không mất. Bấm 「Đến xây dựng」 chọn một căn đi.',
        // 用途：诺恩·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: 'Có nhà chưa đủ chuẩn. Bạn bấm 「Vào trong」 bổ sung phần thiếu, tôi đợi ngoài cửa.',
        // 用途：诺恩·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: 'Có phòng chưa bày trí. Mỗi phòng 2 nội thất khác nhau là đủ, trừ đèn, bạn cứ chọn theo ý thích.',
        // 用途：诺恩·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Phòng nào cũng bày trí xong cả, lạ là tôi chẳng chê được gì. Bạn cứ yên tâm ở.',
      },
    },
  },
};

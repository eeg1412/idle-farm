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
        funds: 'Thiếu vàng rồi. Qua Kho 「Bán」 ít hàng, đủ thì bấm 「{purchase}」 nha.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Thiếu vàng nâng cấp. Qua Kho 「Bán」 hàng rồi về 「Quản lý hàng loạt」 nhé.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bấm 「{button}」 rồi chọn 「{name}」 nha.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 vẫn chưa mở khóa đâu nha. Sang trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi mình quay lại xếp nhé.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Mẻ 「{name}」 bắt đầu rồi. Hết giờ là vào Kho nhé.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Xếp 「{name}」 rồi, xong mẻ này sẽ tự vào Kho nha.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」, đủ liệu thì làm 「{name}」.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」 đấy. Bấm 「Xem nguồn」 tìm nhé.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn {place} trong 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Vào 「Quản lý hàng loạt」 chọn {place}, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nha.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」, xem kỹ trước khi 「Đặt」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm một chỗ nhé. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Thêm {what}. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Chưa đủ vàng. Vào Kho 「Bán」 hàng, đủ rồi bấm 「{purchase}」 nhé.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Còn thiếu vàng nâng cấp. Vào Kho 「Bán」 hàng cho đủ rồi về 「Quản lý hàng loạt」.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bạn bấm 「{button}」 và chọn 「{name}」 nhé.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Nói mới nhớ, 「{name}」 vẫn chưa mở khóa đấy. Qua trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi về xếp nhé.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Mẻ 「{name}」 đã bắt đầu. Hết giờ sẽ vào Kho.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã xếp 「{name}」. Xong mẻ này sẽ tự vào Kho nhé.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」 để làm 「{name}」. Bấm 「Xem nguồn」 nhé.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 xem lấy ở đâu nhé.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ruộng nhé. Bấm 「{purchase}」 rồi 「Chọn chỗ」 và 「Đặt」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Tiền mua đất còn thiếu chút đấy. Qua Kho 「Bán」 vài món trước, đủ rồi mình quay lại bấm 「{purchase}」 nhé.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Tiền nâng cấp còn hụt chút nha. Sang Kho 「Bán」 vài món, đủ rồi quay lại bấm 「Quản lý hàng loạt」 nhé.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bấm 「{button}」 trồng 「{name}」 nhé.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Mình vẫn chưa có hạt giống 「{name}」 đâu nha. Sang trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, biết đâu lại trúng đấy.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn từ từ đấy nha. Đợi hết giờ là thu hoạch tự vào Kho, không cần tự gặt đâu.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chọn 「{name}」 rồi. Chín là tự vào Kho đấy.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ở 「Quản lý hàng loạt」 chọn ruộng, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn ruộng ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ruộng đi. Bấm 「{purchase}」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền thì đừng cố mua vội. Sang Kho 「Bán」 bớt hàng, đủ rồi về bấm 「{purchase}」 nhé.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Chưa đủ tiền thì khoan nâng đã. Sang Kho 「Bán」 bớt hàng, gom đủ rồi mở 「Quản lý hàng loạt」 nhé.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Vào {slot} bấm 「{button}」 trồng 「{name}」 đi.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Trong tay đã có hạt 「{name}」 đâu. Sang trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi về trồng nhé.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lên đẹp đấy, đừng đụng vào nó. Hết giờ là tự nhập Kho gọn gàng.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chọn 「{name}」 rồi, chín tự vào Kho, nhàn lắm.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn ruộng ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn ruộng ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」, tính giá rồi 「Xác nhận nâng cấp」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 nha! 「Chọn chỗ」 rồi 「Đặt」 luôn!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Xây thêm đi! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」 nha!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ôi, vàng còn thiếu một xíu rồi! Mau qua Kho 「Bán」 ít hàng, đủ rồi quay lại bấm 「{purchase}」 nha!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ôi, tiền nâng cấp còn thiếu một xíu! Qua Kho 「Bán」 ít hàng, đủ rồi mau về mở 「Quản lý hàng loạt」 nha!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bấm 「{button}」 ở {slot} nha! Nuôi 「{name}」 nào!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Muốn nuôi 「{name}」 hả? Mau qua trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 xem có rút trúng không nha!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Nuôi 「{name}」 rồi! Hết giờ là thu hoạch vào Kho nha!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chọn 「{name}」 rồi! Mình chăm cho, lớn là thu được nha!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn trại ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」 nha!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn trại ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nha!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」, 「Chọn chỗ」 ưng ý rồi 「Đặt」 nhé.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm trại thôi. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Vàng còn thiếu chút đỉnh, đâu có vội. Cứ qua Kho 「Bán」 ít hàng, đủ rồi về bấm 「{purchase}」 nhé.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Tiền nâng còn hụt chút, đừng vội nhé. Qua Kho 「Bán」 ít hàng, đủ rồi mở 「Quản lý hàng loạt」 thôi.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Nuôi 「{name}」 ở {slot} hay đấy. Bấm 「{button}」 chọn nhé.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 vẫn chưa mở khóa đấy. Qua trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi mình nuôi nhé.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn đều rồi, cứ thong thả nhé. Hết giờ là hàng tự vào Kho hết thôi.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Xếp 「{name}」 rồi, tôi chăm lứa này, cứ yên tâm chờ thu nhé.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn trại ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ở 「Quản lý hàng loạt」 chọn trại, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 là được.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」, còn lại để tôi!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Thêm ao! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」 nào!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu vàng à? Thế thì xuất hàng ngay thôi! Vào Kho 「Bán」 một mẻ, đủ rồi quay lại bấm 「{purchase}」 nhé!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Chưa đủ tiền nâng à? Qua Kho 「Bán」 một mẻ, gom đủ rồi mau về mở 「Quản lý hàng loạt」 nhé!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} cứ thả 「{name}」 đi! Mau bấm 「{button}」 chọn nó nào, tới luôn!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 vẫn còn khóa đấy. Sang trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, rút trúng là cứ để tôi lo!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn vù vù đấy, mẻ này tôi trông sát sao luôn! Hết giờ tự vào Kho ngay.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chọn 「{name}」 rồi! Tôi nuôi, bạn cứ chờ kéo lưới thôi!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn ao ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Vào 「Quản lý hàng loạt」 chọn ao, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」, ưng đâu 「Đặt」 đấy.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Đào thêm ao đi! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ồ, ví đang cạn hơn cả ao nữa kìa. Qua Kho 「Bán」 ít hàng rồi quay lại bấm 「{purchase}」 nhé.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ồ, ví chưa kham nổi vụ nâng cấp này rồi. Sang Kho 「Bán」 ít hàng rồi mở 「Quản lý hàng loạt」 nhé.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} nuôi 「{name}」 nhé? Bấm 「{button}」 chọn đi nào.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 chưa mở thì quăng cần mỏi tay cũng chẳng câu được đâu. Qua trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 thử vận may nhé.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang lớn đấy, mình có giục thì cá cũng chẳng bơi nhanh hơn đâu haha. Hết giờ tự vào Kho nhé.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Xếp 「{name}」 rồi. Đến lúc kéo lưới cứ để tôi!',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn ao ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn ao ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 là xong.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Bấm 「{purchase}」 rồi 「Chọn chỗ」 và 「Đặt」 nhé.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Thêm mỏ nhé. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Vàng vẫn chưa đủ đâu… Qua Kho 「Bán」 ít hàng, đủ rồi quay lại bấm 「{purchase}」 nhé.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Tiền nâng cấp chưa đủ đâu… Sang Kho 「Bán」 ít hàng rồi về mở 「Quản lý hàng loạt」 nhé.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ở {slot}, bấm 「{button}」… rồi chọn 「{name}」 nhé.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 vẫn chưa mở khóa đâu… Sang trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 thử xem nhé.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang được đào rồi đấy, đợi hết giờ là tự nhập kho thôi.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '…Chọn 「{name}」 rồi. Khai thác xong sẽ vào Kho.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn mỏ ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn mỏ ở 「Quản lý hàng loạt」… bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bấm 「{purchase}」 rồi 「Chọn chỗ」. Xem kỹ rồi bấm 「Đặt」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Mở thêm mỏ. Bấm 「{purchase}」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Vàng chưa đủ thì đừng cố vội. Sang Kho 「Bán」 ít hàng, gom đủ rồi quay lại bấm 「{purchase}」 nhé.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Tiền nâng cấp còn thiếu chút, đừng vội. Qua Kho 「Bán」 ít hàng, đủ rồi mở 「Quản lý hàng loạt」 nhé.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Xếp khai thác ở {slot} đi nhé. Bấm 「{button}」 rồi chọn 「{name}」 là ổn.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 hiện chưa khai thác được đâu. Sang trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi về xếp nhé.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang chạy đều rồi, đừng đụng vào nó nhé. Hết giờ là tự nhập Kho thôi.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đã chọn khai thác 「{name}」. Xong mẻ này sẽ tự vào Kho.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn mỏ ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn mỏ ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」, kiểm giá rồi 「Xác nhận nâng cấp」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô! Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Đang thiếu tiền kìa! Mau qua Kho 「Bán」 một mẻ, gom đủ về bấm 「{purchase}」 ngay nhé!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Chưa đủ tiền nâng rồi! Qua Kho 「Bán」 một mẻ, đủ là quay lại mở 「Quản lý hàng loạt」 ngay nhé!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Đặt 「{name}」 ở {slot} là chuẩn bài! Bấm 「{button}」 chọn nó đi, nhanh tay nào!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 vẫn chưa mở đâu! Qua trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 đi, đừng chần chừ nữa!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Đang làm 「{name}」! Hết giờ là tự vào Kho.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chuẩn luôn, 「{name}」 xếp xong rồi! Đủ liệu tự làm, xong cũng tự nhập Kho.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」! Bấm 「Xem nguồn」 tìm liệu làm 「{name}」.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} thiếu 「{item}」! Bấm 「Xem nguồn」, đủ liệu là làm!',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} còn đang rảnh kìa! Mau bấm 「Chọn công thức」 chọn một món đi, đừng để bàn trống chứ!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Vào 「Quản lý hàng loạt」 chọn {place}, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô nhé. Bấm 「{purchase}」, 「Chọn chỗ」 rồi 「Đặt」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Vàng còn thiếu chút, đừng vội nha. Qua Kho 「Bán」 ít hàng, gom đủ rồi quay lại bấm 「{purchase}」 nhé.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Tiền nâng cấp còn thiếu chút, đừng vội nha. Qua Kho 「Bán」 ít hàng rồi mở 「Quản lý hàng loạt」 nhé.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Làm 「{name}」 ở {slot} nhé. Bấm 「{button}」 chọn thôi.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Công thức 「{name}」 ta vẫn chưa học đâu. Qua trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi về làm nhé.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang làm rồi, mẻ này cần chút thời gian đấy. Hết giờ là sản phẩm tự vào Kho nha.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chọn 「{name}」 xong rồi đấy. Đợi đủ liệu là tự chạy và tự nhập kho luôn nhé.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」 để làm 「{name}」. Bấm 「Xem nguồn」 tìm nhé.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} còn thiếu 「{item}」. Bấm 「Xem nguồn」 xem lấy ở đâu nhé.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bạn muốn làm món gì ở {slot} nhỉ? Bấm 「Chọn công thức」 chốt trước rồi ta chuẩn bị liệu từng bước nha.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」 nhé.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Vào 「Quản lý hàng loạt」 chọn {place}, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô nhé. Bấm 「{purchase}」 rồi 「Chọn chỗ」, ưng thì 「Đặt」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Vàng chưa đủ rồi đấy. Qua Kho 「Bán」 ít hàng, gom đủ rồi quay lại bấm 「{purchase}」 nhé.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Vàng nâng cấp chưa đủ rồi đấy. Sang Kho 「Bán」 ít hàng rồi quay lại mở 「Quản lý hàng loạt」 nhé.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Làm 「{name}」 ở {slot} nhé. Bấm 「{button}」 chọn công thức.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Vẫn chưa có công thức 「{name}」 đâu nhé. Qua trang Nghiên cứu bấm 「Nghiên cứu 1 lần」 đi.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 đang làm đấy, đừng chạm bẩn nhé. Hết giờ thành phẩm sẽ tự vào Kho thôi.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chốt 「{name}」 rồi đấy. Đợi đủ liệu tự chạy, làm xong thành phẩm cũng tự vào Kho nhé.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」 rồi chuẩn bị nguyên liệu.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Mặt bàn ở {slot} còn trống đấy, chọn món trước nhé. Bấm 「Chọn công thức」 đi nào.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 nhé.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Thêm ô đi! Bấm 「{purchase}」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Thiếu tiền thì đem hàng ra bán trước đi. Qua Kho 「Bán」 một ít, đủ rồi về bấm 「{purchase}」 nhé.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Chưa đủ tiền nâng thì cứ bán hàng đã. Qua Kho 「Bán」 một ít, đủ rồi mở 「Quản lý hàng loạt」 nhé.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Muốn học làm 「{name}」? Tới {slot} bấm 「{button}」 chọn đi.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Công thức 「{name}」 chưa về tay đâu. Sang trang Nghiên cứu bấm 「Nghiên cứu 1 lần」, trúng rồi mình làm.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 chưa xong, cứ bình tĩnh. Hết giờ sẽ tự vào Kho.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Chốt 「{name}」 rồi thì cứ theo đúng công thức chuẩn nghề mà làm! Đủ liệu tự chạy, xong tự vào Kho.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} thiếu 「{item}」. Bấm 「Xem nguồn」, đủ liệu thì làm!',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Muốn học nghề làm món nào đây? {slot} đang trống đấy, bấm 「Chọn công thức」 chốt đi nào.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 lên {target} rồi 「Xác nhận nâng cấp」 đi.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Chọn {place} ở 「Quản lý hàng loạt」, bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」!',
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
      here: 'Thử 「Nghiên cứu 1 lần」 xem có mở được {what} không nhé!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Bấm 「Nghiên cứu 1 lần」 có cơ hội mở {what} nhé.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Thử vào 「Nghiên cứu」 xem có mở được {what} không nhé.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Thiếu điểm NC thường, làm nhiệm vụ hoặc giao đơn nhé.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Bấm 「Nghiên cứu 1 lần」 để có cơ hội mở {what} nhé.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Thử 「Nghiên cứu 1 lần」 để có cơ hội mở {what}.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Vào 「Nghiên cứu」 thử nhé, có cơ hội mở {what}.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Làm nhiệm vụ hoặc giao đơn để bù số điểm NC thường còn thiếu.',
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
      firstChallenge: "Nhận 「Đơn thử thách」 nhé. Đủ hàng thì bấm 「Giao hàng」.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Viễn hành cần làm 10 loại nguyên liệu hoặc bán thành phẩm. Vòng này có {count} rồi!",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Ở 「Viễn hành」 chọn tuyến, bấm 「Xếp tự động」 rồi 「Khởi hành」. Về nhớ 「Nhận thưởng」!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa mở quầy. Vào 「Mua」 xem thiếu 「Điều kiện mua bán」 nào nhé.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Vào 「Mua」 chọn hàng rồi 「Xác nhận mua」 hoặc vào 「Bán」 bấm 「Xác nhận bán」.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Vòng này làm đủ giá trị {value} là Kho có 「Giá thị trường」 nha.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Mở 「Giá thị trường」 trong Kho, qua mục 「Tăng giá」 lựa một món còn hàng đem bán là xong nha!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Chọn người, bấm 「Tặng quà」, chọn quà rồi 「Xác nhận tặng」 nhé.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Có quà đáp lễ rồi! Mở hồ sơ người tặng, bấm 「Nhận quà」 nhé.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Hôm sau ngày tặng nhớ xem có quà đáp lễ không nha.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Viên nang thời không chưa đủ 100 đâu nha, quà đáp lễ, hòm bóng bay với nhiều nhiệm vụ đều có đấy.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Lúc dây chuyền đang chạy, bấm 「Tăng tốc」 ở cuối trang, chọn số lượng rồi bấm 「Tăng tốc」 là xong nha!",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Thỉnh thoảng trên Bản đồ có hòm bóng bay trôi qua đấy, thấy là chạm nhận liền nha!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Bấm 「Nghiên cứu 1 lần」 học làm 「Bánh mì quê đóng túi」 rồi nướng nhé!',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Bấm 「Nhận đơn」, đủ hàng thì 「Giao hàng」. Đã đủ thì 「Giao ngay」 nha.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Qua Xưởng chế tạo làm một mẻ, hàng vào Kho rồi xem đơn nhé.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: '{minutes} phút nữa quay lại xem đơn mới nhé.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: '{minutes} phút nữa xem đơn nhé. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: '{minutes} phút nữa xem đơn nhé. Qua 「{place}」 trước nha. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Đủ hàng hết rồi kìa, mở đơn ấy ra bấm 「Giao hàng」 ngay nhé!',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Thiếu {left} 「{item}」 nữa. Đủ thì bấm 「Giao hàng」 nhé.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Chưa mở được 「{name}」 đâu.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Chọn món, bấm 「Bán」 rồi 「Xác nhận bán」 nhé.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Bấm 「Nghiên cứu 1 lần」 nha. Sau 「Bánh mì quê đóng túi」 là 「Mía」!',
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
      processingLocked: 'Bên sơ chế {branch} vẫn chưa có công thức nào nhé.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Mình vẫn chưa có công thức hàng đa nguồn nào đâu nha.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Chưa có {what} nên tạm chưa bấm 「{purchase}」 được nha.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Tổng giá trị sản xuất chưa đủ, mình làm thêm nhé.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Xem lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」 nhé.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Phải làm xong chuỗi nhập môn mới bàn giao được nhé. Mình quay lại 「Nhiệm vụ」 xử gọn từng việc trước nào!',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Vào 「Cải tiến」 chọn một mục chưa tối đa, đủ điểm NC cao cấp thì bấm 「Xác nhận nâng cấp」 luôn nhé!',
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
      firstChallenge: "Nhận một 「Đơn thử thách」, chuẩn bị đủ rồi bấm 「Giao hàng」 nhé.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Vòng này cần làm 10 loại nguyên liệu hoặc bán thành phẩm để viễn hành. Đã có {count} loại.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Vào 「Viễn hành」 chọn tuyến, 「Xếp tự động」 rồi 「Khởi hành」. Về bấm 「Nhận thưởng」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Chưa giao dịch được. Mời vào 「Mua」 xem 「Điều kiện mua bán」.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Giao dịch xong một lượt với thương nhân là được nhé, 「Xác nhận mua」 hay 「Xác nhận bán」 đều tính cả.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Khi giá trị sản xuất vòng này đạt {value}, Kho mới hiện 「Giá thị trường」.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Vào Kho bấm 「Giá thị trường」, xem thẻ 「Tăng giá」 rồi bán một món đang có hàng là xong ngay thôi.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Chọn người, bấm 「Tặng quà」. Chọn quà rồi 「Xác nhận tặng」 nhé.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Có quà đáp lễ rồi. Mời mở hồ sơ người tặng, bấm 「Nhận quà」.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Nhớ nhận quà đáp lễ vào ngày sau hôm tặng quà nhé.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Viên nang chưa đủ 100 đâu nhé, nhận quà đáp lễ với mở hòm bóng bay sẽ gom thêm dần đấy.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Khi dây chuyền đang chạy, bấm 「Tăng tốc」 dưới cuối trang, chọn số lượng rồi bấm 「Tăng tốc」 là được.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Trên Bản đồ đôi lúc có hòm bóng bay bay qua đấy, thấy thì chạm vào nhận nhé.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Bấm 「Nghiên cứu 1 lần」 mở 「Bánh mì quê đóng túi」 rồi làm bánh nhé.',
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
      orderReady: 'Có một đơn đã đủ hàng rồi đấy, bấm 「Giao hàng」 hoàn tất luôn nhé.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Đơn còn thiếu {left} 「{item}」. Đủ rồi bấm 「Giao hàng」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: 'Hiện tại vẫn chưa mở khóa được 「{name}」 nhé.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Bấm 「Bán」, kiểm số lượng rồi 「Xác nhận bán」 nhé.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Bấm 「Nghiên cứu 1 lần」. Sau 「Bánh mì quê đóng túi」 là 「Mía」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Vào 「Nghiên cứu」 mở 「Mía」, về Ruộng 「Gieo hạt」 hoặc 「Đổi cây」.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Mở chi tiết, nhập 「Lượng giữ lại」 lớn hơn 0 rồi bấm 「Lưu」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Cần 3 công thức hàng bán. Thử bấm 「Nghiên cứu 1 lần」 vài lượt nhé.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Chưa đủ 3 công thức hàng bán.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Vào 「Nghiên cứu」 mở thêm cho đủ 20 loại trong Danh mục nhé.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Chưa có giống cho {branch}.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Bên sơ chế {branch} vẫn còn thiếu công thức đấy.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Chúng ta vẫn chưa có công thức hàng đa nguồn nào nhé.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Chưa có {what} nên giờ vẫn chưa thể 「{purchase}」 nhé.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Tổng giá trị sản xuất chưa đạt yêu cầu. Ta làm tiếp nhé.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Kiểm tra lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Chuỗi tân thủ vẫn chưa xong nên chưa bàn giao được nhé. Ta qua 「Nhiệm vụ」 làm gọn phần chính trước nào.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Vào 「Cải tiến」 chọn một mục chưa tối đa, đủ điểm NC cao cấp rồi bấm 「Xác nhận nâng cấp」 nhé.',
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
          recipeTrio: 'Sẽ học được gì nhỉ? Bấm 「Nghiên cứu 1 lần」 đến khi đủ 3 công thức hàng bán nhé!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Thử hiệu quả mới nhé? Vào 「Cải tiến」 chọn rồi 「Xác nhận nâng cấp」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Muốn trông lâu hơn? Vào 「Cải tiến」 chọn 「Thời gian trông nom」 rồi 「Xác nhận nâng cấp」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ủa, sao 「{name}」 vẫn chưa mở được thế nhỉ?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Chưa đủ 3 công thức hàng bán kìa!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '{branch} còn giống mới chờ mở khóa đấy!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Không biết công thức sơ chế {branch} trông ra sao nhỉ?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Chưa mở công thức hàng đa nguồn rồi!',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có {what} thì làm sao 「{purchase}」 được nha!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Bán trang trại」 có điểm NC cao cấp! Đủ là vào 「Cải tiến」 nâng được!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Bán trang trại」 có điểm NC cao cấp! Đủ là nâng được 「Thời gian trông nom」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Oa, mục này mở khóa rồi kìa! Mau về 「{place}」 xếp sản xuất xem kết quả ra sao đi nha!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Mở giống rồi! Về 「{place}」 bấm 「{purchase}」 chọn chỗ nào!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Học trước nhé. Bấm 「Nghiên cứu 1 lần」 để học làm 「Bánh mì quê đóng túi」.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Ừm, 「Mía」 sau 「Bánh mì quê đóng túi」. Thử 「Nghiên cứu 1 lần」 nhé.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Cần 3 công thức hàng bán. Thử 「Nghiên cứu 1 lần」 vài lượt xem còn thiếu mấy.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Ừm, ở 「Cải tiến」 xem hiệu quả và giá, chọn rồi 「Xác nhận nâng cấp」 nhé.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Vào 「Cải tiến」 chọn 「Thời gian trông nom」, xem giá rồi 「Xác nhận nâng cấp」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Ừm? Hiện tại vẫn chưa mở được 「{name}」 à.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Công thức hàng bán vẫn chưa gom đủ 3 món đấy.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Ừm, giống {branch} phải mở bằng nghiên cứu mới có nhé.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Nói mới nhớ, bên sơ chế {branch} vẫn còn thiếu công thức đấy.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Hàng đa nguồn hiện vẫn chưa có công thức nào nhé.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có {what} nên 「{purchase}」 tạm thời chưa thực hiện được đâu.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Bán trang trại」 có điểm NC cao cấp. Đủ rồi vào 「Cải tiến」 chọn mục nâng nhé.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Bán trang trại」 có điểm NC cao cấp. Đủ thì vào 「Cải tiến」 nâng 「Thời gian trông nom」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'À, mục này mở khóa rồi đấy. Về 「{place}」 xếp lịch sản xuất đi nhé.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Giống đã mở khóa rồi đấy. Về 「{place}」 bấm 「{purchase}」 là được.',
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
          earnDone: 'Tách, sổ tôi đối chiếu xong rồi, đủ vàng rồi đấy! Mau về 「{place}」 bấm 「{button}」 đi nhé.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Ừm, bấm 「Bán」 chọn số rồi 「Xác nhận bán」 nhé. Giao đơn cũng tính.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Mở chi tiết, nhập 「Lượng giữ lại」 lớn hơn 0 rồi 「Lưu」 nhé.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Ừm, 「Bán」 ít hàng đã nhé. Đủ vàng về 「{place}」 bấm 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Ừm, tôi vừa đếm lại, vàng đủ cả rồi đấy. Về 「{place}」 bấm 「{button}」 là được nhé.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Chưa đủ 20 loại. Vào 「Nghiên cứu」 thử 「Nghiên cứu 1 lần」 nhé.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Mời bạn làm thêm cho đủ tổng giá trị sản xuất rồi hãy bàn giao.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Xem lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」 nhé.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Chuỗi tân thủ vẫn chưa xong nên tạm chưa bàn giao được đâu. Bạn quay lại 「Nhiệm vụ」 làm thong thả từng việc trước nhé.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Nào, cần 20 loại! Vào 「Nghiên cứu」 thử 「Nghiên cứu 1 lần」 đi!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Tổng giá trị sản xuất còn thiếu! Làm thêm rồi bàn giao nhé?',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Vòng sau tính sao? Xem lợi ích và mục đặt lại rồi 「Bán trang trại」, 「Xác nhận bán」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Ồ, mới đó đã nóng lòng bàn giao rồi à? Chuỗi tân thủ còn chưa xong kìa! Về 「Nhiệm vụ」 làm gọn đã rồi ta bàn tiếp nhé.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Đủ thì 「Giao ngay」 chứ! Thiếu thì 「Nhận đơn」, đủ mới 「Giao hàng」!',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Đứng lì trước quầy cũng đâu tự mọc ra hàng được! Đi làm một mẻ thành phẩm nhập Kho trước rồi quay lại đây nhé.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Đừng chờ suông, {minutes} phút nữa xem có đơn mới không!',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Còn {minutes} phút đấy, lo việc khác đi. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: '{minutes} phút nữa xem đơn. Qua 「{place}」 trước đi! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Đếm hộ rồi đấy, thiếu {left} 「{item}」 nữa. Nhớ chưa?',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Tôi đếm giùm đủ hết rồi đấy! Còn đứng đực ra làm gì nữa, mau bấm 「Giao hàng」 đi nào!',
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
          collectLocked: 'Mình mở khóa mấy bé để nuôi trước đã nha!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có bé nào để nuôi đâu, trại chăn nuôi đợi chút nhé!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Giống vật nuôi vẫn chưa mở khóa đâu đấy.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa mở giống để nuôi nên trại cũng chưa vội nhé.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Mở giống cá trước đi, còn lại cứ để tôi lo!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có giống cá nào đâu, ao cá để sau chút nha!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Chưa có giống cá thì đứng ngóng cũng chẳng ra cá đâu nhé.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Chưa có giống cá, ao đành chờ vậy.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Mình cần mở khóa loại khoáng sản trước đấy.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Vẫn chưa có loại khoáng sản nào, tạm chưa mua mỏ được đâu.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Phải nghiên cứu ra loại khoáng sản trước mới động thổ được nhé.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Hiện chưa có loại khoáng sản nào nên tạm chưa mua mỏ được đâu.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: 'Bên sơ chế {branch} vẫn còn thiếu công thức đấy!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Ta cần học công thức sơ chế {branch} trước đã nhé.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Muốn làm hàng đa nguồn thì phải có công thức trước nhé.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Muốn làm hàng đa nguồn thì trước hết phải học công thức chứ.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Đến 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Qua 「{place}」 trước nhé! {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Ta sang 「{place}」 trước nhé. {text}',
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
      female: 'Loại ô này đủ cấp rồi đấy, mình sang loại kia nhé! Qua đó bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 là xong nha.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Loại ô này đã đạt mốc rồi, chỉ còn loại kia thôi nhé. Qua đó bấm 「Nâng cấp」, xem kỹ giá rồi 「Xác nhận nâng cấp」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ô sơ chế đủ cấp rồi, mau qua nâng loại kia đi! Bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 cho gọn nhé!',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ô sơ chế đạt cấp rồi, còn loại kia nữa đấy. Bạn sang đó bấm 「Nâng cấp」, xem kỹ giá rồi 「Xác nhận nâng cấp」 nhé.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Ô chế tạo đạt cấp rồi, còn thiếu loại ô kia nữa đấy. Qua đó bấm 「Nâng cấp」, xem rõ giá rồi 「Xác nhận nâng cấp」 nhé.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ô chế tạo đủ cấp rồi, tới lượt loại ô kia đấy. Qua đó bấm 「Nâng cấp」 rồi 「Xác nhận nâng cấp」 đi nào.',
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
      quality: 'Đủ điểm rồi! Thử 「Nghiên cứu 1 lần」 xem!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Muốn thử nhiều lần thì bấm 「Nghiên cứu hết」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: 'Nâng được 「{name}」 ở 「Cải tiến」 rồi! Xem hiệu quả rồi 「Xác nhận nâng cấp」.',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Đủ điểm NC thường rồi. Bấm 「Nghiên cứu 1 lần」 nhé.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Muốn rút cùng lúc thì bấm 「Nghiên cứu hết」.',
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
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Từng chút thành quả dọc đường đi đều ghi cả ở đây đấy, mục tiêu kế tiếp ở đâu nhìn là rõ ngay nha.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Xem Thiện cảm và Mong muốn hôm nay ở đây. Chọn người rồi Tặng quà hay Đổi nhân vật nhé.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Mời xem tình trạng sản xuất, giá trị tồn kho và tổng thu nhập.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Mọi ngày bán và giá trị sản xuất các lần bàn giao Trang trại đều được tôi ghi cẩn thận ở đây cả rồi nhé.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Xem nguyên liệu, nguồn, công dụng và điều kiện nghiên cứu cả món chưa có nhé.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Xin xem điểm NC cao cấp dự kiến và thiết lập vòng mới trước khi quyết định.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Phần âm thanh và bản lưu đều ở đây cả đấy, bạn cứ chỉnh theo thói quen cho thật thoải mái nhé.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Này, đây chính là sổ công trạng của bạn đấy! Xem thử còn thiếu gì, nhắm lấy một mục rồi hốt gọn đi nhé!",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Muốn gặp ai? Xem Thiện cảm và Mong muốn hôm nay, Tặng quà hay Đổi nhân vật ở đây!',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Xem tình trạng sản xuất, giá trị tồn kho và tổng thu nhập rồi bàn nhé!',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Muốn ôn chuyện cũ? Xem ngày bán và giá trị sản xuất từng lần ở đây!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Muốn làm gì? Xem nguyên liệu, nguồn, công dụng và điều kiện nghiên cứu cả món chưa có!',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Xem điểm NC cao cấp dự kiến và thiết lập vòng mới rồi bàn xem có bán không!',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Chỉnh âm thanh cứ vào đây là gọn, còn muốn nhập hay xuất bản lưu cũng làm ngay ở đây nhé!',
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
      female: '{slot} vẫn chưa trồng gì đâu nha. Bấm 「{button}」 chọn một giống gieo xuống rồi ngắm nó lớn dần nhé.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} còn trống kìa, đất tốt đâu thể bỏ không! Bấm 「{button}」 chọn hạt gieo ngay đi nhé.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} còn trống! Bấm 「{button}」 chọn giống bạn thích nha!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} còn trống đấy. Bấm 「{button}」 chọn giống nuôi nhé.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} còn trống kìa, ao này cũng cứ để tôi lo! Bấm 「{button}」 chọn giống cá đi nha!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Ồ, {slot} còn đợi cá tới đấy. Bấm 「{button}」 chọn giống nhé.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} vẫn chưa sắp xếp gì đâu… Bấm 「{button}」 chọn loại khoáng sản nhé.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} vẫn chưa xếp khai thác đấy. Bấm 「{button}」 chọn loại khoáng sản là ta khởi công nhé.',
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
        female: 'Ruộng này vẫn chưa trồng gì đâu nha. Bấm 「{button}」 chọn một giống gieo xuống rồi ngắm nó lớn dần nhé.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Ruộng này còn trống kìa, đất tốt đâu thể bỏ không! Bấm 「{button}」 chọn hạt gieo ngay đi nhé.',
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
        female: 'Mỏ này vẫn chưa sắp xếp gì đâu… Bấm 「{button}」 chọn loại khoáng sản nhé.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Mỏ này vẫn chưa xếp khai thác đấy. Bấm 「{button}」 chọn loại khoáng sản là ta khởi công nhé.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Thiếu 「{item}」! Bấm 「Xem nguồn」, đủ liệu là làm!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô sơ chế này còn đang rảnh kìa! Mau bấm 「Chọn công thức」 chọn một món đi, đừng để bàn trống chứ!',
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
        idle: 'Mặt bàn ở ô chế tạo này còn trống đấy, chọn món trước nhé. Bấm 「Chọn công thức」 đi nào.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Thiếu 「{item}」 đấy. Bấm 「Xem nguồn」, đủ liệu là làm!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Muốn học nghề làm món nào đây? Ô chế tạo này đang trống đấy, bấm 「Chọn công thức」 chốt đi nào.',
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
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Mục tiếp theo là 「{name}」 đấy nha, mình làm xong rồi nhận việc sau nhé!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Ừm, việc kế tiếp là 「{name}」 đấy. Ta xem kỹ yêu cầu rồi bắt tay vào làm nhé.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Nếu định bàn giao, bạn ghé 「Bán trang trại」 xem điểm NC cao cấp dự kiến trước nhé, tính vòng sau thật kỹ rồi hãy quyết nha.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Ồ, muốn sang vòng mới rồi à? Vào 「Bán trang trại」 ngó thử điểm NC cao cấp dự kiến đi, trước khi chốt nhớ gọi tôi bàn nhé!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Chuồng trống kìa! Bấm 「Bắt đầu nuôi」 chọn giống bạn thích!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua trại chăn nuôi」, 「Chọn chỗ」 rồi 「Đặt」 nha!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có bé nào để nuôi hết nha! Qua trang Nghiên cứu thử vài lần, có cơ hội mở giống vật nuôi đấy!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Chuồng này đang trống, nuôi thêm được đấy. Bấm 「Bắt đầu nuôi」 chọn vật nuôi phù hợp nhé.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua trại chăn nuôi」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Hiện vẫn chưa có giống để nuôi đâu đấy. Qua trang Nghiên cứu thử vài lần xem, có cơ hội mở giống vật nuôi nhé.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Thửa ruộng này còn trống đấy. Bấm 「Gieo hạt」 chọn giống để gieo hạt rồi ngắm cây lớn dần nha.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua đất」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ruộng tốt bỏ trống phí lắm đấy! Bấm 「Gieo hạt」 chọn hạt rồi xuống giống ngay mới có thu chứ.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua đất」, 「Chọn chỗ」 kỹ rồi 「Đặt」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Mỏ vẫn còn trống đấy. Bấm 「Khai thác」 rồi chọn loại quặng nhé.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Bấm 「Mua mỏ」, 「Chọn chỗ」 rồi 「Đặt」 nhé.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Vẫn chưa có loại khoáng sản nào đâu. Sang trang Nghiên cứu thử vài lần nhé, có cơ hội mở khóa đấy.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Mỏ sẵn sàng cả rồi, chỉ còn chọn quặng thôi đấy. Bấm 「Khai thác」 chọn một loại trong danh sách nhé.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua mỏ」, 「Chọn chỗ」, xem kỹ rồi 「Đặt」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có quặng thì chưa mua được mỏ. Thử 「Nghiên cứu」 vài lần để mở nhé.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ao này cứ để tôi lo! Mau bấm 「Bắt đầu nuôi」 chọn giống cá rồi thả xuống luôn nào!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Thêm ao nào! Bấm 「Mua ao cá」, 「Chọn chỗ」 rồi 「Đặt」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có giống cá! Thử 「Nghiên cứu」 vài lần, mở rồi để tôi!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ao cá sẵn sàng hết rồi, chỉ chờ cá tới điểm danh thôi. Bấm 「Bắt đầu nuôi」 chọn cá thả vào nhé.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Bấm 「Mua ao cá」, 「Chọn chỗ」 ưng ý rồi 「Đặt」 thôi!',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Chưa có giống, ao đành chờ! Thử 「Nghiên cứu」 vài lần xem sao.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Thiếu 「{name}」! Bấm 「Xem nguồn」, đủ liệu là làm!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô sơ chế đang rảnh kìa! Mau bấm 「Chọn công thức」 chọn một món đi, đừng chần chừ nữa!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Mẻ này thiếu 「{name}」. Bấm 「Xem nguồn」 xem lấy ở đâu nhé.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ta chọn trước một công thức nhé. Bấm 「Chọn công thức」 chốt rồi cứ từng bước theo đó mà làm nha.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Còn thiếu 「{name}」. Bấm 「Xem nguồn」 rồi chuẩn bị nguyên liệu.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ô chế tạo còn trống. Bấm 「Chọn công thức」 rồi lo nguyên liệu nhé.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Thiếu 「{name}」 đấy. Bấm 「Xem nguồn」, đủ liệu là làm!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Muốn học tay nghề làm món nào đây? Bấm 「Chọn công thức」 đi, tôi sẽ dạy bắt đầu từ công thức ấy!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Chà, 「{name}」 hôm nay giảm giá rồi đấy. Định bán thì bấm 「Bán」, số lượng với tiền nong bạn tự ngắm cho kỹ nhé.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Haha, 「{name}」 hôm nay tăng giá rồi kìa! Muốn xuất hàng thì bấm 「Bán」, bán bao nhiêu tùy bạn quyết đấy.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'À, 「{name}」 hôm nay giá hơi thấp đấy. Nếu bạn muốn bán thì bấm 「Bán」 xem lại số lượng và giá nhé.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 hôm nay tăng giá rồi đấy, tôi vừa kiểm sổ xong. Bạn muốn bán thì bấm 「Bán」 là được nha.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Đủ điểm NC thường! Qua 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 xem nào!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Ừm, đủ điểm NC thường để nghiên cứu rồi đấy. Vào 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 nhé.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Chưa mở quầy! Xem 「Điều kiện mua bán」, đủ là mở thôi!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Muốn đi? Xem 「Điều kiện viễn hành」! Vòng này cần làm 10 loại nguyên liệu hoặc bán thành phẩm!",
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
        ready: 'Đơn của bạn tôi đếm sẵn rồi, không thiếu một món! Còn đứng ngẩn ra gì nữa, mau bấm 「Giao hàng」 đi nào!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Đơn mới kìa! Đủ hàng thì 「Giao ngay」, chưa đủ cứ 「Nhận đơn」 đi!',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Giờ hết đơn rồi đấy. Đừng đứng chờ lì trước quầy thế chứ, có đơn mới tôi tự bày ra thôi.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Đơn này gom đủ hàng rồi đấy. Bấm 「Giao hàng」 để hoàn tất trọn vẹn lời hẹn nhé.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Mời xem số lượng đơn mới. Đủ hàng thì 「Giao ngay」, chưa đủ thì 「Nhận đơn」 nhé.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Tạm thời chưa có ai gửi đơn cả. Đừng vội nhé, có đơn mới sẽ hiện ngay ở đây, lúc ấy bạn quay lại nha.',
      },
    },
  },
};

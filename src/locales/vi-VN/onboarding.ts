// 越南语，覆盖全部越南语标签（vi）。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Chào mừng bạn đến trang trại nha! Mình là Lộ Phi, quản lý nhiệm vụ, từ nay tụi mình cùng lo liệu nơi này nhé.',
      'Trồng lúa mì, xay bột rồi nướng bánh mì nhé. Bán bánh hay giao đơn là có vàng mua đất, nâng cấp rồi!',
      'Mình dán việc cần làm lên bảng rồi. Thấy biển 「Nhiệm vụ」 không? Qua xem nha!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Chào mừng bạn đến trang trại. Tôi là Duy Nặc, quản lý nhiệm vụ. Ta cùng bàn xem việc nào làm trước nhé.',
      'Ta trồng lúa mì, xay bột ở Xưởng sơ chế rồi nướng bánh ở Xưởng chế tạo. Bán hàng hay giao đơn lấy vàng mở rộng, nâng cấp nhé.',
      'Tôi đã xếp việc theo thứ tự. Mời bạn xem bảng có biển 「Nhiệm vụ」 trước nhé.',
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Robot Tuệ Tự trực tuyến. Khởi động chương trình hướng dẫn ca đêm.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Robot Cân Thước trực tuyến. Khởi động chương trình hướng dẫn ca đêm.',
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Đã tải quy trình. Trồng, sơ chế và làm hàng, rồi bán hoặc giao đơn để lấy vàng mở rộng và nâng cấp.',
      'Đã xác định bảng 「Nhiệm vụ」. Vui lòng đến đọc nhiệm vụ đầu tiên.',
    ],
  },
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Đây là danh sách nhiệm vụ! Cứ làm lần lượt các việc nhập môn nha, xong việc nào có thưởng việc ấy.',
      'Muốn ra ruộng, bấm 「Đến Ruộng」 trên thẻ. Chưa rõ bước nào cứ bấm 「？」 hỏi mình nha.',
      'Nào, tụi mình bắt tay vào việc đầu tiên thôi!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Đây là danh sách nhiệm vụ. Tôi đã xếp các nhiệm vụ nhập môn theo thứ tự. Xong mỗi việc, bạn sẽ nhận một phần thưởng.',
      'Ví dụ, bấm 「Đến Ruộng」 trên thẻ nhiệm vụ để ra ruộng. Chưa rõ cách làm thì bấm 「？」 hỏi tôi nhé.',
      'Vậy chúng ta bắt đầu từ nhiệm vụ đầu tiên nào.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Nhận đơn rồi bấm 「Lịch đơn」 xem cách xếp dây chuyền nha!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Nhận đơn, xem 「Lịch đơn」 rồi bấm 「Xác nhận lên lịch」 nhé.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Mỗi món giao 「Đơn thử thách」 lần đầu có viên nang thời không!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "「Đơn thử thách」 lần đầu mỗi món có thêm viên nang thời không.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Chọn tuyến, xếp hàng. Đoàn về nhớ 「Nhận thưởng」 nha!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Chọn tuyến rồi xếp hàng. Đoàn về, bấm 「Nhận thưởng」 nhé.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Ghé Thương nhân lưu động nhé! Mua hay bán đều tính.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mua hoặc bán một lần với Thương nhân lưu động là đủ.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Vào 「Giá thị trường」 ở Kho bán món còn hàng bên 「Tăng giá」 nha!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Xem 「Giá thị trường」 ở Kho. Bán món còn hàng mục 「Tăng giá」.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tặng đúng món người ta mong, thiện cảm tăng nhanh hơn đấy!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tặng quà tăng thiện cảm. Xem mong muốn rồi chọn quà nhé.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tặng quà rồi hôm sau nhận quà đáp lễ nha! Ai tăng đủ 300 thiện cảm hôm được tặng có thể gửi viên nang thời không đấy!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tặng quà rồi hôm sau nhận quà đáp lễ nhé. Ai tăng đủ 300 thiện cảm trong ngày được tặng có thể gửi viên nang thời không.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Dùng viên nang thời không 「Tăng tốc」 cả nhóm dây chuyền nha!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Chọn nhóm đang chạy, bấm 「Tăng tốc」 dùng viên nang thời không.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Thỉnh thoảng trên Bản đồ có hòm gỗ treo bóng bay trôi qua đấy, thấy thì chạm mở xem nhé, có quà nhỏ bên trong nha!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Trên Bản đồ đôi lúc có hòm bóng bay bay ngang qua đấy, bạn tiện tay chạm mở nhé, bên trong có quà nhỏ đấy.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Trồng lúa mì trước nha. Khi chín, lúa tự vào Kho, vừa hay để dành xay bột!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta trồng một vụ lúa mì trước nhé. Khi lúa chín và vào Kho là xong nhiệm vụ này.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thu lúa mì rồi, sang Xưởng sơ chế xay bột nha. Tụi mình cần bột để nướng bánh!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tiếp theo cần bột mì. Vào Xưởng sơ chế chọn công thức bột mì để xay lúa mì nhé.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bột có rồi, còn thiếu công thức bánh! Sang 「Nghiên cứu」 bấm 「Nghiên cứu 1 lần」 để học làm bánh mì quê nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Học công thức trước, nướng bánh sau nhé. Đủ 100 điểm NC thường, bấm 「Nghiên cứu 1 lần」 là mở được bánh mì quê.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nướng bánh thôi! Vào Xưởng chế tạo chọn công thức bánh mì quê. Bánh ra lò nhập Kho là bán được rồi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn bánh mì quê ở Xưởng chế tạo nhé. Mẻ này nướng xong vào Kho là ta có hàng giao đơn.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Xem số lượng và tiền công rồi nhận đơn nha. Đủ hàng thì bấm 「Giao hàng」, chưa nhận đơn thì bấm 「Giao ngay」!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Xem số lượng và tiền công trước nhé. Đã nhận đơn thì chờ đủ hàng rồi bấm 「Giao hàng」. Chưa nhận mà đủ hàng thì bấm 「Giao ngay」.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vào Kho 「Bán」 ít hàng nha. Giao đơn cũng tính đấy! Vàng kiếm được dùng để mua đất và nâng cấp.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bán một món trong Kho hoặc giao một đơn đều tính là xuất hàng. Ta dùng vàng kiếm được để mở rộng nhé.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thêm một thửa ruộng là thêm một phần thu hoạch mà! Sau này chỗ nào cũng cần nguyên liệu, mình sắm thêm từ sớm cho dư dả nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Thêm một thửa ruộng sẽ kéo sản lượng nguyên liệu lên rõ rệt đấy. Sau này nhu cầu còn tăng nhiều, mở sớm vẫn chắc ăn hơn nhé.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng cấp ruộng lên thì mỗi mẻ thu được nhiều hẳn nha! Thay vì chỉ lo mua thêm đất, tiện tay nâng cấp cũng hời lắm đấy.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ruộng lên cấp thì mỗi mẻ thu hoạch sẽ tăng thêm nhé. Kết hợp cùng việc mua đất mới cũng là cách nâng sản lượng rất hiệu quả đấy.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Muốn trồng mía không? Thử vào 「Nghiên cứu」 nha! Học làm bánh mì quê xong là đến lượt mía rồi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta mở thêm một cây trồng nhé. Học làm bánh mì quê rồi bấm 「Nghiên cứu 1 lần」 nữa là mở được mía.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Lần này trồng cây khác lúa mì nha! Ruộng trống thì bấm 「Gieo hạt」, muốn thay lúa mì thì bấm 「Đổi cây」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn một thửa trồng cây khác lúa mì, như mía nhé. Ruộng trống bấm 「Gieo hạt」, ruộng có lúa mì bấm 「Đổi cây」.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sợ xay hết lúa mì à? Mở chi tiết lúa mì, điền 「Lượng giữ lại」 rồi bấm 「Lưu」 nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Đặt 「Lượng giữ lại」 thì hai xưởng chỉ dùng phần dư. Chẳng hạn giữ lại ít lúa mì để khỏi xay hết thành bột.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Một ô sơ chế mỗi lần chỉ xoay được một mẻ thôi, thêm ô nữa là chạy song song hai món luôn, nhịp làm ăn mượt hẳn ra nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mỗi ô sơ chế làm một mẻ mỗi lần. Thêm một ô và chuẩn bị đủ nguyên liệu là làm được hai mẻ cùng lúc.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thêm ô chế tạo nữa nhé! Hai món có thể làm cùng lúc, khỏi chờ nhau!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Thêm một ô chế tạo nhé. Đủ nguyên liệu thì hai ô làm được hai mẻ cùng lúc.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng một ô sơ chế hay chế tạo lên cấp 2 nhé. Mẻ sau làm được nhiều hơn, nhớ lo thêm nguyên liệu nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nâng một ô sơ chế hoặc chế tạo lên cấp 2. Từ mẻ sau, mỗi mẻ cho nhiều hàng hơn và cần thêm nguyên liệu.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Trong tay có vài công thức thì đỡ phải làm mãi một món nha. Rảnh cứ nghiên cứu thêm mấy lần, góp dần cho đủ ba công thức nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta cần ba công thức hàng bán. Thử nghiên cứu thêm nhé, mỗi mặt hàng mới mở được tính thêm một loại.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng một thửa ruộng lên cấp 10 nha! Mỗi vụ thu được nhiều hơn, hai xưởng cũng có thêm nguyên liệu.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Thử nâng một thửa ruộng lên cấp mười xem nhé. Sản lượng mỗi mẻ tăng lên một khúc, áp lực cấp liệu cho hai xưởng sẽ nhẹ đi nhiều đấy.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Muốn thêm vài trang vào Danh mục à? Vào 「Nghiên cứu」 nhé! Mở món nào là ghi món ấy, ta gom đủ 20 loại trước nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Danh mục ghi các món đã mở khóa. Nếu chưa đủ 20 loại, ta vào 「Nghiên cứu」 thử thêm vài lần nhé.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ngoài chuyện đồng áng, mình còn nuôi thêm thú được nữa nha! Dựng thử một trại chăn nuôi để mở mảng mới này nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chăn nuôi là nguồn nguyên liệu mới của trang trại đấy. Ta xây trại chăn nuôi đầu tiên để mở tuyến này trước nhé.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ở trại bấm 「Bắt đầu nuôi」. Lứa đầu vào Kho là xong nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn giống ở trại. Lứa đầu cho sản phẩm vào Kho là xong.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mua thêm trại chăn nuôi để nuôi riêng hai giống nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mỗi trại nuôi một giống. Thêm trại là nuôi được cả hai.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng cấp trại cũng giống ruộng ấy, cấp càng cao mỗi mẻ thu càng nhiều nha. Trước hết nâng thử lên cấp năm nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Trại chăn nuôi cũng như ruộng, nâng cấp thì mỗi mẻ thu được nhiều hơn. Ta đặt mục tiêu nhỏ trước, nâng lên cấp năm nhé.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ta sơ chế thử nhé! Ví dụ, đánh trứng gà nguyên quả.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn công thức sơ chế chăn nuôi, như đánh trứng gà nguyên quả.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Làm trên cạn chưa đã, dưới nước cũng thu bộn đấy nha! Đào một ao cá cho mảng thủy sản xôm tụ lên nào.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mua một ao cá, chọn giống là bắt đầu nuôi được rồi.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bấm 「Bắt đầu nuôi」 ở ao chọn cá nhé! Nuôi xong cá tự vào Kho.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn giống trong ao nhé. Lứa cá đầu vào Kho là xong.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thêm ao nữa nha! Hai ao có thể nuôi hai giống cá cùng lúc.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mua thêm ao để nuôi hai lứa cùng lúc, chọn giống riêng nhé.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ao cá cũng cứ nâng cấp là mỗi mẻ thu nhiều hơn nha. Nào, mình nâng thử lên cấp năm xem sao!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nâng cấp ao cá cũng tăng sản lượng mỗi mẻ tương tự đấy, ta nâng chắc tay lên cấp năm trước nhé.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Qua Xưởng sơ chế làm món thủy sản như cá diếc xay nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn công thức sơ chế thủy sản, như xay cá diếc nhé.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Này, dưới lòng đất cũng giấu khối của quý đấy nha! Mở một cái mỏ là mảng khai khoáng có nguồn hàng ngay.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta mua mỏ trước nhé. Chọn loại quặng rồi khai thác.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bấm 「Khai thác」 chọn quặng. Xe đầu về Kho là xong!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn quặng rồi khai thác. Mẻ đầu vào Kho là xong nhé.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thêm mỏ để mình khai thác hai mẻ cùng lúc nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mua thêm mỏ nhé. Hai mỏ cùng chạy, mỗi mỏ chọn quặng riêng.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mỏ lên cấp thì mỗi mẻ đào ra cũng được nhiều quặng hơn nha. Trước mắt đẩy lên cấp năm nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cấp mỏ càng cao thì mỗi mẻ đào được càng nhiều quặng đấy. Ta nâng lên cấp năm xem hiệu quả trước nhé.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quặng vào Kho rồi! Qua Xưởng sơ chế làm thử một mẻ nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn công thức sơ chế khoáng sản, làm một mẻ là đủ.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sang Xưởng chế tạo chọn một món hàng kết hợp dùng nguyên liệu từ ít nhất hai ngành, làm thử một mẻ nhập kho nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn sang Xưởng chế tạo làm một món hàng kết hợp nhập kho nhé, lưu ý là nguyên liệu phải đến từ ít nhất hai ngành mới tính đấy.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Xem thẻ nhiệm vụ đã đủ giá trị sản xuất chưa nhé. Xong tuyến chính nhập môn là được 「Bán trang trại」. Nhớ xem vòng sau giữ gì!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta cần đủ giá trị sản xuất và số lần bán. Xong tuyến chính nhập môn, xem lợi ích và mục đặt lại trước khi 「Bán trang trại」.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cải tiến vĩnh viễn đổi bằng điểm NC cao cấp lời lắm nha, bán trang trại rồi vẫn còn nguyên đấy! Chọn thử một mục nâng xem nào.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cải tiến vĩnh viễn nâng bằng điểm NC cao cấp sẽ giữ nguyên qua các lượt, nâng sớm đỡ vất vả sớm nhé. Ta chọn một mục nâng cấp đầu tiên nào.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Lúc bạn vắng mặt trang trại vẫn chạy đều đấy nha, nâng Thời gian trông nom lên để tụi mình coi giùm bạn lâu hơn nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Khi bạn ngoại tuyến, trang trại vẫn tính sản xuất theo Thời gian trông nom đấy. Nâng mục này lên thì tụi mình trông hộ được lâu hơn nhé.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cần giống đã nhé! Thử 「Nghiên cứu」 vài lần, mở được giống vật nuôi là mua trại được!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Trước khi mua trại cần có giống. Thử 「Nghiên cứu」 vài lần để có cơ hội mở giống vật nuôi nhé.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có giống cá mới mua được ao! Vào 「Nghiên cứu」 thử vài lần xem mở được cá gì nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta thử 「Nghiên cứu」 trước nhé. Mở được giống cá thì mua được ao.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thử 「Nghiên cứu」 vài lần nhé! Mở được loại quặng là mua mỏ được rồi.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mua mỏ cần mở loại quặng trước. Vào 「Nghiên cứu」 thử vài lần để có cơ hội mở khóa nhé.',
    },
  },
};

// 越南语，覆盖全部越南语标签（vi）。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Chào mừng đến trang trại! Mình là Lộ Phi, quản lý nhiệm vụ. Mong được bạn giúp đỡ nhé.',
      'Ở đây mình trồng trọt, sơ chế rồi làm hàng, bán hoặc giao đơn kiếm vàng để mở rộng và nâng cấp.',
      'Mình dán việc cần làm lên bảng có biển gỗ 「Nhiệm vụ」 rồi. Bạn qua xem nhé!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Chào mừng bạn nhận việc. Tôi là Duy Nặc, phụ trách nhiệm vụ ở đây.',
      'Quy trình gồm trồng trọt, sơ chế và làm hàng, rồi bán hoặc giao đơn để lấy vàng mở rộng và nâng cấp.',
      'Tôi đã dán các nhiệm vụ lên bảng có biển 「Nhiệm vụ」. Hãy sang đó xem trước.',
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
      'Đây là danh sách nhiệm vụ. Cứ làm lần lượt từng nhiệm vụ tân thủ, xong việc nào có thưởng việc đó nhé.',
      'Chạm nút như 「Đến Ruộng」 trên thẻ để đi tới đó. Chưa rõ cách làm thì chạm 「？」 hỏi mình.',
      'Mình bắt đầu từ nhiệm vụ đầu tiên nhé!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Đây là danh sách nhiệm vụ. Hãy làm lần lượt các nhiệm vụ tân thủ. Mỗi nhiệm vụ hoàn thành đều có thưởng.',
      'Nút như 「Đến Ruộng」 trên thẻ sẽ đưa bạn đến đúng nơi. Chạm 「？」 nếu cần trợ giúp.',
      'Hãy bắt đầu từ nhiệm vụ đầu tiên.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Lên lịch để dành riêng dây chuyền cho đơn. Nhận đơn rồi nhấn 「Lên lịch sản xuất」 trên thẻ.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Muốn dây chuyền chỉ làm cho một đơn? Nhận đơn rồi nhấn 「Lên lịch sản xuất」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Đơn thử thách cần hàng chưa từng làm, thưởng cao. Lần đầu hoàn thành còn có viên nang thời không.",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Đơn thử thách cần hàng mới, thưởng hậu. Lần đầu xong còn có viên nang thời không.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Viễn hành chở hàng trong Kho đi xa, mang về vàng và điểm NC.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Chất hàng lên xe bán nơi xa, về nhận vàng và điểm NC.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Thương nhân lưu động bán hàng hiếm và mua đồ của bạn. Khi mở bán, thử giao dịch nhé.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Thương nhân lưu động mua lẫn bán. Đủ điều kiện rồi thì làm một vụ đi.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Giá trong Kho thay đổi mỗi ngày. Bán món tăng giá sẽ có lời hơn.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ngày nào cũng có món tăng giá. Bán món ấy là lời nhất.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tặng quà làm tăng thiện cảm. Càng thân, mọi người càng giúp được nhiều.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tặng quà tăng thiện cảm. Thiện cảm càng cao, nhân vật càng giúp nhiều.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hôm sau sẽ có quà đáp lễ. Tăng đủ 300 thiện cảm ngày tặng quà còn được viên nang thời không.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tặng hôm nay, mai nhận quà đáp lễ. Tăng đủ 300 thiện cảm hôm nay còn có viên nang thời không.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Viên nang thời không tua nhanh mọi cơ sở cùng loại. Hàng vẫn vào Kho như thường.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Viên nang tua nhanh cả một loại cơ sở. Hàng vẫn vào Kho.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Thỉnh thoảng có hòm gỗ treo bóng bay lướt qua Bản đồ. Trong đó có quà nhỏ.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Đôi khi có hòm bóng bay trên Bản đồ. Bên trong có chút quà.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mọi việc bắt đầu từ ruộng. Thu một mẻ lúa mì trước để có nguyên liệu sơ chế nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Trước hết, thu một mẻ lúa mì. Đây là nguyên liệu cho các bước sơ chế tiếp theo.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Xay lúa mì thành bột mì bán được giá hơn. Đây là công đoạn đầu ở Xưởng sơ chế.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sơ chế lúa mì thành bột mì để tăng giá trị. Đây là công đoạn đầu ở Xưởng sơ chế.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bột mì còn làm được nhiều thứ. Dùng điểm NC thường nghiên cứu một lần là học được công thức bánh mì quê đóng túi, rồi mới đem nướng nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sau bột mì là hàng hóa. Tốn điểm NC thường nghiên cứu một lần để mở công thức bánh mì quê đóng túi, sản xuất ở bước sau.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dùng bột mì làm bánh mì ở Xưởng chế tạo là có hàng bán được giá. Làm hết lượt này là quen ngay!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Làm bánh mì quê đóng túi từ bột mì ở Xưởng chế tạo. Lần này sẽ đi hết quy trình từ nguyên liệu đến hàng hóa.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Số lượng và thưởng chốt khi đơn xuất hiện. Bạn chọn đơn vừa sức rồi giao đủ hàng là được.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Số lượng và tiền thưởng cố định ngay khi đơn xuất hiện. Sau khi nhận, giao đủ số lượng yêu cầu.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bán hàng mới thu được vàng. Có vàng mới mở rộng và nâng cấp tiếp được.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bán hàng để thu vàng. Vàng là nguồn vốn để mở rộng và nâng cấp.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thêm ruộng là thêm thu hoạch. Sau này cần nhiều nguyên liệu hơn, chuẩn bị sớm nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mua thêm một ruộng để tăng sản lượng. Nhu cầu nguyên liệu sẽ tiếp tục tăng.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng cấp ruộng thì mỗi mẻ thu được nhiều hơn. Đây cũng là cách tăng sản lượng rất đáng làm.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nâng cấp ruộng để tăng sản lượng mỗi mẻ. Kết hợp với mua đất để tăng sản lượng.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Trồng mỗi lúa mì thì chẳng làm được bao nhiêu thứ. Nghiên cứu thêm một lần để mở mía, có thêm nguyên liệu nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hiện chỉ có lúa mì. Nghiên cứu thêm một lần để mở mía, tăng thêm một loại nguyên liệu.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có mía rồi, trồng thử ở một ruộng nhé. Thêm nguyên liệu thì làm được thêm hàng.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sau khi mở khóa mía, hãy gieo trồng. Có thêm nguyên liệu thì có thể làm thêm mặt hàng.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đặt lượng giữ lại để Xưởng sơ chế và Xưởng chế tạo không tự dùng hết hàng. Ví dụ giữ lại lúa mì để không xay hết thành bột nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Khi tự khởi động, Xưởng sơ chế và Xưởng chế tạo sẽ chừa lượng giữ lại. Có thể để dành lúa mì khỏi bị xay hết thành bột.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mỗi ô sơ chế chỉ chạy một mẻ. Thêm một ô là làm được hai thứ cùng lúc.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mỗi ô sơ chế chỉ chạy một mẻ. Thêm ô thứ hai để chạy song song.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ô chế tạo cũng vậy. Thêm một ô để làm hai mặt hàng cùng lúc và giao hàng kịp hơn.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Thêm ô chế tạo thứ hai để sản xuất hai mặt hàng cùng lúc.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng cấp ô thì mỗi mẻ dùng thêm nguyên liệu và làm thêm hàng. Có hiệu lực từ mẻ sau nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Từ mẻ tiếp theo, ô đã nâng cấp dùng thêm nguyên liệu và tăng sản lượng tương ứng.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có thêm công thức thì đỡ phải làm mãi một món. Nghiên cứu thêm vài lần, dần gom đủ ba công thức nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tích lũy đủ ba công thức hàng hóa rút được từ nghiên cứu để có thêm lựa chọn sản xuất.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ruộng lên cấp mười sẽ thu được nhiều hơn hẳn, hai xưởng cũng có thêm nguyên liệu.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nâng một ruộng đến cấp mười. Sản lượng mỗi mẻ tăng rõ, giúp cung ứng cả hai xưởng.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Danh mục ghi những mục bạn đã mở khóa. Đủ hai mươi mục thì trang trại có thêm nhiều đường làm ăn.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Danh mục đếm các mục đã mở khóa. Thu thập đủ hai mươi loại để dùng thêm mặt hàng.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ngoài trồng cây còn có thể nuôi con. Xây trại đầu tiên để bắt đầu chăn nuôi nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chăn nuôi là một nguồn nguyên liệu mới. Hãy xây trại chăn nuôi đầu tiên.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có trại rồi thì đợi xuất ra sản phẩm đầu tiên. Nhập kho mới tính nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cần có sản lượng thực tế. Nhiệm vụ hoàn thành khi sản phẩm chăn nuôi đầu tiên vào kho.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mỗi trại chỉ nuôi được một giống. Xây thêm một trại để có thêm nguyên liệu nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mỗi trại chỉ nuôi một giống cùng lúc. Xây trại thứ hai để tăng sản lượng và chủng loại.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Trại cũng giống ruộng, cấp càng cao mỗi mẻ càng nhiều. Nâng lên cấp năm thử nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cấp trại càng cao thì sản lượng mỗi mẻ càng lớn. Mục tiêu là cấp năm.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sơ chế sản phẩm chăn nuôi bán được giá hơn. Đem một phần vào Xưởng sơ chế nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sơ chế một bán thành phẩm chăn nuôi ở Xưởng sơ chế để tăng giá trị.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dưới nước cũng có thu hoạch. Xây một ao cá để bắt đầu nuôi thủy sản nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Thủy sản là nguồn nguyên liệu khác. Hãy xây ao cá đầu tiên.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ao cá xây xong rồi! Đợi cá đầu tiên lớn và vào kho nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cần có sản lượng thực tế. Nhiệm vụ hoàn thành khi cá đầu tiên vào kho.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Thêm một ao để thu được nhiều cá và nuôi được thêm giống nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Xây ao thứ hai để tăng sản lượng và chủng loại thủy sản.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cấp ao càng cao thì mỗi mẻ càng nhiều cá. Nâng lên cấp năm thử nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cấp ao càng cao thì sản lượng mỗi mẻ càng lớn. Mục tiêu là cấp năm.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đem cá vào Xưởng sơ chế để làm món giá trị hơn. Thử sơ chế một phần nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sơ chế một bán thành phẩm thủy sản ở Xưởng sơ chế để tăng giá trị.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dưới đất cũng có của quý. Xây mỏ để có thêm nguồn khoáng sản nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Khai khoáng là nguồn nguyên liệu thứ tư. Hãy xây mỏ đầu tiên.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có mỏ rồi, đợi xe chở mẻ khoáng sản đầu tiên nhập kho nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cần có sản lượng thực tế. Nhiệm vụ hoàn thành khi mẻ khoáng sản đầu tiên vào kho.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đào thêm một mỏ để có nhiều khoáng sản và thêm chủng loại nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Xây mỏ thứ hai để tăng sản lượng và chủng loại khoáng sản.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng cấp mỏ để khai thác thêm mỗi mẻ. Lên cấp năm trước nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cấp mỏ càng cao thì sản lượng mỗi mẻ càng lớn. Mục tiêu là cấp năm.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quặng phải qua Xưởng sơ chế mới dùng để làm hàng sau này. Thử làm một phần nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sơ chế một bán thành phẩm khai khoáng ở Xưởng sơ chế để dùng cho sản xuất tiếp theo.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Làm và nhập kho một món hàng kết hợp ở Xưởng chế tạo nhé. Công thức dùng nguyên liệu từ ít nhất hai ngành.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Làm và nhập kho một món hàng kết hợp ở Xưởng chế tạo. Công thức cần nguyên liệu từ ít nhất hai ngành.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đủ giá trị sản xuất thì có thể bán trang trại lấy điểm NC cao cấp. Lượt mới sẽ khởi đầu nhanh hơn nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Khi tổng giá trị sản xuất đạt mốc, hãy Bán trang trại. Dùng điểm NC cao cấp nhận được để mua cải tiến vĩnh viễn qua các lượt.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Điểm NC cao cấp đổi được cải tiến vĩnh viễn, bán trang trại rồi vẫn giữ. Thử nâng một mục nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Dùng điểm NC cao cấp nâng công nghệ vĩnh viễn qua các lượt. Hãy nâng một cấp.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Trang trại vẫn chạy khi bạn vắng mặt. Tăng Thời gian trông nom để trang trại hoạt động lâu hơn nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sản xuất ngoại tuyến tính theo Thời gian trông nom. Nâng cấp để kéo dài thời gian được tính.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có giống để nuôi mới mua được trại chăn nuôi. Sang trang Nghiên cứu thử vài lần, có cơ hội mở giống vật nuôi, mở rồi là nuôi được ngay nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Giống vật nuôi mở bằng nghiên cứu, chưa mở thì chưa mua được trại chăn nuôi. Sang trang Nghiên cứu thử vài lần, có cơ hội mở.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có giống cá để nuôi mới mua được ao cá. Sang trang Nghiên cứu thử vài lần, có cơ hội mở giống cá, mở rồi là nuôi được ngay nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Giống cá mở bằng nghiên cứu, chưa mở thì chưa mua được ao cá. Sang trang Nghiên cứu thử vài lần, có cơ hội mở.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có loại khoáng sản để đào mới mua được mỏ. Sang trang Nghiên cứu thử vài lần, có cơ hội mở loại khoáng sản, mở rồi là khai thác được ngay nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Loại khoáng sản mở bằng nghiên cứu, chưa mở thì chưa mua được mỏ. Sang trang Nghiên cứu thử vài lần, có cơ hội mở.',
    },
  },
};

// 越南语，覆盖全部越南语标签（vi）。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Chào mừng bạn đến trang trại nha! Mình là Lộ Phi, quản lý nhiệm vụ, từ nay tụi mình cùng lo liệu nơi này nhé.',
      'Thực ra ở đây dễ quen lắm — trồng trọt, sơ chế rồi làm hàng đem bán hay giao đơn kiếm vàng, rồi mở rộng nâng cấp dần lên thôi à.',
      'Việc cần làm mình dán sẵn trên bảng có biển gỗ 「Nhiệm vụ」 rồi đấy. Đi nào, tụi mình sang ngó thử nhé!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Chào mừng bạn đến trang trại, tôi là Duy Nặc, quản lý nhiệm vụ. Từ nay việc sắp xếp cứ để tôi hỗ trợ bạn nhé.',
      'Thực ra đường đi nước bước ở đây rất rõ ràng đấy: trồng thu nguyên liệu, sơ chế làm hàng, bán hoặc giao đơn kiếm vàng rồi nâng cấp dần.',
      'Các việc cần làm tôi đã xếp thứ tự lên bảng biển gỗ 「Nhiệm vụ」 rồi. Phiền bạn qua xem trước một lượt nhé.',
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
      'Này, đây là danh sách nhiệm vụ đấy! Việc tân thủ cứ làm lần lượt từng món, đừng vội nha, xong việc nào có thưởng việc ấy ngay.',
      'Chạm nút như 「Đến Ruộng」 trên thẻ là tới thẳng nơi luôn; còn chỗ nào chưa rõ cứ bấm 「？」 hỏi mình nha.',
      'Nào, tụi mình bắt tay vào việc đầu tiên thôi!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Ừm, đây là danh sách nhiệm vụ đấy. Việc tân thủ tôi đã xếp sẵn thứ tự rồi, cứ làm xong từng việc là có thưởng ngay nhé.',
      'Chạm nút như 「Đến Ruộng」 trên thẻ sẽ đưa bạn tới đúng chỗ; nếu còn phân vân cách làm thì cứ bấm 「？」 hỏi tôi nhé.',
      'Vậy chúng ta bắt đầu từ nhiệm vụ đầu tiên nào.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Lịch đơn giúp dây chuyền chạy riêng cho đơn đấy, nhận đơn rồi bấm 「Lịch đơn」 trên thẻ nhé!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Lịch đơn sẽ dành riêng dây chuyền phục vụ đơn ấy nhé, nhận đơn rồi bấm 「Lịch đơn」 trên thẻ là được.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Đơn thử thách đòi món bạn chưa làm bao giờ, thưởng hời lắm nha, lần đầu xong còn tặng viên nang thời không đấy!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Đơn thử thách cần mặt hàng mới, tiền thưởng rất khá nhé, lần đầu hoàn thành còn có viên nang thời không nữa.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Viễn hành là chất hàng trong Kho lên xe chở đi xa bán, về mang theo cả vàng lẫn điểm NC đấy nha!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Viễn hành là chở hàng trong Kho đi bán ở nơi xa, khi về sẽ mang theo vàng và điểm NC đấy.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Chỗ Thương nhân lưu động có đồ hiếm, lại thu mua hàng của mình nữa, lúc mở quầy nhớ ghé làm một chuyến nhé!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Thương nhân lưu động vừa bán hàng hiếm vừa mua đồ của ta đấy, đủ điều kiện mở quầy thì ghé giao dịch một lượt nhé.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Giá trong Kho đổi mỗi ngày đấy, cứ lựa món đang tăng giá mà bán là lời thêm được khối nha!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Giá Kho thay đổi hằng ngày nhé, bạn để ý các món đang tăng giá rồi chọn bán lúc ấy là lợi nhất đấy.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tặng quà giúp tăng thiện cảm đấy nha, mọi người thân với bạn hơn thì lúc thường cũng giúp nhiều hơn nữa!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tặng quà cho mọi người sẽ tăng thiện cảm nhé, thân thiết hơn rồi thì ai cũng hỗ trợ bạn được nhiều hơn đấy.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hôm nay bạn tặng quà cho ai thì mai người ấy sẽ mang quà đáp lễ sang nhé! Nếu hôm nay thiện cảm của họ tăng ít nhất 300 điểm thì quà còn kèm viên nang thời không nữa!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Người nhận quà hôm nay sẽ mang quà đáp lễ vào ngày mai nhé. Nếu hôm nay thiện cảm của họ tăng ít nhất 300 điểm thì quà sẽ kèm cả viên nang thời không đấy.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Viên nang thời không tua nhanh cả loạt cơ sở cùng loại luôn đấy, đỡ tốn công mà hàng vẫn nhập Kho đủ nhé!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dùng viên nang thời không sẽ tua nhanh đồng loạt một loại cơ sở nhé, sản lượng vẫn tính và nhập Kho bình thường.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Thỉnh thoảng trên Bản đồ có hòm gỗ treo bóng bay trôi qua đấy, thấy thì chạm mở xem nhé, có quà nhỏ bên trong nha!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Trên Bản đồ đôi lúc có hòm bóng bay bay ngang qua đấy, bạn tiện tay chạm mở nhé, bên trong có quà nhỏ đấy.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vạn sự khởi đầu từ đồng ruộng mà! Tụi mình thu một mẻ lúa mì trước nha, có nó thì mấy bước sơ chế sau mới có đồ làm.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta bắt đầu từ việc căn bản nhất trước nhé — ra ruộng thu một mẻ lúa mì, về sau nhiều khâu sơ chế đều cần đến nó đấy.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Xay lúa mì thành bột mì là giá trị nhảy vọt ngay đấy! Đây cũng là công đoạn đầu tiên ở Xưởng sơ chế nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tiếp theo ta đem lúa mì đi xay thành bột mì nhé. Nguyên liệu qua Xưởng sơ chế mới tăng giá trị, đây là khâu đầu tiên đấy.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bột mì còn làm được món xịn hơn nữa nha! Tốn chút điểm NC thường nghiên cứu một lần là học ngay công thức bánh mì quê đóng túi rồi.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Có bột mì rồi ta bắt đầu làm hàng hóa nhé. Dùng điểm NC thường nghiên cứu một lần để mở công thức bánh mì quê đóng túi, rồi bước sau đem nướng.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đem bột mì vào Xưởng chế tạo làm bánh mì quê đóng túi là có hàng bán được giá ngay! Chạy trọn một vòng là quen tay liền à.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vào Xưởng chế tạo dùng bột mì nướng bánh mì quê đóng túi nhé. Đi trọn một vòng từ ruộng đến thành phẩm là bạn sẽ nắm chắc ngay thôi.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Số lượng với tiền thưởng của đơn là chốt cứng ngay từ đầu luôn đấy! Lựa đơn vừa tay nhận rồi giao đủ hàng là chắc ăn nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nói mới nhớ, số lượng và thưởng của đơn cố định ngay khi lên bảng đấy. Bạn chọn đơn hợp lý rồi giao đủ là xong nhé.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hàng cất mãi đâu tự đẻ ra tiền, đem bán mới thành vàng được chứ! Xoay được vốn rồi thì mở rộng nâng cấp mới trơn tru nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hàng bán ra mới đổi thành vàng được đấy. Vốn liếng để mở rộng và nâng cấp trang trại về sau phần lớn đều xoay từ đây cả.',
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
      female: 'Chỉ có mỗi lúa mì thì làm được ít món quá à. Mình đi nghiên cứu thêm lần nữa mở khóa mía nha, có thêm nguồn nguyên liệu cho rộng đường!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hiện tại ta mới có mỗi lúa mì thôi nhé. Đi nghiên cứu thêm một lần để mở khóa mía nào, vậy là có thêm một loại nguyên liệu mới rồi.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mở được mía rồi thì tranh thủ dành một thửa ruộng trồng ngay nhé! Thêm nguyên liệu là danh sách hàng làm được cũng dày lên liền à.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mía mở khóa rồi, ta cần chọn một thửa ruộng để trồng thực tế nhé. Có thêm nguyên liệu thì mặt hàng làm ra về sau cũng phong phú hơn đấy.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Món nào muốn chừa lại thì đặt lượng giữ lại nhé, hai xưởng tự chạy sẽ né phần đó ra. Như chừa ít lúa mì cho khỏi xay sạch thành bột đấy!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Đặt lượng giữ lại cho món cần chừa thì hai xưởng lúc tự chạy sẽ tránh phần tồn kho ấy ra nhé. Ví dụ chừa ít lúa mì khỏi bị xay hết thành bột.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Một ô sơ chế mỗi lần chỉ xoay được một mẻ thôi, thêm ô nữa là chạy song song hai món luôn, nhịp làm ăn mượt hẳn ra nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Một ô sơ chế mỗi lúc chỉ chạy được một mẻ thôi nhé. Thêm thành hai ô là sơ chế song song được rồi, sắp xếp cũng thảnh thơi hơn nhiều.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ô chế tạo cũng y chang vậy đấy, thêm một ô là làm cùng lúc hai mặt hàng, xuất hàng kiểu gì cũng kịp nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ô chế tạo cũng tương tự nhé. Tăng lên hai ô là làm đồng thời hai mặt hàng, tốc độ xoay vòng sẽ nhanh hơn hẳn đấy.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng cấp ô thì mỗi mẻ tốn thêm nguyên liệu mà ra hàng cũng nhiều hơn nha! Nhớ nhé, từ mẻ kế tiếp mới bắt đầu tính đấy.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sau khi nâng cấp ô, lượng nguyên liệu vào và hàng ra mỗi mẻ đều tăng theo nhé, nhưng từ mẻ sau mới có hiệu lực, bạn lưu ý nha.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Trong tay có vài công thức thì đỡ phải làm mãi một món nha. Rảnh cứ nghiên cứu thêm mấy lần, góp dần cho đủ ba công thức nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta tranh thủ nghiên cứu gom thêm công thức hàng hóa, trước mắt đủ ba món nhé. Chủng loại phong phú thì xếp lịch cũng dễ xoay xở hơn đấy.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đẩy ruộng lên cấp mười là mỗi mẻ thu hoạch khác bọt liền đấy, hai xưởng bên kia cũng đỡ lo thiếu nguyên liệu hơn nhiều nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Thử nâng một thửa ruộng lên cấp mười xem nhé. Sản lượng mỗi mẻ tăng lên một khúc, áp lực cấp liệu cho hai xưởng sẽ nhẹ đi nhiều đấy.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Danh mục ghi lại hết mấy món xịn bạn đã mở đấy nha. Gom đủ hai mươi loại là trang trại mình rộng đường làm ăn lắm rồi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Danh mục tự động lưu lại mọi món đã mở khóa nhé. Thu thập đủ hai mươi loại thì hàng hóa trang trại điều phối được sẽ dồi dào hơn hẳn.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ngoài chuyện đồng áng, mình còn nuôi thêm thú được nữa nha! Dựng thử một trại chăn nuôi để mở mảng mới này nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chăn nuôi là nguồn nguyên liệu mới của trang trại đấy. Ta xây trại chăn nuôi đầu tiên để mở tuyến này trước nhé.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dựng xong trại rồi thì đợi ra mẻ sản phẩm chăn nuôi đầu tiên nha, nhớ là vào kho rồi mới tính đấy!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Xây trại xong phải để nó vận hành đã nhé, đợi phần sản phẩm chăn nuôi đầu tiên nhập kho trót lọt là xong việc này rồi.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mỗi trại cùng lúc chỉ nuôi được một giống thôi à. Xây thêm trại nữa là bên chăn nuôi có thêm món mới liền nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mỗi trại chăn nuôi cùng lúc chỉ nuôi một giống thôi nhé. Thêm trại thứ hai là cả sản lượng lẫn chủng loại đều mở rộng được rồi.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng cấp trại cũng giống ruộng ấy, cấp càng cao mỗi mẻ thu càng nhiều nha. Trước hết nâng thử lên cấp năm nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Trại chăn nuôi cũng như ruộng, nâng cấp thì mỗi mẻ thu được nhiều hơn. Ta đặt mục tiêu nhỏ trước, nâng lên cấp năm nhé.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đồ chăn nuôi bán thẳng đâu có giá bằng đem sơ chế đâu nha! Mang một mẻ vào Xưởng sơ chế làm thử xem nào.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nguyên liệu chăn nuôi qua sơ chế mới bán được giá cao hơn đấy. Phiền bạn qua Xưởng sơ chế làm một bán thành phẩm chăn nuôi nhé.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Làm trên cạn chưa đã, dưới nước cũng thu bộn đấy nha! Đào một ao cá cho mảng thủy sản xôm tụ lên nào.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Thủy sản cũng là một nhánh nguyên liệu quan trọng đấy. Ta xây ao cá đầu tiên để dựng mảng này lên trước nhé.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ao cá xong xuôi rồi đấy, kiên nhẫn chờ chút để thu con cá đầu tiên vào kho nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ao cá dựng xong là thả nuôi được rồi nhé, đợi con cá đầu tiên lớn và nhập kho là hoàn thành mục này thôi.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Đào thêm cái ao nữa đi nào, vậy là cả sản lượng lẫn giống cá đều tăng thêm được khối đấy!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta xây thêm ao cá thứ hai nhé, cả sản lượng lẫn số giống thủy sản nuôi được đều sẽ rộng rãi hơn nhiều đấy.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ao cá cũng cứ nâng cấp là mỗi mẻ thu nhiều hơn nha. Nào, mình nâng thử lên cấp năm xem sao!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nâng cấp ao cá cũng tăng sản lượng mỗi mẻ tương tự đấy, ta nâng chắc tay lên cấp năm trước nhé.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cá đem qua Xưởng sơ chế xử lý một chút là thành món đáng giá ngay! Làm thử một mẻ trước nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nguyên liệu thủy sản cũng cần sơ chế mới được giá hơn nhé. Bạn qua Xưởng sơ chế làm trước một bán thành phẩm thủy sản nào.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Này, dưới lòng đất cũng giấu khối của quý đấy nha! Mở một cái mỏ là mảng khai khoáng có nguồn hàng ngay.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Khai khoáng là tuyến nguyên liệu thứ tư của chúng ta đấy. Xây mỏ đầu tiên để nối luôn nhánh dưới lòng đất này nhé.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mỏ dựng xong hết rồi đấy, chờ xe chở mẻ khoáng sản đầu tiên êm xuôi vào kho thôi nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mỏ dựng xong là bắt đầu đào được rồi, đợi mẻ khoáng sản đầu tiên nhập kho suôn sẻ là coi như xong nhé.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mở thêm một mỏ nữa đi nào, vậy là cả lượng lẫn loại khoáng sản đều tăng lên vù vù nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Xây thêm một mỏ nữa thì cả sản lượng quặng lẫn chủng loại khai thác được đều mở rộng ra thêm đấy.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mỏ lên cấp thì mỗi mẻ đào ra cũng được nhiều quặng hơn nha. Trước mắt đẩy lên cấp năm nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cấp mỏ càng cao thì mỗi mẻ đào được càng nhiều quặng đấy. Ta nâng lên cấp năm xem hiệu quả trước nhé.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Quặng cũng phải qua Xưởng sơ chế trước thì mấy món hàng sau mới dùng được mà. Làm thử một mẻ nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Quặng cũng cần sơ chế trước mới dùng cho khâu sau được nhé, bạn qua Xưởng sơ chế làm một bán thành phẩm khai khoáng nào.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sang Xưởng chế tạo chọn một món hàng kết hợp dùng nguyên liệu từ ít nhất hai ngành, làm thử một mẻ nhập kho nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn sang Xưởng chế tạo làm một món hàng kết hợp nhập kho nhé, lưu ý là nguyên liệu phải đến từ ít nhất hai ngành mới tính đấy.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Lượt này gom đủ giá trị sản xuất là bàn giao trang trại đổi điểm NC cao cấp được rồi nha! Lượt sau khởi đầu nhanh hơn nhiều lắm đấy.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tổng giá trị sản xuất đạt mốc là bán trang trại được rồi nhé. Điểm NC cao cấp đổi về dùng nâng cải tiến vĩnh viễn, giữ qua mọi lượt luôn đấy.',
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
      female: 'Ấy, phải có giống vật nuôi mới mua được trại chăn nuôi nha! Sang trang Nghiên cứu thử vài lần có cơ hội mở, mở rồi là nuôi ngay thôi.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Giống vật nuôi phải mở qua nghiên cứu trước, chưa mở thì tạm chưa mua được trại chăn nuôi nhé. Sang trang Nghiên cứu thử vài lần xem sao.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ao cá cũng phải có giống cá mới mua được nha! Sang trang Nghiên cứu thử vài lần có cơ hội mở giống cá, xong là thả nuôi liền.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Phải nghiên cứu mở được giống cá trước mới mua ao cá được nhé. Bạn sang trang Nghiên cứu thử vài lần, có cơ hội mở đấy.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mỏ cũng cần có loại khoáng sản mới mua được nhé! Sang trang Nghiên cứu thử vài lần có cơ hội mở, tới lúc đó đào rôm rả luôn.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Loại khoáng sản cũng phải mở bằng nghiên cứu, chưa mở thì tạm chưa mua được mỏ đâu. Sang trang Nghiên cứu thử vài lần nhé.',
    },
  },
};

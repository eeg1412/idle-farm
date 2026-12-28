// 越南语，覆盖全部越南语标签（vi）。
export default {
  profileWelcome: {
    // 用途：首次打开庄园资料设定弹窗顶层叠放的欢迎语，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Chào mừng bạn đến Trang Trại Nhàn Rỗi! Mình là Lộ Phi, quản lý nhiệm vụ. Từ nay tụi mình cùng lo cho trang trại nhé.',
      'Trước khi bắt đầu, bạn điền tên và chọn ngoại hình ở bảng 「Hồ sơ trang trại」 trước mắt nha.',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Chào mừng bạn đến Trang Trại Nhàn Rỗi. Tôi là Duy Nặc, quản lý nhiệm vụ. Ta cùng bàn xem việc nào làm trước nhé.',
      'Trước khi khởi đầu, bạn hãy điền tên và chọn ngoại hình trong bảng 「Hồ sơ trang trại」 trước mặt.',
    ],
  },
  // 新庄园开场的继承询问，只在支持云存档的版本出现，接在 profileWelcome 第一句（代工机为 robotProfileWelcome.greeting）之后。
  // robot 为夜班代工机播报。「同步码」与 cloudSave.code.title 用词一致。
  inherit: {
    // 用途：询问气泡台词下方左键，作为新玩家继续开场（两键并排，每键文字区约 122px，15px 字，单行，超宽等比缩小）｜上限：全角 8／半角 14
    newPlayer: 'Người chơi mới',
    // 用途：询问气泡台词下方右键，打开同步码输入框（尺寸同左键）｜上限：全角 8／半角 14
    inherit: 'Lấy bản lưu cũ',
    ask: {
      // 用途：询问玩家是否已有庄园（女声，头顶气泡，下方有两个按钮，「」内与两个按钮逐字一致）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bạn mới đến lần đầu à? Vậy chọn 「Người chơi mới」 nha. Nếu đã có trang trại rồi thì chọn 「Lấy bản lưu cũ」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Nếu bạn đến đây lần đầu, hãy chọn 「Người chơi mới」. Nếu đã có trang trại, hãy chọn 「Lấy bản lưu cũ」.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Truy vấn: đã có trang trại chưa? Có: 「Lấy bản lưu cũ」. Chưa: 「Người chơi mới」.',
    },
    done: {
      // 用途：继承存档成功、新庄园显示后，确认已经继承（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mừng bạn trở lại! Trang trại của bạn về tới đây rồi, tiến độ lưu trên đám mây lần trước vẫn còn đủ nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mừng bạn trở lại. Đã lấy xong bản lưu. Tôi đã kiểm tra, tiến độ lưu trên đám mây lần trước vẫn đầy đủ.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Đã lấy xong bản lưu trên đám mây. Chào mừng trở lại.',
    },
    failed: {
      notFound: {
        // 用途：同步码没有对应的云存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Ôi, mình không tìm thấy trang trại nào khớp với mã đồng bộ này. Bạn xem lại có chép nhầm chỗ nào không nhé.',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Tôi không tìm thấy trang trại ứng với mã đồng bộ này. Có thể có ký tự chép nhầm, bạn kiểm tra lại giúp tôi.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Không tìm thấy trang trại tương ứng. Vui lòng kiểm tra mã đồng bộ.',
      },
      network: {
        // 用途：断网、超时或请求失败，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Mình không vào được mạng nên chưa lấy được trang trại của bạn. Bạn xem lại mạng rồi tụi mình thử lại nha.',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Chưa có kết nối mạng nên tôi chưa lấy được trang trại của bạn. Bạn kiểm tra mạng rồi ta thử lại.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Kết nối mạng thất bại. Vui lòng kiểm tra mạng rồi thử lại.',
      },
      outdated: {
        // 用途：本机游戏版本低于云端存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Trang trại của bạn lưu ở phiên bản mới, còn đây vẫn là bản cũ. Bạn tải lại trang này rồi lấy trang trại về nhé.',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Trang trại của bạn được lưu ở phiên bản mới hơn, còn đây vẫn là bản cũ. Phiền bạn tải lại trang này rồi thử lại.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Phiên bản trò chơi quá cũ. Vui lòng tải lại trang này rồi thử lại.',
      },
      unavailable: {
        // 用途：云端停用、繁忙或存档无法读取，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Lúc này mình chưa lấy được trang trại của bạn từ đám mây. Đừng vội, lát nữa tụi mình thử lại nhé.',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Tạm thời tôi chưa lấy được trang trại của bạn từ đám mây. Lát nữa ta thử lại.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Tạm thời không đọc được trang trại trên đám mây. Vui lòng thử lại sau.',
      },
    },
  },
  robotProfileWelcome: {
    greeting: {
      // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Robot ca đêm Tuệ Tự trực tuyến. Chào mừng kết nối tới Trang Trại Nhàn Rỗi.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Robot ca đêm Cân Thước trực tuyến. Chào mừng kết nối tới Trang Trại Nhàn Rỗi.',
    },
    // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第二句，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Cần nhập 「Hồ sơ trang trại」 trước khi khởi tạo. Vui lòng thiết lập tên và ngoại hình chủ trang trại trước.',
    ],
  },
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Tuyệt quá, hồ sơ trang trại đã lưu xong rồi! Giờ tụi mình chính thức bắt tay vào việc thôi.',
      'Ta trồng lúa mì, xay bột rồi nướng bánh mì. Bán bánh hay giao đơn là có vàng mua đất, nâng cấp rồi!',
      'Bạn thấy biển 「Nhiệm vụ」 không? Mình dán việc cần làm lên bảng ở đó rồi. Ta qua xem nào!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Hồ sơ trang trại đã được lưu. Giờ ta vào việc chính và bắt đầu quản lý trang trại.',
      'Ta trồng lúa mì, xay bột ở Xưởng sơ chế rồi nướng bánh ở Xưởng chế tạo. Bán hàng, giao đơn lấy vàng mở rộng và nâng cấp.',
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
  // 用途：夜班代工机完成庄园资料录入后的承接开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
  robotPostProfile: [
    'Đã lưu hồ sơ trang trại. Đã tải quy trình: trồng, sơ chế, làm hàng rồi bán hoặc giao đơn để lấy vàng mở rộng và nâng cấp.',
    'Đã xác định bảng 「Nhiệm vụ」. Vui lòng đến đọc nhiệm vụ đầu tiên.',
  ],
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Đây là danh sách nhiệm vụ! Bạn cứ làm lần lượt các việc nhập môn, xong việc nào có thưởng việc ấy.',
      'Muốn ra ruộng, bấm 「Đến Ruộng」 trên thẻ. Chưa rõ bước nào cứ bấm 「？」 hỏi mình nha.',
      'Nào, tụi mình bắt tay vào việc đầu tiên thôi!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Đây là danh sách nhiệm vụ. Tôi đã xếp các nhiệm vụ nhập môn theo thứ tự. Xong mỗi việc, bạn sẽ nhận một phần thưởng.',
      'Trên thẻ đầu tiên, bạn bấm 「Đến Ruộng」 để ra ruộng. Nếu tôi nói chưa rõ, bạn có thể bấm 「？」 hỏi lại.',
      'Vậy chúng ta bắt đầu từ nhiệm vụ đầu tiên nào.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Nhận đơn, xem 「Lịch đơn」. Ưng thì bấm 「Xác nhận lên lịch」.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Nhận đơn, xem kỹ 「Lịch đơn」 rồi bấm 「Xác nhận lên lịch」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: 'Bạn giao 「Đơn thử thách」 sẽ nhận cùng lúc điểm NC thường và xu bạch kim, lời lắm đấy!',
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: 'Khi bạn giao 「Đơn thử thách」, ngoài vàng ra bạn còn nhận thêm điểm NC thường và xu bạch kim.',
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Chọn tuyến, chất hàng. Đoàn về, bạn bấm 「Nhận thưởng」 nhé!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Ta chọn tuyến, chất hàng. Đoàn về, bấm 「Nhận thưởng」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Ghé Thương nhân lưu động nhé! Mua hay bán đều tính.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mua hoặc bán một lần với Thương nhân lưu động là đủ.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Ở Kho, xem 「Giá thị trường」. Bán hàng 「Tăng giá」 lời hơn!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mở 「Giá thị trường」 ở Kho, bán món sẵn có mục 「Tăng giá」.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tặng đúng món người ta mong, thiện cảm tăng nhanh hơn đấy!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Bạn tặng đúng món người ấy mong, thiện cảm tăng nhanh hơn.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hôm sau bạn ghé nhận quà đáp lễ nhé! Ai tăng đủ 300 thiện cảm ngày nhận quà còn có thể tặng thêm viên nang thời không.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Bạn xem quà đáp lễ vào hôm sau. Ai tăng đủ 300 thiện cảm trong ngày nhận quà có thể tặng thêm viên nang thời không.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Thử dùng viên nang thời không 「Tăng tốc」 cả nhóm nhé!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Bạn dùng viên nang thời không 「Tăng tốc」 cả nhóm đã chọn.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Bạn chạm hòm bóng bay trên Bản đồ xem, có quà đấy!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hòm bóng bay đôi lúc bay qua Bản đồ. Bạn chạm để lấy quà.",
    },
    firstHouseBuild: {
      // 用途：支线任务 firstHouseBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Mở 「Xây dựng」 rồi vào 「Nhà ở」, mua một căn 「Nhà studio」 đặt lên bản đồ nha!",
      // 用途：支线任务 firstHouseBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Bạn vào 「Xây dựng」, chọn mục 「Nhà ở」 rồi mua và đặt một căn 「Nhà studio」 lên bản đồ.",
    },
    firstHouseSurface: {
      // 用途：支线任务 firstHouseSurface「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Vào nhà mở 「Trang trí」, đổi mới cả 「Sàn」, 「Tường」 và 「Cửa」 là xong nhé!",
      // 用途：支线任务 firstHouseSurface「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Bạn vào nhà, mở 「Trang trí」 rồi mở khóa và áp dụng đủ 「Sàn」, 「Tường」 và 「Cửa」.",
    },
    firstHouseFurnish: {
      // 用途：支线任务 firstHouseFurnish「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Mở 「Trang trí」 đặt đủ 8 món nội thất sinh hoạt thiết yếu trong nhà là ấm cúng ngay!",
      // 用途：支线任务 firstHouseFurnish「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Bạn mở 「Trang trí」 và bày đủ 8 món nội thất thiết yếu cho các phòng trong nhà.",
    },
    firstHouseComplete: {
      // 用途：支线任务 firstHouseComplete「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hoàn thành cả 3 việc an cư là bạn nhận trọn 1.000 xu bạch kim thưởng đấy!",
      // 用途：支线任务 firstHouseComplete「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hoàn thành đủ 3 nhiệm vụ an cư, bạn sẽ nhận phần thưởng 1.000 xu bạch kim.",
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
      male: 'Bạn chọn công thức bột mì ở Xưởng sơ chế để xay lúa mì thành bột cho Xưởng chế tạo nướng bánh.',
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
      female: 'Bạn xem số lượng và tiền công rồi nhận đơn. Đủ hàng thì bấm 「Giao hàng」, nếu chưa nhận đơn thì bấm 「Giao ngay」!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn xem số lượng và tiền công trước. Khi đủ hàng, đơn đã nhận thì bấm 「Giao hàng」, đơn chưa nhận thì bấm 「Giao ngay」.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vào Kho 「Bán」 ít hàng nha. Giao đơn cũng tính đấy! Vàng kiếm được dùng để mua đất và nâng cấp.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bán một món trong Kho hoặc giao một đơn đều tính là xuất hàng. Ta dùng vàng kiếm được để mở rộng nhé.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Xưởng sơ chế sắp cần nhiều ngũ cốc lắm. Ta mua thêm một thửa ruộng nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta mua thêm một thửa ruộng để trồng được nhiều hơn, Xưởng sơ chế cũng có thêm nguyên liệu.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ngoài mua đất, mình còn có thể nâng cấp! Ta nâng một thửa lên cấp 2, mỗi vụ sẽ thu được nhiều hơn.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn chọn một thửa ruộng nâng lên cấp 2. Từ đó, mỗi vụ trên thửa này sẽ cho nhiều nông sản hơn.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bạn muốn trồng mía không? Học làm bánh mì quê xong, ta vào 「Nghiên cứu」 thêm một lần là mở được giống mía!',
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
      female: 'Một ô sơ chế chỉ làm được một mẻ mỗi lần. Ta thêm một ô nữa, đủ nguyên liệu là làm được hai món cùng lúc!',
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
      female: 'Xưởng chế tạo mà cứ làm mãi một món thì tiếc quá! Ta nghiên cứu thêm cho đủ ba công thức hàng bán nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta cần ba công thức hàng bán. Thử nghiên cứu thêm nhé, mỗi mặt hàng mới mở được tính thêm một loại.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Nâng một thửa ruộng lên cấp 10 nha! Mỗi vụ thu được nhiều hơn, hai xưởng cũng có thêm nguyên liệu.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn nâng một thửa ruộng lên cấp 10 thì mỗi vụ thu được nhiều hơn, cả hai xưởng cũng có thêm nguyên liệu.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Muốn thêm vài trang vào Danh mục à? Vào 「Nghiên cứu」 nhé! Mở món nào là ghi món ấy, ta gom đủ 20 loại trước nha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Danh mục ghi các món đã mở khóa. Nếu chưa đủ 20 loại, ta vào 「Nghiên cứu」 thử thêm vài lần nhé.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bạn muốn nuôi vài bé con không? Ta mua một trại chăn nuôi trước nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta mua một trại chăn nuôi trước để có chỗ nuôi gia súc, gia cầm. Vậy là sau này Xưởng sơ chế có trứng để dùng.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bấm 「Bắt đầu nuôi」 ở trại. Sản phẩm lứa đầu vào Kho là xong!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn chọn giống ở trại. Sản phẩm lứa đầu vào Kho là xong.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mua thêm trại chăn nuôi để nuôi riêng hai giống nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mỗi trại nuôi một giống. Thêm trại là nuôi được cả hai.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Trại cũng như ruộng, cấp càng cao mỗi mẻ thu càng nhiều. Ta nâng một trại lên cấp 5 trước nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta chỉ cần nâng một trại chăn nuôi lên cấp 5. Cũng như ruộng, trại lên mỗi cấp thì mỗi mẻ thu được nhiều hơn.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ta sơ chế thử nhé! Ví dụ, đánh trứng gà nguyên quả.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn sơ chế một mẻ, ví dụ đánh trứng gà nguyên quả.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Dưới nước cũng được mùa đấy! Ta mua một ao cá rồi chọn giống để nuôi nào.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mua một ao cá, chọn giống là bắt đầu nuôi được rồi.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bạn bấm 「Bắt đầu nuôi」 ở ao. Cá lớn sẽ tự vào Kho!',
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
      female: 'Ta nâng một ao lên cấp 5 nhé! Sau này mỗi lứa ta thu được nhiều cá hơn.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ao cá lên mỗi cấp thì mỗi lứa cho thêm cá. Ta nâng một ao lên cấp 5 trước.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Qua Xưởng sơ chế làm món thủy sản như cá diếc xay nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Chọn công thức sơ chế thủy sản, như xay cá diếc nhé.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ta mua một mỏ trước nhé. Sau này Xưởng sơ chế cần quặng, ta tự khai thác được rồi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta mua mỏ trước nhé. Chọn loại quặng rồi khai thác.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bấm 「Khai thác」 chọn quặng. Quặng về Kho là xong!',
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
      female: 'Bạn chọn một mỏ nâng lên cấp 5 nhé. Cấp càng cao thì mỗi mẻ ta lấy được càng nhiều quặng.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ta chỉ cần nâng một mỏ lên cấp 5. Mỗi lần mỏ lên cấp, mỗi mẻ lại cho thêm quặng.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ta chọn công thức sơ chế khoáng sản, làm thử một mẻ nhé!',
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
      female: 'Xong tuyến chính nhập môn là bạn được 「Bán trang trại」. Nhiệm vụ còn xét tổng giá trị sản xuất. Nhớ xem vòng sau giữ gì!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Xong tuyến chính nhập môn là bạn được 「Bán trang trại」. Nhiệm vụ xét số lần bán và tổng giá trị sản xuất. Xem kỹ trước nhé.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ta dùng điểm NC cao cấp nâng một cải tiến vĩnh viễn lên một cấp nhé! Dù bán trang trại, bạn vẫn giữ được cải tiến đó.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn dùng điểm NC cao cấp nâng một cải tiến vĩnh viễn lên một cấp. Khi bạn bán trang trại, trang trại sau vẫn hưởng cải tiến này.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Khi bạn đi vắng, tụi mình trông trang trại giúp bạn. Bạn nâng Thời gian trông nom một cấp là tụi mình trông được lâu hơn!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Khi bạn ngoại tuyến, Thời gian trông nom quyết định trang trại sản xuất được bao lâu. Nâng một cấp, chúng tôi trông lâu hơn.',
    },
    firstShopBuild: {
      // 用途：商业支线任务 firstShopBuild「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vào 「Thương mại」, chọn một cửa hàng rồi bấm 「Đến xây dựng」 đặt lên Bản đồ nhé!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn mở 「Thương mại」, chọn một cửa hàng rồi bấm 「Đến xây dựng」 để đặt lên Bản đồ.',
    },
    firstShopRestock: {
      // 用途：商业支线任务 firstShopRestock「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bấm 「Xem cửa hàng」 rồi bấm 「Nhập nhanh」 là hàng lên kệ ngay đấy!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn bấm 「Xem cửa hàng」 rồi dùng 「Nhập nhanh」 để bày hàng lên kệ.',
    },
    firstShopSale: {
      // 用途：商业支线任务 firstShopSale「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Có hàng trên kệ là tiệm tự bán cao hơn giá thị trường! Cứ giữ kệ có hàng tới khi bán đủ 10 món nhé.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cửa hàng sẽ tự bán hàng trên kệ cao hơn giá thị trường. Bạn giữ kệ có hàng đến khi bán đủ 10 món.',
    },
    firstShopUpgrade: {
      // 用途：商业支线任务 firstShopUpgrade「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mở 「Xem cửa hàng」, dùng xu bạch kim để 「Nâng tồn kho」 hoặc 「Nâng tiếp thị」 nha!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bạn bấm 「Xem cửa hàng」, dùng xu bạch kim để nâng 「Nâng tồn kho」 hoặc 「Nâng tiếp thị」 một cấp.',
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

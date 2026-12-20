// Tiếng Việt (vi-VN), áp dụng cho các trình duyệt chọn tiếng Việt (vi).
// 管理员对白：各角色男女两套外观的问候、收礼致谢、心愿致谢、回礼提示与签收台词，以及夜班代工机器人的指引前缀与任务页开场。
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Chỉ dẫn. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Đã tải nhiệm vụ. Làm lần lượt để nhận thưởng.',
      'Bấm nút như 「Đến Ruộng」 để đi. Bấm 「？」 xem nhiệm vụ.',
      'Chỉ thị đầu đã sẵn sàng. Hãy làm nhiệm vụ đầu.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Quà đáp lễ đã niêm phong. Mời ký nhận.', 'Có gói chờ nhận. Đã bật lệnh nhận quà.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tuệ Tự trực tuyến. Đã bàn giao vị trí.',
        'Tuần tra xong. Đã tải nhật ký vị trí.',
        'Đang trực đêm. Chờ chỉ thị tiếp theo.',
        'Thu âm bình thường. Sẵn sàng thao tác.',
        'Đã khớp nhật ký. Có thể lên lịch ca đêm.',
        'Đã nhận hồ sơ vị trí. Hãy chọn việc.',
        'Mã bao giống hợp lệ. Hướng dẫn đang chờ.',
        'Mừng trở lại. Nhật ký ca đêm đã sẵn sàng.',
        'Đã cân chỉnh thính giác. Mời ra lệnh.',
        'Thiết bị đã bật. Tuệ Tự đang trực.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Đã nhận quà. Lưu vào hồ sơ riêng. Cảm ơn.',
        'Đúng người nhận. Đã mở ngăn riêng.',
        'Mô-đun cảm xúc ghi nhận niềm vui. Cảm ơn.',
        'Đã cất quà. Tôi sẽ xem khi hết ca.',
        'Đã ghi nhận quà. Tôi đã dọn chỗ để cất.',
        'Đã kiểm tra quà và lưu tên bạn.',
        'Đã nhận quà. Tuệ Tự thêm một mục cảm xúc.',
        'Đã cập nhật ngăn riêng. Cảm ơn món quà.',
        'Đã quét xúc giác. Đã nhận tấm lòng bạn.',
        'Đã lưu. Gắn nhãn quà tặng.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khớp mong muốn. Ưu tiên cất vào ngăn riêng.',
        'Đã kiểm tra. Đây là món tôi mong. Cảm ơn.',
        'Đã cập nhật hồ sơ. Sẽ lưu riêng món quà.',
        'Kết quả trùng khớp. Đã hoàn tất mong muốn.',
        'Đã nhận món tôi mong hôm nay. Cảm ơn.',
        'Đã ngừng tìm. Bạn tìm đúng món rồi.',
        'Đã ghi nhận. Đánh dấu mong muốn là vui mừng.',
        'Mẫu khớp hồ sơ. Trạng thái vui vẫn tiếp diễn.',
        'Đã cập nhật hồ sơ. Sẽ lưu giờ nhận quà.',
        'Đèn đã chuyển sang chế độ ăn mừng. Cảm ơn.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ đã đóng gói. Mời nhận.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đã ký nhận. Cập nhật hồ sơ quà đáp lễ.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Đã kiểm tra quà đáp lễ. Chờ nhận.', 'Gói đồ đã sẵn sàng. Mời ký nhận.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Cân Thước trực tuyến. Đã đồng bộ thiết bị.',
        'Tuần tra đêm xong. Chẩn đoán bình thường.',
        'Đã nhận ca. Hãy chọn thao tác.',
        'Đã đọc nhật ký ca trước. Thiết bị đang chờ.',
        'Đã nối kênh giám sát. Mời ra lệnh.',
        'Đã cân chỉnh bảng đo và tải hồ sơ vị trí.',
        'Đã ghi ca đêm. Cân Thước đang trực.',
        'Tự kiểm tra xong. Kênh tương tác đang mở.',
        'Đã nhận tín hiệu truy cập. Bảng đã sẵn sàng.',
        'Đã bàn giao ca đêm. Đang chờ yêu cầu.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Đã vào sổ dưới mục quà riêng. Cảm ơn.',
        'Đã nhận. Kết quả chẩn đoán là… vui.',
        'Đã kiểm tra gói. Thêm quà vào hồ sơ riêng.',
        'Đã quét quà. Chuyển sang ngăn riêng túi đồ nghề.',
        'Đã xác nhận nguồn. Cảm ơn bạn đã chuẩn bị.',
        'Đã cất trong túi đồ nghề. Đánh dấu quà riêng.',
        'Phát hiện dữ liệu bất ngờ. Đúng là quà. Cảm ơn.',
        'Đo xong. Đã cất kỹ món quà.',
        'Đã nhận quà. Đặt hồ sơ này ở chế độ lưu dài hạn.',
        'Đã nhận. Cảm ơn đã dành phần cho Cân Thước.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khớp danh sách mong muốn. Đã đánh dấu lưu kỹ.',
        'Món mong muốn đã qua kiểm tra. Bạn tìm đúng rồi.',
        'Khớp tuyệt đối. Sai số dự đoán thật dễ chịu.',
        'Khớp hồ sơ mong muốn. Đã ghim mục này.',
        'Đã nhận món mong đợi. Đã ngừng tìm.',
        'Món này có trong danh sách. Đúng rồi. Cảm ơn.',
        'Phát hiện trùng khớp. Xin gửi lời cảm ơn lần nữa.',
        'Đã khớp hồ sơ. Đã dọn ngăn riêng để cất.',
        'Đã cất món quà vào hộp. Xin giữ cả bao bì.',
        'Đã thấy tín hiệu toại nguyện. Lưu dài hạn.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Đã gói quà đáp lễ. Đang chờ nhận.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đã xác nhận nhận quà và lưu hồ sơ.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ấy, khoan vội đi nhé, quà đáp lễ tôi xếp đầu ngày đấy.',
        'Quà đáp lễ nằm ngay dưới xấp phiếu kìa, lại lấy đi nào.',
        'Hôm nay tới lượt bạn nhận quà rồi nhé, ghé chỗ tôi đi.',
        'Xong việc trên tay thì nhớ tạt qua tôi lấy quà đáp lễ nha.',
        'Quà đáp lễ tôi gói gọn cả rồi, chỉ chờ mỗi bạn tới nhận thôi.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi à? Đơn hôm nay vừa xếp xong, chen thêm cũng được nha.',
        'Từ từ nào, nhìn mặt là biết bạn có cả tá chuyện muốn kể đấy.',
        'Đừng vội nhé, uống ngụm nước đã rồi bảo tôi việc nào gấp nhất?',
        'Sáng có hai việc trùng lịch, tôi loay hoay mãi mới tách ra được.',
        'Nói thật đi, hôm qua bạn lại lén làm việc sau trước phải không?',
        'Ối đừng đụng xấp phiếu này nhé, lộn lên tôi xếp lại cả sáng đấy.',
        'Hôm nay gió lớn ghê, thổi bay hai tờ đơn làm tôi đuổi khắp sân!',
        'Ừm? Muốn đổi ý bất chợt à? Được thôi, cứ bảo để tôi xếp lại nhé.',
        'Xem chữ tôi này, viết vội quá đến tôi còn sắp đọc chẳng ra nữa.',
        'Xong việc chưa đấy? Chưa thì cũng ngồi nghỉ một lát đi nào.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi chà, tặng tôi à? Tôi cứ tưởng ai mang đơn mới tới nhờ chứ.',
        'Đợi tôi đặt bút xuống đã nhé… Rồi, đưa đây cho tôi nào!',
        'Bạn thật là, việc mình chưa xếp xong mà đã nghĩ tới tôi rồi.',
        'Thế tôi cất trước nha, tối về mở từ từ, cấm cười đấy nhé.',
        'Cảm ơn bạn nhé! Chuyện vui hôm nay phải ghi lên đầu sổ mới được.',
        'Ừm… lúc nãy tôi định dặn gì ấy nhỉ? Thôi kệ đi, cảm ơn bạn nha!',
        'Thế này thích quá rồi, trên bàn cuối cùng cũng có món ngoài việc.',
        'Bạn tự chọn đấy à? Đẹp ghê, để góc này kẻo đè lên phiếu nhé.',
        'Ối chà, bạn nhanh tay hơn tôi rồi, tôi còn đang tính tặng bạn cơ.',
        'Vậy tôi vui vẻ nhận nha, bạn cũng đừng đứng mãi, ngồi xuống đi.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ủa, đây là món tôi tiện miệng nhắc hôm trước mà? Bạn tìm thật à!',
        'Khoan đã khoan đã, đừng nói gì vội, để tôi ngắm cho thật kỹ nào!',
        'Tôi cứ ghi nó tận cuối sổ, định bụng bao giờ rảnh mới đi mua…',
        'Ôi trời ơi—lịch hôm nay đảo tung cả rồi, tại bạn chu đáo quá đấy!',
        'Sao bạn biết hay thế? Tôi chỉ buột miệng nhắc đúng một lần thôi!',
        'Thôi, hôm nay chẳng xếp đơn nữa đâu, tôi cứ ngồi đây ngắm nó thôi!',
        'Tay tôi hơi run rồi này… Ấy, đừng cứ nhìn chằm chằm tôi thế chứ!',
        'Món này tôi xếp lịch mãi chưa tới lượt, bạn đã lo gọn giúp rồi.',
        'Phải để chỗ dễ thấy mới được, chỗ này nhé? Thôi cất vào trong đi.',
        'Thế này thì việc trả ơn bạn phải xếp lên đầu sổ mất thôi!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi cất sẵn cả rồi, xong việc thì ghé lấy nhé.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cất kỹ rồi chứ? Thế tôi gạch mục này khỏi sổ nhé!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài hít thở tí nhé, cúi đầu xếp đơn mãi hoa cả mắt rồi.',
        'Nhìn bên chuồng cừu kìa, mấy bé đi uống nước cũng biết xếp hàng, ngoan ghê.',
        'Tôi vừa nhẩm đếm qua, hôm nay sân nhộn nhịp hơn hẳn hôm qua đấy.',
        'Chiếc ghế ven ao trông êm thật đấy, xếp đơn xong tôi ra ngồi nghỉ một lát.',
        'Xe goòng chạy đều tăm tắp, đúng giờ hơn khối người hay lề mề ấy chứ, haha.',
        'Ấy, đi đứng nhớ tránh bãi cỏ kia nhé, bên ruộng mới dặn sáng nay đấy.',
        'Bật mí nhỏ cho bạn nha, trong túi tôi vẫn còn giấu hai tờ đơn đấy.',
        'Tranh thủ trời nắng ra sưởi ấm chút, chiều xếp việc chắc cũng trơn tru hơn.',
        'Đố bạn trước khi ra tôi xếp việc gì lên đầu? Hì hì, còn lâu mới nói nhé.',
        'Dạo một vòng quanh sân thế này là tôi nắm ngay ai đang rảnh, ai đang bận.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Đơn trong túi áo mưa tuyệt đối đừng để ướt nhé, tôi bọc tận ba lớp giấy dầu rồi.',
        'Trời mưa sân yên tĩnh hẳn, tôi lại dễ tập trung sắp đơn cho gọn gàng hơn.',
        'Ối chà, sơ ý giẫm vào vũng nước rồi! Đừng đứng cười nữa, kéo tôi lên đi mà.',
        'Mưa thế này to thật đấy, mấy việc ngoài trời hôm nay chắc phải dời lại thôi.',
        'Nghe tiếng mưa lộp bộp cứ thấy như có ai đang giục tôi giao đơn ấy nhỉ.',
        'Ối sao bạn không mặc áo mưa thế? Mau vào dưới hiên trú đi, tôi qua ngay đây!',
        'Mưa thì cũng chẳng ngồi không được, tôi đang tính mai xếp việc gì đầu tiên đây.',
        'Nước cứ nhỏ từ vành mũ xuống, làm tôi phải nghiêng đầu ghi chép, mệt ghê.',
        'Nhìn nước ao dâng cao hẳn lên kìa, bên thủy sản hôm nay chắc bận lắm đây.',
        'Tạnh mưa nhớ tìm tôi nhé, hai đứa mình chia nhau lo nốt đống đơn tồn nào.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói nhỏ nhé, hôm nay tôi thèm có {item} lắm, đã lén xếp đầu danh sách rồi.',
        'Đố bạn cuối sổ tôi lén ghi gì nào? Chính là {item} đấy nha.',
        'Hôm nay mà nhận được {item} thì chiều tôi xếp đơn mượt phải biết!',
        'Ấy, tôi tiện miệng nhắc muốn có {item} thôi, đừng ghi thành đơn thật nhé.',
        'Cái này không tính là đơn đâu nhé, chỉ là hôm nay tôi tự dưng nhớ {item} thôi.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ ở ngăn kéo thứ ba rồi đấy, bạn qua lấy nhé.',
        'Có chút việc riêng nhé, quà đáp lễ hôm nay bạn lấy được rồi đấy.',
        'Quà đáp lễ tôi vẫn giữ sẵn ở đây, bạn ghé xem rồi nhận về nhé.',
        'Tôi ghi hẳn mục trao quà vào lịch hôm nay rồi, rảnh thì ghé nhé.',
        'Món lần trước tôi vẫn ghi lòng đấy, bạn qua nhận quà đáp lễ nhé.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chào bạn nhé, hôm nay bạn qua bàn việc hay chỉ tiện đường ghé chơi?',
        'Đợi tôi chút nhé, viết nốt dòng này… ừm, xong rồi, bạn nói đi.',
        'À, “ngày mai” bạn vừa nhắc là sáng mai hay cả ngày mai thế nhỉ?',
        'Ôi, trang này bị lem chút mực rồi, tôi chép lại cho yên tâm nhé.',
        'Mục hôm qua tôi dò tận ba lần, hóa ra tự mình viết nhầm, ngại quá.',
        'Này, lúc bạn nói “cái đó”, tiện tay chỉ giúp tôi là món nào nhé?',
        'Mời ngồi nhé, thật ra lúc không ghi sổ tôi chẳng nghiêm túc thế đâu.',
        'À, cây bút này sắp hết mực rồi, bạn có mang theo bút dự phòng không?',
        'Hôm nay tôi cố tình tới sớm mười lăm phút mà vẫn soát chưa kịp xong.',
        'Mục lần trước bạn dặn sửa ấy, tôi đã cẩn thận cập nhật lại hết rồi.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ủa, món này tặng tôi à? Đợi tôi chút nhé, tôi gấp sổ lại đã.',
        'Cảm ơn bạn nhé! À… khỏi ghi ngày nhỉ? Haha, đúng là quen tay rồi.',
        'Ừm, tôi nhận rồi… ôi, ý tôi là cảm ơn bạn nhiều lắm nhé!',
        'Bạn gói gọn ghẽ thật đấy, tôi thích nhất những món chỉn chu thế này.',
        'Món này không ghi sổ chung đâu nhé, tôi sẽ tự cất giữ thật kỹ.',
        'Tôi ít khi nhận quà lắm, lúc đón lấy trông có hơi cứng nhắc không?',
        'Cảm ơn bạn nhiều nhé, chẳng cần ghi sổ tôi cũng nhớ mãi ngày hôm nay.',
        'Tôi cứ tưởng bạn qua sửa đơn cơ, phù, may quá lại là một bất ngờ.',
        'Để tạm góc bàn nhé… ừm, thôi, cứ tự cầm trên tay vẫn yên tâm hơn.',
        'Cảm ơn bạn cất công ghé qua nhé, ân tình này tôi nhất định ghi nhớ.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng loại tôi từng nhắc luôn! Kiểu dáng, màu sắc chẳng lệch chút nào!',
        'Bạn… nhớ cả những chi tiết nhỏ tôi buột miệng kể lúc ấy à?',
        'Để tôi bình tĩnh kiểm lại lần nữa nhé—đúng thật là nó rồi!',
        'Tôi từng lén ghi nó sau bìa sổ, xong lại thấy ngại nên gạch đi mất.',
        'Bình thường tôi ít khi mừng đến lắp bắp thế… thật sự cảm ơn bạn lắm!',
        'Bạn còn nhớ kỹ hơn cả chính tôi nữa, làm tôi thấy hơi ngượng rồi đấy.',
        'Tôi định tận tháng sau mới mua cơ, giờ hủy kế hoạch đó luôn nhé.',
        'Ủa… tôi vừa đặt bút đâu mất rồi nhỉ? Thôi kệ cây bút đi vậy!',
        'Mừng quá chẳng biết nói sao nữa, coi như tôi cảm ơn bạn trăm lần nhé!',
        'Trang hôm nay nhất định phải gấp góc lại để giữ làm kỷ niệm nhé.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi chuẩn bị chu đáo cả rồi, rảnh thì ghé lấy nhé.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ừm, trao tận tay bạn là tôi yên tâm rồi, cảm ơn bạn đã nhận nhé.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đang tiện tay ghi lại thời tiết hôm nay—nắng đẹp, gió nhẹ, rất dễ chịu.',
        'Trước khi ra dạo tôi gập sổ lại rồi, cũng phải thử thả lỏng đầu óc chút chứ.',
        'Bạn để ý không? Chuyến xe goòng đi về lần nào cũng chuẩn gần như từng giây đấy.',
        'Nhìn mấy luống ruộng thẳng tắp ngoài kia xem, ngắm mà thấy mát cả mắt nhỉ.',
        'Vừa nãy có chú cừu con lẽo đẽo theo tôi một đoạn, thôi, khỏi ghi tên nó vào sổ.',
        'Buổi chiều ra đi dạo thế này thoải mái thật, tiện nhẩm sắp lại lịch hôm nay luôn.',
        'Bạn cũng ra hít thở chút à? Hay quá, chúng ta tiện đường đi chung một đoạn nhé?',
        'Mấy thùng gỗ trước kho xếp thẳng hàng tăm tắp, đi ngang tôi cứ muốn ngắm thêm chút.',
        'Tôi đang tìm phiến đá phẳng để ngồi nghỉ, giá mà kê viết được vài dòng càng hay.',
        'Đang đi tự dưng giật mình tưởng sót một đơn… phù, nghĩ kỹ thì tôi ghi rồi.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Sợ nước mưa lọt vào nên tôi cài cúc áo mưa kín tận nút trên cùng đấy.',
        'Cuốn sổ tôi nhét sát ngực trong lớp áo mưa rồi, chắc chắn chẳng ướt được đâu.',
        'Trời mưa ẩm ướt dễ lem mực lắm, nên hôm nay tôi chuyển sang dùng bút chì thôi.',
        'Sân đọng nhiều nước lắm, bạn cứ bước theo vết chân tôi nhé, chỗ đó chắc không trơn.',
        'Cơn mưa hôm nay rơi đúng tám giờ sáng, tôi tiện tay ghi luôn vào lề sổ rồi.',
        'Mấy việc ngoài trời phần lớn phải dời lại, lát về tôi phải sửa ngày từng đơn một.',
        'Tiếng mưa rào dày quá, câu vừa rồi tôi nghe chưa rõ, phiền bạn nhắc lại được không?',
        'Che ô tuy nhã nhặn nhưng tôi quen mặc áo mưa hơn, rảnh cả hai tay dễ làm việc mà.',
        'Dù bóng phản chiếu dưới vũng nước bị méo hết, đi ngang tôi vẫn cứ thích liếc nhìn.',
        'Tranh thủ lúc mưa chưa tạnh, tôi muốn đi hết vòng sân như lệ thường, quen rồi mà.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Thật ra có chút việc riêng muốn nhờ bạn, hôm nay tôi khá thích {item}.',
        'Dòng tôi lén ghi sau bìa sổ thật ra là {item}… tôi hơi mong có nó đấy.',
        'Phá lệ ghi một điều riêng tư nhé? Hôm nay tôi muốn {item}, khỏi vào sổ chung.',
        'Nếu tiện thì tôi rất muốn có {item} nhé, còn không tiện cũng chẳng sao đâu.',
        'Nói cho thật chính xác thì hôm nay tôi đang nhớ {item}, không phải món khác đâu.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Khoan đi nhé, tôi có quà đáp lễ muốn trao tận tay bạn đấy.',
        'Quà trong tủ tập tranh rồi nhé, bạn ngồi chờ tôi lấy cho.',
        'Cuối cùng cũng tới lượt tôi đáp lễ rồi, rảnh bạn ghé chơi nhé.',
        'Món trước tôi vẫn bày trên bàn đấy, giờ tới lượt tôi tặng bạn nha.',
        'Xong việc thì ghé uống chén trà nhé, tiện mang quà đáp lễ về luôn.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mời bạn vào nhà nhé, ngoài trời nắng gắt quá, vào râm đứng đã nào.',
        'Ôi, chùm chìa khóa lại rối rồi… bạn đợi tôi gỡ chút nhé.',
        'Người mới chịu khó làm việc lắm, chỉ hơi rụt rè ít nói thôi.',
        'Ai mở sẵn tập tranh trang này giúp tôi ấy nhỉ, đỡ công tìm quá.',
        'Bạn ăn chưa đấy? Đừng để đói làm việc nhé, bếp vẫn hâm canh đấy.',
        'Sáng có người đau lưng, tôi bảo về nghỉ rồi, sức khỏe là nhất mà.',
        'Mời bạn ngồi tự nhiên nhé, đừng khách sáo, trà cũng vừa mới pha đấy.',
        'Cánh cửa phía đông dạo này đẩy hơi rít rồi, hôm nào tôi phải nhờ sửa.',
        'Hôm nay sắc mặt bạn tươi tắn thật đấy, có chuyện gì vui thế nhỉ?',
        'Bạn thích trời nắng hay mưa hơn nhỉ? Tôi lại thích trời mưa đấy.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi chà, tặng tôi đấy à? Cảm ơn bạn nhé, để tôi đón bằng hai tay nào.',
        'Bạn thật khách sáo quá đi, nhưng nói thật là tôi ưng bụng lắm đấy.',
        'Thường toàn tôi lo cho mọi người, bất ngờ được tặng lại lúng túng.',
        'Bạn gói tỉ mỉ chu đáo thế này, tôi ngắm mãi mà chẳng nỡ mở ra đâu.',
        'Cảm ơn bạn nhiều nhé, tôi đặt ngay trên bàn để ngước lên là thấy.',
        'Ôi nhìn tôi kìa, mừng quá suýt đánh rơi cả chùm chìa khóa rồi.',
        'Nhận món quà chu đáo này, lát tôi phải khoe với mọi người mới được.',
        'Đẹp thật đấy, mắt chọn đồ của bạn khéo hơn tôi nhiều lắm nha!',
        'Cảm ơn bạn lúc nào cũng nhớ tới tôi nhé, ngoài nóng, uống trà mát đã.',
        'Thế tôi yên tâm nhận nhé, lần sau đừng bày vẽ, ghé chơi là vui rồi.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi… đây chẳng phải món hôm nọ tôi nhắc sao? Cứ tưởng chẳng ai để ý.',
        'Thật thất lễ quá, tôi mừng đến mức nhất thời chẳng biết nói gì nữa.',
        'Món này tôi nhờ tìm mấy tiệm đều không thấy, bạn kiếm ở đâu hay thế?',
        'Đợi tôi một chút nhé, tôi muốn ngồi xuống bình tâm ngắm nó thật kỹ.',
        'Biết cảm ơn bạn thế nào cho phải đây… ôi, đừng đứng cười tôi thế chứ.',
        'Y hệt như tôi vẫn hằng mong nhé, không, còn đẹp hơn tôi tưởng nhiều!',
        'Tôi vốn còn định bao giờ rảnh rỗi mới tự mình thong thả đi tìm cơ…',
        'Món quý thế này tôi phải cất thật kỹ vào chiếc tủ có khóa mới được.',
        'Cả ước muốn nho nhỏ của tôi bạn cũng nhớ, làm tôi thấy ngượng quá đi.',
        'Hôm nay quả thật là… ngày đẹp quá, cảm ơn bạn tận đáy lòng nhé.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi chuẩn bị chu đáo cả rồi, lúc nào rảnh ghé lấy nhé.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Trao tận tay bạn rồi nhé, trên đường về nhớ cầm cho chắc nha.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đi dạo một vòng xem mọi người làm có thuận không, ai cũng tươi tỉnh lắm.',
        'Hoa trong sân nở mấy bông rồi kìa, lát tôi cắt vài cành cắm bàn chắc đẹp lắm.',
        'Chùm chìa khóa bên hông bước một bước lại leng keng, từ xa ai cũng biết tôi tới.',
        'Ngoài ruộng nắng gắt quá, tôi vừa nhờ người mang trà mát ra cho họ giải nhiệt rồi.',
        'Ven ao gió thổi mát rượi đấy, bạn làm mệt rồi thì cứ ra đó ngồi nghỉ chân nhé.',
        'Mở tập tranh ra ngắm mới thấy, mảnh sân này vẫn giữ nguyên dáng hồi bạn mới đến.',
        'Nghe mọi người trong trang trại trò chuyện cười nói rộn ràng, lòng tôi thấy ấm áp hẳn.',
        'Bạn đi chậm thôi nào, trang trại tuy không quá rộng nhưng góc nào cũng đáng ngắm mà.',
        'Cánh cửa kho đẩy hơi rít rồi, phải tra chút dầu thôi, tôi vẫn nhớ kỹ trong lòng đấy.',
        'Trời đẹp thế này, hay tối nay dọn cơm ra sân cho mọi người cùng ăn luôn nhé?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa, bạn biết mà, từ nhỏ tôi vẫn thích nhất những ngày mưa bụi thế này.',
        'Chiếc áo mưa này mặc mấy năm rồi, cổ tay hơi thấm một tí nhưng không sao đâu.',
        'Mọi người đều vào lán trú mưa cả rồi, cả sân bỗng dưng yên ắng hẳn đi nhỉ.',
        'Bạn lắng nghe xem, tiếng mưa rơi trên mái kho rào rạt nghe còn êm hơn cả nhạc ấy.',
        'Trời mưa đường đá trơn lắm, bạn vịn tôi nhé… ôi không, phải là tôi đỡ bạn mới đúng.',
        'Hôm nay ngoài ruộng khỏi phải tưới nước, mọi người cũng được nhân dịp nghỉ nửa ngày.',
        'Dưới bếp vừa nấu cả nồi nước gừng nóng đấy, ai lỡ dầm mưa nhớ uống một bát nhé.',
        'Trang trại trong mưa màu sắc trầm hẳn xuống, nhìn cứ như bức tranh thủy mặc mới tô.',
        'Dãy xô dưới mái hiên hứng đầy ắp nước mưa rồi, để dành mai tưới hoa rửa rau vừa khéo.',
        'Đừng đứng ngẩn dưới mưa kẻo ướt nhé, lại bên này với tôi, mái hiên rộng hơn đấy.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Gom lá rụng lại thành đống nhé, lát mang ra bìa ruộng ủ phân, chẳng phí chút nào.',
          'Sân quét gọn gàng sạch sẽ thế này, mọi người ra vào mỗi ngày nhìn cũng thấy nhẹ lòng.',
          'Bạn nhìn xem, bên này vừa quét xong, bên kia chưa đụng tới, nhìn rõ mồn một nhỉ?',
          'Cây chổi này mới bó đấy, quét nghe sột soạt, cầm vào vừa vặn êm tay lắm luôn.',
          'Phiền bạn tránh sang bên một chút nhé, kẻo bụi bay lên làm bẩn đôi giày của bạn.',
          'Mỗi ngày đều chịu khó quét một lượt thì mảnh sân mới có dáng vẻ được chăm chút mà.',
          'Mỗi lần quét tới phiến đá xanh này, tôi lại bất giác nhớ về ngày đầu tới trang trại.',
          'Mọi người cứ hay giành làm thay tôi, nhưng tôi vẫn thích tự tay cầm chổi quét hơn.',
          'Cổng chính quét sạch tươm tất thế này, mai mốt có khách tới cũng nở mày nở mặt.',
          'Đợi tôi quét nốt đoạn này nhé, lát tôi mời bạn vào nhà uống chén trà nóng nghỉ chân.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói ra cũng hơi ngại thật… hôm nay trong lòng tôi lại thích có {item} đấy.',
        'Nếu bạn đang rảnh, có thể tiện đường tìm giúp tôi một phần {item} không nhé?',
        'Trên bàn tôi vừa hay còn trống một góc, đặt {item} lên chắc hợp lắm luôn.',
        'Mọi ngày toàn lo sắm sửa cho mọi người, hôm nay tôi xin ích kỷ muốn có {item} nhé.',
        'Gặp hôm trời mưa mà trong phòng có thêm {item} thì thật dễ chịu biết bao.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, quà này tôi chọn mất tận ba ngày đấy, xem kỹ rồi hẵng đi nhé!',
        'Khoan xem bản đồ nào, ngó quà đáp lễ tôi dành riêng cho bạn đây!',
        'Lại đây nào, quà đáp lễ đây, đoán xem tôi chọn được món gì hay nhé?',
        'Cứ nhận mãi tôi cũng ngại mặt chứ, quà đáp lễ đây, cầm lấy đi nào!',
        'Quà đáp lễ xong cả rồi, lúc bạn mở tôi phải đứng cạnh xem mới chịu!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới đúng lúc lắm! Góp ý giúp tôi sửa lối mới này sao cho đẹp nhé?',
        'Này, đố bạn sáng tôi đo sườn bắc rộng bao nhiêu? Khó đoán lắm đấy!',
        'Mảnh trống đó bạn tính làm gì? Kể tôi nghe để tôi góp ý cho nào!',
        'Hôm qua tôi nói chuyện với trại bên cả buổi, gom được khối tin hay!',
        'Ôi, bản vẽ lại bị gió thổi cuộn mép rồi, giữ giúp tôi góc này nhé!',
        'Dạo này bận gì thế? Mấy hôm liền chẳng thấy bạn ghé tôi tán gẫu.',
        'Lại đây, tôi vừa nghĩ ra ý cực hay, nghe hết rồi hẵng lắc đầu nhé!',
        'Chạy muốn rã cả chân, sườn đồi phía tây đo mãi vẫn chưa xong hết.',
        'Ồ, hôm nay bạn mặc bộ này bảnh ghê đấy, sắm ở tiệm nào thế nhỉ?',
        'Này, đừng chỉ gật đầu chứ, nói thật xem bạn thấy ý tôi thế nào nào?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, tặng tôi thật à? Thế tôi mở ngay trước mặt bạn cho đã mắt nhé!',
        'Bạn chẳng nói ra mà trong lòng vẫn để tâm tới tôi ghê nhỉ, hà!',
        'Cảm ơn nhé! Hôm nay gặp ai tôi cũng phải khoe món quà này mới được!',
        'Chọn khéo ghê đấy! Hơn đứt món hôm nọ tôi thấy ngoài tiệm luôn.',
        'Hà, tôi định kéo bạn xem bản đồ mới, ai dè bạn lại tặng quà trước!',
        'Ừm ừm, có mắt nhìn đấy! Tôi đã bảo hai đứa mình hợp cạ nhất mà lại!',
        'Cất công mang cho tôi à? Thế tôi cứ mạnh dạn vui vẻ nhận luôn nhé!',
        'Món này hay quá! Tôi đang thiếu… đúng luôn một món xịn thế này đấy!',
        'Cảm ơn nhiều nhé! Lần sau nhất định phải để tôi mời bạn một ly đấy.',
        'Đợi tôi dọn chỗ đặt nhé, bàn này bản vẽ trải kín mít rồi, haha.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi! Sao bạn đoán trúng ý tôi thế? Tôi mới buột miệng có một lần mà!',
        'Chính nó rồi! Tôi mong lâu lắm luôn, bạn đúng là làm việc quá đỉnh!',
        'Khoan khoan, để tôi ghé sát xem kỹ… chuẩn luôn, không sai chút nào!',
        'Chà, bao nhiêu lời khách sáo tôi soạn sẵn giờ bay sạch hết rồi!',
        'Lần này tôi nợ bạn món nợ lớn rồi đấy, cứ ghi vào sổ tôi nhé!',
        'Tôi định tháng sau nhờ người kiếm cơ, bạn lại nhanh hơn một bước!',
        'Hóa ra bạn nghe thật à? Tôi cứ tưởng vào tai này ra tai kia chứ!',
        'Ấy đứng yên, để tôi nhớ kỹ lúc này đã… rồi, cảm ơn bạn nhiều lắm!',
        'Hôm nay tôi gặp ai cũng phải khoe vài vòng, bạn đừng cản nhé!',
        'Được rồi, lần này bạn thắng! Nói đi, muốn tôi giúp xem mảnh nào nào?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chọn xong rồi, lại xem mắt chọn đồ của tôi đi nào!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Thế nào thế nào? Mắt chọn đồ của tôi không làm bạn thất vọng chứ?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ồ, bạn cũng ra tản bộ à? Đúng lúc lắm, nãy đi đường tôi vừa nghĩ ra ý mới này!',
        'Từ đây nhìn sang, ruộng, chuồng cừu với ao xếp đẹp mắt nhỉ? Chứ sao, tôi vẽ đấy!',
        'Nói thật nhé, bãi trống trước cửa mỏ ấy, bạn thấy dựng cái chòi che nắng được không?',
        'Haha, nãy tôi tiện miệng bàn quy hoạch với chú cừu, nó vẫy đuôi lờ tịt tôi luôn!',
        'Lạ thật, tôi vừa bước chân đo lại vòng sân, sao lại lệch ba bước so với lần trước nhỉ?',
        'Ngước lên nhìn đám mây ngoài biển kìa! Trông y hệt tấm bản đồ trải rộng, thấy không?',
        'Ấy ấy đừng đi nhanh thế chứ, tôi mới mở lời thôi mà, còn chưa kể hết đâu!',
        'Con đường nhỏ sau kho ấy, tôi đang tính hôm nào mở rộng ra chút đi cho thoáng!',
        'Hôm nay trông tâm trạng bạn phơi phới ghê nhỉ? Bước đi cứ như có gió nâng chân ấy!',
        'Lại đây ngắm giúp tôi nào, xem bản phác thảo này tôi vẽ có bị hơi nghiêng không?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa tôi vẫn phải ra ngó một vòng chứ, rãnh thoát nước thông không phải tự mắt xem!',
        'Này, áo mưa này hình như tôi mua rộng hơn một cỡ, bước đi cứ phồng phềnh đón gió ấy!',
        'Ối giời ơi, suýt giẫm vào vũng nước to! …Haha không sao, bản vẽ tôi giữ khô nguyên!',
        'Trời mưa chẳng đo đất được, bản vẽ vừa mở ra là ướt nhẹp, bứt rứt chết đi được!',
        'Nhìn lối nhỏ kia đọng bao nhiêu nước kìa? Hôm nào mình phải đổ thêm sỏi đắp cao lên.',
        'Mưa rào to quá, tôi nói to thế này bạn có nghe rõ không? Nghe rõ à? Thế thì tốt!',
        'Cơ mà trời mưa lại rất hợp pha ấm trà ngồi bàn kỹ chuyện quy hoạch đấy nhé.',
        'Nước ao sắp dâng ngang mặt bờ rồi kìa, tôi phải móc sổ ra ghi lại ngay mới được!',
        'Ôi chà, mũ áo mưa cứ hay tuột xuống hoài, bạn tiện tay kéo giúp tôi lên chút nhé?',
        'Đợi tạnh hẳn cơn mưa này, cả sân sạch bóng lên trông chắc hệt như bản vẽ mới toanh!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Này, quét sân cũng có mẹo cả đấy nhé, quét xuôi chiều gió là đỡ tốn nửa sức ngay!',
          'Vừa quét vừa để mắt nhìn đường, thấy chưa, phiến đá này kênh rồi, hôm nào phải sửa!',
          'Hà, đang quét lại nảy ra ý tưởng hay ho lắm, thế nào, muốn nghe tôi kể luôn không?',
          'Ấy đừng giẫm đừng giẫm, chỗ này vừa quét sạch! …Thôi kệ đi, lỡ giẫm rồi, haha!',
          'Lạ thật, đống lá rụng này bay từ cây nào tới nhỉ? Tôi phải đi xem hướng gió mới được!',
          'Sân quét gọn ghẽ sạch trơn thì vạch kẻ mới lộ rõ, mai mốt đo đất tiện biết mấy!',
          'Ồ, bạn cũng cầm chổi ra phụ à? Nào, hai ta thi xem ai quét vừa nhanh vừa sạch nhé!',
          'Nói thật nhé, quét kỹ hết cả cái sân rộng này còn mệt hơn vẽ cả tấm bản đồ tổng đấy!',
          'Quét tới góc tường nhìn đống lá là biết ngay, gió chỗ này chắc chắn lùa thẳng vào sân!',
          'Đợi tôi quét gọn nốt khoảng này nhé, lát dẫn bạn đi xem bản đồ lớn tối qua tôi mới vẽ!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật lòng nhé, hôm nay đầu óc tôi chỉ nghĩ tới mỗi {item} thôi!',
        'Này, đố bạn hôm nay tôi thích gì? Đố đoán trúng đấy—chính là {item}!',
        'Tôi có ý hay lắm: bạn tìm giúp tôi {item}, tôi xem quy hoạch đất giúp bạn, chịu không?',
        'Ôi chà, chạy đo đất mệt bở hơi mà có {item} thì đúng là quá đã luôn!',
        'Đừng chỉ cười gật đầu thế chứ, tôi nói thật đấy, hôm nay thèm {item} lắm!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Khoan khoan đã nha! Quà đáp lễ của mình còn chưa đưa bạn mà!',
        'Mau lại đây đi nào, mình lén giấu quà sau đống cỏ khô kìa!',
        'Cừu con đang giữ quà đáp lễ giúp mình đấy, bạn mau tới lấy nha!',
        'Lần này tới lượt mình tặng bạn nha! Cấm từ chối đấy, nhận đi mà!',
        'Quà gói xong hết rồi, mình bận ôm cừu con nên bạn mau đỡ lấy nha!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi à! Xem kìa xem kìa, cừu con hôm nay tự đứng vững rồi!',
        'Suỵt—bé con này vừa mới ngủ đấy, mình nói nhỏ nhỏ thôi nha.',
        'Mình dậy từ bốn giờ sáng luôn đấy, mấy bé đói kêu be be inh ỏi!',
        'Hì hì, áo bạn dính cọng cỏ kìa, mới từ ngoài ruộng về đúng không?',
        'Vuốt nó thử đi mà! Nhẹ tay thôi nhé, đúng rồi, vuốt dọc lưng ấy!',
        'Chuồng hôm nay lại thêm hai bé cưng nữa, bạn đặt tên giúp mình nha?',
        'Ôi chiếc tạp dề của mình! Sáng mới thay mà đã bị cừu gặm mất góc!',
        'Khai mau, bạn thích cừu hay bê con? Cấm bảo thích cả hai đấy nha!',
        'Nghe nó vừa kêu với bạn không? Nó đang vui mừng chào bạn đấy nha!',
        'Hôm qua bé gà nghịch sổng chuồng, mình đuổi khắp sân mệt muốn xỉu!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oa, tặng mình thật á?! Mở xem ngay bây giờ được không? Đi mà!',
        'Cảm ơn bạn nha! Cừu con ơi xem này, có người tặng quà cho mình nè!',
        'Hì hì, giờ mình vui quá trời luôn, cười tít mắt giấu chẳng nổi nhỉ?',
        'Đợi mình đặt cừu xuống… ôi nó không chịu, bạn nhét vào lòng mình đi!',
        'Oa, đẹp mê luôn ấy! Bạn kiếm đâu ra món xịn thế này vậy hả?',
        'Hôm nay mình đang hơi xìu một tí, nhận quà xong là tỉnh táo ngay!',
        'Cảm ơn cảm ơn bạn nhiều nha! Cừu béo lên mình bế khoe bạn đầu tiên!',
        'Ôi ngại ghê luôn, mình còn chưa kịp chuẩn bị gì tặng lại bạn nữa…',
        'Để đầu giường ngắm mỗi ngày nha! Khoan, để cạnh chuồng cừu hay hơn!',
        'Mình vui vẻ nhận nha! Hôm nay đúng là một ngày siêu tuyệt vời luôn!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'A a a! Đúng là nó rồi! Đúng món mình ao ước bữa giờ phải không?!',
        'Oa, sao bạn tìm được hay vậy! Mình kiếm mãi kiếm mãi chẳng thấy luôn!',
        'Mình cảm động muốn khóc rồi… không được, cừu con đang nhìn kìa!',
        'Mình mới nhắc có một lần mà bạn nhớ luôn á? Bạn tốt quá đi mất!',
        'Khoan đã nha, cho mình nhảy cẫng hai cái… rồi, cảm ơn bạn siêu nhiều!',
        'Cừu con ơi mau xem nè! Điều ước của mình thành thật rồi, sướng quá!',
        'Ôm bạn một cái nhé? Ngại thì thôi, mình ôm thật chặt cừu con vậy!',
        'Trời ơi trời ơi, mình phấn khích thế này tối nay mất ngủ chắc luôn!',
        'Mình cứ tưởng phải gom tiền lâu thật lâu mới mua được cơ, cảm ơn nha!',
        'Đây đích thị là món mình thích nhất năm nay luôn, không gì sánh bằng!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đang ở chỗ mình nè, mau chạy qua lấy nha!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm trên tay rồi à? Thích không nào, mau kể mình nghe đi mà!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mình ra ngoài hít thở đi dạo nè! Cừu con cũng đòi theo, đi vài bước đã nằm lăn ra.',
        'Xem kìa xem kìa, đám mây trắng tròn vo trên trời trông hệt chú cừu mập ú nhỉ?',
        'Chú cừu nào mình cũng đặt tên hay lắm nha, bạn muốn nghe không? Kể lâu lắm đấy!',
        'Mấy chú cá dưới ao cứ nổi lên nhìn mình mãi, chắc chúng đang đói bụng rồi nhỉ?',
        'Cỏ non ven ruộng trông ngon mắt ghê, mấy bé cừu mà thấy chắc chảy nước miếng luôn.',
        'Lúc nãy cừu con thè lưỡi liếm lòng bàn tay mình, nhột đến cười khúc khích, haha!',
        'Bạn ngửi thấy chưa? Trong gió toàn mùi cỏ non thơm ngọt, trời hôm nay đẹp mê luôn!',
        'Mình đang tìm cỏ bốn lá trong bụi cỏ nè, tìm được sẽ cài cạnh tai cừu con nha!',
        'Xe goòng chạy leng keng ồn quá đi, lần nào nghe cừu con cũng giật bắn cả mình.',
        'Dạo xong mình còn phải về ngó chuồng cừu nữa, bạn đi chung với mình cho vui đi mà!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi mưa rồi! Mấy bé cừu bông xù túm tụm trong chuồng, trông ngoan cưng muốn xỉu!',
        'Áo mưa của mình màu vàng rực nè, cừu con cứ nhìn mãi, tưởng mình là bông hoa vàng to!',
        'Ối lỡ giẫm vào vũng nước rồi! Hì hì, nước bắn tung tóe vui ghê, giẫm cái nữa nha!',
        'Cừu con sợ tiếng sấm ầm ầm lắm, mình dạo xíu thôi rồi phải chạy về ôm chúng ngay.',
        'Nghe hạt mưa gõ lộp bộp trên mũ nè, giòn tan vui tai ghê luôn ấy!',
        'Ủa sao bạn ra ngoài không mặc áo mưa thế? Lại đây mình che chung mũ to với nha!',
        'Lông cừu mà dính mưa sẽ nặng trĩu luôn, nên hôm nay mình chẳng thả chúng chạy ngoài!',
        'Trời mưa mùi không khí khác hẳn mùi cỏ non ngày nắng nha, bạn ngửi ra không?',
        'Bạn bảo trời mưa ở trong chuồng, mấy bé cừu có ngứa chân muốn ra giẫm vũng nước không?',
        'Tạnh mưa liệu có cầu vồng không nhỉ? Nếu có mình bế ngay cừu con chạy ra ngắm!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Tới giờ ăn rồi tới giờ ăn rồi! Xếp hàng ngay ngắn, cấm chen nha! …Ôi, chẳng nghe gì cả.',
          'Ăn từ từ thôi ăn từ từ thôi nào, máng còn đầy ắp, có ai giành của bé đâu!',
          'Xem bé tham ăn kia kìa, gặm dính cỏ đầy cả mặt mũi, haha, mắc cười quá đi!',
          'Bé trong góc nhỏ con mãi chẳng chen nổi, mình lén rắc thêm nắm to ngay chân nó nè.',
          'Thức ăn phải rắc thật đều tay nha, kẻo con béo càng béo còn con gầy vẫn đói meo!',
          'Bạn thử rắc một nắm xem sao nhé? Xòe bàn tay ra, hất nhẹ nhàng giống mình nè!',
          'Nghe chúng nhai cỏ sột soạt thấy dịu lòng ghê luôn, mình nghe cả ngày cũng chẳng chán!',
          'Nghe nó kêu be be chưa? Nó đang nói cảm ơn mình đấy, mình hiểu tiếng cừu hết nha!',
          'Ngoan ăn nhiều vào nhé, ăn no căng bụng mới mau lớn tròn lẳn khỏe mạnh, đúng không nào!',
          'Ôi đừng cứ liếm lòng bàn tay mình nữa, nhột quá đi, trên tay hết thức ăn rồi mà!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay mình siêu siêu muốn có {item} nha! Mong từ sáng sớm tới tận giờ luôn!',
        'Cừu con bảo nó cũng thèm {item} kìa! …Hì hì thôi, thật ra là mình muốn đấy.',
        'Hôm nay mà có được {item} nha, mình mừng xoay tại chỗ ba vòng luôn!',
        'Nghe mình nói nghe mình nói nè, {item}! Hôm nay mình chỉ nhớ mỗi nó thôi!',
        'Hì hì, bật mí nhỏ cho bạn nha, hôm nay mình đang mong {item} lắm đấy!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ treo trên xà lán đấy, hôm nào tiện đường ghé lấy nhé.',
        'Tôi để phần quà cho bạn rồi, đừng vội, lúc nào rảnh ghé cũng được.',
        'Ấy, quà đáp lễ bạn chưa lấy nhỉ? Tôi vẫn cất kỹ ở chỗ này đấy.',
        'Món lần trước tôi vẫn dùng tốt lắm, nay tới lượt tôi đáp lễ đấy.',
        'Quà xong cả rồi, lần sau ngang cửa lán bạn cứ ới tôi một tiếng nhé.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Cứ tự nhiên tìm chỗ ngồi nhé, đống cỏ kia êm lắm đấy.',
        'Vàng Già sáng nay chén gọn hai máng cỏ, haha, đúng là ăn khỏe thật.',
        'Đỡ giúp tôi cánh cửa gỗ này với nhé? Cái bản lề lại hơi lỏng rồi.',
        'Nay nắng gắt, mấy con nằm lì trong râm, tôi cũng muốn nằm theo.',
        'Ăn cơm chưa đấy? Bếp vừa nướng khoai nóng hổi, chia bạn một củ nhé.',
        'Dây cương tôi tự bện đấy, mềm êm tay lắm nhé? Bạn sờ thử xem nào.',
        'Vừa chải dọc lưng cho nó xong, khoái quá cứ ư ử suốt, dễ dỗ ghê.',
        'Đừng vội nhé, có gì cứ thong thả kể, tôi đang rảnh nên nghe đây.',
        'Đêm qua mưa làm tôi lo, dậy xem lán tận ba bận, may mà chẳng dột.',
        'Nhìn con trong góc kìa, cứ thích chen sát mép, tính cũng bướng ghê.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Haha, còn cất công mang quà cho tôi à? Mình khách sáo làm gì chứ.',
        'Đợi tôi lau tay đã nhé, mới cho ăn xong, tay toàn mùi cỏ khô thôi.',
        'Ồ, món này thực tế ghê đấy! Cảm ơn nhiều nhé, bạn thật chu đáo.',
        'Tôi dân quê chẳng biết nói lời hoa mỹ, chỉ thấy trong lòng vui lắm.',
        'Nhìn kìa, bác bò cũng tò mò thò đầu lại ngó hai cái đấy, haha!',
        'Tôi treo ngay cửa lán nhé, ngày nào ra vào ngước lên cũng thấy.',
        'Ôi, tôi chỉ là kẻ chăn nuôi bình thường, đâu dám để bạn tốn kém.',
        'Thế tôi mạnh dạn nhận nhé! Lần sau qua tôi đãi khoai nướng thả ga.',
        'Món này chắc chắn thực tế quá, đúng gu của tôi luôn, thích mê đấy!',
        'Cảm ơn nhiều nhé! Bạn cũng đừng đứng mãi, kéo ghế ngồi nghỉ chút đã.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Món này hay quá đi mất, trúng phóc ý tôi luôn đấy!',
        'Ối giời ơi, sao bạn đoán trúng món tôi đang nghĩ trong bụng thế nhỉ?',
        'Hôm nọ tôi chỉ tiện miệng lẩm bẩm vài câu, thế mà bạn để tâm thật à!',
        'Này, nhìn tôi cười chẳng khép miệng nổi đây, hôm nay gặp hên thật!',
        'Chà, tôi còn định đợi xong vụ thu hoạch mới ra chợ thử vận may cơ.',
        'Tối nay phải cho đám trong lán thêm nắm cỏ ngon, cùng chung vui nào!',
        'Kết bạn với bạn đúng là chẳng uổng chút nào, quá chu đáo luôn!',
        'Tôi phải mang ngay cho Vàng Già xem mới được, nó thấy chắc cũng mừng.',
        'Ấy, tôi vụng ăn nói chẳng biết khen, chỉ biết trong lòng… sướng rơn!',
        'Điều tôi mong bấy lâu được bạn lo trọn rồi, cảm ơn bạn nhiều lắm!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi để sẵn ở đây đấy, khi nào tiện đường ghé lấy nhé.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc tay rồi chứ? Đi thong thả nhé, nhớ nhìn đường đấy.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tranh thủ trời nắng ấm ra dạo phơi lưng chút, xương cốt thấy khoan khoái hẳn ra.',
        'Thong thả lững thững hết vòng sân, chậm ngang hồi tôi dắt bò đi dạo ấy nhỉ, hà.',
        'Nhìn bầy cừu trong chuồng kìa, ăn no rồi lăn ra cỏ nằm, biết hưởng thụ hơn tôi nhiều.',
        'Bóng cây ven ao gió thổi mát rượi, rảnh rỗi tôi cứ hay ra đó ngồi bện dây cương đấy.',
        'Đừng vội mà, cứ đi từ từ thôi, hôm nay gia súc ngoan cả nên mọi việc đều xuôi chèo.',
        'Nãy trên đường nhặt được hòn đá tròn mịn lắm, mang về vừa khéo mài móng cho Vàng Già.',
        'Nhìn bãi cỏ dại ngoài bờ ruộng mọc tốt ghê, hôm nào cắt hai bó đủ ăn mấy hôm liền.',
        'Này bạn hít sâu một hơi mà xem, trong gió thoảng mùi cỏ phơi khô thơm dễ chịu lắm.',
        'Xe goòng thỉnh thoảng lại leng keng một hồi, vài hôm đầu còn giật mình chứ giờ quen rồi.',
        'Đi mỏi chân chưa? Đống cỏ khô kia êm lắm đấy, hai đứa mình tựa lưng nghỉ chút đi nào.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rơi rồi kìa, đám gia súc ngoan ngoãn ở trong chuồng hết, tôi ra ngó một vòng thôi.',
        'Áo mưa này mặc lâu vai hơi chật một tẹo, năm ngoái tôi cũng cứ mặc tạm thế mà qua mùa.',
        'Mưa rả rích nhẹ nhàng thế này tốt lắm, đất uống no nước thì cỏ non mới lên xanh tốt.',
        'Mái lán hôm nọ tôi mới trèo lên vá kín mít rồi, lần này mưa to cỡ nào cũng khỏi dột.',
        'Ồ, bạn cũng ra đi dạo dưới mưa à? Haha, đúng là hai đứa cùng chung sở thích nhé.',
        'Đường lầy lội nhớ bước chậm thôi đấy, trơn lắm, lỡ ngã một cái là ê ẩm cả người.',
        'Nghe tiếng mưa rơi rào rạt tự dưng buồn ngủ ghê, lát về lán tôi tựa đống cỏ chợp mắt tí.',
        'Trời mưa đám gia súc lười cử động ăn cũng ít hơn, tôi tiện thể đỡ tốn sức nghỉ xả hơi.',
        'Lát về lán trú mưa tôi tiện tay nướng cho bạn củ khoai nóng cầm ấm tay nhé.',
        'Đứng đây ngắm hạt mưa rơi loang từng vòng nước dưới vũng, lòng thấy bình yên lạ.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Nào nào, tới bữa rồi! Ăn từ từ kẻo nghẹn nhé, hôm nay cỏ khô đầy ắp ăn thả ga luôn!',
          'Nắm to này cố tình hất xa chút, để phần cho con tính bướng cứ hay nép ngoài rìa đấy.',
          'Nghe tiếng chúng nhai cỏ rôm rốp kìa, ăn ngon miệng quá đi, nghe mà thấy yên lòng.',
          'Nay tôi tiện tay trộn thêm tí muối hột vào thức ăn, thảo nào cả lũ ăn hăng thế.',
          'Nhìn con kia bụng đã tròn căng rồi mà vẫn cố chen vào, đúng là cái đồ tham ăn mà!',
          'Bạn có muốn bốc thử một nắm rắc không? Đừng vội, thả lỏng cổ tay vung nhẹ là được.',
          'Đứng cạnh nhìn chúng ăn ngon lành thế này, bụng tôi cũng sôi ùng ục theo rồi, haha!',
          'Đừng chen đừng chen, cứ lần lượt từng con nào, hôm nay phần nhiều, đứa nào cũng có!',
          'Ăn xong bữa no nê này, chiều thả chúng ra phơi nắng ấm là mau lớn mau chắc thịt lắm.',
          'Rắc thức ăn cũng phải coi hướng gió đấy nhé, đứng xuôi chiều gió kẻo bụi bay vào mắt.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi đang nghĩ bụng, hôm nay mà có {item} thì đúng là sướng hết chỗ nói.',
        'Đừng vội nhé, hôm nào tiện đường bạn mang giúp tôi một phần {item} là được.',
        'Nhắc tới {item} nhé… hà, mới nghĩ trong đầu thôi đã thấy vui cả người rồi.',
        'Gia súc ăn ngon lành, tôi cũng thấy lòng rộn ràng mong có phần {item}, haha.',
        'Tâm sự nhỏ với bạn một điều ước nhé: tôi thích {item} lắm, nói ra nhẹ hẳn lòng.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi chuẩn bị quà đáp lễ rồi đấy, để ngay ở lán bên ruộng nhé.',
        'Quà xong rồi nhé, lúc qua lấy tiện ghé ngắm mầm non luôn nha?',
        'Lần này tới lượt tôi tặng nhé, đợi bạn qua rồi mình cùng mở nha?',
        'Quà đáp lễ tôi vẫn giữ ở đây, lúc nào rảnh bạn ghé cũng được nhé.',
        'Món quà này tôi chọn mãi mới ưng ý đấy, rảnh thì qua xem thử nhé.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi à? Cẩn thận chân nhé, luống này vừa nhú mầm non đấy.',
        'Nhìn chiếc lá này xem, hôm qua còn cuộn mép mà nay xòe ra rồi đấy.',
        'Sương sớm chưa khô hẳn đâu, bước xuống ruộng sẽ ướt giày đấy nhé.',
        'Luống ba hơi thấp hơn bên cạnh, tôi đang xem phải do đất khô không.',
        'Mấy cây này hơi vàng đầu lá… bạn nói đi nhé, lát tôi xem kỹ lại.',
        'Nắng hôm nay ấm dịu ghê, cây con ngoài ruộng vươn thẳng hết rồi.',
        'Ngồi xuống xem gần nhé, từ góc này thấy cả rễ mới nhú dưới đất đấy.',
        'Đêm qua chắc có sâu ghé qua rồi, mép lá thêm vài vết gặm bé xíu.',
        'Tôi vừa đếm rồi, mảnh này lên bốn hai cây, còn ba cây đang cố nhú.',
        'Gió thổi qua là sóng lúa xào xạc từng lớp, bạn có nghe thấy không?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Á, tặng tôi đấy à? Đợi chút nhé, tay tôi vẫn còn dính chút bùn đất.',
        'Cảm ơn bạn nhé… nhắc mới nhớ, lâu lắm rồi tôi mới lại được tặng quà.',
        'Tôi cất tạm nhé, về rửa tay sạch rồi mới xem kỹ, giờ sợ làm bẩn.',
        'Ừm, đẹp thật đấy, màu gần như y hệt bông hoa nhỏ vừa nở ngoài ruộng.',
        'Cảm ơn bạn nhé, nay cây lớn tốt lại có quà, hai chuyện vui luôn.',
        'Chọn đúng ý tôi thế này, chắc ở tiệm bạn cũng ngắm chọn lâu lắm nhỉ?',
        'Thế tôi cất giữ cẩn thận nhé, đặt bên bậu cửa để sáng nào cũng thấy.',
        'À… vui quá thành ra chẳng biết nói gì nữa, cảm ơn bạn nhiều lắm.',
        'Cứ tưởng hôm nay chỉ bình lặng ngắm cây thôi, chẳng ngờ có bất ngờ.',
        'Bận rộn thế mà bạn vẫn nhớ ghé thăm tôi, lòng tôi thấy ấm áp hẳn đấy.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Đúng là nó rồi, tôi nhìn thoáng qua đã nhận ra ngay, thích thật đấy.',
        'Rõ ràng tôi chỉ tiện miệng nhắc đúng một lần ngoài bờ ruộng thôi mà…',
        'Đợi chút nhé, để tôi ghé gần nhìn kỹ… ôi, đúng thật là nó rồi!',
        'Tôi mong nó lâu lắm rồi đấy, lâu tới mức bình thường chẳng dám nghĩ.',
        'Tôi… chẳng biết cảm ơn sao cho đủ, sống mũi hơi cay cay rồi này.',
        'Hóa ra bạn vẫn luôn nhớ đấy à, thật sự để tâm lời tôi nói cơ đấy.',
        'Từ giờ ngày nào tôi cũng ngắm nó thật kỹ, như chăm từng mầm non vậy.',
        'Cảm ơn bạn nhé, cả vụ này hôm nay chắc chắn là ngày tôi vui nhất.',
        'Tôi còn định xong vụ này mới tự mình thong thả đi tìm cơ…',
        'Cầm món mình thích thế này trên tay, tim cứ đập nhanh thêm nửa nhịp.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi cất kỹ trong lán rồi nhé, rảnh bạn nhớ ghé lấy nha.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc tay rồi chứ? Về nhà nhớ thong thả ngắm kỹ nó nữa nhé.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mỗi lần đi tới bờ ruộng là chân tôi tự dưng dừng lại… cứ muốn ngắm mầm non thêm chút.',
        'Bạn lắng nghe nhé, gió lướt qua bông lúa thì xào xạc, qua tán lá lại rì rào, êm lắm.',
        'Lúc đi ngang chuồng cừu tôi để ý thấy đất bên ấy sẫm màu hơn đất ruộng mình một chút.',
        'Vừa nãy có chú bọ rùa đỏ đậu nhẹ lên tay áo tôi, thấy dễ thương quá nên chẳng nỡ đuổi.',
        'Hôm nay mây mỏng nắng xuyên qua thật dịu, chắc chắn không làm cháy mấy chiếc lá non đâu.',
        'Rêu xanh ven bờ đá ao cá mọc mịn như nhung ấy, nãy tôi ngồi xổm ngắm cả một lúc lâu.',
        '…Bạn bước chậm lại một chút nhé, như vậy tôi mới yên tâm đi theo kịp bước chân bạn.',
        'Cây lớn trong sân dạo này mặt dưới vài chiếc lá hơi bạc màu, lát tôi phải ra xem thử.',
        'Tôi vừa tản bộ vừa nghĩ xem vụ sau trống mảnh ruộng kia thì nên trồng giống gì cho hợp.',
        'Bạn cũng thích thong thả dạo quanh sân thế này à? Yên ắng nhẹ nhàng, thích thật đấy.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa… hôm nay đỡ phải mất công tưới nước, mấy cây con ngoài ruộng tự uống no.',
        'Mũ áo mưa này hơi rộng so với tôi, cứ tuột xuống trán che khuất làm khó nhìn ruộng quá.',
        'Bạn thử lắng nghe nhé, tiếng mưa rơi trên lá và rơi xuống đất nghe khác hẳn nhau đấy.',
        'Mưa mà nặng hạt thêm chút nữa là mấy luống thấp dễ đọng nước, tôi phải ra kiểm tra ngay.',
        'Cứ sau mỗi trận mưa đẫm là đất lại nhú lên bao nhiêu mầm mới, nghĩ thôi đã thấy mong rồi.',
        'Ôi… giày giẫm bùn ướt hết rồi, nhưng không sao đâu, đất ngoài ruộng cũng đang ẩm mịn mà.',
        'Mưa làm mấy chú giun bò lên mặt đất thở đấy, bạn đi đứng nhớ nhìn chân kẻo giẫm phải nhé.',
        'Thật ra mưa bụi lất phất thế này dưỡng đất tốt nhất, đất mềm tơi để rễ cây đâm sâu hơn.',
        'Nãy tôi đứng lặng dưới hiên khá lâu, ngắm nước mưa rửa lá cây xanh mướt sáng bóng lên.',
        'Ruộng đồng ngày mưa thoảng hương thơm mát dịu, ngửi cứ y như mùi đất mới vừa xới lên.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tưới cây nhớ rót từ từ sát gốc nhé, đừng tưới thẳng lên mấy chiếc lá non đấy.',
          'Phải nghiêng bình rót thật chậm rãi, như vậy đất mới thong thả thấm đều từng chút một.',
          'Mấy cây con này chắc đang khát lắm, đất quanh gốc lúc nào cũng khô nhanh hơn chỗ khác.',
          '…Bạn nhìn kìa, mới tưới xong chưa bao lâu mà mấy chiếc lá héo đã tươi tỉnh ngẩng lên rồi.',
          'Cẩn thận tưới hết luống trước mặt này là nước trong bình cũng vừa vặn cạn đáy đấy.',
          'Thật ra tưới vào sáng sớm là hợp nhất nhé, lúc ấy nắng còn dịu nên cây không bị cháy lá.',
          'Tiếng nước thấm dần vào đất khẽ lắm luôn, phải ngồi xổm ghé sát lại mới nghe thấy đấy.',
          'Cây này hôm qua trông hơi rũ xuống một chút, hôm nay tôi cố tình tưới thêm cho nó ít nước.',
          'Bạn cũng muốn tưới thử không? Hạ thấp vòi xuống nhé, dòng nước nhẹ thôi kẻo ngã cây non.',
          'Bạn xem kìa, màu đất dần sẫm lại và ẩm mượt lên rồi, thế là chúng uống vừa đủ rồi đấy.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Nhắc mới nhớ nhé, hôm nay trong lòng tôi hơi muốn có {item} đấy.',
        'Ngồi ngoài bờ ruộng nghĩ mãi một hồi… quả nhiên vẫn thích có {item} nhỉ.',
        'Nếu có được {item}, tôi sẽ đặt ngay chỗ mở cửa sổ ra là thấy mầm non đấy.',
        'Bạn đừng cười tôi nhé, thật ra tôi đã lén mong có {item} mấy hôm rồi.',
        'Mầm non hôm nay đang mong nước mưa, còn tôi thì… đang mong {item} đấy.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi, chẳng đắt nhưng hữu dụng lắm, qua lấy đi.',
        'Tôi để phần quà cho bạn đấy, mau qua lấy kẻo để lâu lại hỏng mất.',
        'Quà đặt ngay cạnh giỏ giống đấy, tiện đường thì ghé xách về nhé.',
        'Nhận mãi sao được, tôi cũng đáp lễ bạn một món đây, cầm lấy đi!',
        'Quà tôi gói ghém gọn cả rồi, lúc nào rảnh ghé qua lấy nhé.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Nhìn dưới chân nhé, kẻo giẫm vào hạt tôi mới gieo đấy.',
        'Cán cuốc lại lỏng, quấn chặt hai vòng dây gai là dùng tiếp được!',
        'Sáng rơi nắm hạt xuống rãnh, tiếc quá tôi bò ra nhặt mãi mới xong!',
        'Mua giỏ mới phí tiền! Giỏ cũ vá lại nan vẫn dùng tốt ba năm nữa!',
        'Này, cổ tay áo bạn sứt chỉ rồi, khâu sớm đi kẻo càng rách to đấy.',
        'Bao hạt này tôi tự để từ năm ngoái, tốt gấp mấy lần hạt mua đấy!',
        'Ừ, ngồi đi, có việc thì nói thẳng, rảnh thì ngồi chơi cũng được.',
        'Ấy đừng vứt mảnh vải cũ đó! Giặt đi còn lau cuốc được, phí lắm.',
        'Nhìn trời này sắp đổ mưa rồi, tôi phải khiêng ngay bao hạt vào lán.',
        'Nửa cái bánh thừa đừng vứt nhé, đưa tôi bóp vụn cho gà ăn quá hời!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cất công mua cho tôi à? Tốn tiền làm gì… thôi được rồi, tôi nhận đấy.',
        'Ối chà, còn phiền bạn nhớ tới tôi nữa, cảm ơn bạn nhiều lắm nhé!',
        'Món này làm chắc chắn ghê đấy, giữ kỹ thì dùng được cả mấy năm.',
        'Yên tâm nhé, tôi sẽ dùng hằng ngày, chẳng để bám bụi phí phạm đâu.',
        'Giấy gói ngoài đừng xé rách nhé, tôi vuốt phẳng để dành gói hạt!',
        'Lại tiêu hoang rồi? …Thôi, lần này tôi nhận, lần sau đừng mua nhé!',
        'Đồ thực tế hợp dùng lắm, thế tôi không khách sáo nữa, nhận nhé!',
        'Cảm ơn nhé! Tôi vụng ăn nói, nhưng tấm lòng của bạn tôi nhớ kỹ đấy.',
        'Ừ, bạn chọn đồ chuẩn ghê, bền đẹp hơn hẳn đồ tôi tự ra chợ mua đấy.',
        'Tôi cất vào giỏ hạt nhé, chỗ đó khô thoáng, để vào là yên tâm nhất.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món này… tôi ra chợ ngắm mấy lần rồi mà cứ tiếc tiền chẳng dám mua!',
        'Ối, sao bạn biết tôi mong món này? Tôi mới lẩm bẩm đúng một câu mà!',
        'Ừm… ôi, tốt thật đấy! Cảm ơn bạn nhiều lắm, ân tình này tôi nhớ kỹ!',
        'Tôi định ráng nhịn tới năm sau mới mua, ai dè bạn mang tới luôn!',
        'Chắc tốn khối tiền nhỉ? …Thôi chẳng hỏi nữa, kẻo lại xót thay bạn.',
        'Trí nhớ bạn giỏi hơn tôi nhiều, đến tôi còn sắp quên béng mất rồi.',
        'Phải tìm mảnh vải cũ bọc thật kỹ mới được, kẻo va đập trầy xước mất!',
        'Hì hì… chẳng giấu gì bạn, hôm nay nhận được món này tôi vui lắm luôn!',
        'Thế là khỏi phải canh cánh nghĩ mãi nữa rồi, cảm ơn bạn nhiều lắm!',
        'Yên tâm, món quý thế này tôi nhất định giữ gìn dùng cho tới già!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi vẫn để gọn ở chỗ tôi đấy, rảnh thì mau qua lấy nhé.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cất kỹ nhé, đi đường nhớ để ý kẻo làm rơi mất giữa chừng đấy!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Rảnh rỗi ra đi dạo vài bước, tiện cúi xuống ngó xem bờ ruộng có rơi hạt giống nào không.',
        'Nhìn viên gạch lành lặn bên bờ ruộng kia kìa, nhặt về kê dưới giỏ hạt chống ẩm vừa khéo!',
        'Phân cừu dọn từ chuồng ra tuyệt đối đừng phí nhé, phơi kỹ lên bón ruộng tốt hết biết đấy.',
        'Ven bờ ao mọc bao nhiêu là rong rêu kìa, rảnh vớt về ủ hố phân, đỡ khối tiền mua phân!',
        'Ừ, nắng gió hôm nay vừa vặn thật đấy, đất ruộng ráo ẩm nhanh, đỡ phải lo nhiều.',
        'Đoạn dây gai ai vứt bừa ra đường thế? Còn chắc lắm, tôi nhặt về buộc rào vừa hay!',
        'Đá vụn rơi từ xe goòng đừng quét xuống rãnh nhé, gom lại đắp chỗ đường lồi lõm quá tiện.',
        'Đằng nào lúc này cũng đang rảnh, đi một vòng xem góc nào còn khai thêm được một luống!',
        'Này, dây giày bạn tuột lê dưới đất rồi kìa! Mau cúi xuống buộc chặt kẻo giẫm vấp ngã đấy.',
        'Nhân lúc hôm nay nắng tốt thế này, chiều tôi phải trải hạt giống dự trữ ra chiếu phơi kỹ.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa thế này tốt lắm! Trời tưới ruộng giúp, đỡ cho tôi gánh nước muốn còng lưng.',
        'Chiếc áo mưa tôi mặc là may từ bao tải cũ đấy, trông xấu chứ che mưa bền bỉ lắm nhé!',
        'Trước lúc sấm nổ tôi đã cất hết bao hạt giống vào nhà rồi, chẳng ướt giọt nào, yên tâm!',
        'Dưới hiên tôi xếp sẵn thùng hứng nước mưa rồi, mai tưới rau đỡ tốn nước giếng!',
        'Mưa lầy lội chẳng ra ruộng được, vừa khéo ngồi trong lán sửa chặt lại mấy cây cuốc cũ.',
        'Ừ, trận mưa này cuối cùng cũng ngấm sâu xuống đất rồi, mầm khỏe đủ uống mấy hôm liền.',
        'Đi đứng nhìn đường đừng giẫm vũng bùn nhé, bẩn giày lát về giặt lại tốn thêm nước đấy!',
        'Mưa nặng hạt quá rồi, tôi phải vác xẻng ra khơi bớt nước đọng ở rãnh ngay.',
        'Ối bạn cũng ra mưa à? Không mặc áo mưa thì lấy tấm vải dầu của tôi che đầu đi!',
        'Đợi tạnh mưa đất mềm nhũn ra, sáng mai cuốc đất đỡ hẳn nửa công sức, quá ổn luôn!',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tưới cây là phải tưới trúng ngay gốc rễ đấy, một giọt nước cũng không được để phí!',
          'Đừng thấy nước giếng miễn phí mà xài sang, mạch nước quý lắm, phải dùng dè thôi!',
          'Ừ, nhìn màu đất là luống này đủ nước rồi, tiết kiệm nào, sang tưới luống sau.',
          'Tưới nước phải biết chừng mực nhé, quá tay dễ úng thối rễ, ít quá lại thành công cốc!',
          'Đợt trước đáy bình cũ thủng lỗ kim, tôi lấy sáp ong bịt kín lại, giờ vẫn dùng phà phà!',
          'Bạn đứng xích sang bên chút nhé, đứng sát vòi quá bắn ướt giày tất chẳng đáng đâu.',
          'Đợi chiều muộn nắng tắt mới tưới là khôn nhất đấy, nước đỡ bị nắng hong khô phí mất.',
          'Nhìn mấy cây non này vươn cao khỏe ghê chưa, bõ công tôi dậy sớm thức khuya chăm bẵm!',
          'Ối lỡ tay đổ mấy giọt ra lối bờ rồi! …Phí mất ngụm nước ngon, tiếc đứt ruột.',
          'Tưới gọn hết khoảng lớn trước mặt này là mình ra bờ ruộng ngồi nghỉ lấy hơi được rồi.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật lòng nhé, hôm nay tôi thích có {item} lắm… chỉ mong mỗi món đó thôi.',
        'Ừ, đang thiếu một phần {item} đây, nhưng tính keo kiệt chẳng nỡ tự bỏ tiền mua.',
        'Hôm nào bạn đi ngang tiện đường thì mang giúp tôi một phần {item} được không?',
        'Món {item} đó tôi ngắm mấy bận rồi, nghĩ đi nghĩ lại vẫn thấy thích thật đấy.',
        'Giỏ hạt cũ vừa vá chắc lại xong, giờ trong bụng chỉ còn mỗi niềm mong {item} thôi.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Tôi có để phần quà đáp lễ cho bạn, lại lấy nhé.',
        'Ừm, có món đồ muốn đưa bạn, lại gần chút nhé.',
        'Quà đáp lễ tôi đặt ngay dưới đèn đấy, bạn lấy đi.',
        '…Tôi chuẩn bị quà đáp lễ rồi, bạn nhận lấy nhé.',
        'Tôi đang chờ bạn đấy, quà đáp lễ còn chưa đưa mà.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Ừm, bạn tới rồi à.',
        'Đèn trong hầm đều sáng cả rồi, bạn yên tâm nhé.',
        'Đường hầm tôi vừa kiểm qua một lượt, ổn lắm.',
        '…Hôm nay bạn cũng tới à, thích thật đấy.',
        'Hôm nay trong vách đá có tiếng nước khẽ lắm.',
        'Quai mũ hơi lỏng rồi kìa, bạn cài chặt nhé.',
        '…Lắng nghe kỹ thì đá cũng như đang khẽ vang đấy.',
        'Mệt thì ngồi nghỉ một lát đi nhé, đừng vội.',
        '…Bấc đèn mỏ vừa mới thay xong, sáng hẳn ra đấy.',
        'Má bạn dính chút bụi rồi kìa… để tôi lau giúp nhé.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…Món này tặng tôi à? Cảm ơn bạn nhé.',
        '…Ừm, cảm ơn bạn, tôi thích lắm đấy.',
        'Vậy tôi cẩn thận nhận nhé, cảm ơn bạn.',
        '…Thích thật đấy, cảm ơn bạn đã nhớ tới tôi.',
        'Tôi đặt nó cạnh đèn mỏ nhé, ngước lên là thấy.',
        '…Màu sắc đẹp thật đấy, tôi thích lắm.',
        'Cảm ơn bạn… ý tôi là, tôi vui thật đấy.',
        '…Tôi sẽ cất giữ thật kỹ, bạn yên tâm nhé.',
        'Ừm, cầm trên tay thấy ấm lắm, tôi rất thích.',
        'Cảm ơn nhé… lần sau tôi dẫn bạn xem tinh thể phát sáng.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Á! Không ngờ lại đúng là món này đấy.',
        'Chính là nó… món tôi vẫn luôn nghĩ tới đấy.',
        '…Hóa ra bạn vẫn luôn nhớ à, cảm ơn bạn nhé.',
        'Món này tôi đã mong lâu lắm rồi… vui thật đấy.',
        '…Cho tôi cầm ngắm thêm một lát nhé, đẹp quá.',
        '…Cảm ơn bạn, thật sự cảm ơn bạn nhiều lắm.',
        'Lát nữa tôi mang ra dưới đèn mỏ ngắm kỹ lại nhé.',
        '…Thích quá đi, còn thích hơn cả tôi tưởng nữa.',
        'Mừng quá đến chẳng biết nói gì nữa… cảm ơn bạn nhé.',
        '…Niềm vui hôm nay, tôi sẽ nhớ thật lâu đấy.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Quà đáp lễ tôi để sẵn rồi, bạn lại lấy nhé.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Ừm, bạn nhớ cầm cho chắc nhé.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…Ngoài này sáng thật đấy, nắng chiếu lên người ấm áp quá.',
        'Gió thổi ấm dịu lắm, dễ chịu hơn ở trong hầm mỏ nhiều nhỉ.',
        '…Xe goòng lại chạy đều đặn rồi, ổn thật đấy.',
        'Tiếng sóng biển từ xa vang vọng, nghe hơi giống tiếng dội trong hầm đấy.',
        'Vừa nãy có chú cừu con nghiêng đầu nhìn tôi mãi, ngoan thật đấy.',
        '…Hiếm khi ra ngoài thong thả dạo một lát, thấy nhẹ lòng hơn hẳn.',
        'Nắng sáng quá đi, mới ra khỏi mỏ nên tôi cứ hơi muốn nheo mắt lại.',
        'Mặt nước ao cá đang in bóng mây trôi bồng bềnh kìa.',
        'Bạn cũng ra tản bộ à? …Vậy mình đi chậm cùng nhau một lát nhé.',
        '…Bước lên bãi cỏ mềm êm quá, khác hẳn nền đá trong hầm mỏ nhỉ.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Trời đổ mưa rồi kìa, không khí mát lạnh hẳn.',
        'Vành mũ áo mưa cứ nhỏ nước tí tách mãi thôi.',
        'Trời mưa rồi, tôi phải ra cửa mỏ xem nước có đọng không nhé.',
        '…Lặng lẽ nghe tiếng hạt mưa rơi cũng thấy hay lắm đấy.',
        'Đường đá dính mưa trơn lắm, bạn bước chậm thôi nhé.',
        'Đèn mỏ tôi đã đậy chụp cẩn thận rồi, không sợ nước vào đâu.',
        '…Ngắm nước mưa chảy xuôi theo sườn dốc, thấy yên bình thật đấy.',
        'Ấy, bạn ra ngoài mà không mặc áo mưa à… mau vào trú đi nhé.',
        'Ngoài trời dù mưa nhưng bên trong hầm mỏ vẫn khô ráo lắm đấy.',
        '…Tôi lỡ giẫm phải vũng nước rồi, mát lạnh luôn.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Hôm nay trong lòng tôi khá muốn có {item} đấy.',
        'Nhắc mới nhớ nhé, dạo này tôi hơi thích {item}.',
        '…Nếu hôm nay mà có {item} thì chắc thích lắm nhỉ.',
        'Cạnh đèn mỏ còn trống một góc, tôi muốn đặt {item} ở đó.',
        '…À này, nếu rảnh bạn mang giúp tôi một phần {item} nhé?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà ở tầng hai giá dụng cụ đấy, lúc xuống hầm nhớ cầm về nhé.',
        'Tôi có chuẩn bị quà đáp lễ cho bạn đấy, ra khỏi mỏ nhớ ghé lấy nhé.',
        'Quà đáp lễ tôi chuẩn bị xong rồi, trước khi tan ca nhớ qua lấy nhé.',
        'Có qua có lại mà, tôi cũng có quà cho bạn, ghé đây tôi trao tận tay.',
        'Quà đáp lễ đặt ngay bàn phòng đèn đấy, cửa không khóa, cứ vào lấy.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Xuống rồi à? Vào hầm nhớ đội mũ bảo hộ cho chắc nhé, đừng chủ quan.',
        'Hầm số ba hơi thấm nước, tôi vừa chặn kín rồi, khoan vào bên đó nhé.',
        'Dầu đèn tôi vừa châm đầy cả loạt rồi, sáng rõ, đủ soi suốt cả ngày.',
        'Lần trước dùng xong bạn xếp dụng cụ lên giá gọn lắm, khá đấy.',
        'Mối nối ray đoạn bảy hơi lỏng, tôi vừa dùng cờ lê siết chặt lại rồi.',
        'Cửa hầm gió lùa mạnh lắm, kẻo cảm lạnh, vào nhà nói chuyện nhé.',
        'Hôm nay nhiều hơn hôm qua hai xe quặng tốt, tiến độ ổn định lắm.',
        'Tôi vừa tuần tra hầm xong, đang nghỉ chút, bạn cũng kéo ghế ngồi đi.',
        'Dạo này ngủ có đủ giấc không đấy? Mắt hơi thâm rồi, đừng thức cố nhé.',
        'Kính chiếc đèn lồng kia bị nứt một vệt rồi, chiều tôi phải thay sớm.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Mang cho tôi à? Cảm ơn nhé, đợi tôi treo chắc chiếc đèn này lên đã.',
        'Tôi nhận nhé, món bạn chọn làm rất chắc tay, đúng là đồ tốt đấy.',
        'Cảm ơn nhé, tôi cất ở phòng đèn, không mang xuống hầm kẻo va hỏng.',
        'Không ngờ bạn lại nhớ mang quà tặng tôi… thật sự cảm ơn bạn nhiều.',
        'Món này ngày thường dùng rất được việc đấy, cảm ơn bạn đã có lòng.',
        'Lần sau đừng tốn kém thế nhé, nhưng nói thật lòng là tôi rất thích.',
        'Cảm ơn bạn nhiều, tôi cất gọn trước đã, tối tan ca rồi ngắm kỹ sau.',
        'Ừ, món này hợp tính tôi lắm, mắt chọn đồ của bạn khá thật đấy.',
        'Thế tôi yên tâm nhận nhé, lần sau bạn xuống hầm sâu tôi đi cùng.',
        'Cảm ơn nhé, suốt ngày lúi húi trong mỏ, hiếm ai nhớ tới tôi thế này.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ấy, đây chẳng phải món trước tôi nhắc sao? Bạn nhớ thật luôn à.',
        'Món này tôi tìm suốt hai tháng chẳng thấy đâu, cảm ơn bạn nhiều lắm!',
        'Đợi tôi một chút nhé, để tôi bình tĩnh lại đã… rồi, mừng thật đấy.',
        'Thường tôi ít cười tươi thế này lắm, nhưng hôm nay đúng là ngoại lệ.',
        'Y hệt như trong đầu tôi vẫn nghĩ đấy, mà tay nghề làm cũng quá chuẩn.',
        'Bạn cất công tìm cho tôi à? Thế tôi phải cảm ơn bạn thật đàng hoàng.',
        '…Vốn tưởng mình buột miệng nói thế chẳng ai nhớ, cảm ơn nhiều lắm.',
        'Tối nay vừa tan ca là việc đầu tiên tôi làm sẽ là lấy nó ra ngắm kỹ.',
        'Để tôi đưa ra dưới đèn lồng xem kỹ lại nào… ừm, không lệch chút nào!',
        'Nói thật nhé, nhận được món này tôi mừng chỉ muốn bật cười thôi.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi để ở phòng đèn đấy, trước khi tan ca ghé lấy nhé.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Rồi, trao tận tay bạn rồi nhé, cầm cho chắc tay vào đấy.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra khỏi mỏ hít thở chút nhé, mới bước ra nắng ngoài trời mắt vẫn còn hơi chói.',
        'Xe goòng chở đầy quặng vừa về rồi kìa, tôi nhẩm giờ thấy chuyến nào cũng rất chuẩn.',
        'Đi đường nhớ nhìn dưới chân đấy, đừng chỉ ngước lên trời, trong sân cũng có chỗ lồi lõm.',
        'Gió thổi từ phía biển vào mát mẻ thật đấy, trong lành hơn hẳn gió lùa trong hầm mỏ.',
        'Nãy ngang chuồng cừu thấy có thanh rào bị lỏng, tôi tiện đường sang báo bên chăn nuôi.',
        'Mấy việc đồng áng ngoài mỏ tôi không rành lắm, nhưng đứng xem mọi người làm cũng thú vị.',
        'Bên nhà kho đèn đang sáng kìa, chắc có người đang cẩn thận kiểm hàng bên trong rồi.',
        'Ban ngày tôi cũng quen tay xách theo chiếc đèn lồng này, không cầm thấy cứ thiếu thiếu.',
        'Bạn cũng ra đi dạo à? Tốt đấy, nhưng tản bộ đừng đi sâu vào phía cửa mỏ nhé.',
        'Đặt chân lên đất bờ ruộng thấy mềm êm hơn hẳn nền đá cứng trong đường hầm mình nhỉ.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, tôi phải tự ra cửa mỏ kiểm tra rãnh thoát nước, không chủ quan được.',
        'Chiếc áo mưa này vải dày dặn lắm, mỏ phát đồng loạt đấy, mưa to mấy cũng chẳng thấm.',
        'Trời mưa mặt ray trơn lắm, tôi vừa dặn chạy xe goòng chậm lại cho vững chắc rồi.',
        'Bạn đi dạo tuyệt đối đừng tới gần cửa mỏ nhé, trời mưa đá vụn ngấm nước dễ lăn xuống.',
        'Đèn lồng tôi lắp sẵn chụp chắn mưa rồi, gió mạnh mưa to thế nào cũng chẳng tắt được.',
        'Tiếng mưa nghe trong hầm thì trầm đục, bước ra ngoài này nghe lại giòn tan hẳn nhỉ.',
        'Vũng nước trước mặt trông nông nhưng cũng đừng bước thẳng qua, biết đâu bên dưới có hố.',
        'Trước khi trận mưa này tạnh hẳn, tôi cứ đứng canh quanh cửa mỏ thế này cho yên tâm.',
        'Kéo vành mũ áo mưa thấp xuống chút đi nhé, kẻo nước mưa theo gió tạt vào cổ áo đấy.',
        'Gặp trời mưa thế này, theo lệ xuống hầm tuần tra phải thêm một người, tôi đi cùng luôn.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói mới nhớ, hôm nay tôi muốn có {item} đấy, nhưng đừng vội, rảnh hẵng tính.',
        'Tiện miệng nhắc bạn một câu nhé, dạo này tôi đang tìm một phần {item}.',
        'Hôm nay tan ca mà có được {item} thì đúng là trọn vẹn cả một ngày đấy.',
        'Món {item} đó tôi tìm khá lâu rồi, hôm nay trong lòng vẫn cứ nhớ tới nó.',
        'Chỗ trống cạnh đèn lồng trong phòng đèn cứ cảm thấy thiếu một phần {item} mới vừa mắt.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, qua lấy quà đáp lễ đi! Tôi chọn chắc chắn xịn hơn món trước!',
        'Quà đáp lễ chọn xong rồi, mau lại lấy đi, cấm bảo không thích nhé!',
        'Lần này tôi tặng trước đấy, xem lần sau bạn có thắng nổi tôi không!',
        'Ê, đứng lại khoan đi vội nào, quà đáp lễ của tôi bạn còn chưa lấy!',
        'Quà đặt ngay cạnh lồng cá kìa, chạy mau lên kẻo mòng biển tha mất!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ tới rồi à? Sáng nay tôi kéo liền sáu mẻ lưới, đố hơn hôm qua mấy?',
        'Này, dám thi với tôi không, xem ai nhận ra con cá này trước nào!',
        'Xê ra cứ để tôi lo, mẻ lưới nặng thế kia bạn nhấc không nổi đâu!',
        'Haha, hôm qua thua bác ngư dân bên đông, hôm nay tôi gỡ lại đã đời!',
        'Nay sóng lớn đấy, đứng vững vào, rơi xuống biển là tôi cười cho đấy!',
        'Nhìn đôi tay tôi này, toàn vết dây lưới siết đỏ ửng, haha, oai chưa!',
        'Tới đúng lúc quá, phụ tôi một tay cùng kéo sợi dây neo này lên nào!',
        'Đàn cá hôm nay con nào con nấy béo núc ních, bạn cứ chờ mà mở mắt!',
        'Sáng sớm tôi bơi liền hai vòng ngoài biển đấy, bạn làm nổi không?',
        'Ủa, ai buộc thuyền lệch thế này? …Haha ờ, hình như chính tôi đấy!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng riêng tôi à? Sảng khoái! Thế tôi chẳng khách sáo, nhận luôn!',
        'Haha, chẳng ngờ bạn cũng có tay chọn đồ phết nhỉ, hợp tính tôi lắm!',
        'Cảm ơn! Ván tặng quà này bạn thắng, lần sau tôi nhất định gỡ lại!',
        'Ồ, đồ xịn ghê! Lát tôi phải mang ra bến khoe với mấy chị em ngay!',
        'Này, bạn tặng bất ngờ quá làm tôi chẳng biết đáp lại sao luôn đấy!',
        'Tôi vui vẻ nhận nhé! Bạn cứ đợi đấy, lần sau tôi tặng món xịn hơn!',
        'Được đấy, mắt chọn đồ của bạn đúng là tinh tường, tôi phục luôn!',
        'Cảm ơn bạn nhé! Tay tôi đang ướt nhẹp, phiền bạn nhét vào túi giúp!',
        'Bạn chu đáo thế làm tôi muốn ngại rồi… hì hì lừa bạn đấy, haha!',
        'Ổn áp quá, quá đã luôn, món quà này tôi thích tận đáy lòng đấy!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa đúng là nó rồi! Rốt cuộc bạn tìm đâu ra cho tôi thế hả?!',
        'Hahaha! Lần này tôi phục sát đất chịu thua bạn, bạn tìm thấy trước!',
        'Khoan đừng cản tôi, cho tôi hướng ra biển hét một tiếng—sướng quá đi!',
        'Món này tôi lùng sục cả mùa chẳng thấy tăm hơi, bạn đỉnh thật đấy!',
        'Thôi chịu thua đấy, khoản chọn quà tặng quà bạn hơn tôi thật rồi!',
        'Ê, tôi có cảm động đến khóc đâu nhé, tại gió biển tạt vào mắt thôi!',
        'Bạn nhớ thật à? Đúng món lần trước tôi gào toáng lên đòi ấy nhé!',
        'Quá đã! Tối nay tụ tập ngoài bến tôi bao tất, cấm ai tranh trả tiền!',
        'Tôi phải treo ngay mũi thuyền cho cả bến thấy mới chịu được!',
        'Cảm ơn bạn nhiều lắm! …Hì, lần này tôi đúng là cạn sạch lời luôn!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đang ở chỗ tôi nè, mau chạy qua lấy đi!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm cho chắc nhé! Thích thì cứ khen to lên nào, haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi dạo cũng phải thi một ván chứ! Xem ai chạy hết một vòng sân trước, xuất phát—',
        'Nhìn ra biển kia kìa, sóng bạc đầu hôm nay vỗ đẹp mê hồn, ngắm mà thấy hừng hực khí thế!',
        'Nãy con mòng biển gan lì đòi cướp bánh tôi, bị tôi lườm phát chạy mất dép, haha!',
        'Con cá to nhất dưới ao kia kìa, tôi đặt cho nó cái tên oai lắm—Đại Ca đấy!',
        'Haha, nãy tôi chạy đua với cừu bên chuồng, nó tận bốn chân mà vẫn thua tôi luôn!',
        'Hôm nay nắng ấm sướng quá đi, lát xong việc tôi nhất định xuống biển bơi một vòng đã đời!',
        'Ê, sao bạn đi lề mề thế hả, đang trốn việc câu giờ hay mải nghĩ chuyện lớn gì đấy?',
        'Nhìn xe goòng chạy lắc lư chậm rì kìa, tôi vác sọt cá trên vai còn chạy nhanh hơn nó!',
        'Khắp cả trang trại này giọng tôi là vang nhất đấy, ai không phục cứ nhào vô thi thử nào!',
        'Gió hôm nay thổi thẳng từ biển vào đấy, mang theo vị mặn mòi tươi mát, thơm quá đi!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Áo mưa vốn cho người nhát thôi—thôi được rồi, tôi cũng mặc vào vậy, haha!',
        'Mưa lất phất thế này thấm tháp gì chứ, so với giông bão ngoài khơi chỉ là chuyện nhỏ!',
        'Nhìn vũng nước to phía trước kìa! Thi xem hai đứa mình ai nhảy một bước xa hơn nào!',
        'Hễ mưa là cá hay nổi lên mặt nước thở, lưới đánh cá phải đợi ngớt mưa mới kéo được!',
        'Hạt mưa quất xuống mặt biển rào rào kìa, nghe thử xem, cứ như đang vỗ tay cổ vũ mình ấy!',
        'Yên tâm nhé, thuyền ngoài bến tôi kiểm tra buộc chặt hết rồi, chẳng trôi được đâu!',
        'Haha sao bạn ướt như chuột lột thế, trông còn thảm hơn cả tôi ngày nào cũng ra khơi nữa!',
        'Trời mưa chẳng lái thuyền ra khơi hóng gió được, bí bách làm tôi ngứa ngáy khắp người!',
        'Mũ áo mưa bị gió thổi bay hai lần rồi, bay nữa là tôi đuổi xuống biển luôn!',
        'Tạnh mưa hai đứa thi xem ai nhặt nhiều vỏ sò hơn nhé, sau mưa bãi biển nhiều hàng lắm!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Tới bữa rồi! Mấy nhóc bơi nhanh lên, xem đứa nào giành được miếng đầu tiên nhé!',
          'Nhìn con nhanh nhẹn kia lại giật giải nhất rồi kìa, haha, cái khí thế y hệt tôi luôn!',
          'Xem cho kỹ tôi ném một nắm ra xa này—hà, chắc chắn nắm tôi quăng là bay xa nhất rồi!',
          'Mấy con lề mề phía sau kia, không bơi nhanh lên mà bị đói bụng thì đừng trách tôi nhé!',
          'Chà, trên mặt nước rào rào toàn miệng cá há ra, còn náo nhiệt hơn cả chợ bến sáng sớm!',
          'Bạn có muốn bốc một nắm rắc không? Thi xem bên chân ai cá bu lại đông hơn nào!',
          'Ăn mạnh vào ăn mạnh vào nhé, nuôi các ngươi béo tròn mập mạp tôi mới nở mày nở mặt chứ!',
          'Haha, quẫy đuôi bắn ướt hết mặt tôi luôn rồi, nhóc cá này tính tình cũng gấu phết đấy!',
          'Rắc mồi đừng đổ hết một lượt nhé, chừa một nắm cho mấy con nhát trong góc nữa.',
          'Nhìn chúng tranh mồi hăng tiết thế kia kìa, hệt như tôi mỗi lúc thi đấu với người ta vậy!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Kìa phao chìm rồi! …Ôi gió biển thổi rung thôi, ván này không tính nhé!',
          'Nói về câu cá tôi chưa từng thua ai bao giờ, hôm nay vẫn phải giành hạng nhất mới chịu!',
          'Suỵt—đừng lên tiếng vội nhé, tôi thấy bóng dưới nước rồi, chắc chắn cá lớn đang bơi tới!',
          'Gió biển thổi làm dây câu nghiêng hẳn, cơ mà thế mới thử được tay nghề thật!',
          'Ngồi yên đợi cá cắn câu còn sốt ruột hơn đợi người nữa, nhóc kia mau cắn mồi đi nào!',
          'Bạn cũng vác cần ra ngồi câu đi? Mình thi ai câu được cá lớn trước, thua bao bữa tối nhé!',
          'Hừ, mẻ này mà trượt là hôm nay tôi quyết ngồi lì thêm hẳn một tiếng nữa!',
          'Haha dính câu rồi! Mau giữ chặt cái xô giúp tôi đi—đừng đứng ngẩn ra xem náo nhiệt chứ!',
          'Tôi vừa thay mồi tươi rói rồi, hiệp này kiểu gì cũng tới lượt tôi thắng lớn!',
          'Sóng vỗ tận mu bàn chân mát rượi đã ghê! Đám cá dưới nước chắc tỉnh rồi nhỉ!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Này, hôm nay tôi nhắm trúng {item} rồi đấy! Ai tìm về trước thì người đó thắng!',
        'Thi nào! Xem nhanh nhất bao lâu bạn kiếm được {item} về cho tôi nhé!',
        'Hôm nay tôi thèm có {item} cực kỳ luôn! Sao nào, giọng tôi hét đủ vang chưa?',
        'Kéo xong mẻ lưới mà có ngay {item} thì đúng là sảng khoái hết sảy luôn!',
        'Nói thật nhé, tôi nghĩ tới {item} suốt cả ngày nay, chịu thua nó luôn rồi!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ tôi giữ mãi rồi, không qua lấy là tôi cho cá ăn đấy!',
        'Mau tới xách quà về đi, mái chèo tôi treo nó sắp oằn lưng rồi kìa.',
        'Quà đáp lễ cất kỹ trong khoang rồi, chẳng dính giọt nước nào đâu.',
        'Đừng trốn nữa, quà dành riêng cho bạn mà, yên tâm nó không cắn đâu!',
        'Này, quà của bạn đang phơi nắng trên boong tôi kìa, mau qua nhận đi!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Nói thật nhé, cá dưới nước hôm nay còn lười hơn tôi.',
        'Tôi vừa cược với bạn thuyền nay bạn sẽ ra bến, hì hì, thắng rồi!',
        'Ối coi chừng mái chèo! …Không đụng trúng bạn chứ? Thế thì tốt, haha.',
        'Nay gió biển mạnh quá, chèo mãi suýt bị thổi ngược về bờ luôn, hà!',
        'Nhìn thuyền lớn cập bến kìa, anh em vá buồm ba hôm đấy, đẹp nhỉ?',
        'Để tôi kể chuyện cười mới nghĩ… thôi bỏ đi, hình như hôm qua kể rồi.',
        'Oa cá cắn câu rồi! …Hà, kéo lên hóa ra mớ rong biển, mừng hụt!',
        'Nút thủy thủ hôm nọ chỉ bạn thạo chưa? Đưa tay ra mình tập lại nhé.',
        'Sáng anh em lén nhét nửa cái bánh nóng vào túi tôi, đúng là quá tốt!',
        'Lại rám nắng thêm rồi nhỉ? Haha, giờ hai đứa mình cùng tông da luôn!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, mang tặng tôi à? Xem ra sáng nay tôi bước chân ra cửa quá hên!',
        'Cảm ơn nhé! Nói thật, tôi cứ chịu thua trước người tốt với mình đấy.',
        'Để tôi gác mái chèo đã, đón hai tay thế này mới gọi là thành tâm!',
        'Này, xịn đấy! Hơn đứt chiếc ủng rách tuần trước tôi câu từ biển!',
        'Cảm ơn bạn nhé, lần này nói nghiêm túc, không đùa đâu… thật luôn.',
        'Quà bạn tặng tôi bày ngay trong khoang, ra khơi ngày nào cũng thấy.',
        'Ê, anh em ra xem hết đi, xem hôm nay tôi nhận được báu vật gì này!',
        'Haha, thấy bạn đi tới tôi tưởng sang vay tiền rượu, làm hết cả hồn!',
        'Thế tôi không khách sáo nữa, nhận nhé, thật sự cảm ơn bạn nhiều lắm!',
        'Lại nợ bạn nồi canh cá tươi rồi, ghi sổ nhé, rảnh qua ăn liền!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Thật không đấy thật không đấy? Đúng nó à? Bạn săn đâu ra hay thế hả!',
        'Ối giời ơi, bạn làm quả này khiến tôi cứng họng chẳng biết nói sao.',
        'Lạ ghê, thường tôi dẻo miệng lắm mà, nay mừng quá lại nói lắp…',
        'Món này tôi nhắc hoài đến mức anh em trên thuyền phát chán luôn đấy!',
        'Mau cho tôi ghé sát xem nào… ối giời, đúng món tôi hằng ao ước!',
        'Canh cá tối nay tôi bao hết! Cả bến thuyền ai có mặt đều có phần!',
        'Bạn tính làm tôi khóc à? Ngoài biển gió to sẵn đã cay mắt lắm rồi.',
        'Tôi treo ngay chính giữa mũi thuyền, sau này ra khơi làm bùa hộ mệnh!',
        'Thôi không đùa nữa, nói nghiêm túc một lần nhé: cảm ơn bạn nhiều lắm.',
        'Nhìn tôi mừng cười chẳng khép miệng nổi, suýt rơi cả mái chèo rồi!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi cất kỹ trong khoang thuyền đấy, rảnh nhớ qua lấy nhé.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc rồi chứ? Đi cẩn thận kẻo trượt tay rơi xuống biển đấy!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Lên bờ duỗi chân hít thở chút nhé, mái chèo tôi để trên thuyền nghỉ rồi, mệt cả sáng mà.',
        'Này nhìn chú cừu cạnh hàng rào kia kìa, mặt y hệt bạn thuyền tôi, đang nheo mắt ngẩn ngơ!',
        'Biển hôm nay phẳng lì như cái bánh mới tráng, nhìn mà tôi chỉ muốn cắn một miếng!',
        'Xe goòng lại leng keng chạy qua rồi, đúng giờ hơn mấy câu đùa nhạt của tôi, hà!',
        'Đi dạo thong thả trên mặt đất thế này vững chân hơn hẳn trên boong thuyền lắc lư, haha!',
        'Nãy ngang ao cá, cả đàn nhìn tôi chằm chằm cứ như tôi đang nợ tiền chúng vậy!',
        'Vừa nảy ra chuyện cười hay lắm, tiếc là chưa nghĩ ra đoạn kết, để lần sau nhé!',
        'Bạn đi trước dẫn đường đi, tôi ngoan ngoãn theo sau, kẻo lơ đễnh lại lạc ra bờ biển mất.',
        'Tranh thủ nắng ấm ra phơi chút nắng, lát về vá lưới đánh cá cũng có thêm tinh thần chứ.',
        'Hai con mòng biển ngoài bến cãi nhau dữ ghê, ra can nhé? Thôi, sợ đánh không lại!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa, cá ngâm dưới nước còn tôi đi dưới mưa, đằng nào cũng ướt nhẹp như nhau, hà!',
        'Áo mưa này tôi mượn tạm bạn thuyền đấy, nồng mùi cá mặn lắm, bạn đừng đứng sát quá nhé!',
        'Mưa chẳng ra khơi được, anh em chắc chui hết xuống khoang đánh bài tán phét rồi.',
        'Ối, mũ áo mưa bị rỉ nước rồi, thấm vào trong làm cổ áo tôi cũng đang mưa phùn!',
        'Nghe tiếng hạt mưa nặng rơi xuống kìa, cứ như ai đang rắc đậu rào rào trên ván thuyền ấy.',
        'Lội vũng nước à? Đời tôi lội nước biển đủ rồi, cứ ngoan ngoãn đi vòng thôi!',
        'Mưa lớn đấy, thuyền ngoài bến tôi đều thắt nút kép cả rồi, yên tâm không trôi!',
        'Trời mưa hợp kể chuyện cười nhạt lắm nhé, lỡ quê thì tiếng mưa át hộ, quá chuẩn!',
        'Không mang ô à? Chui vào áo mưa với tôi đi—ối hình như hơi chật cho hai người!',
        'Tạnh mưa mình ra biển nhặt vỏ sò nhé, khe đá nào nhiều nhất tôi rành lắm!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Tới bữa rồi tới bữa rồi! Cả bầy xếp hàng ngoan nhé, cấm cậy mình béo mà chen ngang đấy!',
          'Nhìn con tròn vo kia lại đớp mất miếng đầu rồi, anh bạn ơi, giảm cân chút đi chứ nhỉ?',
          'Quăng bừa một nắm xuống nước là cả mặt ao sôi sùng sục như nồi nước sôi ngay, haha!',
          'Nhìn hàng cá há to miệng chờ ăn kìa, giống hệt lúc trưa tôi nghe tiếng chuông báo cơm!',
          'Nuốt từ từ thôi nào, lát nữa lỡ hóc xương cá thì lấy ai vỗ lưng giúp cho đây?',
          'Nói thật nhé, mẻ mồi mới này nãy tôi đích thân nếm thử… hì hì đùa đấy, ai lại nếm thật!',
          'Mấy nhóc hay rụt rè nép trong góc kia, tôi cố tình quăng thêm vài nắm qua chăm sóc đấy.',
          'Ngoan ăn cho no rồi lớn vùn vụt lên nhé, mai mốt thành cá lớn đừng quên người cho ăn đấy!',
          'Bạn cũng muốn thử cho cá ăn à? Đừng hạ tay sát nước quá nhé, chúng mổ tay đấy!',
          'Nói thật, cá nuôi trong ao ngoan hơn cá biển nhiều, đứng bờ gọi một tiếng là bơi tới hết!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Nhìn kìa phao cứ chìm xuống nổi lên… ối mừng hụt, hóa ra chỉ là sóng biển đánh rung thôi.',
          'Chuyện câu cá ấy mà, bề ngoài là rèn kiên nhẫn, thực tế là tiện kiếm bữa tối ngon lành!',
          'Hôm nay gió biển thổi vù vù, cái mũ cũ trên đầu tôi cũng sắp bị gió câu mất luôn, haha!',
          'Lần trước câu được chiếc ủng rách, hôm nay cố câu nốt chiếc kia cho đủ đôi nhé?',
          'Suỵt—cá dưới nước tai thính lắm đấy, mình trò chuyện chịu khó hạ nhỏ giọng chút nhé.',
          'Dây câu tôi đã quăng gọn ra rồi, giờ tới lượt đám dưới nước sốt ruột cắn câu thôi!',
          'Bạn ngồi tảng đá cao kia nhé, chỗ đó khô ráo, sóng lớn cũng chẳng tạt ướt giày.',
          'Cần này anh em dúi cho tôi đấy, lát không câu được con nào thì đổ tại cây cần!',
          'Ngồi chờ cá cắn câu là hợp kể chuyện cười đỡ chán nhất đấy, sao, nghe không?',
          'Hôm nay mà hên câu được con cá béo to, nồi canh cá tươi tối nay tôi chia bạn một nửa!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Kể bạn nghe chuyện cười này: đêm qua tôi mơ còn gọi {item}… hì, mà là thật đấy!',
        'Hôm nay mà nhận được {item} nhé, tôi đảm bảo mừng cười rung cả con thuyền luôn!',
        'Anh em cả bến đều biết tôi đang mong {item} rồi, giờ chỉ còn mỗi bạn chưa biết thôi!',
        'Nhắc tới {item} nhé… mới nghĩ thôi đã sướng hơn giật liền con cá béo to rồi!',
        'Hiếm khi không cợt nhả mà nói nghiêm túc một lần nhé: hôm nay tôi rất muốn {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, quà đáp lễ để trên bàn thợ đấy, mau qua lấy đi!',
        'Lại lấy quà nhanh lên nào, lát tôi còn phải canh mẻ sau nữa!',
        'Quà sẵn rồi đấy, có hai bước chân thôi, tiện tay cầm về đi!',
        'Nè, quà cho bạn đấy, tôi tự tay đo đạc cả rồi, vừa khít luôn!',
        'Ê, quà đáp lễ ở đây này, đừng bắt tôi phải chạy theo dúi vào tay nhé!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Đợi tôi đo nốt thanh này… xong rồi, có việc gì nói đi!',
        'Máy số hai lại dở chứng kẹt cứng, tôi tháo ra lắp lại mãi mới chịu nghe!',
        'Khoan đã nào, kích thước này sai rồi đấy, lệch mất hai vạch kìa!',
        'Này, có chuyện gì nói nhanh lên nhé, tay tôi còn chất đống ba việc gấp!',
        'Nãy ai lấy thước cặp của tôi thế? Dùng xong chẳng chịu cất lại gì cả!',
        'Nhìn cái răng này xem, mòn nhẵn hết rồi, lát nữa nhất định phải thay.',
        'Ôi chà, nãy suýt nữa thì kẹp trúng ngón tay, hú vía thật đấy!',
        'Cơm trưa à? Chưa kịp ăn đâu, để làm gọn xong mẻ này rồi tính nhé!',
        'Thấy chưa, con đai ốc này chưa siết chặt đâu, làm việc đâu được ẩu thế!',
        'Ối may quá bạn tới đúng lúc, phụ tôi một tay giữ tấm ván này với nào!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, tặng tôi đấy à? Được đấy, cảm ơn bạn nhiều nhé!',
        'Ấy tay tôi đang dính dầu, cứ để bên cạnh nhé, lau sạch tay tôi cầm ngay!',
        'Chà, món này hay ra phết đấy, nhìn là biết rất thực dụng rồi!',
        'Cảm ơn nhiều nhé! Để tôi bóc ra xem thử ngay đây!',
        'Ừm, nhìn sắc nét đẹp ghê đấy, cảm ơn bạn nhiều lắm nhé!',
        'Tài thật đấy, sao bạn đoán trúng món tôi đang thiếu thế nhỉ?',
        'Cảm ơn nhé! Lần sau ghé tôi tiện tay chỉ bạn cách chỉnh bánh răng nha!',
        'Được rồi tôi nhận nhé, đừng đứng trơ ra đấy, lại phụ một tay đi nào!',
        'Hà, còn cất công mang quà tới nữa, khách sáo với tôi làm gì chứ!',
        'Tôi khóa gọn vào hộp đồ nghề trước đã, để trong ấy là yên tâm nhất!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng rồi, chính là nó! Tôi đo sẵn cả rồi, chuẩn không lệch một ly!',
        'Ấy sao bạn biết hay thế? Tôi chỉ tiện miệng nhắc có đúng một lần mà!',
        'Khoan đứng yên đã, để tôi lau sạch tay dính dầu… xong rồi, đưa đây nào!',
        'Oa tuyệt quá đi mất, món này tôi mong ngóng từ lâu lắm rồi đấy!',
        'Thôi chịu thua, tôi trách nhầm bạn rồi, cứ tưởng bạn chẳng để tâm chứ!',
        'Rồi, việc hôm nay tạm gác năm phút, để tôi vui vẻ ngắm nghía chút đã!',
        'Cảm ơn nhiều nhé! Thế là đỡ cho tôi khỏi phải tự chạy một chuyến rồi!',
        'Haha mừng quá đến hai tay chẳng biết để đâu nữa, thích thật đấy!',
        'Được đấy, phải công nhận bạn giỏi thật, lần này tôi tâm phục khẩu phục!',
        'Quá đã luôn, tối nay tôi đem ra dùng ngay cho nóng mới được!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chuẩn bị xong cả rồi, mau qua lấy đi nhé!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc rồi nhé? Rồi xong, mau bắt tay vào việc tiếp theo thôi!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài giãn gân cốt chút, đi một vòng rồi về ngay, việc còn ngập đầu đấy!',
        'Con đường này rộng bao nhiêu nhỉ… nhắm chừng tầm mét hai, lát ra đo lại xem.',
        'Bánh xe goòng hơi bị lệch rồi kìa, bạn có nghe tiếng lọc cọc không đấy?',
        'Khung cửa chuồng cừu xô lệch hết cả rồi, nhìn ngứa mắt thật, phải sửa ngay!',
        'Này đi nhanh chân lên chút nào, ra tản bộ cũng phải gọn gàng có hiệu suất chứ!',
        'Phơi nắng tí rồi tôi về ngay, tay cứ ngứa ngáy chỉ muốn cầm lấy đồ nghề thôi.',
        'Nghe bảo kho vừa chuyển ra mẻ nguyên liệu mới, tôi qua ngó chất lượng chút đây!',
        'Gió biển hôm nay thổi mạnh ghê, vừa nãy suýt nữa thổi bay mất bản vẽ của tôi!',
        'Bờ ruộng này đắp có thẳng không nhỉ… ừm, cũng đều đấy, chỉ lệch cỡ hai vạch thôi.',
        'Đừng chỉ đứng đó nhìn tôi nữa, mau bước theo kịp đi, mình vừa đi vừa nói chuyện!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa, cửa sổ xưởng sơ chế phải đóng cho kín, gỗ mà ẩm thì hỏng bét!',
        'Tay áo mưa này dài quá đi mất, xắn hẳn hai vòng rồi mà vẫn cứ vướng víu!',
        'Ồ, nước đọng sâu thế này à? Xem ra phải đào rãnh thoát nước rộng thêm chút nữa.',
        'Bản vẽ tôi nhét kỹ trong áo mưa rồi, mà ướt mất một góc là tôi phát cáu đấy!',
        'Hễ trời mưa là làm gì cũng chậm rì, sốt ruột quá nên tôi ra đi dạo cho đỡ bực.',
        'Ấy đừng giẫm vào vũng nước kia nhé, sâu quá mu bàn chân đấy, tôi đo rồi!',
        'Nhìn mưa rơi xối xả dày đặc thế này, chắc còn lâu lắm mới chịu tạnh đây.',
        'Tiếng mưa ồn quá đi mất, bạn nói to hơn chút đi, tôi chẳng nghe rõ gì cả!',
        'Giày ướt sũng hết cả rồi, lát về thay đôi khô ráo làm tiếp, chẳng trì hoãn được!',
        'Trời mưa máy móc dễ gỉ sét nhất đấy, phải tra thêm lớp dầu mới được, nhớ rồi!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tính tôi thẳng thắn, hôm nay tôi muốn có {item} đấy!',
        'Tay tôi chỉ còn thiếu mỗi {item} thôi, có là xong việc gọn ơ!',
        '{item}! Tôi đo đạc sẵn cả rồi, giờ chỉ chờ mỗi nó thôi đấy!',
        'Vừa đi vừa nói nhé, hôm nay tôi muốn {item}, bạn nhớ cho kỹ vào!',
        'Mà có một phần {item}, tôi đảm bảo làm việc nhanh gấp đôi luôn!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ làm xong rồi đấy, lúc nào rảnh bạn hãy qua lấy nhé.',
        'Tôi có để phần quà đáp lễ cho bạn, đặt ngay cạnh bàn thợ đấy.',
        'Quà chuẩn bị xong cả rồi, đừng vội, cứ thong thả qua lấy nhé.',
        'Lần sau ghé qua đây, bạn nhớ tiện tay mang quà đáp lễ về nhé.',
        'Có món quà đáp lễ muốn trao cho bạn lắm, tôi vẫn đợi ở đây nhé.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Cứ ngồi chơi chút nhé, đợi tôi gõ nốt nhát cuối này đã.',
        'Bạn nhìn khe nối này xem, chỉ cần gõ nhẹ thêm hai cái là khít ngay.',
        'Bước này không vội được đâu nhé, mình cứ từ từ, bạn nhìn kỹ vào nào.',
        'Gỗ hôm nay hơi bị ẩm một chút, phải hong cho ráo rồi mới dễ làm nhé.',
        'Muốn học thì đừng vội, mình tập cầm chắc vồ trước đã, thả lỏng tay nhé.',
        'Ôi chao, miếng này làm lệch mất rồi, không sao đâu, mình làm lại thôi.',
        'Sáng nay tôi vừa mài sắc lưỡi bào xong, giờ dùng thấy thuận tay hẳn ra.',
        'Bạn lắng nghe tiếng gõ này xem, hơi bị đục là biết vẫn chưa vào khớp đấy.',
        'Mối mộng này tôi kiên nhẫn làm tới ba lần, lần thứ ba mới thật sự ưng ý.',
        'Làm việc mệt thì ngồi nghỉ một lát đi nhé, tôi vừa mới pha ấm trà nóng đấy.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Cảm ơn bạn nhé, để tôi đặt cái vồ xuống trước đã.',
        'Ừm, món này làm tỉ mỉ thật đấy, là đồ làm thủ công phải không nhỉ?',
        'Thật sự cảm ơn bạn nhé, ngày thường tôi nhất định sẽ hay đem ra dùng.',
        'Bạn chọn đồ lúc nào cũng rất tinh tế chừng mực, tôi thích lắm đấy.',
        'Bạn đợi tôi một lát nhé, để tôi phủi sạch mùn cưa dính trên tay đã.',
        'Cảm ơn bạn nhé… tôi ít nhận quà nên vụng miệng, chẳng biết nói lời hay.',
        'Tôi đặt ngay cạnh bàn thợ nhé, mỗi lần ngẩng đầu lên là nhìn thấy ngay.',
        'Ừm, đúng là món đồ tốt thật đấy, cảm ơn bạn nhiều lắm nhé.',
        'Bạn cất công chạy qua tận đây à? Vất vả rồi, mau ngồi nghỉ chút đi.',
        'Thế tôi xin nhận nhé, lần sau tôi cũng tự tay làm món gì nhỏ nhỏ tặng bạn.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây chẳng phải món trước tôi tiện miệng nhắc sao, bạn nhớ thật luôn à!',
        'Món này tôi mong mãi từ lâu rồi… thật chẳng biết cảm ơn bạn sao cho đủ.',
        'Bạn đừng vội đi nhé, để tôi ghé gần ngắm nghía cho thật kỹ đã nào.',
        'Nhìn tay nghề làm chắc chắn quá đi, tôi liếc qua là biết đồ hiếm rồi.',
        'Tôi còn định tự mình để dành từng chút một cơ, thật không ngờ tới đấy.',
        'Ôi chao… mừng quá đến mức nhất thời tôi chẳng biết nói gì nữa rồi.',
        'Việc hôm nay tạm gác sang một bên nhé, để tôi thong thả ngắm nó một lát.',
        'Bạn làm sao tìm được nó hay thế? Hẳn là phải mất nhiều công sức lắm nhỉ.',
        'Tôi sẽ nâng niu giữ gìn nó thật kỹ, cảm ơn bạn nhiều lắm nhé.',
        'Niềm vui này còn hơn cả lúc tự tay hoàn thành một món đồ tâm đắc nữa đấy.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ để ngay trên bàn thợ đấy, khi nào rảnh ghé lấy nhé.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc tay nhé, trên đường về nhớ cẩn thận kẻo va chạm đấy.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài dạo quanh một chút nhé, tạm buông việc xuống thì đầu óc lại sáng tỏ hơn.',
        'Bạn nhìn hàng rào đằng kia xem, khoảng cách đều tăm tắp, người làm hẳn rất kiên nhẫn.',
        'Bánh xe goòng là loại gỗ bọc sắt đấy, tôi cứ muốn tìm dịp tháo ra xem thử cho biết.',
        'Hễ gió biển thổi vào là gỗ dễ hút ẩm lắm, chuyện này phải nhớ cho thật kỹ mới được.',
        'Mình cứ bước thong thả thôi, có vội gì đâu nào, sân rộng thế chứ có chạy mất đâu.',
        'Chạc cây kia mọc đẹp quá, làm cán vồ thì vừa in, mỗi tội giờ vẫn chưa chặt được.',
        'Dạo này bước chân bạn đi vững vàng hơn nhiều rồi đấy, chắc chắn hơn hồi mới tới hẳn.',
        'Bản lề cửa kho cứ kêu cọt kẹt suốt, thật ra chỉ thiếu chút dầu thôi chứ chưa hỏng đâu.',
        'Lúc đi dạo tôi hay nhẩm đếm từng bước chân trong bụng, đếm một hồi là lòng dịu hẳn lại.',
        'Thanh rào gỗ chuồng cừu bị gặm mất một góc kìa, đến cả cừu cũng biết gỗ nào tốt nhỉ.',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời đổ mưa rồi đấy, may mà đống gỗ ở xưởng sơ chế tôi đã che kỹ từ hôm qua rồi.',
        'Áo mưa mới mặc vào hơi cứng một chút, mặc lâu sẽ mềm ra thôi, y như cái vồ mới vậy.',
        'Bạn lắng nghe xem nhé, tiếng mưa gõ lên gỗ và rơi trên đá nghe khác hẳn nhau đấy.',
        'Trời mưa ẩm quá đi, hôm nay mình không bào gỗ nữa, cứ chuyên tâm làm mấy việc tỉ mỉ thôi.',
        'Bước chậm thôi nhé, phiến đá ngoài sân mọc rêu rồi, giẫm lên dễ bị trượt chân lắm đấy.',
        'Bạn nhìn nước đọng đều chảy cả về hướng đông kìa, chứng tỏ mặt đất bên ấy hơi thấp hơn.',
        'Mưa bụi lất phất thế này hợp nhất là ngồi xuống, thong thả kể cho nhau nghe chuyện từ đầu.',
        'Vạt áo mưa bị dính ướt một tẹo rồi, nhưng không sao đâu, lát về hong một lúc là khô ngay.',
        'Bạn có thấy lạnh không đấy? Chỗ tôi đang nhóm bếp nhỏ, lúc nào cũng có thể qua sưởi nhé.',
        'Sau khi tạnh mưa gỗ sẽ còn hơi nở ra một chút đấy, mình đợi hai hôm rồi dán keo cho chắc.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mình nói từ đầu nhé, hôm nay tôi khá muốn có {item} đấy.',
        'Tôi vẫn luôn muốn tìm dịp ngắm thật kỹ tay nghề làm {item}.',
        'Lúc gõ một nhát rồi nghỉ một chút, trong đầu tôi cứ nghĩ tới {item}.',
        'Đừng vội nhé, hôm nay rảnh bạn mang giúp tôi một phần {item} được không?',
        'Nhắc mới nhớ nhé, hôm nay tôi muốn có {item}, chỉ đơn giản vậy thôi.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ gói gọn rồi đấy, sạch sẽ tinh tươm, cứ yên tâm qua lấy nhé.',
        'Tôi có chuẩn bị quà đáp lễ cho bạn đấy, qua lấy nhớ lau sạch tay trước nha.',
        'Quà đặt ngay tầng cao nhất trên kệ, chưa dính hạt bụi nào đâu, mau lấy đi.',
        'Quà đáp lễ chuẩn bị cho bạn tôi để sẵn rồi nhé, rảnh thì ghé qua lấy nha.',
        'Quà tôi đậy chụp kín mít rồi đấy, lúc bạn qua cứ tự tay mở ra là được.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đứng đó nói chuyện là được rồi, đừng tới sát bệ lò quá kẻo dính bụi nhé.',
        'Nãy tôi mới lau sạch mặt bàn xong, nhìn xem, bóng loáng soi gương được luôn.',
        'Mẻ nguyên liệu hôm nay sạch đến bất ngờ đấy, đúng là hiếm thấy thật.',
        'Ôi kìa, tay áo bạn dính bụi rồi… đừng có phủi ngay trong phòng tôi đấy nhé.',
        'Kính bảo hộ lại bám mờ hơi nước rồi, đợi tôi lau trong veo đã rồi nói nhé.',
        'Nồi sáng nay trông hơi đục một chút, tôi chịu chẳng nổi nên đổ đi luyện lại rồi.',
        'Ừm, bạn qua tìm tôi có chuyện gì thế? Cứ nói ra tôi nghe xem nào.',
        'Trước khi vào cửa đã rửa tay sạch chưa đấy? Rửa xong rồi thì lại xem thử nhé.',
        'Bạn nhìn màu sắc trong trẻo thế này xem, tôi hài lòng lắm đấy nhé.',
        'Chiếc khăn này giặt mãi cũng chẳng trắng lại nổi nữa, phải thay chiếc mới thôi.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Gói ghém trông sạch sẽ gọn gàng đấy, cảm ơn bạn nhé.',
        'Ừm, món đồ này tôi thích lắm đấy, cảm ơn bạn nhiều nhé.',
        'Cảm ơn nhé, tôi cất ngay vào trong tủ đây, chỗ ấy không dính hạt bụi nào.',
        'Bạn đợi tôi một chút nhé, để tôi tháo đôi găng dính bụi ra rồi mới nhận.',
        'Bạn tự tay chọn đấy à? Mắt nhìn cũng khá đấy chứ, rất hợp ý tôi luôn.',
        'Cảm ơn bạn nhé, tôi chẳng khéo nói lời khách sáo nhưng trong lòng vui lắm.',
        'Màu này đẹp thật đấy, nhìn qua đã thấy sạch sẽ thuần khiết rồi.',
        'Đưa lại gần cho tôi xem nào… ừm, chẳng có lấy một vết xước, khá đấy chứ.',
        'Ừm… trông đúng là đẹp thật đấy, tôi thích lắm luôn.',
        'Cảm ơn nhé, lần sau bạn ghé tôi đặc cách cho xem lúc tôi ra lò luôn nha.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây… đây chẳng phải món tôi vẫn luôn mong ngóng bấy lâu sao!',
        'Không tìm ra lấy một tì vết nào luôn, bạn kiếm đâu được món sạch thế này nhỉ?',
        'Khoan đừng vội đưa nhé, để tôi lau tay sạch bong không tì vết đã nào!',
        'Tôi nhất định đặt nó vào ngăn sạch nhất trong tủ, không cho ai đụng vào hết.',
        'Tôi chỉ tiện miệng nhắc thoáng qua có một câu, thế mà bạn nhớ thật luôn à?',
        'Đưa ra ánh sáng nhìn trong veo quá đi, y hệt như những gì tôi vẫn hình dung!',
        'Thôi bỏ đi, chẳng đeo kính bảo hộ nữa, nhìn trực tiếp thế này mới rõ ràng chứ.',
        'Ơ, nãy tôi vừa cười à? …Thôi được rồi, chắc là vui quá không nhịn nổi đấy.',
        'Món quý này tôi phải giữ thật cẩn thận, tuyệt đối không để ai sờ lung tung.',
        'Cảm ơn bạn nhiều lắm, hôm nay tôi nghỉ đốt lò luôn, chỉ muốn ngồi ngắm nó thôi.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi đã lau sạch để sẵn rồi đấy, lúc nào qua lấy cũng được.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc tay nhé, trên đường về tuyệt đối đừng để bẩn hay dính bụi đấy.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Lau dọn xưởng chế tạo cả buổi sáng rồi, ra ngoài hít thở chút cũng dễ chịu ghê.',
        'Sân bãi quét dọn coi như cũng sạch đấy… chỉ có đám lá rụng góc kia hơi chướng mắt.',
        'Xe goòng hễ chạy là hay tung bụi lắm, mình tuyệt đối đừng đi ngay đằng sau nó nhé.',
        'Gió biển lúc nào cũng mang theo hạt muối, lát về tôi lại phải lau kỹ kính bảo hộ thôi.',
        'Mấy chú cừu con trông cũng dễ thương đấy, mỗi tội bộ lông cứ hay dính chút bùn đất.',
        'Nước trong ao cá nhìn trong veo thật đấy, tôi thích nhất mấy thứ sạch sẽ thế này.',
        'Ôi kìa đế giày bạn đang dính bùn đấy, đừng giẫm lên chỗ tôi vừa bước qua nhé.',
        'Tranh thủ hôm nay nắng đẹp quá, tôi tiện ra phơi nắng chút, phơi luôn cả giẻ lau nữa.',
        'Tôi chỉ ra dạo một vòng ngắn thôi, hít thở xong lại phải về xưởng thu dọn tiếp đây.',
        'Bạn nhìn phiến đá kia phẳng phiu ghê chưa, mà lau kỹ lên chắc soi rõ bóng người luôn.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời đổ mưa rồi kìa, bụi bay trong không khí bị rửa sạch hết, thấy dễ chịu hẳn ra.',
        'Chiếc áo mưa này còn mới tinh đấy, tối qua tôi còn cẩn thận lau cả trong lẫn ngoài.',
        'Ôi chao, mấy giọt bùn vẫn bắn lên vạt áo mưa rồi… lát về phải lau ngay mới được.',
        'Trời mưa ẩm thấp rất dễ đọng vết nước, lát nữa bệ lò lại phải lau thêm một lượt rồi.',
        'Trước mặt có vũng nước đừng có giẫm bừa nhé… đúng đấy, tôi đang nhắc bạn đấy mà.',
        'Nước mưa trông cũng trong sạch lắm, hứng lại một ít để tráng dụng cụ cũng ổn phết.',
        'Kính bảo hộ đọng đầy giọt mưa rồi này, mờ mịt chẳng nhìn rõ đường phía trước nữa.',
        'Ừm, nghe tiếng mưa rơi nhẹ nhàng yên ắng thế này, tôi cũng chẳng thấy ghét chút nào.',
        'Đế giày vẫn lỡ dính chút bùn rồi kìa, xem ra trước cửa xưởng phải đặt tấm thảm chùi chân.',
        'Đợi trận mưa này tạnh hẳn, cả khoảng sân chắc chắn sẽ sạch bóng, tôi đang chờ xem đây.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nhắc mới nhớ nhé, tôi muốn một phần {item}, phải thật sạch sẽ đấy nha.',
        'Ngăn sạch nhất trên kệ vẫn đang để trống đấy, dành riêng cho {item} thôi.',
        'Nếu là {item}, đem soi lên ánh sáng chắc chắn sẽ trong suốt đẹp mắt lắm.',
        'Vừa lau bệ lò sáng bóng xong, trong lòng lại chợt nghĩ tới {item} rồi đấy.',
        'Nếu bạn có {item} thì nhớ giữ cho kỹ nhé, đừng để người khác chạm vào đấy.',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ chuẩn bị xong lâu rồi, tự tay tôi chọn thì chất lượng khỏi bàn!',
        'Qua nhận quà đáp lễ đi nào, mẫu mã tôi đã kiểm tra kỹ giúp bạn cả rồi!',
        'Quà đáp lễ để ngay cạnh bình lọc đấy, mau qua cầm về đi nhé.',
        'Nè, quà đáp lễ dành cho bạn đây, cầm lấy đi, đảm bảo hàng chuẩn xịn!',
        'Tôi cũng chuẩn bị sẵn một phần quà đáp lễ cho bạn đấy, mau qua nhận đi!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Vừa khéo, nhìn cho kỹ cách tôi canh chừng độ lửa này nhé!',
        'Bạn xem nước lọc này có trong veo không nào? Nói thử xem mắt lên tay chưa?',
        'Bình này luyện còn đạt hơn cả hôm qua nữa đấy, bạn nhìn ra bí quyết chưa?',
        'Chà, đôi găng tay này lại mài thủng mất một lỗ rồi, lát phải vá lại thôi.',
        'Hôm qua có gã ngoại đạo bảo nghề tôi toàn ăn may, hừ, biết gì mà nói chứ!',
        'Muốn học nghề thật à? Khoan vội đụng tay, đứng đây xem tôi làm ba lượt đã!',
        'Độ lửa chỉ cần lệch một ly nhỏ thôi là mùi vị luyện ra đã khác một trời rồi!',
        'Tỉ lệ bình này tôi nghiền ngẫm ròng rã nửa tháng, chỉ thiếu chút nữa là chuẩn!',
        'Chỗ khó hôm trước bạn hỏi ấy, tối qua tôi nghĩ thông rồi, lát tôi chỉ cho!',
        'Đứng xích lại gần hơn chút nào, từ góc này nhìn mới thấy rõ sắc màu thật sự!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Ừm, nhìn qua là thấy không tệ chút nào đâu!',
        'Cảm ơn nhé, thế tôi chẳng khách sáo làm gì, xin nhận luôn đây!',
        'Haha, khá lắm khá lắm, mắt chọn đồ của bạn lên tay rõ rệt rồi đấy!',
        'Đợi tôi tháo đôi găng ra đã rồi nhận… rồi, đưa qua đây nào!',
        'Đúng là đồ chuẩn xịn đấy, lát nữa tôi phải nghiên cứu kỹ tay nghề này mới được.',
        'Cảm ơn bạn nhé, món đồ này tôi đang rất cần dùng tới đấy!',
        'Ừ, thế này mới ra trò chứ, chọn có trình độ thật, làm rất chắc tay!',
        'Cất công mang tận qua cho tôi à? Được, tấm lòng này tôi ghi nhớ trong bụng!',
        'Chẳng phải chọn qua loa đâu, đôi mắt lão luyện của tôi nhìn rõ mồn một đấy.',
        'Cảm ơn nhé! Lần sau ghé qua, tôi chỉ thêm cho bạn vài bí quyết tủ luôn!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ối chà, đây… đúng rồi, thứ tôi đang mong chính là báu vật này đấy!',
        'Khá lắm nhóc, lần này bạn đúng là kiếm được hàng thật xịn rồi đấy!',
        'Tôi chạy khắp mấy nơi tìm chẳng ra, bạn đào đâu ra được hay thế nhỉ?',
        'Haha, tốt, quá tốt luôn! Cảm ơn bạn nhiều lắm nhé!',
        'Mau đưa tôi xem qua nào… ừm, phẩm chất quá chuẩn, chẳng chê vào đâu được!',
        'Tôi chỉ buột miệng nhắc có một câu, bạn nhớ thật luôn à? Khá đấy, có tâm lắm!',
        'Haha hôm nay tôi sảng khoái quá, dạy thêm cho bạn một chiêu tủ luôn nhé!',
        'Mặc kệ bình lọc đi, lúc này tôi chỉ muốn chuyên tâm ngắm nghía nó thôi!',
        'Món đồ quý thế này, tôi nhất định phải giữ gìn cẩn thận để truyền nghề lại!',
        'Cảm ơn bạn nhé… tôi vụng ăn nói chẳng biết vòng vo, chỉ có câu thật lòng này!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chuẩn bị xong cả rồi, mau qua lấy về đi nào!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm cho chắc tay vào nhé, chắc chắn là đồ chuẩn xịn đấy!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài dạo vài vòng chút nào, bình lọc cần lắng yên thì người cũng phải xả hơi chứ.',
        'Bạn nhìn sắc nước biển kia kìa, phân tầng rõ rệt y như dịch lọc thượng hạng vậy!',
        'Mấy thứ đá xe goòng chở ra, tôi đứng xa liếc một cái là đoán chuẩn tám chín phần.',
        'Nước ao cá này trong thì trong thật, nhưng theo tôi thì vẫn còn lọc trong hơn được nữa.',
        'Ra đi dạo thật ra cũng là luyện nghề đấy nhé, mắt nghỉ chứ mũi không được nghỉ đâu!',
        'Mấy món ngon ngoài ruộng trồng lên, sớm muộn gì cũng qua tay bình lò của tôi cả thôi.',
        'Nhìn bạn ngó nghiêng xung quanh, đang học cách quan sát của tôi à? Khá lắm, có chí!',
        'Nắng hôm nay hợp nhất để soi sắc nước lọc đấy, tiếc là lúc ra tôi quên mang theo mẫu.',
        'Tháo găng ra cho thoáng khí chút nào, bí cả buổi sáng làm ngón tay trắng bệch hết cả.',
        'Ngoài kia có người bảo tôi chỉ biết ôm khư khư bình lọc, hừ, tôi cũng biết đi dạo chứ!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Nước mưa trông trong veo thế thôi chứ tạp chất đầy ra đấy, tuyệt đối đừng uống bừa nhé.',
        'Áo mưa này tự tay tôi chọn vải đấy, dệt dày khít nên một giọt nước cũng không lọt nổi!',
        'Hễ trời mưa là hơi ẩm nặng hẳn lên, lửa trong xưởng chế tạo phải giữ cho thật vững mới được.',
        'Bạn nhìn vũng nước kia kìa, bùn cát lắng xuống đáy thì mặt trên tự trong, cùng một lý cả.',
        'Tiếng mưa rơi rào rạt thế này vừa hay yên tĩnh chẳng ai làm phiền, quá hợp để nghĩ nghề.',
        'Xem chừng trận mưa này cứ rơi rả rích thế, chắc chưa chịu tạnh ngay được đâu.',
        'Găng tay dính nước là khó tháo lắm, gặp ngày mưa thế này tôi dẹp luôn khỏi đeo!',
        'Trời mưa đường trơn lắm đấy, cứ bước theo dấu chân tôi này, chỗ tôi dẫm chắc chắn lắm!',
        'Không khí ngày mưa ngửi thấy sảng khoái thật, thơm y như mùi vải lọc vừa mới giặt xong.',
        'Đợi tạnh mưa tôi hứng một bình nước mưa, chỉ tận mắt cho bạn xem bên trong lắm cặn cỡ nào!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói câu thật lòng nhé, tôi muốn có {item}, mà phải là hàng chuẩn đấy!',
        'Món {item} đó, bạn kiếm nổi hàng thật không? Lần này tôi tin tưởng bạn đấy!',
        'Bình lọc đang lắng yên, vậy mà lòng tôi cứ canh cánh nghĩ tới {item} mãi.',
        'Hôm nay mà có được {item}, tôi sảng khoái dạy thêm cho bạn một chiêu luôn!',
        'Hừ, tôi cũng có thứ mình thích chứ bộ — chính là {item} đấy!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, quà đáp lễ của bạn ở kệ ba ngăn hai đấy, đừng lấy nhầm nhé!',
        'Quà đáp lễ tôi giữ mãi cho bạn rồi, đếm từng ngày chờ bạn tới đấy.',
        'Quà gửi chỗ tôi này, mau qua lấy rồi ký nhận nhé — đùa bạn thôi mà!',
        'Yên tâm đi, quà của bạn tôi cất riêng rồi, chẳng lẫn vào đống hàng đâu!',
        'Qua lấy quà đáp lễ mau lên nào, để lâu nữa là tôi tính phí lưu kho đấy!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Hôm nay bạn tới tìm hàng hay là tìm riêng tôi đấy?',
        'Tách — thùng thứ bốn mươi bảy, xong xuôi! Rồi, có việc gì cứ nói đi.',
        'Sáng sớm nay nhập hai xe hàng lớn, tôi bấm đếm muốn tóe lửa cả tay luôn!',
        'Nãy có người la ầm lên thiếu ba thùng, đối sổ xong hóa ra họ nhớ nhầm!',
        'Này, bạn xách gì trên tay thế? Xuất nhập kho đã ghi sổ hết chưa đấy?',
        'Cái bộ đếm này lại hơi bị kẹt rồi, lát nữa phải tra thêm chút dầu mới được.',
        'Đoán xem nay trong kho có mấy thùng nào? Đoán trúng tôi mời bạn uống trà!',
        'Hà, nhìn vẻ mặt là biết bạn có chuyện nhờ tôi rồi, đừng vòng vo nữa đi!',
        'Đừng tựa vào chồng thùng kia nhé, mới xếp gọn đấy, đổ là tôi bắt đền bạn!',
        'Bận không à? Cũng bình thường thôi, nói đi nào, tìm tôi có việc gì thế?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Khá lắm nhé, cảm ơn bạn nhiều nha!',
        'Món này… khỏi cần nhập sổ kho chứ gì? Thế tôi cất làm của riêng luôn nhé!',
        'Chà, không ngờ bạn cũng khéo lấy lòng người khác ghê đấy nhé!',
        'Cảm ơn nhiều! Để tôi bấm đếm xem nào — một món, ừm, không thiếu mảy may!',
        'Ồ, món này hay ra phết đấy, mắt chọn đồ cũng tinh đời lắm chứ!',
        'Tự dưng mang quà tặng thế này à? Để tôi tính xem bạn định nhờ gì tôi nào?',
        'Tôi nhận rồi nhé, cảm ơn bạn nhiều, tôi khóa ngay vào ngăn kéo riêng đây!',
        'Bạn tự tay chọn đấy à? Bảo sao đẹp hơn hẳn mấy món tôi tự mua nhiều!',
        'Cảm ơn nhiều nhé! Lần sau tới kho lấy hàng, tôi đặc cách cho bạn khỏi chờ!',
        'Được đấy, món này đúng gu của tôi luôn, tôi thích lắm đấy nhé!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khoan khoan đã, đây chẳng phải món trước tôi từng nhắc qua sao!',
        'Ấy làm sao bạn dò ra được hay thế? Tôi đã kể kỹ với ai đâu cơ chứ!',
        'Hà, công nhận bạn lợi hại thật! Lần này đúng là tôi tính không ra rồi!',
        'Ôi trời… bất ngờ quá làm tôi quên bẵng cả bấm bộ đếm trên tay luôn!',
        'Món này tôi tìm mãi bao lâu nay, suýt nữa thì lục tung cả nhà kho lên rồi!',
        'Cảm ơn bạn nhé! Với tâm trạng này hôm nay tôi đếm thêm hẳn một xe hàng!',
        'Được, món ân tình lớn này tôi ghi sổ cho bạn luôn, ghi ngay trang đầu!',
        'Bình thường tôi nhanh miệng thế mà giờ mừng quá chẳng biết nói sao nữa!',
        'Với con mắt tinh tường thế này, hay bạn sang kho chọn hàng giúp tôi luôn đi!',
        'Tôi phải đặt nó vào ngăn dễ thấy nhất, ngày nào ngẩng lên cũng ngắm được!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn tôi đang giữ ở đây đấy, mau qua lấy đi nhé!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc tay nhé, tách — hoàn tất thủ tục xuất kho!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tách — con cừu thứ mười hai trong sân, hì hì, đằng nào cũng rảnh nên tiện tay đếm.',
        'Ra ngoài dạo mà tôi vẫn mang theo bộ đếm đấy, không bấm vài cái là thấy ngứa tay lắm.',
        'Đoán xem hôm nay xe goòng chạy mấy chuyến rồi nào? Tôi nắm rõ cả đấy, thử đoán xem!',
        'Mấy thứ tốt ngoài ruộng thu xong đều phải nhập kho tôi cả, qua nhìn mặt trước chút đã.',
        'Nãy giờ bạn đi hết bao nhiêu bước tôi tiện tay đếm giùm rồi đấy, có muốn nghe không?',
        'Trong ao cá rốt cuộc có bao nhiêu con thế nhỉ? Cái này tôi chịu, bơi loạn quá đếm sao nổi!',
        'Ra phơi nắng thế này cũng tính là giờ nghỉ hẳn hoi đấy, đừng hòng tranh chỗ đẹp của tôi!',
        'Con thuyền đậu ngoài biển kia tôi đếm kỹ tận ba lượt rồi, trên thuyền có đúng năm người.',
        'Mấy thùng trước cửa kho là ai xếp thế nhỉ? Xô lệch hết cả, lát nữa phải xếp lại mới được!',
        'Đang đi dạo nửa chừng chợt nhớ ra một khoản sổ sách, không sao, tôi nhớ hết trong đầu rồi!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa, tôi phải tranh thủ chạy qua ngó xem mái nhà kho có bị dột chỗ nào không.',
        'Bộ đếm tôi cất kỹ trong túi áo mưa rồi, lỡ mà dính nước thì hết kêu tách tách luôn!',
        'Tách — vũng nước thứ năm rồi nhé, sao hôm nay ngoài sân lắm vũng nước thế không biết!',
        'Trời mưa ít hàng nhập về hơn, hiếm khi được lúc rảnh rỗi nên tôi ra đi dạo vài vòng đấy.',
        'Này đừng đứng chắn ngay cửa kho thế chứ, nước mưa tạt vào trong là tôi bắt đền bạn đấy!',
        'Hạt mưa rơi dày đặc thế này thì đúng là đếm không xuể nổi nữa, thôi tôi xin chịu thua!',
        'Yên tâm đi, thùng hàng tôi kê cao hết cả rồi, dưới đất có đọng nước cũng chẳng ướt nổi đâu!',
        'Chiếc áo mưa này mua rộng mất một cỡ, đi gió thổi phồng lên cứ y như cái thùng bụng bự!',
        'Trời mưa ít người qua lại nên yên tĩnh hẳn ra, đối chiếu sổ sách lúc này là gọn gàng nhất.',
        'Đợi tạnh mưa qua phụ tôi khiêng vài chuyến thùng nhé? Chốt thế rồi đấy, không được quỵt đâu!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tách — danh sách mong muốn hôm nay chỉ ghi đúng một món: {item}!',
        'Tôi lục tung cả kho rồi mà chẳng thấy {item}, chỗ bạn có không đấy?',
        'Tôi tính toán sẵn cả rồi, hôm nay chỉ còn thiếu mỗi phần {item} thôi!',
        'Món {item} đó tôi đang mong lắm đấy, khoản này ghi sổ cho bạn trước nhé?',
        'Đừng cười chứ, tôi nghiêm túc đếm ba lượt rồi, vẫn cứ muốn có {item} thôi!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'À này… món quà đáp lễ để phần cho bạn, tôi vẫn cất ở chỗ mình đấy.',
        'Tôi có chuẩn bị chút quà nhỏ đáp lễ, lúc nào rảnh bạn qua lấy nhé.',
        'Quà đáp lễ để ở hàng ba phía đông đấy, hay để tôi dẫn bạn qua lấy nhé?',
        'Ừm, có một phần quà muốn gửi bạn, không biết bạn có thích không nữa.',
        'Quà đáp lễ tôi đã gói ghém gọn rồi đấy, bạn qua lấy lúc nào cũng được nha.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ôi, chào bạn nhé… bạn vào kho tìm món đồ gì thế nhỉ?',
        'À này, thùng hàng năm nãy ai chạm lệch, tôi đã nhẹ tay xếp lại ngay rồi.',
        'Ừm, tôi vừa kiểm qua một lượt, mấy chiếc thùng hôm nay đều ngay ngắn cả.',
        'Bạn muốn tìm món hàng nào thế? Cứ nói tên đi, tôi đều nhớ chỗ để cả mà.',
        'Chào buổi sáng nhé… hôm nay mình lại thong thả cùng làm việc nha.',
        'Thùng này vừa mới chuyển tới đấy, tôi đang tính xem xếp góc nào cho vững.',
        'Xin lỗi nhé, nãy tôi không ngẩn người đâu, tôi đang nhẩm đếm thùng đấy mà.',
        'Thật ra bạn không cần hạ giọng đâu nhé, tôi đứng gần nên nghe rõ cả mà.',
        'Mấy thùng phía tây không biết ai dời đi… giá mà báo trước một tiếng thì hay.',
        'Thời tiết ngoài sân hôm nay dễ chịu quá nhỉ, bạn cũng thấy thế đúng không?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi chao, tặng tôi đấy à? Thật sự cảm ơn bạn nhiều lắm nhé.',
        'Á… tự dưng nhận được món tốt thế này, tôi chẳng biết cảm ơn sao cho đủ.',
        'Ừm, tôi sẽ giữ gìn thật cẩn thận, cảm ơn bạn nhiều nhé.',
        'Lát nữa tôi sẽ cất vào ô riêng của mình, đảm bảo lúc nào cũng sạch sẽ đấy.',
        'Món này đẹp quá đi, nhìn vào là thấy ấm lòng hẳn lên rồi.',
        'Cảm ơn bạn nhé… bình thường tôi ít nhận quà lắm nên thấy vui vô cùng.',
        'À này, ngại quá cho tôi hỏi chút… giờ tôi nhẹ tay mở ra xem được không?',
        'Ừm, bạn cứ yên tâm nhé, tôi nhất định sẽ cất đặt nó thật ngay ngắn.',
        'Món này bạn chọn riêng cho tôi đấy à? Làm bạn tốn tâm sức quá rồi.',
        'Cảm ơn bạn nhiều… ôi, mặt tôi có hơi đỏ lên không thế? Ngại quá đi mất.',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi, đây chẳng phải món tôi vẫn luôn mong ước trong lòng sao!',
        'Bạn vẫn còn nhớ luôn à? Rõ ràng tôi chỉ khẽ nhắc đúng một lần thôi mà…',
        'Thật sự cảm ơn bạn nhiều lắm, mừng quá làm lòng bàn tay tôi nóng bừng lên!',
        'Ôi, ngại quá… tại vui mừng quá nên tay tôi cứ hơi run nhẹ đấy.',
        'Tôi thích món này lâu lắm rồi, nhưng cứ thấy ngại chẳng dám mở lời nói ra…',
        'Tôi sẽ cất nó thật ngay ngắn vào ngăn trong cùng, nâng niu giữ gìn mãi nhé.',
        'Ừm… sống mũi bỗng cay cay rồi, không phải buồn đâu nhé, là vui quá đấy!',
        'Sao bạn đoán trúng tâm tư tôi hay thế? Nhất thời chẳng biết nói gì nữa…',
        'Cảm ơn bạn nhé, đây chắc chắn là món quà tuyệt nhất năm nay tôi nhận được!',
        'À này… tôi ôm một cái được không? Ôi, ý tôi là ôm món quà này cơ mà!',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'À này… quà đáp lễ cho bạn tôi để sẵn ở đây đấy, rảnh thì qua lấy nhé.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn cầm chắc hết rồi chứ? Thế tôi yên tâm rồi, đi thong thả nhé.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ôi, trùng hợp thật đấy, tôi cũng vừa hay ra ngoài hít thở chút cho giãn gân cốt.',
        'Bạn nhìn chồng thùng đằng kia xem, đứng xa thế này trông vẫn ngay ngắn lắm nhé.',
        'Ôi chao, có chú cừu con đang thong thả đi tới kìa… tính nó hiền, không húc người đâu nhỉ?',
        'Khoảng sân ngoài này rộng rãi thật đấy, rộng hơn kho nhiều nên đi tôi vẫn hơi bỡ ngỡ.',
        'Tiếng xe goòng chạy lộc cộc ngoài này, bình thường ở trong nhà kho tôi cũng nghe thấy đấy.',
        'Mặt biển rộng mênh mông chẳng thấy bờ đâu, gặp mấy thứ không đếm được tôi cứ thấy hơi lo.',
        'Bạn cũng ra tản bộ đấy à? Nếu không chê tôi bước chậm thì mình cùng đi một đoạn nhé?',
        'Ủa, hòn đá bên chân này hình như có ai dịch chuyển rồi, khác với vị trí hôm qua đấy.',
        'Nắng ngoài này hơi gắt một chút nhỉ, tôi đứng dưới bóng cây này hóng mát một lát thôi.',
        'Ven ao cá yên ắng dễ chịu quá, gió thổi qua cũng mát lành, tôi thích nhất những chỗ thế này.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời đổ mưa rồi kìa, nhưng mấy thùng hàng đều xếp gọn trong kho cả, không hề gì đâu nha.',
        'Chiếc áo mưa này hình như hơi rộng với tôi một chút, tay áo cứ lặng lẽ tuột xuống mãi.',
        'Tiếng mưa rơi rào rào lớn quá nhỉ, tôi nói nhỏ nhẹ thế này bạn có nghe rõ không đấy?',
        'Bạn yên tâm nhé, mấy thùng ngoài cửa tôi đã chuyển vào nhà từ sớm rồi, chẳng ướt tẹo nào.',
        'Gặp vũng nước nào tôi cũng né đi vòng cả, giày ướt bước cứ kêu óp ép nghe ngại lắm.',
        'Trời mưa ngoài đường ít người yên tĩnh hẳn, nói ra chắc bạn không tin chứ tôi thích lắm đấy.',
        'Ôi bạn không mặc áo mưa kìa, đừng để ướt cảm lạnh nhé, hay tôi về nhà lấy giúp bạn một chiếc?',
        'Vừa nãy tôi phát hiện mái hiên kho có một chỗ khẽ nhỏ giọt, tôi đã ghi chú vào sổ rồi đấy.',
        'Nghe tiếng hạt mưa rơi lộp độp lên áo mưa, cứ như có ai đang khẽ gõ cửa vậy đấy nhỉ.',
        'Nhân lúc mưa chưa tạnh, tôi muốn đứng dưới hiên thêm chút nữa, bạn cũng vào trú cùng nhé.',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'À này… ngại quá đi, hôm nay tôi hơi muốn có {item} đấy.',
        'Thật ra tôi vẫn luôn thích có {item}, nói với bạn một chút được không?',
        'Nếu có được {item}, tôi sẽ cất thật ngay ngắn vào ngăn trong cùng đấy.',
        'Bạn đừng vội chút nào nhé, khi nào tiện có {item} là tôi mừng lắm rồi.',
        'Tôi nói khẽ một lần thôi nhé: {item}… bạn nghe thấy rồi đúng không?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ chuẩn bị xong rồi! Mau qua đoán xem tôi chọn món gì nha?',
        'Lại nhận quà nhanh lên nào, tôi muốn xem mặt bạn lúc mở ra lắm rồi!',
        'Quà của bạn ở kệ thứ ba nhé, nhớ đừng đụng đổ mấy cái lọ bên cạnh nha!',
        'Nè, tôi gạch chân đậm trong sổ rồi: quà của bạn vẫn đang chờ nhận đấy!',
        'Quà ở ngay đây rồi nhé, nhận xong nhớ kể tôi nghe bạn có thích không nha!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oa bạn tới rồi! Mau xem mau xem, cái lọ này tự dưng đổi màu rồi kìa!',
        'Này bạn bảo, sao mưa xong giun cứ bò lên thế nhỉ? Tôi nghĩ cả sáng rồi!',
        'Khoan khoan để tôi ghi nốt dòng này… xong rồi, bạn mau kể xem có chuyện gì!',
        'Thí nghiệm nhóm ba lại hỏng rồi, mà bạn đoán xem, hỏng thú vị cực kỳ luôn!',
        'Khịt khịt… trên người bạn có mùi gì thơm mát thế nhỉ, giống cây mới thu à?',
        'Suỵt — khoan đụng vào cái lọ thủy tinh đó nhé, bên trong đang lắng yên đấy!',
        'Đêm qua tôi nằm mơ cũng làm thí nghiệm, vừa mở mắt là bật dậy ghi vào sổ ngay!',
        'Mau nhìn giúp tôi với nào, bạn thấy màu trong cốc này là xanh lam hay tím nhỉ?',
        'Ôi chao cuốn sổ tay lại viết kín mít nữa rồi, lát phải đi lấy cuốn mới thôi!',
        'Dạo này ngoài sân có chuyện gì lạ lùng không thế? Mau kể cho tôi nghe đi nào!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oa, tặng cho tôi đấy à? Bên trong là gì thế, là gì thế nhỉ?',
        'Kỳ diệu quá đi, món này rốt cuộc làm ra kiểu gì vậy? Bạn có biết không?',
        'Cảm ơn bạn nhiều lắm! Tôi vẽ nó vào sổ tay được không? Một dòng nhỏ thôi!',
        'Đẹp quá đi mất! Màu sắc lung linh thế này người ta pha kiểu gì nhỉ?',
        'Ôi sao bạn lại nghĩ ra tặng tôi món này thế nhỉ? Bất ngờ quá đi mất!',
        'Cảm ơn bạn nhé, tôi đặt ngay cạnh cuốn sổ tay để ngày nào cũng ngắm!',
        'Để tôi ghé sát ngửi thử xem… ừm, thơm quá đi, cảm ơn bạn nhiều nhé!',
        'Đợi tôi dọn một góc trống đã nhé, trên bàn chật kín toàn lọ với bình thôi!',
        'Ôi tôi vui quá đi mất! Lần sau bạn lại ghé chơi với tôi nữa nhé?',
        'Cảm ơn nhiều nha! Tôi mang ngay ra cửa sổ xem dưới ánh nắng nó ra sao!',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa chà! Đúng là nó, chính là nó rồi! Bạn kiếm ở đâu ra hay thế nhỉ?',
        'Tôi vẽ nó trong sổ bao nhiêu lần rồi đấy! Mau xem này, ngay trang này luôn!',
        'Khoan đã, để tôi hít sâu lấy bình tĩnh… không được, chẳng bình tĩnh nổi nữa!',
        'Sao bạn biết tôi đang muốn nó thế nhỉ? Hay tôi nói mớ bị lộ mất rồi à?',
        'Tuyệt quá tuyệt quá đi mất, phải tranh thủ ghi sạch mọi chi tiết lại ngay!',
        'Tôi sẽ đặt trang trọng ngay giữa bàn thí nghiệm, làm báu vật số một luôn!',
        'Món này tôi tìm kiếm bấy lâu nay rồi đấy, không ngờ được tận mắt thấy nó!',
        'Cảm ơn bạn nhiều lắm! Hôm nay nghỉ hết thí nghiệm, chỉ tập trung ngắm nó thôi!',
        'Ôi tim tôi đập nhanh quá đi… tôi ghi luôn cảm xúc lúc này vào sổ được không?',
        'Khai thật đi, bạn có lén xem sổ của tôi không? Không à? Thế bạn tài quá rồi!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn tôi đang giấu ở đây đấy, mau qua lấy đi nào!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Mở ra xem chưa đấy? Mau nói tôi nghe xem bạn có thích không nào?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra đi dạo cũng là quan sát thực tế đấy! Nhìn chú kiến kia kìa, tha đồ to hơn cả mình!',
        'Này bạn bảo sao mặt ao cá cứ gợn sóng từng vòng thế nhỉ? Do cá thổi bóng hay gió thổi?',
        'Vừa nãy tiện đường tôi hái được mấy chiếc lá lạ lắm, lát về ép vào sổ làm tiêu bản nha!',
        'Sao mấy chú cừu ăn cỏ cứ thích quay đồng loạt về một hướng thế nhỉ? Bạn biết tại sao không?',
        'Mấy hòn đá xe goòng chở ra kia, biết đâu lại giấu thứ mới lạ tôi chưa thấy bao giờ!',
        'Màu nước biển lúc thì xanh lam lúc lại ánh xanh lục, kỳ diệu quá, tôi phải ghi lại ngay!',
        'Oa bông hoa nhỏ này tôi chưa thấy bao giờ… ối, hóa ra gặp rồi, chỉ là đổi góc nhìn thôi!',
        'Mau cúi xuống xem bóng của bạn kìa, ngắn đi cả một khúc dài so với hồi sáng sớm rồi đấy!',
        'Tôi vừa vểnh tai đếm thử rồi nhé, trong sân lúc này vang lên cùng lúc ít nhất bảy thứ tiếng!',
        'Suỵt, khoan nhúc nhích nhé! Trên vai bạn vừa đậu một chú bọ đẹp chưa từng thấy luôn kìa!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi mưa rồi kìa! Giun bò lên hết cả rồi, tôi phải đếm thật kỹ xem có mấy con nha!',
        'Bạn nhìn hạt mưa rơi xuống vũng nước kìa, từng vòng loang lồng vào nhau đẹp mê luôn!',
        'Cuốn sổ tay nhét kín trong áo mưa giữ kỹ rồi, nhưng tôi ngứa tay muốn ghi vài dòng quá!',
        'Nước mưa rốt cuộc có vị gì thế nhỉ? Ừm… nhạt thếch chẳng có vị gì, mau ghi lại ghi lại!',
        'Nhìn chiếc lá kia xem, sao giọt nước lăn trên đó lúc nào cũng tròn vo thế nhỉ? Kỳ ghê!',
        'Mặc áo mưa thật ra hơi bí một chút, nhưng không mặc thì ướt mất sổ tay, đành chịu thôi!',
        'Hễ trời mưa là ốc sên bò chậm rì ra đầy sân, chúng vác vỏ đi đâu chơi thế không biết?',
        'Vừa nãy tôi hứng được một lọ nhỏ nước mưa đấy, lát mang về soi kỹ xem bên trong có gì!',
        'Tia chớp vừa nãy cách tiếng sấm mấy giây thế nhỉ? Tôi đang nhẩm đếm kỹ trong đầu đấy!',
        'Bạn bảo tạnh mưa xong có hiện cầu vồng không nhỉ? Tôi muốn đo xem cầu vồng rộng bao nhiêu!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi muốn nghiên cứu thật kỹ về {item} quá đi, hôm nay tôi muốn có nó nha!',
        'Trong sổ tay tôi vẽ {item} từ lâu rồi, nhưng vẫn chưa được thấy tận mắt!',
        'Tò mò quá không biết cầm {item} trên tay cảm giác ra sao nhỉ, muốn biết ghê!',
        'Hôm nay mà được thấy tận mắt {item} thì bàn thí nghiệm của tôi trọn vẹn luôn!',
        'Ôi khoan đã, tôi vừa lóe lên ý tưởng — hôm nay tôi muốn có {item} đấy!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ừm? À, quà đáp lễ của bạn đấy, đặt ngay cạnh cuốn sổ ghi chép, qua lấy nhé.',
        'Quà đáp lễ chuẩn bị sẵn rồi đấy… khoan đã, tôi đâu có nhớ nhầm ngày chứ?',
        'Có một phần quà đáp lễ muốn đưa bạn, tôi vừa đối chiếu lại, đúng của bạn đấy.',
        'Quà đáp lễ tôi để đâu mất rồi nhỉ… à, ngay bên tay đây rồi, mau qua lấy nhé.',
        'Tôi có chuẩn bị quà đáp lễ cho bạn đấy, lúc nào tiện đường bạn nhớ ghé lấy nha.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ừm… à, bạn tới rồi đấy à? Ngại quá, vừa nãy tôi đang nghĩ dở một chút.',
        'Bạn bảo là trùng hợp à? Lạ thật chứ, sao cả ba lần kết quả đều y hệt nhau nhỉ?',
        'Hà, khoan đã nào, tôi nhìn dãy số này cứ thấy có chỗ nào hơi sai sai đấy.',
        'Nhìn qua kính lúp xem nhé, gân chiếc lá này thật ra có tách nhánh đấy, nhìn kìa.',
        'Suy luận hôm qua tôi vừa tự bác bỏ rồi, hì, may mà nghĩ kỹ thêm một bước đấy.',
        'Ừm? Vừa nãy bạn nói gì thế nhỉ? Hà… xin lỗi nhé, tôi lại mải suy nghĩ mất rồi.',
        'Chuyện lạ này tôi nghĩ suốt ba hôm liền mà tới giờ vẫn chưa gỡ ra đầu mối đấy.',
        'Cách nói này có căn cứ không nhỉ? Nếu chưa chắc chắn thì mình cứ tra thêm nhé.',
        'Cuốn sổ dày cộp viết tới tận trang cuối rồi mà thắc mắc vẫn còn quá nửa chưa xong.',
        'Mau ngồi đi nhé… à, ý tôi là bên kia có chiếc ghế trống, đừng cứ đứng mãi thế.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ừm? Tặng cho tôi đấy à? Ôi chao, thật sự cảm ơn bạn nhiều nhé.',
        'Hà, suýt nữa chỉ mải đọc sách mà không thấy, cảm ơn bạn nhiều lắm nhé.',
        'Món này… để tôi đưa gần xem thử nào. Ừm, đúng là khá lắm đấy chứ.',
        'Cảm ơn bạn nhé, đợi tôi đặt ngay ngắn cuốn sổ tay trên tay xuống trước đã.',
        'Sao bạn lại nghĩ ra tặng tôi món này nhỉ? Thôi không gặng hỏi nữa, cảm ơn nhé!',
        'Tay nghề nhìn tinh xảo thật đấy, lát tôi phải lấy kính lúp soi kỹ mới được.',
        'Cảm ơn bạn nhiều nhé, nãy tôi mải thẫn thờ nghĩ chuyện khác, thật hơi thất lễ.',
        'Thế tôi xin nhận nhé… hà, nói thật lòng là trong bụng tôi vui lắm đấy.',
        'Món đồ này ngày thường rất được việc đấy, thật sự cảm ơn bạn nhiều nha.',
        'Không ngờ bạn vẫn nhớ tới tôi đấy à? …Ý tôi là, cảm ơn bạn đã chu đáo nhé.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ủa, đây chẳng phải món trước đây tôi vẫn hay nhắc tới sao!',
        'Khoan đã, để tôi nhìn kỹ lại lần nữa nào… hà, không sai đâu, đúng là nó rồi!',
        'Hà, haha… ngại quá đi mất, mừng quá khiến tôi chẳng nhịn nổi bật cười luôn.',
        'Tôi vốn còn tính đợi xong đợt nghiên cứu này rồi mới tự mình đi tìm kiếm cơ.',
        'Lạ thật đấy, sao bạn biết hay vậy? Rõ ràng tôi chỉ lén ghi trong sổ tay thôi mà.',
        'Bất ngờ quá đi mất… để tôi hít thở bình tĩnh lại, sắp xếp lại đầu óc chút đã nhé.',
        'Món này tôi mong mỏi bao lâu nay rồi đấy, thật sự cảm ơn bạn nhiều lắm nhé.',
        'Mấy câu hỏi hóc búa hôm nay tạm gác lại thôi, giờ chẳng còn tâm trí nghĩ gì nữa.',
        'Ôi chao, vui quá đến mức câu cảm ơn cho ra hồn tôi cũng nghĩ chẳng ra… cảm ơn nhé!',
        'Ừm, thật lòng cảm ơn bạn nhiều lắm, tôi nhất định sẽ cất giữ nó cẩn thận.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ đặt ngay cạnh cuốn sổ ghi chép đấy, lúc nào rảnh qua lấy nhé.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn cầm chắc chắn cả rồi chứ? Hà, thế thì yên tâm rồi.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ừm, bảo là ra ngoài đi dạo chứ thật ra suốt dọc đường đầu tôi vẫn cứ mải suy nghĩ.',
        'Lạ thật đấy, con cừu kia lần nào nghỉ chân cũng chọn đúng một chỗ, đâu ra trùng hợp thế?',
        'Nghe khoảng cách từng đợt sóng vỗ bờ kìa… hà, xin lỗi nhé, tôi lại quen miệng đếm rồi.',
        'Bạn hỏi đám mây chân trời kia giống gì à? Tôi nhìn thì giống một câu đố chưa có lời giải.',
        'Vết bánh xe goòng lún sâu hơn hôm qua một chút đấy, lát nữa tôi phải ra đo thử xem sao.',
        'Nhiệt độ nước ao cá sáng tối chênh nhau mấy độ nhỉ? Cứ muốn thử mà mãi vẫn chưa đo được.',
        'Ủa, tôi vô thức đứng ở đây bao lâu rồi nhỉ? …À, hóa ra đã lâu đến thế rồi đấy.',
        'Lá cây cỏ ngoài bờ ruộng kia hình như mọc đối xứng phải không? Lát tôi ra xem lại kỹ hơn.',
        'Nói đi cũng phải nói lại, ra ngoài dạo đúng là giúp đầu óc linh hoạt hẳn, tôi thử nhiều lần rồi.',
        'Bạn đi bên trái còn tôi đi bên phải nhé… hà, chẳng có quy tắc gì đâu, chỉ là thuận chân thôi.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ủa, trời đổ mưa rồi à… vừa nãy tôi chỉ mải thẫn thờ suy nghĩ nên chẳng để ý chút nào.',
        'Chiếc áo mưa này cũng nhờ có người tiện miệng nhắc tôi mới mặc đấy, hà, may mà mặc vào.',
        'Hạt mưa rơi xuống đất tiếng thì trong trẻo tiếng lại trầm đục, sao lại khác nhau nhỉ? Thú vị thật.',
        'Sổ ghi chép cất trong áo mưa khó lật ra viết quá, tôi đành ghi nhớ từng ý trong đầu trước vậy.',
        'Nhìn dáng vũng nước đọng kia xem, chứng tỏ mặt sân khu này của mình cũng không phẳng hẳn đâu.',
        'Bạn bảo mưa sẽ kéo dài tới chiều tối à? Đoán theo độ dày của mây đấy à? Ừm, nghe có lý lắm.',
        'Kính lúp hễ dính hạt mưa là mờ tịt hết cả, trời mưa muốn quan sát chi tiết bất tiện thật đấy.',
        'Ừm? Tôi đang đứng ngay giữa vũng nước à? Hà, thảo nào nãy giờ thấy đế giày cứ lạnh buốt!',
        'Ngoài trời mưa rào rạt thế này lại giúp tôi dễ tập trung suy nghĩ hơn hẳn, ít nhất với tôi là thế.',
        'Đợi trận mưa này tạnh, tôi muốn ra bờ ruộng ngó xem từ lớp đất ẩm có nhú lên thứ gì mới không.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nghĩ đi nghĩ lại, thứ hôm nay tôi muốn nhất quả nhiên vẫn là {item} đấy.',
        'Ừm… tôi đang canh cánh nhớ tới {item} đây, suốt dọc đường cứ nghĩ về nó mãi.',
        'Trong sổ ghi chép tôi có viết {item}, còn vẽ thêm tận ba dấu chấm hỏi đằng sau.',
        'Nếu có một phần {item}, biết đâu thắc mắc đang vướng trong đầu tôi sẽ giải ra được.',
        'Hà, nói ra cũng hơi ngại thật, hôm nay tôi đang mong có {item} đấy.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, đi quá rồi đấy! Gói quà đáp lễ ghi tên bạn không định lấy à?',
        'Gói buộc dây xanh tôi để phần cho bạn nãy giờ rồi, mau qua nhận đi chứ!',
        'Tay đang rảnh chưa đấy? Quà đáp lễ cho bạn này, cầm chắc tôi mới buông!',
        'Lần trước bạn nhắc thích màu nào tôi nhớ cả đấy, mở quà ra là biết ngay!',
        'Quà đáp lễ ở đây này, đợi bạn cầm gọn xong tôi mới ra tiếp khách nhé.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Nghe tiếng bước chân là biết ngay bạn rồi, ai bảo lần nào cũng quệt bậc cửa!',
        'Đưa tay ra đây! Nút buộc này tôi dạy rồi mà… thôi được, chỉ lại lần nữa nhé!',
        'Lật thẻ xanh ra ngoài thì người khuân mới thấy rõ chứ, nè, tôi lật giúp rồi.',
        'Ghế bên cạnh còn trống kìa, mau ngồi đi, nhìn bạn đứng tôi mỏi chân giùm luôn!',
        'Lần trước bạn viết chữ bé xíu xiu thế, may mà chỉ có tôi nhận ra nét chữ bạn!',
        'Sao đế giày ướt thế kia! Mau lau vào giẻ bên cửa đi, kẻo trượt ngã bây giờ!',
        'Vội gì chứ, góc gói hàng sắc tay lắm, để tôi gấp vào cho… xong rồi, cầm đi!',
        'Hừ, tôi đâu có đọc lén thư đâu, thấy mép sắp bung nên tiện tay ép lại thôi mà!',
        'Nút buộc bạn chỉ tôi thử rồi, cũng chắc đấy… lời khen này chỉ có một lần thôi!',
        'Về rồi à? Trà mới pha nóng bỏng miệng, tôi tiện tay rót ra cho nguội bớt đấy.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Người nhận ghi Xiali? …À là tôi đấy à, đọc thuận miệng quá, cảm ơn nhé!',
        'Đưa bất ngờ làm tôi tưởng hàng cần gửi! Khoan đã, để tôi đón cho đàng hoàng!',
        'Đặt trên quầy thế nào cũng bị người ta sờ mất, tôi tiếc lắm, mau đưa đây!',
        'Rồi rồi tôi nhận đây, bạn đi đâu vội thế, tôi còn chưa kịp cảm ơn cơ mà!',
        'Cất công đi vòng xa thế chỉ để tặng tôi à? Vào nhà uống ngụm nước rồi hẵng đi!',
        'Ừm, mắt nhìn tạm ổn đấy… thôi được rồi, cũng đẹp lắm, tôi sẽ mang về nhé!',
        'Này, ai bảo tôi chê đâu! Bàn vừa lau xong thì phải đợi khô hẳn mới đặt chứ!',
        'Bạn tự tay chọn đấy à? Bảo sao nhìn khác hẳn đồ trên kệ, tôi cũng thích đấy.',
        'Cất vào ngăn kéo thì sao nào? Chỗ đó vốn dành riêng để cất đồ cá nhân của tôi!',
        'Quà tôi cất kỹ rồi đấy! Cười lén cái gì thế… thôi được, cũng có hơi vui chút!',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Á, chính là nó! …Tôi hét to lắm à? Tại người ta tìm suốt mấy hôm rồi mà!',
        'Tôi chỉ khẽ lẩm bẩm qua quầy có đúng một lần, câu đó bạn cũng nhớ được à?',
        'Mau đưa đây, giơ cao thế làm gì chứ! Người mong nó đang đứng ngay trước mặt đây!',
        'Ngăn kéo kia tôi chừa sẵn cho nó rồi… rồi rồi bạn đoán trúng, tôi mong lâu lắm!',
        'Vốn định làm bộ bình tĩnh cảm ơn, nhìn tôi vui quá đến cầm ngược cả thẻ hàng!',
        'Bớt hỏi chuyện biết thừa đi nhé! Nhìn tôi cười tươi thế này còn chưa rõ sao?',
        'Bạn kiếm ở đâu ra thế? Đường có dễ đi không? Mau ngồi gần kể kỹ tôi nghe đi!',
        'Thế là cất tờ giấy điều ước được rồi, mặt sau tôi còn muốn ghi tên bạn vào nữa!',
        'Hừ, ai đổi tôi cũng chẳng chịu đâu! Quà bạn chọn riêng cho tôi, còn phải hỏi à!',
        'Ừm, đúng là thứ tôi mong nhất đấy, cảm ơn bạn nhé… câu này tôi nói lại được!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gói quà đáp lễ đó tôi để phần cho bạn đấy, mau lấy đi cho tôi đỡ nghĩ mãi!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đầu dây để bên ngoài kéo nhẹ là mở nhé, thích thì nhớ quay lại bảo tôi đấy!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra phơi nắng một lát thôi mà… đâu có lười đâu nhé, gói hàng tôi buộc xong hết rồi!',
        'Nút dây cổng chuồng cừu buộc xiêu vẹo quá, nhìn chướng mắt nên tôi tiện tay buộc lại.',
        'Tấm bạt trên xe goòng có che kín đâu chứ… thôi hết cách thật, để tôi qua kéo lại cho!',
        'Gió biển thổi mạnh thế, nhìn cổ áo bạn lật lên rồi kìa! Đứng yên tôi sửa lại cho nào.',
        'Ra đi dạo thì cứ đi đàng hoàng, bám theo tôi làm gì thế? …Thôi được, cùng đi nhé!',
        'Không biết hoa nhà ai nở đẹp thế mà gió thổi qua, tận bên quầy tôi cũng ngửi thấy thơm.',
        'Tảng đá lớn ven ao ngồi thích nhất luôn đấy, bạn đừng bảo với tôi là chưa ngồi thử nhé!',
        'Hừ, tôi đâu có cố tình đứng đây đợi bạn đi ngang qua đâu, chỉ vừa hay ra đi dạo thôi!',
        'Trong túi vừa khéo còn viên kẹo, còn đúng viên cuối này thôi… nè, cho bạn đấy, cầm đi!',
        'Mấy thùng mới chuyển từ kho ra dán nhãn lệch lạc cả, tôi nhìn mà thấy khó chịu quá đi!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Tôi che chắn hết hàng kín mít rồi mới ra ngoài đấy, bớt lo chuyện bao đồng giùm đi!',
        'Ôi mũ áo mưa tôi bị lệch à? …Thật tình chứ, sao bạn không chịu nhắc tôi sớm hơn!',
        'Nhìn bạn xem, lại không mặc áo mưa chạy lung tung rồi! Mau lại đây, đứng sát tôi vào!',
        'Hễ trời mưa là giao hàng chậm lại, khách chắc chắn sẽ giục, tôi phải nghĩ cách dỗ trước.',
        'Dưới đất lắm vũng nước thế này, bước theo đúng chỗ tôi vừa đi đấy, đừng làm ướt giày!',
        'Tiếng hạt mưa gõ lộp bộp lên mấy gói hàng ấy, cứ nghe tới là tôi thấy thót cả ruột.',
        'Áo mưa tôi buộc nút kép rồi, gió lớn mấy cũng chẳng tuột! Áo bạn đã buộc chặt chưa đấy?',
        'Nghe tiếng mưa này cũng êm tai đấy chứ… hừ, tôi đâu có bảo muốn nán lại thêm chút đâu!',
        'Về nhà nhớ thay ngay đôi giày ướt ra đấy nhé, đừng có để tôi thấy bạn bị cảm lạnh!',
        'Đợi tạnh mưa rồi cùng về quầy làm chén trà nóng nhé? …Chỉ là tiện đường thôi mà!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hừ, tôi đâu có mong {item} đâu… thôi được, chỉ một chút xíu thôi mà!',
        'Trên tờ giấy điều ước có ghi {item} đấy… này, cấm có đọc to lên nhé!',
        'Ngăn kéo kia vẫn còn để trống đấy, dành riêng cho {item} thôi nha!',
        'Ai mà mang {item} tới đây, tôi sẽ thắt nút dây thật đẹp cho xem!',
        'Hỏi tôi muốn gì à? Là {item} đấy… tôi chỉ nói đúng một lần này thôi!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Trước khi đi nhớ ghé tôi một lát nhé, quà đáp lễ tôi hứa đã chuẩn bị xong rồi.',
        'Quà đáp lễ cho bạn tôi đã niêm phong kỹ rồi đấy, mục người nhận ghi tên bạn.',
        'Quà đáp lễ tôi cất gọn dưới quầy rồi nhé, bạn lại đây tôi trao tận tay nha.',
        'Từ lần trước nhận tấm lòng của bạn, phần quà đáp lễ này tôi luôn nhớ kỹ đấy.',
        'Quà đáp lễ chuẩn bị xong cả rồi, lúc nào tiện bạn ghé cũng được, tôi đợi nhé.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Mau ngồi xuống đi nhé, chiếc ghế bên cạnh tôi vẫn để phần cho bạn.',
        'Đừng vội nhé, bạn cứ thong thả kể hết đi, kẹp đơn tôi chưa gấp lại đâu mà.',
        'Sáng nay có bà cụ trò chuyện nửa tiếng, cuối cùng chỉ mua túi muối, dễ thương ghê.',
        'Xem chừng chiều nay trời sắp đổ mưa rồi, lát tôi ra kéo chặt bạt che mưa lại.',
        'Tờ đơn này lỡ dính nước nhòe mất rồi, tôi phải tìm khách đối chiếu kỹ lại nhé.',
        'Lô hàng gửi đi hôm qua đều giao đúng hẹn cả rồi, giờ tôi mới thật sự yên tâm.',
        'Ừm, bạn cứ thong thả nói tiếp đi nhé, tôi vẫn đang chăm chú lắng nghe đây mà.',
        'Nãy có em bé qua hỏi gói hàng tới chưa, chưa tới nên tôi ngồi đợi cùng em chút.',
        'Cảm giác hôm nay bạn ít nói hơn ngày thường nhỉ, hay là bận việc quá nên mệt rồi?',
        'Sáp niêm phong thư vừa khéo dùng hết mất rồi, chiều nay tôi phải nhớ đi bổ sung.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng cho tôi đấy à? Cảm ơn bạn nhé, để tôi nhẹ tay đặt kẹp đơn xuống trước đã.',
        'Tôi còn cứ tưởng bạn tới đặt hàng cơ, đúng là bất ngờ quá, cảm ơn bạn nhiều nhé.',
        'Ừm, thế tôi yên tâm xin nhận nhé, thật sự cảm ơn bạn nhiều lắm.',
        'Cảm ơn bạn nhé, lát về tôi sẽ đặt nó trên bậu cửa sổ để ngày nào cũng ngắm.',
        'Bạn gói ghém cẩn thận chu đáo thế này, lát mở ra tôi cũng sẽ thật nhẹ tay nhé.',
        'Làm phiền bạn cất công ghé qua tận đây rồi, mau ngồi nghỉ lấy hơi rồi hẵng đi.',
        'Cảm ơn bạn nhé… hôm nay tan ca về nhà, chắc suốt dọc đường tôi cứ mỉm cười mãi.',
        'Món này hợp ý tôi lắm đấy, cảm ơn bạn đã luôn nhớ tới tôi thế này nhé.',
        'Bạn tự tay chọn cho tôi phải không? Tôi nhìn qua là biết ngay, thích lắm đấy.',
        'Cảm ơn bạn nhé, tôi sẽ mãi ghi nhớ đây là tấm lòng bạn đã gửi tặng tôi.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món này… sao bạn lại tìm trúng được nó hay thế? Thật sự quá bất ngờ đấy.',
        'Ôi chao, vui quá làm những lời nãy tôi định nói bỗng quên sạch trơn rồi.',
        'Đúng rồi, chính là nó đấy… món này trong lòng tôi đã mong đợi lâu lắm rồi.',
        'Thật ngại quá đi, lòng thấy ấm áp đầy ắp đến mức nhất thời chẳng nói nên lời.',
        'Rõ ràng tôi chỉ tiện miệng nhắc có một lần, chẳng ngờ bạn lại ghi nhớ thật.',
        'Món đồ hồi bé từng mong mà chẳng chờ được, lần này… cuối cùng cũng gặp rồi.',
        'Cảm ơn bạn nhé… bao nhiêu lời trong lòng gom lại cũng chỉ còn câu chân thành này.',
        'Để tôi lặng lẽ ngắm nó thêm một lát nhé, một lát thôi, tôi thích quá đi mất.',
        'Cho tôi ngồi xuống định thần một chút nhé… bạn cũng ngồi đi, đừng đứng mãi.',
        'Nhận được món quà quý thế này, mấy đơn hôm nay tôi càng phải làm thật chậm kỹ.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ cho bạn tôi đã niêm phong cẩn thận rồi, lúc nào tiện ghé lấy nhé.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Trao tận tay bạn rồi đấy, thế thì tôi yên tâm lắm rồi nhé.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hiếm khi để kẹp đơn lại quầy rồi ra đi dạo thế này, tay không thấy nhẹ nhàng hẳn đấy.',
        'Đã đi dạo thì vốn chẳng cần vội vàng gì cả, bạn có chuyện gì muốn kể cứ thong thả nói.',
        'Mỗi lần nhìn xe goòng chầm chậm chạy ra, trong lòng tôi lại tự nhớ ra lô hàng nào sắp gửi.',
        'Phía biển xa có chiếc thuyền đang tiến vào kìa, trông dáng chắc là tàu giao hàng quay về đấy.',
        'Nãy đi ngang có chú cừu con kêu be be với tôi, tôi đứng đợi nó kêu xong hết rồi mới đi nhé.',
        'Trong sân có biết bao lối nhỏ thế này, nhưng xe chở hàng vẫn hay đi nhất là con đường này đấy.',
        'Hôm nay trời quang mây tạnh quá nhỉ, hàng gửi đi cuối cùng chẳng cần phủ bạt mưa dày nữa.',
        'Dạo này chắc bạn bận lắm phải không? Công việc nhiều mấy cũng nhớ tranh thủ nghỉ ngơi nhé.',
        'Bên nhà kho lại khiêng ra thêm mấy thùng lớn kìa, xem ra chiều nay mình lại bận rộn rồi.',
        'Ngồi ven ao cá yên ắng dễ chịu lắm, hợp nhất để thong thả sắp xếp trọn vẹn những điều muốn nói.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa rồi kìa, yên tâm nhé, trước khi ra tôi đã kiểm tra kéo kỹ bạt che hai lượt rồi.',
        'Ôi kìa, cổ áo mưa của bạn hơi bị tuột rồi đấy, đứng yên tôi tiện tay cài lại giúp nhé.',
        'Trời mưa giao hàng trên đường sẽ chậm hơn chút, tôi đều nhắn báo trước cho khách một tiếng.',
        'Đừng vội vàng đi nhanh nhé, trời mưa đường đá trơn lắm, mình cứ đi chậm thôi, tôi đi cùng bạn.',
        'Bánh xe chở hàng lăn qua vũng nước dễ bắn bùn lắm, mình đi nép vào phía bên trong này nhé.',
        'Tiếng mưa rơi rào rạt hơi lớn nhỉ, lỡ tôi nghe sót lời nào thì phiền bạn nhắc lại giúp nhé.',
        'Nhìn cơn mưa rơi đều đặn thế này, chắc trước chiều tối là vẫn chưa tạnh hẳn được đâu nhỉ.',
        'Ngày mưa khách đặt đơn ít hơn một chút, vừa hay tranh thủ bổ sung thêm sáp niêm phong ở quầy.',
        'Giày bạn có bị ướt không đấy? Sau quầy tôi có để sẵn khăn khô đấy, lát lấy lau qua chút nhé.',
        'Khoảng sân dưới mưa yên ắng thật đấy, tôi thích nhất được lặng lẽ nghe bạn trò chuyện thế này.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Có một câu tôi vẫn luôn muốn nói trọn với bạn: tôi rất muốn có {item} đấy.',
        'Đừng vội nhé, hôm nào bạn rảnh thì mang giúp tôi một phần {item} được không?',
        'Nhắc mới nhớ nhé, trong lòng tôi đã mong có {item} suốt mấy hôm nay rồi.',
        '…Món {item} nhé, bạn đừng cười, tôi chỉ tiện miệng nhắc ra cho nhẹ lòng thôi.',
        'Hôm nay mà được nhìn thấy {item} thì đúng là một ngày đẹp nhất luôn đấy.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ đây rồi! Miễn phí hoàn toàn, cứ sảng khoái cầm lấy đi!',
        'Này, quà đáp lễ tôi vẫn để phần cho bạn đấy, mau qua lấy đừng khách sáo!',
        'Quà để trên nóc kệ kìa, ngăn đó ghi hàng không bán, để dành riêng cho bạn!',
        'Nào nào, lại lấy quà đáp lễ đi! Vụ này tính tôi chịu lỗ cho vui, haha!',
        'Nè, quà đáp lễ tôi cất công mang từ phương bắc về cho bạn đấy, xem thử đi!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à! Nay định chọn món gì? Nói thẳng trước nhé, tôi không hét giá đâu!',
        'Nhắm trúng món này rồi à? Tôi để đúng giá vốn cho, nhớ đừng kể ai đấy!',
        'Nãy có kẻ dám lấy đồng giả bạc lừa tôi, hà, tưởng mắt tôi mù chắc!',
        'Rong ruổi liền ba ngày đường xa, đế đôi giày này sắp mòn mỏng cả rồi!',
        'Ồ, nhìn ánh mắt sáng rực kia là chấm được món ngon rồi phải không? Nói đi!',
        'Phương bắc năm nay mưa nhiều quá đi mất, bao nhiêu mặt hàng hiếm đều lên giá.',
        'Muốn mặc cả à? Sảng khoái đấy! Bạn cứ ra một mức giá thật lòng tôi nghe xem!',
        'Ấy khoan vội đi chứ, lại ngồi chơi tán gẫu vài câu, tôi cũng tiện nghỉ chân!',
        'Sờ thử tấm vải này xem, hàng xịn thứ thiệt đấy, tuyệt đối không lừa bạn đâu!',
        'Hôm nay tôi mở sạp sớm lắm, giờ này đã chốt ngon lành ba đơn hàng rồi đấy!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, tặng cho tôi đấy à? Haha, thế đơn này tôi khỏi phải thối tiền rồi nhé?',
        'Cảm ơn nhiều nhé! Tôi thích nhất cái tính thẳng thắn sảng khoái của bạn!',
        'Ối chà đúng là đồ tốt! Món này tôi chẳng nỡ bày lên kệ bán đâu nhé!',
        'Chà, chất lượng còn xịn hơn cả mấy món trên kệ của tôi nữa, cảm ơn nhiều!',
        'Thế tôi sảng khoái xin nhận nhé! Lần sau mua hàng tôi giảm giá thật đậm cho!',
        'Cảm ơn bạn nhé! Tôi đang thiếu đúng món này, sao bạn đoán trúng phóc thế?',
        'Haha, tự dưng tặng không tôi thế này, phải soi thật kỹ xem thật giả mới được!',
        'Được, tấm lòng này tôi cất giữ cẩn thận, trả bao nhiêu tiền cũng không bán đâu!',
        'Cảm ơn nhiều nhé, có món quà này là chuyến đi xa của tôi quá xứng đáng rồi!',
        'Mắt chọn hàng của bạn sắc bén thật đấy, rảnh thì đi nhập hàng cùng tôi nhé!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa chà! Đúng là nó, chính là nó rồi! Bạn săn ở đâu ra hay thế nhỉ?',
        'Tôi lùng sục liền ba thị trấn mà chẳng thấy bóng dáng, ai dè bạn tìm ra được!',
        'Khá lắm nhé, hóa ra bạn săn hàng còn cừ hơn cả dân đi buôn như tôi nữa à!',
        'Khoan để tôi xem kỹ nào… hàng thật giá thật luôn! Chuẩn không cần chỉnh!',
        'Báu vật này ai trả mấy tôi cũng không bán, trời có sập xuống cũng không bán!',
        'Hahaha sảng khoái quá đi mất, hôm nay dọn sạp sớm, nghỉ bán luôn cho đã!',
        'Ối giời ơi, lăn lộn thương trường bao năm, lần này tôi bị bạn làm choáng thật!',
        'Tôi chỉ tiện miệng lẩm bẩm có một câu, đến tôi còn suýt quên mà bạn vẫn nhớ!',
        'Sảng khoái! Từ nay Celine tôi nhận chắc người bạn như bạn rồi đấy!',
        'Cảm ơn bạn nhiều lắm! Phải gói cho thật kỹ, kẻo đi đường xóc lại hỏng mất!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ cho bạn tôi đang giữ sẵn ở đây đấy, mau qua lấy đi nhé!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm cho chắc tay nhé! Tuyệt đối không lấy tiền đâu, yên tâm trăm phần trăm!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Trước sạp vừa vãn khách được một lát, tôi ra đi dạo vài vòng tiện ngó giá cả luôn.',
        'Mấy món ngon làm ra ở trang trại nhà bạn, đem ra thị trấn món nào cũng bán được giá!',
        'Lô lông cừu năm nay nhìn bóng đẹp quá đi, tôi đi ngang liếc một cái là biết ngay!',
        'Không biết con tàu cập bến ngoài kia chở món gì hiếm, tôi phải chạy qua ngó ngay mới được!',
        'Mấy thứ xe goòng chở ra kia mà mang lên phương bắc bán là lời gấp đôi đấy, thật không đùa!',
        'Này đừng chỉ đi theo sau lưng tôi nữa chứ, chấm được món gì ngon thì cứ nói thẳng ra đi!',
        'Rong ruổi buôn bán nam bắc bao năm rồi, tính về đủ đầy hàng tốt thì sân này nhất nhì luôn!',
        'Vừa nãy còn có tay tinh ranh định ép giá tôi thật mạnh, hà, còn khuya mới hòng nhé!',
        'Chuyến về lần này tôi tính vòng qua phía đông, nghe bảo bên đó đang thiếu hàng tốt lắm!',
        'Hôm nay nắng ráo sáng sủa quá, bày hàng ra phơi chút nhìn màu sắc tươi tắn hẳn lên!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa, nhưng tôi đã phủ bạt dầu kín mít từ sớm rồi, chẳng món nào bị ướt hết!',
        'Trời mưa buôn bán hơi vắng khách chút, vừa hay tranh thủ xả hơi cho đôi chân được nghỉ.',
        'Chiếc áo mưa này tôi đổi được ở phương nam đấy, hàng xịn nên một giọt nước cũng chẳng thấm!',
        'Trời mưa đường đất lầy lội khó đi lắm, xem ra chuyến đi xa tới phải lùi lại hai hôm rồi.',
        'Sao lại không mang áo mưa thế? Chỗ tôi đầy ra này, bán rẻ cho một chiếc… đùa bạn thôi!',
        'Mưa xuống thế này là có mấy mặt hàng sắp tăng giá ngay đấy, tôi nắm rõ như lòng bàn tay!',
        'Dưới chân có vũng nước nhớ né ra nhé, giày mà ướt sũng thì chẳng đi đường xa nổi đâu!',
        'Đội mưa mà vẫn chịu ghé mua hàng mới là khách quý thật sự, tôi luôn tính giá thật nhất!',
        'Đi buôn bao năm dãi nắng dầm mưa quen rồi, đường tôi đi ngày mưa còn nhiều hơn ngày nắng!',
        'Đợi mưa tạnh hẳn tôi bày lô hàng độc mới về ra trước, ưu tiên cho bạn chọn đầu tiên nhé!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Lại đây xem nào mọi người ơi! Hàng tốt không đợi ai đâu, chậm chân là hết sạch đấy!',
          'Khách đi ngang đừng chỉ đứng nhìn nhé, sờ tận tay mới biết chất liệu xịn cỡ nào!',
          'Này — vị đằng kia ơi, đúng rồi chính bạn đấy, ghé qua xem thử chút đi nào!',
          'Bảng giá ghi rõ ràng minh bạch cả rồi, già trẻ như nhau, tuyệt đối không nói thách!',
          'Rao hàng mời khách cũng là cả một nghề đấy nhé, giọng phải vang mà mắt phải thật tinh!',
          'Thấy chưa, người kia liếc sang sạp tôi tận ba lần rồi, thế nào cũng ghé mua cho mà xem!',
          'Đứng không cũng rảnh, bạn phụ tôi rao một tiếng đi? Chốt đơn tôi chia một phần mười, haha!',
          'Hàng mới vừa dỡ xuống đây! Cất công mang tận từ phương bắc về, chỉ còn vài món này thôi!',
          'Vẫy mỏi nhừ cả tay vẫn phải vẫy tiếp thôi, trước sạp có rộn ràng thì khách mới thích ghé!',
          'Đi ngang qua nhớ đừng bỏ lỡ nhé, mua hay không mua cũng cứ ghé xem qua một lượt nào!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mình nói thẳng một câu cho gọn nhé: hôm nay tôi chỉ muốn {item} thôi!',
        'Tôi chạy khắp ba thị trấn chẳng săn nổi {item}, chỗ bạn chắc có chứ?',
        'Món hàng tốt như {item}, tôi mới nhìn thoáng qua đã chấm ngay rồi!',
        'Đừng vòng vo với tôi nữa nhé, có {item} không? Tôi đang thích lắm đấy!',
        'Trước lúc rời khỏi đây, tôi thật sự muốn mang theo {item} lên đường lắm!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ cho bạn tôi cân sẵn cả rồi, đủ lạng lắm đấy, mau qua lấy nhé.',
        'Có phần quà đáp lễ để dành cho bạn này, vừa khỏi trả tiền vừa chẳng cần mặc cả.',
        'Quà để trong thùng hàng đấy, tôi lấy cây cân nhỏ này giữ chỗ giùm bạn rồi.',
        'Mau qua nhận quà đáp lễ đi nhé, để thêm hai hôm nữa tôi lại thấy tiếc mất đấy.',
        'Quà đáp lễ chuẩn bị sẵn cả rồi, hôm nào tiện đường đi ngang nhớ ghé lấy nhé.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Cây cân đồng này tôi mới lau xong, nhìn xem có sáng bóng không?',
        'Hôm nay thời tiết dễ chịu thật đấy, còn chuyện buôn bán thì… haha, cũng tạm ổn.',
        'Nhắc mới nhớ, bạn đã tự cân thử xem mình nặng bao nhiêu chưa? …Đùa bạn thôi nhé.',
        'Hôm nọ giữa đường gặp mưa rào, tôi ôm khư khư cây cân này trú chung dưới gốc cây.',
        'Ưng ý món này rồi à? Đừng vội nhé, cứ cầm lên tay ngắm thật kỹ rồi hẵng quyết.',
        'Mau ngồi xuống nghỉ chút đi nào, chỗ tôi có trà đấy, mỗi tội để hơi nguội mất rồi.',
        'Hôm qua có người đem quả cân giả định lừa tôi, tôi đã lịch sự mời họ đi ngay rồi.',
        'Cây cân nhỏ này theo tôi trọn mười năm rồi đấy, nói thật lòng, nó còn chuẩn hơn tôi.',
        'Bạn muốn hỏi thăm chuyện gì cứ hỏi thoải mái nhé, biết gì tôi đều nói thật cả.',
        'Ồ, lại gặp nhau rồi! Nói thật xem, nay bạn nhớ tôi hay là nhớ mấy món hàng của tôi?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Thế phải bỏ lên cân đo thử đã… đùa thôi, cảm ơn bạn nhiều nhé!',
        'Ừm, đúng là món đồ tốt hiếm có thật đấy, cảm ơn bạn nhiều nhé!',
        'Ồ, hiếm khi có ai tặng không tôi đồ thế này, đến cây cân bên hông cũng ngẩn ra kìa!',
        'Cảm ơn bạn nhé, tôi cất ngay xuống đáy thùng làm của quý, tuyệt đối chẳng đem bán.',
        'Chọn có mắt nhìn thật đấy, bản lĩnh này của bạn đúng là sinh ra để làm dân buôn rồi!',
        'Thế tôi xin nhận nhé, lần sau bạn ghé chơi tôi nhất định hâm sẵn ấm trà nóng mời!',
        'Cảm ơn bạn nhé… nói câu thật lòng đấy, lần này tôi tuyệt không đùa bạn đâu.',
        'Bạn cố tình bắt tôi nợ một món ân tình à? Thôi được, món nợ này tôi vui lòng giữ!',
        'Ừm, cầm trên tay thấy đầm chắc lắm, trọng lượng vừa vặn ghê, cảm ơn bạn nhiều!',
        'Cảm ơn bạn nhé, tôi sẽ giữ thật kỹ, sau này đi buôn đường xa cũng mang theo làm bạn.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ối chà… báu vật này hiếm có quá đi, rốt cuộc bạn kiếm đâu ra được hay thế nhỉ?',
        'Tôi xuôi nam ngược bắc tìm mấy năm chẳng thấy bóng, bạn lại tìm ra ngay giùm tôi!',
        'Mọi khi miệng tôi cũng khéo ăn nói lắm mà hôm nay thật sự bị bạn làm bất ngờ rồi!',
        'Vốn định đặt lên cân đo xem nặng bao nhiêu… thôi bỏ đi, chẳng nỡ đặt lên đĩa cân đâu!',
        'Thật sự cảm ơn bạn nhiều… để tôi hít sâu một hơi, thong thả dịu lại cơn mừng này đã.',
        'Tôi còn tính đợi chuyến sau xuống phương nam thử vận may xem sao, thật không ngờ tới!',
        'Tôi chỉ tiện miệng nói một câu chuyện phiếm, thế mà bạn vẫn luôn ghi nhớ trong lòng à?',
        'Tốt, quá tuyệt luôn! Hôm nay đừng khách sáo nhé, dọn sạp xong tôi nhất định mời một ly!',
        'Tôi sẽ treo nó ngay cạnh cây cân đồng, từ nay đi đâu ngày nào cũng được ngắm nhìn nó!',
        'Thôi được rồi, lần này coi như bạn thắng trọn nhé, tôi hoàn toàn tâm phục khẩu phục!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ cho bạn tôi để sẵn trong thùng hàng đấy, rảnh thì ghé lấy nhé.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm cho chắc tay nhé, đảm bảo đủ cân đủ lạng luôn đấy!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Sạp hàng tôi tạm nhờ cây cân nhỏ trông giúp rồi, ra đi dạo vài bước cho giãn gân cốt.',
        'Bạn nhìn chú cừu đằng kia kìa, béo khỏe quá nhỉ… yên tâm, tôi không thu mua đồ sống đâu.',
        'Một chuyến xe goòng chở được bao nhiêu cân nhỉ? Tôi nheo mắt nhắm chừng là chuẩn tám chín phần.',
        'Gió biển thổi qua mang nhiều hơi muối quá, lát về lại phải lau kỹ cây cân nhỏ một lượt rồi.',
        'Thong thả dạo một vòng sân nhà bạn còn khoan khoái hơn tôi đi đường núi cả ngày trời đấy!',
        'Ồ, hóa ra bạn ở đây à! Vừa hay có chuyện vui định kể bạn nghe… ấy, vừa định nói lại quên mất!',
        'Cây trồng ngoài ruộng nhà bạn quả nào cũng đều tăm tắp, đem ra ngoài bán khách khỏi cần lựa.',
        'Bên nhà kho lại vừa dỡ hàng mới về phải không? Chẳng cần tới gần, nghe tiếng bước chân là biết.',
        'Ra phơi nắng ấm chút là cả người lẫn cây cân đều ấm lên, ăn nói tự nhiên cũng nhẹ nhàng hơn hẳn.',
        'Bạn đi chậm lại chút nào, thân già này của tôi… haha đùa bạn đấy, tôi còn chưa già đâu nhé!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa rồi kìa, tôi bọc kín cây cân nhỏ tận ba lớp vải dày, còn dày hơn cả áo tôi mặc đấy!',
        'Chiếc áo mưa này tuy mặc cũ vá hai miếng rồi, nhưng che mưa chắn gió vẫn còn bền bỉ lắm nhé.',
        'Trời mưa ngoài đường vắng bóng người qua lại, chuyện buôn bán cũng tiện đà nghỉ một hôm cho nhàn.',
        'Bạn nhìn hạt mưa rơi đều tăm tắp kìa, y hệt lúc tôi cân hàng vậy, chẳng dư chẳng thiếu tẹo nào.',
        'Trời mưa đường trơn lắm, mình cứ bước thong thả nhé, người ngã còn dậy chứ hỏng cân tôi xót lắm!',
        'Nhắc mới nhớ, trời mưa hợp nhất là uống trà tán gẫu đấy, khách chẳng vội mà tôi cũng chẳng gấp.',
        'Vũng nước soi bóng bầu trời xám nhạt trông cũng thi vị phết… tiếc là chẳng đóng thùng đem bán được.',
        'Hễ trời đổ mưa là giá cả ngoài chợ hay nhúc nhích lắm, để tôi âm thầm tính toán cân nhắc trước đã.',
        'Ôi bị ướt mưa rồi à? Mau qua sạp tôi trú đi nhé, dưới đó tôi căng sẵn tấm mái bạt rộng rãi lắm!',
        'Đợi tạnh mưa hẳn, đường bùn ngoài kia cũng phải hong khô hai hôm rồi tôi mới thu xếp lên đường.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Nào nào, ghé qua xem hàng đi nhé, đừng vội vàng, cứ ngắm thật kỹ rồi hẵng quyết định.',
          'Quý khách cứ yên tâm nhé, cây cân của tôi chuẩn lắm, không tin cứ tự tay cân thử xem nào!',
          'Khách đi ngang đừng ngại ngùng nhé, ghé sát xem qua vài lượt có mất đồng nào đâu mà!',
          'Đi thong thả nhé… ấy, thật sự không quay lại ngó thêm một chút nữa à?',
          'Mời chào khách thật ra cũng giống như lau cây cân đồng vậy, chẳng vội được, cốt ở sự kiên nhẫn.',
          'Hàng mới vừa mở thùng đây, chỉ có vài món hiếm thế này thôi, bán hết là chẳng còn nữa đâu!',
          'Vị đằng kia trông quen mặt lắm nhé… haha đùa bạn đấy, mau lại đây ngồi chơi tán gẫu đi nào!',
          'Đứng trước sạp vẫy tay cả buổi, toàn người quen cũ ghé lại chơi, thế này cũng vui vẻ rôm rả.',
          'Giá cả thật thà, cân đo đủ lạng, câu thật lòng này tôi đã đường hoàng nói suốt mười năm nay rồi!',
          'Hôm nay nắng đẹp lại đông người qua lại, bàn tay vẫy khách của tôi chẳng thể ngơi nghỉ phút nào!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói câu chuyện phiếm mà thật ra là việc chính nhé: tôi muốn có {item} đấy.',
        'Cạnh cây cân đồng vừa khéo trống một góc nhỏ, đặt một phần {item} vào thì đẹp.',
        'Nhắc mới nhớ, tôi tìm {item} suốt mấy năm nay rồi, hôm nay lại chợt mong nó.',
        'Lần này tôi chẳng mặc cả với bạn nữa đâu, tôi chỉ muốn một phần {item} thôi!',
        'Đoán xem chuyến này tôi muốn mang gì về nhất? Là {item} đấy, thật chẳng đùa đâu!',
      ],
    },
  },
};

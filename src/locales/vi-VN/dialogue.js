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
        'Khoan đi. Tôi xếp quà đáp lễ đầu ngày.',
        'Quà đáp lễ dưới xấp phiếu kìa, đến lấy nhé.',
        'Hôm nay đến lượt bạn nhận quà. Lại đây.',
        'Xong việc trên tay thì ghé chỗ tôi nhé.',
        'Tôi gói quà đáp lễ rồi, chỉ chờ bạn ký nhận.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi à. Tôi vừa xếp việc, vẫn chen thêm được.',
        'Từ từ. Trông bạn có ba chuyện muốn kể ngay ấy.',
        'Uống ngụm nước đã. Việc nào gấp nhất?',
        'Sáng hai việc trùng lịch. Bàn mãi mới dời được.',
        'Đoán nhé, hôm qua bạn lại làm việc sau trước?',
        'Đừng đụng xấp phiếu, xáo lên tôi xếp cả buổi.',
        'Gió cuốn hai tờ giấy. Tôi đuổi hết nửa sân.',
        'Muốn đổi ý à? Cứ nói, tôi xếp lại.',
        'Nhìn chữ tôi này. Viết vội, tôi còn đọc chẳng ra.',
        'Xong chưa? Chưa thì cũng ngồi nghỉ một chút.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Tưởng ai mang việc đến nhờ.',
        'Chờ tôi đặt bút xuống… Rồi, đưa tôi nhé.',
        'Việc mình chưa xếp xong mà đã nghĩ tới tôi.',
        'Tối về tôi sẽ từ từ mở. Đừng cười nhé.',
        'Cảm ơn! Tôi ghi món này đầu danh sách.',
        'Ừm… Tôi định nói gì ấy nhỉ? Cảm ơn nhé.',
        'Cuối cùng trên bàn cũng có thứ ngoài công việc.',
        'Bạn chọn à? Đẹp đấy. Để đây, đừng đè phiếu.',
        'Bạn nhanh tay quá. Tôi cũng định tặng bạn gì đó.',
        'Tôi nhận nhé. Bạn đừng đứng mãi, ngồi đi.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây là… món tôi nhắc lần trước? Bạn đi tìm thật à?',
        'Khoan, đừng nói gì. Cho tôi nhìn kỹ đã.',
        'Tôi ghi cuối danh sách, định rảnh thì mua…',
        'A, lịch hôm nay đảo hết rồi. Tại bạn cả!',
        'Sao bạn biết? Tôi chỉ buột miệng nhắc một lần!',
        'Hôm nay khỏi xếp gì nữa. Tôi ngắm nó thôi.',
        'Tay tôi run kìa… Đừng nhìn tôi.',
        'Tôi xếp mãi chưa tới việc này, bạn làm luôn rồi.',
        'Cất ở đâu nhỉ… Chỗ này? Thôi, chỗ kia.',
        'Thế này tôi phải xếp việc trả ơn bạn lên đầu.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi. Xong việc thì ghé lấy nhé.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận rồi chứ? Tôi gạch việc này nhé.',
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà ở ngăn kéo thứ ba. Đến nhận để tôi ghi sổ.',
        'Có việc riêng. Hôm nay bạn có thể nhận quà.',
        'Quà đáp lễ đây. Xác nhận tên người nhận nhé.',
        'Tôi ghi quà vào việc hôm nay rồi. Mời đến nhận.',
        'Tôi còn nợ món lần trước. Đến nhận quà đáp lễ nhé.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chào bạn. Mang việc đến nhờ hay… đi ngang?',
        'Chờ tôi viết xong dòng này… Rồi, bạn nói đi.',
        'Ngày mai là sáng mai hay cả ngày mai?',
        'Mực trang này nhòe mất. Tôi phải chép lại.',
        'So ba lần mới thấy lỗi đánh máy. Lỗi của tôi.',
        'Bạn nói cái đó thì chỉ tôi xem cái nào nhé.',
        'Ngồi đi. Lúc không ghi sổ tôi cũng thoải mái.',
        'Bút sắp hết mực. Bạn có mang bút không?',
        'Tôi đến sớm mười lăm phút mà vẫn chưa so xong sổ.',
        'Tôi sửa mục bạn đổi lần trước rồi.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Chờ tôi gấp sổ đã.',
        'Cảm ơn. Ghi ngày chứ?… À, quen tay ấy mà.',
        'Đã nhận… Ý tôi là, cảm ơn bạn.',
        'Gói gọn ghẽ nhỉ. Tôi thích đồ gói thế này.',
        'Tôi cất riêng, không ghi vào sổ chung.',
        'Tôi ít nhận quà. Cầm thế này có đúng không nhỉ?',
        'Cảm ơn. Tôi sẽ nhớ ngày ghi trang này.',
        'Cứ tưởng bạn đến sửa phiếu. May quá.',
        'Để đây cũng được… Thôi, để tôi cầm.',
        'Cảm ơn bạn đã cất công tới. Tôi nợ bạn lần này.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng loại tôi nhắc. Kiểu dáng và màu đều đúng.',
        'Bạn… nhớ cả những chi tiết tôi kể à?',
        'Chờ tôi kiểm tra… Đúng là nó rồi.',
        'Tôi từng ghi sau sổ rồi lại gạch đi.',
        'Tôi ít khi nói ngập ngừng… Cảm ơn. Cảm ơn bạn.',
        'Bạn còn nhớ rõ hơn tôi. Tôi hơi ngượng.',
        'Tôi định tháng sau mới mua. Hủy kế hoạch thôi.',
        '…Bút tôi đâu rồi? Thôi, để sau.',
        'Tôi chẳng tìm được từ nào. Cảm ơn bạn nhiều lắm.',
        'Tôi sẽ gấp góc trang này.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ đã sẵn sàng. Mời đến nhận.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đã bàn giao… Cảm ơn bạn nhận quà.',
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Xin dừng chân. Tôi muốn tự tay trao quà đáp lễ.',
        'Quà trong tủ bản đồ. Chờ tôi lấy nhé.',
        'Hôm nay đến lượt tôi đáp lễ. Mời bạn ghé.',
        'Quà trước vẫn trên bàn tôi. Lần này đến lượt tôi.',
        'Rảnh thì ghé ngồi chơi và nhận quà đáp lễ nhé.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mời vào. Ngoài nắng, vào bóng râm đã.',
        'Chìa khóa lại rối rồi… Chờ tôi gỡ nhé.',
        'Người mới nhanh nhẹn lắm, chỉ ít nói thôi.',
        'Ai mở sẵn trang này vậy? Đỡ cho tôi phải tìm.',
        'Bạn ăn chưa? Bếp còn để phần súp.',
        'Có người đau lưng, tôi cho về nghỉ trước.',
        'Mời ngồi, cứ tự nhiên. Trà mới pha.',
        'Cửa phía đông hơi kẹt. Tôi sẽ nhờ người sửa.',
        'Trông bạn tươi tỉnh nhỉ. Có chuyện vui à?',
        'Bạn thích trời nắng hay mưa? Tôi thích mưa.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi à?… Cảm ơn. Để tôi tự tay nhận.',
        'Bạn khách sáo quá. Tôi thích lắm.',
        'Tôi quen chuẩn bị đồ cho người ta, giờ nhận lại vụng.',
        'Gói tỉ mỉ thế này, tôi chẳng nỡ mở.',
        'Cảm ơn. Tôi để trên bàn cho dễ ngắm.',
        'Ôi, tôi đánh rơi cả chìa khóa này.',
        'Tôi sẽ kể cho mọi người nghe về món quà này.',
        'Đẹp thật. Bạn chọn đồ có mắt hơn tôi.',
        'Cảm ơn đã nhớ tôi. Trời nóng, uống chén trà nhé.',
        'Tôi nhận nhé. Lần sau bạn chỉ cần ghé chơi.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món tôi nhắc hôm ấy à? Tưởng chẳng ai nghe.',
        'Xin thứ lỗi, tôi chưa biết nói gì.',
        'Tôi tìm mấy tiệm không có. Bạn thấy ở đâu vậy?',
        'Chờ chút, tôi muốn ngồi xuống xem kỹ.',
        'Cảm ơn sao cho đủ đây… Đừng cười nhé.',
        'Y như tôi hình dung. Còn đẹp hơn cả thế.',
        'Tôi định khi nào rảnh mới đi tìm.',
        'Tôi sẽ cất nó vào tủ có khóa kia.',
        'Bạn nhớ cả điều tôi mong, tôi ngượng quá.',
        'Hôm nay quả là… ngày đẹp. Cảm ơn bạn.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ đã sẵn sàng. Mời bạn đến lấy.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Trao tận tay rồi. Cầm chắc trên đường nhé.',
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi mất ba ngày chọn quà. Xem kỹ rồi hẵng đi!',
        'Khoan xem bản đồ. Nhìn quà đáp lễ của bạn này.',
        'Quà đây! Đoán xem tôi chọn gì?',
        'Cứ nhận quà mãi tôi ngại. Này, quà đáp lễ.',
        'Quà xong rồi! Cho tôi xem lúc bạn mở nhé.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, đến đúng lúc! Xem giúp tôi lối này đi sao.',
        'Đoán xem sườn bắc rộng bao nhiêu. Khó lắm đấy.',
        'Định dùng mảnh đất ấy làm gì? Kể tôi góp ý.',
        'Hôm qua nói chuyện với trại bên, học được khối thứ.',
        'Gió lại cuộn bản đồ rồi, giữ giúp tôi một góc.',
        'Dạo này bận gì mà mấy hôm không ghé?',
        'Tôi có ý này. Nghe xong rồi hãy lắc đầu.',
        'Chạy mỏi chân mà đồi phía tây vẫn chưa đo xong.',
        'Đồ bạn mặc đẹp đấy. Mua ở đâu thế?',
        'Đừng chỉ gật, bạn thấy thế nào?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, của tôi à? Tôi mở trước mặt bạn luôn nhé.',
        'Bạn chẳng nói gì mà cũng để tâm tới tôi nhỉ.',
        'Cảm ơn! Hôm nay gặp ai tôi cũng khoe.',
        'Chọn khá đấy, hơn cả tiệm lần trước.',
        'Ha, định kéo bạn xem bản đồ mà bạn nhanh hơn.',
        'Có mắt đấy! Tôi bảo hai ta hợp nhau mà.',
        'Cho tôi à? Vậy tôi nhận thẳng nhé.',
        'Hay quá, tôi đang thiếu… đúng món này.',
        'Cảm ơn nhé. Lần sau tôi mời bạn một ly.',
        'Chờ tìm chỗ để. Bản đồ trải kín rồi.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi, sao bạn biết? Tôi chỉ nhắc một lần!',
        'Chính nó! Tôi mong lâu rồi. Bạn giỏi thật!',
        'Khoan khoan, xem đã… Đúng rồi, đúng rồi!',
        'Chà, bao nhiêu lời soạn sẵn giờ thừa cả!',
        'Lần này tôi nợ bạn to đấy, nhớ nhé.',
        'Tôi định tháng sau mới tìm, bạn nhanh thật.',
        'Bạn nghe à? Tưởng vào tai này ra tai kia chứ.',
        'Đứng yên, cho tôi nhớ lúc này… Rồi, cảm ơn!',
        'Hôm nay gặp ai tôi cũng khoe, đừng cản nhé.',
        'Bạn thắng. Nói xem muốn tôi xem mảnh nào?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Chọn quà xong rồi. Đến xem mắt chọn đồ của tôi!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Thế nào? Tôi chọn được đấy chứ?',
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Khoan khoan! Tôi chưa đưa quà đáp lễ mà!',
        'Nhanh nào! Quà giấu sau đống cỏ khô kìa!',
        'Cừu con trông quà hộ tôi đấy. Mau đến lấy!',
        'Đến lượt tôi tặng! Cứ nhận đi, khỏi nói gì!',
        'Quà đây! Tôi cầm một tay không nổi, đỡ nhé!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi! Cừu con tự đứng được rồi này!',
        'Suỵt… Bé này vừa ngủ. Nói khẽ thôi nhé.',
        'Tôi dậy từ bốn giờ. Mấy bé đói réo cả lên!',
        'Dính cỏ kìa! Bạn mới từ ruộng về chứ gì?',
        'Vuốt nó đi! Nhẹ tay, từ lưng xuống, đúng rồi.',
        'Thêm hai bé nữa! Bạn giúp đặt tên nhé?',
        'Ôi tạp dề mới thay! Lại bị gặm mất một góc.',
        'Thích cừu hay bê con? Chỉ được chọn một thôi!',
        'Nó vừa kêu với bạn kìa, chào đấy!',
        'Hôm qua gà con sổng chuồng. Tôi đuổi mệt bở hơi!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi á?! Mở ngay được không? Ngay nhé?',
        'Cảm ơn! Cừu ơi, nhìn này, tôi được tặng quà!',
        'Hì hì, tôi vui quá! Nhìn là biết nhỉ?',
        'Chờ đặt cừu xuống… Nó không chịu! Bỏ vào lòng tôi nhé!',
        'Ôi, đẹp quá! Bạn mua ở đâu thế?',
        'Hôm nay tôi hơi xìu, giờ tỉnh hẳn rồi!',
        'Cảm ơn! Cừu lớn, tôi cho bạn xem đầu tiên!',
        'Ôi, tôi chưa chuẩn bị gì cho bạn cả…',
        'Để đầu giường nhé! À, cạnh chuồng cừu!',
        'Nhận rồi! Hôm nay vui quá!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'A a a! Chính nó! Đúng không?!',
        'Sao… sao bạn tìm ra được! Tôi tìm lâu lắm rồi!',
        'Tôi sắp khóc… Khoan, cừu con đang nhìn.',
        'Tôi nhắc có một lần mà bạn nhớ luôn! Tốt quá!',
        'Khoan, cho tôi nhảy cái đã… Rồi, cảm ơn!',
        'Cừu ơi, xem này! Điều tôi mong thành thật rồi!',
        'Ôm bạn được không? Thôi, tôi ôm cừu con nhé!',
        'Trời ơi! Đêm nay chắc tôi chẳng ngủ nổi!',
        'Tưởng phải để dành lâu lắm mới mua được…',
        'Đây là món quà tuyệt nhất năm nay!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi! Mau lại lấy!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận rồi à? Thích không? Thích không?',
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà treo trong lán. Hôm nào tiện ghé lấy nhé.',
        'Tôi để phần quà đáp lễ. Ngày nào ghé cũng được.',
        'Chưa lấy quà nhỉ? Ở chỗ tôi đây.',
        'Tôi còn dùng món trước. Giờ tới lượt tôi. Lại lấy nhé.',
        'Quà có rồi. Lúc tới cứ gọi to một tiếng.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi. Ngồi đi, đống cỏ mềm lắm.',
        'Vàng Già ăn hai máng. Ha, khỏe ăn thật.',
        'Giữ giúp cánh cửa nhé? Bản lề lại lỏng.',
        'Nóng thế, con nào cũng nằm. Tôi cũng muốn nằm.',
        'Ăn chưa? Tôi có khoai nướng, chia bạn một củ.',
        'Tôi tự bện dây cương đấy. Sờ thử, mềm nhỉ?',
        'Vừa chải lông xong, nó sướng kêu ư ử.',
        'Từ từ kể cũng được, tôi đang nghe.',
        'Đêm mưa tôi dậy xem lán ba lần. Chẳng dột.',
        'Nhìn con kia, cứ chen sát mép. Bướng lắm.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha ha, còn mang quà cho tôi à? Khách sáo quá.',
        'Chờ lau tay đã, toàn mùi cỏ khô.',
        'Món hay đấy. Cảm ơn nhé.',
        'Tôi chẳng biết nói gì khi nhận quà, chỉ thấy vui.',
        'Nhìn kìa, bò cũng ghé lại hóng, ha ha.',
        'Treo trong lán nhé. Ngày nào cũng thấy.',
        'Ôi, tôi chỉ chăm vật nuôi, ngại quá.',
        'Tôi nhận nhé. Lần sau khoai nướng ăn thỏa thích.',
        'Món này thiết thực, tôi thích.',
        'Cảm ơn. Đừng đứng mãi, ngồi chơi đã.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha ha! Món này hay quá!',
        'Ối, sao bạn biết tôi muốn món này?',
        'Tôi nói vu vơ mà bạn để tâm thật à.',
        'Nhìn kìa, tôi cười không khép miệng nổi.',
        'Chà, tôi tính gặt xong mới ra chợ tìm.',
        'Tối cho mấy con thêm cỏ, vui chung nào.',
        'May mà tôi kết bạn với bạn.',
        'Phải cho Vàng Già xem. Nó hẳn cũng vui.',
        'Tôi vụng ăn nói… Tóm lại là tuyệt lắm!',
        'Điều tôi mong, bạn làm được rồi. Cảm ơn nhé.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi, tiện đường ghé lấy.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Giữ chắc nhé, đi thong thả.',
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ ở lán cạnh ruộng. Tôi để sẵn rồi.',
        'Quà sẵn rồi. Đến lấy, ghé xem mầm mới nhé.',
        'Đến lượt tôi tặng. Đợi bạn tới rồi mở nhé?',
        'Quà vẫn ở chỗ tôi. Khi nào ghé cũng được.',
        'Tôi chọn lâu lắm mới ưng. Đến xem nhé.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi. Coi chừng luống này vừa nảy mầm.',
        'Lá này hôm qua còn cuộn, nay mở ra rồi.',
        'Sương chưa khô, ướt giày đấy.',
        'Luống ba thấp hơn. Tôi đang xem có do đất không.',
        'Mấy cây hơi vàng… Bạn nói đi, tôi xem sau.',
        'Nắng đẹp, mấy cây con vươn thẳng cả rồi.',
        'Ngồi xuống xem, từ đây thấy rễ mới.',
        'Đêm chắc có sâu. Mép lá khuyết mấy chỗ.',
        'Đã mọc bốn mươi hai cây. Còn ba cây chưa lên.',
        'Gió đẩy sóng lúa từng lớp. Bạn nghe thấy không?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Chờ chút, tay tôi dính bùn.',
        'Cảm ơn. Tôi… lâu rồi chưa nhận quà.',
        'Về tôi xem kỹ. Giờ sợ làm bẩn.',
        'Đẹp lắm. Cùng màu với hoa vừa nở.',
        'Cảm ơn. Cây cũng lớn tốt. Hai chuyện vui rồi.',
        'Lúc chọn, bạn cũng ngắm lâu lắm phải không?',
        'Tôi để trên bậu cửa, ngày nào cũng thấy.',
        'À… Tôi nói gì đây. Cảm ơn bạn.',
        'Tưởng hôm nay tôi chỉ có ngắm cây.',
        'Bạn còn nhớ ghé thăm tôi. Tôi vui lắm.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Đúng nó rồi. Tôi nhìn là nhận ra ngay.',
        'Tôi chỉ nhắc một lần trên bờ ruộng.',
        'Chờ chút, cho tôi xem kỹ… Đúng là nó.',
        'Tôi mong lâu đến mức chẳng dám nghĩ nữa.',
        'Tôi… chẳng biết nói gì. Mắt hơi cay.',
        'Bạn nhớ. Bạn nhớ thật.',
        'Tôi sẽ ngắm hằng ngày, như ngắm cây con.',
        'Cảm ơn. Đây là ngày đẹp nhất vụ này.',
        'Tôi định thu hoạch xong mới đi tìm.',
        'Cầm nó mà tim tôi đập hơi nhanh.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà ở trong lán rồi. Nhớ ghé lấy nhé.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc nhé. Về ngắm kỹ nữa nhé.',
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Có quà đáp lễ. Rẻ mà hữu dụng.',
        'Có quà, đến lấy đi. Để lâu lại hỏng.',
        'Quà cạnh giỏ giống. Tiện đường thì lấy.',
        'Tôi cũng đáp lễ một món. Cầm lấy.',
        'Đồ sẵn rồi. Đến lấy đi.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi à. Coi chừng giẫm lên hạt.',
        'Cán cuốc lại lỏng. Quấn dây là dùng được.',
        'Sáng rơi nắm hạt xuống rãnh. Nhặt mãi mới xong.',
        'Giỏ mới à? Giỏ cũ vá lại dùng ba năm nữa.',
        'Cổ tay áo bạn cần khâu lại.',
        'Hạt năm ngoái tôi giữ, tốt hơn hạt mua.',
        'Ừ. Có việc thì nói, rảnh thì ngồi.',
        'Giữ miếng vải đó, còn lau cuốc được.',
        'Sắp mưa. Tôi phải dời bao giống vào trong.',
        'Bánh bao thừa đưa tôi cho gà ăn.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Tốn tiền làm gì… Thôi, tôi nhận.',
        'Ừ, cảm ơn.',
        'Chắc chắn đấy. Dùng được nhiều năm.',
        'Tôi sẽ dùng, chẳng để bám bụi đâu.',
        'Giữ giấy gói cho tôi bọc hạt giống.',
        'Lại tiêu hoang à?… Lần sau thôi nhé.',
        'Tốt đấy. Tôi giữ.',
        'Cảm ơn. Tôi vụng nói lời hay.',
        'Ừ. Hay hơn món tôi tự mua.',
        'Để trong giỏ giống, chỗ đó khô.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món này… Tôi xem mấy lần vẫn tiếc tiền.',
        'Sao biết? Tôi lẩm bẩm có một câu.',
        'Ừ… Ừ. Được. Cảm ơn.',
        'Tôi tính để dành đến năm sau.',
        'Tốn bao nhiêu vậy?… Thôi, khỏi hỏi.',
        'Bạn nhớ giỏi hơn tôi.',
        'Tôi tìm vải bọc, kẻo va đập.',
        'Hì… Lần này vui thật.',
        'Khỏi nghĩ mãi nữa. Cảm ơn bạn.',
        'Tôi sẽ dùng cả đời.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi. Đến lấy.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc. Đừng làm mất.',
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Quà đáp lễ. Cho bạn.',
        'Lại đây. Có đồ.',
        'Quà, dưới đèn.',
        '…Cầm đi.',
        'Đợi bạn. Quà đáp lễ.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Ừm.',
        'Đèn, còn sáng.',
        'Bên trong, vừa xem rồi.',
        '…Bạn tới rồi.',
        'Hôm nay có tiếng nước.',
        'Quai mũ. Cài chặt.',
        '…Đá đang kêu.',
        'Ngồi đi.',
        '…Bấc đèn, đã thay.',
        'Bạn. Mặt dính bụi.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…Cho tôi?',
        '…Ừ. Cảm ơn.',
        'Tôi nhận rồi.',
        '…Tốt.',
        'Để cạnh đèn.',
        '…Đẹp lắm.',
        'Cảm ơn. …Thật đấy.',
        '…Tôi giữ nhé.',
        'Ừ. Tôi thích.',
        '…Lần sau, dẫn bạn xem tinh thể.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…!',
        'Cái này… Chính nó.',
        '…Bạn nhớ.',
        'Tôi muốn, từ lâu rồi.',
        '…Cho tôi ngắm một lúc.',
        '…Cảm ơn. Cảm ơn.',
        'Đưa ra đèn, ngắm lại.',
        '…Thích. Thích lắm.',
        'Tôi… chẳng nói được.',
        '…Hôm nay, tôi sẽ nhớ.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Quà đáp lễ. Đến lấy.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Ừ. Cầm chắc.',
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà ở tầng hai giá dụng cụ. Xuống thì lấy nhé.',
        'Tôi có quà đáp lễ. Ra khỏi mỏ thì tìm tôi.',
        'Quà sẵn rồi. Lấy trước khi hết ca nhé.',
        'Tôi cũng có quà. Đến để tôi trao tận tay.',
        'Quà ở phòng đèn. Cửa không khóa.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Xuống rồi à? Đội mũ cho chắc đã.',
        'Đường số ba thấm nước. Tôi chặn rồi, đừng vào.',
        'Dầu đèn vừa châm đầy. Đủ dùng cả ngày.',
        'Lần trước bạn cất dụng cụ đúng chỗ. Tốt lắm.',
        'Ray đoạn bảy lỏng. Tôi vừa siết lại.',
        'Cửa hầm gió lắm. Vào đây nói chuyện.',
        'Hôm nay hơn hôm qua hai xe quặng. Khá lắm.',
        'Tôi kiểm tra xong, nghỉ chút. Ngồi đi.',
        'Dạo này ngủ được không? Mắt thâm rồi kìa.',
        'Kính đèn nứt rồi. Chiều phải thay.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Cảm ơn. Để tôi treo đèn đã.',
        'Tôi nhận rồi. Món này làm kỹ thật.',
        'Cảm ơn. Tôi để phòng đèn, xuống mỏ sợ va.',
        'Bất ngờ quá… Cảm ơn bạn.',
        'Món này tôi dùng được. Cảm ơn nhiều.',
        'Bạn tốn công quá. Tôi thích lắm.',
        'Cảm ơn. Hết ca tôi xem kỹ hơn.',
        'Ừ, chọn hay đấy. Bạn có mắt.',
        'Tôi nhận nhé. Lần sau xuống mỏ, tôi dẫn một đoạn.',
        'Cảm ơn. Hiếm ai nhớ đến tôi vậy.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây là… món tôi nhắc. Bạn nhớ thật.',
        'Tôi tìm hai tháng chẳng thấy. Cảm ơn bạn.',
        'Chờ tôi một chút. Tôi cần trấn tĩnh… Xong rồi.',
        'Hiếm khi tôi vui thế này. Hôm nay khác thật.',
        'Y như tôi nghĩ. Tay nghề cũng tốt.',
        'Bạn cất công tìm à? Tôi phải cảm ơn cho đàng hoàng.',
        '…Tưởng chẳng ai nhớ.',
        'Hết ca tối nay, tôi sẽ lấy ra ngắm trước tiên.',
        'Để dưới đèn xem lại… Đúng rồi.',
        'Thật lòng, giờ tôi hơi muốn cười.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà ở phòng đèn. Ghé lấy trước khi hết ca.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đã trao tận tay. Cầm chắc nhé.',
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, quà đáp lễ đây! Còn xịn hơn món lần trước!',
        'Tôi chọn xong quà rồi. Lấy đi, phải thích đấy!',
        'Lần này tôi tặng trước. Lần sau thử thắng tôi xem!',
        'Đứng lại! Bạn chưa nhận quà đáp lễ!',
        'Quà cạnh lồng cá. Mau lên, kẻo mòng biển tha!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi à? Tôi kéo sáu mẻ lưới. Hơn hôm qua mấy?',
        'Này, thi xem ai nhận ra con cá trước!',
        'Để tôi! Lưới ấy bạn nhấc không nổi.',
        'Hôm qua thua ông già bên đông. Nay thắng lại rồi!',
        'Sóng to, đứng chắc nhé. Rơi là tôi cười đấy.',
        'Tay tôi đầy vết dây siết. Ha, chiến tích đấy!',
        'Tới đúng lúc, kéo giúp sợi dây này!',
        'Hôm nay cá béo lắm. Chờ mà xem.',
        'Sáng tôi bơi hai vòng. Bạn làm được không?',
        'Ai buộc thuyền lệch thế?… À, tôi. Ha ha.',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Sảng khoái! Tôi nhận!',
        'Ha ha, bạn biết chọn đấy!',
        'Cảm ơn! Ván này tính bạn thắng.',
        'Món hay! Tôi phải đem khoe với mấy cô ấy.',
        'Tặng bất ngờ quá, tôi chẳng biết nói gì.',
        'Nhận rồi! Lần sau tôi tặng món hay hơn.',
        'Được, tôi công nhận bạn có mắt.',
        'Cảm ơn! Tay ướt, nhét vào túi hộ tôi.',
        'Bạn làm tôi ngại đấy… Lừa thôi, ha ha!',
        'Được đấy, được đấy! Tôi thích lắm!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chính nó! Sao bạn tìm được?!',
        'Ha ha! Tôi thua rồi, bạn tìm thấy trước!',
        'Chờ tôi hét một tiếng… Tuyệt quá!',
        'Tìm cả mùa không thấy. Bạn giỏi thật!',
        'Tôi chịu thua. Tặng quà thì bạn hơn tôi!',
        'Tôi… tôi có khóc đâu, tại gió biển!',
        'Bạn nhớ à? Món tôi la lên đòi lần đó ấy?',
        'Được! Hôm nay tôi khao, khỏi tranh!',
        'Tôi treo ở mũi thuyền cho cả bến thấy!',
        'Cảm ơn!… Lần này tôi thật sự cạn lời.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi, mau đến lấy!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc! Thích thì nói to lên!',
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà chờ bạn kìa. Không đến tôi tặng cá đấy.',
        'Mau lấy quà, mái chèo tôi sắp đỡ không nổi.',
        'Quà trong khoang thuyền, vẫn khô. Yên tâm.',
        'Đừng trốn nữa. Quà cho bạn, có cắn đâu.',
        'Này, quà của bạn đang phơi nắng chỗ tôi.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi. Cá hôm nay còn lười hơn tôi.',
        'Tôi cược với bạn thuyền là bạn sẽ tới. Thắng rồi.',
        'Coi chừng chèo!… Không trúng chứ? Tốt rồi.',
        'Gió to, suýt thổi tôi ngược về bờ, ha ha.',
        'Cánh buồm kia vá ba ngày đấy. Đẹp nhỉ?',
        'Kể bạn nghe chuyện cười… Thôi, hôm qua kể rồi.',
        'Cá cắn câu!… À, rong thôi.',
        'Biết thắt nút chưa? Đưa tay, làm lại nào.',
        'Bạn thuyền để phần tôi nửa cái bánh. Tốt bụng.',
        'Rám nắng rồi nhỉ? Hai đứa cùng màu rồi.',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, cho tôi à? Hôm nay ra cửa đúng chân rồi.',
        'Cảm ơn nhé. Ai tốt với tôi là tôi chịu thua.',
        'Để chèo xuống, nhận hai tay mới thành tâm.',
        'Được đấy, hơn chiếc ủng rách tôi câu lần trước.',
        'Cảm ơn. Lần này tôi nói thật… Thật đấy.',
        'Quà bạn tặng, tôi để trong khoang ngắm mỗi ngày.',
        'Này, anh em xem tôi được tặng gì này!',
        'Ha ha, cứ tưởng bạn đến vay tiền.',
        'Được rồi, tôi nhận. Cảm ơn nhé.',
        'Tôi nợ bạn một bữa súp cá. Ghi sổ nhé.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đùa à? Chính nó? Bạn kiếm ở đâu thế?',
        'Ôi, giờ tôi thật chẳng biết nói gì.',
        'Tôi… bình thường dẻo miệng lắm mà…',
        'Tôi nhắc món này tới mức cả thuyền phát chán.',
        'Mau mau, cho tôi xem… Đồ thật rồi!',
        'Tối tôi khao súp cá! Cả bến đều có phần!',
        'Bạn tính làm tôi khóc à? Ngoài biển gió to lắm.',
        'Tôi treo ở mũi thuyền làm bùa hộ mệnh.',
        'Được, lần này nói nghiêm túc. Cảm ơn bạn.',
        'Nhìn này, tôi cười muốn rơi cả chèo.',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà trong khoang. Nhớ đến lấy.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc, đừng để rơi xuống nước.',
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ! Trên bàn thợ, cầm đi!',
        'Lấy quà mau, tôi còn một mẻ phải trông.',
        'Quà xong rồi, hai bước chân thôi, lại lấy.',
        'Quà của bạn, tôi đo rồi. Vừa khít.',
        'Này, quà đáp lễ! Đừng bắt tôi đuổi theo.',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Chờ tôi đo xong… Rồi, nói đi.',
        'Máy số hai lại kẹt. Tôi tháo rồi lắp mãi.',
        'Khoan, kích thước sai, lệch hai vạch.',
        'Ừ, nói nhanh, tôi còn ba việc trên tay.',
        'Ai dùng thước cặp mà không cất lại thế?',
        'Nhìn răng này, mòn phẳng rồi. Phải thay.',
        'Ha, suýt kẹp tay. Hú vía.',
        'Ăn trưa à? Chưa. Xong việc rồi tính.',
        'Đai ốc này chưa siết chặt. Nhìn này.',
        'Đúng lúc đấy, giữ hộ tấm ván.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Được, cảm ơn!',
        'Tay dính dầu. Để đó, lát tôi lấy.',
        'Hay đấy. Dùng được việc.',
        'Cảm ơn! Tôi mở ngay nhé.',
        'Ừ, đẹp. Hay lắm. Cảm ơn.',
        'Sao bạn biết tôi thiếu món này?',
        'Cảm ơn. Lần sau tôi chỉ cách chỉnh bánh răng.',
        'Nhận rồi. Đừng đứng đó, phụ một tay.',
        'Ha, còn mang quà. Khách sáo thế.',
        'Tôi cất trong hộp đồ nghề. Chỗ đó an toàn nhất.',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chính cái này! Tôi đo rồi, đúng cỡ này!',
        'Sao biết được? Tôi chỉ nhắc một lần!',
        'Chờ lau tay… Rồi, đưa tôi!',
        'Ôi tuyệt quá, tôi muốn món này lâu rồi!',
        'Tôi nhầm, cứ tưởng bạn chẳng nghe.',
        'Được, nghỉ tay năm phút nào!',
        'Cảm ơn! Thế là đỡ phải chạy một chuyến!',
        'Tay tôi chẳng biết để đâu nữa, ha ha!',
        'Được, bạn giỏi. Tôi phục.',
        'Tối nay tôi dùng luôn!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ xong rồi, đến lấy!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận rồi à? Tốt, việc tiếp!',
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Làm xong quà rồi. Rảnh thì đến nhận nhé.',
        'Tôi để quà đáp lễ trên bàn thợ.',
        'Quà sẵn rồi. Cứ thong thả ghé.',
        'Khi nào đến thì tiện tay mang quà về nhé.',
        'Có quà muốn gửi bạn. Tôi đợi.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Ngồi đi, tôi gõ nốt cái này.',
        'Xem khe này. Gõ thêm hai cái là khít.',
        'Bước này phải từ từ. Cứ xem kỹ nhé.',
        'Gỗ hôm nay hơi ẩm, phải hong rồi mới dùng.',
        'Muốn học thì tập cầm vồ trước. Thả lỏng tay.',
        'Ừ, miếng này hỏng rồi. Làm lại thôi.',
        'Sáng mài dao, giờ dùng thuận tay hơn.',
        'Nghe tiếng đục này. Vẫn chưa khít.',
        'Mộng này làm tới lần ba tôi mới ưng.',
        'Mệt thì nghỉ một chút. Tôi có trà đây.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Cảm ơn. Để tôi đặt vồ xuống.',
        'Làm kỹ thật. Đồ thủ công phải không?',
        'Cảm ơn bạn. Tôi sẽ lấy ra dùng thường xuyên.',
        'Bạn khéo chọn thật. Tôi thích.',
        'Chờ phủi mùn cưa trên tay đã.',
        'Cảm ơn… Tôi ít nhận quà, chẳng khéo nói.',
        'Tôi để cạnh bàn thợ, ngẩng lên là thấy.',
        'Ừ. Món hay đấy. Cảm ơn.',
        'Bạn cất công tới à? Vất vả rồi, ngồi chút nhé.',
        'Tôi nhận nhé. Lần sau tôi làm gì đó cho bạn.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây là… món tôi nhắc. Bạn nhớ thật.',
        'Tôi muốn món này lâu rồi… Cảm ơn.',
        'Chờ chút, cho tôi ngắm kỹ.',
        'Tay nghề tốt thật. Nhìn là biết ngay.',
        'Tưởng phải tự để dành dần mới mua được.',
        '…Tôi hơi cạn lời.',
        'Việc hôm nay cứ để đó đã.',
        'Bạn tìm ra thế nào? Hẳn phải cất công lắm.',
        'Tôi sẽ giữ nó mãi.',
        'Vui hơn cả làm xong một món đồ ưng ý.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà ở bàn thợ, đến lấy nhé.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc. Coi chừng va đập.',
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đã gói. Sạch sẽ, cứ yên tâm cầm.',
        'Có quà cho bạn. Đến thì lau tay trước nhé.',
        'Quà ở kệ trên, chưa bám bụi.',
        'Tôi có quà đáp lễ cho bạn. Đến lấy nhé.',
        'Quà nằm dưới chụp. Đến thì tự mở nhé.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đứng đó được rồi, đừng sát bếp quá.',
        'Tôi vừa lau. Xem, sáng bóng.',
        'Nguyên liệu mẻ này sạch. Hiếm đấy.',
        'Tay áo bạn có bụi… Đừng phủi ở đây.',
        'Kính lại mờ hơi rồi. Chờ chút.',
        'Nồi sáng nay hơi đục. Tôi đổ đi rồi.',
        'Ừ. Có việc gì?',
        'Rửa tay chưa? Rồi thì qua xem.',
        'Màu trong nhỉ. Tôi rất hài lòng.',
        'Khăn phải thay rồi. Giặt mãi không trắng.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à?… Gói sạch đấy. Cảm ơn.',
        'Ừ. Tôi thích món này.',
        'Cảm ơn. Tôi cất vào tủ, chỗ đó không bụi.',
        'Chờ tôi tháo găng.',
        'Bạn chọn à? Được đấy.',
        'Cảm ơn bạn. Tôi chẳng biết nói gì thêm.',
        'Màu đẹp. Rất thuần.',
        'Đưa gần cho tôi xem… Ừ, không tì vết.',
        '…Ừ, tôi thích lắm.',
        'Cảm ơn. Lần sau tôi cho bạn xem lúc ra lò.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây là… món tôi vẫn muốn.',
        'Không tì vết. Sao bạn tìm được?',
        'Tôi… phải lau tay cho sạch đã.',
        'Tôi để vào ngăn sạch nhất.',
        'Bạn nhớ tôi từng nhắc à?',
        'Soi lên đèn, trong suốt. Đúng như tôi nghĩ.',
        'Kính bảo hộ… Thôi, nhìn luôn.',
        'Tôi cười à?… Chắc có.',
        'Món này tôi sẽ không cho ai sờ.',
        'Cảm ơn bạn. Hôm nay tôi nghỉ đốt lò.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà để sẵn rồi. Đến lấy nhé.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc. Coi chừng dính bụi.',
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà sẵn rồi. Tôi chọn thì yên tâm.',
        'Đến nhận quà. Tôi xem kỹ chất lượng rồi.',
        'Quà cạnh bình lọc. Đến lấy.',
        'Quà đáp lễ của bạn. Cầm đi, đồ tốt đấy.',
        'Tôi cũng chuẩn bị một phần cho bạn. Lại đây.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi à? Xem tôi chỉnh lửa đây.',
        'Nhìn nước lọc này, trong không? Nói xem.',
        'Bình này hơn hôm qua. Bạn có nhận ra không?',
        'Găng lại thủng một lỗ. Phải vá.',
        'Hôm qua có kẻ ngoài nghề bảo tôi ăn may. Hừ.',
        'Muốn học? Khoan động tay, xem tôi làm ba lần.',
        'Lửa lệch một chút, vị khác hẳn.',
        'Tôi thử bình này nửa tháng rồi, vẫn chưa chuẩn.',
        'Câu bạn hỏi lần trước, tôi nghĩ ra rồi.',
        'Đứng gần hơn. Ở đây mới thấy rõ màu.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Ừm, món này khá đấy.',
        'Cảm ơn. Tôi nhận.',
        'Bạn lên tay chọn đồ rồi đấy, ha ha.',
        'Chờ tháo găng… Rồi, đưa tôi.',
        'Được đấy. Về tôi xem kỹ tay nghề.',
        'Cảm ơn bạn. Món này tôi dùng được.',
        'Ừ, chọn hay đấy. Làm chắc tay.',
        'Bạn cất công mang tới à? Được, tôi nhớ.',
        'Tôi nhìn là biết bạn chọn kỹ.',
        'Cảm ơn. Lần sau tôi dạy bạn thứ mới.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây là… Đúng, chính nó!',
        'Hay! Lần này bạn tìm được đồ thật rồi!',
        'Tôi tìm mấy nơi không có. Bạn kiếm đâu ra?',
        'Ha ha, hay lắm! Cảm ơn bạn!',
        'Cho tôi xem… Ừ, đúng hàng chuẩn.',
        'Bạn còn nhớ tôi nhắc à? Có lòng đấy.',
        'Hôm nay vui, tôi dạy bạn thêm một mẹo.',
        'Bình lọc để sau, cho tôi xem món này trước.',
        'Món này tôi sẽ truyền lại.',
        'Cảm ơn bạn… Tôi vụng nói, chỉ biết nói vậy thôi.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đã chuẩn bị xong. Đến lấy.',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc. Đồ tốt đấy.',
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, quà đáp lễ! Kệ ba, ngăn hai. Đừng lấy nhầm.',
        'Quà để phần bạn rồi. Tôi đếm ngày chờ bạn tới.',
        'Đến lấy quà và ký một chữ nhé. Đùa thôi.',
        'Quà của bạn để riêng, không lẫn vào hàng.',
        'Đến lấy quà đi, muộn là tôi tính phí lưu kho đấy.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, đến rồi. Tìm hàng hay tìm tôi?',
        'Tách… Thùng thứ bốn mươi bảy. Rồi, nói đi.',
        'Hai xe hàng tới. Tôi đếm hết cả buổi sáng.',
        'Ai đó bảo thiếu ba thùng. Hóa ra họ nhớ nhầm.',
        'Bạn cầm gì đấy? Đã ghi sổ chưa?',
        'Bộ đếm lại kẹt. Phải tra dầu.',
        'Đoán trong kho có mấy thùng. Đúng thì mời trà.',
        'Ha, nhìn mặt là biết bạn có việc nhờ tôi.',
        'Đừng tựa vào chồng mới xếp. Đổ là tôi tìm bạn.',
        'Bận à? Cũng vừa. Nói đi, việc gì?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Được, cảm ơn.',
        'Món này… khỏi vào sổ chứ? Tôi cất riêng nhé.',
        'Này, bạn cũng biết lấy lòng ghê.',
        'Cảm ơn! Đếm nhé… Một món. Đủ rồi.',
        'Khá đấy, biết chọn.',
        'Tặng bất ngờ vậy? Có việc nhờ tôi phải không?',
        'Nhận rồi, cảm ơn. Tôi cất ngăn kéo.',
        'Bạn chọn à? Hay hơn tôi tự chọn.',
        'Cảm ơn! Lần sau tới tìm hàng, khỏi xếp hàng.',
        'Được đấy. Tôi thích món này.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khoan, đây là… món tôi nhắc à?',
        'Sao bạn biết? Tôi chưa kể kỹ với ai mà!',
        'Ha! Bạn giỏi. Lần này tôi tính không ra.',
        'Tôi… quên bấm cả bộ đếm…',
        'Tôi tìm lâu lắm, lục tung cả kho rồi!',
        'Cảm ơn! Hôm nay tôi đếm thêm được một xe!',
        'Tôi ghi món nợ này vào sổ. Sổ lớn đấy.',
        'Tôi vốn nhanh miệng, giờ lại chẳng nói nổi.',
        'Bạn có mắt thế, đến kho chọn hàng giúp tôi đi.',
        'Tôi để ngăn dễ thấy nhất, ngày nào cũng ngắm.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi, đến lấy đi.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc nhé. Đã xuất kho!',
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ừm… quà đáp lễ ở… ở chỗ tôi.',
        'Tôi có quà đáp lễ… nếu bạn rảnh.',
        'Quà ở hàng ba phía đông. Tôi… tôi dẫn bạn đi.',
        'Ừm, có món quà… cho bạn.',
        'Quà… quà sẵn rồi. Bạn đến lấy nhé.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'À… chào bạn. Bạn… bạn đến tìm đồ à?',
        'Ừm… hàng năm bị xê dịch. Tôi xếp lại rồi.',
        'Ừm… thùng hôm nay đều đúng chỗ.',
        'Bạn tìm gì?… Tôi biết nó ở đâu.',
        'Chào… chào buổi sáng.',
        'Thùng này mới tới… tôi chưa biết để đâu.',
        'Tôi… tôi đang đếm. Không phải ngẩn người.',
        'Cứ nói bình thường. Tôi… tôi nghe được.',
        'Thùng phía tây bị dời… chẳng ai bảo tôi.',
        'Hôm nay… trời đẹp nhỉ?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho… cho tôi à?… Cảm ơn.',
        'À… tôi… tôi chẳng biết nói gì.',
        'Ừm… cảm ơn bạn.',
        'Tôi sẽ… cất trong ô riêng.',
        'Món này… đẹp lắm.',
        'Cảm ơn… Tôi… tôi hiếm khi được tặng quà.',
        'Tôi… mở ngay được không?',
        'Ừm. Tôi… tôi sẽ cất cho chắc.',
        'Bạn… chọn riêng cho tôi à?',
        'Cảm… cảm ơn. Tôi đỏ mặt à?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây… đây là món tôi muốn à?',
        'Bạn… bạn nhớ à? Tôi chỉ nhắc một lần…',
        'Tôi… tôi… Cảm ơn! Cảm ơn bạn!',
        'À… tay tôi đang run.',
        'Tôi mong lâu rồi, mà… chẳng dám nói…',
        'Tôi cất vào ngăn sâu nhất. Chẳng ai tìm ra.',
        'Tôi… sắp khóc mất. Tại… tại vui thôi.',
        'Sao bạn biết… Tôi… chẳng nói nổi nữa.',
        'Cảm ơn… Đây là món tuyệt… tuyệt nhất năm.',
        'Tôi… ôm một chút nhé?… Ý tôi là ôm món quà.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà… quà đáp lễ ở chỗ tôi…',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn… nhận rồi chứ? Vậy tốt rồi.',
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ! Tôi chuẩn bị xong rồi. Đoán xem!',
        'Mau nhận quà! Tôi muốn xem mặt bạn lúc mở.',
        'Quà ở kệ ba. Đừng đụng lọ bên cạnh nhé.',
        'Quà của bạn tôi ghi trong sổ là chờ nhận.',
        'Quà đây! Nhận rồi nói tôi biết bạn thích không!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi! Xem này, lọ đổi màu rồi!',
        'Sao giun lên sau mưa nhỉ? Tôi nghĩ cả sáng.',
        'Khoan, để tôi ghi… Xong rồi, bạn nói đi.',
        'Nhóm ba lại hỏng, mà hỏng thú vị lắm!',
        'Bạn có mùi gì thế? Cây trồng mới à?',
        'Suỵt, đừng động lọ đó. Nó đang lắng.',
        'Tối qua mơ làm thí nghiệm. Dậy là ghi ngay.',
        'Bạn thấy màu này là xanh hay tím?',
        'Sổ lại đầy rồi. Tôi phải lấy cuốn mới.',
        'Dạo này thấy gì lạ không? Kể tôi nghe!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Là gì, là gì?',
        'Ôi, cái này làm thế nào? Bạn biết không?',
        'Cảm ơn! Cho tôi ghi vào sổ nhé? Một dòng thôi!',
        'Đẹp quá! Pha màu này làm sao vậy?',
        'Sao bạn nghĩ ra tặng tôi món này?',
        'Cảm ơn! Tôi để cạnh sổ nhé.',
        'Ngửi thử… Ừm, thơm quá. Cảm ơn!',
        'Chờ dọn chỗ đã. Bàn toàn lọ thôi.',
        'Ôi, vui quá! Lần sau bạn lại tới chứ?',
        'Cảm ơn! Tôi mang ra cửa sổ xem dưới nắng.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'A, chính nó! Bạn tìm ở đâu thế?',
        'Tôi vẽ nó trong sổ rồi! Xem trang này!',
        'Khoan, bình tĩnh nào… Không bình tĩnh nổi!',
        'Sao biết tôi muốn món này? Tôi nói rồi à?',
        'Tuyệt quá! Tôi phải ghi lại ngay!',
        'Tôi sẽ để ngay giữa bàn thí nghiệm!',
        'Tôi tìm nó lâu lắm. Lâu lắm ấy!',
        'Cảm ơn bạn! Hôm nay nghỉ thí nghiệm!',
        'Tim tôi đập nhanh quá… Ghi vào sổ được không?',
        'Bạn xem lén sổ à?… Không à? Giỏi thật đấy!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi, mau đến!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận chưa? Nói mau, thích không?',
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ừm? À, quà đáp lễ. Cạnh sổ, cầm đi.',
        'Quà sẵn rồi… Tôi nhớ đúng ngày chứ?',
        'Có quà cho bạn. Tôi đã đối chiếu tên.',
        'Quà ở đâu ấy nhỉ?… À, đây. Đến lấy.',
        'Tôi chuẩn bị quà cho bạn. Đến lấy nhé.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ừm… À, bạn tới. Tôi đang nghĩ dở.',
        'Trùng hợp à? Sao lần ba vẫn thế?',
        'Hừm, chờ chút, số này sai.',
        'Soi kính lúp sẽ thấy gân lá tách nhánh. Xem này.',
        'Tôi bác kết luận hôm qua rồi. May mà kịp.',
        'Ừm? Bạn nói gì?… Tôi lại lơ đãng rồi.',
        'Tôi nghĩ ba ngày vẫn chưa thông.',
        'Có căn cứ chứ?… Chưa à? Tra thêm đi.',
        'Sổ đến trang cuối, câu hỏi còn một nửa.',
        'Ngồi đi… Ý tôi là, ghế ở đằng kia.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ừm? Cho tôi à?… Cảm ơn.',
        'Ồ, suýt nữa tôi bỏ qua. Cảm ơn bạn.',
        'Cái này… Để xem. Ừ, được đấy.',
        'Cảm ơn. Để tôi đặt sổ xuống đã.',
        'Sao bạn chọn món này?… Thôi, khỏi hỏi. Cảm ơn.',
        'Làm kỹ quá. Tôi lấy kính lúp xem.',
        'Cảm ơn bạn. Nãy tôi mải nghĩ chuyện khác.',
        'Tôi nhận rồi… Ha, tôi hơi vui đấy.',
        'Món này dùng được. Cảm ơn.',
        'Bạn nhớ tôi à?… Ý tôi là, cảm ơn vì đã nhớ.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây là… món tôi từng nhắc à?',
        'Chờ kiểm tra đã… Đúng, chính nó.',
        'Ha, ha ha… Tôi bật cười mất rồi.',
        'Tôi tính nghiên cứu xong mới đi tìm.',
        'Sao bạn biết? Tôi chỉ ghi trong sổ thôi.',
        'Tôi… cần chút thời gian sắp xếp lại ý nghĩ.',
        'Tôi đợi món này lâu rồi. Cảm ơn bạn.',
        'Câu hỏi hôm nay cứ để đó đã.',
        'Tôi thật chẳng biết cảm ơn sao cho đủ.',
        'Ừm… Cảm ơn. Tôi sẽ giữ mãi.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà cạnh sổ, đến lấy nhé.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc rồi chứ?… Ha, tốt rồi.',
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, đi quá rồi! Gói quà kia ghi tên bạn đấy.',
        'Gói buộc dây xanh để lâu rồi. Lại nhận đi.',
        'Rảnh tay chứ? Quà đây. Cầm chắc tôi mới buông.',
        'Tôi nhớ màu bạn thích. Mở quà ra sẽ biết.',
        'Quà đây. Bạn cất xong tôi mới đi tiếp khách.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Nghe chân là biết bạn. Lần nào cũng quệt bậc cửa hai cái.',
        'Đưa tay đây. Tôi dạy nút này rồi nhỉ?… Thôi, dạy lại.',
        'Lật thẻ xanh ra ngoài cho dễ thấy. Tôi lật giúp rồi đấy.',
        'Ghế còn trống, ngồi đi. Nhìn bạn đứng mà tôi mỏi chân lây.',
        'Lần trước viết bé tí. May tôi nhận ra nét chữ.',
        'Đế giày ướt thế! Lau vào giẻ cạnh cửa, kẻo ngã trước mặt tôi.',
        'Khoan đi. Góc gói nhọn, để tôi gấp vào… Rồi, cầm đi.',
        'Tôi đâu có đọc lén. Mép thư sắp bung nên tôi ép lại thôi.',
        'Nút bạn dạy tôi thử rồi. Khá chắc… Khen một lần thôi nhé.',
        'Về rồi à? Trà mới nóng quá. Tôi rót ra cho nguội bớt.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Người nhận là Xiali?… À, tôi. Quen miệng quá. Cảm ơn.',
        'Đưa bất ngờ, suýt tưởng hàng gửi. Khoan, để tôi đón cho chắc.',
        'Để quầy người ta sờ mất. Tôi tiếc lắm, đưa đây.',
        'Rồi, tôi nhận rồi. Đi chậm thôi, tôi chưa cảm ơn.',
        'Bạn đi vòng xa thế để tặng tôi à? Vào uống ngụm nước đã.',
        'Ừ, biết chọn đấy… Khá đẹp. Tôi sẽ mang về.',
        'Ai bảo tôi chê? Bàn vừa lau, phải đợi khô mới đặt.',
        'Bạn chọn à? Bảo sao khác đồ trên kệ. Tôi thích lắm.',
        'Cất ngăn kéo thì sao? Chỗ đó tôi để đồ riêng mà.',
        'Tôi cầm quà rồi. Cười gì… Ừ, tôi cũng vui.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chính nó!… Tôi hét to thế à? Tôi tìm mấy hôm rồi.',
        'Tôi chỉ nhắc qua quầy một lần. Bạn nhớ cả câu lẩm bẩm à?',
        'Đưa đây, đừng giơ cao! Người muốn nó đang ở ngay đây.',
        'Tôi chừa ngăn kéo cho nó đấy. Đúng rồi, tôi mong lâu lắm.',
        'Định bình tĩnh cảm ơn bạn. Nhìn này, tôi cầm ngược cả thẻ.',
        'Còn hỏi thích không à? Nhìn tôi cười đây này.',
        'Bạn tìm sao được? Đường dễ đi không?… Ngồi gần, kể từ đầu nhé.',
        'Cất giấy ghi điều ước thôi. Tôi muốn ghi tên bạn ở mặt sau.',
        'Ai đổi tôi cũng chẳng chịu. Bạn cất công chọn cho tôi mà.',
        'Ừ, món tôi muốn nhất. Cảm ơn bạn… Tôi nói lại cũng được.',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Gói quà để phần bạn đấy. Cầm đi cho tôi khỏi nghĩ mãi.',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đầu dây để ngoài, kéo là mở… Thích thì quay lại bảo tôi nhé.',
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Trước khi đi ghé tôi nhé. Tôi hứa gửi bạn quà đáp lễ.',
        'Quà đã niêm phong, đề đúng tên bạn.',
        'Quà dưới quầy. Đến để tôi trao tận tay.',
        'Từ lần nhận quà trước, tôi vẫn nhớ phải đáp lễ.',
        'Quà sẵn rồi. Lúc nào tiện cứ ghé, tôi đợi.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi à. Ngồi đi, ghế để phần bạn.',
        'Bạn cứ kể từ từ. Tôi chưa gấp kẹp đơn đâu.',
        'Sáng bà cụ kể nửa giờ. Cuối cùng mua một túi muối.',
        'Chiều mưa, tôi phải căng bạt che lại.',
        'Đơn dính nước rồi. Tôi phải so lại với khách.',
        'Hàng hôm qua tới đúng giờ. Tôi yên tâm rồi.',
        'Ừm, bạn nói đi. Tôi đang nghe.',
        'Có bé hỏi gói đồ tới chưa. Chưa tới, tôi đợi với bé một lúc.',
        'Hôm nay bạn ít nói. Mệt à?',
        'Hết sáp niêm phong rồi. Chiều phải mua thêm.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à?… Cảm ơn. Để tôi đặt kẹp đơn xuống.',
        'Tưởng bạn đến đặt hàng. Cảm ơn bạn.',
        'Ừm, tôi nhận nhé.',
        'Cảm ơn. Về tôi bày trên bậu cửa.',
        'Bạn gói kỹ quá. Tôi cũng sẽ mở thật cẩn thận.',
        'Bạn cất công quá. Ngồi một chút rồi đi nhé.',
        'Cảm ơn bạn… Hết ca chắc tôi vẫn cười mãi.',
        'Món hay đấy. Cảm ơn.',
        'Bạn chọn à?… Tôi thích lắm.',
        'Cảm ơn. Tôi sẽ nhớ đây là quà của bạn.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Cái này… Sao bạn…',
        'Tôi… tôi định nói gì ấy nhỉ?',
        'Chính nó… Tôi đợi lâu rồi.',
        'Tôi nhất thời… chẳng nói được.',
        'Tôi chỉ nhắc một lần. Bạn nhớ thật.',
        'Hồi bé mong mà chẳng có. Lần này… có rồi.',
        'Cảm ơn bạn. Tôi… cảm ơn.',
        'Cho tôi nhìn một lúc, một lúc thôi.',
        'Tôi phải ngồi xuống… Bạn cũng ngồi đi.',
        'Hôm nay chắc tôi xử lý đơn chậm hơn rồi.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đã niêm phong. Đợi bạn tới nhận.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Trao tận tay bạn rồi… Tốt quá.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ! Miễn phí, yên tâm cầm đi!',
        'Này, quà để phần bạn. Cứ tự nhiên.',
        'Quà trên nóc kệ. Ngăn đó không bán.',
        'Lại đây nhận quà! Lần này tôi chịu lỗ, ha ha.',
        'Quà từ phương bắc về đấy. Mau lấy!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đến rồi! Hôm nay xem gì? Tôi không hét giá đâu.',
        'Cái này à? Bán giá vốn, đừng kể ai nhé.',
        'Có người lấy đồng giả bạc. Tưởng tôi mù à?',
        'Đi ba ngày đường, đế giày mòn mỏng cả rồi.',
        'Mắt ấy là nhắm được món nào rồi chứ gì? Nói!',
        'Phía bắc năm nay mưa nhiều. Lắm món lên giá.',
        'Trả giá à? Được, ra giá tôi nghe xem.',
        'Lại ngồi chút. Tôi cũng đang nghỉ chân.',
        'Sờ vải đi. Hàng tốt thật đấy, chẳng gạt bạn.',
        'Mở quầy sớm, đã bán được ba đơn rồi!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Ha, không cần thối tiền chứ?',
        'Cảm ơn! Tôi thích người sảng khoái như bạn.',
        'Hàng tốt! Món này tôi không bày lên kệ đâu.',
        'Ồ, còn hay hơn hàng trên kệ tôi.',
        'Nhận nhé! Lần sau tôi bớt tiền lẻ cho.',
        'Cảm ơn! Tôi đang thiếu món này. Sao biết vậy?',
        'Ha ha, tặng bất ngờ vậy, phải xem thật giả đã.',
        'Được, tôi giữ món này, không bán.',
        'Cảm ơn, chuyến này đáng công đi.',
        'Bạn có mắt đấy. Rảnh thì giúp tôi nhập hàng.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi, chính nó! Bạn săn ở đâu được vậy?',
        'Tôi lùng ba thị trấn còn chẳng thấy!',
        'Bạn săn hàng còn giỏi hơn cả tôi đi buôn!',
        'Khoan, cho xem… Hàng thật! Thật này!',
        'Giá nào tôi cũng không bán món này!',
        'Ha ha ha, hôm nay dẹp quầy, nghỉ bán!',
        'Lần này tôi… thật sự bị bạn làm bất ngờ.',
        'Bạn nhớ câu ấy à? Tôi còn suýt quên!',
        'Được, bạn này tôi nhận rồi.',
        'Cảm ơn! Phải cất kỹ, kẻo xóc đường lại hỏng.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ ở chỗ tôi, đến lấy!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc! Miễn phí, yên tâm!',
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà cân đủ rồi. Đủ lạng, đến lấy đi.',
        'Quà cho bạn. Khỏi trả tiền hay mặc cả.',
        'Quà nằm trong thùng hàng. Tôi chặn bằng cân.',
        'Đến nhận quà đi. Để lâu tôi lại tiếc mất.',
        'Quà sẵn rồi. Tiện đường ghé lấy nhé.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn đến rồi. Cân mới lau, sáng bóng nhỉ?',
        'Trời đẹp. Buôn bán thì… bình thường. Ha.',
        'Bạn tự cân bao giờ chưa?… Đùa thôi.',
        'Dọc đường gặp mưa, tôi ôm cân núp dưới cây.',
        'Muốn món này à? Cứ thong thả xem kỹ.',
        'Ngồi đi. Có trà đây, mỗi tội nguội rồi.',
        'Hôm qua có người đem quả cân giả đổi. Tôi mời đi.',
        'Cân theo tôi mười năm. Còn chuẩn hơn tôi.',
        'Muốn hỏi gì? Biết gì tôi kể hết.',
        'Ha, bạn lại tới. Nhớ tôi hay nhớ hàng?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Phải cân cái đã… Đùa thôi, cảm ơn.',
        'Món tốt đấy. Cảm ơn.',
        'Hiếm ai tặng tôi đồ. Cái cân cũng ngẩn ra kìa.',
        'Cảm ơn. Tôi cất đáy thùng, không bán.',
        'Chọn hay đấy. Mắt nhìn của dân buôn.',
        'Nhận rồi. Lần sau tôi hâm trà cho bạn.',
        'Cảm ơn bạn… Lần này tôi nói thật.',
        'Bạn làm tôi nợ ân tình rồi. Tôi nhớ đấy.',
        'Khá đấy, vừa đúng lạng.',
        'Cảm ơn. Tôi giữ, đi đường cũng đem theo.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha… Món này bạn tìm được ở đâu?',
        'Tôi tìm mấy năm. Bạn tìm một cái ra ngay.',
        'Mọi khi tôi dẻo miệng lắm, nay thì chịu.',
        'Để tôi cân thử… Thôi, chẳng nỡ đặt lên.',
        'Cảm ơn… Tôi cần trấn tĩnh chút.',
        'Tôi định chuyến sau xuống nam tìm tiếp.',
        'Bạn nhớ câu tôi buột miệng nói à?',
        'Được, được. Hôm nay tôi mời rượu.',
        'Tôi treo cạnh cân, ngày nào cũng ngắm.',
        'Được, lần này bạn thắng. Tôi chịu.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ trong thùng hàng. Đến lấy nhé.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc. Đủ lạng đấy.',
    },
  },
};

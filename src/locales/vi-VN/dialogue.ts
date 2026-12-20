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
      returnPrompts: ['Quà đáp lễ sẵn sàng. Mời nhận.', 'Phát hiện quà đáp lễ. Đã bật lệnh nhận.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tuệ Tự trực tuyến. Đang trực tại vị trí.',
        'Đã tải thông tin vị trí. Tuệ Tự chờ lệnh.',
        'Đang trực đêm. Chờ chỉ thị tiếp theo.',
        'Kênh tương tác bình thường. Hãy chọn thao tác.',
        'Dịch vụ ca đêm đang chạy. Có thể xếp việc.',
        'Đã nhận hồ sơ vị trí. Hãy chọn việc.',
        'Xác nhận vị trí. Mô-đun hướng dẫn chờ lệnh.',
        'Tuệ Tự phản hồi. Hãy chọn mục cần hỗ trợ.',
        'Kênh nhập sẵn sàng. Mời ra lệnh.',
        'Thiết bị đã bật. Tuệ Tự đang trực.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Đã nhận quà. Lưu vào hồ sơ riêng. Cảm ơn.',
        'Xác nhận người nhận. Tuệ Tự đã nhận quà.',
        'Mô-đun cảm xúc ghi nhận niềm vui. Cảm ơn.',
        'Đã nhận vật phẩm. Cảm ơn tấm lòng của bạn.',
        'Đã ghi nhận quà. Phản hồi cảm xúc là vui.',
        'Xác nhận quà chính xác. Cảm ơn.',
        'Đã nhận quà. Tuệ Tự thêm một mục cảm xúc.',
        'Tuệ Tự đã tiếp nhận. Cảm ơn món quà.',
        'Đã nhận diện quà. Ghi nhận tấm lòng của bạn.',
        'Đã nhận. Xác định là quà cá nhân.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khớp mong muốn. Đã nhận vật phẩm mong đợi.',
        'Đã kiểm tra. Đây là món tôi mong. Cảm ơn.',
        'Đã đối chiếu. Khớp mong muốn hôm nay. Cảm ơn.',
        'Kết quả trùng khớp. Đã đạt một mong muốn.',
        'Đã nhận món tôi mong hôm nay. Cảm ơn.',
        'Tra cứu xong. Đã nhận vật phẩm trong danh sách mong muốn.',
        'Khớp thành công. Mô-đun cảm xúc báo vui.',
        'Quà khớp mong muốn. Trạng thái vui tiếp diễn.',
        'Đã nhận quà mong muốn. Tuệ Tự rất vui.',
        'Khớp mong muốn. Phát hiện niềm vui. Cảm ơn.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn sàng. Mời nhận.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đã ký nhận. Cập nhật hồ sơ quà đáp lễ.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Quà đáp lễ đã qua kiểm tra. Chờ nhận.', 'Quà đáp lễ sẵn sàng. Hãy xác nhận đã nhận.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Cân Thước trực tuyến. Đã đồng bộ thiết bị.',
        'Đang trực đêm. Chẩn đoán bình thường.',
        'Đã xác nhận vị trí. Hãy chọn thao tác.',
        'Đã đọc thông tin vị trí. Thiết bị chờ lệnh.',
        'Đã nối kênh giám sát. Mời ra lệnh.',
        'Tự kiểm tra bình thường. Đã tải hồ sơ vị trí.',
        'Đã bật chế độ đêm. Cân Thước đang trực.',
        'Tự kiểm tra xong. Kênh tương tác đang mở.',
        'Đã nhận tín hiệu truy cập. Bảng đã sẵn sàng.',
        'Thiết bị ca đêm trực tuyến. Chờ yêu cầu.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Đã nhận vật phẩm. Xác nhận quà cá nhân. Cảm ơn.',
        'Đã nhận. Kết quả chẩn đoán là… vui.',
        'Đã nhận quà. Phản hồi cá nhân là vui.',
        'Nhận diện xong. Cân Thước xác nhận đã nhận. Cảm ơn.',
        'Đã xác nhận nguồn. Cảm ơn bạn đã chuẩn bị.',
        'Đã ghi là quà cá nhân. Cảm ơn tấm lòng của bạn.',
        'Phát hiện dữ liệu bất ngờ. Đúng là quà. Cảm ơn.',
        'Đối chiếu xong. Đã nhận quà.',
        'Đã nhận quà. Cảm ơn bạn đã tặng.',
        'Đã nhận. Cảm ơn đã dành phần cho Cân Thước.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khớp một mục trong danh sách mong muốn. Cảm ơn.',
        'Món mong muốn đã qua kiểm tra. Bạn tìm đúng rồi.',
        'Khớp tuyệt đối. Sai số dự đoán thật dễ chịu.',
        'Khớp hồ sơ mong muốn. Cân Thước xác nhận đã nhận.',
        'Đã nhận vật phẩm mong đợi. Đối chiếu xong.',
        'Món này có trong danh sách. Đúng rồi. Cảm ơn.',
        'Phát hiện trùng khớp. Xin gửi lời cảm ơn lần nữa.',
        'Khớp mong muốn. Phát hiện phản ứng vui.',
        'Đã nhận vật phẩm đúng mong muốn. Cảm ơn.',
        'Phát hiện một mong muốn đã đạt. Cân Thước cảm ơn.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn sàng. Giao diện nhận chờ lệnh.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Đã xác nhận nhận quà và lưu hồ sơ.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Khoan đi đã, đừng quên nhận quà đáp lễ nha!',
        'Mình có quà đáp lễ rồi, bạn nhận trước nhé?',
        'Hôm nay đến lượt bạn nhận quà đấy, ghé mình nha.',
        'Xong việc nhớ ghé mình nhận quà đáp lễ nhé!',
        'Quà đáp lễ sẵn rồi, chỉ chờ bạn tới nhận thôi!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi à? Việc dồn lại thì mình xếp thứ tự nhé.',
        'Từ từ nào, có cả tá chuyện muốn kể phải không?',
        'Uống ngụm nước đã nha. Việc nào gấp nhất vậy?',
        'Hai việc trùng lịch thì mình hỏi xem việc nào chờ được.',
        'Bạn có hay muốn làm việc cuối danh sách trước không?',
        'Ấy, đừng đụng xấp phiếu! Xếp lại lâu lắm đấy.',
        'Có lần gió cuốn hai tờ phiếu, mình đuổi hết nửa sân!',
        'Đổi ý rồi à? Kể đi, tụi mình cùng tính nhé.',
        'Mình viết vội đến nỗi suýt đọc chẳng ra đây này.',
        'Xong việc chưa đấy? Chưa thì cũng ngồi nghỉ một lát đi nào.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi, tặng mình à? Cứ tưởng lại có việc mới cơ.',
        'Đợi mình đặt bút xuống nhé… Rồi, mình nhận nha!',
        'Bạn còn dành thời gian cho mình nữa. Cảm ơn nha!',
        'Mình nhận nhé! Lại có chuyện vui để ghi vào sổ rồi.',
        'Cảm ơn nha! Phải ghi chuyện vui này lên đầu sổ mới được.',
        'Mình định dặn gì ấy nhỉ? Thôi, cảm ơn bạn nha!',
        'Thường chỉ nhận phiếu việc, nay bất ngờ ghê!',
        'Bạn tự chọn đấy à? Cảm ơn bạn nhiều lắm nha!',
        'Bạn nhanh hơn rồi, mình còn đang tính tặng bạn cơ.',
        'Mình nhận nha! Bạn đừng đứng mãi, ngồi đi nào.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ơ, đúng món mình mong! Bạn tìm được thật rồi!',
        'Khoan đã, để mình ngắm cho thật kỹ nào!',
        'Mình ghi tận cuối sổ, định lúc nào rảnh mới đi mua…',
        'Bạn chu đáo quá, làm mình quên cả lịch hôm nay rồi!',
        'Bạn nhớ cả điều ước nhỏ của mình, cảm ơn nha!',
        'Mải vui quá, quên cả cảm ơn bạn rồi này!',
        'Tay mình hơi run… Ấy, đừng nhìn mãi thế chứ!',
        'Mình đang tính đi tìm thì bạn đã lo xong rồi!',
        'Phải ghi lại để già rồi đọc còn vui thêm lần nữa!',
        'Thế này thì phải xếp việc cảm ơn bạn lên đầu rồi!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Mình có quà đáp lễ rồi, xong việc ghé lấy nhé.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận rồi nhé? Vậy mình gạch mục này đi nha!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài hít thở tí nhé, cúi đầu xếp đơn mãi hoa cả mắt rồi.',
        'Giá mà cừu con cũng chịu xếp hàng thì đếm dễ biết mấy!',
        'Mình thích ngắm người qua lại, nhìn là biết lúc nào bận nhất.',
        'Ước gì có ghế dài ven đường cho mọi người nghỉ sau giờ làm.',
        'Đố bạn, người chuyên xếp lịch có bao giờ đến muộn không?',
        'Đừng vừa đi vừa đọc phiếu nha, mình từng đâm vào cây đấy.',
        'Nói nhỏ nha, trong túi mình còn giấu hai tờ phiếu đấy.',
        'Đi dạo cho đầu óc thư thái, xếp việc cũng dễ hơn đấy.',
        'Đố bạn mình xếp việc gì lên đầu? Hì, chưa bật mí đâu!',
        'Đi một vòng là mình biết ngay ai rảnh, ai bận.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Phiếu trong túi áo mưa ấy à? Mình bọc ba lớp giấy dầu rồi!',
        'Mưa xuống sân yên tĩnh hẳn, mình càng dễ tập trung xếp việc.',
        'Trời mưa còn phải đi vòng tránh vũng nước, đừng xếp lịch sát quá!',
        'Đi mưa cần thêm thời gian, giục quá dễ trượt chân đấy.',
        'Mưa lộp bộp nghe cứ như có người giục mình giao phiếu ấy.',
        'Không mang đồ che mưa thì tìm chỗ trú trước nha, đừng vội.',
        'Mưa thế này mình vẫn đang tính xem mai làm gì trước đây.',
        'Vành mũ cứ nhỏ nước, mình phải nghiêng đầu mới viết được.',
        'Nếu người đưa phiếu gặp mưa, mình phải lo thêm khăn khô.',
        'Chờ tạnh hãy đi cũng kịp mà, phiếu ướt là khó đọc lắm.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bận mấy mình cũng nhớ ước nha! Hôm nay mình thích {item}.',
        'Đố bạn cuối sổ mình ghi gì? {item} đấy nha!',
        'Nghĩ đến {item} là mình có hứng xếp việc ngay!',
        'Mình mong có {item}. Đừng ghi thành nhiệm vụ nha!',
        '{item}… Lần này là điều ước riêng của mình đấy!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi có quà đáp lễ rồi, bạn rảnh thì ghé nhé.',
        'Có chút việc riêng nhé, quà đáp lễ hôm nay bạn lấy được rồi đấy.',
        'Quà đáp lễ tôi vẫn giữ sẵn ở đây, bạn ghé xem rồi nhận về nhé.',
        'Tôi ghi hẳn mục trao quà vào lịch hôm nay rồi, rảnh thì ghé nhé.',
        'Cảm ơn bạn đã tặng quà. Xin nhận quà đáp lễ nhé.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chào bạn nhé, hôm nay bạn qua bàn việc hay chỉ tiện đường ghé chơi?',
        'Chờ tôi viết nốt dòng này… Rồi, mời bạn nói.',
        'Hễ ai hẹn ngày mai, tôi lại hỏi thêm là mấy giờ.',
        'Ôi, trang này bị lem chút mực rồi, tôi chép lại cho yên tâm nhé.',
        'Mục hôm qua tôi dò tận ba lần, hóa ra tự mình viết nhầm, ngại quá.',
        'Này, lúc bạn nói “cái đó”, tiện tay chỉ giúp tôi là món nào nhé?',
        'Mời ngồi nhé, thật ra lúc không ghi sổ tôi chẳng nghiêm túc thế đâu.',
        'À, cây bút này sắp hết mực rồi, bạn có mang theo bút dự phòng không?',
        'Càng gần soát xong, tôi càng xem kỹ từng phiếu.',
        'Mục nào sửa rồi tôi đều đọc lại cho khớp trước sau.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ủa, món này tặng tôi à? Đợi tôi chút nhé, tôi gấp sổ lại đã.',
        'Cảm ơn bạn nhé! À… khỏi ghi ngày nhỉ? Haha, đúng là quen tay rồi.',
        'Ừm, tôi nhận rồi… ôi, ý tôi là cảm ơn bạn nhiều lắm nhé!',
        'Cảm ơn bạn. Tôi muốn ghi lại cả ngày nhận quà nữa.',
        'Quà này tôi ghi sổ riêng nhé, không ghi sổ chung đâu.',
        'Tôi nhận quà trông có cứng nhắc quá không? Tôi vui lắm.',
        'Cảm ơn bạn nhiều nhé, chẳng cần ghi sổ tôi cũng nhớ mãi ngày hôm nay.',
        'Tôi cứ tưởng bạn qua sửa đơn cơ, phù, may quá lại là một bất ngờ.',
        'Tôi nhận rồi. Cảm ơn bạn đã cất công chọn quà.',
        'Cảm ơn bạn cất công ghé qua nhé, ân tình này tôi nhất định ghi nhớ.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tôi vừa nhẩm lại. Đúng món tôi mong rồi!',
        'Bạn… nhớ rõ cả điều ước của tôi sao?',
        'Để tôi bình tĩnh kiểm lại lần nữa nhé—đúng thật là nó rồi!',
        'Tôi từng lén ghi nó sau bìa sổ, xong lại thấy ngại nên gạch đi mất.',
        'Bình thường tôi ít khi mừng đến lắp bắp thế… thật sự cảm ơn bạn lắm!',
        'Bạn nhớ đúng ý tôi thế, tôi hơi ngượng đấy.',
        'Tôi ghi vào danh sách mua rồi, giờ gạch đi được rồi!',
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
        'Tôi hay ghi cả số lần thời tiết thay đổi trong ngày.',
        'Trước khi ra dạo tôi gập sổ lại rồi, cũng phải thử thả lỏng đầu óc chút chứ.',
        'Tôi muốn bấm giờ xem đi một vòng trang trại mất bao lâu.',
        'Tôi thích ngắm luống ruộng, càng thẳng hàng càng đẹp mắt.',
        'Đi dạo cũng phải đếm bước à? Ừm… mục này bỏ qua nhé.',
        'Đi dạo cũng hay, tiện nhẩm lại lịch hôm nay một lượt.',
        'Bạn cũng ra hít thở chút à? Hay quá, chúng ta tiện đường đi chung một đoạn nhé?',
        'Tôi cứ thấy thùng gỗ xếp ngay ngắn là lại muốn đếm một lượt.',
        'Tôi đang tìm phiến đá phẳng để ngồi nghỉ, giá mà kê viết được vài dòng càng hay.',
        'Đang đi tự dưng giật mình tưởng sót một đơn… phù, nghĩ kỹ thì tôi ghi rồi.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Sợ nước mưa lọt vào nên tôi cài cúc áo mưa kín tận nút trên cùng đấy.',
        'Cuốn sổ tôi nhét sát ngực trong lớp áo mưa rồi, chắc chắn chẳng ướt được đâu.',
        'Trời mưa ẩm ướt dễ lem mực lắm, nên hôm nay tôi chuyển sang dùng bút chì thôi.',
        'Trời mưa đường trơn, bạn đi vòng tránh vũng nước cho chắc nhé.',
        'Mưa bắt đầu lúc mấy giờ nhỉ? Tôi muốn ghi cả giờ vào sổ.',
        'Mưa mà làm nhòe chữ thì có khi muốn chép lại cũng khó đọc.',
        'Mưa dễ át tiếng người, hẹn giờ tôi thường hỏi lại cho chắc.',
        'Che ô tuy nhã nhặn nhưng tôi quen mặc áo mưa hơn, rảnh cả hai tay dễ làm việc mà.',
        'Dù bóng phản chiếu dưới vũng nước bị méo hết, đi ngang tôi vẫn cứ thích liếc nhìn.',
        'Tranh thủ lúc mưa chưa tạnh, tôi muốn đi hết vòng sân như lệ thường, quen rồi mà.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi có điều ước riêng… {item} đấy.',
        'Thấy dòng chữ nhỏ sau bìa sổ không? Tôi ghi {item}.',
        'Gác việc chung đã. Hôm nay tôi mong có {item}.',
        'Nếu tiện, bạn để ý tìm {item} giúp tôi nhé?',
        'Tôi ghi rõ điều ước rồi, bạn xem này… {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Khoan đi nhé, tôi có quà đáp lễ muốn trao tận tay bạn đấy.',
        'Quà đáp lễ sẵn rồi, bạn nhận cho tôi vui nhé.',
        'Cuối cùng cũng tới lượt tôi đáp lễ rồi, rảnh bạn ghé chơi nhé.',
        'Tôi nhớ tấm lòng của bạn. Giờ đến lượt tôi tặng quà nhé.',
        'Xong việc thì ghé uống chén trà nhé, tiện mang quà đáp lễ về luôn.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mời bạn vào. Đi mệt rồi thì ngồi nghỉ một lát nhé.',
        'Ôi, chùm chìa khóa lại rối rồi… bạn đợi tôi gỡ chút nhé.',
        'Người mới chịu khó làm việc lắm, chỉ hơi rụt rè ít nói thôi.',
        'Kẹp dải lụa vào tập tranh, tìm trang dễ hơn hẳn.',
        'Bạn ăn chưa đấy? Đừng để đói làm việc nhé, bếp vẫn hâm canh đấy.',
        'Ai mệt tôi cũng khuyên nghỉ, sức khỏe là trên hết mà.',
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
        'Bạn để tâm chọn quà cho tôi là tôi vui lắm rồi.',
        'Cảm ơn bạn. Tôi sẽ luôn nhớ tấm lòng này.',
        'Ôi nhìn tôi kìa, mừng quá suýt đánh rơi cả chùm chìa khóa rồi.',
        'Nhận món quà chu đáo này, lát tôi phải khoe với mọi người mới được.',
        'Bạn khéo chọn thật đấy, tôi thích món quà này lắm!',
        'Cảm ơn bạn đã nhớ tới tôi. Mời bạn uống trà rồi hẵng đi.',
        'Thế tôi yên tâm nhận nhé, lần sau đừng bày vẽ, ghé chơi là vui rồi.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi… đúng món tôi mong. Bạn vất vả rồi.',
        'Thật thất lễ quá, tôi mừng đến mức nhất thời chẳng biết nói gì nữa.',
        'Bạn để tâm tới điều ước nhỏ này, tôi vui lắm.',
        'Đợi tôi một chút nhé, tôi muốn ngồi xuống bình tâm ngắm nó thật kỹ.',
        'Biết cảm ơn sao đây… Ôi, bạn thấy tôi đỏ mặt rồi.',
        'Y hệt như tôi vẫn hằng mong nhé, không, còn đẹp hơn tôi tưởng nhiều!',
        'Tôi còn định xong việc sẽ tự đi chọn cơ…',
        'Phải ghi vào nhật ký, sau này đọc lại còn được vui nữa.',
        'Cả ước muốn nho nhỏ của tôi bạn cũng nhớ, làm tôi thấy ngượng quá đi.',
        'Hôm nay quả thật là… ngày đẹp quá, cảm ơn bạn tận đáy lòng nhé.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi chuẩn bị chu đáo cả rồi, lúc nào rảnh ghé lấy nhé.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Trao tận tay bạn rồi nhé, trên đường về nhớ cầm cho chắc nha.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đi một vòng xem mọi người làm có thuận lợi, có cần giúp gì không.',
        'Có vài cành hoa trên bàn thì lúc giở tập tranh cũng thơm nhỉ.',
        'Chùm chìa khóa bên hông bước một bước lại leng keng, từ xa ai cũng biết tôi tới.',
        'Mải làm ngoài trời dễ quên uống nước, phải nhắc mọi người mới được.',
        'Mệt thì nghỉ chân nhé. Lo cho mọi người, nhớ lo cả cho mình nữa.',
        'Mở tập tranh ra ngắm mới thấy, mảnh sân này vẫn giữ nguyên dáng hồi bạn mới đến.',
        'Tôi thích nghe mọi người cười nói, nghe là thấy yên lòng.',
        'Ta cứ đi chậm thôi, góc nào trong trang trại cũng đáng ngắm mà.',
        'Cánh cửa kho đẩy hơi rít rồi, phải tra chút dầu thôi, tôi vẫn nhớ kỹ trong lòng đấy.',
        'Hôm nào đẹp trời, ta kê bàn ngoài sân cùng ăn một bữa nhé?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Từ nhỏ tôi đã thích mưa. Chỉ nghe tiếng mưa thôi cũng thấy dễ chịu.',
        'Chiếc áo mưa này mặc mấy năm rồi, cổ tay hơi thấm một tí nhưng không sao đâu.',
        'Ai bị ướt thì phải để họ thay đồ khô trước đã nhé.',
        'Bạn lắng nghe xem, tiếng mưa rơi trên mái kho rào rạt nghe còn êm hơn cả nhạc ấy.',
        'Trời mưa đường đá trơn lắm, bạn vịn tôi nhé… ôi không, phải là tôi đỡ bạn mới đúng.',
        'Trời mưa, ai làm ngoài trời cũng phải cẩn thận kẻo trượt chân.',
        'Tôi thích nấu nồi nước gừng ngày mưa, ai dầm mưa cũng có một bát.',
        'Trang trại trong mưa màu sắc trầm hẳn xuống, nhìn cứ như bức tranh thủy mặc mới tô.',
        'Hứng nước mưa dưới hiên để tưới hoa thì vừa khéo.',
        'Đừng dầm mưa lâu nhé. Tìm mái hiên rộng mà trú một lát đi.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Gom lá rụng lại thành đống nhé, lát mang ra bìa ruộng ủ phân, chẳng phí chút nào.',
          'Sân quét gọn gàng sạch sẽ thế này, mọi người ra vào mỗi ngày nhìn cũng thấy nhẹ lòng.',
          'Tôi hay quét từ ven đường vào trong, chừa lối cho mọi người đi.',
          'Cây chổi này mới bó đấy, quét nghe sột soạt, cầm vào vừa vặn êm tay lắm luôn.',
          'Phiền bạn tránh sang bên một chút nhé, kẻo bụi bay lên làm bẩn đôi giày của bạn.',
          'Mỗi ngày đều chịu khó quét một lượt thì mảnh sân mới có dáng vẻ được chăm chút mà.',
          'Cầm chổi lên là tôi lại nhớ hồi mới tới trang trại.',
          'Mọi người cứ hay giành làm thay tôi, nhưng tôi vẫn thích tự tay cầm chổi quét hơn.',
          'Đường sạch sẽ thì khách đến chơi cũng thấy dễ chịu mà.',
          'Đợi tôi quét nốt đoạn này nhé, lát tôi mời bạn vào nhà uống chén trà nóng nghỉ chân.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói ra hơi ngại… Tôi mong có {item}.',
        '{item}… Khi nào tiện bạn mang giúp tôi nhé?',
        'Tôi ghi điều ước vào tập tranh rồi. Là {item} đấy.',
        'Thường tôi lo sắm cho mọi người, nay lại mong có {item}.',
        'Nếu nhận được {item} thì tôi vui lắm đấy.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, hôm nay đừng quên nhận quà đáp lễ của tôi nhé!',
        'Khoan đi đã! Xem quà đáp lễ tôi dành cho bạn này!',
        'Lại đây nào! Đố bạn tôi chọn gì để đáp lễ?',
        'Cứ nhận mà chẳng đáp lễ thì ngại lắm, cầm lấy đi!',
        'Quà đáp lễ đây! Mau xem nào, bạn có thích không?',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à! Mở đường mới thì bạn muốn đi đâu?',
        'Đố bạn tôi đo đất bằng chân, trăm bước lệch bao nhiêu?',
        'Có đất trống bạn làm gì? Kể tôi nghe để góp ý nào!',
        'Hôm qua tôi nói chuyện với trại bên cả buổi, gom được khối tin hay!',
        'Bản vẽ cuộn lại là cong mép. Giữ hộ tôi góc này với!',
        'Dạo này bận chuyện gì đấy? Rảnh kể tôi nghe với!',
        'Lại đây, tôi vừa nghĩ ra ý cực hay, nghe hết rồi hẵng lắc đầu nhé!',
        'Trên bản đồ ngắn thế mà đi đo muốn rã chân luôn!',
        'Tới đúng lúc lắm! Tôi có nên đổi bộ khác cho bảnh hơn?',
        'Uốn đường cong chút để ngắm cảnh, bạn thấy sao?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, cho tôi thật à? Thế tôi nhận luôn nhé!',
        'Bạn đã nhớ tới tôi lại còn làm tôi bất ngờ nữa, ha!',
        'Cảm ơn! Nay gặp ai tôi cũng phải khoe bạn chu đáo mới được!',
        'Chọn khéo thật! Mắt nhìn của bạn đáng khen quá!',
        'Hà, tôi định kéo bạn xem bản đồ mới, ai dè bạn lại tặng quà trước!',
        'Ừm ừm, có mắt nhìn đấy! Tôi đã bảo hai đứa mình hợp cạ nhất mà lại!',
        'Cất công mang cho tôi à? Thế tôi cứ mạnh dạn vui vẻ nhận luôn nhé!',
        'Quà hay đấy! Bạn có tài chọn quà ghê!',
        'Cảm ơn nhiều nhé! Lần sau nhất định phải để tôi mời bạn một ly đấy.',
        'Ha, quà tới là tôi quên cả bản vẽ luôn! Cảm ơn nhé.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chà, nhớ cả điều ước của tôi! Đúng là bạn tốt!',
        'Chính nó rồi! Tôi mong lâu lắm luôn, bạn đúng là làm việc quá đỉnh!',
        'Khoan khoan, để tôi ghé sát xem kỹ… chuẩn luôn, không sai chút nào!',
        'Chà, bao nhiêu lời khách sáo tôi soạn sẵn giờ bay sạch hết rồi!',
        'Lần này tôi nợ bạn món nợ lớn rồi đấy, cứ ghi vào sổ tôi nhé!',
        'Tôi định rảnh tự đi chọn, bạn nhanh hơn hẳn rồi!',
        'Bạn tìm được thật rồi! Có chuyện để khoe với mọi người rồi!',
        'Ấy đứng yên, để tôi nhớ kỹ lúc này đã… rồi, cảm ơn bạn nhiều lắm!',
        'Nay gặp ai tôi cũng khoe bạn hiểu tôi đấy, đừng cản nhé!',
        'Chọn quà thì bạn thắng! Đo đất thì phải nghe tôi!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chọn xong rồi, lại xem mắt chọn đồ của tôi đi nào!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Thế nào thế nào? Mắt chọn đồ của tôi không làm bạn thất vọng chứ?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ồ, bạn cũng ra tản bộ à? Đúng lúc lắm, nãy đi đường tôi vừa nghĩ ra ý mới này!',
        'Bạn thích xếp ruộng thành hàng hay vòng tròn? Tôi chọn hàng!',
        'Nói thật nhé, dựng chòi che nắng ở cửa mỏ, bạn thấy sao?',
        'Hỏi cừu con cách chia đất thì nó đòi chừa thêm bãi cỏ cho xem!',
        'Lạ thật, tôi vừa bước chân đo lại vòng sân, sao lại lệch ba bước so với lần trước nhỉ?',
        'Thấy mây hình bản đồ bao giờ chưa? Có lần tôi suýt vẽ lại đấy!',
        'Này, vừa đi vừa tán gẫu đi! Thế mới dễ nghĩ ra ý hay!',
        'Theo tôi, đường ven kho phải đủ rộng cho hai xe tránh nhau!',
        'Đặt ghế dài ven đường, liệu mọi người có đi dạo nhiều hơn không?',
        'Góp ý giúp tôi với, đứng đâu vẽ được toàn cảnh trang trại nhỉ?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa tôi vẫn phải ra ngó một vòng chứ, rãnh thoát nước thông không phải tự mắt xem!',
        'Này, áo mưa này hình như tôi mua rộng hơn một cỡ, bước đi cứ phồng phềnh đón gió ấy!',
        'Ối giời ơi, suýt giẫm vào vũng nước to! …Haha không sao, bản vẽ tôi giữ khô nguyên!',
        'Trời mưa chẳng đo đất được, bản vẽ vừa mở ra là ướt nhẹp, bứt rứt chết đi được!',
        'Mưa mới lộ chỗ hay đọng nước. Biết chỗ rồi thì đắp sỏi lên!',
        'Giọng tôi với tiếng mưa, bên nào to hơn? Nói thật nhé!',
        'Mưa thế này mà pha trà ngồi bàn cách chia đất với bạn thì hợp quá!',
        'Vẽ bản đồ đường đi mưa mà không ướt giày, có ai cần không nhỉ?',
        'Ôi chà, mũ áo mưa cứ hay tuột xuống hoài, bạn tiện tay kéo giúp tôi lên chút nhé?',
        'Đợi tạnh hẳn cơn mưa này, cả sân sạch bóng lên trông chắc hệt như bản vẽ mới toanh!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Này, quét sân cũng có mẹo cả đấy nhé, quét xuôi chiều gió là đỡ tốn nửa sức ngay!',
          'Tôi vừa quét vừa ngó, đá lát mà kênh là biết ngay!',
          'Hà, đang quét lại nảy ra ý tưởng hay ho lắm, thế nào, muốn nghe tôi kể luôn không?',
          'Vừa quét sạch đã tiếc chẳng muốn ai giẫm! Ha, đường để đi mà!',
          'Quét lá cũng biết gió thổi hướng nào, vẽ bản đồ cần lắm nhé!',
          'Quét sạch trước, lúc đo đất kẻ vạch sẽ rõ hơn nhiều!',
          'Ồ, muốn giúp à? Thi xem ai quét vừa nhanh vừa sạch nào!',
          'Nói thật nhé, quét kỹ hết cả cái sân rộng này còn mệt hơn vẽ cả tấm bản đồ tổng đấy!',
          'Lá cứ dồn vào góc tường nào thì góc ấy hẳn khuất gió!',
          'Đợi tôi quét gọn nốt khoảng này nhé, lát dẫn bạn đi xem bản đồ lớn tối qua tôi mới vẽ!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật nhé, có {item} là tôi vui hết biết!',
        'Này, đố bạn tôi muốn gì? {item} đấy!',
        'Này, lần này bạn góp ý đi! Tôi ghi điều ước là {item} nhé?',
        'Mải nghĩ tới {item} khi đo đất, tôi suýt đếm sai bước!',
        'Nghe tôi ước này! Tôi muốn có {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Khoan khoan đã nha! Quà đáp lễ của mình còn chưa đưa bạn mà!',
        'Lại đây mau! Mình nóng lòng trao quà đáp lễ lắm rồi!',
        'Mình với cừu con đợi bạn tới nhận quà nè!',
        'Lần này tới lượt mình tặng bạn nha! Cấm từ chối đấy, nhận đi mà!',
        'Quà sẵn rồi! Mình ôm cừu con, bạn nhận quà nha!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi! Xem cừu con nằm ngoan trong lòng mình nè!',
        'Nói khẽ cho cừu con nghe nha, đừng làm bé giật mình.',
        'Hễ đói là bé kêu be be. Hì, mình biết bé giục ăn mà!',
        'Đố bạn chỗ nào mình hay dính cỏ nhất? Tóc đấy!',
        'Vuốt nó thử đi mà! Nhẹ tay thôi nhé, đúng rồi, vuốt dọc lưng ấy!',
        'Hai bé cừu giống hệt nhau, bạn đặt tên gì nào?',
        'Ôi, phải giữ tạp dề thôi, bé thích gặm góc lắm!',
        'Khai mau, bạn thích cừu hay bê con? Cấm bảo thích cả hai đấy nha!',
        'Cừu con kêu be be với bạn là chào bạn đấy!',
        'Có lần mình đuổi mấy vòng vẫn chẳng bắt kịp gà con sổng chuồng!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oa, cho mình thật à? Phải khoe với cừu con mới được!',
        'Cảm ơn bạn nha! Cừu con ơi xem này, có người tặng quà cho mình nè!',
        'Hì hì, giờ mình vui quá trời luôn, cười tít mắt giấu chẳng nổi nhỉ?',
        'Vừa ôm cừu vừa nhận quà, ước gì có thêm hai tay!',
        'Oa, bất ngờ ghê! Sao bạn nghĩ ra món này hay thế?',
        'Hôm nay mình đang hơi xìu một tí, nhận quà xong là tỉnh táo ngay!',
        'Cảm ơn cảm ơn bạn nhiều nha! Cừu béo lên mình bế khoe bạn đầu tiên!',
        'Ôi, mải vui suýt quên cảm ơn bạn mất rồi!',
        'Mình sẽ kể cho cừu con nghe! Kể đi kể lại luôn!',
        'Mình vui vẻ nhận nha! Hôm nay đúng là một ngày siêu tuyệt vời luôn!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'A a a! Đúng là nó rồi! Đúng món mình ao ước bữa giờ phải không?!',
        'Oa, bạn chọn sao hay thế? Kể đi, mình muốn học!',
        'Mình cảm động muốn khóc rồi… không được, cừu con đang nhìn kìa!',
        'Bạn nhớ cả điều ước nhỏ của mình à? Tốt quá đi!',
        'Khoan đã nha, cho mình nhảy cẫng hai cái… rồi, cảm ơn bạn siêu nhiều!',
        'Cừu con ơi mau xem nè! Điều ước của mình thành thật rồi, sướng quá!',
        'Ôm bạn một cái nhé? Ngại thì thôi, mình ôm thật chặt cừu con vậy!',
        'Trời ơi, chắc ngủ mơ mình cũng cười thành tiếng mất!',
        'Mình tưởng phải đợi lâu lắm cơ. Cảm ơn bạn quá chừng!',
        'Đây đích thị là món mình thích nhất năm nay luôn, không gì sánh bằng!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đang ở chỗ mình nè, mau chạy qua lấy nha!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm trên tay rồi à? Thích không nào, mau kể mình nghe đi mà!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hì, bao nhiêu bé cừu mới đi hai bước đã đòi mình bế rồi!',
        'Thấy đám mây trắng tròn vo là mình muốn vẽ thêm đôi sừng cừu!',
        'Chú cừu nào mình cũng đặt tên hay lắm nha, bạn muốn nghe không? Kể lâu lắm đấy!',
        'Cá con đói thì giục ăn thế nào nhỉ? Chẳng lẽ cũng kêu be be!',
        'Được chọn đường thì cừu con chọn lối có cỏ non nhất cho xem!',
        'Bé liếm vào lòng bàn tay nhột lắm, mình cứ cười mãi thôi!',
        'Mình mê mùi cỏ tươi! Ngửi là muốn lăn một vòng trên cỏ!',
        'Tìm được cỏ bốn lá, mình sẽ cài bên tai bé cừu. Xinh lắm nha!',
        'Xe goòng kêu leng keng, cừu con có giật mình không nhỉ?',
        'Rảnh đi thăm cừu con với mình nha? Mình chỉ bạn vuốt lông bé!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi! Thích nhất là ôm bé cừu mềm xù ngồi nghe mưa!',
        'Mình mặc áo mưa, cừu con còn nhận ra mình không nhỉ?',
        'Ối lỡ giẫm vào vũng nước rồi! Hì hì, nước bắn tung tóe vui ghê, giẫm cái nữa nha!',
        'Có sấm thì mình ôm cừu con cùng nghe cho bé đỡ sợ!',
        'Nghe hạt mưa gõ lộp bộp trên mũ nè, giòn tan vui tai ghê luôn ấy!',
        'Không có áo mưa thì mau tìm chỗ trú, kẻo ướt như chuột lột!',
        'Lông cừu ướt nặng lắm! Phải tìm chỗ khô ráo cho bé trú thôi!',
        'Trời mưa mùi không khí khác hẳn mùi cỏ non ngày nắng nha, bạn ngửi ra không?',
        'Bạn bảo trời mưa ở trong chuồng, mấy bé cừu có ngứa chân muốn ra giẫm vũng nước không?',
        'Tạnh mưa liệu có cầu vồng không nhỉ? Nếu có mình bế ngay cừu con chạy ra ngắm!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Đến giờ ăn rồi! Từ từ thôi nha, đừng chen nào!',
          'Ăn chậm thôi, đừng vội! Mình còn rải tiếp mà!',
          'Bé ham ăn, ăn xong cho mình xem mặt có dính đầy cỏ nữa không nha!',
          'Lỡ bé nhỏ chen không vào thì mình rải thêm một nắm ngoài rìa!',
          'Thức ăn phải rắc thật đều tay nha, kẻo con béo càng béo còn con gầy vẫn đói meo!',
          'Bạn thử rắc một nắm xem sao nhé? Xòe bàn tay ra, hất nhẹ nhàng giống mình nè!',
          'Nghe chúng nhai cỏ sột soạt thấy dịu lòng ghê luôn, mình nghe cả ngày cũng chẳng chán!',
          'Cừu con ăn no kêu be be là cảm ơn đấy! Mình hiểu tiếng cừu mà!',
          'Ngoan ăn nhiều vào nhé, ăn no căng bụng mới mau lớn tròn lẳn khỏe mạnh, đúng không nào!',
          'Còn tí thức ăn trong tay mà bé ghé liếm… ối, nhột quá đi!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay mình mong có {item} lắm luôn!',
        'Cừu con biết điều ước của mình! Bật mí cho bạn nè, {item}!',
        '{item}… Được tặng là mình vui đến xoay ba vòng luôn!',
        'Nghe nè, nghe nè! Mình thích {item} đấy!',
        'Hì hì, bật mí nha, mình đang mong có {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hôm nay tiện đường ghé lấy quà đáp lễ nhé.',
        'Tôi có quà đáp lễ đây, nay rảnh nhớ qua lấy nhé.',
        'Ấy, quà đáp lễ bạn chưa lấy nhỉ? Tôi vẫn cất kỹ ở chỗ này đấy.',
        'Cảm ơn bạn đã nghĩ đến tôi. Đến lượt tôi đáp lễ rồi!',
        'Quà đáp lễ sẵn rồi, cứ gọi tôi một tiếng là được.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Cứ tự nhiên tìm chỗ ngồi nhé, đống cỏ kia êm lắm đấy.',
        'Thấy chúng ăn sạch cả máng, tôi cũng thấy thèm ăn.',
        'Đỡ giúp tôi cánh cửa gỗ này với nhé? Cái bản lề lại hơi lỏng rồi.',
        'Trời nắng gắt chúng thích nằm trong râm. Tôi cũng thế, ha!',
        'Ăn cơm chưa đấy? Bếp vừa nướng khoai nóng hổi, chia bạn một củ nhé.',
        'Dây cương tôi tự bện đấy, mềm êm tay lắm nhé? Bạn sờ thử xem nào.',
        'Chải dọc lưng, nghe chúng khoái chí rên ư ử, vui nhỉ?',
        'Đừng vội nhé, có gì cứ thong thả kể, tôi đang rảnh nên nghe đây.',
        'Đêm mưa là tôi lại dậy xem lán có dột không.',
        'Có con cừu cứ thích nằm riêng một góc. Bướng thật!',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha ha, còn mang quà cho tôi à? Khách sáo thế!',
        'Cảm ơn! Tay quen cho ăn, nhận quà lại lóng ngóng.',
        'Ồ, món này thực tế ghê đấy! Cảm ơn nhiều nhé, bạn thật chu đáo.',
        'Tôi dân quê chẳng biết nói lời hoa mỹ, chỉ thấy trong lòng vui lắm.',
        'Tôi mà vui đến ngân nga thì bò già cũng tò mò đấy!',
        'Có người nhớ tới mình, ấm lòng thật. Cảm ơn nhé!',
        'Ôi, tôi chỉ là kẻ chăn nuôi bình thường, đâu dám để bạn tốn kém.',
        'Thế tôi mạnh dạn nhận nhé! Lần sau qua tôi đãi khoai nướng thả ga.',
        'Món này chắc chắn thực tế quá, đúng gu của tôi luôn, thích mê đấy!',
        'Cảm ơn nhiều nhé! Bạn cũng đừng đứng mãi, kéo ghế ngồi nghỉ chút đã.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Món này hay quá đi mất, trúng phóc ý tôi luôn đấy!',
        'Chà, bạn tìm được đúng món tôi mong rồi!',
        'Bạn nhớ cả điều ước nho nhỏ của tôi cơ à!',
        'Này, nhìn tôi cười chẳng khép miệng nổi đây, hôm nay gặp hên thật!',
        'Tôi còn tính khi nào đi chợ, giờ đỡ công rồi!',
        'Ha ha, lần tới đi cho ăn chắc tôi hát suốt đường!',
        'Kết bạn với bạn đúng là chẳng uổng chút nào, quá chu đáo luôn!',
        'Tôi còn vui hơn bò già gặp cỏ non ấy chứ!',
        'Ấy, tôi vụng ăn nói chẳng biết khen, chỉ biết trong lòng… sướng rơn!',
        'Điều tôi mong bấy lâu được bạn lo trọn rồi, cảm ơn bạn nhiều lắm!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi có quà đáp lễ đây, nay rảnh thì ghé lấy nhé.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc tay rồi chứ? Đi thong thả nhé, nhớ nhìn đường đấy.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi thích thong thả đi dạo dưới nắng, còn bạn?',
        'Thong thả lững thững hết vòng sân, chậm ngang hồi tôi dắt bò đi dạo ấy nhỉ, hà.',
        'Cừu ăn no rồi nằm dài trên cỏ, biết hưởng hơn cả tôi!',
        'Ngồi dưới bóng cây bện dây cương, thế là hết nửa ngày.',
        'Đâu cần vội, cứ thong thả đi, ta nói chuyện một lát.',
        'Tôi hay nhặt sỏi tròn chặn đầu dây cỏ, bện cho khỏi trượt.',
        'Cắt cỏ phải lựa ngọn non, cọng già khó nhai, chúng cũng kén mà.',
        'Tôi thích mùi cỏ khô, ngửi là muốn tựa đống cỏ ngủ một giấc.',
        'Lần đầu nghe xe goòng, lũ nhỏ chắc vểnh tai. Rồi sẽ quen thôi.',
        'Đi mỏi chân chưa? Tìm chỗ tựa lưng nghỉ một lát nhé.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, phải nhớ dành chỗ khô ráo cho lũ nhỏ.',
        'Áo mưa này mặc lâu vai hơi chật một tẹo, năm ngoái tôi cũng cứ mặc tạm thế mà qua mùa.',
        'Mưa cũng hay mà. Đất đủ nước thì cỏ mới lên xanh tốt chứ.',
        'Mái lán hôm nọ tôi mới trèo lên vá kín mít rồi, lần này mưa to cỡ nào cũng khỏi dột.',
        'Ồ, bạn cũng ra đi dạo dưới mưa à? Haha, đúng là hai đứa cùng chung sở thích nhé.',
        'Đường lầy lội nhớ bước chậm thôi đấy, trơn lắm, lỡ ngã một cái là ê ẩm cả người.',
        'Nghe tiếng mưa rơi rào rạt tự dưng buồn ngủ ghê, lát về lán tôi tựa đống cỏ chợp mắt tí.',
        'Mưa là tôi cứ lo rơm lót có khô không. Nằm phải êm mới được.',
        'Lát về lán trú mưa tôi tiện tay nướng cho bạn củ khoai nóng cầm ấm tay nhé.',
        'Ngắm hạt mưa vẽ từng vòng trên vũng nước, lòng thấy bình yên lạ.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Nào nào, tới bữa rồi! Ăn từ từ kẻo nghẹn nhé, hôm nay cỏ khô đầy ắp ăn thả ga luôn!',
          'Nắm này rải xa chút cho cả mấy đứa thích ăn riêng ngoài rìa.',
          'Tôi thích nghe tiếng nhai cỏ rào rạo, nghe mà yên bụng.',
          'Lúc cho ăn là dễ thấy nhất. Con nào ăn ít, tôi phải để ý.',
          'Có đứa ham ăn, bụng tròn vo rồi vẫn muốn thêm miếng nữa.',
          'Bạn có muốn bốc thử một nắm rắc không? Đừng vội, thả lỏng cổ tay vung nhẹ là được.',
          'Mỗi lần cho ăn tôi lại sợ đói trước, ha ha, trông ăn ngon quá mà!',
          'Đừng chen đừng chen, cứ lần lượt từng con nào, hôm nay phần nhiều, đứa nào cũng có!',
          'Ăn no rồi cứ để chúng thong thả nghỉ một lát cho khỏe.',
          'Có gió thì rải xuôi chiều gió, kẻo thức ăn bay ngược vào mắt.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi đang nghĩ, có {item} thì vui biết mấy.',
        'Nay tiện đường thì ngó giúp tôi xem có {item} nhé.',
        '{item} ấy à… Mới nghĩ tới đã thấy vui rồi.',
        'Tôi bện dây cương mà cứ mải nghĩ tới {item}, ha ha.',
        'Kể bạn nghe điều ước nhỏ của tôi nhé… {item}.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi có quà đáp lễ rồi, hôm nay nhớ qua lấy nhé.',
        'Lúc nhận quà, kể tôi nghe chuyện trồng hoa nhé?',
        'Lần này tôi tặng bạn, xem có thích không nhé.',
        'Tôi giữ quà đáp lễ cho bạn rồi, nay rảnh ghé lấy nhé.',
        'Món quà này tôi chọn mãi mới ưng ý đấy, rảnh thì qua xem thử nhé.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi à? Đi trên bờ nhớ tránh mầm non nhé.',
        'Tôi thích ngắm lá non. Hôm trước còn cuộn, hôm sau đã xòe.',
        'Sáng sớm còn đọng sương thì xuống ruộng dễ ướt giày lắm.',
        'Luống nào lớn chậm, tôi sờ đất xem có khô quá không.',
        'Thấy chóp lá ngả vàng là tôi nhìn kỹ xem vì sao.',
        'Tôi thích ngắm mầm non vươn mình đón nắng, khỏe khoắn lắm.',
        'Thấy hạt nảy mầm bao giờ chưa? Rễ trắng nhú ra trước đấy.',
        'Mép lá mà có vài vết khuyết là tôi đi tìm sâu ngay.',
        'Tôi đếm cây non hai lượt, sợ sót mầm vừa nhú.',
        'Bạn có thích tiếng đồng lúa mì xào xạc trong gió không?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Á, tặng tôi đấy à? Đợi chút nhé, tay tôi vẫn còn dính chút bùn đất.',
        'Cảm ơn nhé… Tôi thích nhất những bất ngờ thế này.',
        'Tôi cất tạm nhé, về rửa tay sạch rồi mới xem kỹ, giờ sợ làm bẩn.',
        'Nhận quà cứ như chợt thấy một bông hoa hé nở vậy.',
        'Cảm ơn bạn. Bận rộn mà được nhớ tới, thích thật đấy.',
        'Đúng ý tôi quá. Chắc bạn mất công chọn lắm nhỉ?',
        'Tôi nhận nhé. Niềm vui này còn đọng lại lâu lắm.',
        'À… vui quá thành ra chẳng biết nói gì nữa, cảm ơn bạn nhiều lắm.',
        'Cứ ngỡ hôm nay bình lặng, ai ngờ lại có bất ngờ này.',
        'Bận rộn thế mà bạn vẫn nhớ ghé thăm tôi, lòng tôi thấy ấm áp hẳn đấy.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Đúng là nó rồi, tôi nhìn thoáng qua đã nhận ra ngay, thích thật đấy.',
        'Bạn giúp tôi thực hiện cả điều ước nhỏ bé này…',
        'Đợi chút nhé, để tôi ghé gần nhìn kỹ… ôi, đúng thật là nó rồi!',
        'Chỉ nghĩ đến lúc nhận thôi tôi đã cười thầm mấy lần.',
        'Tôi… chẳng biết cảm ơn sao cho đủ, sống mũi hơi cay cay rồi này.',
        'Thì ra được như ý lại ấm lòng thế này.',
        'Vui như thấy hạt giống chờ mãi cuối cùng cũng nảy mầm.',
        'Cảm ơn bạn nhé, cả vụ này hôm nay chắc chắn là ngày tôi vui nhất.',
        'Tôi còn định xong việc sẽ thong thả tự đi tìm cơ…',
        'Nhận được món mình thích, tim tôi đập nhanh hẳn lên.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi có quà đáp lễ rồi. Hôm nay rảnh nhớ ghé nhé.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận rồi à? Mong bạn cũng thích món quà này nhé.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Qua bờ ruộng, tôi cứ muốn dừng xem có mầm nào mới nhú không.',
        'Bạn để ý không? Gió qua bông lúa xào xạc, qua tán lá lại rào rào.',
        'Tôi thích ngắm màu đất khi đi dạo, chỗ đậm chỗ nhạt, thú vị lắm.',
        'Vừa nãy có chú bọ rùa đỏ đậu nhẹ lên tay áo tôi, thấy dễ thương quá nên chẳng nỡ đuổi.',
        'Khi mây mỏng che nắng, lá non như được phủ một lớp lụa vậy.',
        'Tôi ngắm rêu cả buổi cũng được. Nhìn gần cứ như một khu rừng tí hon.',
        'Ta đi chậm thôi nhé, biết đâu ven đường có hoa nhỏ vừa nở.',
        'Tôi hay lật mặt dưới lá xem, trứng sâu ẩn ở đó khó thấy lắm.',
        'Tôi cứ nghĩ, nếu có đất trống, bạn thích trồng gì nhất nhỉ?',
        'Bạn cũng thích thong thả dạo quanh sân thế này à? Yên ắng nhẹ nhàng, thích thật đấy.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi… Mưa thấm đẫm đất thì cây non được uống no đấy.',
        'Mũ áo mưa này hơi rộng so với tôi, cứ tuột xuống trán che khuất làm khó nhìn ruộng quá.',
        'Bạn thử lắng nghe nhé, tiếng mưa rơi trên lá và rơi xuống đất nghe khác hẳn nhau đấy.',
        'Trời mưa tôi hay lo cho chỗ đất trũng, sợ đọng nước ngập rễ.',
        'Sau trận mưa thấm đất, tôi cứ mong thấy mầm non nhú lên.',
        'Ôi… giày giẫm bùn ướt hết rồi, nhưng không sao đâu, đất ngoài ruộng cũng đang ẩm mịn mà.',
        'Trời mưa đôi khi giun ngoi lên thở, đi khéo kẻo giẫm nhé.',
        'Mưa nhỏ thì nước từ từ thấm vào đất, tới tận rễ con.',
        'Tôi thích ngắm lá cây sau mưa, xanh mướt và bóng lên.',
        'Ruộng đồng ngày mưa thoảng hương thơm mát dịu, ngửi cứ y như mùi đất mới vừa xới lên.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tưới cây nhớ rót từ từ sát gốc nhé, đừng tưới thẳng lên mấy chiếc lá non đấy.',
          'Phải nghiêng bình rót thật chậm rãi, như vậy đất mới thong thả thấm đều từng chút một.',
          'Trước khi tưới tôi sờ đất, chỗ nào mau khô thì để ý thêm chút.',
          'Tôi thích nhất lúc tưới xong, lá héo từ từ ngẩng lên.',
          'Một bình tưới được bao xa à? Còn tùy đất khô đến đâu nữa.',
          'Nước trong bình róc rách như đang trò chuyện với cây non nhỉ?',
          'Tiếng nước thấm dần vào đất khẽ lắm luôn, phải ngồi xổm ghé sát lại mới nghe thấy đấy.',
          'Thấy lá rũ thì sờ đất trước, thiếu nước thật hẵng tưới thêm nhé.',
          'Bạn cũng muốn tưới thử không? Hạ thấp vòi xuống nhé, dòng nước nhẹ thôi kẻo ngã cây non.',
          'Tôi thích ngắm đất sẫm màu dần khi nước thấm xuống.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Nhắc mới nhớ, có {item} thì vui biết mấy.',
        'Nghĩ mãi… tôi vẫn thích {item} đấy.',
        'Nhận được {item} chắc vui như thấy hoa nở vậy.',
        'Đừng cười nhé, tôi đang mong có {item}.',
        'Cây non mong mưa, còn tôi… tôi mong có {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ đây, nhận luôn kẻo mất công đi hai lần.',
        'Tôi để phần quà đáp lễ rồi, nay đừng quên lấy nhé.',
        'Nay tiện ghé nhận quà đáp lễ, đỡ mất công đi riêng.',
        'Nhận mãi sao được, tôi cũng đáp lễ bạn một món đây, cầm lấy đi!',
        'Quà tôi gói ghém gọn cả rồi, lúc nào rảnh ghé qua lấy nhé.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Xuống ruộng coi chừng giẫm cây non, phí lắm.',
        'Cán cuốc lại lỏng, quấn chặt hai vòng dây gai là dùng tiếp được!',
        'Có lần lỡ vãi hạt xuống rãnh, tiếc quá tôi nhặt mãi!',
        'Mua giỏ mới phí tiền! Giỏ cũ vá lại nan vẫn dùng tốt ba năm nữa!',
        'Tay áo bung chỉ thì khâu sớm, kẻo rách to thêm.',
        'Bao hạt này tôi tự để từ năm ngoái, tốt gấp mấy lần hạt mua đấy!',
        'Ừ, ngồi đi, có việc thì nói thẳng, rảnh thì ngồi chơi cũng được.',
        'Vải cũ tôi chẳng nỡ vứt. Giặt đi còn lau cuốc được.',
        'Bao hạt để trong nhà, đỡ chạy đi cất lúc đổ mưa.',
        'Ăn bánh bao tôi tiếc cả vụn. Trồng lúa vất vả lắm!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Mang cho tôi à? Không tốn kém chứ? Vậy tôi nhận.',
        'Ối chà, còn phiền bạn nhớ tới tôi nữa, cảm ơn bạn nhiều lắm nhé!',
        'Tôi vốn quý đồ, quà bạn tặng lại càng phải quý.',
        'Yên tâm, bạn chọn cho tôi, sao tôi nỡ phí.',
        'Một hạt giống tôi còn tiếc, huống chi món quà này!',
        'Lo cho tôi làm gì… Nói thế thôi chứ tôi vui lắm!',
        'Đồ thực tế hợp dùng lắm, thế tôi không khách sáo nữa, nhận nhé!',
        'Cảm ơn nhé! Tôi vụng ăn nói, nhưng tấm lòng của bạn tôi nhớ kỹ đấy.',
        'Bạn chọn còn hợp ý tôi hơn tôi tự đi chợ đấy.',
        'Tôi nhận nhé! Hôm nào cần, tôi lựa hạt giống cho.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món này… tôi ra chợ ngắm mấy lần rồi mà cứ tiếc tiền chẳng dám mua!',
        'Ôi, đúng món tôi mong đây rồi! Đáng công chờ quá!',
        'Ừm… ôi, tốt thật đấy! Cảm ơn bạn nhiều lắm, ân tình này tôi nhớ kỹ!',
        'Tôi còn đang nhẩm tính, bạn đã mang tới rồi!',
        'Không tốn kém chứ? Tôi chẳng nỡ để bạn tốn thêm đâu.',
        'Tôi lo tiết kiệm, còn bạn nhớ cả điều tôi ước.',
        'Đắn đo mãi chẳng nỡ mua cho mình. Cảm ơn bạn nhé!',
        'Hì hì… chẳng giấu gì bạn, hôm nay nhận được món này tôi vui lắm luôn!',
        'Thế là khỏi phải canh cánh nghĩ mãi nữa rồi, cảm ơn bạn nhiều lắm!',
        'Quà hợp ý thế này, tôi không để phí chút nào đâu!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ tôi vẫn để gọn ở chỗ tôi đấy, rảnh thì mau qua lấy nhé.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cất kỹ đấy, đi đường đừng đánh mất nhé!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi đâu tôi cũng nhìn xuống, nhỡ có hạt giống rơi trên đường thì sao?',
        'Gạch cũ nguyên viên kê giỏ hạt, vỡ thì lót đường. Đều có ích cả!',
        'Đừng phí phân cừu, ủ kỹ thì tốt ruộng lắm!',
        'Rong vớt lúc dọn ao cũng ủ được, tiết kiệm khối tiền phân!',
        'Có nắng thêm chút gió thì phơi hạt giống nhàn hẳn.',
        'Dây gai ngắn cũng đừng bỏ, buộc hàng rào vừa khéo!',
        'Gom sỏi lại lấp ổ gà, quét xuống rãnh phí lắm!',
        'Tôi vừa đi vừa tính, còn góc đất nào trồng thêm được một luống nhỉ?',
        'Dây giày tuột thì buộc ngay, giẫm đứt lại tốn tiền mua.',
        'Hôm nào nắng to tôi hay trải hạt giống lên chiếu cũ phơi.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa thế này tốt lắm! Trời tưới ruộng giúp, đỡ cho tôi gánh nước muốn còng lưng.',
        'Chiếc áo mưa tôi mặc là may từ bao tải cũ đấy, trông xấu chứ che mưa bền bỉ lắm nhé!',
        'Mưa sợ nhất hạt bị ẩm, cất bao hạt trong nhà mới yên bụng.',
        'Dưới hiên tôi xếp sẵn thùng hứng nước mưa rồi, mai tưới rau đỡ tốn nước giếng!',
        'Mưa không xuống ruộng được thì sửa từng cái cuốc cũ cũng hay.',
        'Mưa mà thấm đất thì đỡ công gánh nước tưới rồi.',
        'Đi đứng nhìn đường đừng giẫm vũng bùn nhé, bẩn giày lát về giặt lại tốn thêm nước đấy!',
        'Mưa là tôi lo miệng rãnh bị tắc, ngập hỏng cây non thì tiếc lắm.',
        'Không có áo mưa thì che tạm bằng vải dầu, ướt sũng khó chịu lắm.',
        'Tạnh mưa nhớ xem đất, mềm mà không dính cuốc thì xới nhẹ nhất!',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tưới cây là phải tưới trúng ngay gốc rễ đấy, một giọt nước cũng không được để phí!',
          'Đừng thấy nước giếng miễn phí mà xài sang, mạch nước quý lắm, phải dùng dè thôi!',
          'Đất sẫm màu thì ngừng tay, đừng đổ cả bình vào một chỗ.',
          'Tưới nước phải biết chừng mực nhé, quá tay dễ úng thối rễ, ít quá lại thành công cốc!',
          'Đợt trước đáy bình cũ thủng lỗ kim, tôi lấy sáp ong bịt kín lại, giờ vẫn dùng phà phà!',
          'Bạn đứng xích sang bên chút nhé, đứng sát vòi quá bắn ướt giày tất chẳng đáng đâu.',
          'Tiện tay tôi tưới luôn hàng ngoài rìa, đỡ đi thêm một chuyến!',
          'Thấy cây non vươn khỏe, công sớm hôm tưới cũng đáng!',
          'Ối lỡ tay đổ mấy giọt ra lối bờ rồi! …Phí mất ngụm nước ngon, tiếc đứt ruột.',
          'Tưới hết bình này là ngồi nghỉ lấy hơi được rồi.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật, nay tôi mong có {item} lắm.',
        '{item}… Tôi vẫn mong có, mà chẳng nỡ bỏ tiền mua.',
        'Nay tiện đường, bạn ngó giúp tôi xem có {item} không?',
        'Nghĩ đi nghĩ lại, tôi vẫn thích {item}.',
        '{item}… Có dư thì chia tôi chút là được.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Tôi có để phần quà đáp lễ cho bạn, lại lấy nhé.',
        'Ừm, có món đồ muốn đưa bạn, lại gần chút nhé.',
        'Tôi có quà đáp lễ rồi. Nhớ lấy nhé.',
        '…Tôi chuẩn bị quà đáp lễ rồi, bạn nhận lấy nhé.',
        'Tôi đang chờ bạn đấy, quà đáp lễ còn chưa đưa mà.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Ừm, bạn tới rồi à.',
        '…Trước khi vào hầm, tôi luôn xem đèn có sáng không.',
        'Đi tuần đường hầm một lượt tôi mới yên tâm.',
        '…Gặp bạn vui thật.',
        'Đôi khi nghe tiếng nước khe khẽ trong vách đá đấy.',
        'Vào hầm nhớ cài chặt quai mũ nhé.',
        '…Lắng nghe kỹ thì đá cũng như đang khẽ vang đấy.',
        'Mệt thì ngồi nghỉ một lát đi nhé, đừng vội.',
        '…Thay bấc xong đèn sáng hẳn lên.',
        'Nếu dính bụi mỏ… bạn dùng khăn tay của tôi nhé.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…Món này tặng tôi à? Cảm ơn bạn nhé.',
        '…Ừm, cảm ơn bạn, tôi thích lắm đấy.',
        'Vậy tôi cẩn thận nhận nhé, cảm ơn bạn.',
        '…Thích thật đấy, cảm ơn bạn đã nhớ tới tôi.',
        '…Ừm, tôi nhớ tấm lòng của bạn.',
        '…Bạn chọn đấy à? Tôi thích lắm.',
        'Cảm ơn bạn… ý tôi là, tôi vui thật đấy.',
        '…Tôi sẽ cất giữ thật kỹ, bạn yên tâm nhé.',
        'Ừm, ấm lòng thật. Cảm ơn bạn.',
        'Cảm ơn nhé… lần sau tôi dẫn bạn xem tinh thể phát sáng.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Á! Không ngờ lại đúng là món này đấy.',
        'Chính là nó… món tôi vẫn luôn nghĩ tới đấy.',
        '…Bạn nhớ điều ước của tôi à? Cảm ơn nhé.',
        'Món này tôi đã mong lâu lắm rồi… vui thật đấy.',
        '…Cho tôi ngắm thêm chút nhé. Thích thật.',
        '…Cảm ơn bạn, thật sự cảm ơn bạn nhiều lắm.',
        '…Để tôi nhìn lại. Ừm, đúng rồi.',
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
        '…Tôi thích sưởi nắng. Ấm lắm.',
        'Tôi thích gió ngoài hầm mơn man trên má.',
        '…Xe goòng chạy êm là tôi yên tâm.',
        'Tiếng sóng xa xa hơi giống tiếng vọng trong hầm.',
        'Cừu con nghiêng đầu nhìn người ta dễ thương nhỉ.',
        '…Hiếm khi ra ngoài thong thả dạo một lát, thấy nhẹ lòng hơn hẳn.',
        'Từ chỗ tối ra sáng, tôi hay nheo mắt một lát.',
        'Tôi thích nhìn bóng mây chao nhẹ trên mặt nước.',
        'Bạn cũng ra tản bộ à? …Vậy mình đi chậm cùng nhau một lát nhé.',
        '…Cỏ mềm hơn nền đá trong hầm, bước chân êm lắm.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Mưa rồi. Nghe rõ từng giọt.',
        'Vành mũ áo mưa cứ nhỏ nước tí tách mãi thôi.',
        'Mưa rồi, mong nước đừng đọng ở cửa hầm.',
        '…Lặng lẽ nghe tiếng hạt mưa rơi cũng thấy hay lắm đấy.',
        'Đường đá dính mưa trơn lắm, bạn bước chậm thôi nhé.',
        'Đèn mỏ tôi đã đậy chụp cẩn thận rồi, không sợ nước vào đâu.',
        '…Ngắm nước mưa chảy xuôi theo sườn dốc, thấy yên bình thật đấy.',
        '…Không có áo mưa thì tìm chỗ trú nhé.',
        '…Trời mưa, nhớ lau khô đế giày trước khi vào hầm.',
        '…Tôi lỡ giẫm phải vũng nước rồi, mát lạnh luôn.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Hôm nay tôi mong có {item}.',
        'Gần đây tôi thích {item}.',
        '…Có {item} thì vui nhỉ.',
        '…Nghĩ mãi bên đèn, tôi vẫn mong có {item}.',
        '…À, rảnh thì để mắt tìm {item} giúp tôi nhé?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi, hôm nay nhớ qua lấy.',
        'Tôi có quà đáp lễ cho bạn. Rảnh thì ghé nhé.',
        'Quà đáp lễ chuẩn bị xong rồi, hôm nay ghé lấy nhé.',
        'Có qua có lại mà, tôi cũng có quà cho bạn, ghé đây tôi trao tận tay.',
        'Nhắc bạn một việc, còn quà đáp lễ chưa lấy đấy.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Vào hầm nhớ đội mũ bảo hộ cho chắc.',
        'Hầm thấm nước phải chặn lại kiểm tra, đừng cố vào.',
        'Nhớ kiểm tra dầu trước, đợi đèn mờ thì muộn rồi.',
        'Dùng xong cất dụng cụ đúng chỗ cho người sau dễ lấy.',
        'Mối nối ray hơi lỏng cũng phải sửa rồi mới chạy xe.',
        'Lúc gió mạnh đừng đứng lâu ở cửa hầm, dễ nhiễm lạnh.',
        'Một xe chở bao nhiêu quặng, cân mới biết chính xác.',
        'Tôi đi tuần về cũng phải nghỉ. Bạn mệt thì ngồi đi.',
        'Dạo này ngủ ngon không? Buồn ngủ đừng cố thức nhé.',
        'Kính đèn nứt chút cũng phải thay, đừng dùng tạm.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Mang cho tôi à? Cảm ơn nhé, đợi tôi treo chắc chiếc đèn này lên đã.',
        'Tôi nhận nhé. Bạn khéo chọn quà, tôi thích lắm.',
        'Cảm ơn! Có chuyện vui, bước chân cũng khỏe hẳn.',
        'Không ngờ bạn lại nhớ mang quà tặng tôi… thật sự cảm ơn bạn nhiều.',
        'Tôi nhận tấm lòng của bạn. Bạn chu đáo quá.',
        'Lần sau đừng tốn kém thế nhé, nhưng nói thật lòng là tôi rất thích.',
        'Cảm ơn, tôi nhận rồi. Hiếm khi bất ngờ thế này.',
        'Ừ, món này hợp tính tôi lắm, mắt chọn đồ của bạn khá thật đấy.',
        'Thế tôi yên tâm nhận nhé, lần sau bạn xuống hầm sâu tôi đi cùng.',
        'Cảm ơn nhé, suốt ngày lúi húi trong mỏ, hiếm ai nhớ tới tôi thế này.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ừ, đúng món tôi mong. Bạn vất vả rồi.',
        'Đúng món tôi mong. Ừ, hôm nay thấy yên lòng quá.',
        'Đợi tôi một chút nhé, để tôi bình tĩnh lại đã… rồi, mừng thật đấy.',
        'Thường tôi ít cười tươi thế này lắm, nhưng hôm nay đúng là ngoại lệ.',
        'Đúng hệt như tôi vẫn mong. Tốt quá.',
        'Bạn chọn riêng cho tôi đấy à? Cảm ơn nhiều nhé.',
        '…Bạn còn nhớ cả điều tôi ước, cảm ơn nhiều nhé.',
        'Lần tới đi tuần, nhớ chuyện này chắc tôi lại cười.',
        'Quen kiểm tra hai lần rồi… Ừ, đúng nó đây!',
        'Nói thật nhé, nhận được món này tôi mừng chỉ muốn bật cười thôi.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi. Hôm nay tiện đường ghé lấy nhé.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Rồi, trao tận tay bạn rồi nhé, cầm cho chắc tay vào đấy.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra khỏi hầm gặp nắng gắt thì chờ mắt quen sáng rồi hãy đi.',
        'Xe đầy quặng về, tôi xem xe dừng hẳn chưa rồi mới xem quặng.',
        'Đi đường nhớ nhìn dưới chân đấy, đừng chỉ ngước lên trời, trong sân cũng có chỗ lồi lõm.',
        'Tôi thích gió biển, khác hẳn luồng gió lùa trong hầm.',
        'Đi đâu tôi cũng để ý mối nối, cả hàng rào gỗ cũng thế.',
        'Mấy việc đồng áng ngoài mỏ tôi không rành lắm, nhưng đứng xem mọi người làm cũng thú vị.',
        'Xếp hàng trong kho cũng như ở mỏ, phải chừa lối đi.',
        'Ngoài trời sáng mấy, tôi cũng kiểm tra đèn trước khi vào hầm.',
        'Bạn cũng ra đi dạo à? Tốt đấy, nhưng tản bộ đừng đi sâu vào phía cửa mỏ nhé.',
        'Đất trên bờ ruộng khác nền đá trong hầm, bước cho vững nhé.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, phải tự xem rãnh thoát nước ở cửa hầm có thông không.',
        'Chiếc áo mưa này vải dày dặn lắm, mỏ phát đồng loạt đấy, mưa to mấy cũng chẳng thấm.',
        'Mưa làm ray trơn, kiểm tra đường ray nhớ xem cả mối nối.',
        'Bạn đi dạo tuyệt đối đừng tới gần cửa mỏ nhé, trời mưa đá vụn ngấm nước dễ lăn xuống.',
        'Đèn lồng tôi lắp sẵn chụp chắn mưa rồi, gió mạnh mưa to thế nào cũng chẳng tắt được.',
        'Tiếng mưa nghe trong hầm thì trầm đục, bước ra ngoài này nghe lại giòn tan hẳn nhỉ.',
        'Gặp vũng nước đừng đi tắt qua, ai biết dưới đó có hố không.',
        'Tạnh mưa cũng phải xem lại cửa hầm. Nước thoát hết mới yên tâm.',
        'Nếu mặc áo mưa, nhớ chỉnh cổ áo kẻo nước chảy vào cổ.',
        'Trời mưa tôi thích đi tuần cùng người khác để còn trông chừng nhau.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay tôi mong có {item}. Rảnh hẵng tìm nhé.',
        'Nhân tiện, dạo này tôi đang tìm {item}.',
        'Nhận được {item} thì hôm nay trọn vẹn rồi.',
        'Hễ rảnh là tôi nghĩ đến {item}. Chắc tôi mong lắm.',
        'Kiểm tra đèn cũng nghĩ tới {item}. Chắc tôi mong lắm.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Qua nhận quà đáp lễ nào! Lần này tôi chọn khéo lắm!',
        'Quà đáp lễ chọn xong rồi, mau lại lấy đi, cấm bảo không thích nhé!',
        'Đến lượt tôi đáp lễ! Xem tôi chọn có thắng bạn không?',
        'Ê, đứng lại khoan đi vội nào, quà đáp lễ của tôi bạn còn chưa lấy!',
        'Mau nhận quà! Thi hét với hải âu tôi còn ít tốn sức hơn!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Đố bạn tôi kéo liền được mấy mẻ lưới?',
        'Thi nhìn đuôi đoán cá, ai nhanh hơn nào?',
        'Kéo lưới cứ để tôi! Lưới càng nặng tôi càng hăng!',
        'Thi câu với bác ngư dân phía đông, hễ thua là tôi đòi đấu lại!',
        'Sóng to đứng cho vững! Rơi xuống biển, bơi nhanh cũng thua!',
        'Kéo lưới khỏe tay lắm, dám vật tay với tôi không?',
        'Cần người kéo dây neo thì ai giúp nào? Bạn dám thử không?',
        'Ao nước ngọt hay lồng biển, tôi đều nuôi cá béo tốt!',
        'Dám thi bơi hai vòng không? Một vòng tôi chưa đã!',
        'Ai buộc thuyền lệch ở bến là tôi nhận ra ngay!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng riêng tôi à? Sảng khoái! Thế tôi chẳng khách sáo, nhận luôn!',
        'Haha, chẳng ngờ bạn cũng có tay chọn đồ phết nhỉ, hợp tính tôi lắm!',
        'Cảm ơn! Ván tặng quà này bạn thắng, lần sau tôi nhất định gỡ lại!',
        'Chà, quà hay quá! Phải khen bạn với chị em ở bến!',
        'Này, bạn tặng bất ngờ quá làm tôi chẳng biết đáp lại sao luôn đấy!',
        'Nhận ngay! Lần sau thi chọn quà tôi phải trổ tài rồi!',
        'Được đấy, mắt chọn đồ của bạn đúng là tinh tường, tôi phục luôn!',
        'Cảm ơn! Kéo lưới chẳng đã bằng nhận quà, ha ha!',
        'Bạn chu đáo thế làm tôi muốn ngại rồi… hì hì lừa bạn đấy, haha!',
        'Ổn áp quá, quá đã luôn, món quà này tôi thích tận đáy lòng đấy!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa đúng là nó rồi! Rốt cuộc bạn tìm đâu ra cho tôi thế hả?!',
        'Hahaha! Lần này tôi phục sát đất chịu thua bạn, bạn tìm thấy trước!',
        'Để tôi hét một tiếng… Đã quá! Bên kia biển nghe thấy chứ?',
        'Tôi còn mải mong, bạn đã mang tới thật! Nhanh ghê!',
        'Thôi chịu thua đấy, khoản chọn quà tặng quà bạn hơn tôi thật rồi!',
        'Mừng rơm rớm mắt, lần này hết đổ tại gió biển rồi!',
        'Bạn nhớ kỹ điều tôi ước thật! Cảm ơn bạn thật to nào!',
        'Đã quá! Bữa sau ở bến tôi khao, cấm giành nhé!',
        'Tôi phải kể cho cả bến biết bạn khéo chọn quà thế nào!',
        'Cảm ơn bạn nhiều lắm! …Hì, lần này tôi đúng là cạn sạch lời luôn!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đang ở chỗ tôi nè, mau chạy qua lấy đi!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm cho chắc nhé! Thích thì cứ khen to lên nào, haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi bộ tôi cũng muốn thi! Ai đi hết một vòng trang trại trước?',
        'Tôi mê ngắm sóng nối nhau xô bờ, nhìn là thấy hăng!',
        'Nãy con mòng biển gan lì đòi cướp bánh tôi, bị tôi lườm phát chạy mất dép, haha!',
        'Đặt tên cho cá thì con to nhất phải là Đại Ca, oai chưa!',
        'Cừu có bốn chân, chạy thi thắng tôi được không? Chưa chắc nhé!',
        'Hôm nào biển lặng, tôi phải bơi một vòng cho đã!',
        'Bạn đi chậm để nghĩ à? Tôi càng đi nhanh càng lắm ý hay!',
        'Xe goòng mà đòi đua thì vác cả sọt cá tôi cũng nhận lời!',
        'Khắp cả trang trại này giọng tôi là vang nhất đấy, ai không phục cứ nhào vô thi thử nào!',
        'Ngửi thấy vị mặn của gió biển là tôi muốn nhảy lên tàu cầm lái!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Thi mặc áo mưa tôi cũng chẳng thua! Xỏ tay, cài nút, xong ngay!',
        'Tôi từng vượt bão ngoài khơi, mưa này dọa sao nổi tôi!',
        'Thi đi một vòng dưới mưa xem giày ai ít dính bùn hơn nào!',
        'Mưa cũng chẳng làm khó được tôi. Cá quẫy chỗ nào tôi biết ngay!',
        'Hạt mưa quất xuống mặt biển rào rào kìa, nghe thử xem, cứ như đang vỗ tay cổ vũ mình ấy!',
        'Hễ mưa là tôi tự kiểm tra dây neo, nút buộc phải chắc!',
        'Ai bảo đi biển là thích dầm mưa? Tôi chẳng thi ướt với cá đâu!',
        'Mưa không ra khơi được thì tôi rủ người thi thắt nút, rảnh sao nổi!',
        'Mưa thế này vẫn muốn thi hét à? Tôi át cả tiếng mưa đấy!',
        'Tạnh mưa thi nhặt vỏ sò nhé? Lần này tôi không nhường đâu!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Tới bữa rồi! Mấy nhóc bơi nhanh lên, xem đứa nào giành được miếng đầu tiên nhé!',
          'Đứa nào đớp miếng đầu tiên, tôi phong hạng nhất luôn!',
          'Xem cho kỹ tôi ném một nắm ra xa này—hà, chắc chắn nắm tôi quăng là bay xa nhất rồi!',
          'Bơi chậm cũng đừng lo, tôi để phần cho mấy đứa phía sau rồi!',
          'Cá tranh ăn còn nhộn nhịp hơn bến lúc họp chợ sáng!',
          'Bạn có muốn bốc một nắm rắc không? Thi xem bên chân ai cá bu lại đông hơn nào!',
          'Ăn mạnh vào ăn mạnh vào nhé, nuôi các ngươi béo tròn mập mạp tôi mới nở mày nở mặt chứ!',
          'Quẫy đuôi bắn nước đầy mặt tôi cũng chẳng được thêm đâu!',
          'Đừng đổ hết thức ăn cùng lúc, chừa một nắm cho mấy đứa nhát.',
          'Tôi thích cái đà cá lao vào tranh ăn, hệt như tôi lúc thi đấu!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Nhìn kỹ nhé, phao chìm hẳn mới tính! Lắc lư chẳng lừa được tôi!',
          'Câu cá tôi chẳng ngán ai, thi xem ai câu được trước nào!',
          'Suỵt, khẽ thôi, biết đâu cá lớn đang đến gần lưỡi câu!',
          'Gió biển có thổi xiên cả dây tôi vẫn giữ vững cần, xem nhé!',
          'Chờ cá cắn còn sốt ruột hơn chờ người. Cắn đi nào!',
          'Kiếm cần thi câu cá lớn đi! Ai thua đãi cơm nhé?',
          'Hừ, hụt lần này thì lần sau nhất định tôi gỡ lại!',
          'Câu được cá lớn thì giữ xô giúp tôi, đừng đứng xem thôi nhé!',
          'Lần này tôi lựa kỹ cả mồi, phải thắng lớn mới được!',
          'Cá còn kiên nhẫn hơn tôi à? Để xem ai thắng cuối cùng!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay tôi nhắm {item} rồi. Ai tìm ra trước thì thắng!',
        'Thi tìm {item} không? Tôi mong lắm đấy!',
        'Thi ước tôi cũng chẳng thua! Nghe đây, tôi thích {item}!',
        'Nhận được {item} còn đã hơn kéo cả lưới đầy cá!',
        'Tôi mải nghĩ tới {item}, quên cả chuyện thi đấu rồi!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Nay chờ bạn lấy quà đáp lễ còn sốt ruột hơn chờ cá cắn!',
        'Mau nhận quà đáp lễ kẻo tôi lỡ miệng kể với bạn thuyền!',
        'Tôi nhớ quà đáp lễ, hôm nay bạn nhớ đến lấy nhé!',
        'Quà đáp lễ riêng cho bạn đấy, yên tâm, nó chẳng cắn đâu!',
        'Quà đáp lễ chờ bạn đến sắp thành thủy thủ già rồi đấy!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Tôi với cá thi lười, bạn cược ai thắng?',
        'Cược bạn có đến không, tôi chọn có. Ha, thắng rồi!',
        'Mái chèo mà biết nói, hẳn nó đòi nghỉ trước tiên!',
        'Có lần chèo ngược gió mãi, ngoảnh lại bờ vẫn sát bên!',
        'Bạn thuyền vá buồm giỏi, chẳng ai chịu vá tất hộ tôi!',
        'Kể bạn chuyện cười mới nhé… Ơ, sao tôi nghe cũng quen?',
        'Có lần dây câu trĩu xuống, mừng quá! Kéo lên cả búi rong.',
        'Học thắt nút thủy thủ không? Lỡ thắt chết thì cùng gỡ nhé!',
        'Bạn thuyền chia bánh đôi. Tôi thích nửa lớn hơn, ha!',
        'Đố bạn chỗ nào rám nhất? Mu bàn tay! Chèo thì trốn sao được!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? May ghê, chưa thả lưới đã có thu hoạch!',
        'Cảm ơn nhé! Nói thật, tôi cứ chịu thua trước người tốt với mình đấy.',
        'Để tôi gác mái chèo đã, đón hai tay thế này mới gọi là thành tâm!',
        'Này, xịn đấy! Hơn đứt chiếc ủng rách tuần trước tôi câu từ biển!',
        'Cảm ơn bạn nhé, lần này nói nghiêm túc, không đùa đâu… thật luôn.',
        'Nhận nhé! Lần tới nghĩ đến là chèo nhẹ tay hẳn.',
        'Phải khoe với bạn thuyền món quà tuyệt thế này mới được!',
        'Ha, cứ tưởng bạn mượn mái chèo, ai ngờ lại tặng quà!',
        'Thế tôi không khách sáo nữa, nhận nhé, thật sự cảm ơn bạn nhiều lắm!',
        'Lại nợ bạn nồi canh cá tươi rồi, ghi sổ nhé, rảnh qua ăn liền!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi, đúng nó rồi! Bạn kiếm ở đâu hay thế?',
        'Ối giời ơi, bạn làm quả này khiến tôi cứng họng chẳng biết nói sao.',
        'Lạ ghê, thường tôi dẻo miệng lắm mà, nay mừng quá lại nói lắp…',
        'Món này tôi nhắc hoài đến mức anh em trên thuyền phát chán luôn đấy!',
        'Mau cho tôi ghé sát xem nào… ối giời, đúng món tôi hằng ao ước!',
        'Lần sau tôi đãi canh cá! Có mặt ở bến là có phần!',
        'Định làm tôi khóc à? Hết đổ tại gió biển rồi.',
        'Mang vận may này ra khơi, biết đâu câu được cá lớn!',
        'Thôi không đùa nữa, tôi thật lòng cảm ơn bạn nhiều lắm.',
        'Tôi vui đến nỗi chèo thuyền chắc thành vòng tròn mất!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay nhớ ghé lấy nhé.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận chắc rồi chứ? Lòng tôi cũng cập bến rồi!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Lên bờ đi dạo cũng hay. Trên thuyền toàn tập tay, chân sắp kêu rồi.',
        'Cừu con nheo mắt ngẩn ngơ y hệt bạn thuyền nghe tôi kể chuyện cười!',
        'Biển lặng như cái bánh rán khổng lồ vừa ra lò, thèm cắn một miếng!',
        'Giá chuyện cười tôi kể cũng vang như xe goòng thì bạn thuyền sướng rồi!',
        'Đi dạo thong thả trên mặt đất thế này vững chân hơn hẳn trên boong thuyền lắc lư, haha!',
        'Cá nhìn tôi cứ như tôi nợ tiền chúng ấy!',
        'Vừa nảy ra chuyện cười hay lắm, tiếc là chưa nghĩ ra đoạn kết, để lần sau nhé!',
        'Đi mà lơ đãng là tôi rẽ về biển, chuẩn hơn la bàn!',
        'Tôi thích vá lưới dưới nắng. Vá một hồi là cần người đánh thức.',
        'Hai con hải âu mà cãi nhau thì tôi can à? Thôi, sợ thua lắm!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Cá ngâm dưới nước, tôi dạo trong mưa. Tính là cùng bơi không nhỉ?',
        'Áo mưa này tôi mượn tạm bạn thuyền đấy, nồng mùi cá mặn lắm, bạn đừng đứng sát quá nhé!',
        'Mưa chẳng ra khơi được, anh em chắc chui hết xuống khoang đánh bài tán phét rồi.',
        'Ối, mũ áo mưa bị rỉ nước rồi, thấm vào trong làm cổ áo tôi cũng đang mưa phùn!',
        'Mưa gõ ván thuyền nghe như có người rải đậu lên ấy.',
        'Thấy vũng nước là tôi đi vòng, ngoài biển lội đủ rồi!',
        'Mưa là tôi ngó kỹ dây neo, kẻo thuyền lén đi dạo một mình!',
        'Mưa hợp kể chuyện nhạt lắm. Chẳng ai cười thì đổ tại mưa át tiếng!',
        'Không mang ô thì đừng trông áo mưa của tôi che được hai người, ha!',
        'Tạnh mưa mình ra biển nhặt vỏ sò nhé, khe đá nào nhiều nhất tôi rành lắm!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Tới bữa rồi tới bữa rồi! Cả bầy xếp hàng ngoan nhé, cấm cậy mình béo mà chen ngang đấy!',
          'Đớp trước rồi nhường đứa sau nào, ở đây đâu cần xếp hàng mua vé!',
          'Rải khéo nắm thức ăn này, mặt nước sôi lên như nồi nước ấy!',
          'Cá há miệng chờ ăn y như bạn thuyền nghe chuông báo cơm!',
          'Nuốt chậm thôi, nghẹn thì tôi đâu xuống nước vỗ lưng được!',
          'Nói thật nhé, mẻ mồi mới này nãy tôi đích thân nếm thử… hì hì đùa đấy, ai lại nếm thật!',
          'Đứa nào nhát núp trong góc thì tôi rải thêm bên ấy, ai cũng có phần.',
          'Ngoan ăn cho no rồi lớn vùn vụt lên nhé, mai mốt thành cá lớn đừng quên người cho ăn đấy!',
          'Bạn cũng muốn thử cho cá ăn à? Đừng hạ tay sát nước quá nhé, chúng mổ tay đấy!',
          'Tôi hay hô trước khi cho ăn. Cá đến chưa biết, bạn thuyền nghe chắc!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Phao lắc tôi chưa vội mừng, biết đâu sóng trêu tôi.',
          'Chuyện câu cá ấy mà, bề ngoài là rèn kiên nhẫn, thực tế là tiện kiếm bữa tối ngon lành!',
          'Gió biển câu mất mũ tôi thì tôi lấy cần này câu lại!',
          'Lần trước câu được chiếc ủng rách, hôm nay cố câu nốt chiếc kia cho đủ đôi nhé?',
          'Suỵt—cá dưới nước tai thính lắm đấy, mình trò chuyện chịu khó hạ nhỏ giọng chút nhé.',
          'Quăng dây rồi xem ai sốt ruột trước nhé. Thường là tôi, ha!',
          'Câu cùng tôi đi, để giày xa nước nhé. Lưỡi câu này mê ủng lắm!',
          'Cần này anh em dúi cho tôi đấy, lát không câu được con nào thì đổ tại cây cần!',
          'Chờ cá cắn câu là lúc kể chuyện cười cho đỡ chán. Nghe không?',
          'Câu được con to béo thì canh cá chia bạn một nửa!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Kể bạn chuyện vui, tôi nằm mơ cũng gọi {item}… Thật đấy!',
        'Nhận được {item} chắc tôi vui đến múa cả mái chèo!',
        'Bạn thuyền sắp thuộc lòng điều tôi ước rồi. Là {item} đấy!',
        'Nghĩ đến {item} còn vui hơn giật được cá béo!',
        'Nghiêm túc một lần nhé, tôi rất muốn có {item}.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, tôi có quà đáp lễ, tới lấy mau!',
        'Quà đáp lễ xong rồi, nhận trước khi tôi bận nào!',
        'Quà đáp lễ sẵn rồi, tiện tay nhận luôn đi!',
        'Quà đáp lễ đây! Tôi chọn kỹ như đo kích thước đấy!',
        'Ê, quà đáp lễ ở đây này, đừng bắt tôi phải chạy theo dúi vào tay nhé!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Đợi tôi đo nốt thanh này… xong rồi, có việc gì nói đi!',
        'Máy kẹt thì tắt ngay! Tìm đúng lỗi rồi hãy tháo.',
        'Đo lệch hai vạch à? Làm lại ngay!',
        'Này, có việc gấp à? Cứ nói thẳng, tôi nghe đây!',
        'Thước cặp ai mượn cũng được, xong nhớ trả chỗ cũ!',
        'Bánh răng mòn thì thay! Chần chừ càng lỡ việc!',
        'Để tay xa bánh răng! Quay chậm mà kẹp nhanh lắm!',
        'Bận mấy tôi quên giờ ăn chứ đo thì chẳng quên!',
        'Đừng coi thường đai ốc, lỏng một cái là lỡ việc!',
        'Ối may quá bạn tới đúng lúc, phụ tôi một tay giữ tấm ván này với nào!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, tặng tôi đấy à? Được đấy, cảm ơn bạn nhiều nhé!',
        'Để tôi lau tay… Rồi, tôi nhận! Cảm ơn nhé!',
        'Chọn khá đấy, hợp ý tôi lắm!',
        'Cảm ơn nhiều! Vậy tôi nhận luôn nhé!',
        'Gấp mấy cũng phải cảm ơn bạn trước! Chu đáo thật!',
        'Tài thật, bạn chọn quà còn chuẩn hơn tôi đo thước!',
        'Cảm ơn nhé! Lần sau ghé tôi tiện tay chỉ bạn cách chỉnh bánh răng nha!',
        'Được rồi tôi nhận nhé, đừng đứng trơ ra đấy, lại phụ một tay đi nào!',
        'Hà, còn cất công mang quà tới nữa, khách sáo với tôi làm gì chứ!',
        'Nhận quà còn vui hơn sửa được máy cơ đấy!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng nó rồi! Chẳng lệch ý tôi chút nào!',
        'Tôi vừa nghĩ tới là bạn mang cho! Nhanh thật!',
        'Để tôi lau tay… Rồi, cuối cùng cũng được như ý!',
        'Oa tuyệt quá đi mất, món này tôi mong ngóng từ lâu lắm rồi đấy!',
        'Bạn coi điều tôi ước là việc quan trọng! Quý quá!',
        'Cho tôi vui chút đã, ha ha! Cảm ơn nhiều nhé!',
        'Cảm ơn nhiều nhé! Thế là đỡ cho tôi khỏi phải tự chạy một chuyến rồi!',
        'Haha mừng quá đến hai tay chẳng biết để đâu nữa, thích thật đấy!',
        'Được đấy, phải công nhận bạn giỏi thật, lần này tôi tâm phục khẩu phục!',
        'Đã quá! Ai hỏi bất ngờ là gì, tôi kể ngay chuyện này!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chuẩn bị xong cả rồi, mau qua lấy đi nhé!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc rồi nhé? Rồi xong, mau bắt tay vào việc tiếp theo thôi!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi không ngồi yên được, đi duỗi chân cũng muốn kiếm việc làm!',
        'Đường nào tôi cũng đo được bề ngang bằng bước chân! Thử không?',
        'Bánh xe goòng chạy lệch, nghe tiếng cộc cộc là biết ngay!',
        'Thấy khung cửa lệch là tôi ngứa tay muốn chỉnh cho thẳng!',
        'Thi đi nhanh nào! Đi dạo cũng phải cho ra trò chứ!',
        'Lâu không đụng đồ nghề là ngứa tay. Tôi mắc tật rồi à?',
        'Kho có nguyên liệu mới là tôi phải xem chất lượng đầu tiên!',
        'Có lần gió biển suýt cuốn mất bản vẽ! Từ đó tôi dùng kẹp.',
        'Tôi nhìn bờ ruộng xem thẳng không. Quen thước, thấy gì cũng muốn đo!',
        'Vừa đi vừa nói đi, đứng không làm gì!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa, cửa sổ xưởng sơ chế phải đóng cho kín, gỗ mà ẩm thì hỏng bét!',
        'Tay áo mưa này dài quá đi mất, xắn hẳn hai vòng rồi mà vẫn cứ vướng víu!',
        'Nước đọng thì xem rãnh thoát! Xem có tắc rồi đo xem đủ rộng không!',
        'Bản vẽ tôi nhét kỹ trong áo mưa rồi, mà ướt mất một góc là tôi phát cáu đấy!',
        'Ngại nhất mưa làm lỡ việc, ra ngoài phải ngó trời mấy lần!',
        'Đừng giẫm vũng nước! Biết đâu sâu quá cả mu bàn chân!',
        'Bao giờ tạnh nhỉ? Giá lấy thước đo được thì tiện quá!',
        'Mưa chẳng át nổi giọng tôi đâu! Nghe rõ chứ?',
        'Giày ướt sũng hết cả rồi, lát về thay đôi khô ráo làm tiếp, chẳng trì hoãn được!',
        'Trời mưa máy móc dễ gỉ sét nhất đấy, phải tra thêm lớp dầu mới được, nhớ rồi!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thẳng nhé, nay tôi muốn có {item}!',
        'Tôi ghi điều ước sau bản vẽ rồi! Đây, {item}!',
        '{item}! Lần này tôi nghĩ kỹ lắm rồi!',
        'Ước nhanh trước khi bận nào! Tôi muốn có {item}!',
        'Nhận được {item} còn sướng hơn đo chuẩn kích thước!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi có quà đáp lễ rồi, hôm nay rảnh ghé lấy nhé.',
        'Tôi dành quà đáp lễ cho bạn, xem có thích không nhé.',
        'Quà chuẩn bị xong cả rồi, đừng vội, cứ thong thả qua lấy nhé.',
        'Hôm nay rảnh nhớ ghé nhận quà đáp lễ nhé.',
        'Có món quà đáp lễ muốn trao cho bạn lắm, tôi vẫn đợi ở đây nhé.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Cứ ngồi chơi chút nhé, đợi tôi gõ nốt nhát cuối này đã.',
        'Ghép gỗ phải xem mối nối, còn khe nhỏ thì cứ từ từ sửa.',
        'Làm mộng đừng vội. Vừa gọt vừa thử mới khít nhé.',
        'Gỗ bị ẩm thì hong cho khô đã, mới dễ làm.',
        'Muốn học thì đừng vội, mình tập cầm chắc vồ trước đã, thả lỏng tay nhé.',
        'Lỡ sai đừng lo, xem sai chỗ nào rồi ta làm lại nhé.',
        'Bào được mài bén thì đẩy nhẹ tay hơn nhiều đấy.',
        'Tôi hay nghe tiếng gõ gỗ, đổi tiếng là dừng xem ngay.',
        'Có lần tôi làm đi làm lại cái mộng, lần ba mới ưng.',
        'Làm việc mệt thì ngồi nghỉ một lát đi nhé, tôi vừa mới pha ấm trà nóng đấy.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Cảm ơn bạn nhé, để tôi đặt cái vồ xuống trước đã.',
        'Bạn mất công chọn món quà này lắm nhỉ? Cảm ơn nhé.',
        'Cảm ơn bạn. Được bạn nhớ tới, tôi ấm lòng lắm.',
        'Bạn chọn đồ lúc nào cũng rất tinh tế chừng mực, tôi thích lắm đấy.',
        'Bạn đợi tôi một lát nhé, để tôi phủi sạch mùn cưa dính trên tay đã.',
        'Cảm ơn nhé… Tôi khéo tay hơn khéo nói.',
        'Càng nghĩ đến tấm lòng của bạn tôi càng vui đấy.',
        'Ừm, đúng là món đồ tốt thật đấy, cảm ơn bạn nhiều lắm nhé.',
        'Bạn cất công chạy qua tận đây à? Vất vả rồi, mau ngồi nghỉ chút đi.',
        'Tôi nhận nhé. Rảnh ta cùng làm món đồ chơi nhỏ nhé.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món tôi mong bấy lâu, bạn tìm được thật rồi!',
        'Món này tôi mong mãi từ lâu rồi… thật chẳng biết cảm ơn bạn sao cho đủ.',
        'Bạn đừng vội đi nhé, để tôi ghé gần ngắm nghía cho thật kỹ đã nào.',
        'Vui như cái mộng mài mãi, thử vào vừa khít ấy.',
        'Tôi còn định lúc rảnh tự chọn, thật bất ngờ.',
        'Ôi chao… mừng quá đến mức nhất thời tôi chẳng biết nói gì nữa rồi.',
        'Giờ gõ búa tôi cũng muốn ngân nga theo nhịp rồi.',
        'Bạn chọn thế nào? Rảnh kể tôi nghe từ từ nhé.',
        'Tôi sẽ luôn nhớ tấm lòng của bạn. Cảm ơn nhiều lắm.',
        'Tự tay làm được món đồ ưng ý cũng chưa vui thế này.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay rảnh ghé lấy nhé.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc tay nhé, trên đường về nhớ cẩn thận kẻo va chạm đấy.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi dạo đổi chỗ một chút, có khi lại nghĩ thông cách làm đấy.',
        'Thấy hàng rào đều tăm tắp, tôi biết người làm hẳn kiên nhẫn lắm.',
        'Bánh xe goòng lắp thế nào nhỉ? Tôi vẫn mong có dịp xem.',
        'Hễ gió biển thổi vào là gỗ dễ hút ẩm lắm, chuyện này phải nhớ cho thật kỹ mới được.',
        'Mình cứ bước thong thả thôi, có vội gì đâu nào, sân rộng thế chứ có chạy mất đâu.',
        'Thấy cành thẳng là tôi nghĩ làm cán búa có vừa tay không nhỉ?',
        'Tôi thích đi chậm từng bước, chắc chắn như lúc làm đồ vậy.',
        'Bản lề kêu cót két thì khoan thay, nhỏ hai giọt dầu thử nhé.',
        'Lúc đi dạo tôi hay nhẩm đếm từng bước chân trong bụng, đếm một hồi là lòng dịu hẳn lại.',
        'Cừu gặm rào gỗ có chọn chỗ xuôi thớ không nhỉ?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, phải che kỹ gỗ trong Xưởng sơ chế thôi.',
        'Áo mưa mới mặc lâu sẽ vừa, như búa mới càng dùng càng quen tay.',
        'Bạn lắng nghe xem nhé, tiếng mưa gõ lên gỗ và rơi trên đá nghe khác hẳn nhau đấy.',
        'Trời mưa ẩm lắm, trước khi bào phải sờ xem gỗ có ẩm không.',
        'Đi chậm thôi, đá lát mọc rêu gặp mưa lại càng trơn.',
        'Nhìn theo dòng nước mưa là biết chỗ nào thấp hơn rồi.',
        'Ngày mưa hợp ngồi xuống thong thả kể chuyện từ đầu lắm.',
        'Vạt áo mưa bị dính ướt một tẹo rồi, nhưng không sao đâu, lát về hong một lúc là khô ngay.',
        'Bạn có thấy lạnh không đấy? Chỗ tôi đang nhóm bếp nhỏ, lúc nào cũng có thể qua sưởi nhé.',
        'Gỗ ẩm dễ nở, chờ khô hẳn rồi dán keo mới chắc nhé.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nhắc tới điều ước, hôm nay tôi mong có {item} đấy.',
        '{item}… Tôi cứ nghĩ được nhận thì vui biết mấy.',
        'Lúc gõ một nhát rồi nghỉ một chút, trong đầu tôi cứ nghĩ tới {item}.',
        'Không vội đâu. Hôm nay rảnh, bạn để ý tìm {item} giúp tôi nhé?',
        'Nhắc mới nhớ nhé, hôm nay tôi muốn có {item}, chỉ đơn giản vậy thôi.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi, để tôi lau tay rồi trao bạn nhé.',
        'Tôi có chuẩn bị quà đáp lễ cho bạn đấy, qua lấy nhớ lau sạch tay trước nha.',
        'Quà đáp lễ tôi để riêng rồi, hôm nay nhớ ghé lấy nhé.',
        'Quà đáp lễ chuẩn bị cho bạn tôi để sẵn rồi nhé, rảnh thì ghé qua lấy nha.',
        'Bận dọn mấy tôi vẫn nhớ quà đáp lễ, ghé lấy nhé.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Đứng đó nói chuyện là được rồi, đừng tới sát bệ lò quá kẻo dính bụi nhé.',
        'Nãy tôi mới lau sạch mặt bàn xong, nhìn xem, bóng loáng soi gương được luôn.',
        'Tôi thích chọn nguyên liệu sạch, không lẫn tạp chất.',
        'Có bụi trên tay áo, nhớ phủi sạch ở ngoài nhé.',
        'Kính bảo hộ lại bám mờ hơi nước rồi, đợi tôi lau trong veo đã rồi nói nhé.',
        'Nước lọc còn đục thì phải kiểm tra vải lọc chứ.',
        'Ừm, bạn qua tìm tôi có chuyện gì thế? Cứ nói ra tôi nghe xem nào.',
        'Trước khi vào cửa đã rửa tay sạch chưa đấy? Rửa xong rồi thì lại xem thử nhé.',
        'Tôi thích soi nước lọc trước ánh sáng, càng trong càng ưng.',
        'Chiếc khăn này giặt mãi cũng chẳng trắng lại nổi nữa, phải thay chiếc mới thôi.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi à? Cảm ơn, để tôi lau sạch tay đã.',
        'Ừm, món đồ này tôi thích lắm đấy, cảm ơn bạn nhiều nhé.',
        'Cảm ơn nhé. Tôi mải dọn mà có người vẫn nhớ đến.',
        'Đợi tôi tháo găng… Rồi, cảm ơn bạn nhé.',
        'Bạn tự tay chọn đấy à? Mắt nhìn cũng khá đấy chứ, rất hợp ý tôi luôn.',
        'Cảm ơn bạn nhé, tôi chẳng khéo nói lời khách sáo nhưng trong lòng vui lắm.',
        'Thật dễ chịu, như vừa lau sáng kính bảo hộ vậy.',
        'Bạn chọn quà khéo đến mức tôi chẳng chê vào đâu được.',
        'Ừm… Tôi hơi kén, nhưng món này tôi thích lắm.',
        'Cảm ơn nhé, lần sau bạn ghé tôi đặc cách cho xem lúc tôi ra lò luôn nha.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đây… đây chẳng phải món tôi vẫn luôn mong ngóng bấy lâu sao!',
        'Hợp ý tôi quá. Bạn tìm ở đâu vậy?',
        'Để tôi lau tay… Ừm, giờ nhận quà được rồi.',
        'Phải ghi niềm vui này, viết thật đẹp từng nét.',
        'Bạn để tâm cả điều ước nhỏ của tôi à? Cảm ơn nhé.',
        'Đúng như tôi mong. Lần này thì chẳng chê gì được.',
        'Để tôi lau kính nhìn lại… Ừm, đúng nó rồi!',
        'Ơ, nãy tôi vừa cười à? …Thôi được rồi, chắc là vui quá không nhịn nổi đấy.',
        'Muốn bạn biết tôi vui thế nào… Nhìn ra không?',
        'Cảm ơn nhiều lắm, lâu rồi mới có chuyện vừa ý thế này.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay nhớ ghé nhận nhé.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận rồi à? Ừm, tôi yên tâm rồi.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Xưởng chế tạo sạch đến đâu cũng cần ra ngoài hít thở.',
        'Dọn sân mà sót một chiếc lá ở góc thôi tôi cũng không yên.',
        'Xe goòng mà tung bụi thì đừng đi ngay sau nó nhé.',
        'Gió biển mang theo muối, gặp gió biển là tôi lại phải lau kính.',
        'Cừu con dễ thương đấy, chỉ có điều lông dễ dính bùn.',
        'Tôi thích ao trong thấy đáy, nhìn thật dễ chịu.',
        'Giày dính bùn nhớ chùi đế trước khi bước vào nhé.',
        'Hôm nắng đẹp tôi thích phơi khăn lau thành hàng, nhìn mát mắt.',
        'Tôi chỉ ra dạo một vòng ngắn thôi, hít thở xong lại phải về xưởng thu dọn tiếp đây.',
        'Giá mà lau được đá lát đường sáng như gương thì hay nhỉ.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời đổ mưa rồi kìa, bụi bay trong không khí bị rửa sạch hết, thấy dễ chịu hẳn ra.',
        'Chiếc áo mưa này còn mới tinh đấy, tối qua tôi còn cẩn thận lau cả trong lẫn ngoài.',
        'Ôi chao, mấy giọt bùn vẫn bắn lên vạt áo mưa rồi… lát về phải lau ngay mới được.',
        'Trời mưa ẩm thấp rất dễ đọng vết nước, lát nữa bệ lò lại phải lau thêm một lượt rồi.',
        'Đừng giẫm vũng nước nhé, tôi ngại nhất bùn bắn lên người.',
        'Nước mưa trông trong đấy, tôi vẫn ngại rửa dụng cụ, lỡ lẫn bụi thì sao?',
        'Kính bảo hộ đọng đầy giọt mưa rồi này, mờ mịt chẳng nhìn rõ đường phía trước nữa.',
        'Ừm, nghe tiếng mưa rơi nhẹ nhàng yên ắng thế này, tôi cũng chẳng thấy ghét chút nào.',
        'Đế giày vẫn lỡ dính chút bùn rồi kìa, xem ra trước cửa xưởng phải đặt tấm thảm chùi chân.',
        'Đợi trận mưa này tạnh hẳn, cả khoảng sân chắc chắn sẽ sạch bóng, tôi đang chờ xem đây.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nhắc mới nhớ, hôm nay tôi mong có {item}.',
        'Tôi chép điều ước ngay ngắn rồi. Bạn xem, {item}.',
        '{item}… Nhận được thì tôi cũng hết kén chọn thôi.',
        'Lau bệ lò mà mải nghĩ tới {item}, suýt lau một chỗ ba lần.',
        'Nếu tình cờ thấy {item}, bạn để ý giúp tôi nhé?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi! Tôi chọn thì chẳng sai đâu!',
        'Nhận quà đi! Tôi chọn quà kỹ như chọn nguyên liệu!',
        'Tôi nhớ phần quà đáp lễ rồi. Hôm nay nhớ ghé lấy!',
        'Nè, quà đáp lễ dành cho bạn đây, cầm lấy đi, đảm bảo hàng chuẩn xịn!',
        'Tôi cũng chuẩn bị sẵn một phần quà đáp lễ cho bạn đấy, mau qua nhận đi!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Muốn xem cách canh lửa thì nhìn cho kỹ!',
        'Soi nước lọc hướng nào mới biết rõ độ trong?',
        'Cùng một liệu, hai mức lửa ra hai phẩm chất khác đấy!',
        'Chà, đôi găng tay này lại mài thủng mất một lỗ rồi, lát phải vá lại thôi.',
        'Hôm qua có gã ngoại đạo bảo nghề tôi toàn ăn may, hừ, biết gì mà nói chứ!',
        'Muốn học nghề thật à? Khoan vội đụng tay, đứng đây xem tôi làm ba lượt đã!',
        'Độ lửa chỉ cần lệch một ly nhỏ thôi là mùi vị luyện ra đã khác một trời rồi!',
        'Tỉ lệ bình này tôi nghiền ngẫm ròng rã nửa tháng, chỉ thiếu chút nữa là chuẩn!',
        'Nghĩ mấy hôm mới thông một chỗ khó! Muốn nghe không?',
        'Xem chất phải chọn đúng góc. Nào, tôi chỉ cho!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Ừm, nhìn qua là thấy không tệ chút nào đâu!',
        'Cảm ơn nhé, thế tôi chẳng khách sáo làm gì, xin nhận luôn đây!',
        'Ha ha, được lắm, bạn có mắt nhìn đấy!',
        'Để tôi tháo găng… Được, nhận quà rồi! Cảm ơn!',
        'Chọn quà cũng là nghề! Ha, tay này tôi phục!',
        'Cảm ơn! Bạn để tâm chọn món quà này thật đấy!',
        'Chọn có nghề đấy! Tôi chẳng dễ khen ai đâu.',
        'Cất công mang tận qua cho tôi à? Được, tấm lòng này tôi ghi nhớ trong bụng!',
        'Chẳng phải chọn qua loa đâu, đôi mắt lão luyện của tôi nhìn rõ mồn một đấy.',
        'Cảm ơn! Lần sau tôi dạy bạn mấy ngón nghề bí truyền!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ối chà, đây… đúng rồi, thứ tôi đang mong chính là báu vật này đấy!',
        'Giỏi! Bạn tìm được món tôi mong thật rồi!',
        'Tôi còn cân nhắc thì bạn đã tặng! Tinh mắt đấy!',
        'Haha, tốt, quá tốt luôn! Cảm ơn bạn nhiều lắm nhé!',
        'Để tôi xem… Ừ, chọn chuẩn, hợp ý tôi!',
        'Nhớ rõ cả điều tôi ước. Được, có lòng lắm!',
        'Haha hôm nay tôi sảng khoái quá, dạy thêm cho bạn một chiêu tủ luôn nhé!',
        'Ha ha, lần sau dạy trò tôi phải khen mắt nhìn của bạn!',
        'Tôi nhớ mãi! Thợ giỏi khó tìm, tri kỷ còn khó hơn!',
        'Cảm ơn bạn nhé… tôi vụng ăn nói chẳng biết vòng vo, chỉ có câu thật lòng này!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chuẩn bị xong cả rồi, mau qua lấy về đi nào!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm cho chắc tay vào nhé, chắc chắn là đồ chuẩn xịn đấy!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài dạo vài vòng chút nào, bình lọc cần lắng yên thì người cũng phải xả hơi chứ.',
        'Ngắm biển cũng luyện mắt được. Nước nông sâu khác màu, thấy không?',
        'Liếc quặng từ xa tôi cũng đoán được chất lượng đến tám chín phần!',
        'Thấy ao trong là tôi muốn múc một bình xem còn lọc được gì.',
        'Ra ngoài cũng luyện nghề được! Nhắm mắt ngửi, phân biệt được mấy mùi?',
        'Sản vật ngoài ruộng vào xưởng cũng phải biết chọn cách làm cho hợp.',
        'Muốn biết nhìn chất lượng? Đi đâu cũng phải chịu khó quan sát!',
        'Xem màu nước lọc phải chọn nơi đủ sáng mới khỏi nhìn nhầm!',
        'Đeo găng lâu ngón tay bí đến trắng bệch. Nhớ tháo ra cho thoáng!',
        'Ngoài kia có người bảo tôi chỉ biết ôm khư khư bình lọc, hừ, tôi cũng biết đi dạo chứ!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Nước mưa trông trong veo thế thôi chứ tạp chất đầy ra đấy, tuyệt đối đừng uống bừa nhé.',
        'Áo mưa này tự tay tôi chọn vải đấy, dệt dày khít nên một giọt nước cũng không lọt nổi!',
        'Hễ trời mưa là hơi ẩm nặng hẳn lên, lửa trong xưởng chế tạo phải giữ cho thật vững mới được.',
        'Vũng nước lắng hết cát bùn thì lớp trên trong, để lắng cũng vậy.',
        'Nghe tiếng mưa, tôi dễ tĩnh tâm nghĩ chuyện nghề.',
        'Nghe này, mưa gõ nắp bình khác hẳn gõ đáy bình đấy!',
        'Găng ướt khó tháo, lau tay khô rồi hãy đeo!',
        'Đường mưa trơn, đứng vững rồi bước tiếp, như học nghề thôi!',
        'Không khí ngày mưa ngửi thấy sảng khoái thật, thơm y như mùi vải lọc vừa mới giặt xong.',
        'Hứng bình nước mưa, tạnh rồi tôi chỉ cách xem có bao nhiêu tạp chất!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật nhé, nay tôi muốn có {item}!',
        'Tôi đang mong {item}. Mắt chọn đồ của bạn thì tôi tin!',
        'Chờ nước lọc lắng trong, tôi cứ nghĩ đến {item}.',
        'Nay nhận được {item} thì đã quá!',
        'Hừ, tôi cũng có thứ mình thích chứ bộ — chính là {item} đấy!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, quà đáp lễ đây, nhớ đúng mặt tôi mà nhận nhé!',
        'Tôi nhớ ngày rõ lắm! Hôm nay nhận quà đáp lễ được rồi.',
        'Quà gửi chỗ tôi này, mau qua lấy rồi ký nhận nhé — đùa bạn thôi mà!',
        'Yên tâm, quà bạn để riêng, không lẫn với hàng đâu!',
        'Nhanh lấy quà đáp lễ, tôi chỉ giữ hết hôm nay thôi!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Hôm nay bạn tới tìm hàng hay là tìm riêng tôi đấy?',
        'Tách! Nghe chưa? Máy đếm chào bạn trước cả tôi!',
        'Hai xe nhập kho cùng lúc, tôi chỉ ước thêm hai tay!',
        'Có người kêu thiếu ba thùng, đối sổ thì họ nhớ nhầm!',
        'Số nhập xuất lệch là tôi hỏi ngay qua tay ai!',
        'Cái bộ đếm này lại hơi bị kẹt rồi, lát nữa phải tra thêm chút dầu mới được.',
        'Đố bạn mỗi ngày tôi bấm đếm mấy lần? Đúng thì mời trà!',
        'Ha, cần tôi giúp à? Cứ nói thẳng đi!',
        'Đừng tựa chồng thùng nhé. Đổ ai xếp lại cho?',
        'Có bận không? Rảnh tán gẫu chút đi!',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Khá lắm nhé, cảm ơn bạn nhiều nha!',
        'Tặng tôi thì khỏi ghi vào sổ kho nhé!',
        'Chà, không ngờ bạn cũng khéo lấy lòng người khác ghê đấy nhé!',
        'Cảm ơn! Tách, hôm nay thêm một chuyện vui!',
        'Ồ, món này hay ra phết đấy, mắt chọn đồ cũng tinh đời lắm chứ!',
        'Tự dưng mang quà tặng thế này à? Để tôi tính xem bạn định nhờ gì tôi nào?',
        'Nhận rồi, cảm ơn! Tấm lòng này tôi nhớ kỹ đấy!',
        'Bạn tự chọn à? Ha, còn hợp ý hơn tôi tự chọn!',
        'Cảm ơn! Lần sau tìm hàng cứ hỏi tôi, đỡ đi vòng!',
        'Được đấy, trúng ý tôi quá! Tôi thích lắm!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khoan, đúng món tôi ghi vào sổ ước đây mà!',
        'Nhớ cả điều tôi ước, trí nhớ sắp bằng tôi rồi!',
        'Hà, công nhận bạn lợi hại thật! Lần này đúng là tôi tính không ra rồi!',
        'Ôi trời… bất ngờ quá làm tôi quên bẵng cả bấm bộ đếm trên tay luôn!',
        'Ha, mong mãi cuối cùng cũng được như ý!',
        'Cảm ơn bạn nhé! Với tâm trạng này hôm nay tôi đếm thêm hẳn một xe hàng!',
        'Được, món ân tình lớn này tôi ghi sổ cho bạn luôn, ghi ngay trang đầu!',
        'Bình thường tôi nhanh miệng thế mà giờ mừng quá chẳng biết nói sao nữa!',
        'Với con mắt tinh tường thế này, hay bạn sang kho chọn hàng giúp tôi luôn đi!',
        'Ghi chuyện vui này dòng đầu, mở sổ là thấy ngay!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn tôi đang giữ ở đây đấy, mau qua lấy đi nhé!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận nhé! Tách, sổ ân tình thế là khớp rồi!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tách! Đố bạn tôi đếm gì? Đi dạo cũng đếm bước đấy!',
        'Ra ngoài tôi vẫn mang máy đếm, không bấm thấy thừa tay quá!',
        'Đếm chuyến xe goòng, tôi phân cả xe rỗng với xe đầy cho bạn!',
        'Tôi thích nhận mặt cây trước khi thu, vào Kho toàn người quen!',
        'Bạn đi trăm bước mất bao lâu? Để tôi đếm thử nhé?',
        'Cá bơi qua lại thế, đếm sao cho khỏi tính trùng nhỉ?',
        'Sưởi nắng tôi chẳng thích tính sổ, vậy mà số cứ nhảy trong đầu!',
        'Đếm người trên tàu khó hơn đếm thùng, người cứ đi qua đi lại!',
        'Ai xếp thùng lệch ở cửa kho, tôi liếc là bắt được ngay!',
        'Đang đi lại nhớ món nợ. Ha, đầu còn bận hơn chân!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi kìa, tôi phải tranh thủ chạy qua ngó xem mái nhà kho có bị dột chỗ nào không.',
        'Bộ đếm tôi cất kỹ trong túi áo mưa rồi, lỡ mà dính nước thì hết kêu tách tách luôn!',
        'Tách! Đếm cả vũng nước thì máy đếm của tôi hết nghỉ luôn!',
        'Mưa tôi sợ nhất gì? Ha, chữ trên phiếu nhập nhòe hết!',
        'Mưa chuyển hàng phải chừa lối, chắn cửa ai che ô cho tôi?',
        'Đếm hàng tôi giỏi chứ đếm hạt mưa thì xin thua!',
        'Kê cao thùng lúc mưa tốn công chút, đỡ tính thiệt hại. Hời!',
        'Chiếc áo mưa này mua rộng mất một cỡ, đi gió thổi phồng lên cứ y như cái thùng bụng bự!',
        'Nghe mưa đối sổ, đầu tôi tỉnh hẳn, tính nhanh lắm!',
        'Tạnh mưa phụ tôi chuyển hai chuyến thùng nhé? Tôi ghi ơn cho!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tách! Ghi xong điều ước hôm nay! Xem này, {item}!',
        '{item}… Bạn có không? Tôi đang mong lắm đấy.',
        'Tôi tính kỹ rồi, hôm nay muốn có {item}!',
        '{item}… Tôi ghi vào sổ ước thôi, không tính nợ bạn đâu!',
        'Đừng cười, tính đi tính lại ba lần tôi vẫn thích {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'À này… món quà đáp lễ để phần cho bạn, tôi vẫn cất ở chỗ mình đấy.',
        'Tôi có chuẩn bị chút quà nhỏ đáp lễ, lúc nào rảnh bạn qua lấy nhé.',
        'À… tôi để riêng quà đáp lễ, hôm nay bạn ghé lấy nhé?',
        'Ừm, có một phần quà muốn gửi bạn, không biết bạn có thích không nữa.',
        'Quà đáp lễ sẵn rồi, hôm nay ghé lấy nhé.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ôi, chào bạn nhé… bạn vào kho tìm món đồ gì thế nhỉ?',
        'Cả hàng lệch một thùng thôi tôi cũng muốn chỉnh lại.',
        'Ừm… Đếm xong, thùng nào đúng chỗ nấy là tôi yên tâm.',
        'Bạn muốn tìm món hàng nào thế? Cứ nói tên đi, tôi đều nhớ chỗ để cả mà.',
        'Chào bạn… Hôm nay ta cứ thong thả làm nhé.',
        'Thùng mới tới là tôi nghĩ xem để đâu vững nhất.',
        'Xin lỗi nhé, nãy tôi không ngẩn người đâu, tôi đang nhẩm đếm thùng đấy mà.',
        'Tôi nói hơi khẽ… Bạn nghe rõ không?',
        'Trước khi dời thùng, báo tôi để ghi chỗ mới nhé.',
        'Bạn thích trời thế nào? Tôi thích nắng có chút gió.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi chao, tặng tôi đấy à? Thật sự cảm ơn bạn nhiều lắm nhé.',
        'Á… tự dưng nhận được món tốt thế này, tôi chẳng biết cảm ơn sao cho đủ.',
        'Ừm, tôi sẽ giữ gìn thật cẩn thận, cảm ơn bạn nhiều nhé.',
        'Tôi sẽ ghi chuyện này vào sổ riêng, cảm ơn nhé.',
        'Nhận quà của bạn, tự nhiên thấy ấm lòng lắm.',
        'Cảm ơn… Tôi không khéo nói, nhưng thật sự rất vui.',
        'À, cho tôi hỏi… sao bạn nghĩ đến việc tặng món này?',
        'Ừm, tôi nhận nhé. Tôi sẽ nhớ tấm lòng của bạn.',
        'Món này bạn chọn riêng cho tôi đấy à? Làm bạn tốn tâm sức quá rồi.',
        'Cảm ơn bạn nhiều… ôi, mặt tôi có hơi đỏ lên không thế? Ngại quá đi mất.',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi, đây chẳng phải món tôi vẫn luôn mong ước trong lòng sao!',
        'Bạn nhớ rõ cả điều tôi ước à… Vui quá.',
        'Thật sự cảm ơn bạn nhiều lắm, mừng quá làm lòng bàn tay tôi nóng bừng lên!',
        'Ôi, ngại quá… tại vui mừng quá nên tay tôi cứ hơi run nhẹ đấy.',
        'Tôi mong mãi, giờ được nhận lại thấy hơi ngại…',
        'Tôi muốn ghi ngày này ở trang đầu, mở sổ là nhớ.',
        'Ừm… sống mũi bỗng cay cay rồi, không phải buồn đâu nhé, là vui quá đấy!',
        'Quà tôi mong tới thật rồi, chẳng biết nói gì nữa…',
        'Cảm ơn bạn nhé, đây chắc chắn là món quà tuyệt nhất năm nay tôi nhận được!',
        'À… Cho tôi cảm ơn lần nữa nhé? Một lần hình như chưa đủ.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'À này… quà đáp lễ cho bạn tôi để sẵn ở đây đấy, rảnh thì qua lấy nhé.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn cầm chắc hết rồi chứ? Thế tôi yên tâm rồi, đi thong thả nhé.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'A, tình cờ gặp bạn ở ngoài này…',
        'Thùng xếp ngay ngắn, đi xa rồi tôi vẫn muốn ngoái lại nhìn.',
        'Cừu con đến gần thì tôi vuốt được không? …Nó không húc chứ?',
        'Khoảng sân ngoài này rộng rãi thật đấy, rộng hơn kho nhiều nên đi tôi vẫn hơi bỡ ngỡ.',
        'Tiếng xe goòng chạy khác hẳn tiếng xe đẩy thùng đấy.',
        'Mặt biển rộng mênh mông chẳng thấy bờ đâu, gặp mấy thứ không đếm được tôi cứ thấy hơi lo.',
        'Bạn cũng ra tản bộ đấy à? Nếu không chê tôi bước chậm thì mình cùng đi một đoạn nhé?',
        'Đôi khi tôi nhớ cả vị trí sỏi ven đường… Ngại quá.',
        'Trời nắng tôi thích đứng một lát dưới bóng cây.',
        'Bên nước yên ắng mà có chút gió thì tôi ở được lâu lắm.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi… Thùng xếp trong nhà tôi mới yên tâm.',
        'Chiếc áo mưa này hình như hơi rộng với tôi một chút, tay áo cứ lặng lẽ tuột xuống mãi.',
        'Trời mưa, tôi nói khẽ thế này bạn có nghe rõ không?',
        'Mưa mà thấy thùng gần cửa là tôi muốn dịch vào trong chút.',
        'Gặp vũng nước nào tôi cũng né đi vòng cả, giày ướt bước cứ kêu óp ép nghe ngại lắm.',
        'Ngày mưa đường vắng, tôi lại thích đi dạo.',
        'Không có áo mưa thì đừng dầm mưa lâu… Tôi lấy giúp bạn nhé?',
        'Vừa nãy tôi phát hiện mái hiên kho có một chỗ khẽ nhỏ giọt, tôi đã ghi chú vào sổ rồi đấy.',
        'Nghe tiếng hạt mưa rơi lộp độp lên áo mưa, cứ như có ai đang khẽ gõ cửa vậy đấy nhỉ.',
        'Mưa chưa tạnh… Ta tìm mái hiên cùng trú nhé?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'À… hôm nay tôi mong có {item}.',
        'Tôi vẫn thích {item}… Nói ra hơi ngại.',
        'Tôi lén ghi điều ước vào sổ rồi, bạn xem… {item}.',
        'Hôm nay nếu tiện, bạn để ý tìm {item} giúp tôi nhé?',
        'Tôi nói khẽ nhé. {item}… Bạn nghe rồi chứ?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ chuẩn bị xong rồi! Mau qua đoán xem tôi chọn món gì nha?',
        'Mau nhận quà đáp lễ! Tò mò vẻ mặt bạn lúc nhận quá!',
        'Đang ghi chép vẫn nhớ, bạn chưa nhận quà đáp lễ kìa!',
        'Tôi khoanh tròn câu này! Hôm nay nhớ nhận quà đáp lễ!',
        'Quà ở ngay đây rồi nhé, nhận xong nhớ kể tôi nghe bạn có thích không nha!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oa bạn tới rồi! Mau xem mau xem, cái lọ này tự dưng đổi màu rồi kìa!',
        'Sao sau mưa giun lại bò lên nhỉ? Tò mò quá!',
        'Để tôi ghi nốt… Xong rồi, chuyện gì kể mau nào!',
        'Thí nghiệm hỏng cũng hay! Rốt cuộc cái gì đổi nhỉ?',
        'Cây mới thu có cùng mùi không? Bịt mắt nhận ra mấy loại?',
        'Suỵt — khoan đụng vào cái lọ thủy tinh đó nhé, bên trong đang lắng yên đấy!',
        'Đêm qua tôi nằm mơ cũng làm thí nghiệm, vừa mở mắt là bật dậy ghi vào sổ ngay!',
        'Mau nhìn giúp tôi với nào, bạn thấy màu trong cốc này là xanh lam hay tím nhỉ?',
        'Ôi chao cuốn sổ tay lại viết kín mít nữa rồi, lát phải đi lấy cuốn mới thôi!',
        'Dạo này ngoài sân có chuyện gì lạ lùng không thế? Mau kể cho tôi nghe đi nào!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oa, cho tôi à? Sao bạn lại nghĩ tới tặng quà thế?',
        'Lạ ghê, nhận quà tim đập nhanh lên. Để tôi đếm thử nhé?',
        'Cảm ơn nhiều! Cho tôi vẽ vào sổ nhé? Hình nhỏ thôi!',
        'Hỏi một câu nhé? Chọn quà bạn nhìn gì trước tiên?',
        'Ôi sao bạn lại nghĩ ra tặng tôi món này thế nhỉ? Bất ngờ quá đi mất!',
        'Cảm ơn! Chuyện vui này phải ghi đầu sổ mới được!',
        'Để tôi xem gần… Oa, bạn tìm thấy ở đâu vậy?',
        'Ơ, tôi định hỏi gì nhỉ? Vui quá quên hết rồi!',
        'Ôi tôi vui quá đi mất! Lần sau bạn lại ghé chơi với tôi nữa nhé?',
        'Cảm ơn! Đo niềm vui này liệu thước có đủ vạch không?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa chà! Đúng là nó, chính là nó rồi! Bạn kiếm ở đâu ra hay thế nhỉ?',
        'Tôi vẽ nó trong sổ bao nhiêu lần rồi đấy! Mau xem này, ngay trang này luôn!',
        'Khoan đã, để tôi hít sâu lấy bình tĩnh… không được, chẳng bình tĩnh nổi nữa!',
        'Bạn nhớ cả điều tôi ước à? Sao nhớ giỏi vậy!',
        'Tuyệt quá! Phải ghi lại hết trước khi quên mất!',
        'Vẽ sao thật to vào trang hôm nay, mở ra là thấy!',
        'Tưởng tượng mãi, nhận rồi mới biết vui thế này!',
        'Cảm ơn! Sao được như ý rồi lại càng nhiều câu hỏi nhỉ?',
        'Ôi tim tôi đập nhanh quá đi… tôi ghi luôn cảm xúc lúc này vào sổ được không?',
        'Kể mau, từ lúc tìm ra tới lúc tặng tôi mất bao lâu?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn tôi đang giấu ở đây đấy, mau qua lấy đi nào!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận rồi chứ? Kể mau, bạn có thích không?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài cũng để quan sát! Thấy kiến vác đồ to hơn nó chưa?',
        'Vòng tròn trên mặt nước do cá thổi bong bóng hay do gió nhỉ?',
        'Vừa nãy tiện đường tôi hái được mấy chiếc lá lạ lắm, lát về ép vào sổ làm tiêu bản nha!',
        'Cừu cùng quay về một phía ăn cỏ, có phải cỏ bên đó thơm hơn?',
        'Tôi thích xem bên trong quặng, biết đâu có thứ chưa gặp bao giờ!',
        'Biển lúc xanh lam lúc xanh lục, đổi góc nhìn có đổi màu không?',
        'Vẫn bông hoa ấy mà đổi góc suýt không nhận ra. Kỳ diệu ghê!',
        'Bạn đo bóng mình chưa? Lúc nào trong ngày bóng ngắn nhất nhỉ?',
        'Nhắm mắt nghe thử đi! Bạn phân biệt được mấy âm thanh?',
        'Côn trùng mà đậu lên vai, bạn đứng yên cho tôi nhìn chút nhé?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi! Đố bạn bao nhiêu con giun sẽ ngoi lên thở?',
        'Thấy mưa rơi vào vũng nước chưa? Từng vòng lan ra đẹp lắm!',
        'Cuốn sổ tay nhét kín trong áo mưa giữ kỹ rồi, nhưng tôi ngứa tay muốn ghi vài dòng quá!',
        'Sao mưa rơi xuống đất lại có mùi đặc biệt thế nhỉ? Ghi lại thôi!',
        'Giọt nước lăn trên lá sao cứ tròn vo vậy? Lạ quá!',
        'Mặc áo mưa thật ra hơi bí một chút, nhưng không mặc thì ướt mất sổ tay, đành chịu thôi!',
        'Mưa là ốc sên bò ra. Cõng cả vỏ định đi đâu thế nhỉ?',
        'Vừa nãy tôi hứng được một lọ nhỏ nước mưa đấy, lát mang về soi kỹ xem bên trong có gì!',
        'Có sấm thì tôi đếm xem chớp cách tiếng sấm mấy giây. Thử không?',
        'Bạn bảo tạnh mưa xong có hiện cầu vồng không nhỉ? Tôi muốn đo xem cầu vồng rộng bao nhiêu!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi muốn nghiên cứu kỹ {item} quá! Mong nhận được ghê!',
        'Tôi vẽ {item} vào sổ lâu rồi, giờ muốn nhận quá!',
        'Hôm nay nhận được {item} thì tôi vui đến mức nào nhỉ?',
        'Đố bạn tôi ghi gì trong sổ ước? Hì, {item} đấy!',
        'Ôi khoan đã, tôi vừa lóe lên ý tưởng — hôm nay tôi muốn có {item} đấy!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ừm? À, sổ nhắc tôi là bạn chưa nhận quà đáp lễ.',
        'Quà sẵn rồi… Ừm, đúng ngày, hôm nay nhận được.',
        'Có một phần quà đáp lễ muốn đưa bạn, tôi vừa đối chiếu lại, đúng của bạn đấy.',
        'Ghi chuyện đáp lễ ở đâu nhỉ… À đây, nay nhận được!',
        'Tôi có chuẩn bị quà đáp lễ cho bạn đấy, lúc nào tiện đường bạn nhớ ghé lấy nha.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ừm… à, bạn tới rồi đấy à? Ngại quá, vừa nãy tôi đang nghĩ dở một chút.',
        'Ba lần như nhau là trùng hợp sao? Phải thử thêm.',
        'Hà, khoan đã nào, tôi nhìn dãy số này cứ thấy có chỗ nào hơi sai sai đấy.',
        'Nhìn qua kính lúp xem nhé, gân chiếc lá này thật ra có tách nhánh đấy, nhìn kìa.',
        'Suy luận hôm qua tôi vừa tự bác bỏ rồi, hì, may mà nghĩ kỹ thêm một bước đấy.',
        'Ừm? À xin lỗi, tôi mải nghĩ là hay lơ đãng.',
        'Có chuyện lạ nghĩ trọn ba ngày rồi vẫn chưa thông.',
        'Đọc sách tôi hay hỏi thêm, nói vậy có bằng chứng gì?',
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
        'Cảm ơn nhé. Gì tôi cũng muốn soi lại qua kính lúp.',
        'Cảm ơn bạn nhiều nhé, nãy tôi mải thẫn thờ nghĩ chuyện khác, thật hơi thất lễ.',
        'Thế tôi xin nhận nhé… hà, nói thật lòng là trong bụng tôi vui lắm đấy.',
        'Phải ghi tấm lòng này, kẻo mải ghi thí nghiệm.',
        'Không ngờ bạn vẫn nhớ tới tôi đấy à? …Ý tôi là, cảm ơn bạn đã chu đáo nhé.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ơ, đúng món tôi mong đây mà!',
        'Khoan đã, để tôi nhìn kỹ lại lần nữa nào… hà, không sai đâu, đúng là nó rồi!',
        'Hà, haha… ngại quá đi mất, mừng quá khiến tôi chẳng nhịn nổi bật cười luôn.',
        'Tôi vốn còn tính đợi xong đợt nghiên cứu này rồi mới tự mình đi tìm kiếm cơ.',
        'Lạ nhỉ, mong lâu thế mà lúc nhận vẫn bất ngờ.',
        'Bất ngờ quá đi mất… để tôi hít thở bình tĩnh lại, sắp xếp lại đầu óc chút đã nhé.',
        'Món này tôi mong mỏi bao lâu nay rồi đấy, thật sự cảm ơn bạn nhiều lắm nhé.',
        'Giờ đầu toàn chuyện vui, bài toán khó bay mất rồi.',
        'Ôi chao, vui quá đến mức câu cảm ơn cho ra hồn tôi cũng nghĩ chẳng ra… cảm ơn nhé!',
        'Ừm, thật lòng cảm ơn bạn nhiều lắm, tôi nhất định sẽ cất giữ nó cẩn thận.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi nhớ quà đáp lễ, hôm nay rảnh ghé lấy nhé.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn cầm chắc chắn cả rồi chứ? Hà, thế thì yên tâm rồi.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ừm, ra ngoài đi dạo tôi cũng thường mải nghĩ chuyện gì đó.',
        'Cừu lần nào cũng nghỉ cùng một chỗ thì còn là trùng hợp không?',
        'Nghe khoảng cách từng đợt sóng vỗ bờ kìa… hà, xin lỗi nhé, tôi lại quen miệng đếm rồi.',
        'Mây trông như đứng yên, thực ra nhanh cỡ nào? Phải có mốc mới đo được.',
        'Xe goòng đầy ồn hơn xe rỗng bao nhiêu? Tai nghe khó nói chắc.',
        'Nhiệt độ nước ao cá sáng tối chênh nhau mấy độ nhỉ? Cứ muốn thử mà mãi vẫn chưa đo được.',
        'Mải nghĩ thấy đường ngắn đi, do bước nhanh hơn hay không để ý nhỉ?',
        'Lá cỏ mọc từng đôi hay so le? Phải xem kỹ rồi mới ghi.',
        'Đi dạo giúp đầu óc linh hoạt hơn, ít nhất tôi đã thử vài lần.',
        'Bạn đi bên trái còn tôi đi bên phải nhé… hà, chẳng có quy tắc gì đâu, chỉ là thuận chân thôi.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ủa, trời đổ mưa rồi à… vừa nãy tôi chỉ mải thẫn thờ suy nghĩ nên chẳng để ý chút nào.',
        'Chiếc áo mưa này cũng nhờ có người tiện miệng nhắc tôi mới mặc đấy, hà, may mà mặc vào.',
        'Hạt mưa rơi xuống đất tiếng thì trong trẻo tiếng lại trầm đục, sao lại khác nhau nhỉ? Thú vị thật.',
        'Sổ ghi chép cất trong áo mưa khó lật ra viết quá, tôi đành ghi nhớ từng ý trong đầu trước vậy.',
        'Nhìn hình vũng nước có suy ra chỗ nào cao, chỗ nào thấp không?',
        'Chỉ nhìn độ dày mây có đoán được mưa bao lâu không? Tôi muốn thử.',
        'Kính lúp hễ dính hạt mưa là mờ tịt hết cả, trời mưa muốn quan sát chi tiết bất tiện thật đấy.',
        'Hễ mưa là tôi nhìn chằm chằm vũng nước, có lần giẫm luôn vào đấy.',
        'Ngoài trời mưa rào rạt thế này lại giúp tôi dễ tập trung suy nghĩ hơn hẳn, ít nhất với tôi là thế.',
        'Đợi trận mưa này tạnh, tôi muốn ra bờ ruộng ngó xem từ lớp đất ẩm có nhú lên thứ gì mới không.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nghĩ kỹ rồi, hôm nay tôi vẫn mong có {item}.',
        'Ừm… tôi cứ nghĩ tới {item}, ra ngoài cũng chẳng quên.',
        'Trong sổ ghi chép tôi có viết {item}, còn vẽ thêm tận ba dấu chấm hỏi đằng sau.',
        'Thấy được {item} biết đâu giải đáp được thắc mắc của tôi.',
        'Hà, nói ra cũng hơi ngại thật, hôm nay tôi đang mong có {item} đấy.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, nhớ nhận quà đáp lễ! Tôi để riêng cho bạn đấy.',
        'Quà đáp lễ đây, còn không mau nhận đi!',
        'Tay đang rảnh chưa đấy? Quà đáp lễ cho bạn này, cầm chắc tôi mới buông!',
        'Quà đáp lễ tôi chọn kỹ đấy. Tự xem có thích không!',
        'Quà đáp lễ ở đây này, đợi bạn cầm gọn xong tôi mới ra tiếp khách nhé.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Nghe bước chân là biết bạn! Hừ, tại tai tôi thính thôi.',
        'Muốn học thắt nút à? Đưa tay, từ từ quấn một vòng theo tôi.',
        'Nhãn quay ra ngoài người khuân mới thấy. Cũng phải chỉ à?',
        'Ghế bên cạnh còn trống kìa, mau ngồi đi, nhìn bạn đứng tôi mỏi chân giùm luôn!',
        'Chữ bé ai đọc được! Viết to lên, tôi có cả đống giấy.',
        'Đế giày ướt thì chùi vào khăn bên cửa! Ngã tôi mặc kệ đấy!',
        'Góc gói cấn tay thì gấp vào. Thôi để tôi, kẻo đứt tay!',
        'Mép thư hở tôi phải miết lại chứ! Ai rảnh đọc trộm!',
        'Nút tôi thắt mà lỏng thì tìm tôi! Hừ, chẳng lỏng đâu.',
        'Đến rồi à? Trà nóng khoan uống, tôi để nguội cho.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Người nhận… Xiali? Đến lượt mình nhận lạ thật. Cảm ơn!',
        'Cứ tưởng bạn đến gửi hàng, ai ngờ tặng quà! Cảm ơn.',
        'Ghi sổ chung sao được! Quà này cho tôi mà.',
        'Rồi rồi, tôi nhận. Khoan đi, chưa cảm ơn bạn mà!',
        'Mang quà riêng cho tôi à? Vào uống nước rồi hẵng đi!',
        'Chọn cũng tạm… Thôi được, khá đấy, tôi nhận!',
        'Chậm vì sợ tay dính sáp mà. Hừ, tôi thích quà đấy!',
        'Bạn tự chọn à? Vậy tôi… ừm, thật lòng cảm ơn bạn.',
        'Ghi ngày lại thì sao? Được tặng quà chẳng lẽ không được vui!',
        'Nhận rồi! Hừ, ai cười trộm… Thôi được, vui chút thôi.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'A, đúng rồi! …Tôi hét to lắm à? Tại vui mà!',
        'Nhớ cả điều tôi ghi trong sổ ước à? …Hừ, nhớ khá đấy!',
        'Đúng món tôi thích! Ai vội đưa tay… Nhanh chút thôi mà.',
        'Mong bao lâu á? Có lâu đâu… Thôi được, lâu lắm rồi!',
        'Định bình thản cảm ơn mà vui quá nói chẳng nên lời!',
        'Còn hỏi có thích không à? Cười thế này rồi mà!',
        'Bạn chọn sao thế? Này, ngồi nghỉ rồi kể kỹ tôi nghe!',
        'Tôi ghi tên bạn sau tờ giấy ước… Hừ, sợ quên cảm ơn ai ấy mà!',
        'Hừ, ai đổi tôi cũng chẳng chịu đâu! Quà bạn chọn riêng cho tôi, còn phải hỏi à!',
        'Ừ, đúng món tôi thích. Cảm ơn nhé… Câu này nói lại cũng được!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Nhận quà đáp lễ mau đi, kẻo tôi cứ phải nhớ mãi!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận rồi à? Thích thì bảo tôi nhé! Hỏi chơi thôi.',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi dạo thì sao? Hừ, dọc đường tôi vẫn nghĩ cách thắt nút đấy!',
        'Thấy nút buộc xiêu vẹo là tôi muốn buộc lại. Tay cứ ngứa ngáy!',
        'Bạt che hở là tôi phải kéo lại, hàng mà ướt thì sao!',
        'Gió biển dễ lật cổ áo, ra ngoài nhớ cài! Tôi chẳng chỉnh hộ đâu.',
        'Muốn đi cùng thì nói thẳng… Thôi được, tôi đi chậm lại!',
        'Hôm nào gió đưa hương hoa tới quầy, tôi coi như được tặng hoa!',
        'Gặp chỗ nghỉ thì ngồi chút đi. Tôi có bảo tôi mệt đâu!',
        'Hừ, tôi đâu có cố tình đứng đây đợi bạn đi ngang qua đâu, chỉ vừa hay ra đi dạo thôi!',
        'Mang kẹo theo thì sao? Nhỡ ai chưa ăn còn có cái chia chứ.',
        'Nhãn hàng dán lệch, cách cả phố tôi nhìn vẫn khó chịu!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa là tôi xem hàng che kín chưa ngay! Còn cần ai nhắc à?',
        'Ôi mũ áo mưa tôi bị lệch à? …Thật tình chứ, sao bạn không chịu nhắc tôi sớm hơn!',
        'Không có áo mưa thì mau trú! Ướt sũng lại tới tay tôi lo khăn.',
        'Mưa mà giao muộn thì báo khách ngay chứ! Ai để khách chờ suông!',
        'Vũng nước thì đi vòng! Ướt giày đừng bảo tôi không nhắc nhé.',
        'Tiếng hạt mưa gõ lộp bộp lên mấy gói hàng ấy, cứ nghe tới là tôi thấy thót cả ruột.',
        'Áo mưa tôi thắt nút đôi! Bạn có mặc thì cũng buộc chặt đấy!',
        'Nghe tiếng mưa này cũng êm tai đấy chứ… hừ, tôi đâu có bảo muốn nán lại thêm chút đâu!',
        'Giày ướt về thay ngay, đừng để tôi thấy bạn bị cảm!',
        'Đợi tạnh mưa rồi cùng về quầy làm chén trà nóng nhé? …Chỉ là tiện đường thôi mà!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hừ, tôi đâu có mong {item} đâu… thôi được, chỉ một chút xíu thôi mà!',
        'Trên tờ giấy điều ước có ghi {item} đấy… này, cấm có đọc to lên nhé!',
        '{item}… Tôi có nhắc suốt đâu, thỉnh thoảng nghĩ tới thôi!',
        'Nhận được {item} thì tôi… Thôi được, tôi sẽ vui lắm!',
        'Tôi muốn gì à? {item} đấy… Nói một lần thôi nhé!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Trước khi đi ghé tôi nhé, quà đáp lễ sẵn rồi.',
        'Tôi kẹp giấy nhắc trao quà đáp lễ cho bạn vào tập đơn rồi.',
        'Tôi có quà đáp lễ, muốn tận tay trao bạn.',
        'Từ lần trước nhận tấm lòng của bạn, phần quà đáp lễ này tôi luôn nhớ kỹ đấy.',
        'Quà đáp lễ sẵn rồi, hôm nay tiện ghé nhé. Tôi chờ.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Mau ngồi xuống đi nhé, chiếc ghế bên cạnh tôi vẫn để phần cho bạn.',
        'Đừng vội nhé, bạn cứ thong thả kể hết đi, kẹp đơn tôi chưa gấp lại đâu mà.',
        'Có bà cụ trò chuyện nửa giờ chỉ mua túi muối. Dễ thương nhỉ.',
        'Tôi hay xem lại bạt che, lỡ giao hàng gặp mưa cũng yên tâm.',
        'Đơn nhòe chữ, tôi thà hỏi kỹ khách lại một lần.',
        'Nghe hàng đến đúng hẹn tôi mới thật yên lòng.',
        'Bạn muốn nhờ gì à? Không vội, tôi nghe đây.',
        'Có bé hỏi gói hàng tới chưa, tôi đợi cùng bé khá lâu.',
        'Dạo này làm mệt không? Muốn nghỉ tôi ngồi cùng nhé.',
        'Tôi để dư sáp niêm thư để khách vội khỏi chờ.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng cho tôi đấy à? Cảm ơn bạn nhé, để tôi nhẹ tay đặt kẹp đơn xuống trước đã.',
        'Tôi còn cứ tưởng bạn tới đặt hàng cơ, đúng là bất ngờ quá, cảm ơn bạn nhiều nhé.',
        'Ừm, thế tôi yên tâm xin nhận nhé, thật sự cảm ơn bạn nhiều lắm.',
        'Cảm ơn, tôi sẽ nhớ tấm lòng này như nhớ lời gửi gắm.',
        'Chọn quà cũng tốn công. Kể tôi nghe bạn chọn thế nào nhé?',
        'Làm phiền bạn cất công ghé qua tận đây rồi, mau ngồi nghỉ lấy hơi rồi hẵng đi.',
        'Cảm ơn… Sau này đi đường nhớ lại, tôi cũng sẽ mỉm cười.',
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
        'Không ngờ bạn để tâm cả điều ước nhỏ của tôi.',
        'Món đồ hồi bé từng mong mà chẳng chờ được, lần này… cuối cùng cũng gặp rồi.',
        'Cảm ơn bạn nhé… bao nhiêu lời trong lòng gom lại cũng chỉ còn câu chân thành này.',
        'Để tôi lặng lẽ ngắm nó thêm một lát nhé, một lát thôi, tôi thích quá đi mất.',
        'Cho tôi ngồi xuống định thần một chút nhé… bạn cũng ngồi đi, đừng đứng mãi.',
        'Thường tôi nghe người khác ước, nay tôi được như ý… Cảm ơn.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay tiện ghé lấy nhé.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Trao tận tay bạn rồi đấy, thế thì tôi yên tâm lắm rồi nhé.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài tôi vẫn nghĩ tới việc trong tập đơn. Quen rồi mà.',
        'Đi đường đâu cần vội. Bạn muốn kể gì thì cứ thong thả nhé.',
        'Nghe bánh xe lăn, tôi lại nghĩ người chờ hàng có nghe thấy không?',
        'Thấy tàu từ xa tới, tôi hay tự hỏi ai đang đợi trên bờ nhỉ?',
        'Cừu con kêu tôi cũng chờ nó kêu xong. Nhỡ nó có chuyện muốn nói?',
        'Chọn đường giao hàng tôi xem đường nào dễ đi rồi mới xét xa gần.',
        'Trời nắng tôi vẫn mang bạt che mưa theo cho chắc.',
        'Dạo này chắc bạn bận lắm phải không? Công việc nhiều mấy cũng nhớ tranh thủ nghỉ ngơi nhé.',
        'Giao thùng nào tôi cũng mong nghe người nhận nói đúng thứ họ mong.',
        'Ngồi nơi yên tĩnh, ta có thể từ từ nghĩ rõ điều muốn nói.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa rồi kìa, yên tâm nhé, trước khi ra tôi đã kiểm tra kéo kỹ bạt che hai lượt rồi.',
        'Mặc áo mưa nhớ cài cổ áo kẻo nước chảy vào nhé.',
        'Mưa làm chậm chuyến giao hàng, tôi luôn nhắn báo khách một tiếng.',
        'Đừng vội vàng đi nhanh nhé, trời mưa đường đá trơn lắm, mình cứ đi chậm thôi, tôi đi cùng bạn.',
        'Bánh xe chở hàng lăn qua vũng nước dễ bắn bùn lắm, mình đi nép vào phía bên trong này nhé.',
        'Nếu tiếng mưa làm tôi nghe sót, phiền bạn nhắc lại nhé.',
        'Chẳng biết mưa còn bao lâu. Có gì muốn kể tôi cứ ngồi nghe nhé.',
        'Mưa mà niêm thư bằng sáp, tôi luôn xem lại mép thư kẻo nước lọt vào.',
        'Giày bạn có bị ướt không đấy? Sau quầy tôi có để sẵn khăn khô đấy, lát lấy lau qua chút nhé.',
        'Vừa nghe mưa vừa thong thả trò chuyện với bạn, thích thật.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi cũng có điều ước muốn kể… Tôi mong có {item}.',
        'Hôm nay rảnh, bạn để ý tìm {item} giúp tôi nhé?',
        'Nhắc mới nhớ nhé, trong lòng tôi đã mong có {item} suốt mấy hôm nay rồi.',
        '…{item} ấy mà, đừng cười. Nói ra cho nhẹ lòng thôi.',
        'Hôm nay mà được nhìn thấy {item} thì đúng là một ngày đẹp nhất luôn đấy.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sao trời chọn bạn rồi! Mau nhận quà đáp lễ của mình!',
        'Mình vẽ ngôi sao lên quà đáp lễ. Bạn xem không?',
        'Quà đáp lễ trên tay mình. Bạn đưa tay là giải ấn!',
        'Mình giữ quà đáp lễ cho bạn. Cuối cùng bạn cũng tới!',
        'Có gậy sao làm chứng, quà đáp lễ này chỉ dành cho bạn!',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới đúng lúc. Gậy sao của mình cũng tỉnh rồi!',
        'Ai bảo đây là búa gỗ? Bạn thấy búa nào biết làm phép?',
        'Bạn muốn ngắm sao ở đâu? Mình sẽ mở cửa sổ mái ở đó.',
        'Pháp trận này… E hèm, là bản vẽ móng của mình.',
        'Xà kia ngắn nửa tấc. Bạn chưa tin? Mình cho mượn thước.',
        'Bạn bảo lúc nãy mình ngầu lắm à? …Nói lại đi.',
        'Mình bấm quẻ rồi. Mái hiên phải vươn thêm một thước.',
        'Bạn nghe gỗ nói không? Nó bảo cái đinh này lỏng rồi.',
        'Khi mắt mình được giải ấn… Ơ, đừng vén miếng che mắt!',
        'Bạn định xây gì chưa? Mình nghĩ ra cả câu chú rồi.',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Nhân danh các vì sao, mình xin nhận món quà này!',
        'Bạn còn mang quà cho mình? Mình quên cả câu chú rồi.',
        'Mình thích quà lắm. Bạn ghé lại gần đi… Cảm ơn bạn.',
        'Mình phải tìm chỗ đẹp cho quà của bạn. Bên cửa sổ nhé?',
        'Sao trời cũng chẳng tiên đoán được món quà này. Cảm ơn!',
        'Mình đặt gậy xuống đã. Quà này phải nhận bằng hai tay.',
        'Sao bạn biết mình vẽ mệt rồi? Quà đến đúng lúc quá.',
        'Mình đặt tên cho món quà nhé. Bạn thấy Sao Mai thế nào?',
        'Mình cười rõ lắm à? Thật ra mình thích lắm.',
        'Cảm ơn bạn. Mình sẽ khoanh ngày này rồi vẽ thêm sao.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng nó rồi! Phép cầu ước của mình linh thật… Cảm ơn!',
        'Mình chỉ ước với sao băng một lần. Sao bạn biết?',
        'Bạn tìm ra thật rồi! Cho mình ôm nó cười một lát nhé?',
        'Mình định cảm ơn thật trịnh trọng mà vui quá đi mất!',
        'Bạn giúp mình thỏa ước nguyện. Bạn cũng biết phép à?',
        'Mình vẽ mãi mười lần chẳng giống, bạn đem cả đồ thật!',
        'Đúng thứ mình muốn! Bạn là đồng minh số một của mình!',
        'Mình mong mãi mới được tận tay chạm vào nó. Cảm ơn!',
        'Bạn đoán trúng rồi! Bịt mắt mà vẫn lộ điều mình ước à?',
        'Báu vật mình ao ước ngay trước mắt… Bạn véo mình đi!',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Mình có quà đáp lễ rồi. Bạn đến giải ấn sao trời đi.',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận quà đáp lễ rồi. Sao làm chứng… mình đâu đỏ mặt!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi gói quà đáp lễ xong rồi. Bạn đến mở đi.',
        'Quà đáp lễ của bạn đây. Tôi thắt nơ đến ba lần đấy.',
        'Bạn rảnh không? Tôi muốn tận tay trao bạn quà đáp lễ.',
        'Bạn đến lấy quà đáp lễ đi. Tôi chọn lâu lắm đấy.',
        'Quà đáp lễ cạnh bé thỏ. Bạn xem, cả ruy băng cũng có đôi.',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn đến rồi! Tôi hạ xà xuống kẻo va vào bạn.',
        'Bạn xem giúp tôi cái nơ của thỏ có lệch không?',
        'Tôi muốn làm giàn chờ tầm xuân hồng leo kín.',
        'Bạn nhìn dăm bào này, nó cuộn y như đóa hồng!',
        'Xà này tôi vác được. Bạn che tai thỏ giúp tôi nhé.',
        'Nếu vườn có xích đu đôi… bạn ngồi cùng tôi chứ?',
        'Bạn thích sắc hồng nào? Tôi mê màu hoa đào mới hé.',
        'Tôi lấy gỗ thừa làm ghế bập bênh cho bé thỏ.',
        'Bạn sờ tay vịn đi. Tôi mài nhẵn như cánh hoa đấy.',
        'Tôi muốn khắc hai trái tim lên ghế dài. Có sến quá không?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cảm ơn bạn! Tôi phủi mùn cưa trên tay rồi nhận.',
        'Cho tôi à? Tôi cứ tưởng bạn cần tôi phụ một tay.',
        'Bạn chọn riêng cho tôi à? Mặt tôi nóng ran rồi.',
        'Tôi thích lắm! Bé thỏ cũng lại xem nào.',
        'Bạn đợi chút. Tôi muốn rảnh cả hai tay để nhận quà.',
        'Cảm ơn bạn đã nhớ đến tôi. Hôm nay tôi làm hăng hẳn!',
        'Lúc bạn tặng quà, tôi quên cả phải để tay ở đâu.',
        'Tôi để quà ra xa một chút kẻo dính mùn cưa.',
        'Nãy giờ tôi cứ cười ngây ra. Cảm ơn bạn đã tặng quà!',
        'Bạn khéo chọn thật. Tôi vừa thấy quà đã thích ngay.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng nó rồi! Đêm qua tôi còn mơ bạn tặng tôi món này.',
        'Bạn vẫn nhớ tôi muốn gì… Tôi vui lắm.',
        'Tôi mong mãi! Bạn nghe tim tôi đập to hơn đóng đinh kìa.',
        'Điều ước của tôi thành sự thật rồi! Tôi ôm bạn nhé?',
        'Tôi chỉ dám thì thầm điều ước với thỏ. Bạn nghe thấy à?',
        'Bạn tặng đúng thứ tôi thích nhất! Tôi phải ngồi nghỉ đã.',
        'Lúc mong có nó, tôi đâu ngờ được tặng lại vui thế!',
        'Đúng thứ tôi muốn! Cảm ơn bạn, tay tôi đổ mồ hôi rồi.',
        'Bạn tìm ra nó thế nào? Tôi muốn nghe kể từ đầu.',
        'Tôi phải ghi lại ngày này. Bạn giúp tôi tròn ước mơ rồi.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi buộc nơ hồng lên quà đáp lễ rồi. Bạn đến lấy đi.',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận quà đáp lễ rồi! Tôi còn hồi hộp hơn lúc gác xà.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ đây rồi! Miễn phí hoàn toàn, cứ sảng khoái cầm lấy đi!',
        'Này, quà đáp lễ tôi vẫn để phần cho bạn đấy, mau qua lấy đừng khách sáo!',
        'Quà đáp lễ không ghi giá, tôi để riêng chờ bạn nhận đấy!',
        'Tới nhận quà đáp lễ nào! Bạn bè khách sáo gì, ha ha!',
        'Nè, quà đáp lễ tôi cất công mang từ phương bắc về cho bạn đấy, xem thử đi!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi! Muốn nghe chuyện xứ nào? Tôi đi nhiều lắm!',
        'Này, đi buôn phải thẳng thắn. Muốn biết gì cứ hỏi!',
        'Có lần người ta lấy lá đồng giả bạc, tưởng tôi mù à!',
        'Rong ruổi liền ba ngày đường xa, đế đôi giày này sắp mòn mỏng cả rồi!',
        'Tới tán gẫu à? Muốn nghe chuyện hàng thật hay hàng giả?',
        'Đường bắc tôi thuộc lắm, nhắm mắt cũng biết quán trà ngon!',
        'Giá vô lý nhất bạn từng nghe là bao nhiêu? Kể tôi xem!',
        'Ấy khoan vội đi chứ, lại ngồi chơi tán gẫu vài câu, tôi cũng tiện nghỉ chân!',
        'Chọn vải phải sờ chất, đâu chỉ ngắm hoa văn. Đừng hòng lừa!',
        'Buôn được thì vui, gặp bạn hợp chuyện còn đã hơn!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, tặng cho tôi đấy à? Haha, thế đơn này tôi khỏi phải thối tiền rồi nhé?',
        'Cảm ơn nhiều nhé! Tôi thích nhất cái tính thẳng thắn sảng khoái của bạn!',
        'Ối chà đúng là đồ tốt! Món này tôi chẳng nỡ bày lên kệ bán đâu nhé!',
        'Tôi buôn lâu năm còn phải khen bạn khéo chọn quà! Cảm ơn!',
        'Vậy tôi nhận luôn! Tôi nhớ món nợ ân tình này nhé!',
        'Cảm ơn! Chọn trúng ý tôi ghê, mắt tinh thật!',
        'Ha, hàng thì phải kiểm, lòng bạn tôi biết thật ngay!',
        'Được, tấm lòng này tôi cất giữ cẩn thận, trả bao nhiêu tiền cũng không bán đâu!',
        'Cảm ơn nhiều nhé, có món quà này là chuyến đi xa của tôi quá xứng đáng rồi!',
        'Mắt chọn hàng tinh đấy! Rảnh cùng so tài nhé?',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa chà! Đúng là nó, chính là nó rồi! Bạn săn ở đâu ra hay thế nhỉ?',
        'Đi bao nơi, quà bạn vẫn hợp ý tôi nhất!',
        'Khá lắm nhé, hóa ra bạn săn hàng còn cừ hơn cả dân đi buôn như tôi nữa à!',
        'Khoan để tôi xem kỹ nào… hàng thật giá thật luôn! Chuẩn không cần chỉnh!',
        'Báu vật này ai trả mấy tôi cũng không bán, trời có sập xuống cũng không bán!',
        'Ha ha, đã quá! Chốt mối làm ăn lớn cũng chưa vui thế!',
        'Ối giời ơi, lăn lộn thương trường bao năm, lần này tôi bị bạn làm choáng thật!',
        'Nhớ điều tôi ước còn rõ hơn sổ sách! Quý quá!',
        'Sảng khoái! Từ nay Celine tôi nhận chắc người bạn như bạn rồi đấy!',
        'Cảm ơn! Lần sau đi xa nhớ lại chắc tôi cười suốt đường!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ cho bạn tôi đang giữ sẵn ở đây đấy, mau qua lấy đi nhé!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm cho chắc tay nhé! Tuyệt đối không lấy tiền đâu, yên tâm trăm phần trăm!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra dạo vài vòng, trò chuyện với mọi người, tiện hỏi giá thị trường!',
        'Tôi thích ghé trang trại nhất, được xem hàng tốt làm ra sao!',
        'Phẩm chất lông cừu phải nhìn kỹ, tôi không quyết từ xa đâu!',
        'Tàu cập bến là tôi muốn xem đầu tiên, có hàng gì lạ nhỉ?',
        'Tôi từng lỗ vì quặng, giờ khôn rồi! Xem hàng trước, bàn giá sau!',
        'Này, muốn hỏi hàng gì hay cứ nói thẳng đi!',
        'Đi buôn khắp nơi bao năm, tôi vẫn thích ghé trang trại, thoáng đãng!',
        'Ai định ép giá tôi thì ha, không có cửa đâu!',
        'Chuyến tới vòng sang đông, tôi sẽ xem vải gì đang thịnh!',
        'Xem hàng chọn nơi đủ sáng, chất tốt xấu bày ra biết liền!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Đi buôn gặp mưa, việc đầu tiên là phủ kín bạt dầu!',
        'Mưa rồi, nghe tôi kể chuyện vui dọc đường không? Khối chuyện đấy!',
        'Chiếc áo mưa này tôi đổi được ở phương nam đấy, hàng xịn nên một giọt nước cũng chẳng thấm!',
        'Mưa mà đường bùn thì ngắn mấy tôi cũng đi vòng, kẻo sa lầy!',
        'Không có áo mưa mau trú đi! Dân buôn ai cũng biết ướt là lỡ đường!',
        'Mưa xem hàng phải kỹ, hàng ướt dễ nhìn nhầm chất lắm!',
        'Dưới chân có vũng nước nhớ né ra nhé, giày mà ướt sũng thì chẳng đi đường xa nổi đâu!',
        'Trời mưa vẫn dừng nghe tôi kể chuyện, bạn tốt quá!',
        'Đi buôn bao năm dãi nắng dầm mưa quen rồi, đường tôi đi ngày mưa còn nhiều hơn ngày nắng!',
        'Tạnh mưa tôi kể lần lấy bạt dầu làm mái trên đường, vui lắm nhé!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Qua đây xem! Chuyện đi nam về bắc tôi có đầy!',
          'Bạn đi ngang chào một tiếng nào! Giọng tôi vang chứ?',
          'Này — vị đằng kia ơi, đúng rồi chính bạn đấy, ghé qua xem thử chút đi nào!',
          'Tôi là Celine, đi đâu cũng dám rao thế! Buôn bán phải rõ giá!',
          'Rao hàng mời khách cũng là cả một nghề đấy nhé, giọng phải vang mà mắt phải thật tinh!',
          'Nhìn tay vẫy thế này, cách nửa phố cũng nhận ra Celine chứ!',
          'Rao giúp tôi một tiếng nhé? Ha ha, thi xem giọng ai vang hơn!',
          'Từ nam ra bắc, muốn hỏi chuyện lạ gì thì qua đây nào!',
          'Mỏi tay cũng phải vẫy tiếp, nhỡ bỏ lỡ bạn cũ thì sao!',
          'Đã đi ngang đừng bỏ lỡ, ghé trò chuyện chút đi!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thẳng nhé, hôm nay tôi muốn có {item}!',
        'Trên đường vẫn nghĩ tới {item}, bạn có không?',
        'Sổ ước tôi chẳng giấu đâu! Này, {item}!',
        'Có {item} không? Nói thẳng nhé, tôi đang muốn có!',
        'Đi xa mấy tôi cũng nhớ điều ước hôm nay! Là {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi, hôm nay ghé lấy nhé.',
        'Có phần quà đáp lễ để dành cho bạn này, vừa khỏi trả tiền vừa chẳng cần mặc cả.',
        'Cân ra cân, quà ra quà. Nhận đi, lòng này khỏi cân.',
        'Nhớ nhận quà đáp lễ, trí nhớ hôm nay tôi dành cho bạn đấy.',
        'Quà đáp lễ sẵn rồi, hôm nay tiện đường ghé lấy thôi.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Cây cân đồng này tôi mới lau xong, nhìn xem có sáng bóng không?',
        'Ai hỏi đi đường mệt không, tôi muốn hỏi cái cân trước.',
        'Nhắc mới nhớ, bạn đã tự cân thử xem mình nặng bao nhiêu chưa? …Đùa bạn thôi nhé.',
        'Có lần gặp mưa rào, ôm cân trú quán uống hết ba ấm trà.',
        'Chọn đồ đừng vội, xem kỹ rồi hãy quyết nhé.',
        'Mau ngồi xuống nghỉ chút đi nào, chỗ tôi có trà đấy, mỗi tội để hơi nguội mất rồi.',
        'Hôm qua có người đem quả cân giả định lừa tôi, tôi đã lịch sự mời họ đi ngay rồi.',
        'Cây cân nhỏ này theo tôi trọn mười năm rồi đấy, nói thật lòng, nó còn chuẩn hơn tôi.',
        'Bạn muốn hỏi thăm chuyện gì cứ hỏi thoải mái nhé, biết gì tôi đều nói thật cả.',
        'Tới rồi à? Nhớ tôi hay nhớ cái cân của tôi thế?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Thế phải bỏ lên cân đo thử đã… đùa thôi, cảm ơn bạn nhiều nhé!',
        'Ừm, đúng là món đồ tốt hiếm có thật đấy, cảm ơn bạn nhiều nhé!',
        'Ồ, hiếm khi có ai tặng không tôi đồ thế này, đến cây cân bên hông cũng ngẩn ra kìa!',
        'Cảm ơn nhé, lòng này tôi nhận, trả mấy cũng chẳng bán.',
        'Chọn có mắt nhìn thật đấy, bản lĩnh này của bạn đúng là sinh ra để làm dân buôn rồi!',
        'Thế tôi xin nhận nhé, lần sau bạn ghé chơi tôi nhất định hâm sẵn ấm trà nóng mời!',
        'Cảm ơn bạn nhé… nói câu thật lòng đấy, lần này tôi tuyệt không đùa bạn đâu.',
        'Bạn cố tình bắt tôi nợ một món ân tình à? Thôi được, món nợ này tôi vui lòng giữ!',
        'Lòng bạn nặng thế, cân nhỏ của tôi đo sao nổi. Cảm ơn!',
        'Cảm ơn, đi xa nhớ lại tấm lòng này cũng như có bạn đường.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi… đúng thứ tôi mong, bạn tìm ở đâu vậy?',
        'Tôi còn đang tính, bạn đã giúp tôi toại nguyện. Quý quá!',
        'Mọi khi miệng tôi cũng khéo ăn nói lắm mà hôm nay thật sự bị bạn làm bất ngờ rồi!',
        'Niềm vui này đặt lên cân chắc cân tôi chịu chẳng nổi!',
        'Thật sự cảm ơn bạn nhiều… để tôi hít sâu một hơi, thong thả dịu lại cơn mừng này đã.',
        'Tôi còn tính rảnh dạo phố, giờ đỡ mỏi chân rồi!',
        'Bạn nhớ cả điều tôi ước, vui thật đấy.',
        'Tốt quá! Lần tới uống với nhau, nhất định tôi mời!',
        'Cân nhỏ theo tôi mười năm, lần này phải nghe tôi khen bạn!',
        'Thôi được rồi, lần này coi như bạn thắng trọn nhé, tôi hoàn toàn tâm phục khẩu phục!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi giữ quà đáp lễ cho bạn, hôm nay rảnh ghé lấy nhé.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Cầm chắc nhé, tấm lòng này chẳng nhẹ đâu!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra dạo cho giãn gân cốt, cái cân cũng được hưởng lây.',
        'Cừu con thấy cân tôi có tưởng gậy mài sừng không nhỉ?',
        'Một chuyến xe goòng chở được bao nhiêu cân nhỉ? Tôi nheo mắt nhắm chừng là chuẩn tám chín phần.',
        'Gió biển nhiều muối, gặp gió biển tôi luôn lau cân thật kỹ.',
        'Thong thả dạo một vòng sân nhà bạn còn khoan khoái hơn tôi đi đường núi cả ngày trời đấy!',
        'Ồ, hóa ra bạn ở đây à! Vừa hay có chuyện vui định kể bạn nghe… ấy, vừa định nói lại quên mất!',
        'Chọn nông sản tôi thích cỡ đều, đẹp mắt lại dễ ước lượng khi cân.',
        'Bước dỡ hàng khác tiếng bước tay không. Lần tới cùng nghe thử nhé?',
        'Tôi thích sưởi nắng, cân đồng cũng ấm lên, cầm vừa tay lắm.',
        'Đi chậm với tôi, thương bộ xương già này… Ha, đùa đấy, tôi chưa già!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa rồi kìa, tôi bọc kín cây cân nhỏ tận ba lớp vải dày, còn dày hơn cả áo tôi mặc đấy!',
        'Chiếc áo mưa này tuy mặc cũ vá hai miếng rồi, nhưng che mưa chắn gió vẫn còn bền bỉ lắm nhé.',
        'Đi mưa thà nghỉ thêm đôi lần, cùng cái cân ngồi nghe mưa cũng hay.',
        'Cơn mưa này nặng bao nhiêu nhỉ? Ha, cân tôi chịu thôi.',
        'Trời mưa đường trơn lắm, mình cứ bước thong thả nhé, người ngã còn dậy chứ hỏng cân tôi xót lắm!',
        'Trời mưa hợp uống trà tán gẫu. Rảnh ngồi với tôi nhé.',
        'Tôi thích ngắm trời in trong vũng nước… Tiếc không đóng thùng bán được.',
        'Mưa xuống tôi cân nhắc đường đi, đế giày mòn cũng tính vào vốn mà.',
        'Trú mưa thì tìm hiên nhà vừa đủ che hai người với một cái cân nhé.',
        'Tạnh mưa hãy xem đường dễ đi không. Đi buôn vội mấy cũng phải nhìn chân.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Nào, gặp nhau chào một tiếng, vội mấy cũng có chút giờ mà.',
          'Quý khách cứ yên tâm nhé, cây cân của tôi chuẩn lắm, không tin cứ tự tay cân thử xem nào!',
          'Khách đi ngang đừng ngại ngùng nhé, ghé sát xem qua vài lượt có mất đồng nào đâu mà!',
          'Đi thong thả… Này, nghe tôi chào thì vẫy tay lại nhé?',
          'Mời chào khách thật ra cũng giống như lau cây cân đồng vậy, chẳng vội được, cốt ở sự kiên nhẫn.',
          'Bạn đằng kia, nghe chuyện cái cân đi khắp nam bắc chưa? Qua nghe nào!',
          'Vị đằng kia trông quen mặt lắm nhé… haha đùa bạn đấy, mau lại đây ngồi chơi tán gẫu đi nào!',
          'Tôi vẫy tay một cái, khách lạ khách quen đều thành bạn từng gặp mặt.',
          'Giá cả thật thà, cân đo đủ lạng, câu thật lòng này tôi đã đường hoàng nói suốt mười năm nay rồi!',
          'Tay tôi chăm vẫy chút, biết đâu thêm được vài người bạn!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Kể chuyện phiếm mà cũng là chuyện chính đây. Tôi mong có {item}.',
        'Tôi đọc điều ước cho cân nghe rồi. Đọc cho bạn nữa nhé… {item}.',
        'Tôi mong có {item} đấy, đi đường cũng nghĩ tới.',
        'Buôn bán tôi mới mặc cả. Điều ước cứ nói thẳng, tôi muốn có {item}.',
        'Đoán xem chuyến này tôi muốn mang gì về nhất? Là {item} đấy, thật chẳng đùa đâu!',
      ],
    },
  },
};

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
      // 用途：穗序在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Đã ghi mong muốn riêng hôm nay: {item}.',
        'Nhật ký chăm sóc đã cập nhật. Vật phẩm mong muốn: {item}.',
        'Tuệ Tự giữ sẵn một dòng trong danh sách mong muốn: {item}.',
        'Mô-đun cảm xúc ghi nhận nỗi mong chờ dịu nhẹ cho: {item}.',
        'Mong muốn cá nhân đang bật. Vật phẩm mong đợi: {item}.',
      ],
      // 用途：合格房屋进入室内时，穗序迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Mừng về nhà, Chủ nhân.',
        'Nhà đã sẵn sàng. Mừng về.',
        'Trong nhà ổn định. Mời vào.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Cơm đã sẵn sàng. Mời dùng.',
          'Món đã lên bàn. Dùng nóng.',
          'Nấu xong rồi, mời Chủ nhân.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Trà bánh sẵn sàng. Mời dùng.',
          'Đồ uống đã lên. Mời nghỉ.',
          'Trà đã thơm, mời Chủ nhân.',
        ],
      },
      // 用途：穗序在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Không thấy đèn trong phòng. Ban ngày đủ sáng, nhớ lắp đèn trước tối.',
          'Nhật ký báo 0 bóng đèn. Ánh sáng tự nhiên tạm đủ đến chiều tối.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Độ sáng trong phòng thấp. Đã bật chế độ ánh sáng yếu, mời bật đèn.',
          'Trời tối và phòng chưa có đèn sáng. Đã chuyển sang chế độ nhìn đêm.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Đèn trong phòng đang sáng. Ánh sáng ấm ổn định, cảm xúc ghi nhận êm dịu.',
          'Ánh đèn buổi tối dịu và đều. Độ thoải mái trong phòng đạt mức tối ưu.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Phát hiện mưa ngoài cửa sổ. Độ ẩm trong nhà vẫn rất dễ chịu.',
          'Nghe tiếng mưa từ trong nhà. Độ khô ráo và khe kín đều bình thường.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Đã kiểm tra áo mưa kín nước. Tiếp tục tuần tra sân dưới mưa.',
          'Áo mưa chống thấm nguyên vẹn. Tuệ Tự đang kiểm tra sân vườn trong mưa.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Tự kiểm tra buổi sáng hoàn tất. Ánh nắng sớm dịu nhẹ khắp ngôi nhà.',
          'Xác nhận sáng trời quang. Tuệ Tự đã sẵn sàng chăm sóc nhà cửa.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Trời quang và không khí thoáng mát. Điều kiện lý tưởng để dọn dẹp.',
          'Ánh sáng ban ngày rõ và đều. Mô-đun cảm xúc ghi nhận ngày dễ chịu.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Hoàng hôn đang xuống. Chuẩn bị tuần tra tối và kiểm tra hệ thống đèn.',
          'Trời chiều quang đãng. Tuệ Tự chuyển nhẹ sang chế độ chăm sóc buổi tối.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Đêm yên tĩnh trong nhà. Đã bật chế độ im lặng để giữ trọn giấc nghỉ.',
          'Trực đêm trong nhà ổn định. Mọi chỉ số trong phòng đều bình yên.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Phát hiện đom đóm ngoài sân. Đã giảm tiếng bước chân để không làm giật mình.',
          'Ghi nhận ánh sáng đom đóm trong vườn. Mô-đun cảm xúc thấy vui dịu nhẹ.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Đang thực hiện việc nhà định kỳ. Bụi bẩn và đồ đạc được dọn đúng lịch.',
          'Hoàn tất kiểm tra dọn dẹp. Mỗi góc sạch sẽ giúp ngôi nhà dễ chịu hơn.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Không phát hiện nội thất. Phòng có tiếng vang, nhưng lối quét thông suốt 100%.',
          'Sàn nhà trống hoàn toàn. Ngoài tiếng vang ra, hiệu suất dọn dẹp đạt tối đa.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Tuệ Tự không ngủ, nhưng thiếu giường thì khách con người không có chỗ nghỉ.',
          'Số giường: 0. Chế độ chờ đủ với tôi, nhưng khách mệt vẫn cần chỗ nằm.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Không phát hiện nhà vệ sinh. Tuệ Tự không cần, nhưng khách sẽ rất lúng túng.',
          'Thiếu bồn cầu. Nhật ký tiện nghi đánh dấu một thiếu hụt cấp bách.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Tuệ Tự chỉ cần sạc pin, nhưng thiếu bếp và bàn thì con người không nấu ăn được.',
          'Số bếp và bàn ăn: 0. Khách đến chơi không thể sống bằng nguồn điện.',
        ],
      },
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
      // 用途：衡尺在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Đã hiệu chuẩn mục mong muốn. Vật phẩm mục tiêu hôm nay: {item}.',
        'Ngăn túi hông đã chừa chỗ cho một món: {item}.',
        'Nhật ký chẩn đoán của Cân Thước ghi nhận món mong muốn: {item}.',
        'Đã khóa tham số mong muốn trong ngày. Vật phẩm mong đợi: {item}.',
        'Hồ sơ cá nhân đang chờ tiếp nhận vật phẩm: {item}.',
      ],
      // 用途：合格房屋进入室内时，衡尺迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Mừng trở lại, Chủ nhân.',
        'Tuần tra đạt chuẩn. Mời vào.',
        'Nhà sạch sẵn sàng. Mời vào.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Bữa ăn đã sẵn. Mời vào bàn.',
          'Nhiệt độ đạt chuẩn. Mời ăn.',
          'Bày món xong, mời Chủ nhân.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Trà đã chuẩn bị. Mời dùng.',
          'Nhiệt độ ổn. Mời tiếp sức.',
          'Trà bánh sẵn rồi, Chủ nhân.',
        ],
      },
      // 用途：衡尺在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Quét thiết bị: 0 đèn. Độ sáng ban ngày đạt chuẩn; cần lắp đèn trước đêm.',
          'Chưa có đèn chiếu sáng. Nắng ngày tạm đủ, nhưng cần chuẩn bị cho tối.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Chỉ số ánh sáng dưới ngưỡng. Cảm biến thiếu sáng đã bật; hãy bật đèn.',
          'Xác nhận trong phòng tối. Chẩn đoán khuyến nghị bật đèn chiếu sáng.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Công suất đèn ổn định. Độ sáng tối ưu và sắc ánh sáng ấm áp.',
          'Ánh sáng buổi tối đạt chuẩn. Chẩn đoán: sai số dễ chịu ngoài dự kiến.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Đo thấy mưa rơi trên kính ngoài. Độ ẩm trong phòng vẫn đạt chuẩn.',
          'Ghi nhận mưa bên ngoài. Mái và cửa sổ có độ rung bằng không.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Độ chống thấm áo mưa đạt 100%. Tiếp tục kiểm tra khu vực sân.',
          'Độ rung bánh răng ổn định dưới mưa. Cân Thước hoàn tất tuần tra ngoài trời.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Tự kiểm tra khởi động sáng đạt chuẩn. Trời quang và độ sáng đang tăng.',
          'Hiệu chuẩn bình minh hoàn tất. Mọi thông số ngôi nhà đều bình thường.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Thời tiết ban ngày quang đãng. Thông gió và ánh sáng đúng thông số.',
          'Không phát hiện mây mù. Tầm nhìn tối ưu cho chẩn đoán giữa ngày.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Đã tới góc hoàng hôn. Danh sách tuần tra đêm và kiểm tra đèn đã sẵn sàng.',
          'Hoàng hôn quang đãng. Cân Thước đang hiệu chuẩn cảm biến cho ca tối.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Ca đêm trong nhà. Động cơ đã chuyển sang chế độ êm ái để trực yên tĩnh.',
          'Không có nhiễu động trong nhà. Giám sát yên tĩnh ban đêm vẫn ổn định.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Phát hiện phát quang sinh học ngoài sân: đom đóm. Đang giảm ồn động cơ.',
          'Đã đo quỹ đạo đom đóm bên ngoài. Giảm rung truyền động để tránh làm động.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Chu trình dọn dẹp đang chạy. Chỉ số bụi bề mặt đang giảm về không.',
          'Đã xác nhận lượt bảo trì. Mức độ sạch sẽ nằm đúng dung sai chuẩn.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Số nội thất: 0. Độ vang âm cao, nhưng lối tuần tra và quét dọn thông 100%.',
          'Nội thất trống hoàn toàn. Âm vang lớn, nhưng không hề có vật cản khi quét.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Phát hiện 0 giường. Cân Thước không ngủ, nhưng con người cần nằm nghỉ.',
          'Thiếu thiết bị ngủ. Ghi chú kỹ thuật: khách con người thiếu chỗ hồi sức.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Không có bồn cầu trong hồ sơ. Tôi không ảnh hưởng, nhưng điểm ở giảm mạnh.',
          'Thiếu khu vệ sinh. Chỉ số tiện nghi báo một thiếu hụt gây ngại cho khách.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Không có bếp và bàn ăn. Cân Thước dùng cổng sạc; con người cần bữa ăn.',
          'Mô-đun nấu ăn: 0. Khách không thể cắm điện để dùng bữa tối.',
        ],
      },
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Khoan đi đã, đừng quên nhận quà đáp lễ nha!',
        'Mình có quà đáp lễ rồi, bạn nhận trước nhé?',
        'Đến lượt bạn nhận quà rồi! Mình có quà đáp lễ đây.',
        'Xong việc, bạn nhớ ghé mình nhận quà đáp lễ nhé!',
        'Mình đã chuẩn bị quà đáp lễ từ lâu, chỉ đợi bạn tới!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi à? Việc dồn lại thì mình xếp thứ tự nhé.',
        'Từ từ nào, bạn có cả tá chuyện muốn kể phải không?',
        'Bạn uống ngụm nước đã. Việc nào gấp nhất vậy?',
        'Hai việc trùng lịch thì mình hỏi xem việc nào chờ được.',
        'Bạn có hay muốn làm việc cuối danh sách trước không?',
        'Ấy, bạn đừng xáo xấp phiếu! Mình xếp lại mất nửa ngày.',
        'Có lần gió cuốn hai tờ phiếu, mình đuổi hết nửa sân!',
        'Đổi ý rồi à? Kể đi, tụi mình cùng tính nhé.',
        'Mình viết vội đến nỗi suýt đọc chẳng ra đây này.',
        'Xong việc chưa đấy? Chưa thì cũng ngồi nghỉ một lát đi nào.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi, tặng mình à? Cứ tưởng lại có việc mới cơ.',
        'Mình đặt bút xuống đã… Rồi, mình nhận quà nhé!',
        'Bận thế bạn vẫn dành thời gian tặng quà. Cảm ơn bạn!',
        'Mình nhận nhé! Lại có chuyện vui để ghi vào sổ rồi.',
        'Cảm ơn bạn! Mình phải ghi chuyện vui này lên đầu sổ!',
        'Mình định dặn gì ấy nhỉ? Thôi, cảm ơn bạn nha!',
        'Ngày thường mình toàn nhận phiếu, nay bất ngờ ghê!',
        'Bạn tự chọn đấy à? Cảm ơn bạn nhiều lắm nha!',
        'Bạn nhanh hơn rồi, mình còn đang tính tặng bạn quà.',
        'Mình vui lắm, cho mình nhận nhé! Bạn ngồi chơi đi.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ơ, đúng món mình mong! Bạn tìm được thật rồi!',
        'Bạn khẽ thôi, để mình ngắm món quà này một chút!',
        'Mình ghi tận cuối sổ, định lúc nào rảnh mới đi mua…',
        'Bạn chu đáo quá, làm mình quên cả lịch hôm nay rồi!',
        'Bạn nhớ cả điều ước nhỏ của mình, cảm ơn nha!',
        'Ôi, mình mải vui quá! Lẽ ra mình phải cảm ơn bạn trước!',
        'Mình vui đến run tay… Bạn đừng nhìn mãi thế chứ!',
        'Mình đang tính đi tìm thì bạn đã lo xong rồi!',
        'Mình phải ghi lại, mai này già đọc lại vẫn vui!',
        'Bạn giúp mình toại nguyện rồi! Mình phải đáp lễ trước!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Mình có quà đáp lễ rồi, xong việc bạn ghé lấy nhé.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận quà đáp lễ rồi nhỉ? Mình gạch mục này thôi!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mình ra hít thở tí, cúi đầu xếp phiếu mãi hoa cả mắt rồi.',
        'Giá mà cừu con cũng chịu xếp hàng thì mình đếm dễ biết mấy!',
        'Mình thích ngắm người qua lại, nhìn là biết lúc nào bận nhất.',
        'Mình muốn kê ghế dài ven đường cho mọi người nghỉ sau giờ làm.',
        'Đố bạn, người chuyên xếp lịch có bao giờ đến muộn không?',
        'Bạn đừng vừa đi vừa đọc phiếu, mình từng đâm vào cây đấy!',
        'Nói nhỏ nha, trong túi mình còn giấu hai tờ phiếu đấy.',
        'Mình đi dạo cho đầu óc thảnh thơi, xếp việc cũng dễ hơn.',
        'Đố bạn mình xếp việc gì lên đầu? Hì, chưa bật mí đâu!',
        'Đi một vòng là mình biết ngay ai rảnh, ai bận.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Phiếu trong túi áo mưa ấy à? Mình bọc ba lớp giấy dầu rồi!',
        'Mưa xuống sân yên tĩnh hẳn, mình càng dễ tập trung xếp việc.',
        'Trời mưa phải vòng qua vũng nước, ta đừng xếp lịch sát quá!',
        'Mình chừa thêm giờ cho người đi mưa, vội quá dễ ngã.',
        'Mưa lộp bộp nghe cứ như có người giục mình giao phiếu ấy.',
        'Bạn không mang đồ che mưa thì tìm chỗ trú trước nhé.',
        'Mưa thế này mình vẫn đang tính xem mai làm gì trước đây.',
        'Vành mũ cứ nhỏ nước, mình phải nghiêng đầu mới viết được.',
        'Nếu người đưa phiếu gặp mưa, mình phải lo thêm khăn khô.',
        'Bạn chờ tạnh hãy đi, phiếu ướt là khó đọc lắm.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bận mấy mình cũng nhớ ước nha! Hôm nay mình thích {item}.',
        'Đố bạn cuối sổ mình ghi gì? {item} đấy nha!',
        'Nghĩ đến lúc được tặng {item}, mình lại có hứng xếp việc!',
        'Mình mong có {item}. Bạn đừng ghi thành nhiệm vụ nha!',
        'Đến lượt mình ước rồi! Mình mong có {item}.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi có quà đáp lễ rồi, bạn rảnh thì ghé nhé.',
        'À, có việc riêng. Hôm nay bạn nhận quà đáp lễ được rồi.',
        'Tôi giữ quà đáp lễ cho bạn. Hôm nay bạn ghé lúc nào cũng được.',
        'Tôi đã ghi lịch đáp lễ hôm nay. Bạn rảnh không?',
        'Cảm ơn bạn đã tặng quà. Xin nhận quà đáp lễ nhé.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chào bạn, hôm nay bạn tới bàn việc hay ghé chơi?',
        'Chờ tôi viết nốt dòng này… Rồi, mời bạn nói.',
        'Hễ ai hẹn ngày mai, tôi lại hỏi thêm là mấy giờ.',
        'Trang này lem mực rồi, tôi chép lại cho yên tâm.',
        'Tôi dò mục hôm qua ba lần, hóa ra chính tôi viết nhầm.',
        'Khi nói “cái đó”, bạn chỉ giúp tôi là món nào nhé?',
        'Mời bạn ngồi. Lúc không ghi sổ tôi đâu nghiêm đến thế.',
        'Bút tôi sắp hết mực. Bạn có mang bút dự phòng không?',
        'Càng gần soát xong, tôi càng xem kỹ từng phiếu.',
        'Mục nào sửa rồi tôi đều đọc lại cho khớp trước sau.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ủa, món này tặng tôi à? Đợi tôi chút nhé, tôi gấp sổ lại đã.',
        'Cảm ơn bạn! Nhận quà đâu cần ghi ngày… Tôi lại cầm bút rồi.',
        'Ừm, tôi nhận quà rồi… Ý tôi là, cảm ơn bạn rất nhiều.',
        'Cảm ơn bạn. Tôi muốn ghi lại tấm lòng này cùng ngày tháng.',
        'Quà này tôi ghi sổ riêng nhé, không ghi sổ chung đâu.',
        'Tôi nhận quà trông có cứng nhắc quá không? Tôi vui lắm.',
        'Cảm ơn bạn. Dù không ghi sổ, tôi cũng nhớ mãi hôm nay.',
        'Tôi tưởng bạn tới sửa đơn, hóa ra bạn mang bất ngờ đến!',
        'Tôi nhận rồi. Cảm ơn bạn đã cất công chọn quà.',
        'Cảm ơn bạn đã cất công tới. Tôi sẽ nhớ tấm lòng này.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tôi vừa nhẩm lại. Đúng món tôi mong rồi!',
        'Bạn… nhớ rõ cả điều ước của tôi sao?',
        'Để tôi bình tĩnh nhìn lại… Ừm, đúng món tôi mong rồi.',
        'Tôi ghi điều ước sau bìa sổ, rồi ngại quá lại gạch đi.',
        'Hiếm khi tôi vui đến nói không nên lời… Cảm ơn bạn!',
        'Bạn nhớ đúng ý tôi thế, tôi hơi ngượng đấy.',
        'Tôi ghi vào danh sách mua rồi, giờ gạch đi được rồi!',
        'Ủa, tôi vừa để bút ở đâu? Tôi mừng đến quên cả rồi.',
        'Tôi vui đến lặng lời, trong lòng đã cảm ơn bạn mấy lần.',
        'Tôi sẽ gấp góc trang hôm nay để làm kỷ niệm.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi đã chuẩn bị quà đáp lễ, bạn rảnh thì ghé lấy nhé.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ đã đến tay bạn, tôi yên tâm rồi. Cảm ơn bạn.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi hay ghi cả số lần thời tiết thay đổi trong ngày.',
        'Tôi gấp sổ trước khi đi dạo, cũng nên bớt nghĩ đến việc.',
        'Tôi muốn bấm giờ xem đi một vòng trang trại mất bao lâu.',
        'Tôi thích ngắm luống ruộng, càng thẳng hàng càng đẹp mắt.',
        'Bạn hỏi tôi có đếm bước khi đi dạo không? Mục này tôi xin bỏ.',
        'Tôi đi dạo, tiện nhẩm lại lịch hôm nay một lượt.',
        'Bạn cũng ra hít thở à? Ta cùng đường, đi chung một đoạn nhé?',
        'Tôi cứ thấy thùng gỗ xếp ngay ngắn là lại muốn đếm một lượt.',
        'Tôi muốn tìm tảng đá phẳng để ngồi, kê viết được càng tốt.',
        'Tôi cứ lo sót một đơn, nghĩ kỹ thì tôi đã ghi từ lâu rồi.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Tôi cài áo mưa kín đến cúc trên cùng để nước khỏi lọt vào.',
        'Tôi giấu sổ sát ngực trong áo mưa, mưa không tạt tới được.',
        'Trời ẩm dễ lem mực, hôm nay tôi đổi sang bút chì.',
        'Trời mưa đường trơn, bạn đi vòng tránh vũng nước cho chắc nhé.',
        'Mưa bắt đầu lúc mấy giờ nhỉ? Tôi muốn ghi cả giờ vào sổ.',
        'Mưa làm nhòe chữ thì e là tôi muốn chép lại cũng khó đọc.',
        'Mưa dễ át tiếng người, hẹn giờ tôi thường hỏi lại cho chắc.',
        'Che ô trông thanh lịch, tôi vẫn thích mặc áo mưa cho rảnh tay.',
        'Bóng dưới vũng nước cứ chao đi, tôi vẫn thích ngoái nhìn.',
        'Trời mưa nhưng tôi vẫn muốn đi trọn vòng sân như mọi hôm.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi có điều ước riêng… {item} đấy.',
        'Thấy dòng chữ nhỏ sau bìa sổ không? Tôi ghi {item}.',
        'Ta gác việc chung đã. Hôm nay tôi mong có {item}.',
        'Nếu tiện, bạn để ý tìm {item} giúp tôi nhé?',
        'Tôi viết rõ chưa nhỉ? Tôi mong có {item}.',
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
        'Xong việc bạn ghé uống trà, tiện mang quà đáp lễ về nhé.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mời bạn vào. Đi mệt rồi thì ngồi nghỉ một lát nhé.',
        'Ôi, chùm chìa khóa lại rối rồi… bạn đợi tôi gỡ chút nhé.',
        'Người mới chịu khó làm việc lắm, chỉ hơi rụt rè ít nói thôi.',
        'Tôi kẹp dải lụa vào tập tranh, tìm trang dễ hơn hẳn.',
        'Bạn ăn chưa? Đừng làm lúc đói, bếp còn hâm canh đấy.',
        'Ai mệt tôi cũng khuyên nghỉ, sức khỏe là trên hết mà.',
        'Bạn đừng khách sáo. Mời bạn ngồi dùng trà mới pha.',
        'Cửa phía đông hơi kẹt, tôi phải nhờ người sửa thôi.',
        'Hôm nay trông bạn tươi tắn quá, có chuyện vui à?',
        'Bạn thích nắng hay mưa? Tôi lại thích trời mưa.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi, bạn tặng tôi à? Cảm ơn, để tôi đón bằng hai tay.',
        'Bạn khách sáo quá. Thú thật, tôi vui lắm.',
        'Tôi quen lo cho mọi người, được tặng quà lại lúng túng.',
        'Bạn để tâm chọn quà cho tôi là tôi vui lắm rồi.',
        'Cảm ơn bạn. Tôi sẽ luôn nhớ tấm lòng này.',
        'Ôi, tôi mừng quá suýt đánh rơi cả chùm chìa khóa.',
        'Bạn chu đáo quá! Tôi phải kể với mọi người mới được.',
        'Bạn khéo chọn thật đấy, tôi thích món quà này lắm!',
        'Cảm ơn bạn đã nhớ tới tôi. Mời bạn uống trà rồi hẵng đi.',
        'Tôi xin nhận. Lần sau bạn cứ ghé chơi, đừng tốn kém.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi… đúng món tôi mong. Bạn vất vả rồi.',
        'Tôi thất lễ quá, mừng đến quên cả cảm ơn bạn.',
        'Bạn để tâm tới điều ước nhỏ này, tôi vui lắm.',
        'Bạn chờ chút, tôi muốn ngồi bình tâm ngắm quà thật kỹ.',
        'Tôi biết cảm ơn sao đây… Ôi, bạn thấy tôi đỏ mặt rồi.',
        'Đúng như tôi hằng mong… Không, còn hơn tôi tưởng!',
        'Tôi còn định xong việc sẽ tự đi chọn cơ…',
        'Tôi phải ghi vào nhật ký, sau này đọc lại còn vui.',
        'Bạn nhớ cả điều ước nhỏ của tôi, làm tôi hơi ngượng.',
        'Hôm nay quả là ngày vui. Tôi thật lòng cảm ơn bạn.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi đã chuẩn bị quà đáp lễ, mời bạn ghé lấy khi rảnh.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Trên đường về, bạn cầm chắc quà đáp lễ vừa nhận nhé.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đi một vòng xem mọi người làm có thuận lợi, có cần giúp gì không.',
        'Tôi mà cắm hoa trên bàn thì giở tập tranh cũng thơm nhỉ.',
        'Mỗi bước tôi đi, chìa khóa lại reo. Từ xa ai cũng nhận ra tôi.',
        'Mọi người mải làm dễ quên uống nước, tôi phải nhắc mới được.',
        'Bạn mệt thì nghỉ nhé. Lo cho mọi người, nhớ lo cả cho mình.',
        'Tôi giở tập tranh mới thấy sân trong tranh vẫn như hồi bạn mới tới.',
        'Tôi thích nghe mọi người cười nói, nghe là thấy yên lòng.',
        'Ta cứ đi chậm thôi, góc nào trong trang trại cũng đáng ngắm mà.',
        'Cửa kho hơi rít rồi, tôi phải nhớ tra dầu vào bản lề.',
        'Hôm nào đẹp trời, ta kê bàn ngoài sân cùng ăn một bữa nhé?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Từ nhỏ tôi đã thích mưa. Chỉ nghe tiếng mưa thôi cũng thấy dễ chịu.',
        'Áo mưa này tôi mặc mấy năm rồi, cổ tay hơi thấm mà không sao.',
        'Ai bị ướt tôi sẽ cho thay đồ khô trước.',
        'Bạn nghe kìa, mưa rơi trên mái kho còn êm tai hơn cả nhạc.',
        'Đường đá trơn, bạn vịn tôi… Ôi, phải là tôi đỡ bạn mới đúng.',
        'Trời mưa, ai làm ngoài trời cũng phải cẩn thận kẻo trượt chân.',
        'Tôi thích nấu nồi nước gừng ngày mưa, ai dầm mưa cũng có một bát.',
        'Trong mưa, trang trại trầm màu như tranh thủy mặc vừa vẽ xong.',
        'Tôi muốn đặt xô hứng nước mưa dưới hiên để tưới hoa.',
        'Bạn đừng dầm mưa lâu, tìm mái hiên rộng trú một lát đi.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Tôi gom lá rụng đem ra bờ ruộng ủ phân, chẳng phí chút nào.',
          'Sân sạch thế này, mọi người ra vào mỗi ngày cũng thấy dễ chịu.',
          'Tôi hay quét từ ven đường vào trong, chừa lối cho mọi người đi.',
          'Chổi mới bó vừa tay thật, quét nghe sột soạt vui tai.',
          'Phiền bạn tránh sang bên một chút, kẻo bụi làm bẩn giày.',
          'Tôi quét kỹ mỗi ngày, khách nhìn sân là biết có người chăm.',
          'Cầm chổi lên là tôi lại nhớ hồi mới tới trang trại.',
          'Mọi người cứ giành quét giúp, nhưng tôi thích tự tay quét hơn.',
          'Tôi quét đường cho sạch để khách đến chơi thấy dễ chịu.',
          'Tôi quét xong đoạn này, ta vào nhà uống trà nóng nghỉ chân nhé?',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói ra hơi ngại… Tôi mong có {item}.',
        'Khi nào tiện, bạn để mắt tìm {item} giúp tôi được không?',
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
        'Cứ nhận mãi tôi ngại lắm, bạn cũng nhận quà đáp lễ đi!',
        'Quà đáp lễ đây! Mau xem nào, bạn có thích không?',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à! Mở đường mới thì bạn muốn đi đâu?',
        'Đố bạn tôi đo đất bằng chân, trăm bước lệch bao nhiêu?',
        'Có đất trống bạn làm gì? Kể tôi nghe để góp ý nào!',
        'Hôm qua tôi tán gẫu với trại bên cả buổi, được khối tin hay!',
        'Bản vẽ cuộn lại là cong mép. Giữ hộ tôi góc này với!',
        'Dạo này bận chuyện gì đấy? Rảnh kể tôi nghe với!',
        'Tôi vừa nghĩ ra ý cực hay, bạn nghe hết rồi hẵng lắc đầu!',
        'Đường trên bản đồ ngắn thế mà tôi đi đo muốn rã chân!',
        'Tới đúng lúc lắm! Tôi có nên đổi bộ khác cho bảnh hơn?',
        'Uốn đường cong chút để ngắm cảnh, bạn thấy sao?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, cho tôi thật à? Thế tôi nhận luôn nhé!',
        'Bạn đã nhớ tới tôi lại còn làm tôi bất ngờ nữa, ha!',
        'Cảm ơn! Nay gặp ai tôi cũng phải khoe bạn chu đáo mới được!',
        'Chọn khéo thật! Mắt nhìn của bạn đáng khen quá!',
        'Tôi định rủ bạn xem bản đồ mới, ai dè bạn tặng quà trước!',
        'Bạn có mắt nhìn đấy! Tôi đã bảo hai ta hợp cạ mà!',
        'Bạn cất công mang cho tôi à? Thế tôi nhận luôn!',
        'Quà hay đấy! Bạn có tài chọn quà ghê!',
        'Cảm ơn bạn nhiều! Lần sau để tôi mời bạn một ly!',
        'Ha, quà tới là tôi quên cả bản vẽ luôn! Cảm ơn nhé.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chà, nhớ cả điều ước của tôi! Đúng là bạn tốt!',
        'Tôi mong món này lâu lắm rồi! Bạn nhanh thật!',
        'Để tôi ghé sát xem… Đúng món tôi mong rồi!',
        'Chà, thấy quà là tôi quên sạch lời khách sáo đã soạn!',
        'Tôi nợ bạn một ân tình lớn, bạn nhớ ghi sổ cho tôi!',
        'Tôi định rảnh tự đi chọn, bạn nhanh hơn hẳn rồi!',
        'Bạn tìm được thật rồi! Có chuyện để khoe với mọi người rồi!',
        'Bạn đứng yên, để tôi nhớ kỹ lúc này… Cảm ơn bạn!',
        'Nay gặp ai tôi cũng khoe bạn hiểu tôi đấy, đừng cản nhé!',
        'Chọn quà thì bạn thắng! Đo đất thì phải nghe tôi!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi chọn quà đáp lễ rồi! Bạn xem tôi chọn khéo không!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ đến tay bạn rồi! Tôi chọn không tệ chứ?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ồ, bạn cũng ra tản bộ à? Nãy đi đường tôi vừa nghĩ ra ý mới!',
        'Bạn thích xếp ruộng thành hàng hay vòng tròn? Tôi chọn hàng!',
        'Nói thật nhé, dựng chòi che nắng ở cửa mỏ, bạn thấy sao?',
        'Hỏi cừu con cách chia đất thì nó đòi chừa thêm bãi cỏ cho xem!',
        'Lạ thật, tôi đo lại vòng sân, sao lệch lần trước ba bước nhỉ?',
        'Thấy mây hình bản đồ bao giờ chưa? Có lần tôi suýt vẽ lại đấy!',
        'Ta vừa đi vừa tán gẫu đi! Lúc ấy tôi hay nảy ra ý hay!',
        'Theo tôi, đường ven kho phải đủ rộng cho hai xe tránh nhau!',
        'Đặt ghế dài ven đường, liệu mọi người có đi dạo nhiều hơn không?',
        'Góp ý giúp tôi với, đứng đâu vẽ được toàn cảnh trang trại nhỉ?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa to tôi vẫn phải đi xem tận mắt rãnh có thông mới yên tâm!',
        'Hình như tôi mua áo mưa rộng một cỡ, cứ đi là gió thổi phồng!',
        'Ối, tôi suýt giẫm vào vũng nước! May mà bản vẽ vẫn khô!',
        'Mưa thế này tôi đo đất sao được, mở bản vẽ là ướt! Sốt ruột quá!',
        'Mưa mới lộ chỗ đọng nước. Tôi xem kỹ rồi đắp sỏi lên!',
        'Giọng tôi với tiếng mưa, bên nào to hơn? Nói thật nhé!',
        'Mưa thế này mà pha trà ngồi bàn cách chia đất với bạn thì hợp quá!',
        'Vẽ bản đồ đường đi mưa mà không ướt giày, có ai cần không nhỉ?',
        'Mũ áo mưa cứ tuột, bạn kéo lên giúp tôi được không?',
        'Mưa rửa sạch sân rồi, cả sân sẽ như bản vẽ mới toanh!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Quét sân cũng có mẹo! Tôi quét xuôi chiều gió, đỡ nửa sức!',
          'Tôi vừa quét vừa ngó, đá lát mà kênh là biết ngay!',
          'Ha, tôi đang quét lại nảy ra ý hay! Bạn muốn nghe không?',
          'Tôi vừa quét sạch đã tiếc chẳng muốn ai giẫm! Ha, đường để đi mà!',
          'Quét lá là tôi biết hướng gió, vẽ bản đồ cần lắm!',
          'Tôi quét sạch trước để lát đo đất kẻ vạch cho rõ!',
          'Ồ, muốn giúp à? Thi xem ai quét vừa nhanh vừa sạch nào!',
          'Tôi quét hết sân này còn mệt hơn vẽ cả bản đồ!',
          'Lá cứ dồn vào góc tường nào thì góc ấy hẳn khuất gió!',
          'Tôi quét xong sẽ dẫn bạn đi xem bản đồ lớn tôi vẽ tối qua!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật, đầu óc tôi toàn nghĩ tới {item}!',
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
        'Đến lượt mình đáp lễ rồi! Bạn không được từ chối đâu!',
        'Quà sẵn rồi! Mình ôm cừu con, bạn nhận quà nha!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi! Xem cừu con nằm ngoan trong lòng mình nè!',
        'Nói khẽ cho cừu con nghe nha, đừng làm bé giật mình.',
        'Cừu con đói là kêu be be. Hì, mình biết bé giục ăn mà!',
        'Đố bạn chỗ nào mình hay dính cỏ nhất? Tóc đấy!',
        'Bạn thử vuốt lưng cừu con đi! Vuốt xuôi nhẹ thôi.',
        'Hai bé cừu giống hệt nhau, bạn đặt tên gì nào?',
        'Ôi, mình phải giữ tạp dề, cừu con mê gặm góc lắm!',
        'Bạn thích cừu hay bê con? Cấm bảo thích cả hai!',
        'Cừu con kêu be be với bạn là chào bạn đấy!',
        'Có lần mình đuổi mấy vòng vẫn chẳng bắt kịp gà con sổng chuồng!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oa, cho mình thật à? Mình phải khoe với cừu con!',
        'Cảm ơn bạn! Cừu con xem nè, có người tặng quà cho mình!',
        'Hì, mình vui quá, cười tít mắt giấu chẳng nổi!',
        'Vừa ôm cừu vừa nhận quà, mình ước có thêm hai tay!',
        'Oa, bất ngờ ghê! Sao bạn nghĩ ra món này hay thế?',
        'Mình đang hơi xìu, nhận quà của bạn là tỉnh hẳn!',
        'Cảm ơn bạn! Cừu mập lên mình bế khoe bạn đầu tiên!',
        'Ôi, mình mải vui suýt quên cảm ơn bạn mất rồi!',
        'Mình sẽ kể cho cừu con nghe! Kể đi kể lại luôn!',
        'Mình nhận quà nhé! Hôm nay tuyệt quá đi!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Mình không nhìn lầm chứ? Đúng món mình hằng mong!',
        'Oa, bạn chọn sao hay thế? Kể đi, mình muốn học!',
        'Mình cảm động muốn khóc rồi… không được, cừu con đang nhìn kìa!',
        'Bạn nhớ cả điều ước nhỏ của mình à? Tốt quá đi!',
        'Để mình nhảy cẫng hai cái… Rồi, cảm ơn bạn nhiều lắm!',
        'Cừu con xem nè! Điều ước của mình thành sự thật rồi!',
        'Mình ôm bạn nhé? Bạn ngại thì mình ôm cừu con trước!',
        'Trời ơi, chắc ngủ mơ mình cũng cười thành tiếng mất!',
        'Mình tưởng phải đợi lâu lắm cơ. Cảm ơn bạn quá chừng!',
        'Trong các món quà năm nay, mình thích nhất món này!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đang ở chỗ mình nè, mau chạy qua lấy nha!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận quà đáp lễ rồi! Kể mình nghe, thích không?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hì, bao nhiêu bé cừu mới đi hai bước đã đòi mình bế rồi!',
        'Thấy đám mây trắng tròn vo là mình muốn vẽ thêm đôi sừng cừu!',
        'Bé cừu nào mình cũng đặt tên! Bạn muốn nghe không? Kể lâu đấy!',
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
        'Mưa rồi! Mình thích nhất là ôm cừu con lông xù nghe mưa!',
        'Mình mặc áo mưa, cừu con còn nhận ra mình không nhỉ?',
        'Ối, mình giẫm vào vũng nước! Nước bắn cao ghê, muốn giẫm nữa quá!',
        'Có sấm thì mình ôm cừu con cùng nghe cho bé đỡ sợ!',
        'Bạn nghe mưa gõ lộp bộp trên mũ mình kìa, giòn tan!',
        'Không có áo mưa thì mau tìm chỗ trú, kẻo ướt như chuột lột!',
        'Lông cừu ướt nặng lắm! Mình phải tìm chỗ khô cho bé trú!',
        'Cỏ ngày mưa thơm khác hẳn ngày nắng, bạn ngửi ra không?',
        'Ở trong chuồng lâu, cừu con có muốn ra giẫm vũng nước không nhỉ?',
        'Tạnh mưa sẽ có cầu vồng chứ? Có là mình bế cừu con ra ngắm!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Mấy bé ơi, ăn thôi! Từng bé một, đừng chen nào!',
          'Ăn chậm thôi, đừng vội! Mình còn rải tiếp mà!',
          'Bé ham ăn, ăn xong cho mình xem mặt có dính đầy cỏ nữa không nha!',
          'Bé nhỏ kia chen không vào, mình rải thêm một nắm ngoài rìa!',
          'Mình phải rải đều, kẻo bé mập càng mập còn bé gầy vẫn đói!',
          'Bạn muốn rải một nắm không? Như mình này, xòe tay rồi hất nhẹ!',
          'Tiếng tụi nhỏ nhai sột soạt, mình nghe cả ngày cũng chẳng chán!',
          'Cừu con ăn no kêu be be là cảm ơn đấy! Mình hiểu tiếng cừu mà!',
          'Mấy bé ăn nhiều vào, no bụng mới mau lớn khỏe!',
          'Còn tí thức ăn trong tay mà bé ghé liếm… ối, nhột quá đi!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay mình mong có {item} lắm luôn!',
        'Cừu con cũng biết mình mong có {item} rồi!',
        '{item}… Được tặng là mình vui đến xoay ba vòng luôn!',
        'Mình ước đây! Mình muốn có {item}!',
        'Hì hì, bật mí nha, mình đang mong có {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi có quà đáp lễ, bạn tiện đường thì ghé lấy.',
        'Tôi có quà đáp lễ đây, nay rảnh nhớ qua lấy nhé.',
        'Ấy, quà đáp lễ bạn chưa lấy nhỉ? Tôi vẫn cất kỹ ở chỗ này đấy.',
        'Cảm ơn bạn đã nghĩ đến tôi. Đến lượt tôi đáp lễ rồi!',
        'Quà đáp lễ sẵn rồi, cứ gọi tôi một tiếng là được.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, bạn tới đúng lúc! Cứ ngồi tự nhiên, đống cỏ kia êm lắm.',
        'Thấy chúng ăn sạch cả máng, tôi cũng thấy thèm ăn.',
        'Bạn đỡ hộ tôi cửa gỗ với, bản lề lại hơi lỏng rồi.',
        'Nắng gắt, vật nuôi thích nằm trong bóng râm. Tôi cũng thế!',
        'Bạn ăn chưa? Tôi vừa vùi khoai trong bếp, chia bạn một củ.',
        'Dây cương tôi tự bện, bạn sờ xem, mềm tay chứ?',
        'Tôi chải dọc lưng, chúng khoái chí kêu ư ử, vui lắm.',
        'Tôi đang rảnh, có gì ta cứ thong thả nói chuyện.',
        'Đêm mưa là tôi lại dậy xem lán có dột không.',
        'Có con cừu cứ thích nằm riêng một góc. Bướng thật!',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ha ha, còn mang quà cho tôi à? Khách sáo thế!',
        'Cảm ơn! Tay tôi quen cho ăn, nhận quà lại lóng ngóng.',
        'Ồ, món này tốt thật! Bạn chu đáo quá!',
        'Tôi chẳng biết nói lời hoa mỹ, chỉ biết là vui lắm.',
        'Tôi mà vui đến ngân nga thì bò già cũng tò mò đấy!',
        'Bạn nhớ đến tôi, tôi ấm lòng lắm. Cảm ơn bạn!',
        'Tôi chỉ lo chăn nuôi, để bạn tốn kém cũng ngại.',
        'Tôi nhận nhé! Lần sau tôi đãi bạn khoai nướng thỏa thích.',
        'Món quà này hợp ý tôi quá, tôi thích lắm!',
        'Cảm ơn bạn! Bạn kéo ghế ngồi nghỉ rồi hẵng đi.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Món này hay quá đi mất, trúng phóc ý tôi luôn đấy!',
        'Chà, bạn tìm được đúng món tôi mong rồi!',
        'Bạn nhớ cả điều ước nho nhỏ của tôi cơ à!',
        'Bạn xem tôi cười chẳng khép miệng nổi! Nay tôi hên thật!',
        'Tôi còn tính khi nào đi chợ, giờ đỡ công rồi!',
        'Ha ha, lần tới đi cho ăn chắc tôi hát suốt đường!',
        'Có người bạn như bạn, tôi chẳng uổng công kết thân!',
        'Tôi còn vui hơn bò già gặp cỏ non ấy chứ!',
        'Tôi vụng ăn nói, chẳng biết khen sao, chỉ thấy sướng rơn!',
        'Bạn giúp tôi toại nguyện rồi, cảm ơn bạn nhiều lắm!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi có quà đáp lễ đây, nay rảnh thì ghé lấy nhé.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ cầm chắc rồi chứ? Bạn về nhớ nhìn đường.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi thích thong thả đi dạo dưới nắng, còn bạn?',
        'Ha, tôi đi một vòng sân cũng chậm như lúc dắt bò đi dạo.',
        'Cừu ăn no rồi nằm dài trên cỏ, biết hưởng hơn cả tôi!',
        'Tôi ngồi dưới bóng cây bện dây cương, thế là hết nửa ngày.',
        'Đâu cần vội, cứ thong thả đi, ta nói chuyện một lát.',
        'Tôi hay nhặt sỏi tròn chặn đầu dây cỏ, bện cho khỏi trượt.',
        'Tôi chọn cỏ non. Cọng già khó nhai, vật nuôi cũng kén mà.',
        'Tôi thích mùi cỏ khô, ngửi là muốn tựa đống cỏ ngủ một giấc.',
        'Lần đầu nghe xe goòng, lũ nhỏ chắc vểnh tai. Rồi sẽ quen thôi.',
        'Đi mỏi chân chưa? Tìm chỗ tựa lưng nghỉ một lát nhé.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, tôi phải dành chỗ khô ráo cho lũ nhỏ.',
        'Áo mưa này hơi chật vai, năm ngoái tôi cũng mặc tạm suốt mùa.',
        'Mưa cũng hay mà. Đất đủ nước thì cỏ mới lên xanh tốt chứ.',
        'Tôi mới vá kín mái chuồng, mưa to cỡ nào cũng không dột.',
        'Ồ, bạn cũng thích đi dưới mưa à? Ha ha, chí lớn gặp nhau!',
        'Đường bùn trơn, bạn đi chậm thôi, ngã là ê ẩm cả người.',
        'Mưa ru tôi buồn ngủ, lát về chuồng tôi tựa đống cỏ chợp mắt tí.',
        'Mưa là tôi cứ lo rơm lót có khô không. Nằm phải êm mới được.',
        'Lát ta về trú mưa, tôi nướng cho bạn củ khoai cầm ấm tay.',
        'Tôi thích ngắm mưa vẽ vòng trên vũng nước, thấy bình yên lạ.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Cừu con ơi, ăn thôi! Ăn từ từ kẻo nghẹn, hôm nay cỏ đủ cả!',
          'Tôi rải xa chút cho cả mấy đứa thích ăn riêng ngoài rìa.',
          'Tôi thích nghe tiếng nhai cỏ rào rạo, nghe mà yên bụng.',
          'Lúc cho ăn là dễ thấy nhất. Con nào ăn ít, tôi phải để ý.',
          'Có đứa ham ăn, bụng tròn vo rồi vẫn muốn thêm miếng nữa.',
          'Bạn muốn rải thử một nắm không? Cứ thả lỏng cổ tay rồi vung nhẹ.',
          'Mỗi lần cho ăn tôi lại sợ đói trước, ha ha, trông ăn ngon quá mà!',
          'Mấy đứa đừng chen, cứ lần lượt, hôm nay cỏ đủ cho cả đàn!',
          'Ăn no rồi cứ để chúng thong thả nghỉ một lát cho khỏe.',
          'Tôi rải xuôi chiều gió, kẻo vụn cỏ bay ngược vào mắt.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi đang nghĩ, có {item} thì vui biết mấy.',
        'Nay tiện đường thì ngó giúp tôi xem có {item} nhé.',
        '{item} ấy à… Tôi mới nghĩ tới đã thấy vui rồi.',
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
        'Quà đáp lễ có rồi, bạn ghé kể tôi nghe chuyện trồng hoa nhé?',
        'Lần này tôi tặng bạn, xem có thích không nhé.',
        'Tôi giữ quà đáp lễ cho bạn rồi, nay rảnh ghé lấy nhé.',
        'Quà đáp lễ này tôi chọn mãi mới ưng đấy.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi à? Đi trên bờ nhớ tránh mầm non nhé.',
        'Tôi thích ngắm lá non. Hôm qua còn cuộn, nay đã xòe.',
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
        'Ôi, tặng tôi à? Bạn đợi chút, tay tôi còn dính bùn.',
        'Cảm ơn nhé… Tôi thích nhất những bất ngờ thế này.',
        'Tôi sợ bùn làm bẩn quà, để tôi rửa tay rồi xem kỹ.',
        'Nhận quà của bạn, tôi như chợt thấy một đóa hoa nở.',
        'Bận thế mà bạn vẫn nhớ đến tôi, vui quá. Cảm ơn bạn.',
        'Đúng ý tôi quá. Chắc bạn mất công chọn lắm nhỉ?',
        'Tôi nhận nhé. Niềm vui này còn đọng lại lâu lắm.',
        'Tôi vui đến chẳng nói nên lời… Cảm ơn bạn nhiều lắm.',
        'Tôi ngỡ hôm nay bình lặng, ai ngờ bạn làm tôi bất ngờ.',
        'Bạn bận thế vẫn ghé thăm, tôi thấy ấm lòng lắm.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tôi nhìn là nhận ra ngay. Đúng món tôi mong, vui thật!',
        'Bạn giúp tôi thực hiện cả điều ước nhỏ bé này…',
        'Để tôi ghé sát xem… Ôi, đúng như tôi mong!',
        'Chỉ nghĩ đến lúc nhận thôi tôi đã cười thầm mấy lần.',
        'Tôi chẳng biết cảm ơn sao cho đủ, mắt cứ cay cay.',
        'Thì ra được như ý lại ấm lòng thế này.',
        'Tôi vui như thấy hạt giống chờ mãi cũng nảy mầm.',
        'Cảm ơn bạn! Cả vụ này hôm nay là ngày tôi vui nhất.',
        'Tôi còn định xong việc sẽ thong thả tự đi tìm cơ…',
        'Nhận được món mình thích, tim tôi đập nhanh hẳn lên.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi có quà đáp lễ rồi. Hôm nay rảnh nhớ ghé nhé.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tôi mong bạn cũng thích món quà đáp lễ vừa nhận.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Qua bờ ruộng, tôi cứ muốn dừng xem có mầm nào mới nhú không.',
        'Bạn để ý không? Gió qua bông lúa xào xạc, qua tán lá lại rào rào.',
        'Tôi thích ngắm màu đất khi đi dạo, chỗ đậm chỗ nhạt, thú vị lắm.',
        'Bọ rùa đỏ đậu trên tay áo tôi, dễ thương quá tôi chẳng nỡ đuổi.',
        'Khi mây mỏng che nắng, lá non như được phủ một lớp lụa vậy.',
        'Tôi ngắm rêu cả buổi cũng được. Nhìn gần cứ như một khu rừng tí hon.',
        'Ta đi chậm thôi nhé, biết đâu ven đường có hoa nhỏ vừa nở.',
        'Tôi hay lật mặt dưới lá xem, trứng sâu ẩn ở đó khó thấy lắm.',
        'Tôi cứ nghĩ, nếu có đất trống, bạn thích trồng gì nhất nhỉ?',
        'Bạn cũng thích dạo quanh sân à? Tôi thích vẻ yên tĩnh ở đây.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi… Mưa thấm đẫm đất thì cây non được uống no đấy.',
        'Mũ áo mưa hơi rộng, cứ sụp xuống làm tôi khó nhìn ruộng.',
        'Bạn lắng nghe xem, mưa rơi trên lá khác hẳn rơi xuống đất.',
        'Trời mưa tôi hay lo cho chỗ đất trũng, sợ đọng nước ngập rễ.',
        'Sau trận mưa thấm đất, tôi cứ mong thấy mầm non nhú lên.',
        'Ôi, tôi giẫm vào bùn ướt cả giày. Đất ngoài ruộng cũng ẩm rồi.',
        'Trời mưa đôi khi giun ngoi lên thở, đi khéo kẻo giẫm nhé.',
        'Mưa nhỏ thì nước từ từ thấm vào đất, tới tận rễ con.',
        'Tôi thích ngắm lá cây sau mưa, xanh mướt và bóng lên.',
        'Ngày mưa, ngoài ruộng thoang thoảng mùi đất mới xới.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tôi tưới từ từ sát gốc để nước khỏi dội lên lá non.',
          'Tôi nghiêng nhẹ bình tưới cho đất thấm nước từng chút một.',
          'Trước khi tưới tôi sờ đất, chỗ nào mau khô thì để ý thêm chút.',
          'Tôi thích nhất lúc tưới xong, lá héo từ từ ngẩng lên.',
          'Một bình tưới được bao xa à? Còn tùy đất khô đến đâu nữa.',
          'Nước trong bình róc rách như đang trò chuyện với cây non nhỉ?',
          'Nước thấm vào đất khẽ lắm, tôi phải ngồi sát mới nghe thấy.',
          'Lá rũ, tôi sờ đất trước, cây thiếu nước thật mới tưới thêm.',
          'Bạn muốn tưới thử không? Hạ vòi thấp chút kẻo nước xô ngã cây.',
          'Tôi thích ngắm đất sẫm màu dần khi nước thấm xuống.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'À, hôm nay tôi mong có {item}.',
        'Tôi ngồi nghĩ mãi trên bờ ruộng, vẫn thích {item}.',
        'Tôi mong {item} như mong hoa nở.',
        'Bạn đừng cười, tôi mong có {item} mấy hôm nay rồi.',
        'Cây non mong mưa, còn tôi… tôi mong có {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi có quà đáp lễ đây, hôm nay bạn nhớ qua lấy.',
        'Tôi để phần quà đáp lễ rồi, nay đừng quên lấy nhé.',
        'Nay tiện ghé nhận quà đáp lễ, đỡ mất công đi riêng.',
        'Tôi nhận mãi sao được? Bạn cầm quà đáp lễ này!',
        'Tôi lo xong quà đáp lễ rồi. Bạn rảnh thì ghé lấy.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Xuống ruộng coi chừng giẫm cây non, phí lắm.',
        'Cán cuốc lỏng, tôi quấn hai vòng dây gai là dùng tiếp.',
        'Có lần lỡ vãi hạt xuống rãnh, tiếc quá tôi nhặt mãi!',
        'Mua giỏ mới phí tiền! Giỏ cũ vá nan còn dùng ba năm.',
        'Tay áo bung chỉ, tôi khâu ngay, kẻo rách to thêm.',
        'Hạt tôi để giống từ năm ngoái còn khỏe hơn hạt mua!',
        'Bạn ngồi đi. Có việc cứ nói, không thì ta tán gẫu.',
        'Vải cũ tôi chẳng nỡ vứt. Giặt đi còn lau cuốc được.',
        'Tôi cất bao hạt trong nhà, đỡ chạy đi ôm vào lúc mưa.',
        'Ăn bánh bao tôi tiếc cả vụn. Trồng lúa vất vả lắm!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Mang cho tôi à? Không tốn kém chứ? Vậy tôi nhận.',
        'Chà, bạn vẫn nhớ đến tôi. Cảm ơn bạn!',
        'Tôi vốn quý đồ, quà bạn tặng lại càng phải quý.',
        'Yên tâm, bạn chọn cho tôi, sao tôi nỡ phí.',
        'Một hạt giống tôi còn tiếc, huống chi món quà này!',
        'Lo cho tôi làm gì… Nói thế thôi chứ tôi vui lắm!',
        'Quà tốt thật, tôi xin nhận, chẳng khách sáo nữa.',
        'Cảm ơn! Tôi vụng ăn nói, nhưng tấm lòng bạn tôi nhớ kỹ.',
        'Bạn chọn còn hợp ý tôi hơn tôi tự đi chợ đấy.',
        'Tôi nhận nhé! Hôm nào cần, tôi lựa hạt giống cho.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tôi ra chợ ngắm mấy lần rồi mà tiếc tiền chẳng dám mua!',
        'Ôi, đúng món tôi mong đây rồi! Đáng công chờ quá!',
        'Ừ, bạn chọn khéo thật! Cảm ơn, tôi nhớ tấm lòng này.',
        'Tôi còn đang nhẩm tính, bạn đã mang tới rồi!',
        'Không tốn kém chứ? Tôi chẳng nỡ để bạn tốn thêm đâu.',
        'Tôi lo tiết kiệm, còn bạn nhớ cả điều tôi ước.',
        'Tôi đắn đo mãi chẳng nỡ mua cho mình. Cảm ơn bạn!',
        'Nói thật, nay nhận món này tôi vui lắm!',
        'Tôi khỏi phải nghĩ đến nó suốt ngày rồi. Cảm ơn bạn!',
        'Quà hợp ý thế này, tôi không để phí chút nào đâu!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi giữ quà đáp lễ cho bạn, nay rảnh thì qua lấy.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn cầm quà đáp lễ rồi, đi đường đừng đánh mất.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi đâu tôi cũng nhìn xuống, nhỡ có hạt giống rơi trên đường thì sao?',
        'Gạch cũ nguyên viên kê giỏ hạt, vỡ thì lót đường. Đều có ích cả!',
        'Tôi chẳng phí cả phân cừu, ủ kỹ thì tốt ruộng lắm!',
        'Rong vớt lúc dọn ao cũng ủ được, tiết kiệm khối tiền phân!',
        'Có nắng thêm chút gió thì phơi hạt giống nhàn hẳn.',
        'Dây gai ngắn cũng đừng bỏ, buộc hàng rào vừa khéo!',
        'Gom sỏi lại lấp ổ gà, quét xuống rãnh phí lắm!',
        'Tôi vừa đi vừa tính, còn góc đất nào trồng thêm được một luống nhỉ?',
        'Dây giày tuột tôi buộc ngay, giẫm đứt lại tốn tiền mua.',
        'Hôm nào nắng to tôi hay trải hạt giống lên chiếu cũ phơi.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa tốt quá! Trời tưới ruộng giúp, tôi đỡ gánh nước.',
        'Áo mưa tôi may từ bao tải cũ, xấu chứ chắn mưa tốt lắm!',
        'Mưa tôi sợ hạt ẩm, cất bao hạt trong nhà mới yên bụng.',
        'Tôi xếp thùng hứng mưa dưới hiên, mai tưới rau đỡ tốn nước giếng!',
        'Mưa không xuống ruộng được, tôi tranh thủ sửa cuốc cũ.',
        'Mưa thấm đất là tôi đỡ công gánh nước tưới rồi.',
        'Bạn tránh vũng bùn đi, bẩn giày giặt lại tốn nước!',
        'Mưa là tôi lo miệng rãnh bị tắc, ngập hỏng cây non thì tiếc lắm.',
        'Không có áo mưa thì che tạm bằng vải dầu, ướt sũng khó chịu lắm.',
        'Tạnh mưa tôi xem đất trước, mềm mà không dính cuốc thì dễ xới.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Tôi tưới sát gốc, không phí một giọt nước nào.',
          'Nước giếng nhà tôi tự múc, không mất tiền cũng phải tiết kiệm.',
          'Đất sẫm màu tôi dừng tay, sao đổ cả bình vào một chỗ được?',
          'Tôi phải tưới vừa tay, nhiều thì úng rễ, ít lại công cốc!',
          'Đáy bình thủng lỗ kim, tôi bịt sáp ong là dùng được ngay!',
          'Bạn xích sang bên chút, sát vòi quá nước bắn ướt giày tất.',
          'Tiện tay tôi tưới luôn hàng ngoài rìa, đỡ đi thêm một chuyến!',
          'Thấy cây non vươn khỏe, công sớm hôm tưới cũng đáng!',
          'Ối, tôi run tay làm đổ mấy giọt ra bờ ruộng! Phí nước quá!',
          'Tôi tưới hết bình này là ta ngồi nghỉ được rồi.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật, nay tôi mong có {item} lắm.',
        '{item}… Tôi vẫn mong có, mà chẳng nỡ bỏ tiền mua.',
        'Nay tiện đường, bạn ngó giúp tôi xem có {item} không?',
        'Nghĩ đi nghĩ lại, tôi vẫn thích {item}.',
        '{item}… Bạn có dư thì chia tôi chút được không?',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Tôi có quà đáp lễ cho bạn. Bạn ghé lấy đi.',
        'Ừm, tôi muốn trao quà đáp lễ cho bạn.',
        'Quà đáp lễ sẵn rồi. Hôm nay bạn nhớ lấy.',
        '…Tôi chuẩn bị quà đáp lễ rồi, bạn nhận lấy nhé.',
        'Tôi đang chờ bạn đấy, quà đáp lễ còn chưa đưa mà.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Ừm, bạn tới rồi à.',
        '…Trước khi vào hầm, tôi luôn xem đèn có sáng không.',
        'Đi tuần đường hầm một lượt tôi mới yên tâm.',
        '…Tôi vui vì gặp bạn.',
        'Đôi khi tôi nghe tiếng nước rất khẽ trong vách đá.',
        'Khi vào hầm, bạn cài chặt quai mũ nhé.',
        '…Tôi lắng nghe, hình như đá cũng khẽ ngân.',
        'Bạn mệt thì ngồi nghỉ một lát.',
        '…Thay bấc xong đèn sáng hẳn lên.',
        'Nếu dính bụi mỏ… bạn dùng khăn tay của tôi nhé.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…Món này tặng tôi à? Cảm ơn bạn nhé.',
        'Ừm, cảm ơn bạn. Tôi thích món quà này.',
        'Tôi nhận quà rồi, cảm ơn bạn.',
        'Bạn còn nhớ tới tôi… Vui thật.',
        '…Ừm, tôi nhớ tấm lòng của bạn.',
        'Tôi thích quà bạn chọn lắm.',
        'Cảm ơn bạn… Tôi vui thật đấy.',
        '…Tôi sẽ cất giữ thật kỹ, bạn yên tâm nhé.',
        'Ừm, tôi thấy ấm lòng. Cảm ơn bạn.',
        'Cảm ơn nhé… lần sau tôi dẫn bạn xem tinh thể phát sáng.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Bạn tìm ra thật rồi.',
        'Đây là món tôi vẫn nghĩ đến.',
        '…Bạn nhớ điều ước của tôi. Cảm ơn bạn.',
        'Tôi mong món này lâu rồi… Vui thật.',
        '…Tôi muốn ngắm món quà này thêm chút nữa.',
        'Cảm ơn bạn… Tôi thật sự thích món quà này.',
        'Để tôi nhìn lại… Ừm, đúng món tôi mong.',
        'Tôi thích món quà này hơn cả tôi tưởng.',
        'Tôi mừng đến chẳng biết nói gì… Cảm ơn bạn.',
        '…Niềm vui hôm nay, tôi sẽ nhớ thật lâu đấy.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Quà đáp lễ tôi để sẵn rồi, bạn lại lấy nhé.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Bạn nhận quà đáp lễ rồi. Tôi cứ sợ bạn không thích.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…Tôi thích sưởi nắng, ấm lắm.',
        'Tôi thích gió ngoài hầm mơn man trên má.',
        '…Xe goòng chạy êm là tôi yên tâm.',
        'Tiếng sóng xa xa hơi giống tiếng vọng trong hầm.',
        'Cừu con nghiêng đầu nhìn người ta dễ thương nhỉ.',
        '…Hiếm khi tôi được thong thả đi dạo. Nhẹ lòng hẳn.',
        'Từ chỗ tối ra sáng, tôi hay nheo mắt một lát.',
        'Tôi thích nhìn bóng mây chao nhẹ trên mặt nước.',
        'Bạn cũng ra tản bộ à? …Ta đi chung một đoạn nhé.',
        '…Cỏ mềm hơn nền đá trong hầm, bước chân êm lắm.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Mưa rồi, tôi nghe rõ từng giọt.',
        'Vành mũ áo mưa cứ nhỏ nước tí tách mãi thôi.',
        'Mưa rồi, tôi lo cửa hầm đọng nước.',
        '…Tiếng mưa êm quá. Tôi muốn lặng nghe một lát.',
        'Đường đá dính mưa trơn lắm, bạn bước chậm thôi nhé.',
        'Đèn mỏ tôi đã đậy chụp cẩn thận rồi, không sợ nước vào đâu.',
        '…Tôi ngắm nước mưa chảy xuôi dốc, lòng thấy yên bình.',
        '…Không có áo mưa thì tìm chỗ trú nhé.',
        '…Trời mưa, bạn lau khô đế giày trước khi vào hầm.',
        '…Tôi giẫm phải vũng nước, chân mát lạnh.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Hôm nay tôi mong có {item}.',
        'Gần đây tôi thích {item}.',
        '…Tôi mà nhận được {item} thì vui lắm.',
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
        'Lần trước bạn tặng tôi, lần này tôi muốn tự tay đáp lễ.',
        'Nhắc bạn một việc, còn quà đáp lễ chưa lấy đấy.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Vào hầm nhớ đội mũ bảo hộ cho chắc.',
        'Hầm thấm nước, tôi phải chặn để kiểm tra. Bạn đừng cố vào.',
        'Tôi phải xem dầu trước, đợi đèn mờ là muộn.',
        'Dùng xong cất dụng cụ đúng chỗ cho người sau dễ lấy.',
        'Mối nối ray hơi lỏng, ta cũng phải sửa rồi mới chạy xe.',
        'Lúc gió mạnh đừng đứng lâu ở cửa hầm, dễ nhiễm lạnh.',
        'Một xe chở bao nhiêu quặng, cân mới biết chính xác.',
        'Tôi đi tuần về cũng phải nghỉ. Bạn mệt thì ngồi đi.',
        'Dạo này ngủ ngon không? Buồn ngủ đừng cố thức nhé.',
        'Kính đèn nứt chút tôi cũng thay, không dùng tạm.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bạn tặng tôi à? Cảm ơn, để tôi treo đèn cho chắc đã.',
        'Tôi nhận nhé. Bạn khéo chọn quà, tôi thích lắm.',
        'Cảm ơn! Có chuyện vui, tôi đi cũng khỏe chân hơn.',
        'Tôi không ngờ bạn nhớ mang quà cho tôi… Cảm ơn bạn.',
        'Tôi nhận tấm lòng của bạn. Bạn chu đáo quá.',
        'Lần sau bạn đừng tốn kém thế. Thú thật, tôi thích lắm.',
        'Cảm ơn, tôi nhận rồi. Hiếm khi bất ngờ thế này.',
        'Ừ, món này hợp tính tôi. Bạn khéo chọn thật.',
        'Tôi nhận quà nhé. Lần sau bạn xuống hầm sâu tôi đi cùng.',
        'Tôi suốt ngày trong mỏ mà bạn vẫn nhớ tới. Cảm ơn!',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ừ, đúng món tôi mong. Bạn vất vả rồi.',
        'Đúng món tôi mong. Ừ, hôm nay thấy yên lòng quá.',
        'Để tôi lấy lại hơi… Món quà này làm tôi vui quá.',
        'Tôi ít cười thế này, hôm nay không nhịn được.',
        'Đúng hệt như tôi vẫn mong. Tốt quá.',
        'Bạn chọn riêng cho tôi đấy à? Cảm ơn nhiều nhé.',
        '…Bạn còn nhớ cả điều tôi ước, cảm ơn nhiều nhé.',
        'Lần tới đi tuần, nhớ chuyện này chắc tôi lại cười.',
        'Tôi quen xem lại một lần… Ừ, đúng món tôi muốn.',
        'Nói thật, nhận quà của bạn xong tôi cứ vui mãi.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi. Hôm nay tiện đường ghé lấy nhé.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tôi trao quà đáp lễ tận tay bạn rồi. Bạn cầm cho chắc.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra khỏi hầm gặp nắng gắt thì chờ mắt quen sáng rồi hãy đi.',
        'Xe đầy quặng về, tôi xem xe dừng hẳn chưa rồi mới xem quặng.',
        'Bạn đừng mải nhìn trời, đường trong sân cũng có chỗ lồi lõm.',
        'Tôi thích gió biển, khác hẳn luồng gió lùa trong hầm.',
        'Đi đâu tôi cũng để ý mối nối, cả hàng rào gỗ cũng thế.',
        'Tôi không rành đồng áng, đứng xem mọi người làm cũng thú vị.',
        'Xếp hàng trong kho cũng như ở mỏ, phải chừa lối đi.',
        'Ngoài trời sáng mấy, tôi cũng kiểm tra đèn trước khi vào hầm.',
        'Bạn cũng đi dạo à? Tốt, nhưng nhớ đừng đi vào hầm.',
        'Đất trên bờ ruộng khác nền đá trong hầm, bước cho vững nhé.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, tôi phải tự xem rãnh ở cửa hầm có thông không.',
        'Áo mưa bên mỏ phát vải dày, mưa to mấy cũng chẳng thấm.',
        'Mưa làm ray trơn, tôi phải xem lại từng mối nối.',
        'Bạn đừng tới gần cửa mỏ, trời mưa đá vụn dễ lăn xuống.',
        'Tôi lắp chụp chắn mưa cho đèn rồi, mưa gió mấy cũng không tắt.',
        'Trong hầm tiếng mưa trầm đục, tôi ra ngoài nghe lại giòn tan.',
        'Gặp vũng nước đừng đi tắt qua, ai biết dưới đó có hố không.',
        'Tạnh mưa tôi vẫn phải xem cửa hầm. Nước thoát hết mới yên tâm.',
        'Nếu mặc áo mưa, nhớ chỉnh cổ áo kẻo nước chảy vào cổ.',
        'Trời mưa tôi thích đi tuần cùng người khác để còn trông chừng nhau.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay tôi mong có {item}. Rảnh hẵng tìm nhé.',
        'Nhân tiện, dạo này tôi đang tìm {item}.',
        'Nhận được {item} thì hôm nay trọn vẹn rồi.',
        'Hễ rảnh là tôi nghĩ đến {item}. Tôi mong lắm.',
        'Cả lúc kiểm tra đèn tôi vẫn nghĩ tới {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Nhận quà đáp lễ đi! Tôi chọn còn hay hơn bạn lần trước!',
        'Tôi chọn quà đáp lễ rồi, bạn cấm bảo không thích!',
        'Đến lượt tôi đáp lễ! Xem tôi chọn có thắng bạn không?',
        'Ê, bạn khoan đi, còn chưa nhận quà đáp lễ của tôi!',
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
        'Bạn tặng riêng tôi à? Đã quá! Tôi nhận luôn!',
        'Ha ha, bạn khéo chọn thật, quà hợp tính tôi lắm!',
        'Cảm ơn! Ván này bạn thắng, lần sau tôi gỡ lại!',
        'Chà, quà hay quá! Tôi phải khen bạn với chị em ở bến!',
        'Bạn tặng quà bất ngờ quá, tôi chẳng biết đáp sao!',
        'Tôi nhận quà! Lần sau thi chọn quà tôi phải trổ tài!',
        'Bạn chọn chuẩn thật, tôi phục!',
        'Cảm ơn! Kéo lưới chẳng đã bằng nhận quà, ha ha!',
        'Bạn chu đáo thế làm tôi ngại quá… Hì, tôi đùa đấy!',
        'Quà này đã thật, tôi thích lắm!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa, đúng món tôi muốn! Bạn tìm ở đâu ra thế?',
        'Ha ha, bạn tìm ra trước! Tôi thua tâm phục khẩu phục!',
        'Để tôi hét một tiếng… Đã quá! Bên kia biển nghe thấy chứ?',
        'Tôi còn mải mong, bạn đã mang tới thật! Nhanh ghê!',
        'Tôi chịu thua! Chọn quà thì bạn hơn tôi thật!',
        'Tôi mừng rơm rớm mắt, hết đổ tại gió biển rồi!',
        'Bạn nhớ rõ điều tôi ước! Để tôi hét to lên… Cảm ơn!',
        'Đã quá! Bữa sau ở bến tôi khao, cấm giành nhé!',
        'Tôi phải kể cho cả bến biết bạn khéo chọn quà thế nào!',
        'Cảm ơn bạn! Ha, lần này tôi hết lời thật rồi!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đang ở chỗ tôi nè, mau chạy qua lấy đi!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ trong tay bạn rồi! Thích cứ khen to lên!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi bộ tôi cũng muốn thi! Ai đi hết một vòng trang trại trước?',
        'Tôi mê ngắm sóng nối nhau xô bờ, nhìn là thấy hăng!',
        'Hải âu đòi cướp bánh tôi, tôi lườm một cái nó bay mất, ha ha!',
        'Đặt tên cho cá thì con to nhất phải là Đại Ca, oai chưa!',
        'Cừu có bốn chân, chạy thi thắng tôi được không? Chưa chắc nhé!',
        'Hôm nào biển lặng, tôi phải bơi một vòng cho đã!',
        'Bạn đi chậm để nghĩ à? Tôi càng đi nhanh càng lắm ý hay!',
        'Xe goòng mà đòi đua thì vác cả sọt cá tôi cũng nhận lời!',
        'Cả trang trại giọng tôi vang nhất, ai không phục cứ ra thi!',
        'Ngửi thấy vị mặn của gió biển là tôi muốn nhảy lên tàu cầm lái!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Thi mặc áo mưa tôi cũng chẳng thua! Xỏ tay, cài nút, xong ngay!',
        'Tôi từng vượt bão ngoài khơi, mưa này dọa sao nổi tôi!',
        'Thi đi một vòng dưới mưa xem giày ai ít dính bùn hơn nào!',
        'Mưa cũng chẳng làm khó được tôi. Cá quẫy chỗ nào tôi biết ngay!',
        'Bạn nghe mưa rào rào trên biển kìa, cứ như vỗ tay cổ vũ ta!',
        'Hễ mưa là tôi tự kiểm tra dây neo, nút buộc phải chắc!',
        'Ai bảo đi biển là thích dầm mưa? Tôi chẳng thi ướt với cá đâu!',
        'Mưa không ra khơi được thì tôi rủ người thi thắt nút, rảnh sao nổi!',
        'Mưa thế này vẫn muốn thi hét à? Tôi át cả tiếng mưa đấy!',
        'Tạnh mưa thi nhặt vỏ sò nhé? Lần này tôi không nhường đâu!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Tới bữa rồi! Mấy nhóc bơi nhanh lên, xem ai đớp miếng đầu!',
          'Đứa nào đớp miếng đầu tiên, tôi phong hạng nhất luôn!',
          'Bạn xem tôi ném một nắm ra xa! Lần này tôi ném xa nhất chứ?',
          'Bơi chậm cũng đừng lo, tôi để phần cho mấy đứa phía sau rồi!',
          'Cá tranh ăn còn nhộn nhịp hơn bến lúc họp chợ sáng!',
          'Bạn cũng rải một nắm đi! Thi xem cá bu quanh chân ai đông hơn!',
          'Mấy nhóc ăn mạnh vào! Nuôi mấy nhóc béo tròn tôi mới nở mặt!',
          'Quẫy đuôi bắn nước đầy mặt tôi cũng chẳng được thêm đâu!',
          'Tôi phải chừa một nắm cho lũ cá nhát, không đổ hết được.',
          'Tôi thích cái đà cá lao vào tranh ăn, hệt như tôi lúc thi đấu!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Phao chìm hẳn tôi mới giật cần! Lắc lư chẳng lừa được tôi!',
          'Câu cá tôi chẳng ngán ai, thi xem ai câu được trước nào!',
          'Suỵt, khẽ thôi, biết đâu cá lớn đang đến gần lưỡi câu!',
          'Gió biển có thổi xiên cả dây tôi vẫn giữ vững cần, xem nhé!',
          'Tôi chờ cá còn sốt ruột hơn chờ người. Cắn đi nào!',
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
        'Tôi đợi bạn lấy quà đáp lễ còn sốt ruột hơn chờ cá cắn!',
        'Bạn mau nhận quà đáp lễ, tôi suýt kể lộ với bạn thuyền!',
        'Tôi nhớ quà đáp lễ, hôm nay bạn nhớ đến lấy nhé!',
        'Quà đáp lễ riêng cho bạn đấy, yên tâm, nó chẳng cắn đâu!',
        'Quà đáp lễ chờ bạn đến sắp thành thủy thủ già rồi đấy!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, tới rồi à? Tôi với cá thi lười, bạn cược ai thắng?',
        'Tôi mà cược với bạn thuyền là bạn sẽ tới… Ha, thắng rồi!',
        'Mái chèo mà biết nói, hẳn nó đòi nghỉ trước tiên!',
        'Có lần tôi chèo ngược gió mãi, ngoảnh lại bờ vẫn sát bên!',
        'Bạn thuyền vá buồm giỏi, chẳng ai chịu vá tất hộ tôi!',
        'Kể bạn chuyện cười mới nhé… Ơ, sao tôi nghe cũng quen?',
        'Dây câu trĩu xuống, tôi mừng húm! Kéo lên cả búi rong.',
        'Học thắt nút thủy thủ không? Lỡ thắt chết thì cùng gỡ nhé!',
        'Bạn thuyền chia bánh đôi. Tôi thích nửa lớn hơn, ha!',
        'Đố bạn chỗ nào rám nhất? Mu bàn tay! Chèo thì trốn sao được!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? May ghê, chưa thả lưới đã có thu hoạch!',
        'Cảm ơn bạn! Ai tốt với tôi thế là tôi chịu thua.',
        'Để tôi gác mái chèo, đón quà hai tay mới thành tâm!',
        'Quà này hơn đứt chiếc ủng rách tôi câu tuần trước!',
        'Cảm ơn bạn! Lần này tôi nói thật, không đùa… Thật mà.',
        'Tôi nhận quà! Lần tới nghĩ đến là tôi chèo nhẹ tay hẳn.',
        'Tôi phải khoe món quà này với bạn thuyền mới được!',
        'Ha, tôi tưởng bạn mượn mái chèo, ai ngờ lại tặng quà!',
        'Thế tôi nhận luôn. Thật lòng cảm ơn bạn rất nhiều!',
        'Tôi lại nợ bạn nồi canh cá tươi rồi, rảnh qua ăn nhé!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi, đúng nó rồi! Bạn kiếm ở đâu hay thế?',
        'Bạn làm tôi bất ngờ đến chẳng biết nói gì nữa!',
        'Lạ ghê, tôi dẻo miệng thế mà nay mừng đến bí lời!',
        'Món này tôi nhắc suốt, bạn thuyền nghe chai cả tai!',
        'Để tôi ghé sát xem… Chà, đúng món tôi mong rồi!',
        'Lần sau tôi đãi canh cá! Có mặt ở bến là có phần!',
        'Định làm tôi khóc à? Hết đổ tại gió biển rồi.',
        'Tôi đem vận may này ra khơi, biết đâu câu được cá lớn!',
        'Thôi không đùa nữa, tôi thật lòng cảm ơn bạn nhiều lắm.',
        'Tôi vui đến nỗi chèo thuyền chắc thành vòng tròn mất!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay nhớ ghé lấy nhé.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận quà đáp lễ rồi! Lòng tôi cũng cập bến rồi!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi phải lên bờ đi dạo, cứ tập tay mãi chân sắp kêu rồi.',
        'Cừu con nheo mắt ngẩn ngơ y hệt bạn thuyền nghe tôi kể chuyện cười!',
        'Biển lặng như cái bánh rán khổng lồ vừa ra lò, thèm cắn một miếng!',
        'Giá tôi kể chuyện cười vang như xe goòng, bạn thuyền sướng rồi!',
        'Tôi đi trên đất vững chân hơn hẳn trên boong tàu lắc lư, ha ha!',
        'Cá nhìn tôi cứ như tôi nợ tiền chúng ấy!',
        'Tôi có chuyện cười mới, nghĩ xong đoạn kết sẽ kể bạn nghe!',
        'Đi mà lơ đãng là tôi rẽ về biển, chuẩn hơn la bàn!',
        'Tôi thích vá lưới dưới nắng. Vá một hồi là cần người đánh thức.',
        'Hai con hải âu mà cãi nhau thì tôi can à? Thôi, sợ thua lắm!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Cá ngâm dưới nước, tôi dạo trong mưa. Tính là cùng bơi không nhỉ?',
        'Áo mưa tôi mượn bạn thuyền nồng mùi cá mặn, bạn đừng đứng sát!',
        'Mưa to thế này, anh em chắc chui xuống khoang đánh bài tán phét.',
        'Ối, mũ áo mưa bị hở, trong cổ áo tôi cũng có mưa phùn!',
        'Mưa gõ ván thuyền nghe như có người rải đậu lên ấy.',
        'Thấy vũng nước là tôi đi vòng, ngoài biển lội đủ rồi!',
        'Mưa là tôi ngó kỹ dây neo, kẻo thuyền lén đi dạo một mình!',
        'Mưa hợp kể chuyện nhạt lắm. Chẳng ai cười thì đổ tại mưa át tiếng!',
        'Không mang ô thì đừng trông áo mưa của tôi che được hai người, ha!',
        'Tạnh mưa ta nhặt vỏ sò đi! Khe đá nào nhiều nhất tôi rành lắm!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Tới bữa rồi! Cả bầy xếp hàng, cấm cậy béo mà chen ngang!',
          'Đớp trước rồi nhường đứa sau nào, ở đây đâu cần xếp hàng mua vé!',
          'Tôi rải khéo nắm thức ăn này là mặt nước sôi lên cho xem!',
          'Cá há miệng chờ ăn y như bạn thuyền nghe chuông báo cơm!',
          'Nuốt chậm thôi, nghẹn thì tôi đâu xuống nước vỗ lưng được!',
          'Mẻ mồi mới này tôi nếm rồi… Ha, tôi đùa đấy, ai lại nếm thật!',
          'Đứa nào nhát núp trong góc thì tôi rải thêm bên ấy, ai cũng có phần.',
          'Ăn no mau lớn đi, mai mốt thành cá lớn đừng quên tôi cho ăn!',
          'Bạn cũng muốn cho cá ăn à? Đừng sát nước quá, chúng mổ tay đấy!',
          'Tôi hay hô trước khi cho ăn. Cá đến chưa biết, bạn thuyền nghe chắc!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Phao lắc tôi chưa vội mừng, biết đâu sóng trêu tôi.',
          'Người ta câu cá rèn kiên nhẫn, tôi còn muốn câu cả bữa tối!',
          'Gió biển câu mất mũ tôi thì tôi lấy cần này câu lại!',
          'Lần trước tôi câu được chiếc ủng rách, nay ta câu cho đủ đôi?',
          'Suỵt, cá dưới nước thính tai lắm, ta nói khẽ thôi.',
          'Quăng dây rồi xem ai sốt ruột trước nhé. Thường là tôi, ha!',
          'Câu cùng tôi đi, để giày xa nước nhé. Lưỡi câu này mê ủng lắm!',
          'Cần này anh em dúi cho tôi, lát tôi câu hụt là tại cần!',
          'Tôi hay kể chuyện cười lúc chờ cá cắn câu. Bạn nghe không?',
          'Tôi mà câu được con to béo thì chia bạn nửa nồi canh cá!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bạn đừng cười, tôi nằm mơ cũng gọi {item}!',
        'Nhận được {item} chắc tôi vui đến múa cả mái chèo!',
        'Bạn thuyền sắp thuộc lòng điều tôi ước rồi. Là {item} đấy!',
        'Tôi mong {item} còn sốt ruột hơn mong cá lớn cắn câu!',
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
        'Này, quà đáp lễ còn đây! Bạn đợi tôi chạy theo à?',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi à? Tôi đo nốt thanh này. Có việc gì thế?',
        'Máy kẹt thì tắt ngay! Tìm đúng lỗi rồi hãy tháo.',
        'Lệch hai vạch là tôi phải làm lại!',
        'Này, có việc gấp à? Cứ nói thẳng, tôi nghe đây!',
        'Thước cặp ai mượn cũng được, xong nhớ trả chỗ cũ!',
        'Bánh răng mòn là tôi thay ngay cho khỏi lỡ việc.',
        'Để tay xa bánh răng! Quay chậm mà kẹp nhanh lắm!',
        'Bận mấy tôi quên giờ ăn chứ đo thì chẳng quên!',
        'Đừng coi thường đai ốc, lỏng một cái là lỡ việc!',
        'Bạn tới đúng lúc, giữ hộ tôi tấm ván này với!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ồ, tặng tôi đấy à? Được đấy, cảm ơn bạn nhiều nhé!',
        'May tôi lau tay rồi, dầu không dính quà! Cảm ơn!',
        'Chọn khá đấy, hợp ý tôi lắm!',
        'Cảm ơn nhiều! Vậy tôi nhận luôn nhé!',
        'Việc gấp mấy tôi cũng phải cảm ơn bạn trước!',
        'Tài thật, bạn chọn quà còn chuẩn hơn tôi đo thước!',
        'Cảm ơn! Lần sau tôi chỉ bạn chỉnh bánh răng.',
        'Tôi nhận quà rồi! Bạn rảnh tay phụ tôi một chút.',
        'Ha, bạn còn mang quà, khách sáo với tôi làm gì!',
        'Tôi nhận quà còn vui hơn sửa được máy!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng nó rồi! Chẳng lệch ý tôi chút nào!',
        'Tôi vừa nghĩ tới là bạn mang cho! Nhanh thật!',
        'Tôi vừa lau khô tay đã có món mình mong! Cảm ơn!',
        'Tôi mong món này lâu rồi! Bạn tìm ra thật đấy!',
        'Bạn coi điều tôi ước là việc quan trọng! Quý quá!',
        'Cho tôi vui chút đã, ha ha! Cảm ơn nhiều nhé!',
        'Thế là tôi đỡ phải chạy một chuyến! Cảm ơn!',
        'Ha ha, tôi mừng đến chẳng biết để hai tay đâu!',
        'Món này mà bạn cũng tìm ra? Tôi phục rồi!',
        'Đã quá! Ai hỏi bất ngờ là gì, tôi kể ngay chuyện này!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chuẩn bị xong cả rồi, mau qua lấy đi nhé!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Xong! Quà đáp lễ tới tay bạn, tôi làm tiếp đây!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi không ngồi yên được, đi duỗi chân cũng muốn kiếm việc làm!',
        'Đường nào tôi cũng đo được bề ngang bằng bước chân! Thử không?',
        'Bánh xe goòng chạy lệch, tôi nghe tiếng cộc cộc là biết!',
        'Thấy khung cửa lệch là tôi ngứa tay muốn chỉnh cho thẳng!',
        'Ta thi đi nhanh đi! Tôi đi dạo cũng chẳng thích lề mề!',
        'Lâu không đụng đồ nghề là ngứa tay. Tôi mắc tật rồi à?',
        'Kho có nguyên liệu mới là tôi phải xem chất lượng đầu tiên!',
        'Có lần gió biển suýt cuốn mất bản vẽ! Từ đó tôi dùng kẹp.',
        'Tôi nhìn bờ ruộng xem thẳng không. Quen thước, thấy gì cũng muốn đo!',
        'Vừa đi vừa nói đi, đứng không làm gì!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa là tôi đóng kín cửa sổ Xưởng sơ chế, gỗ không được ẩm!',
        'Tay áo mưa dài quá! Tôi xắn hai vòng rồi vẫn vướng.',
        'Đường đọng nước, tôi xem rãnh có tắc rồi đo xem đủ rộng chưa!',
        'Tôi nhét bản vẽ trong áo mưa rồi! Ướt một góc là tôi lo lắm.',
        'Tôi sợ mưa làm lỡ việc, ra ngoài phải ngó trời mấy lần!',
        'Đừng giẫm vũng nước! Biết đâu sâu quá cả mu bàn chân!',
        'Bao giờ tạnh nhỉ? Giá lấy thước đo được thì tiện quá!',
        'Mưa chẳng át nổi giọng tôi đâu! Nghe rõ chứ?',
        'Giày tôi ướt sũng rồi! Tôi về thay đôi khác rồi làm tiếp!',
        'Trời mưa máy dễ gỉ, tôi phải nhớ tra thêm một lớp dầu.',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thẳng nhé, nay tôi muốn có {item}!',
        'Tôi ghi điều ước sau bản vẽ rồi! Đây, {item}!',
        '{item}! Lần này tôi nghĩ kỹ lắm rồi!',
        'Ước nhanh trước khi bận nào! Tôi muốn có {item}!',
        '{item}, tôi cứ mong mãi đấy!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tôi có quà đáp lễ rồi, hôm nay rảnh ghé lấy nhé.',
        'Tôi dành quà đáp lễ cho bạn, xem có thích không nhé.',
        'Quà đáp lễ sẵn rồi, bạn cứ thong thả, không vội.',
        'Hôm nay rảnh nhớ ghé nhận quà đáp lễ nhé.',
        'Tôi vẫn chờ để tự tay trao quà đáp lễ cho bạn.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn ngồi chơi chút, tôi còn một nhát vồ cuối.',
        'Ghép gỗ tôi xem mối nối trước, hở chút cũng phải sửa.',
        'Làm mộng đừng vội. Vừa gọt vừa thử mới khít nhé.',
        'Gỗ ẩm thì tôi hong khô trước khi dùng.',
        'Bạn muốn học à? Ta tập cầm vồ, đừng nắm chặt quá.',
        'Lỡ sai đừng lo, xem sai chỗ nào rồi ta làm lại nhé.',
        'Bào được mài bén thì đẩy nhẹ tay hơn nhiều đấy.',
        'Tôi hay nghe tiếng gõ gỗ, đổi tiếng là dừng xem ngay.',
        'Có lần tôi làm đi làm lại cái mộng, lần ba mới ưng.',
        'Bạn mệt thì ngồi nghỉ, tôi vừa pha ấm trà nóng.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bạn mang quà à? Để tôi đặt vồ xuống ngồi với bạn.',
        'Bạn mất công chọn món quà này lắm nhỉ? Cảm ơn nhé.',
        'Cảm ơn bạn. Được bạn nhớ tới, tôi ấm lòng lắm.',
        'Lần này cũng vậy, quà bạn chọn luôn hợp ý tôi.',
        'Cảm ơn bạn! Tay tôi còn dính mùn cưa đã có quà rồi.',
        'Cảm ơn nhé… Tôi khéo tay hơn khéo nói.',
        'Càng nghĩ tôi càng thích món quà bạn tặng.',
        'Ừm, đúng là món đồ tốt thật đấy, cảm ơn bạn nhiều lắm nhé.',
        'Bạn cất công tới tận đây, ngồi nghỉ một lát đi.',
        'Tôi nhận nhé. Rảnh ta cùng làm món đồ chơi nhỏ nhé.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món tôi mong bấy lâu, bạn tìm được thật rồi!',
        'Tôi mong món này đã lâu, chẳng biết cảm ơn sao cho đủ.',
        'Bạn đừng vội đi, tôi muốn ngắm kỹ món quà bạn tặng.',
        'Tôi vui như lần mài mộng mãi mới vừa khít.',
        'Tôi còn định lúc rảnh tự đi chọn. Cảm ơn bạn!',
        'Tôi mong mãi, giờ mừng đến chẳng nói nên lời.',
        'Giờ gõ búa tôi cũng muốn ngân nga theo nhịp rồi.',
        'Bạn chọn thế nào? Rảnh kể tôi nghe từ từ nhé.',
        'Tôi sẽ luôn nhớ tấm lòng của bạn. Cảm ơn nhiều lắm.',
        'Tự tay làm được món đồ ưng ý tôi cũng chưa vui thế.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay rảnh ghé lấy nhé.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn đã cầm quà đáp lễ rồi đấy. Về cứ thong thả nhé.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Có khi đi dạo đổi chỗ một chút là tôi nghĩ thông cách làm.',
        'Thấy hàng rào đều tăm tắp, tôi biết người làm hẳn kiên nhẫn lắm.',
        'Bánh xe goòng lắp thế nào nhỉ? Tôi vẫn mong có dịp xem.',
        'Gió biển làm gỗ dễ hút ẩm, tôi phải để ý thường xuyên.',
        'Ta cứ thong thả đi, sân có chạy đi đâu mà vội.',
        'Thấy cành thẳng là tôi nghĩ làm cán búa có vừa tay không nhỉ?',
        'Tôi thích đi chậm từng bước, chắc chắn như lúc làm đồ vậy.',
        'Bản lề kêu cót két thì khoan thay, nhỏ hai giọt dầu thử nhé.',
        'Tôi hay nhẩm đếm bước chân, đếm một hồi lòng dịu hẳn lại.',
        'Cừu gặm rào gỗ có chọn chỗ xuôi thớ không nhỉ?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, tôi lo gỗ ở Xưởng sơ chế chẳng biết đã che kỹ chưa.',
        'Áo mưa mới mặc lâu sẽ vừa, như búa mới càng dùng càng quen tay.',
        'Bạn nghe xem, mưa gõ lên gỗ và lên đá nghe khác hẳn nhau.',
        'Ngày mưa tôi sờ xem gỗ có ẩm không rồi mới bào.',
        'Đi chậm thôi, đá lát mọc rêu gặp mưa lại càng trơn.',
        'Nhìn theo dòng nước mưa là biết chỗ nào thấp hơn rồi.',
        'Ngày mưa tôi thích ngồi thong thả kể một chuyện từ đầu.',
        'Vạt áo mưa hơi ướt, lát về tôi hong một lúc là khô.',
        'Bạn lạnh không? Tôi có bếp nhỏ, bạn cứ ghé sưởi tay.',
        'Gỗ ẩm dễ nở, chờ khô hẳn rồi dán keo mới chắc nhé.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nhắc tới điều ước, hôm nay tôi mong có {item} đấy.',
        '{item}… Tôi cứ nghĩ được nhận thì vui biết mấy.',
        'Gõ vồ mà tôi vẫn nghĩ đến {item}.',
        'Không vội đâu. Hôm nay rảnh, bạn để ý tìm {item} giúp tôi nhé?',
        'Điều tôi ước đơn giản lắm, chỉ là {item}.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi, để tôi lau tay rồi trao bạn nhé.',
        'Tôi có quà đáp lễ. Bạn lau tay trước khi nhận nhé.',
        'Quà đáp lễ tôi để riêng rồi, hôm nay nhớ ghé lấy nhé.',
        'Tôi đã chuẩn bị quà đáp lễ. Khi nào bạn rảnh?',
        'Bận dọn mấy tôi vẫn nhớ quà đáp lễ, ghé lấy nhé.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn đứng đó nói đi, gần bệ lò dễ dính bụi.',
        'Tôi lau sạch bàn rồi. Bạn nhìn xem, soi gương được đấy.',
        'Tôi thích chọn nguyên liệu sạch, không lẫn tạp chất.',
        'Có bụi trên tay áo, nhớ phủi sạch ở ngoài nhé.',
        'Kính bảo hộ lại mờ rồi. Bạn chờ tôi lau chút.',
        'Dịch lọc còn đục thì tôi phải kiểm tra vải lọc.',
        'Ừm, bạn đến Xưởng chế tạo tìm tôi có việc gì?',
        'Bạn rửa tay chưa? Rửa rồi thì lại gần xem đi.',
        'Tôi thích soi dịch lọc ra sáng, càng trong càng ưng.',
        'Khăn giặt mãi chẳng trắng, tôi phải thay cái mới rồi.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bạn tặng tôi à? Cảm ơn, tôi vừa lau sạch tay.',
        'Ừm, tôi thích món này lắm. Cảm ơn bạn.',
        'Cảm ơn nhé. Tôi mải dọn mà có người vẫn nhớ đến.',
        'Tôi vừa tháo găng đã nhận được quà. Cảm ơn bạn.',
        'Bạn chọn riêng cho tôi à? Tinh mắt đấy.',
        'Tôi chẳng khéo nói, nhận quà của bạn tôi vui thật.',
        'Lòng tôi sáng như cặp kính bảo hộ vừa lau.',
        'Bạn chọn quà khéo đến mức tôi chẳng chê vào đâu được.',
        'Ừm… Tôi hơi kén, nhưng món này tôi thích lắm.',
        'Cảm ơn bạn. Mẻ sau ra lò bạn cứ lại gần xem.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng món tôi vẫn mong đây rồi!',
        'Hợp ý tôi quá. Bạn tìm ở đâu vậy?',
        'Tôi vừa lau tay xong đã nhận được món quà mong mãi.',
        'Tôi sẽ ghi lại niềm vui này, viết đẹp từng nét.',
        'Bạn để tâm cả điều ước nhỏ của tôi à? Cảm ơn nhé.',
        'Đúng như tôi mong. Lần này thì chẳng chê gì được.',
        'Để tôi lau kính nhìn lại… Ừm, đúng nó rồi!',
        'Ơ, tôi vừa cười à? Hóa ra vẫn không nhịn được.',
        'Nhìn mặt tôi, bạn đoán được tôi vui đến đâu không?',
        'Cảm ơn nhiều lắm, lâu rồi mới có chuyện vừa ý thế này.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay nhớ ghé nhận nhé.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ tôi chọn mãi, nay mới tự tay trao cho bạn.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Xưởng có sạch mấy tôi cũng phải ra ngoài hít thở.',
        'Dọn sân mà sót một chiếc lá ở góc thôi tôi cũng không yên.',
        'Xe goòng mà tung bụi thì đừng đi ngay sau nó nhé.',
        'Gió biển mang theo muối, gặp gió biển là tôi lại phải lau kính.',
        'Cừu con dễ thương đấy, chỉ có điều lông dễ dính bùn.',
        'Tôi thích ao trong thấy đáy, nhìn thật dễ chịu.',
        'Giày dính bùn nhớ chùi đế trước khi bước vào nhé.',
        'Hôm nắng đẹp tôi thích phơi khăn lau thành hàng, nhìn mát mắt.',
        'Tôi ra hít thở một lát thôi, đi một vòng lại về dọn xưởng.',
        'Giá mà lau được đá lát đường sáng như gương thì hay nhỉ.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rửa sạch bụi trong không khí, tôi thở dễ chịu hẳn.',
        'Áo mưa này mới tinh, tối qua tôi lau cả trong lẫn ngoài.',
        'Bùn vẫn bắn lên vạt áo… Về nhà tôi phải lau ngay.',
        'Trời ẩm dễ đọng vết nước trên bệ lò, tôi phải lau thêm lần nữa.',
        'Đừng giẫm vũng nước nhé, tôi ngại nhất bùn bắn lên người.',
        'Nước mưa trông trong, tôi vẫn ngại rửa dụng cụ vì sợ lẫn bụi.',
        'Kính bảo hộ đầy giọt mưa, tôi gần như không thấy đường nữa.',
        'Tiếng mưa êm thế này, tôi chẳng ghét chút nào.',
        'Đế giày vẫn dính bùn. Tôi phải đặt thảm chùi chân ở cửa xưởng.',
        'Tôi đang chờ xem sân sau mưa, chắc sạch bóng.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nhắc mới nhớ, hôm nay tôi mong có {item}.',
        'Tôi chép điều ước ngay ngắn rồi. Bạn xem, {item}.',
        'Tôi chọn mãi rồi, tôi muốn có {item}.',
        'Cả lúc lau bệ lò tôi vẫn mong có {item}.',
        'Nếu tình cờ thấy {item}, bạn để ý giúp tôi nhé?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi! Tôi chọn thì chẳng sai đâu!',
        'Tôi chọn quà đáp lễ kỹ như chọn nguyên liệu! Bạn xem đi.',
        'Tôi nhớ phần quà đáp lễ rồi. Hôm nay nhớ ghé lấy!',
        'Quà đáp lễ đây, bạn cứ nhận, chắc chắn là đồ tốt!',
        'Tôi cũng có quà đáp lễ, chỉ đợi bạn đến lấy.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi à? Muốn xem cách canh lửa thì nhìn cho kỹ!',
        'Bạn nói xem, soi dịch lọc hướng nào rõ độ trong nhất?',
        'Cùng nguyên liệu, tôi đổi lửa là ra hai chất khác nhau!',
        'Găng tay tôi lại thủng một lỗ, lát tôi vá lại.',
        'Hôm qua có kẻ bảo nghề tôi toàn ăn may. Hừ, biết gì!',
        'Bạn muốn học nghề thật? Xem tôi làm ba lượt đã!',
        'Lửa lệch chút thôi, mùi vị đã khác một trời!',
        'Tôi tính cách pha bình này nửa tháng, vẫn thiếu chút.',
        'Tôi nghĩ mấy hôm mới thông một chỗ khó! Bạn nghe không?',
        'Xem chất phải chọn đúng góc. Nào, tôi chỉ cho!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi đấy à? Ừm, nhìn qua là thấy không tệ chút nào đâu!',
        'Cảm ơn nhé, thế tôi chẳng khách sáo làm gì, xin nhận luôn đây!',
        'Ha ha, được lắm, bạn có mắt nhìn đấy!',
        'Tôi vừa tháo găng đã được bạn tặng quà. Cảm ơn!',
        'Chọn quà cũng là nghề! Ha, tay này tôi phục!',
        'Cảm ơn! Bạn để tâm chọn món quà này thật đấy!',
        'Chọn có nghề đấy! Tôi chẳng dễ khen ai đâu.',
        'Bạn cất công mang tới à? Tôi nhớ tấm lòng này!',
        'Tôi nhìn là biết bạn để tâm chọn quà.',
        'Cảm ơn! Lần sau tôi dạy bạn mấy ngón nghề bí truyền!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chà, tôi muốn đúng báu vật này!',
        'Giỏi! Bạn tìm được món tôi mong thật rồi!',
        'Tôi còn cân nhắc thì bạn đã tặng! Tinh mắt đấy!',
        'Ha ha, món quà tôi mong cuối cùng cũng tới! Cảm ơn!',
        'Để tôi xem… Ừ, chọn chuẩn, hợp ý tôi!',
        'Bạn nhớ rõ cả điều tôi ước. Có lòng lắm!',
        'Ha ha, nay tôi vui, dạy thêm cho bạn một chiêu!',
        'Ha ha, lần sau dạy trò tôi phải khen mắt nhìn của bạn!',
        'Tôi nhớ mãi! Thợ giỏi khó tìm, tri kỷ còn khó hơn!',
        'Tôi nói thẳng. Bạn tặng đúng món tôi muốn, cảm ơn!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ chuẩn bị xong cả rồi, mau qua lấy về đi nào!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nhận quà đáp lễ rồi, bạn thấy tôi chọn có nghề chứ?',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bình lọc phải để yên một lúc, tôi cũng ra ngoài duỗi chân.',
        'Ngắm biển cũng luyện mắt được. Nước nông sâu khác màu, thấy không?',
        'Liếc quặng từ xa tôi cũng đoán được chất lượng đến tám chín phần!',
        'Thấy ao trong là tôi muốn múc một bình xem còn lọc được gì.',
        'Ra ngoài cũng luyện nghề được! Nhắm mắt ngửi, phân biệt được mấy mùi?',
        'Sản vật ngoài ruộng vào xưởng cũng phải biết chọn cách làm cho hợp.',
        'Muốn biết nhìn chất lượng? Đi đâu cũng phải chịu khó quan sát!',
        'Bạn chọn chỗ đủ sáng mà xem màu dịch lọc mới khỏi nhìn nhầm!',
        'Tôi đeo găng lâu, tay bí đến trắng bệch, phải tháo cho thoáng.',
        'Ai bảo tôi chỉ biết ôm bình lọc? Tôi cũng biết đi dạo chứ!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Nước mưa trông trong chứ lắm tạp chất, bạn đừng uống bừa.',
        'Vải áo mưa tôi tự chọn, dệt khít đến một giọt cũng không lọt!',
        'Trời mưa ẩm, tôi phải giữ lửa trong Xưởng chế tạo cho đều.',
        'Vũng nước lắng hết cát bùn thì lớp trên trong, để lắng cũng vậy.',
        'Nghe tiếng mưa, tôi dễ tĩnh tâm nghĩ chuyện nghề.',
        'Nghe này, mưa gõ nắp bình khác hẳn gõ đáy bình đấy!',
        'Găng ướt khó tháo, lau tay khô rồi hãy đeo!',
        'Đường mưa trơn, đứng vững rồi bước tiếp, như học nghề thôi!',
        'Tôi thấy không khí ngày mưa có mùi y như vải lọc vừa giặt.',
        'Hứng bình nước mưa, tạnh rồi tôi chỉ cách xem có bao nhiêu tạp chất!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thật nhé, nay tôi muốn có {item}!',
        'Tôi đang mong {item}. Mắt chọn đồ của bạn thì tôi tin!',
        'Lúc chờ dịch lọc lắng trong, tôi ước có {item}.',
        'Nay nhận được {item} thì đã quá!',
        'Hừ, tôi muốn có {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, quà đáp lễ đây, nhớ đúng mặt tôi mà nhận nhé!',
        'Tôi nhớ ngày rõ lắm! Hôm nay nhận quà đáp lễ được rồi.',
        'Bạn nhận quà đáp lễ rồi ký tên nhé. Ha, tôi đùa thôi!',
        'Quà đáp lễ của bạn tôi đâu có tính vào lô hàng!',
        'Tôi vẫn giữ quà đáp lễ, hôm nay bạn nhớ ghé lấy!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ồ, hôm nay bạn tới tìm hàng hay tìm riêng tôi?',
        'Tách! Nghe chưa? Máy đếm chào bạn trước cả tôi!',
        'Hai xe nhập kho cùng lúc, tôi chỉ ước thêm hai tay!',
        'Có người kêu thiếu ba thùng. Tôi dò sổ, ra họ ghi nhầm!',
        'Số nhập xuất lệch là tôi hỏi ngay qua tay ai!',
        'Máy đếm lại kẹt rồi, tôi phải tra chút dầu.',
        'Đố bạn mỗi ngày tôi bấm đếm mấy lần? Đúng thì mời trà!',
        'Ha, cần tôi giúp à? Cứ nói thẳng đi!',
        'Đừng tựa chồng thùng nhé. Đổ ai xếp lại cho?',
        'Có bận không? Rảnh tán gẫu chút đi!',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Quà cho tôi à? Được đấy, cảm ơn bạn!',
        'Quà bạn tặng tôi chẳng ghi vào sổ kho đâu!',
        'Chà, bạn khéo chọn quà đấy!',
        'Cảm ơn! Tách, hôm nay thêm một chuyện vui!',
        'Ồ, món này hay thật, bạn tinh mắt ghê!',
        'Bạn bỗng tặng quà… Để tôi tính xem, có gì nhờ tôi à?',
        'Tôi nhận quà rồi! Tấm lòng này tôi nhớ kỹ!',
        'Bạn tự chọn à? Ha, còn hợp ý hơn tôi tự chọn!',
        'Cảm ơn! Lần sau tìm hàng cứ hỏi tôi, đỡ đi vòng!',
        'Được đấy, trúng ý tôi quá! Tôi thích lắm!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Khoan, đúng món tôi ghi vào sổ ước đây mà!',
        'Bạn nhớ cả điều tôi ước! Trí nhớ sắp bằng tôi rồi!',
        'Tôi tính mãi mà chẳng tính ra bạn sẽ tặng món này!',
        'Tôi mừng quá quên bấm cả máy đếm trên tay!',
        'Tôi mong mãi, cuối cùng cũng được như ý!',
        'Cảm ơn! Vui thế này tôi đếm thêm cả xe hàng được!',
        'Tôi ghi ngay ân tình này vào trang đầu!',
        'Tôi nhanh miệng thế mà giờ mừng đến bí lời!',
        'Bạn tinh mắt thế, qua Kho chọn hàng giúp tôi đi!',
        'Tôi ghi chuyện vui này dòng đầu, mở sổ là thấy!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi giữ quà đáp lễ cho bạn rồi, mau ghé lấy đi!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tách! Bạn lấy quà đáp lễ, sổ ân tình khớp rồi!',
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
        'Tôi đang đi lại nhớ một khoản. Ha, đầu còn bận hơn chân!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi, tôi phải ngó xem mái kho có dột không.',
        'Tôi cất máy đếm vào túi áo mưa rồi, ướt là hết kêu tách tách!',
        'Tách! Đếm cả vũng nước thì máy đếm của tôi hết nghỉ luôn!',
        'Mưa tôi sợ nhất gì? Ha, chữ trên phiếu nhập nhòe hết!',
        'Mưa chuyển hàng phải chừa lối, chắn cửa ai che ô cho tôi?',
        'Đếm hàng tôi giỏi chứ đếm hạt mưa thì xin thua!',
        'Tôi thà tốn công kê cao thùng còn hơn phải tính thiệt hại!',
        'Áo mưa rộng một cỡ, tôi đi là gió thổi phồng như thùng bụng bự!',
        'Nghe mưa đối sổ, đầu tôi tỉnh hẳn, tính nhanh lắm!',
        'Tạnh mưa phụ tôi chuyển hai chuyến thùng nhé? Tôi ghi ơn cho!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tách! Tôi ghi xong điều ước rồi! {item}!',
        '{item}… Bạn có không? Tôi đang mong lắm đấy.',
        'Tôi tính kỹ rồi, hôm nay muốn có {item}!',
        '{item}… Tôi ghi vào sổ ước thôi, không tính nợ bạn đâu!',
        'Đừng cười, tính đi tính lại ba lần tôi vẫn thích {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'À… tôi vẫn giữ quà đáp lễ cho bạn.',
        'Tôi có quà đáp lễ, lúc rảnh bạn qua lấy nhé.',
        'À… tôi để riêng quà đáp lễ, hôm nay bạn ghé lấy nhé?',
        'Ừm, tôi có quà đáp lễ, không biết bạn có thích không.',
        'Quà đáp lễ sẵn rồi, hôm nay ghé lấy nhé.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ôi, chào bạn nhé… bạn vào kho tìm món đồ gì thế nhỉ?',
        'Cả hàng lệch một thùng thôi tôi cũng muốn chỉnh lại.',
        'Ừm… Đếm xong, thùng nào đúng chỗ nấy là tôi yên tâm.',
        'Bạn tìm món nào? Cứ nói tên, tôi nhớ chỗ để.',
        'Chào bạn… Hôm nay ta cứ thong thả làm nhé.',
        'Thùng mới tới là tôi nghĩ xem để đâu vững nhất.',
        'Xin lỗi, nãy tôi cúi đầu nhẩm đếm thùng.',
        'Tôi nói hơi khẽ… Bạn nghe rõ không?',
        'Trước khi dời thùng, báo tôi để ghi chỗ mới nhé.',
        'Bạn thích trời thế nào? Tôi thích nắng có chút gió.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ôi chao, tặng tôi đấy à? Thật sự cảm ơn bạn nhiều lắm nhé.',
        'Quà tốt thế này, tôi chẳng biết cảm ơn sao cho đủ.',
        'Ừm, tôi sẽ giữ gìn thật cẩn thận, cảm ơn bạn nhiều nhé.',
        'Tôi muốn ghi vào sổ riêng chuyện bạn tặng quà hôm nay.',
        'Nhận quà của bạn, tôi bỗng thấy ấm lòng.',
        'Cảm ơn… Tôi không khéo nói, nhưng thật sự rất vui.',
        'À, cho tôi hỏi… sao bạn nghĩ đến việc tặng món này?',
        'Ừm, tôi nhận nhé. Tôi sẽ nhớ tấm lòng của bạn.',
        'Bạn chọn riêng cho tôi à? Bạn mất công rồi.',
        'Cảm ơn bạn… Tôi hơi đỏ mặt rồi phải không?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi, đúng món tôi vẫn hằng mong!',
        'Bạn nhớ rõ cả điều tôi ước à… Vui quá.',
        'Cảm ơn bạn, tôi mừng đến nóng cả lòng bàn tay!',
        'Ngại quá… Tôi mừng quá nên tay hơi run.',
        'Tôi mong mãi, giờ được nhận lại thấy hơi ngại…',
        'Tôi muốn ghi ngày này ở trang đầu, mở sổ là nhớ bạn.',
        'Sống mũi tôi hơi cay… Vì tôi vui quá!',
        'Quà tôi mong tới thật rồi, chẳng biết nói gì nữa…',
        'Quà này tuyệt nhất năm nay tôi nhận được! Cảm ơn bạn.',
        'À… Cho tôi cảm ơn lần nữa nhé? Một lần hình như chưa đủ.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi để phần quà đáp lễ, bạn rảnh ghé lấy nhé.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận quà đáp lễ rồi… Tôi cứ sợ mình nói nhỏ quá.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'A, tình cờ gặp bạn ở ngoài này…',
        'Thùng xếp ngay ngắn, đi xa rồi tôi vẫn muốn ngoái lại nhìn.',
        'Cừu con đến gần thì tôi vuốt được không? …Nó không húc chứ?',
        'Sân rộng hơn kho nhiều, tôi đi còn hơi bỡ ngỡ.',
        'Tiếng xe goòng chạy khác hẳn tiếng xe đẩy thùng đấy.',
        'Biển rộng quá, tôi đếm không xuể cả sóng, thấy hơi lo.',
        'Bạn cũng đi dạo à? Không chê tôi đi chậm thì ta đi chung nhé?',
        'Đôi khi tôi nhớ cả vị trí sỏi ven đường… Ngại quá.',
        'Trời nắng tôi thích đứng một lát dưới bóng cây.',
        'Bên nước yên ắng mà có chút gió thì tôi ở được lâu lắm.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi… Thùng xếp trong nhà tôi mới yên tâm.',
        'Áo mưa có vẻ hơi rộng, tay áo cứ tuột xuống mãi.',
        'Trời mưa, tôi nói khẽ thế này bạn có nghe rõ không?',
        'Mưa mà thấy thùng gần cửa là tôi muốn dịch vào trong chút.',
        'Tôi né vũng nước, giày ướt cứ kêu óp ép nghe ngại lắm.',
        'Ngày mưa đường vắng, tôi lại thích đi dạo.',
        'Không có áo mưa thì đừng dầm mưa lâu… Tôi lấy giúp bạn nhé?',
        'Tôi thấy hiên kho có chỗ nhỏ nước, đã ghi vào sổ rồi.',
        'Mưa gõ lộp độp lên áo mưa như có ai khẽ gõ cửa.',
        'Mưa chưa tạnh… Ta tìm mái hiên cùng trú nhé?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'À… hôm nay tôi mong có {item}.',
        'Tôi vẫn thích {item}… Nói ra hơi ngại.',
        'Tôi lén ghi điều ước vào sổ rồi, bạn xem… {item}.',
        'Hôm nay nếu tiện, bạn để ý tìm {item} giúp tôi nhé?',
        'Tôi đọc khẽ điều ước nhé… {item}.',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi! Đố bạn tôi chọn gì?',
        'Bạn mau nhận quà đáp lễ! Tôi muốn xem vẻ mặt bạn quá!',
        'Cả lúc ghi chép tôi vẫn nhớ bạn chưa lấy quà đáp lễ!',
        'Tôi khoanh ngày rồi! Hôm nay bạn nhận được quà đáp lễ!',
        'Tôi có quà đáp lễ! Nhận rồi kể tôi nghe bạn thích không?',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oa, bạn xem kìa! Cái lọ này đổi màu rồi!',
        'Sao sau mưa giun lại bò lên nhỉ? Tò mò quá!',
        'Để tôi ghi nốt… Xong rồi, chuyện gì kể mau nào!',
        'Thí nghiệm hỏng cũng hay! Rốt cuộc cái gì đổi nhỉ?',
        'Cây mới thu có cùng mùi không? Bịt mắt nhận ra mấy loại?',
        'Suỵt, bạn đừng chạm vào lọ, bột đang lắng xuống!',
        'Đêm qua tôi mơ làm thí nghiệm, tỉnh là bật dậy ghi ngay!',
        'Bạn xem giúp tôi, màu trong cốc là xanh lam hay tím?',
        'Ôi, tôi lại viết kín sổ rồi! Lát phải lấy cuốn mới!',
        'Dạo này ngoài sân có gì lạ? Bạn kể tôi nghe đi!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oa, cho tôi à? Sao bạn lại nghĩ tới tặng quà thế?',
        'Lạ ghê, nhận quà tim đập nhanh lên. Để tôi đếm thử nhé?',
        'Cảm ơn! Tôi vẽ quà của bạn vào sổ được không?',
        'Hỏi một câu nhé? Chọn quà bạn nhìn gì trước tiên?',
        'Sao bạn nghĩ ra món này thế? Tôi không đoán ra nổi!',
        'Cảm ơn! Tôi phải ghi chuyện vui này lên đầu sổ!',
        'Để tôi xem gần… Oa, bạn tìm thấy ở đâu vậy?',
        'Ơ, tôi định hỏi gì nhỉ? Vui quá quên hết rồi!',
        'Tôi vui quá! Lần sau bạn lại ghé thăm tôi chứ?',
        'Cảm ơn! Đo niềm vui này liệu thước có đủ vạch không?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Oa, đúng nó rồi! Bạn kiếm ở đâu ra thế?',
        'Tôi vẽ nó trong sổ bao lần rồi! Bạn xem trang này!',
        'Để tôi hít sâu… Không được, tôi chẳng bình tĩnh nổi!',
        'Bạn nhớ cả điều tôi ước à? Sao nhớ giỏi vậy!',
        'Tuyệt! Tôi phải ghi lại hết trước khi quên mất!',
        'Tôi vẽ sao thật to vào trang hôm nay, mở ra là thấy!',
        'Tôi đoán mãi, giờ nhận quà mới biết mình vui thế nào!',
        'Cảm ơn! Sao được như ý rồi lại càng nhiều câu hỏi nhỉ?',
        'Tim tôi đập nhanh quá! Tôi ghi cảm xúc này lại nhé?',
        'Kể mau, từ lúc tìm ra tới lúc tặng tôi mất bao lâu?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi có quà đáp lễ rồi! Bạn mau qua lấy!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ bạn vừa nhận có giống bạn đoán không?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi dạo tôi cũng có phát hiện! Bạn thấy kiến vác đồ to hơn nó chưa?',
        'Vòng tròn trên mặt nước do cá thổi bong bóng hay do gió nhỉ?',
        'Tôi vừa hái vài chiếc lá lạ, lát về ép vào sổ làm tiêu bản!',
        'Cừu cùng quay về một phía ăn cỏ, có phải cỏ bên đó thơm hơn?',
        'Tôi thích xem bên trong quặng, biết đâu có thứ chưa gặp bao giờ!',
        'Biển lúc xanh lam lúc xanh lục, đổi góc nhìn có đổi màu không?',
        'Tôi đổi góc nhìn mà suýt không nhận ra cùng một bông hoa!',
        'Bạn đo bóng mình chưa? Lúc nào trong ngày bóng ngắn nhất nhỉ?',
        'Nhắm mắt nghe thử đi! Bạn phân biệt được mấy âm thanh?',
        'Côn trùng mà đậu lên vai, bạn đứng yên cho tôi nhìn chút nhé?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa rồi! Đố bạn bao nhiêu con giun sẽ ngoi lên thở?',
        'Thấy mưa rơi vào vũng nước chưa? Từng vòng lan ra đẹp lắm!',
        'Tôi giấu sổ trong áo mưa mà giờ lại muốn ghi vài dòng quá!',
        'Sao đất gặp mưa lại có mùi đặc biệt nhỉ? Tôi phải ghi lại!',
        'Giọt nước lăn trên lá sao cứ tròn vo vậy? Lạ quá!',
        'Áo mưa bí quá! Nhưng tôi không mặc thì ướt mất sổ.',
        'Mưa là ốc sên bò ra. Cõng cả vỏ định đi đâu thế nhỉ?',
        'Tôi vừa hứng một lọ nước mưa, về phải soi kỹ xem có gì!',
        'Có sấm thì tôi đếm xem chớp cách tiếng sấm mấy giây. Thử không?',
        'Tạnh mưa có cầu vồng không nhỉ? Tôi muốn đo xem nó rộng bao nhiêu!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi tò mò quá! Bạn có {item} không?',
        'Tôi vẽ {item} vào sổ lâu rồi, giờ muốn nhận quá!',
        'Hôm nay nhận được {item} thì tôi vui đến mức nào nhỉ?',
        'Đố bạn tôi ghi gì trong sổ ước? Hì, {item} đấy!',
        'Tôi nghĩ ra rồi! Tôi muốn có {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ừm? À, sổ nhắc tôi là bạn chưa nhận quà đáp lễ.',
        'Tôi nhớ đúng ngày rồi. Hôm nay bạn lấy quà đáp lễ được.',
        'Tôi vừa đối chiếu, quà đáp lễ này đúng là của bạn.',
        'Tôi ghi ngày đáp lễ đâu nhỉ… À, nay bạn nhận được rồi!',
        'Tôi có quà đáp lễ, bạn tiện đường thì ghé lấy.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ừm? À, bạn đến rồi. Xin lỗi, tôi đang nghĩ dở.',
        'Ba lần như nhau là trùng hợp sao? Tôi phải thử thêm.',
        'Bạn chờ chút, tôi thấy dãy số này có gì đó lạ.',
        'Bạn soi kính lúp xem, gân lá này có phân nhánh.',
        'May tôi nghĩ kỹ, nay tự bác suy luận hôm qua rồi.',
        'Ừm? À xin lỗi, tôi mải nghĩ là hay lơ đãng.',
        'Tôi nghĩ trọn ba ngày mà chưa hiểu chuyện lạ này.',
        'Đọc sách tôi hay hỏi thêm, nói vậy có bằng chứng gì?',
        'Tôi viết hết sổ dày mà hơn nửa số câu hỏi vẫn còn.',
        'Bạn ngồi đi… À, ghế ở bên kia.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ừm? Đây là quà bạn tặng tôi à? Cảm ơn bạn.',
        'Tôi mải đọc suýt không thấy quà của bạn. Cảm ơn!',
        'Tôi ghé gần xem rồi, quà bạn tặng khá lắm.',
        'Cảm ơn bạn. Tôi mới nhớ tay còn cầm sổ.',
        'Sao bạn nghĩ ra món này nhỉ? Tôi lại hỏi cho đến cùng.',
        'Cảm ơn nhé. Gì tôi cũng muốn soi lại qua kính lúp.',
        'Tôi mải nghĩ, thất lễ quá. Cảm ơn bạn đã tặng quà.',
        'Tôi xin nhận quà. Nói thật, tôi vui lắm.',
        'Tôi phải ghi tấm lòng này, kẻo mải ghi thí nghiệm.',
        'Bạn còn nhớ tới tôi? …Ý tôi là, cảm ơn bạn đã chu đáo.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ơ, đúng món tôi mong đây mà!',
        'Để tôi nhìn kỹ lần nữa… Đúng nó rồi, không sai.',
        'Ngại quá, tôi mừng đến bật cười thành tiếng.',
        'Tôi định xong đợt nghiên cứu này sẽ tự đi tìm.',
        'Lạ nhỉ, tôi mong lâu thế mà lúc nhận vẫn bất ngờ.',
        'Bạn làm tôi bất ngờ quá. Để tôi định thần lại đã.',
        'Món này tôi mong bao ngày rồi, cảm ơn bạn nhiều!',
        'Tôi mải vui nên quên luôn cả bài toán khó.',
        'Tôi vui đến chẳng nghĩ ra lời cảm ơn… Cảm ơn bạn!',
        'Cảm ơn bạn, tôi sẽ giữ món quà này thật kỹ.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi nhớ quà đáp lễ, hôm nay rảnh ghé lấy nhé.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ừm, tôi gạch mục “đáp lễ bạn” trong sổ được rồi.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ừm, ra ngoài đi dạo tôi cũng thường mải nghĩ chuyện gì đó.',
        'Cừu lần nào cũng nghỉ cùng một chỗ thì còn là trùng hợp không?',
        'Hai đợt sóng cách nhau mấy giây… Xin lỗi, tôi lại đếm rồi.',
        'Mây như đứng yên, thật ra nhanh cỡ nào? Tôi cần mốc để đo.',
        'Xe goòng đầy ồn hơn xe rỗng bao nhiêu? Tai nghe khó nói chắc.',
        'Nước ao sáng tối chênh mấy độ? Tôi muốn đo mãi mà chưa thử.',
        'Tôi mải nghĩ thấy đường ngắn đi, do bước nhanh hay lơ đãng nhỉ?',
        'Lá cỏ mọc từng đôi hay so le? Tôi phải xem kỹ rồi mới ghi.',
        'Đi dạo giúp đầu óc linh hoạt hơn, ít nhất tôi đã thử vài lần.',
        'Bạn đi bên trái, tôi đi bên phải. Tôi thuận chân thôi.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ơ, mưa rồi à? Tôi mải nghĩ chẳng để ý.',
        'May có người nhắc tôi mặc áo mưa. Đúng là nên mặc thật.',
        'Mưa rơi xuống đất, tiếng trong tiếng đục, khác nhau ở đâu nhỉ?',
        'Sổ trong áo mưa khó mở, tôi cứ nhẩm từng ý trong đầu đã.',
        'Nhìn hình vũng nước có suy ra chỗ nào cao, chỗ nào thấp không?',
        'Chỉ nhìn độ dày mây có đoán được mưa bao lâu không? Tôi muốn thử.',
        'Kính lúp dính mưa là tôi không nhìn rõ chi tiết.',
        'Hễ mưa là tôi nhìn chằm chằm vũng nước, có lần giẫm luôn vào đấy.',
        'Ngoài trời mưa rào rào, tôi lại dễ tĩnh tâm suy nghĩ.',
        'Tạnh mưa tôi muốn ra bờ ruộng xem có gì nhú lên từ đất ẩm.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nghĩ kỹ rồi, hôm nay tôi vẫn mong có {item}.',
        'Suốt dọc đường tôi cứ mong có {item}.',
        'Tôi mong có {item}, trong sổ có ghi đấy.',
        'Tôi có điều thắc mắc, đang muốn tìm {item}.',
        'Dạo này tôi cứ nghĩ tới {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Này, nhớ nhận quà đáp lễ! Tôi để riêng cho bạn đấy.',
        'Quà đáp lễ đây, còn không mau nhận đi!',
        'Bạn rảnh tay chưa? Cầm chắc quà đáp lễ tôi mới buông!',
        'Quà đáp lễ tôi chọn kỹ đấy. Tự xem có thích không!',
        'Quà đáp lễ đây. Bạn cầm xong tôi mới đi tiếp khách.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Nghe bước chân là biết bạn! Hừ, tại tai tôi thính thôi.',
        'Muốn học thắt nút à? Đưa tay, từ từ quấn một vòng theo tôi.',
        'Nhãn quay ra ngoài người khuân mới thấy. Cũng phải chỉ à?',
        'Ghế trống kìa, ngồi đi! Tôi mỏi chân giùm bạn rồi!',
        'Chữ bé ai đọc được! Viết to lên, tôi có cả đống giấy.',
        'Giày ướt thì chùi vào khăn bên cửa! Tôi ngại đỡ bạn lắm.',
        'Góc gói cấn tay thì gấp vào. Thôi để tôi, kẻo đứt tay!',
        'Mép thư hở tôi phải miết lại chứ! Ai rảnh đọc trộm!',
        'Nút tôi thắt mà lỏng thì tìm tôi! Hừ, chẳng lỏng đâu.',
        'Đến rồi à? Trà nóng khoan uống, tôi để nguội cho.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Người nhận… Xiali? Đến lượt tôi nhận lạ thật. Cảm ơn!',
        'Tôi tưởng bạn tới gửi hàng, ai ngờ tặng quà! Cảm ơn.',
        'Ghi sổ chung sao được! Quà này cho tôi mà.',
        'Rồi rồi, tôi nhận. Khoan đi, chưa cảm ơn bạn mà!',
        'Mang quà riêng cho tôi à? Vào uống nước rồi hẵng đi!',
        'Bạn chọn cũng tạm… Thôi được, tôi thích lắm!',
        'Tôi sợ tay dính sáp nên chậm. Hừ, tôi thích quà đấy!',
        'Bạn tự chọn à? Vậy tôi… ừm, thật lòng cảm ơn bạn.',
        'Ghi ngày lại thì sao? Được tặng quà chẳng lẽ không được vui!',
        'Tôi nhận rồi! Ai cười trộm? …Ừ, tôi hơi vui.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'A, đúng rồi! …Tôi hét to lắm à? Tại vui mà!',
        'Nhớ cả điều tôi ghi trong sổ ước à? …Hừ, nhớ khá đấy!',
        'Đúng món tôi thích! Ai vội đưa tay… Nhanh chút thôi mà.',
        'Mong bao lâu á? Có lâu đâu… Thôi được, lâu lắm rồi!',
        'Tôi định bình thản cảm ơn mà vui đến nói chẳng nên lời!',
        'Tôi cười thế này mà bạn còn hỏi có thích không à?',
        'Bạn chọn sao thế? Này, ngồi nghỉ rồi kể kỹ tôi nghe!',
        'Tôi ghi tên bạn sau tờ giấy ước… Hừ, sợ quên cảm ơn ai ấy mà!',
        'Hừ, ai đổi tôi cũng không chịu! Bạn chọn riêng cho tôi mà.',
        'Đúng món tôi muốn. Cảm ơn… Câu này tôi nói lại cũng được!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Nhận quà đáp lễ mau đi, kẻo tôi cứ phải nhớ mãi!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tôi đưa quà đáp lễ rồi, bạn thích không thì nói đi!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Đi dạo thì sao? Hừ, dọc đường tôi vẫn nghĩ cách thắt nút đấy!',
        'Thấy nút buộc xiêu vẹo là tôi muốn buộc lại. Tay cứ ngứa ngáy!',
        'Bạt che hở là tôi phải kéo lại, hàng mà ướt thì sao!',
        'Gió biển dễ lật cổ áo, ra ngoài nhớ cài! Tôi chẳng chỉnh hộ đâu.',
        'Muốn đi cùng thì nói thẳng… Thôi được, tôi đi chậm lại!',
        'Hôm nào gió đưa hương hoa tới quầy, tôi coi như được tặng hoa!',
        'Gặp chỗ nghỉ thì ngồi chút đi. Tôi có bảo tôi mệt đâu!',
        'Hừ, tôi đâu có đứng đợi bạn. Tôi tình cờ ra đi dạo thôi!',
        'Mang kẹo theo thì sao? Nhỡ ai chưa ăn còn có cái chia chứ.',
        'Nhãn hàng dán lệch, cách cả phố tôi nhìn vẫn khó chịu!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa là tôi xem hàng che kín chưa ngay! Còn cần ai nhắc à?',
        'Mũ áo mưa tôi lệch à? …Thật tình, sao bạn không nhắc sớm!',
        'Không có áo mưa thì mau trú! Ướt sũng lại tới tay tôi lo khăn.',
        'Mưa mà giao muộn tôi báo khách ngay, ai để khách đợi suông!',
        'Vũng nước thì đi vòng! Ướt giày đừng bảo tôi không nhắc nhé.',
        'Tôi cứ nghe mưa gõ lộp bộp lên gói hàng là thót cả ruột.',
        'Áo mưa tôi thắt nút đôi! Bạn có mặc thì cũng buộc chặt đấy!',
        'Tiếng mưa êm tai thật… Hừ, tôi có bảo muốn ở thêm đâu!',
        'Giày ướt về thay ngay, đừng để tôi thấy bạn bị cảm!',
        'Tạnh mưa ta về quầy uống trà nóng nhé? …Tôi tiện đường thôi!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hừ, tôi đâu có mong {item}… Thôi được, một chút.',
        'Tôi ước có {item}… Bạn đừng đọc to lên!',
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
        'Từ lần bạn tặng quà, tôi vẫn nhớ chuyện đáp lễ.',
        'Quà đáp lễ sẵn rồi, hôm nay tiện ghé nhé. Tôi chờ.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn ngồi đi, tôi vẫn để dành ghế bên cạnh cho bạn.',
        'Bạn cứ thong thả kể. Tôi chưa gấp tập đơn đâu.',
        'Có bà cụ trò chuyện với tôi nửa giờ chỉ để mua túi muối.',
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
        'Bạn mang quà cho tôi à? Cảm ơn, để tôi đặt tập đơn xuống.',
        'Tôi tưởng bạn tới đặt hàng, không ngờ có quà. Cảm ơn.',
        'Ừm, thế tôi yên tâm nhận quà rồi. Cảm ơn bạn.',
        'Cảm ơn, tôi sẽ nhớ tấm lòng này như nhớ lời gửi gắm.',
        'Bạn chọn quà có tâm quá. Kể tôi nghe cách bạn chọn nhé?',
        'Bạn cất công ghé qua, ngồi nghỉ rồi hẵng đi.',
        'Cảm ơn… Sau này đi đường nhớ lại, tôi cũng sẽ mỉm cười.',
        'Quà hợp ý tôi lắm, cảm ơn bạn đã nhớ tới tôi.',
        'Bạn tự chọn phải không? Tôi nhìn là biết, thích lắm.',
        'Cảm ơn bạn, tôi sẽ mãi nhớ món quà này là bạn tặng.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Món này… Sao bạn tìm trúng thế? Tôi không ngờ đấy.',
        'Tôi vui quá quên hết lời vừa định nói.',
        'Ừm, chính nó… Tôi mong món này lâu lắm rồi.',
        'Ngại quá, tôi ấm lòng đến chẳng nói nên lời.',
        'Không ngờ bạn để tâm cả điều ước nhỏ của tôi.',
        'Hồi bé tôi từng đợi mãi mà không được. Lần này được rồi.',
        'Cảm ơn bạn… Tôi có bao lời, mở miệng chỉ còn câu ấy.',
        'Tôi ngắm thêm chút nữa được không? Tôi thích lắm.',
        'Để tôi ngồi định thần một chút… Bạn cũng ngồi đi.',
        'Thường tôi nghe người khác ước, nay tôi được như ý… Cảm ơn.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ sẵn rồi, hôm nay tiện ghé lấy nhé.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tôi tự tay trao quà đáp lễ rồi. Lời hứa tôi vẫn nhớ.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ra ngoài tôi vẫn nghĩ tới việc trong tập đơn. Quen rồi mà.',
        'Đi đường đâu cần vội. Bạn muốn kể gì thì cứ thong thả nhé.',
        'Nghe bánh xe lăn, tôi lại nghĩ người chờ hàng có nghe thấy không?',
        'Thấy tàu từ xa tới, tôi hay tự hỏi ai đang đợi trên bờ nhỉ?',
        'Cừu con kêu tôi cũng chờ nó kêu xong. Nhỡ nó có chuyện muốn nói?',
        'Chọn đường giao hàng tôi xem đường nào dễ đi rồi mới xét xa gần.',
        'Trời nắng tôi vẫn mang bạt che mưa theo cho chắc.',
        'Dạo này bạn bận không? Bận mấy cũng nhớ dành giờ nghỉ nhé.',
        'Giao thùng nào tôi cũng mong nghe người nhận nói đúng thứ họ mong.',
        'Ngồi nơi yên tĩnh, tôi mới nghĩ rõ điều muốn nói.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bạn yên tâm, trước khi ra tôi đã kéo kỹ bạt che hai lượt.',
        'Mặc áo mưa nhớ cài cổ áo kẻo nước chảy vào nhé.',
        'Mưa làm chậm chuyến giao hàng, tôi luôn nhắn báo khách một tiếng.',
        'Mưa trơn đường đá, bạn đừng vội. Tôi sẽ đi chậm cùng bạn.',
        'Xe hàng qua vũng nước dễ bắn bùn, ta đi nép vào trong nhé.',
        'Nếu tiếng mưa làm tôi nghe sót, phiền bạn nhắc lại nhé.',
        'Chẳng biết mưa còn bao lâu. Bạn cứ kể, tôi có thể nghe.',
        'Mưa mà niêm thư bằng sáp, tôi luôn xem lại mép thư kẻo nước lọt vào.',
        'Giày bạn ướt à? Bạn lấy khăn khô sau quầy lau đi.',
        'Tôi thích vừa nghe mưa vừa thong thả trò chuyện với bạn.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tôi cũng có điều ước muốn kể… Tôi mong có {item}.',
        'Hôm nay rảnh, bạn để ý tìm {item} giúp tôi nhé?',
        'Tôi mong có {item} mấy hôm nay rồi.',
        'Tôi cũng có điều mình mong ước… {item}.',
        'Hôm nay tôi mong được thấy {item}.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sao trời chọn bạn rồi! Mau nhận quà đáp lễ của mình!',
        'Mình vẽ sao trên bản đồ trời để nhớ đáp lễ bạn. Xem nhé?',
        'Quà đáp lễ sẵn rồi. Bạn đưa tay là giải ấn!',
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
        'Bạn bảo mình ngầu lắm à? …Bạn nói lại được không?',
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
        'Mình tuyên bố, quà bạn tặng là báu vật số một hôm nay!',
        'Sao trời cũng chẳng tiên đoán được món quà này. Cảm ơn!',
        'Mình đặt gậy xuống, đón quà bạn bằng cả hai tay!',
        'Sao bạn biết mình vẽ mệt rồi? Quà đến đúng lúc quá.',
        'Mình đặt tên cho món quà nhé. Bạn thấy Sao Mai thế nào?',
        'Mình cười rõ lắm à? Thật ra mình thích lắm.',
        'Cảm ơn bạn. Mình sẽ khoanh ngày này rồi vẽ thêm sao.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng nó rồi! Phép cầu ước của mình linh thật… Cảm ơn!',
        'Mình chỉ ước với sao băng một lần. Sao bạn biết?',
        'Bạn tìm ra thật rồi! Cho mình cười thầm một lát nhé?',
        'Mình định cảm ơn thật trịnh trọng mà vui quá đi mất!',
        'Bạn giúp mình thỏa ước nguyện. Bạn cũng biết phép à?',
        'Mình vẽ mãi mười lần chẳng giống, bạn đem cả đồ thật!',
        'Đúng thứ mình muốn! Bạn là đồng minh số một của mình!',
        'Mình mong mãi mới được thấy nó. Cảm ơn bạn!',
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
        'Tôi chuẩn bị quà đáp lễ rồi, bạn đến xem nhé.',
        'Mải chờ bạn lấy quà đáp lễ, tôi thắt nơ cho thỏ ba lần.',
        'Bạn rảnh không? Tôi muốn tận tay trao bạn quà đáp lễ.',
        'Bạn đến lấy quà đáp lễ đi. Tôi chọn lâu lắm đấy.',
        'Tôi và thỏ chờ bạn lấy quà đáp lễ. Tai bé dựng lên kìa!',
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
        'Cảm ơn! Tôi vừa phủi mùn cưa đã nhận được quà.',
        'Cho tôi à? Tôi cứ tưởng bạn cần tôi phụ một tay.',
        'Bạn chọn riêng cho tôi à? Mặt tôi nóng ran rồi.',
        'Tôi thích lắm! Bé thỏ cũng lại xem nào.',
        'Tôi dành cả hai tay đón quà bạn tặng. Cảm ơn bạn!',
        'Cảm ơn bạn đã nhớ đến tôi. Hôm nay tôi làm hăng hẳn!',
        'Lúc bạn tặng quà, tôi quên cả phải để tay ở đâu.',
        'Vừa nhận quà tôi đã cúi xem tay còn dính mùn cưa không.',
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
        'Tôi mong mãi, đâu ngờ nhận rồi lại vui đến cay mắt!',
        'Đúng thứ tôi muốn! Cảm ơn bạn, tay tôi đổ mồ hôi rồi.',
        'Bạn tìm ra nó thế nào? Tôi muốn nghe kể từ đầu.',
        'Tôi phải ghi lại ngày này. Bạn giúp tôi tròn ước mơ rồi.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi chọn quà đáp lễ kỹ hơn cả chọn nơ hồng. Bạn ghé lấy nhé.',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Lúc trao quà đáp lễ cho bạn, tôi hồi hộp hơn cả gác xà!',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ đây! Bạn cứ nhận, tôi đâu có lấy tiền!',
        'Tôi để phần quà đáp lễ cho bạn, đừng khách sáo!',
        'Quà đáp lễ không ghi giá, tôi để riêng chờ bạn nhận đấy!',
        'Tới nhận quà đáp lễ nào! Bạn bè khách sáo gì, ha ha!',
        'Tôi mang quà đáp lễ từ phương bắc về, bạn xem đi!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tới rồi! Muốn nghe chuyện xứ nào? Tôi đi nhiều lắm!',
        'Này, đi buôn phải thẳng thắn. Muốn biết gì cứ hỏi!',
        'Có người lấy lá đồng giả bạc, tưởng tôi không nhận ra!',
        'Tôi đi liền ba ngày đường, đế giày sắp mòn vẹt!',
        'Tới tán gẫu à? Muốn nghe chuyện hàng thật hay hàng giả?',
        'Đường bắc tôi thuộc lắm, nhắm mắt cũng biết quán trà ngon!',
        'Giá vô lý nhất bạn từng nghe là bao nhiêu? Kể tôi xem!',
        'Bạn ngồi chơi tán gẫu chút đi, tôi cũng nghỉ chân!',
        'Chọn vải phải sờ chất, đâu chỉ ngắm hoa văn. Đừng hòng lừa!',
        'Buôn được thì vui, gặp bạn hợp chuyện còn đã hơn!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bạn tặng tôi à? Ha ha, thế tôi khỏi thối tiền nhỉ?',
        'Cảm ơn! Tôi mê tính thẳng thắn, hào sảng của bạn!',
        'Đồ tốt quá! Quà bạn tặng, tôi chẳng nỡ bán đâu!',
        'Tôi buôn lâu năm còn phải khen bạn khéo chọn quà! Cảm ơn!',
        'Vậy tôi nhận luôn! Tôi nhớ món nợ ân tình này nhé!',
        'Cảm ơn! Chọn trúng ý tôi ghê, mắt tinh thật!',
        'Ha, hàng thì phải kiểm, lòng bạn tôi biết thật ngay!',
        'Tôi nhận tấm lòng này! Ai trả giá cao mấy cũng không bán!',
        'Cảm ơn! Có quà này, tôi đi xa không uổng công!',
        'Mắt chọn hàng tinh đấy! Rảnh cùng so tài nhé?',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chà, đúng món tôi mong! Bạn kiếm đâu ra vậy?',
        'Đi bao nơi, quà bạn vẫn hợp ý tôi nhất!',
        'Bạn săn hàng còn cừ hơn cả dân đi buôn như tôi!',
        'Tôi nhìn là nhận ra ngay báu vật tôi mong!',
        'Báu vật này ai trả mấy tôi cũng chẳng bán, kể cả vua!',
        'Ha ha, đã quá! Chốt mối làm ăn lớn cũng chưa vui thế!',
        'Tôi đi đây đó bao năm, lần này bạn làm tôi choáng thật!',
        'Nhớ điều tôi ước còn rõ hơn sổ sách! Quý quá!',
        'Đã quá! Từ nay Celine tôi nhận bạn làm tri kỷ!',
        'Cảm ơn! Lần sau đi xa nhớ lại chắc tôi cười suốt đường!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi giữ quà đáp lễ cho bạn rồi, mau qua lấy!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ha, bạn lấy quà đáp lễ rồi chứ? Vụ này tôi miễn phí!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đi dạo trò chuyện với mọi người, tiện hỏi giá thị trường!',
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
        'Đi buôn gặp mưa là tôi phủ kín bạt dầu ngay!',
        'Mưa rồi, nghe tôi kể chuyện vui dọc đường không? Khối chuyện đấy!',
        'Áo mưa tôi đổi ở phương nam, hàng tốt, một giọt cũng chẳng thấm!',
        'Mưa mà đường bùn thì ngắn mấy tôi cũng đi vòng, kẻo sa lầy!',
        'Bạn mau trú mưa đi! Tôi sợ nhất ướt áo lỡ cả đường buôn!',
        'Mưa xem hàng phải kỹ, hàng ướt dễ nhìn nhầm chất lắm!',
        'Bạn né vũng nước dưới chân đi, giày ướt đi xa sao nổi!',
        'Trời mưa vẫn dừng nghe tôi kể chuyện, bạn tốt quá!',
        'Tôi đi buôn bao năm, đi dưới mưa còn nhiều hơn dưới nắng!',
        'Tạnh mưa tôi kể lần lấy bạt dầu làm mái trên đường, vui lắm nhé!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Tôi đi khắp nam bắc, bạn muốn nghe chuyện nào?',
          'Bạn đi ngang chào một tiếng nào! Giọng tôi vang chứ?',
          'Này, bạn đằng kia! Phải rồi, tôi đang chào bạn đấy!',
          'Tôi là Celine, đi đâu cũng dám rao thế! Buôn bán phải rõ giá!',
          'Rao hàng cũng là nghề, giọng phải vang, mắt phải tinh!',
          'Nhìn tay vẫy thế này, cách nửa phố cũng nhận ra Celine chứ!',
          'Rao giúp tôi một tiếng nhé? Ha ha, thi xem giọng ai vang hơn!',
          'Từ nam ra bắc, muốn hỏi chuyện lạ gì thì qua đây nào!',
          'Tôi mỏi tay vẫn phải vẫy, nhỡ bạn cũ đi qua không thấy tôi!',
          'Đã đi ngang đừng bỏ lỡ, ghé trò chuyện chút đi!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nói thẳng nhé, hôm nay tôi muốn có {item}!',
        'Trên đường tới đây tôi đã muốn có {item} rồi!',
        'Sổ ước tôi chẳng giấu đâu! Này, {item}!',
        'Có {item} không? Nói thẳng nhé, tôi đang muốn có!',
        'Đi xa mấy tôi cũng nhớ điều ước hôm nay! Là {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ sẵn rồi, hôm nay ghé lấy nhé.',
        'Tôi có quà đáp lễ cho bạn. Lần này khỏi mặc cả luôn.',
        'Bạn nhận quà đáp lễ đi, tấm lòng đâu cần cân.',
        'Nhớ nhận quà đáp lễ, trí nhớ hôm nay tôi dành cho bạn đấy.',
        'Quà đáp lễ sẵn rồi, hôm nay tiện đường ghé lấy thôi.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tôi vừa lau cân đồng. Bạn xem có sáng không?',
        'Ai hỏi đi đường mệt không, tôi muốn hỏi cái cân trước.',
        'Bạn tự cân xem mình nặng bao nhiêu chưa? Ha, tôi đùa.',
        'Có lần gặp mưa rào, ôm cân trú quán uống hết ba ấm trà.',
        'Chọn đồ đừng vội, xem kỹ rồi hãy quyết nhé.',
        'Bạn ngồi nghỉ đi. Tôi có trà, mỗi tội hơi nguội.',
        'Hôm qua có người dùng quả cân giả, tôi lịch sự mời đi.',
        'Cân nhỏ theo tôi tròn mười năm, còn chuẩn hơn tôi đấy.',
        'Bạn cứ hỏi, tôi biết bao nhiêu nói bấy nhiêu.',
        'Tới rồi à? Nhớ tôi hay nhớ cái cân của tôi thế?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng tôi à? Để tôi cân thử… Đùa thôi, cảm ơn bạn!',
        'Ừm, món bạn tặng thật hiếm có. Cảm ơn bạn!',
        'Bạn biếu tôi à? Cả cái cân bên hông cũng ngẩn ra!',
        'Cảm ơn nhé, lòng này tôi nhận, trả mấy cũng chẳng bán.',
        'Bạn khéo chọn quá! Đúng là có máu buôn bán bẩm sinh!',
        'Tôi nhận nhé. Lần sau bạn ghé, tôi hâm trà sẵn.',
        'Cảm ơn bạn. Nói thật, lần này tôi không đùa đâu.',
        'Bạn muốn tôi nợ ân tình à? Tôi vui lòng nợ thôi.',
        'Lòng bạn nặng thế, cân nhỏ của tôi đo sao nổi. Cảm ơn!',
        'Cảm ơn, đi xa nhớ lại tấm lòng này cũng như có bạn đường.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ôi… đúng thứ tôi mong, bạn tìm ở đâu vậy?',
        'Tôi còn đang tính, bạn đã giúp tôi toại nguyện. Quý quá!',
        'Tôi vốn khéo nói, nay bạn làm tôi bất ngờ đến bí lời!',
        'Niềm vui này đặt lên cân chắc cân tôi chịu chẳng nổi!',
        'Cảm ơn bạn… Để tôi hít sâu cho dịu cơn mừng đã.',
        'Tôi còn tính rảnh dạo phố, giờ đỡ mỏi chân rồi!',
        'Bạn nhớ cả điều tôi ước, tôi vui thật đấy.',
        'Tốt quá! Lần tới uống với nhau, nhất định tôi mời!',
        'Cân nhỏ theo tôi mười năm, lần này phải nghe tôi khen bạn!',
        'Tài tìm đồ lần này bạn thắng, tôi tâm phục khẩu phục!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tôi giữ quà đáp lễ cho bạn, hôm nay rảnh ghé lấy nhé.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn cầm quà đáp lễ rồi, tấm lòng tôi đủ cân chứ?',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi ra dạo cho giãn gân cốt, cái cân cũng được hưởng lây.',
        'Cừu con thấy cân tôi có tưởng gậy mài sừng không nhỉ?',
        'Xe goòng chở mấy cân? Tôi nheo mắt ước chừng là trúng gần hết.',
        'Gió biển nhiều muối, gặp gió biển tôi luôn lau cân thật kỹ.',
        'Tôi dạo quanh sân nhà bạn còn thích hơn đi đường núi cả ngày!',
        'Ồ, bạn đây rồi! Tôi có chuyện định kể… ấy, lại quên mất!',
        'Chọn nông sản tôi thích cỡ đều, đẹp mắt lại dễ ước lượng khi cân.',
        'Bước dỡ hàng khác tiếng bước tay không. Lần tới cùng nghe thử nhé?',
        'Tôi thích sưởi nắng, cân đồng cũng ấm lên, cầm vừa tay lắm.',
        'Đi chậm với tôi, thương bộ xương già này… Ha, đùa đấy, tôi chưa già!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Tôi bọc cân ba lớp vải dày, nó còn mặc dày hơn tôi!',
        'Áo mưa này tôi vá hai lần, cũ chứ che mưa vẫn tốt lắm.',
        'Đi mưa thà nghỉ thêm đôi lần, cùng cái cân ngồi nghe mưa cũng hay.',
        'Cơn mưa này nặng bao nhiêu nhỉ? Ha, cân tôi chịu thôi.',
        'Đường trơn, ta đi chậm thôi. Tôi ngã còn đỡ, hỏng cân tôi xót!',
        'Trời mưa hợp uống trà tán gẫu. Rảnh ngồi với tôi nhé.',
        'Tôi thích trời in trong vũng nước… Tiếc là không đóng thùng bán được.',
        'Mưa xuống tôi cân nhắc đường đi, đế giày mòn cũng tính vào vốn mà.',
        'Trú mưa thì tìm hiên nhà vừa đủ che hai người với một cái cân nhé.',
        'Tạnh mưa ta xem đường. Đi buôn vội mấy tôi vẫn phải nhìn chân.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Nào, gặp nhau chào một tiếng, vội mấy cũng có chút giờ mà.',
          'Quý khách muốn thử không? Cân của tôi chuẩn lắm!',
          'Bạn cứ ghé sát xem đi, tôi có lấy tiền đâu.',
          'Đi thong thả… Này, nghe tôi chào thì vẫy tay lại nhé?',
          'Tôi chào khách cũng như lau cân đồng, phải kiên nhẫn mới được.',
          'Bạn đằng kia, nghe chuyện cái cân đi khắp nam bắc chưa?',
          'Trông bạn quen quá… Ha, tôi đùa! Ta ngồi tán gẫu nhé?',
          'Tôi vẫy tay một cái, khách lạ khách quen đều thành bạn từng gặp mặt.',
          'Giá thật, cân đủ. Tôi đường hoàng nói câu ấy suốt mười năm!',
          'Tay tôi chăm vẫy chút, biết đâu thêm được vài người bạn!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tán gẫu nhưng tôi cũng có việc thật. Tôi mong có {item}.',
        'Tôi kể với cân nhỏ rồi, tôi muốn có {item}.',
        'Tôi mong có {item} đấy, đi đường cũng nghĩ tới.',
        'Tôi nói thẳng điều ước nhé, tôi mong có {item}.',
        'Đố bạn tôi mong gì? {item}!',
      ],
    },
  },
  commerce: {
    female: {
      // 用途：蜜可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Keng keng! Quà đáp lễ mình gói xong rồi, bạn mau qua lấy đi!',
        'Mình chọn quà đáp lễ kỹ lắm, bạn đừng mải xem sổ nữa, mở ra xem trước nhé!',
        'Quà đáp lễ của bạn mình đặt ngay cạnh quầy, mình canh suốt đấy!',
        'Này, mình chuẩn bị quà đáp lễ cho bạn rồi, giơ tay nhận cho chắc nha!',
        'Mình thắt nơ quà đáp lễ xong rồi, bạn chậm nữa là chuông nhỏ giục thay mình đấy!',
      ],
      // 用途：蜜可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Keng keng—— bạn tới rồi! Hôm nay phố xá đông khách nhộn nhịp lắm!',
        'Này, mình không phải trẻ con đâu! Mình là giám đốc thương mại đàng hoàng đấy!',
        'Mình vừa chạy khắp ba phố lắc chuông mời khách, hàng tốt phải bán được giá đẹp!',
        'Bạn nhìn chiếc chuông đồng nhỏ này xem, mình lắc một tiếng là khách đi ngang quay đầu ngay!',
        'Ai treo bảng hiệu cao thế không biết? Mình kiễng chân vẫn dán bảng giá ngay ngắn được!',
        'Mình tính mức tăng giá hôm nay rồi, bạn bày hàng đắt khách lên kệ là bán chạy ngay!',
        'Đừng xoa đầu mình! Mình nhỏ người để chạy phố nhanh nhẹn thôi, đâu phải chưa lớn!',
        'Hôm nay bạn tươi tỉnh quá! Mình cùng bạn chất đầy hàng ngon vào các tiệm nhé!',
        'Vừa có du khách khen tiệm mình đẹp, mình vui quá chạy luôn hai vòng quanh quảng trường!',
        'Đồ ngon giấu trong kho phí lắm, bạn đưa mình bày lên quầy bán giá hời nào!',
      ],
      // 用途：蜜可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oa, bạn chọn riêng quà cho mình à? Mình thích lắm, cảm ơn bạn!',
        'Món quà này tinh tế quá! Mình tuyệt đối không bày lên kệ, giữ làm của riêng thôi!',
        'Hì hì, mình nhận tấm lòng của bạn rồi! Hôm nay lắc chuông mời khách càng hăng hơn!',
        'Mắt chọn quà của bạn chuẩn ghê, giám đốc thương mại như mình cũng không chê được!',
        'Cảm ơn bạn luôn nhớ tới mình! Lát mình chạy thêm vài vòng phố kéo thật nhiều khách cho bạn!',
        'Ối, bạn bất ngờ tặng quà làm mình suýt lắc trật nhịp chuông luôn!',
        'Mình thích món quà này lắm, mình sẽ đặt ngay chỗ đẹp nhất trên bàn làm việc!',
        'Cảm ơn bạn nhé! Bạn chu đáo thế này làm mình chẳng nỡ kiễng chân dỗi bạn nữa!',
        'Oa, đẹp quá! Nãy mình còn tưởng bạn định đưa bảng giá cho mình xem cơ!',
        'Mình ghi nhớ tấm lòng này rồi, cảm ơn bạn đã luôn quan tâm mình!',
      ],
      // 用途：蜜可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Trời ơi, đúng báu vật hôm nay mình mong nhất! Bạn giỏi quá đi!',
        'Bạn đoán trúng điều ước của mình luôn! Mình mừng đến muốn nhảy cẫng lên ba cái!',
        'Oa, lúc chạy phố mình cứ nhắc mãi món này, cảm ơn bạn đã tìm giúp mình!',
        'Đúng món quà mình mong mỏi! Mình tuyên bố hôm nay là ngày vui nhất của giám đốc!',
        'Bạn nhớ rõ cả mong muốn nhỏ bé của mình thế, mình cảm động muốn khóc luôn!',
        'Tuyệt quá! Mình ôm món này chẳng muốn buông tay, cảm ơn bạn chiều mình nhé!',
        'Bạn nghe xem, mình vui đến nỗi chuông nhỏ cũng rung leng keng! Đúng thứ mình chờ bao lâu!',
        'Mình vốn định tan làm mới đi săn lùng, ai ngờ bạn mang thẳng tới tận tay mình!',
        'Cảm ơn bạn! Bất ngờ này còn làm mình vui hơn cả phố cháy hàng cùng lúc nữa!',
        'Quả nhiên bạn hiểu mình nhất! Báu vật này mình nhất định cất giữ cẩn thận!',
      ],
      // 用途：蜜可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Mình chuẩn bị quà đáp lễ cho bạn rồi, bạn mau mở ra xem đi!',
      // 用途：蜜可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ tới tay bạn rồi nhé! Đồ mình chọn chắc chắn hợp ý bạn!',
      // 用途：大地图点击蜜可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mình vừa đi tuần một vòng phố thương mại, du khách đứng trước tủ kính mãi không nỡ đi!',
        'Keng keng! Mình đang thử xem ngã tư nào lắc chuông vang xa nhất để gọi khách!',
        'Vừa nãy có khách hỏi người lớn nhà mình đâu, mình tức quá kiễng chân cho xem huy hiệu giám đốc!',
        'Bạn xây thêm bãi đỗ xe với nhà trọ đi, khách kéo tới đông là kệ hàng bán không kịp trở tay!',
        'Mình thích nhất đi dạo phố ngày nắng, bảng hiệu tiệm nào cũng lấp lánh đẹp ơi là đẹp!',
        'Mình vừa ghé trước tiệm bánh hít mùi thơm, bụng mình còn đói thay khách luôn!',
        'Bạn xem dãy phố kia đông vui chưa, ta bày hàng xịn giá cao lên là hết veo ngay!',
        'Bước chân mình tuy nhỏ, nhưng tốc độ đi tuần khắp trang trại thì chắc chắn đứng nhất!',
        'Nãy đi ngang bồn hoa, mình đang nghĩ cách treo thêm cờ màu cho tiệm mới mở!',
        'Làm ăn khấm khá là nhờ chịu khó chạy phố, bạn ra góc đường xem luồng khách với mình nhé!',
      ],
      // 用途：大地图点击蜜可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Mưa nhỏ thế này cản sao nổi mình đi tuần! Mặc áo mưa vào, chuông nhỏ vẫn kêu vang!',
        'Trời mưa khách hay ghé tiệm trú mưa, đúng dịp mình giới thiệu hàng ngon đấy!',
        'Bạn đừng cười vạt áo mưa mình dài, mình cố tình chọn kiểu chống bắn nước chứ đâu mua quá cỡ!',
        'Mình vừa kiểm tra mái hiên từng tiệm rồi, kệ hàng và hộp giấy đều khô ráo sạch sẽ!',
        'Trời mưa phố mát mẻ hẳn, mình chạy hai vòng mà chẳng đổ giọt mồ hôi nào!',
        'Bạn đi cẩn thận vũng nước nhé, ướt giày thì mình đưa bạn vào dưới mái hiên nghỉ một chút!',
        'Tiếng mưa gõ lộp bộp trên mái che nghe cứ như tiếng vàng rơi vào hòm tiền ấy!',
        'Mình lấy vải dầu lau chiếc chuông đồng sáng bóng rồi, không thể để nó dính mưa gỉ sét được!',
        'Bạn thấy không, ngày mưa khách ghé tiệm xem hàng lâu hơn hẳn, tỷ lệ mua cũng cao hơn!',
        'Đợi tạnh mưa, mình dẫn bạn đi đếm xem hôm nay các tiệm kiếm thêm được bao nhiêu vàng!',
      ],
      // 用途：大地图点按有心愿的蜜可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay mình đặc biệt muốn có {item}!',
        'Keng keng, trong lòng mình đang mong {item} đấy!',
        'Nếu bạn có {item}, chắc chắn mình sẽ vui lắm!',
        'Mình đi tuần phố mà đầu cứ nghĩ mãi tới {item}!',
        'Mong muốn số một hôm nay của giám đốc là {item}!',
      ],
    },
    male: {
      // 用途：克洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ của bạn tôi đã kiểm đếm xong, đặt bên phải bàn sổ, mời bạn nhận.',
        'Tôi chuẩn bị một phần quà đáp lễ cho bạn. Lúc nào rảnh bạn ghé lấy nhé.',
        'Phần quà này tôi chọn theo thói quen của bạn, bạn có thể đến nhận bất cứ lúc nào.',
        'Tôi đã niêm phong quà đáp lễ đặt trên quầy, bạn nhớ ghé qua lấy.',
        'Có qua có lại cũng cần đúng hẹn. Quà đáp lễ của bạn đã sẵn sàng.',
      ],
      // 用途：克洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn đến đúng lúc lắm, tôi vừa ghi xong biểu đồ dừng chân của khách lúc này.',
        'Lô hàng giá cao vừa bán sạch… ừm, đều nằm trong mô hình định giá của tôi.',
        'Đồng hồ quả quýt báo còn ít phút nữa là đến kỳ tổng kết, ta kiểm tra tồn kho trước nhé.',
        'Giá thị trường cộng thêm thưởng thương mại khiến lợi nhuận biên mỗi món rất đáng kể.',
        'Tôi đã lập bảng vòng quay của cả tám loại cửa hàng, bạn có thể xem bất cứ lúc nào.',
        'Lưu lượng khách và sức chứa kệ hàng phải khớp nhau, kệ trống một phút là chi phí cơ hội.',
        'Có người bảo tôi tính quá chi li, nhưng định giá chuẩn chưa bao giờ phụ trang trại.',
        'Tôi vừa lau tròng kính để chắc chắn từng nhãn giá trên kệ đều không sai sót.',
        'Ưu tiên bày hàng bán chạy lên kệ cửa hàng cho tỷ suất lợi nhuận cao hơn bán thẳng từ kho.',
        'Bạn có cần điều chỉnh chiến lược nhập hàng không? Tôi có thể xếp ưu tiên theo giá tăng hôm nay.',
      ],
      // 用途：克洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cảm ơn món quà của bạn. Tấm lòng này không quy ra con số sổ sách được, tôi rất trân trọng.',
        'Món quà bạn chọn rất hợp gu của tôi. Cảm ơn bạn đã để tâm.',
        'Ừm, tôi sẽ cất giữ món quà này cẩn thận, cảm ơn bạn.',
        'Món quà của bạn nằm ngoài dự đoán của tôi, nhưng thật sự khiến tôi rất vui.',
        'Cảm ơn. Thường ngày tôi chỉ tính sổ cho người khác, hôm nay lại nhận tấm lòng của bạn.',
        'Tôi xin nhận. Bạn bận rộn quản lý trang trại mà vẫn nhớ đến tôi, thật đáng quý.',
        'Món quà này chất lượng rất tốt, tôi thấy rõ bạn đã chọn rất kỹ. Cảm ơn.',
        'Cảm ơn bạn. Tôi sẽ đặt nó trong ngăn kéo cạnh đồng hồ quả quýt.',
        'Bạn tặng thật đúng lúc. Tôi xin không khách sáo nữa, cảm ơn nhiều.',
        'Ừm, tôi ghi nhận tấm lòng này. Bảng định giá tới tôi sẽ làm còn chỉn chu hơn.',
      ],
      // 用途：克洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Đúng món hôm nay tôi đang tìm. Mắt nhìn của bạn còn chuẩn hơn đường cong của tôi.',
        'Tôi chỉ buột miệng nhắc một lần mà bạn vẫn nhớ… cảm ơn bạn.',
        'Ừm, thật sự khiến tôi hơi bất ngờ. Món đồ mong muốn này tôi xin nhận.',
        'Bạn luôn nắm trúng sở thích của tôi. Cảm ơn sự chu đáo của bạn.',
        'Tôi vừa khép nắp đồng hồ quả quýt thì bạn mang nó tới. Hôm nay thật may mắn.',
        'Món quà mong muốn này giá trị quá, nhất thời tôi chưa nghĩ ra nên đáp lễ thế nào.',
        'Cảm ơn bạn. Nhận được đúng thứ mong nhất, đến tôi cũng không nhịn được mỉm cười.',
        'Bạn giúp tôi đỡ tốn công tìm khắp nơi. Tôi rất thích, cảm ơn nhiều.',
        'Tính qua bao nhiêu xác suất, chỉ lúc nhận quà đúng ý từ bạn mới khiến tôi yên tâm nhất.',
        'Đúng thứ tôi mong đợi. Trong sổ ghi chép hôm nay, tôi sẽ dành riêng một dòng cho nó.',
      ],
      // 用途：克洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đã chuẩn bị xong, tiện lúc nào mời bạn ghé nhận.',
      // 用途：克洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà đáp lễ đã bàn giao xong. Mong món quà này sẽ hữu ích với bạn.',
      // 用途：大地图点击克洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đang đi dọc khu phố đo mật độ khách, bãi đỗ xe và nhà trọ kéo khách rõ rệt.',
        'Tôi bấm giờ tính rồi, du khách từ ngã tư tới trước tủ kính trung bình chỉ mất mười hai giây.',
        'Lô hàng giá cao vừa bày lên đã bán sạch, mô hình định giá của tôi quả nhiên chính xác.',
        'Nắng đẹp quá, tôi đang kiểm tra kho sau từng tiệm và ước tính chu kỳ nhập hàng.',
        'Mỗi chiếc lều cộng thêm không lớn, nhưng tích tiểu thành đại, lượng khách toàn bản đồ tăng rõ.',
        'Tôi quen đi một vòng phố thương mại vào buổi chiều, quan sát thực tế tin cậy hơn chỉ đọc báo cáo.',
        'Mỗi cửa hàng mới mở đều góp phần nâng dòng tiền của cả trang trại lên vững vàng.',
        'Bạn nâng cấp tiếp thị lên đi, hiệu ứng nhân cùng lưu lượng khách sẽ còn ấn tượng hơn nữa.',
        'Ừm, luồng đi lại ở khu phố này rất thông suốt, khách dừng chân lâu hơn hôm qua một chút.',
        'Tôi ghi xong bộ số liệu mẫu này rồi. Bạn có muốn nghe đề xuất tối ưu của tôi không?',
      ],
      // 用途：大地图点击克洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa tròng kính dễ mờ, nhưng tôi vẫn phải tự kiểm tra tình hình từng cửa hàng.',
        'Mưa làm bước chân ngoài phố chậm lại, thời gian khách nán lại trong tiệm lại tăng lên.',
        'Tôi cất đồng hồ quả quýt vào túi trong áo mưa rồi, hơi ẩm không được làm lệch độ chính xác.',
        'Nếu bạn không mang ô thì vào hiên trú mưa trước đi, sổ sách không vội ngay lúc này.',
        'Mưa đều hạt, mái che và khu chống ẩm kho sau của các tiệm đều vượt qua thử thách tốt.',
        'Nhân lúc trời mưa ít người, tôi đối chiếu lại số liệu lưu lượng khách của mấy dãy phố.',
        'Tiếng mưa nghe rất yên tĩnh, hợp để tôi sắp xếp thang định giá cho tuần tới.',
        'Tôi đã tính doanh thu ngày nắng lẫn ngày mưa, miễn kệ không đứt hàng thì doanh thu vẫn vững.',
        'Mặt đường hơi trơn, bạn đi kiểm tra phố thương mại nhớ chú ý bước chân nhé.',
        'Đợi tạnh mưa hửng nắng, phố sẽ đón một đợt khách đông, ta chuẩn bị sẵn hàng trước đi.',
      ],
      // 用途：大地图点按有心愿的克洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mong muốn hôm nay của tôi là {item}.',
        'Nếu bạn có dư, tôi hy vọng nhận được {item}.',
        'Món tôi ghi trong danh sách cá nhân là {item}.',
        'Hôm nay nếu gặp được {item}, tôi sẽ rất hài lòng.',
        'Không giấu gì bạn, tôi đang mong có {item}.',
      ],
    },
  },
  entertainment: {
    female: {
      // 用途：罗莎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Mình chuẩn bị quà đáp lễ rồi, chỉ ghi tên riêng bạn thôi.',
        'Món quà này mình ôm cả ngày rồi, bạn mau qua nhận nhé.',
        'Quà đáp lễ ở chỗ mình. Ai hỏi mình cũng chẳng cho xem đâu.',
        'Lúc chọn quà, đầu mình toàn hình bóng bạn. Mau nhận lấy nha.',
        'Mình đợi bạn qua lấy quà mãi. Bạn đâu có quên mình chứ?',
      ],
      // 用途：罗莎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Cuối cùng bạn cũng tới. Mình đếm tiếng bước chân đợi riêng bạn.',
        'Hôm nay bạn gặp mình đầu tiên nhỉ? Mình ghi vào sổ đây.',
        'Mình giữ ghế đẹp nhất cho bạn, ai hỏi mình đều bảo có chủ.',
        'Cuốn sổ sự kiện này, trang nào cũng xếp tên bạn hết đấy.',
        'Chơi thêm ván nữa với mình đi. Một ván cuối thôi, thật đó.',
        'Khách cứ bảo chẳng nỡ về. Mình vui lắm, bạn cũng đừng về nha.',
        'Nãy bạn vừa đi đâu à? Không sao, bạn quay về là được rồi.',
        'Mình nhớ bạn thích ghế nào, nhớ cả hôm qua bạn cười mấy lần.',
        'Đèn đã thắp sáng, trà cũng ấm rồi, chỉ chờ mỗi bạn ngồi xuống.',
        'Bên ngoài có gì vui chứ? Chỗ mình có đủ hết, bạn ở lại nhé.',
      ],
      // 用途：罗莎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bạn tặng mình sao? Mình sẽ cất vào ngăn kéo chỉ mình biết.',
        'Cảm ơn bạn. Lúc chọn món này, bạn có nghĩ tới mình không?',
        'Mình thích quá. Tối nay mình sẽ ngắm nó mà khen bạn trăm lần.',
        'Đồ bạn tặng, mình chưa từng để ai chạm vào dù chỉ một món.',
        'Mình khoanh tròn hôm nay trong sổ, vẽ thêm ngôi sao to nhất.',
        'Bạn tốt với mình thế này, mình càng chẳng nỡ để bạn đi đâu.',
        'Cảm ơn bạn. Giấy gói mình cũng giữ lại, có nút thắt tay bạn.',
        'Cứ nhận quà bạn là mặt mình nóng bừng lên. Đừng cười mình mà.',
        'Mình xin nhận. Từ giờ có quà gì, nhớ đưa mình xem trước nhé?',
        'Bạn lại nhớ đến mình rồi, vui quá. Mình sẽ ôm mãi tấm lòng này.',
      ],
      // 用途：罗莎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Sao bạn biết mình muốn nó? Quả nhiên bạn luôn dõi theo mình.',
        'Lúc ước mình thầm gọi tên bạn đó. Linh nghiệm thật rồi!',
        'Mình chỉ lén nghĩ thôi mà bạn mang tới ngay. Ta thật hiểu nhau.',
        'Mình vui quá đi... Cho mình ôm nó xoay hai vòng được không?',
        'Món này mình ngóng cả ngày, lại do chính tay bạn mang tới.',
        'Cả trang trại chỉ bạn hiểu mình. Ai đoán mình cũng chẳng nói.',
        'Mình sẽ bày nó trên quầy, ngày nào ngắm cũng nhớ tới bạn.',
        'Bạn để tâm điều ước của mình à? Vậy mình dọn vào tim bạn nhé.',
        'Cảm ơn bạn! Sự kiện hôm nay đổi hết thành tiệc mừng bạn tới.',
        'Tim mình đập nhanh quá. Ở lại thêm chút, ngắm nó cùng mình nha.',
      ],
      // 用途：罗莎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Mình thắt ruy băng quà đáp lễ rồi, bạn tự qua lấy được không?',
      // 用途：罗莎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Bạn nhận rồi! Từ giờ cứ nhìn thấy nó là phải nhớ tới mình nhé.',
      // 用途：大地图点击罗莎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mình ra ngoài hóng gió, tiện xem hôm nay bạn đã ghé những đâu.',
        'Mấy vị khách kia chơi quên cả ăn. Mình châm thêm trà, họ càng chẳng muốn về.',
        'Kìa, du khách đang đi về phía quán giải trí của mình. Vào rồi là khó ra lắm.',
        'Mình xếp lịch sự kiện tới tận tháng sau rồi, ngày nào cũng chừa chỗ cho bạn.',
        'Gió thổi dải ruy băng của mình bay về phía bạn kìa. Đến nó cũng muốn theo bạn.',
        'Nãy có khách bảo mai về nhà, mình tặng ngay tấm thiệp mời quay lại lần sau.',
        'Mình đứng ven đường đợi lâu lắm rồi, chỉ để giả vờ tình cờ gặp bạn thôi.',
        'Bạn đi chậm lại chút đi, mình muốn sóng bước cùng bạn thêm vài nhịp.',
        'Mình vừa học được kiểu xáo bài mới, muốn biểu diễn cho bạn xem đầu tiên.',
        'Trong sổ còn trống đúng một ô. Tối nay bạn sang chơi với mình để điền kín nhé.',
      ],
      // 用途：大地图点击罗莎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa thích thật, khách ở hết trong nhà chơi với mình, chẳng ai vội về.',
        'Bạn quên mang ô à? Xích lại gần đây chút, mình che chung nửa áo mưa cho.',
        'Mình bọc sổ tới ba lớp vải dầu rồi, có tên bạn trong đó nên không được lem.',
        'Mưa to thế này, vào quán mình ngồi chơi nhé, tạnh rồi vẫn ở lại được mà.',
        'Mình vừa vẽ ngôi sao trên lớp sương cửa kính, ngay bên cạnh là vẽ bạn đấy.',
        'Giày bạn ướt rồi à? Chỗ mình có khăn khô, mình chuẩn bị sẵn cho bạn từ lâu.',
        'Mình thích nghe tiếng mưa rơi. Nếu có bạn ngồi nghe cùng thì còn thích hơn.',
        'Nãy mình đội mưa đón ba vị khách vào quán, họ bảo sẽ chơi tới tối mịt mới về.',
        'Đường trơn lắm, bạn nắm tay áo mình đi nhé. Mình sẽ không buông tay đâu.',
        'Trước khi tạnh mưa mình cứ ở bên bạn. Nghĩ vậy thì mưa lâu thêm chút cũng hay.',
      ],
      // 用途：大地图点按有心愿的罗莎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mình thích có {item} lắm. Nếu chính tay bạn tặng thì tuyệt nhất.',
        'Bạn tặng mình {item} được không? Mình chỉ muốn nhận từ bạn thôi.',
        'Mình viết kín cả một trang sổ chữ {item}, bạn có thấy không?',
        'Nếu bạn mang {item} tới, chỗ ngồi kế bên mình chỉ dành cho bạn.',
        'Nhắm mắt lại, trong đầu mình toàn là {item}, và cả bạn nữa.',
      ],
    },
    male: {
      // 用途：卢西有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ tôi đã gói xong. Còn bên trong là gì, mời bạn đoán.',
        'Tôi để riêng cho bạn một phần quà đáp lễ, tiện thì ghé lấy nhé.',
        'Quà ở chỗ tôi. Bạn chưa qua lấy là tôi tính phí giữ hộ đấy.',
        'Tôi đoán trúng bạn sẽ qua lúc này. Mời nhận quà đáp lễ nhé.',
        'Quà tôi chuẩn bị xong từ lâu, chỉ chờ bạn chìa tay nhận. Mời.',
      ],
      // 用途：卢西问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chào mừng. Hôm nay bạn đi lối bên trái, tôi đoán đúng chứ?',
        'Mời ngồi. Trà vừa đúng độ ấm bạn thích, đừng hỏi sao tôi biết.',
        'Tôi không gian lận. Chỉ nhớ thói quen bốc bài của từng người.',
        'Vị khách kia bảo chơi thêm một ván. Anh ta nói bảy lần rồi.',
        'Mỗi lúc bạn nhíu mày, tay hay cầm bài đẹp. Tôi nhắc trước đấy.',
        'Tôi thật thà nhất rồi. Bạn xem, trong tay áo làm gì có thứ gì.',
        'Có người bảo tôi cười gian. Oan thật, tôi vốn cười thế mà.',
        'Bộ bài này tôi xáo ba lần rồi, rất công bằng. Bạn muốn xáo lại?',
        'Chơi cờ với khách, thắng thua chia đôi. Tôi giữ chừng mực lắm.',
        'Găng tay tôi màu trắng, còn lòng dạ... bạn đoán xem màu gì?',
      ],
      // 用途：卢西收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Đa tạ. Tôi soạn sẵn ba câu xã giao, giờ lại chẳng dùng tới.',
        'Bạn tặng quà thế, không sợ bị coi là hối lộ? Tôi rất sẵn lòng.',
        'Cảm ơn bạn. Món nợ ân tình này tôi ghi nhớ, lãi cứ để tôi trả.',
        'Nước này tôi không tính ra. Bạn thắng rồi, tôi xin nhận quà.',
        'Cảm ơn tấm lòng bạn. Tôi sẽ tháo găng tay mới mở, kẻo thất lễ.',
        'Tôi rất thích. Đừng kể với khách, kẻo họ bắt chước mua chuộc.',
        'Cảm ơn. Hiếm khi tôi nói thẳng một câu: hôm nay tôi rất vui.',
        'Mắt nhìn bạn rất chuẩn, chọn quà giỏi mà chọn quản lý cũng tài.',
        'Tôi nhận nhé. Ván sau tôi nhường bạn một nước, đúng một thôi.',
        'Món quà rất hợp ý tôi. Bình thường bạn cũng hay để ý tôi nhỉ.',
      ],
      // 用途：卢西收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tôi giấu kỹ thế mà vẫn bị bạn nhìn thấu. Cảm ơn bạn nhiều.',
        'Chính nó rồi. Xem ra ván này bạn đã nhìn trước bài tẩy của tôi.',
        'Hôm qua tôi mới liếc thêm một cái mà bạn đã nhớ? Thật bái phục.',
        'Cảm ơn bạn. Nụ cười lúc này là thật đấy, bạn cứ nhìn kỹ đi.',
        'Tôi định bày kế để kiếm nó, bạn giúp tôi đỡ mất ba bước rồi.',
        'Món này tôi phải đáp lễ tử tế. Đừng lo, là thật lòng đáp lễ.',
        'Tôi đâu bao giờ lộ điều muốn trên mặt. Sao bạn đoán ra được?',
        'Bạn lật lá bài này thì tôi đành chịu thua. Thua rất vui vẻ.',
        'Tôi mong nó lâu lắm rồi. Tối nay chơi bài chắc dễ lơ đãng.',
        'Cảm ơn. Người làm tôi cứng họng không đùa nổi, bạn là đầu tiên.',
      ],
      // 用途：卢西回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn đã sẵn sàng, mời bạn tự tay lật bài tẩy.',
      // 用途：卢西资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà thuộc về bạn rồi. Tôi rất mong biểu cảm của bạn lúc mở ra.',
      // 用途：大地图点击卢西时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đi dạo một vòng, tiện xem hôm nay vị khách nào lại đòi chơi ván cuối.',
        'Hai vị kia đang tranh xem ai đi trước. Lát nữa họ sẽ cùng tới hỏi ý tôi thôi.',
        'Tôi mới trò chuyện ba câu thời tiết với du khách kia, thế là họ ghé quán luôn.',
        'Càng nhiều bãi đỗ xe khách càng đông. Công ai vậy nhỉ? Tôi đang khen bạn đấy.',
        'Đây là lần thứ ba bạn đi lối này tìm tôi rồi. Tôi không đếm, chỉ là nhớ dai.',
        'Nãy có khách khen tôi nhường cờ tự nhiên lắm. Chà, bị họ nhìn ra mất rồi.',
        'Trong túi tôi có một đồng xu. Bạn đoán sấp ngửa, trúng thì tôi mời trà.',
        'Gió hôm nay rất hợp thả diều, cũng rất hợp mời khách vào trong quán.',
        'Có người muốn học cách đọc bài của tôi. Tôi chỉ dạy một nửa, giữ lại một nửa.',
        'Ai trong trang trại cũng có sơ hở nhỏ. Còn sơ hở của bạn, tôi giữ bí mật giúp.',
      ],
      // 用途：大地图点击卢西时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ngày mưa khách chẳng tìm được cớ ra về. Tôi chỉ việc rót thêm trà nóng thôi.',
        'Bạn bị ướt rồi. Lau khô trước đã, lát nữa tôi mới thắng bạn.',
        'Trận mưa này tôi đoán trước rồi. Xem kìa, tôi còn mang sẵn một áo mưa dự phòng.',
        'Tôi cất găng tay vào túi áo trong rồi. Lỡ dính bùn thì ai tin tôi trong sạch?',
        'Tiếng mưa che được tiếng thở dài. Mấy vị khách thua bài đều cảm ơn cơn mưa này.',
        'Đường đọng nước rồi, mời bạn đi bên trái tôi. Phiến đá bên phải hơi lỏng đấy.',
        'Có người cá mưa sắp tạnh, tôi cá còn mưa dài. Xem ra lần này tôi lại thắng.',
        'Ngày mưa tôi nhường cờ rộng tay hơn chút, giữ chân khách ở lại mới là chính.',
        'Áo mưa che mất vạt áo đuôi én, hôm nay trông tôi chắc thật thà hơn hẳn.',
        'Đợi tạnh mưa rồi, khách vẫn sẽ bảo ngồi thêm lát nữa. Bạn có tin không?',
      ],
      // 用途：大地图点按有心愿的卢西时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Thật ngại quá, thứ hôm nay tôi muốn có là {item}.',
        'Nếu bạn mang tới {item}, tôi sẽ bật mí một mẹo thắng bài.',
        'Tôi ít khi nói ra điều ước. Nhưng lần này là {item}.',
        'Ta cá cược đi, tôi cá bạn sẽ tặng tôi {item}.',
        'Bài tẩy hôm nay của tôi là {item}, chỉ lật riêng cho bạn xem.',
      ],
    },
  },
  house: {
    female: {
      // 用途：琪珂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hì hì, quà của bạn bị mình giấu rồi! Qua đây mình chỉ chỗ cho.',
        'Quà đáp lễ ở chỗ mình! Bạn chọn tay trái hay tay phải nào?',
        'Hộp quà khóa rồi, còn chìa khóa... gọi mình một tiếng là đưa!',
        'Mình đâu có mở trộm quà của bạn! Thật mà, chỉ lắc thử thôi.',
        'Bạn không mau qua lấy quà, mình nhét ếch giấy vào hộp bây giờ!',
      ],
      // 用途：琪珂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi! Chùm chìa khóa này có một cái giả, đoán xem nào?',
        'Hì hì, nãy mình nấp ngay sau cửa mà bạn không phát hiện ra!',
        'Xem nhà trước tiên coi ánh sáng, sau coi gió. Câu này miễn phí!',
        'Chìa khóa bạn mất à? Mình đâu lấy. Thử lục túi bên trái xem.',
        'Nhà mình chọn chưa từng sai! Còn trò đùa thì thỉnh thoảng thôi.',
        'Gõ tường xem. Tiếng đục mới chắc chắn, chiêu này không đùa đâu.',
        'Răng khểnh mình xinh chứ? Cười càng ngọt bạn càng coi chừng!',
        'Bạn muốn ở nhà kiểu gì? Cứ nói, mình hứa chỉ phá nhẹ chút xíu.',
        'Tiếng mèo kêu nãy là mình giả đấy! Bạn còn ngồi xổm tìm thật!',
        'Chìa nào mình cũng đặt tên, chiếc này tên là Nhóc Khó Chiều.',
      ],
      // 用途：琪珂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Tặng mình à? Bên trong không giấu búp bê lò xo đấy chứ?',
        'Oa, quà thật kìa! Mình còn chờ bị bạn làm hết hồn cơ.',
        'Cảm ơn bạn! Để đáp lại, hôm nay mình chỉ chọc bạn một lần thôi.',
        'Mình thích lắm! Này, đừng nhìn chằm chằm, mình đâu có đỏ mặt.',
        'Bạn tốt với mình thế này, mình hết nỡ giấu giày của bạn luôn.',
        'Hì hì, mình sẽ khóa nó vào tủ, chìa khóa đeo ngay trên cổ!',
        'Cảm ơn! Mình nợ bạn một lần, cứ sai mình thoải mái... một lát.',
        'Quà bạn tặng, mình chưa từng lấy món nào làm bẫy đồ chơi đâu.',
        'Mình nhận nhé! Nãy nhìn mặt bạn nghiêm túc trông đáng yêu ghê.',
        'Hừ hừ, bạn cũng học trò đánh úp rồi à? Chiêu này mình thích!',
      ],
      // 用途：琪珂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ủa, sao bạn biết hay vậy? Bạn đọc trộm sổ tay của mình chứ gì!',
        'Chính nó! Mình mê lâu lắm rồi, hôm nay miễn chọc phá cho bạn!',
        'Ui cha, lần này tới lượt mình hết hồn. Kiểu hết hồn vui sướng!',
        'Định đùa bạn sao cũng được. Thật ra mình mê nhất món này đó.',
        'Đoán trúng thật à! Nào, cho mượn chìa khóa may mắn một ngày.',
        'Cảm ơn bạn! Mình nói thật lòng đấy, câu này không có bẫy đâu.',
        'Mình sẽ ôm nó đi ngủ! Tối nay ai gõ cửa mình cũng không mở.',
        'Bạn thắng rồi, tiểu ác ma chịu thua hôm nay! Đúng hôm nay thôi.',
        'Giá mà mình có đuôi, lúc này chắc vẫy tít mù lên rồi ấy!',
        'Tuyệt quá! Mình trả hết mấy món giấu của bạn ngay bây giờ đây.',
      ],
      // 用途：琪珂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Mình chuẩn bị quà đáp lễ rồi. Yên tâm, hộp không có bẫy đâu!',
      // 用途：琪珂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà về tay bạn rồi! Cứ từ từ mở, mình đứng xa một chút ngắm.',
      // 用途：大地图点击琪珂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mình đang tìm mảnh đất đẹp tiếp theo. Giẫm thử xem, đất bằng chắc lại đón nắng.',
        'Suỵt, mình giấu viên kẹo sau cây cột kia rồi, xem ai tìm ra trước nhé.',
        'Nhìn ô cửa sổ kia đi, nắng chiều rọi đúng chiếc ghế. Căn đó mình chọn đấy.',
        'Mình vừa gõ cửa nhà người ta rồi bỏ chạy... đùa thôi, chỉ nghĩ trong đầu.',
        'Đứng ngoài cửa một lát là biết ngay. Nhà khiến bạn chẳng muốn đi là nhà tốt.',
        'Bạn bước không tiếng động, định hù mình à? Đó là chiêu tủ của mình mà!',
        'Mình chỉ cần nghe tiếng lách cách là nhận ra từng chìa khóa. Thử đố xem?',
        'Trên đầu bạn có chiếc lá kìa. ...Bạn sờ thật luôn sao? Hì hì.',
        'Mái hiên bên kia vươn ra vừa khéo, trời mưa cũng không tạt ướt hoa trước cửa.',
        'Mình đi theo một chú mèo nửa con phố, chỗ nó chọn ngủ còn kỹ tính hơn ai hết.',
      ],
      // 用途：大地图点击琪珂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa là lúc xem nhà chuẩn nhất! Chỗ nào dột mình liếc cái biết ngay.',
        'Đừng giẫm vào vũng nước kia! ...À mà thật ra nó nông choèn à.',
        'Trong túi áo mưa mình có một chú ếch. Đùa thôi, chìa khóa đấy!',
        'Nghe tiếng tí tách không? Mái hiên thoát nước êm lắm, căn này mình ưng.',
        'Mình vừa vẽ mặt quỷ lên cửa sổ nhà bạn, mưa trôi mất tiêu rồi, tiếc ghê.',
        'Mau vào dưới mái hiên trú đi! Mình hứa không vẩy nước vào người bạn đâu.',
        'Chìa khóa dính mưa sẽ gỉ mất, mình nhét hết vào trong áo rồi nè.',
        'Ngày mưa bật ngọn đèn ánh ấm là phòng dễ chịu hẳn. Về nhà bạn thử xem.',
        'Mình thấy hai dấu chân của bạn bị trượt lệch đấy. Đường trơn, đi chậm thôi.',
        'Đợi tạnh mưa, ta đi xem trước cửa nhà ai soi được cầu vồng nhé!',
      ],
      // 用途：大地图点按有心愿的琪珂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mình muốn {item}! Bạn không cho là mình bám theo bạn cả ngày.',
        'Đoán xem mình thích gì nào? Thôi khỏi, là {item} đấy!',
        'Bạn có {item} không? Mình đổi một bí mật nhỏ lấy nó nhé!',
        'Hôm nay ai tặng mình {item}, mình sẽ tha không chọc người đó!',
        'Lần này không đùa đâu, mình thật sự muốn có {item}.',
      ],
    },
    male: {
      // 用途：诺恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Quà đáp lễ xong rồi. Yên tâm, tôi không để ai gói lung tung.',
        'Quà ở chỗ tôi, khỏi cần ghi sổ ký nhận, bạn cứ qua lấy.',
        'Quà của bạn để hơi lâu rồi đấy. Chưa lấy là đóng bụi mất.',
        'Quà tôi chọn rất bình thường. Ở trang trại này, thế là hiếm.',
        'Rảnh thì ghé lấy quà đáp lễ nhé. Tôi đặt trên bàn, dễ thấy lắm.',
      ],
      // 用途：诺恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bạn tới rồi. Nói trước, đừng hỏi đặt bồn tắm ở phòng khách.',
        'Ai đó kê giường đối cửa chính. Tôi nhìn ba giây rồi uống nước.',
        'Chìa khóa đủ cả, tôi xếp theo số nhà rồi. Ít ra chỗ này ổn.',
        'Một phòng đặt sáu chiếc đèn cây, định trồng rau trong nhà à?',
        'Cà vạt lệch à? Nãy xem bộ nội thất kia làm tôi phải vịn tường.',
        'Bạn muốn xem căn nhà nào, tôi dẫn thẳng tới, không đi vòng.',
        'Có người quay ghế úp tường cho yên tĩnh. Thôi, họ vui là được.',
        'Chuyện nhà cửa cứ hỏi tôi. Chuyện kỳ quặc cũng được, tôi quen.',
        'Tôi đâu mê châm chọc, chỉ hay gặp chuyện buộc phải lên tiếng.',
        'Vừa giao một chìa khóa. Hiếm có khách không hỏi nuôi cừu.',
      ],
      // 用途：诺恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Cho tôi à? Lại chẳng thắt nơ bướm... ý tôi là, cảm ơn nhé.',
        'Cảm ơn bạn. Món này rất thực dụng, không chê đâu được.',
        'Tôi xin nhận. Hôm nay cuối cùng cũng có chuyện hợp tình hợp lý.',
        'Bạn chọn món này kỹ lắm nhỉ, tôi nhận ra ngay. Đa tạ nhé.',
        'Cảm ơn. Tôi sẽ đặt chỗ dễ thấy, lúc bực mình liếc qua cho dịu.',
        'Bạn không cần khách sáo vậy đâu. ...Nhưng tôi thật sự thích.',
        'Tôi nhận rồi. Tôi không khéo nói lời hay, nhưng sẽ dùng kỹ.',
        'Cứ tưởng bạn lại mang bản vẽ nội thất ra thử thách tôi. Cảm ơn.',
        'Cảm ơn. Mắt thẩm mỹ bạn rất ổn định, tôi bớt lo hẳn một phần.',
        'Món quà này tôi ghi nhớ. Sau có việc rắc rối cứ gọi thẳng tôi.',
      ],
      // 用途：诺恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Chính nó. ...Khoan đã, trên mặt tôi có viết chữ gì không?',
        'Bạn nhớ thật à. Công nhận lần này tôi chẳng có gì để chê.',
        'Cảm ơn, tôi tìm nó lâu rồi. Hôm nay tôi ngừng phàn nàn nhé.',
        'Tôi buột miệng nhắc thôi mà bạn để tâm thật? ...Bạn đúng là.',
        'Đúng thứ tôi đang muốn. Suôn sẻ quá làm tôi hơi không quen.',
        'Đa tạ. Hôm nay ai bê bồn tắm ra phòng khách tôi cũng nhịn nổi.',
        'Tôi rất vui. Mặt tôi vốn biểu cảm thế này, bạn cứ tin tôi.',
        'Món này tôi muốn lâu lắm rồi. Cảm ơn bạn, tôi nói thật lòng.',
        'Bạn đáng tin hơn mấy chủ nhà kia nhiều. Quà này tôi thích lắm.',
        'Tôi định tự mua. Bạn giúp tôi đỡ một chuyến, lại vui cả ngày.',
      ],
      // 用途：诺恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Quà đáp lễ của bạn xong rồi. Qua lấy đi, tôi đợi ở đây.',
      // 用途：诺恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Quà giao bạn rồi đấy. Dùng không thuận tay thì cứ quay lại báo.',
      // 用途：大地图点击诺恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tôi đang rà lại biển số nhà. Có hộ treo ngược biển rồi bảo đó là nghệ thuật.',
        'Nhà kia xếp chậu hoa thành một hàng chắn luôn cửa chính. Tôi có nên nhắc không?',
        'Thiếu một chìa khóa là tôi mất ngủ. May quá, hôm nay vẫn đủ cả.',
        'Nhìn căn nhà kia xem, hướng đẹp, lối đi thoáng. Hiếm khi tôi chẳng chê câu nào.',
        'Nãy có du khách hỏi tôi có bán mái nhà không. Tôi mời họ sang xem lều rồi.',
        'Tôi ra ngoài đi dạo. Nhìn thêm giấy dán tường hoa hòe kia chắc tôi đeo kính râm.',
        'Chú mèo kia ngồi bên chân tôi mười phút rồi, yên tĩnh hơn đa số khách nhiều.',
        'Nhà ở thoải mái là đủ, cần gì giống cung điện. Nếu bạn có cung điện thì khác.',
        'Có người hỏi tôi đút tay vào túi cho ngầu à. Không, trong túi ấm thôi.',
        'Bạn định đi xem căn nào? Tiện đường thì để tôi mở cửa giúp cho.',
      ],
      // 用途：大地图点击诺恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Trời mưa rồi. Có người trải thảm ngoài sân, giờ tôi hơi ngại sang nhìn.',
        'Tôi vừa kiểm tra mái hiên xong, thoát nước tốt. Cuối cùng hôm nay có tin vui.',
        'Cửa sổ nhà bạn đóng chưa? Chưa thì tôi cầm chìa đây, chạy qua giúp một chuyến.',
        'Chiếc áo mưa này không phải tôi chọn, xin miễn bình luận kiểu dáng của nó.',
        'Đường trơn, bạn đi cẩn thận. Tôi không muốn ghi vào sổ là bạn bị trượt ngã.',
        'Có nhà nhân trời mưa bê ghế sofa ra sân giặt. Tôi đã khuyên rồi, thật đấy.',
        'Cà vạt dính mưa sẽ nhăn, tôi nhét vào túi rồi. Coi như bạn không thấy nhé.',
        'Trời mưa hợp ở trong nhà. Lạ ở chỗ, cả bạn lẫn tôi đều đang đứng ngoài này.',
        'Ổ khóa nào tôi cũng tra dầu hết rồi, trời mưa không kẹt đâu, bạn yên tâm.',
        'Đợi tạnh mưa, tôi lại sang khuyên gia đình kia cất tấm thảm vào nhà.',
      ],
      // 用途：大地图点按有心愿的诺恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hôm nay tôi muốn có {item}. Điều ước rất bình thường, đúng không?',
        'Nếu bạn còn dư {item}, tôi sẵn lòng nhận lấy.',
        'Nói vào việc chính, hôm nay tôi đang thiếu một phần {item}.',
        'Đừng tặng tôi đồ bày kỳ quặc nhé, cứ {item} là ổn rồi.',
        'Tôi nghĩ tới nghĩ lui một vòng, vẫn là muốn có {item}.',
      ],
    },
  },
};

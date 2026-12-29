// Türkçe yönetici diyalogları (tr-TR, tr).
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Kılavuz hazır. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Görevler hazır. Başlangıç görevlerini sırayla bitir, ödüller otomatik verilir.',
      '「Git · Tarla」 gibi düğmeler ilgili yeri açar. Yardım için 「？」.',
      'İlk komut hazır. İlk görevi tamamla.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Karşılık hazır. Teslim al.', 'Bekleyen karşılık algılandı. Alım komutu etkin.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ekin çevrimiçi. Nöbet devam ediyor.',
        'Görev bilgisi yüklendi. Ekin hazır.',
        'Gece vardiyası etkin. Komut bekleniyor.',
        'Etkileşim kanalı normal. İşlem seç.',
        'Gece hizmeti etkin. İşlem atanabilir.',
        'Görev kaydı alındı. Bir işlem seç.',
        'Görev doğrulandı. Rehber modülü beklemede.',
        'Ekin yanıt veriyor. Yardım konusunu belirt.',
        'Giriş kanalı hazır. Komut ver.',
        'Gece terminali açık. Ekin nöbette.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hediye alındı. Özel kayıt güncellendi. Sağ ol.',
        'Alıcı doğrulandı. Ekin hediyeyi aldı.',
        'Duygu kaydı: sevinç. Hediye için sağ ol.',
        'Eşya alındı. İnceliğin için teşekkürler.',
        'Hediye kaydedildi. Duygu yanıtı olumlu.',
        'Hediye doğrulandı. Teşekkürler.',
        'Hediye alındı. Ekin’in duygu kaydı güncel.',
        'Ekin alımı tamamladı. Hediye için teşekkürler.',
        'Hediye tanımlandı. İnceliğin algılandı.',
        'Alım tamam. Kişisel hediye olarak tanındı.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Dilek eşleşti. İstenen eşya alındı.',
        'Tam beklediğim eşya. Sağ ol.',
        'Hediye bugünkü dilekle eşleşti. Teşekkürler.',
        'Eşleşme doğrulandı. Bir dilek gerçekleşti.',
        'Bugünkü Dilek alındı. Teşekkürler.',
        'Arama tamam. Dilek listesindeki eşya alındı.',
        'Eşleşme başarılı. Duygu modülü sevinç bildiriyor.',
        'Hediye dilekle uyumlu. Sevinç durumu sürüyor.',
        'İstenen eşya alındı. Ekin mutlu.',
        'Dilek eşleşti. Sevinç algılandı. Teşekkürler.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılık hazır. Teslim al.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Teslim alındı. Hediye kaydı güncel.',
      // 用途：穗序在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Günün kişisel dileği özel kayda eklendi: {item}.',
        'Bakım günlüğü güncellendi. Bugün istenen eşya: {item}.',
        'Ekin dilek listesinde bir satır ayırdı: {item}.',
        'Duygu modülü şu eşya için tatlı bir beklenti kaydediyor: {item}.',
        'Kişisel dilek etkin. Beklenen eşya: {item}.',
      ],
      // 用途：合格房屋进入室内时，穗序迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Eve hoş geldin, Sahip.',
        'Ev hazır. Hoş geldin.',
        'İç mekan ideal. Buyur.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Yemek hazır. Afiyet olsun.',
          'Servis hazır. Sıcakken ye.',
          'Yemek pişti, Sahip. Buyur.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Çay ve ikram hazır. Buyur.',
          'İçecek hazır. Dinlen biraz.',
          'Taze çay hazır, Sahip.',
        ],
      },
      // 用途：穗序在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Bu odada lamba algılanmadı. Gündüz ışığı yeterli, akşamdan önce lamba ekle.',
          'Bakım günlüğü: sıfır lamba. Gün ışığı şimdilik yeterli ama geceye hazırlık gerek.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Oda aydınlığı düşük. Düşük ışık modu etkin, lütfen bir lamba yak.',
          'Akşam oldu ve yanan lamba yok. Düşük ışık bakım optiği devrede.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'İç lamba açık. Sıcak ışık doğrulandı; duygu modülü huzur kaydediyor.',
          'Akşam aydınlatması dengeli ve yumuşak. Oda konforu ideal düzeyde.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Cam dışında yağmur algılandı. İç mekan nemi konforlu aralıkta.',
          'İçeriden yağmur sesi dinleniyor. Kuruluk ve yalıtım değerleri normal.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Yağmurluk su geçirmezliği doğrulandı. Yağmurlu avlu devriyesi sürüyor.',
          'Su yalıtımlı koruma sağlam. Ekin yağmur altında bahçeyi kontrol ediyor.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Sabah öz denetimi tamam. Eve yumuşak sabah ışığı doluyor.',
          'Açık sabah doğrulandı. Ekin gündüz ev bakımına hazır.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Açık gökyüzü ve temiz hava akışı algılandı. Bakım için ideal koşullar.',
          'Gün ışığı parlak ve dengeli. Duygu modülü hoş bir gün kaydediyor.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Gün batımı başladı. Akşam devriyesi ve lamba kontrolü hazırlanıyor.',
          'Akşam göğü açık. Ekin yumuşak biçimde akşam bakım moduna geçiyor.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'İçeride sakin gece. Huzurlu dinlenme için sessiz bekleme modu açık.',
          'Ev içi gece nöbeti dengeli. Tüm oda ölçümleri sakin seyrediyor.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Avluda ateş böcekleri algılandı. Ürkütmemek için adım sesi azaltıldı.',
          'Bahçede ateş böceği ışıltısı kaydedildi. Duygu modülü dingin sevinç bildiriyor.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Rutin ev bakımı sürüyor. Toz ve dağınıklık programa göre temizleniyor.',
          'Bakım görevi doğrulandı. Her köşenin temizliği oda konforunu artırıyor.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Sıfır mobilya algılandı. Oda yankılanıyor ama süpürme yolu %100 açık.',
          'Boş zemin tarandı. Yankı dışında temizlik verimi en üst düzeyde.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Ekin uyumaz ama yatak yok. İnsan konukların dinlenecek yeri olmayacak.',
          'Yatak sayısı: sıfır. Bana bekleme modu yeter, yorgun konuklara yatak gerek.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Tuvalet algılanmadı. Ekin’in ihtiyacı yok ama konuklar zor durumda kalır.',
          'Tuvalet eksik. Yaşam günlüğü insanlar için acil bir eksiklik bildiriyor.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Ekin şarjla idare eder ama ocak ve masa olmadan insanlar yemek yiyemez.',
          'Mutfak ve yemek masası: sıfır. Konuklar pil enerjisiyle doyamaz.',
        ],
      },
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Karşılık doğrulandı. Alım bekleniyor.', 'Karşılık hazır. Alımı onayla.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ölçer çevrimiçi. Terminal eşitlendi.',
        'Gece nöbeti sürüyor. Tanı sonucu normal.',
        'Görev doğrulandı. İşlemi belirt.',
        'Görev bilgisi okundu. Terminal beklemede.',
        'İzleme kanalı açık. Komut bekleniyor.',
        'Öz denetim normal. Görev verileri yüklendi.',
        'Gece modu etkin. Ölçer nöbette.',
        'Öz denetim tamam. Etkileşim kanalı açık.',
        'Ziyaret algılandı. İşlem paneli hazır.',
        'Gece terminali çevrimiçi. İşlem talebi bekleniyor.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Eşya alındı. Kişisel hediye doğrulandı. Teşekkürler.',
        'Teslim onaylandı. Tanı sonucu… sevinç.',
        'Hediye alındı. Kişisel yanıt olumlu.',
        'Eşya tanımlandı. Ölçer alımı onayladı. Teşekkürler.',
        'Eşyanın kaynağı doğrulandı. Sağ ol.',
        'Kişisel hediye kaydedildi. İnceliğin için teşekkürler.',
        'Beklenmedik girdi: hediye. Teşekkürler.',
        'Kontrol tamam. Hediye alındı.',
        'Alım tamamlandı. Hediye için teşekkürler.',
        'Alındı. Ölçer’e ayırdığın için sağ ol.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Listeden bir dilek eşleşti. Hediye için teşekkürler.',
        'Dilek doğrulandı. İsabet için teşekkürler.',
        'Tam eşleşme. Tahminim hoş biçimde saptı.',
        'Eşya dilekle uyumlu. Ölçer alımı doğruladı.',
        'İstenen eşya ulaştı. Kontrol tamamlandı.',
        'Dilek listemde var. Doğrulandı. Sağ ol.',
        'Tam eşleşme. Duygu modülü tekrar sağ ol diyor.',
        'Dilek eşleşti. Memnuniyet algılandı.',
        'İstenen eşya alındı. Beklenti karşılandı. Teşekkürler.',
        'Bir dilek gerçekleşti. Ölçer teşekkür ediyor.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılık hazır. Alım arayüzü beklemede.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Teslim onaylandı. Hediye arşive alındı.',
      // 用途：衡尺在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Dilek parametresi kalibre edildi. Bugünkü hedef eşya: {item}.',
        'Bel çantası bölmesi şu eşya için ayrıldı: {item}.',
        'Ölçer’in tanı günlüğünde istenen eşya: {item}.',
        'Günlük dilek kilitlendi. Beklenen eşya: {item}.',
        'Özel arşiv kaydı şu eşyayı bekliyor: {item}.',
      ],
      // 用途：合格房屋进入室内时，衡尺迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Hoş geldin, Sahip.',
        'Denetim normal. Buyur.',
        'Temizlik tamam. Buyur.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Öğün masada. Sofraya gel.',
          'Isı uygun. Yemeğe buyur.',
          'Servis tamam, Sahip.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Çay hazırlandı. Buyur iç.',
          'Isı ideal. Takviye zamanı.',
          'İkram masada, Sahip.',
        ],
      },
      // 用途：衡尺在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Armatür taraması: sıfır lamba. Gündüz lüksü yeterli; gece öncesi ekle.',
          'Lamba bulunmadı. Mevcut gün ışığı kurtarıyor ama gece hazırlığı şart.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Lüks değeri eşiğin altında. Düşük ışık sensörü açık; bir lamba yak.',
          'İçeride karanlık doğrulandı. Tanı paneli aktif aydınlatma öneriyor.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Lamba çıkışı kararlı. Lüks değeri ideal, ışık tonu sıcak ölçülüyor.',
          'Akşam aydınlatması doğrulandı. Tanı çıktısı: hoş bir sapma.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Dış camda yağmur ölçüldü. İç mekan nemi tolerans sınırları içinde.',
          'Dış yağış kaydedildi. Çatı ve cam contalarında titreşim sıfır.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Yağmurluk sızdırmazlığı %100 doğrulandı. Avlu denetimi sürüyor.',
          'Yağmurda dişli titreşimi normal. Ölçer dış devriyeyi tamamlıyor.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Sabah açılış testi geçti. Açık gökyüzü ve artan lüks doğrulandı.',
          'Şafak kalibrasyonu tamam. Tüm ev sistemleri nominal okunuyor.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Gündüz havası açık. Hava akışı ve ışık standart değerlere uygun.',
          'Sıfır bulut algılandı. Öğle ev tanısı için görüş kalitesi kusursuz.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Gün batımı açısına ulaşıldı. Gece devriyesi ve ışık listesi hazır.',
          'Açık akşam kaydedildi. Ölçer gece vardiyası için sensörleri ayarlıyor.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'İçeride gece nöbeti. Sürüş motorları sessiz çalışma moduna alındı.',
          'İçeride sıfır parazit algılandı. Sessiz gece izlemesi kararlı.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Avluda biyolüminesans: ateş böcekleri. Motor sesi önlem olarak düşürüldü.',
          'Dışarıda ateş böceği rotaları ölçüldü. Ürkütmemek için titreşim sönümlendi.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Temizlik rutini etkin. Yüzey toz sayımı sıfıra doğru iniyor.',
          'Bakım taraması doğrulandı. Temizlik toleransları standart içinde.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Mobilya sayısı: sıfır. Güçlü yankı var ama devriye koridoru %100 açık.',
          'Boş iç mekan ölçüldü. Yüksek akustik yankı, süpürmeye sıfır engel.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Sıfır yatak algılandı. Ölçer uyumaz ama insanların yatay dinlenmesi şart.',
          'Uyku modülü eksik. Teknik not: insan konukların dinlenecek alanı yok.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Kayıtta tuvalet yok. Ölçer etkilenmez ama yaşanabilirlik puanı sert düşer.',
          'Sağlık birimi eksik. Konuk konfor endeksi mahcubiyet açığı veriyor.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Ocak ve yemek masası yok. Ölçer prizden beslenir; insanlar yemek ister.',
          'Yemek hazırlama modülü: sıfır. Konuklar akşam yemeğini kabloyla alamaz.',
        ],
      },
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Dur, hediyeni almayı unutma sakın!',
        'Hediyen hazır. Önce onu vereyim mi sana?',
        'Bugün hediye sırası sende! Gel, benimkini al.',
        'İşin bitince hediyeni almaya uğra, olur mu?',
        'Hediyen çoktan hazır, bir sen eksiksin!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! İşler biriktiyse sıraya koyalım mı?',
        'Yavaş, daha kapıdayken anlatacak üç işin var sanki!',
        'Acele etme canım, bir su iç de en acilini söyle.',
        'İki iş çakışırsa önce hangisi bekleyebilir diye sorarım.',
        'Sen de bazen en sondaki işi önce yapmak ister misin?',
        'Aman, o desteyi dağıtma! Dizmesi epey sürer.',
        'Bir ara iki kâğıt uçtu da peşlerinden avluyu turladım!',
        'Plan mı değişti? Anlat, birlikte düzene koyalım.',
        'Şu yazıma bak ya, aceleden ben bile okuyamıyorum!',
        'Hâlâ işin mi var? Yine de otur, biraz soluklan.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bu bana mı? Ben de yeni bir görev sandım!',
        'Şu kalemi bırakayım… Hah, hediyeni aldım!',
        'Bu kadar işin arasında bana hediye getirmişsin, sağ ol!',
        'Aldım bile! Bugün deftere güzel bir anı daha eklendi.',
        'Sağ ol! Bu güzel haberi listenin başına yazayım.',
        'Ne diyecektim ben… Dur, önce bir teşekkür edeyim!',
        'Hep iş geliyor, bu kez sürpriz geldi!',
        'Kendin mi seçtin? Çok teşekkür ederim!',
        'Benden önce davrandın! Ben de sana ne alsam diyordum.',
        'Seve seve aldım! Hadi ayakta kalma, otur biraz.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, tam da istediğim şey! Gerçekten bulmuşsun!',
        'Dur, bir şey deme de hediyene doya doya bakayım!',
        'Dileğimi en sona yazdım, vaktim olunca alırım diye.',
        'Öyle bir sürpriz yaptın ki bugünkü planımı unuttum!',
        'Ufacık dileğimi bile unutmamışsın, teşekkürler!',
        'Ay, sevinçten teşekkür etmeyi unuttum. Sağ ol!',
        'Sevinçten elim titriyor… Öyle bakma ama!',
        'Ben ne zaman ararım diye düşünürken sen bulmuşsun!',
        'Bunu yazayım da yaşlanınca okuyup yine güleyim!',
        'Dileğim oldu! İlk işim bu iyiliğine karşılık vermek.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, işin bitince gel al.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyeni de verdim! Bunu listeden çizebilirim.',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bir hava almaya çıktım. Listelere bakmaktan gözüm yoruldu.',
        'Kuzular da sıraya girse saymak ne kolay olurdu!',
        'Gelip geçeni izlerim, kimin ne zaman işi çok hemen anlarım.',
        'Yol kenarına bir bank koysak da iş çıkışı herkes dinlense.',
        'Sence herkesin gününü planlayan biri de geç kalır mı?',
        'Yürürken gözün hep listede olmasın. Ben ağaca çarptım da!',
        'Aramızda kalsın, cebimde hâlâ iki görev kâğıdı var.',
        'Yürüyünce kafam açılıyor, işleri daha rahat sıralıyorum.',
        'Bil bakalım en başa hangi işi yazdım? Hihi, söylemem ki!',
        'Avluyu bir turladım mı kim boşta, kim koşturuyor hemen anlıyorum.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Cebimdeki notlar ıslanmasın diye üç kat yağlı kâğıda sardım!',
        'Yağmurda avlu sessizleşince listemi rahatça düzenliyorum.',
        'Su birikintilerini dolanmak da vakit alır. Biraz pay bırakalım.',
        'Yağmurda yoldakilere vakit tanıyalım, acele edip düşmesinler.',
        'Şu yağmurun sesine bak! Sanki biri benden listeyi istiyor!',
        'Yağmurluğun yoksa bir yere sığın, acele etme olur mu?',
        'Yağmur dinmiyor. Ben de yarın ilk hangi işi yazsam diyorum.',
        'Şapkamdan su damlıyor. Not alırken başımı yana eğiyorum.',
        'Bu yağmura yakalanan kuryeler için kuru havlu ayırayım.',
        'Yağmur dinsin de öyle çık. Islanan kâğıt zor okunur.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ne kadar işim olsa da dileğimi unutmam. Bugün {item}!',
        'Bil bakalım en alta gizlice ne yazdım? {item}!',
        'Belki {item} gelir diye listeleri hevesle düzenliyorum!',
        'Gönlümden {item} geçiyor. Sakın görev sanma!',
        'Bu kez dilek sırası bende. Hımm… {item}!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni hazırladım, vaktin olunca uğra lütfen.',
        'Aslında özel bir konu var da… Hediyeni bugün alabilirsin.',
        'Hediyen bende. Bugün ne zaman istersen gelip al.',
        'Planıma bugün sana hediyeni vermeyi yazdım. Vaktin var mı?',
        'Hediyen için teşekkür ederim. Bunu da sen al lütfen.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Merhaba! Görev için mi uğradın, yoksa yolun mu düştü?',
        'Bir saniye, şu satırı bitireyim… Evet, seni dinliyorum.',
        'Yarın buluşalım derken saati de sormadan edemem.',
        'Eyvah, mürekkep hafif dağılmış. En iyisi baştan yazayım.',
        'Dünkü kaydı üç kez okudum. Meğer yanlış yazmışım.',
        'Şey, “şu” dediğinde hangisi olduğunu gösterebilir misin?',
        'Otur lütfen. Hesap tutmazken o kadar ciddi değilim.',
        'Mürekkebim bitmek üzere. Yanında yedek kalem var mı?',
        'Listeyi kontrol ederken sonlara doğru daha da titizlenirim.',
        'Değişen satırları tutarsızlık olmasın diye tekrar okurum.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bu bana mı? Bir saniye, önce defteri kapatayım.',
        'Sağ ol! Hediye için tarih gerekmez. Yine kaleme uzandım!',
        'Hediyeni aldım… Asıl diyeceğim, çok teşekkür ederim.',
        'Teşekkür ederim. Bu inceliğini tarihiyle not düşeyim.',
        'Bunu iş defterine değil, kendi defterime yazacağım.',
        'Hediye alırken çok mu resmî duruyorum? Çok sevindim oysa.',
        'Çok sağ ol, deftere yazmasam da bugünü hiç unutmam.',
        'Görevi değiştireceksin sandım. Ne güzel sürpriz!',
        'Hediyeni aldım. Özenle seçtiğin için teşekkür ederim.',
        'Onca yolu geldin, teşekkür ederim. Bu iyiliğini unutmam.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aklımdan bir daha geçirdim. Evet, tam istediğim bu!',
        'Sen… dileğimi bile bu kadar iyi hatırlıyor musun?',
        'Dur, derin bir nefes alıp bir daha bakayım… Ta kendisi!',
        'Dileğimi defterin arkasına yazıp utancımdan çizmiştim.',
        'Normalde dilim tutulmaz da… Gerçekten çok teşekkürler!',
        'Dileğimi harfi harfine hatırlamana biraz mahcup oldum.',
        'Alışveriş listeme yazmıştım. Artık üstünü çizebilirim.',
        'Sevinçten kalemi nereye koyduğumu bile unuttum!',
        'Dilim tutuldu. İçimden sana kaç kez teşekkür ettim!',
        'Bugünün sayfasını hatıra diye köşesinden katlayacağım.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni özenle hazırladım, müsait olunca gel al lütfen.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyen eline geçti, şimdi içim rahat.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hava durumunu not ederim. Gün içinde kaç kez değiştiğini bile.',
        'Defteri kapatıp çıktım. Yürürken iş düşünmeyeyim biraz.',
        'Çiftliği turlamak ne kadar sürer? Bir gün süre tutayım.',
        'Tarla sıraları ne kadar düzgünse bakınca o kadar rahatlıyorum.',
        'Gezerken adımlarımı da mı sayayım? Hım… O da eksik kalsın.',
        'Yürürken bugünkü planı zihnimde toparlamak iyi geliyor.',
        'Sen de mi hava almaya çıktın? Biraz birlikte yürüyelim mi?',
        'Düzgün dizilmiş sandıkları görünce saymadan edemiyorum.',
        'Oturacak düz bir taş arıyorum. Üstünde yazı da yazabilsem…',
        'Bir görevi atladım sandım ama meğer çoktan yazmışım.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur girmesin diye yağmurluğu en üst düğmesine kadar ilikledim.',
        'Defter yağmurluğumun altında, göğsüme dayalı. Islanmaz.',
        'Nemden mürekkep dağılıyor. Bugün kurşun kalem kullanıyorum.',
        'Yol kaygan. Su birikintilerinin çevresinden geçmek daha güvenli.',
        'Yağmur saat kaçta başladı acaba? Saati de not etmek istiyorum.',
        'Mürekkep yağmurda dağılırsa yazıyı temize çekmek bile zor.',
        'Yağmurda sesler karışıyor, buluşma saatini iki kez soruyorum.',
        'Şemsiye zarif ama yağmurlukla iki elim de boş kalıyor.',
        'Sudaki yansımam öyle dalgalanıyor ki bakmadan edemiyorum.',
        'Yağmur da yağsa avluda her zamanki turumu tamamlayayım.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Özel bir ricam olacak… Bugün aklımda {item} var.',
        'Defterin arkasındaki ince yazı okunuyor mu? {item} yazdım.',
        'İşi bir yana bırakalım. Bugün gönlümden {item} geçiyor.',
        'Zahmet olmazsa {item} için etrafa göz atar mısın?',
        'Açık yazmışım, değil mi? Dileğim {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Bir dakika lütfen. Hediyeni sana kendim vermek isterim.',
        'Hediyen hazır. Lütfen bu armağanımı kabul et.',
        'Bugün sıra bende. Vaktin olunca hediyen için uğra.',
        'İnceliğini unutmadım. Bu kez sana hediye verme sırası bende.',
        'İşin bitince bir çayımı iç, hediyeni de götürürsün.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Buyur, yorulduysan otur da biraz dinlen.',
        'Ay, anahtarlar yine dolaşmış… Bir saniye çözeyim.',
        'Yeni çalışan çok hamarat ama utangaç, pek konuşmuyor.',
        'Albüme bir kurdele koyunca sayfayı kolayca buluyorum.',
        'Yemek yedin mi? Aç gezme sakın, mutfakta sıcak çorba var.',
        'Rahatsızlanan olursa dinlenmesini isterim. Önce sağlık.',
        'Buyur otur, hiç çekinme. Bir çay iç, yeni demledim.',
        'Doğu kapısı epey sıkışıyor, birini çağırıp baktırayım.',
        'Bugün yüzün ışıl ışıl, güzel bir haber mi aldın?',
        'Sen güneşi mi seversin, yağmuru mu? Ben yağmura bayılırım.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bana mı? Teşekkür ederim. İki elimle alayım.',
        'Çok naziksin. İnan, içim içime sığmıyor!',
        'Hep ben hediye hazırlarım. Şimdi ne yapacağımı şaşırdım.',
        'Benim için özenle seçmen bile beni mutlu etti.',
        'Çok teşekkür ederim, bu inceliğini hiç unutmayacağım.',
        'Ay halime bak, sevinçten anahtarları düşürüyordum!',
        'Ne ince düşünmüşsün! Bizimkilere seni öve öve anlatırım.',
        'Hediyeni çok beğendim. Ne güzel zevkin var!',
        'Beni düşündüğün için sağ ol. Gitmeden bir çay iç.',
        'Gönül rahatlığıyla aldım. Bir daha zahmet etme, gel yeter.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… Tam gönlümden geçen bu. Ne zahmet ettin!',
        'Bağışla, sevinçten teşekkür etmeyi unuttum!',
        'Küçük dileğim için zahmet etmene öyle sevindim ki.',
        'Bir saniye lütfen, oturup sakin sakin doya doya bakayım.',
        'Nasıl teşekkür etsem… Ah, yüzüm kızardı, gördün mü?',
        'Tam hayalimdeki gibi… Hatta daha bile güzel!',
        'Aslında işler bitince kendim seçerim diyordum…',
        'Bu sevinci günlüğüme yazayım da okudukça mutlu olayım.',
        'Ufacık dileğimi bile aklında tutmuşsun, mahcup oldum.',
        'Ne güzel bir gün! Sana yürekten teşekkür ederim.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni çoktan hazırladım canım, vaktin olunca gel al.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyemi kabul ettin. Yolda sıkı tut, olur mu?',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bir dolaşayım dedim. İşler nasıl, yardıma ihtiyacı olan var mı?',
        'Masama iki çiçek koysam albümü açınca mis gibi kokar.',
        'Belimdeki anahtarlar şıngırdayınca beni uzaktan tanırlar.',
        'Bizimkiler işe dalınca su içmeyi unutuyor. Hatırlatayım.',
        'Yorulduysan dinlen. Başkalarına baktığın gibi kendine de bak.',
        'Albüme baktım da resimdeki avlu hâlâ ilk geldiğin günkü gibi.',
        'En sevdiğim ses herkesin gülüşü. Duyunca içim rahat eder.',
        'Yavaş yürüyelim mi? Çiftliğin her köşesi görülmeye değer.',
        'Depo kapısı biraz sıkışıyor. Menteşeleri yağlamayı unutmayayım.',
        'Güzel bir gün sofrayı avluya kursak da hep birlikte yesek mi?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Çocukluğumdan beri yağmuru severim. Sesi bile huzur verir.',
        'Yıllardır bu yağmurluğu giyerim. Manşeti su alıyor ama olsun.',
        'Islananlar olursa önce kuru giysiler verelim, olur mu?',
        'Dinle bak, depo çatısına vuran yağmur her ezgiden güzel geliyor.',
        'Taşlar kaygan, bana tutun… Ah, asıl ben sana destek olayım!',
        'Yağmurda dışarıda çalışanlar adımlarına dikkat etmeli.',
        'Yağmurda bir tencere zencefil çorbası yaparım, ıslananlar içsin.',
        'Yağmurda çiftliğin renkleri koyulaşıyor, albümdeki resimler gibi.',
        'Saçaktan akan suyu kovaya toplasak çiçeklere ne iyi gelir.',
        'Çok ıslanma, geniş bir saçağın altına sığın istersen.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Yaprakları süpürüp tarlada gübre yapacağım. Ziyan olmasın.',
          'Avlu tertemiz olunca giren çıkan herkesin içi açılıyor.',
          'Yoldan geçenlere yer kalsın diye kenardan içe süpürürüm.',
          'Yeni süpürgem elime pek güzel oturuyor. Hışırtısını duyuyor musun?',
          'Azıcık yana çekil lütfen, toz kalkıp da ayakkabıların kirlenmesin.',
          'Her gün süpürürüm. Gelenler avluya özen gösterdiğimizi anlar.',
          'Süpürgeyi her elime aldığımda çiftliğe ilk gelişimi hatırlarım.',
          'Bizimkiler yardıma koşar ama ben kendim süpürmeyi severim.',
          'Yolu güzelce süpüreyim de konuklarımız rahatça yürüsün.',
          'Şu yolu bitirince içeri geçip birer sıcak çay içelim mi?',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Söylemeye çekiniyorum ama… Bugün gönlümden {item} geçiyor.',
        'Vaktin olursa {item} için etrafa göz atar mısın?',
        'Albümü açınca dileğimi görebilirsin. İşte, {item}.',
        'Hep başkalarını düşünürüm, bugün kendim için {item} istedim.',
        'Bana {item} gelse ne kadar mutlu olurdum.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hediyeni hazırladım. Bugün almayı unutma!',
        'Dur hele, sana özel bir hediye hazırladım, baksana!',
        'Gel bak, hediyen burada! Bil bakalım ne seçtim?',
        'Hep ben mi alacağım? Bu kez de sen al hediyeni!',
        'Hediyen hazır, gel bak! Beğenecek misin meraktayım!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! Yeni yol açsak sence nereye çıksın?',
        'Adımla yer ölçsem yüz adımda ne kadar şaşarım sence?',
        'Boş yerin olsa ne yapardın? Anlat da fikrimi söyleyeyim!',
        'Dün komşu çiftliktekilerle lafladım. Güzel haberler var!',
        'Ah, plan kıvrılıyor. Şu köşeyi tutsana!',
        'Ne büyük işler peşindesin? Bir ara bana da anlat!',
        'Gel gel, müthiş bir fikrim var! Dinlemeden olmaz deme ha!',
        'Planda bir çizgi, ama gel de ölç! Bacak kalmıyor insanda.',
        'Tam zamanında geldin! Yeni bir kıyafetle daha mı şık olurum?',
        'Yolu az kıvırsak da manzaraya doysak, ne dersin?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ooo, bana mı? Nazlanmadan alırım o zaman!',
        'Hem beni düşünmüşsün hem de sürpriz yapmışsın, ha!',
        'Sağ ol! Bugün kiminle konuşsam bu inceliğini anlatacağım!',
        'Ne güzel seçmişsin! Zevkini övmeden geçemem!',
        'Tam sana haritayı gösterecektim, sen hediyeyle geldin!',
        'İşte zevk buna denir! Biz iyi anlaşıyoruz demiştim ya!',
        'Ta benim için mi getirdin? Seve seve alırım!',
        'İşte hediye dediğin! Sen bu işi biliyorsun!',
        'Çok sağ ol dostum! Bir dahakine içecekler benden!',
        'Hah, hediyeni görünce planı unuttum! Sağ ol.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay be! Dileğimi de unutmamışsın. Dost dediğin böyle olur!',
        'Ne zamandır istiyordum! Sen ne çabuk buldun böyle!',
        'Dur dur, yakından bakayım… Tabii ya, ta kendisi bu!',
        'Vay canına, hazırladığım bütün havalı laflar aklımdan uçtu!',
        'Sana büyük bir iyilik borçluyum, hesabıma yaz!',
        'Boş bir vaktimde seçerim diyordum, sen benden hızlı çıktın!',
        'Gerçekten bulmuşsun! Artık herkese hava atarım!',
        'Dur kıpırdama, bu anı aklıma kazıyayım… Tamam, çok sağ ol!',
        'Beni ne iyi tanıdığını herkese anlatırım, tutma beni!',
        'Hediye seçiminde sen kazandın! Ama ölçü işini bana bırak!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni çoktan seçtim, gel de zevkimi bir gör bakalım!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Eee, benden gelen hediyeyi nasıl buldun? İyi seçmişim!',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oo, sen de mi geziniyorsun? İyi denk geldi, harika bir fikrim var!',
        'Tarlalar sıra sıra mı olsun, çember mi? Ben sıraya oy veririm!',
        'Maden girişine bir gölgelik yapsak sence nasıl olur?',
        'Planı kuzuya sorsam kesin daha çok çayır ister!',
        'Avluyu yine adımladım. Bu sefer niye üç adım fark çıktı?',
        'Haritaya benzeyen bulut gördün mü? Az kalsın birini çiziyordum!',
        'Gel, iki laf edelim! En iyi fikirler yürürken çıkıyor.',
        'Depo yolu geniş olsun ki iki araba karşılaşınca rahat geçsin!',
        'Yol boyu banklar olsa herkes daha sık yürüyüşe çıkar mı dersin?',
        'Bir akıl ver, bütün çiftliği çizmek için nerede durayım?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Sağanak da olsa çıkıp su kanalı açık mı diye bakmam lazım!',
        'Yağmurluğu bir beden büyük almışım, yürürken yelken gibi şişiyor!',
        'Az kalsın suya basıyordum! Neyse ki planı iyi korudum!',
        'Yağmurda ölçü alamıyorum, plan ıslanıyor. Patladım sıkıntıdan!',
        'Su nerede birikiyor, şimdi görürüm! Sonra çakılla doldururum.',
        'Yağmur mu daha gür, benim sesim mi? Doğru söyle ha!',
        'Tam çay demleyip çiftliğin planını konuşacak hava, ne dersin?',
        'Ayakkabıyı ıslatmayan bir yol haritası çizsem işe yarar mı?',
        'Şu kapüşon hep gözüme düşüyor, bir el atıp tutar mısın?',
        'Yağmur avluyu yıkasın da bak, yeni çizilmiş bir plan gibi olacak!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Süpürmenin de püf noktası var! Rüzgârı arkama alıp az yorulurum.',
          'Süpürürken yola bakıyorum, kalkmış taş varsa gözümden kaçmaz!',
          'Süpürürken aklıma müthiş bir fikir geldi! Anlatayım mı?',
          'Yeni süpürdüm, basmaya kıyamıyorum! Ha, yol da yürümek için ya!',
          'Yaprak süpürürken rüzgârın yönü belli oluyor. Çizerken işime yarar!',
          'Yeri süpüreyim de ölçü alırken çizgilerim net görünsün!',
          'Yardıma mı geldin? Kim daha hızlı ve temiz süpürecek, var mısın?',
          'Koca avluyu süpürmek, planını çizmekten bile yorucuymuş!',
          'Yapraklar hep aynı köşede birikirse orası rüzgâr almıyor demektir!',
          'Şurayı süpüreyim de dün gece çizdiğim büyük planı göstereyim!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Valla bugün aklım fikrim {item}!',
        'Bil bakalım bugün ne istiyorum? İşte cevabı, {item}!',
        'Bu kez sen fikir ver! Dileğime {item} yazsam nasıl olur?',
        'Ölçerken aklıma {item} düştü, az kalsın adımlarımı şaşırıyordum!',
        'Gel, bugünkü dileğimi dinle! {item} istiyorum!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Dur dur ya! Hediyeni daha vermedim ki, gitme hemen!',
        'Koş koş! Hediyen hazır, vermek için sabırsızlanıyorum!',
        'Kuzumla seni bekliyoruz, hadi hediyeni almaya gel!',
        'Şimdi sana hediye verme sırası bende! İtiraz yok!',
        'Hediyen hazır! Kuzu benim kucağıma, hediye sana, hihi!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin! Bak bak, kuzum kucağımda ne uslu duruyor!',
        'Kuzuma seslensene! Yavaşça ama, ürkmesin.',
        'Kuzum acıkınca meliyor. Yemi hemen istiyor, biliyorum!',
        'Bil bakalım en çok nereme ot yapışıyor? Saçlarıma!',
        'Kuzumu sevsene! Sırtını usulca yukarıdan aşağı okşa.',
        'İkiz gibi iki kuzun olsa adlarını ne koyardın?',
        'Ay, önlüğü kollamalıyım! Kuzum ucunu kemirmeye bayılır!',
        'Kuzu mu, buzağı mı? İkisini de severim demek yok!',
        'Kuzu sana meliyorsa selam veriyor demektir!',
        'Kaçan bir civcivin peşinde kaç tur attım, yetişemedim!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vay, gerçekten bana mı? Kuzuma hava atacağım şimdi!',
        'Sağ ol! Bak kuzum, bana özel bir hediye getirmiş!',
        'Hediyene öyle sevindim ki gülüşümü saklayamıyorum!',
        'Ay, kucağımda kuzu, bir de hediye! İki elim daha olsa!',
        'Ne güzel sürpriz! Bunu bana vermek nereden aklına geldi?',
        'Bugün biraz halsizdim ya, bunu görünce resmen canlandım!',
        'Sağ ol! Kuzum biraz tombullaşınca ilk sana göstereceğim!',
        'Ay, sevinçten teşekkür etmeyi unutuyordum!',
        'Kuzuma ne kadar sevindiğimi anlatacağım! Bir kez yetmez!',
        'Hediyeni seve seve aldım! Ne harika bir gün!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Gözlerime inanamıyorum! Hep istediğim şey bu!',
        'Vay, nasıl seçtin? Söylesene, ben de öğrenmek istiyorum!',
        'Duygulandım, ağlayacağım ya… Olmaz, kuzu bakıyor!',
        'Ufacık dileğimi bile hatırladın mı? Çok tatlısın!',
        'Dur bir iki zıplayayım… Hah tamam, gerçekten çok sağ ol!',
        'Bak kuzum, bak! Dileğim gerçekleşti!',
        'Sana sarılabilir miyim? Utandıysan ben de kuzuya sarılırım!',
        'Ay, artık rüyamda bile kahkaha atarım!',
        'Daha çok beklerim sanıyordum. Ay, çok sağ ol!',
        'Bu yıl en çok sevdiğim hediye bu!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sana bir hediyem var, gelip almanı bekliyorum!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İşte, hediyem artık sende! Hadi söyle, beğendin mi?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'İki adımda yorulan ne çok kuzu taşıdım ben, hihi!',
        'Tombul bir beyaz bulut görünce iki kuzu boynuzu çizesim geliyor!',
        'Her kuzuya bir ad verdim! Sayayım mı? Biraz uzun sürer!',
        'Acıkan balıklar yemi nasıl ister acaba? Meleyecek değiller ya!',
        'Yolu kuzum seçse en taze otlar neredeyse oradan gider!',
        'Kuzum avucumu yalayınca öyle gıdıklanıyorum ki! Hahaha!',
        'Taze ot kokusuna bayılırım, çimenlerde yuvarlanasım geliyor!',
        'Dört yapraklı yonca bulsam kuzumun kulağına takarım. Çok tatlı!',
        'Maden vagonunun takırtısı kuzumu ürkütür mü dersin?',
        'Birlikte kuzulara bakalım mı? Tüylerini okşamayı gösteririm!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor! Keşke yumuşacık kuzuma sarılıp dinlesem!',
        'Yağmurluk giyince kuzum beni tanır mı acaba?',
        'Ay, suya bastım! Ne yükseğe sıçradı! Bir daha basacağım!',
        'Gök gürlerse kuzumu kucaklarım, birlikte dinleriz! Korkmasın.',
        'Dinle bak, yağmur kapüşonuma pıtır pıtır vuruyor. Ne tatlı bir ses!',
        'Yağmurluğun yoksa hemen bir yere sığın, sırılsıklam olma!',
        'Islak yün çok ağır! Kuzuma kuru bir yer bulmalıyım.',
        'Yağmurda otlar başka türlü kokuyor, fark ettin mi?',
        'Sence kuzular ağılda dururken çıkıp şu sulara basmak istiyor mudur?',
        'Yağmurdan sonra gökkuşağı çıkarsa kuzumu da götürüp göstereyim!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Minikler, yemek vakti! Sırayla gelin, itişmek yok!',
          'Yavaş yiyin minikler, daha yem serpeceğim!',
          'Seni obur! Yemekten sonra yüzüne bakayım, yine ot dolmasın!',
          'Ufaklık araya giremiyor, kenara da bir avuç serpeyim!',
          'Yemi eşit serpeyim de tombullar hepsini yiyip bitirmesin!',
          'Bir avuç da sen atar mısın? Bak, avucunu açıp hafifçe savur!',
          'Hışır hışır yemelerini dinlemek öyle huzurlu ki bütün gün sıkılmam!',
          'Doyunca meliyorsa teşekkür ediyor! Kuzu dilini bilirim ben!',
          'Bol bol yiyin minikler! İyice doyun ki güçlenin!',
          'Avucumda yem kalınca minikler gelip yalıyor. Ay, gıdıklandım!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bugün öyle çok, öyle çok {item} istiyorum ki!',
        'Kuzum dileğimi biliyor! Hihi, sana da söyleyeyim, {item}!',
        'Bana {item} gelse sevinçten tam üç tur dönerim!',
        'Dinle dinle, dilek tutuyorum! {item} istiyorum!',
        'Hihi, sana gizli bir şey söyleyeyim mi? Bugün {item} bekliyorum!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sana bir hediye ayırdım, bugün yolun düşerse alıver.',
        'Hediyeni hazırladım, bugün boş vaktinde uğramayı unutma.',
        'Hey, hediyeni almadın değil mi? Bende sapasağlam duruyor.',
        'İnceliğin için sağ ol. Şimdi sıra bende, gel hediyeni al.',
        'Hediyen çoktan hazır, bana seslenmen yeter.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin mi? Çekinme otur, şu saman pek yumuşaktır.',
        'Hayvanlar yemi bir çırpıda bitirince benim de iştahım açılır.',
        'Şu kapıyı bir tutuverir misin ya? Menteşe yine gevşemiş.',
        'Sıcakta hayvanlar gölgede dinlenir, ben de öyle, haha!',
        'Yemek yedin mi? Patates közledim, birini sana vereyim.',
        'Bu yuları kendim ördüm, yumuşacık oldu. Bir dokun bak.',
        'Hayvanların sırtını fırçalarım. Keyiften homurdanırlar.',
        'Acele yok, ağır ağır anlat. Vaktim bol, dinliyorum.',
        'Gece yağmur yağsa kalkıp dam akıyor mu diye bakmadan edemem.',
        'Kimi koyun köşede tek başına durmayı sever, inatçıdır biraz.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Haha, bana da mı getirdin? Aramızda lafı mı olur!',
        'Sağ ol! Ellerim yem vermeye alışık, hediye almaya pek değil.',
        'Vay be, ne güzel şey bu! Sağ ol, ne ince düşünmüşsün.',
        'Hediye alınca süslü laf edemem ama içim açıldı valla!',
        'Keyiften türkü söylesem inek bile neye sevindim diye bakar!',
        'Hatırlanmak ne güzel şey be! Sağ ol, içim ısındı.',
        'Yahu ben altı üstü hayvan bakarım, ne masraf ettin böyle.',
        'Aldım gitti! Bir dahaki gelişinde köz patatesler benden!',
        'Ne güzel hediye bu, tam gönlüme göre!',
        'Sağ olasın ya! Ayakta dikilme de bir tabure çek otur.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Harika bir şey bu be, tam gönlüme göre!',
        'Vay be, aklımdan geçeni bulmuşsun gerçekten!',
        'Ufacık dileğimi de ciddiye almışsın demek!',
        'Şu hâlime bak, ağzım kulaklarıma vardı! Ne şanslıyım!',
        'Ne zaman pazara gitsem diyordum. İşim kolaylaştı be!',
        'Haha, bir daha yem vermeye giderken türkü söylerim!',
        'Senin gibi dost zor bulunur valla, helal olsun sana!',
        'Taze ot gören inekten bile mutluyum be!',
        'Lafı pek beceremem ama içim içime sığmıyor!',
        'Ne zamandır dilediğim şeyi bir çırpıda buldun. Sağ ol!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, bugün vaktin olursa uğra da al.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyeni sıkı tuttun mu? Ağır ağır git, önüne dikkat et.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Güneşte ağır ağır gezmeyi severim, sen de sever misin?',
        'Avluyu sanki hayvan gezdirir gibi ağır ağır turlarım.',
        'Koyun doyar, çimene uzanır. Keyfini benden iyi bilir valla.',
        'Gölgede ağır ağır bir yular örersin, bakmışsın yarım gün geçmiş.',
        'Acelemiz yok ya, ağır ağır yürüyüp laflayalım.',
        'Yolda düz çakıl toplarım. İpin ucuna koyunca örerken kaymaz.',
        'Hayvanlar da seçer. Taze ot biçerim, kart sapı çiğnemek zor.',
        'Kuru ot kokusunu duydum mu yığına yaslanıp kestiresim gelir.',
        'Minikler vagonu ilk duyunca kulak diker, sonra alışırlar.',
        'Yoruldun mu? Bir yere yaslanıp soluklanalım.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı. Hayvanlara kuru bir yer ayırayım.',
        'Yağmurluğumun omuzları dar ama geçen yıl da idare ettim.',
        'Yağmurun da hayrı var, toprak suya doyar ki otlar boy atsın.',
        'Geçen gün ağılın çatısını onardım. Artık yağmur işlemez.',
        'Oo, sen de mi yağmurda gezmeye çıktın? Haha, kafalarımız aynı demek!',
        'Çamurda ağır ağır yürü. Kayıp düşersen canın fena yanar.',
        'Yağmur uykumu getirdi. Ağılda otlara yaslanıp kestireyim.',
        'Yağmurda aklım hep altlıkta. Kuru olsun da rahat yatsınlar.',
        'Ağıla sığınalım da sana patates közleyeyim, elin ısınsın.',
        'Su birikintisinde yağmurun çizdiği halkaları izlemek huzur verir.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Gelin bakalım, yemek vakti! Ağır ağır yiyin, bugün yem bol!',
          'Şunu uzağa serpeyim de kenarda yemeyi sevenler de nasiplensin.',
          'Ot çiğnerken çıkan kıtır kıtır sesi severim, içim rahat eder.',
          'Yem verirken iştahları belli olur, az yiyeni gözlerim.',
          'Bazı oburlar karınları şişse bile bir lokma daha ister.',
          'Bir avuç da sen serper misin? Bileğini gevşetip hafifçe savur.',
          'Yem verirken önce ben acıkacağım diye korkarım! Ne iştah ama!',
          'İtişmeden sırayla gelin. Bugün yem bol, hepinize yeter.',
          'Yemekten sonra rahat rahat dinlensinler biraz.',
          'Yemi serperken rüzgârı arkama alırım ki gözüme ot kaçmasın.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Düşünüyordum da bugün {item} olsa ne güzel olurdu be!',
        'Bugün yolun düşerse {item} için bir bakınıver.',
        '{item} dedin mi… Eh, aklıma gelince bile yüzüm gülüyor valla.',
        'Yular örerken daldım gittim, aklımda hep {item} vardı, haha!',
        'Dileğimi söyleyeyim mi? Gönlümden {item} geçiyor.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sana bir hediye hazırladım, bugün almayı unutma olur mu?',
        'Hediyen hazır! Almaya gelince çiçeklerden konuşalım mı?',
        'Şimdi sana hediye verme sırası bende. Gel bak, beğendin mi?',
        'Hediyen bende güvende, bugün boş vaktinde uğra olur mu?',
        'Hediyeni seçmem epey sürdü. Gelip bakar mısın?',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin. Tarla yolunda dikkat et, filizler ezilmesin.',
        'Yaprağın açılışını izlemek ne güzel. Dün kıvrıktı!',
        'Sabah çiy kurumadan tarlaya girersen ayakkabın ıslanabilir.',
        'Bir sıra yavaş büyürse toprağa dokunurum. Kuru mu acaba?',
        'Yaprak ucu sararırsa nedenini anlamak için sık sık bakarım.',
        'Güneşe uzanan fidelerin canlılığına bayılırım.',
        'Çimlenen tohumu gördün mü? Önce minicik beyaz bir kök çıkar.',
        'Yaprağın kenarı delikse minik böcekleri arama vakti gelmiş.',
        'Yeni filizleri iki kez sayarım, minikleri atlamayayım diye.',
        'Rüzgârda buğday dalga dalga hışırdar. O sesi sever misin?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bana mı bu? Bir saniye, ellerim hâlâ topraklı.',
        'Sağ ol… Böyle umulmadık sürprizleri çok severim.',
        'Hediyen kirlenmesin. Elimi yıkayıp yakından bakayım.',
        'Hediyeni alınca sanki ansızın açan bir çiçek gördüm.',
        'Sağ ol, bunca iş arasında hatırlanmak ne güzel.',
        'Tam gönlüme göre seçmişsin. Epey düşündün mü acaba?',
        'Hediyeni aldım. Bu sevinç uzun süre içimi ısıtır.',
        'Ah… sevinince diyecek söz bulamıyorum, gerçekten çok sağ ol.',
        'Sıradan bir gün sanıyordum, ne hoş bir sürpriz oldu.',
        'Onca işin arasında bana uğraman içimi öyle ısıttı ki…',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İlk bakışta tanıdım. Tam istediğim şey, ne güzel…',
        'Küçücük dileğimi bile gerçekleştirmek istemişsin…',
        'Bir saniye, yakından bakayım… Ay, gerçekten ta kendisi!',
        'Geleceğini düşündükçe kaç kez kendi kendime gülümsedim.',
        'Nasıl teşekkür etsem bilmiyorum… Gözlerim doldu.',
        'Dileği olunca insanın içi böyle mi ısınıyormuş?',
        'Uzun zamandır beklediğim bir tohum filizlenmiş gibi!',
        'Çok sağ ol! Bu mevsim hiç bu kadar sevinmemiştim.',
        'İşlerim bitince kendim yavaş yavaş ararım diyordum…',
        'Hediyeni görünce kalbim hızlandı.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni hazırladım, bugün almaya gelmeyi unutma.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sana da hediyemi verdim. Umarım sen de beğenirsin.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tarladan geçerken durup yeni filiz var mı diye bakmadan edemem.',
        'Dinledin mi? Rüzgâr başakta başka, yaprakta başka ses çıkarır.',
        'Yürürken toprağın açık koyu tonlarına bakmak çok hoşuma gider.',
        'Az önce koluma minik bir uğur böceği kondu, kıyamadım kovalamaya.',
        'İnce bulutların süzdüğü ışık yapraklara tül gibi serilir.',
        'Yosunu saatlerce izleyebilirim. Yakından minicik bir orman gibi.',
        'Yavaş yürüyelim mi? Belki yol kenarında çiçekler açmıştır.',
        'Yaprakların altına bakarım, böcek yumurtaları iyi gizlenir.',
        'Merak ettim, boş bir yerin olsa en çok ne ekmek isterdin?',
        'Sen de avluda ağır ağır gezmeyi sever misin? Ne huzurlu…',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor… Toprak iyice ıslansa fideler de suya doyar.',
        'Kapüşonum büyük. Gözüme kayınca tarlayı göremiyorum.',
        'Dinle, yağmurun sesi yaprakta başka, toprakta başka.',
        'Yağmurda aklım alçak yerlerde kalıyor. Kökler suda kalmasın.',
        'Bol yağmurdan sonra yeni filizler göreceğim diye heyecanlanırım.',
        'Ay, çamura battım. Ayakkabım ıslandı ama tarla da suya doydu.',
        'Yağmurda solucanlar çıkabilir, dikkat et de üstlerine basma.',
        'İnce yağmur yavaşça toprağa işler, incecik köklere ulaşır.',
        'Yağmurun yıkadığı yapraklara bayılırım. Yemyeşil parlarlar.',
        'Yağmurda tarla mis gibi kokuyor, sanki yeni sürülmüş.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Taze yapraklar ıslanmasın diye suyu usulca köklere veririm.',
          'Kabı hafifçe eğip ağır ağır dökeyim ki toprak rahat rahat çeksin.',
          'Sulamadan toprağı yoklarım. Çabuk kuruyan yerler özen ister.',
          'Sulayınca solgun yaprakların usulca doğrulmasına bayılırım.',
          'Bir kap su nereye kadar yeter? Toprağın kuruluğuna bağlı.',
          'Şu şırıltıyı duyuyor musun? Sanki su fidelerle konuşuyor.',
          'Suyun toprağa işlediğini ancak çömelince duyabiliyorum.',
          'Yapraklar solunca toprağı yoklarım. Kuruysa su veririm.',
          'Sen de sular mısın? İbriği alçakta tut ki fideler ezilmesin.',
          'Sularken toprağın suyu emip yavaşça koyulaşmasını izlerim.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Bugün gönlümden {item} geçiyor.',
        'Tarla yolunda epey düşündüm… Hâlâ {item} istiyorum.',
        'Bana {item} gelse beklediğim çiçek açmış gibi sevinirim.',
        'Gülme ama günlerdir aklımda {item} var.',
        'Fideler yağmuru bekler. Benim gönlümdeyse… {item} var.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni hazırladım, bugün almayı unutma ha!',
        'Sana hediye ayırdım, bugün unutma da alıver.',
        'Bugün geçerken hediyeni al da bir daha yol tepme.',
        'Hep senden almak olur mu be? Ben de sana aldım, tut hadi!',
        'Hediyen çoktan hazır. Vaktin olunca uğrayıp al.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tarlada önüne dikkat et, ezilen fideye yazık.',
        'Çapa sapı yine gevşedi, iple sıkıca sararım, mis gibi gider!',
        'Tohumları hendeğe döktüm bir kez, tek tek topladım!',
        'Yeni sepet neymiş, boşa masraf! Eskiyi onar, üç yıl gider.',
        'Gömleğimin kolunu sökük büyümeden dikerim.',
        'Bu tohumları geçen yıldan ayırdım, alınanlardan kat kat iyi!',
        'Gel otur. İşin varsa söyle, yoksa iki laf ederiz.',
        'Eski bezi atmaya kıyamam, yıkar çapayı silerim.',
        'Tohumları içeride tutarım ki yağmurda telaş olmasın.',
        'Ekmek kırıntısına bile kıyamam. Buğday kolay mı yetişir!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Masraf etmedin ya? Alayım o zaman.',
        'Vay, beni de mi düşündün? Eksik olma, çok sağ ol!',
        'Her şeyin kıymetini bilirim, hele senin hediyenin!',
        'Merak etme, sen seçmişsin, hiç ziyan eder miyim?',
        'Tek tohumu bile ziyan etmem, hele böyle bir hediyeyi!',
        'Ne diye zahmet ettin… Öyle diyorum ama çok sevindim be!',
        'Ne güzel hediye bu! Çekinmeden alırım.',
        'Sağ ol. Süslü laf bilmem ama bu iyiliğini unutmam.',
        'İyi seçmişsin! Pazarda kendim seçsem bu kadar olmaz.',
        'Hediyeni aldım! Tohum seçerken de ben sana yardım ederim.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Buna pazarda kaç kez baktım da para vermeye kıyamadım be!',
        'Heh, aklımdaki buydu! Beklediğime değdi.',
        'Hı… Vallahi harikaymış! Çok sağ ol, bu iyiliğini unutmam!',
        'Ben daha hesap yaparken sen getiriverdin!',
        'Çok masraf etmedin ya? Fazla harcamana gönlüm razı olmaz.',
        'Ben tasarrufu düşündüm, sen dileğimi düşündün!',
        'Günlerdir almaya kıyamıyordum, çok sağ ol!',
        'Yalan yok, bugün bu hediyeye çok sevindim!',
        'Artık her gün aklım kalmayacak. Sağ olasın!',
        'Tam gönlüme göre! Zerresini ziyan etmem.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, bugün vaktin olunca gel al.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Verdim hediyeni, yolda kaybetme sakın.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yürürken gözüm yerdedir, olur ya bir tohum düşmüştür.',
        'Tam tuğlayı sepet altına koyarım, kırığını yola. Ziyan olmaz.',
        'Koyun gübresini ziyan etmem. Çürüyünce tarlaya birebir!',
        'Havuzdan çıkan otlardan gübre yaparsan paran cebinde kalır!',
        'Güneşle hafif rüzgâr olunca tohumu kurutmak kolaylaşır.',
        'Kısa ipi bile atma, çit bağlamaya yarar!',
        'Çakılı hendeğe atmaya kıyamam. Yola sererim.',
        'Yürürken düşünüyorum da hangi köşeye bir sıra daha eksem?',
        'Bağcığım çözülünce hemen bağlarım. Kopsa yenisi masraf.',
        'Açık havada tohumları eski hasıra serip kurutmayı severim.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur iyi oldu! Tarlaya kova kova su taşımaktan kurtuldum.',
        'Bu yağmurluğu eski çuvaldan diktim. Çirkin ama su geçirmez!',
        'Yağmurda tohum nemlenmesin diye çuvalı içeri almadan rahat etmem.',
        'Saçağa kovalar dizdim. Yarın bahçeye kuyu suyu harcamam.',
        'Yağmurdan tarlaya giremezsem eski çapaları onarırım.',
        'Yağmur toprağa iyice işlerse su taşımaktan kurtulurum.',
        'Çamura basma! Ayakkabı yıkamaya dünya kadar su gider.',
        'Yağmurda aklım hendekte. Tıkanır da fideleri su basarsa yazık!',
        'Yağmurluğun yoksa muşambayla örtün, sırılsıklam olmak fena.',
        'Yağmur dinince toprağa bakarım. Çapaya yapışmazsa işim kolay.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Suyu tam köke veririm, bir damlası bile ziyan olmasın.',
          'Kuyu suyu benim, bedava diye ziyan edecek değilim.',
          'Toprak koyulaştı mı dururum. Tüm suyu bir yere döker miyim?',
          'Suyu ölçülü veririm. Fazlası kökü çürütür, azı boşa emek!',
          'Eski ibriğin dibi delindi. Balmumuyla kapattım, yine iş görür!',
          'Az yana çekil de ayakkabına, çorabına su sıçramasın!',
          'Kenardaki sırayı da sulayayım da bir daha gelmeyeyim!',
          'Şu gürbüz fidelere bak! Sabah akşam suladığıma değdi.',
          'Elim kaydı, yola birkaç damla döküldü. Yazık oldu güzelim suya!',
          'Şu kaptaki su bitsin de oturup soluklanalım.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Yalan yok, bugün {item} istiyorum.',
        '{item} hep aklımda, para vermeye kıyamıyorum işte.',
        'Bugün yolun düşerse {item} için bir bakınır mısın?',
        'Düşündüm taşındım, yine {item} istiyorum.',
        'Elinde fazla {item} varsa bana da ayırır mısın?',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Hediyeni ayırdım, gelip al.',
        'Sana bir hediye vermek istiyorum.',
        'Hediyen hazır. Bugün almayı unutma.',
        '…Bir hediye hazırladım, alır mısın?',
        'Seni bekliyorum. Hediyeni henüz vermedim.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Geldin demek.',
        '…Girmeden önce ışığı kontrol ederim.',
        'Tüneli dolaşınca içim rahat eder.',
        '…Seni görmek güzel.',
        'Bazen kayaların içinden hafif bir su sesi gelir.',
        'Madene girerken kaskını sıkı bağla.',
        '…Sessizce dinleyince taşlar bile fısıldıyor sanki.',
        'Yorulduysan şöyle biraz otur, hiç acelesi yok.',
        '…Fitili değişince lamba daha iyi aydınlatıyor.',
        'Üstüne toz bulaşırsa… mendilimi kullan.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…Bana mı getirdin bunu? Çok sağ ol.',
        'Sağ ol. Hediyen hoşuma gitti.',
        'Hediyeni aldım, teşekkür ederim.',
        'Beni düşünmüşsün… Ne güzel.',
        '…Bu inceliğini unutmayacağım.',
        'Seçtiğin hediyeyi çok beğendim.',
        'Sağ ol… Gerçekten sevindim.',
        'Merak etme, hediyeni iyi saklarım.',
        'İçim ısındı, sağ ol.',
        'Sağ ol. Bir dahaki sefere ışıldayan kristalleri gösteririm.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Gerçekten bulup getirmişsin.',
        'Hep aklımdan geçen buydu.',
        '…Dileğimi hatırlamışsın. Sağ ol.',
        'Bunu ne zamandır istiyordum… Çok mutlu oldum.',
        '…Hediyene biraz daha bakmak istiyorum.',
        'Teşekkür ederim… Hediyeni çok sevdim.',
        'Bir daha bakayım… Evet, tam istediğim şey.',
        'Hediyeni umduğumdan da çok sevdim.',
        'Sevinçten ne diyeceğimi bilemedim… Çok sağ ol.',
        '…Bugünkü sevincimi uzun süre hiç unutmayacağım.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Hediyen hazır. Gelip al.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Hediyemi aldın. Beğenmezsin diye korkmuştum.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…Güneşlenmeyi severim, içim ısınır.',
        'Dışarıdaki rüzgârın yüzüme değmesini seviyorum.',
        '…Vagon sarsılmadan gidince içim rahat.',
        'Uzaktaki dalgaların sesi madendeki yankıya benziyor.',
        'Kuzular başını eğip bakınca çok sevimli oluyor.',
        '…Nadiren böyle gezerim. İçim açıldı.',
        'Karanlıktan aydınlığa çıkınca gözlerimi kısarım.',
        'Suda bulutların salınışını izlemeyi seviyorum.',
        'Sen de mi yürüyüşe çıktın? …Biraz birlikte ağır ağır yürüyelim mi?',
        '…Çim taş zeminden yumuşak. Yürümek rahat.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Yağmurun sesi ne kadar net geliyor.',
        'Şapkamın ucundan su damlıyor.',
        'Yağmur yağıyor. Umarım girişte su birikmez.',
        '…Yağmurun sesi güzel. Biraz dinleyeyim.',
        'Taşlar kaygan. Yavaş yürü.',
        'Lambaya siper taktım. Su girmez.',
        '…Yağmur suyunun yamaçtan süzülüşünü izlemek içimi dinlendiriyor.',
        '…Yağmurluğun yoksa bir yere sığın.',
        '…Madene girmeden ayakkabılarının altını kurula.',
        'Suya bastım. Ayaklarım serinledi.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Bugün aklımda {item} var.',
        'Şey… Bu aralar {item} istiyorum.',
        '…Bugün {item} olsa ne güzel olur.',
        '…Lamba ışığında çok düşündüm. Yine {item} istiyorum.',
        '…Şey, vaktin olursa {item} için bakınır mısın?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır, bugün almayı unutma.',
        'Sana verecek bir hediyem var, boş vaktinde uğra.',
        'Hediyeni hazırladım, bugün gelip alırsın.',
        'Geçen sefer sen verdin. Şimdi hediyeni ben vereyim.',
        'Hatırlatayım, hediyeni henüz almadın.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Tünele girmeden kaskını sıkıca bağla.',
        'Su sızarsa tüneli kapatıp bakarım. Sakın zorla girme.',
        'Yağı önceden kontrol ederim. Işık kısılınca geç olur.',
        'Aleti yerine koy ki senden sonraki kolay bulsun.',
        'Gevşek ray ekini onarmadan vagonu yola çıkarmam.',
        'Girişte sert rüzgâr varsa fazla durma, üşütürsün.',
        'Bir vagonun yükü ancak tartıda belli olur.',
        'Ben de denetimden sonra soluklanırım. Yorulduysan otur.',
        'Bu aralar iyi uyuyor musun? Uykun varsa kendini zorlama.',
        'Fener camı az da çatlasa değişmeli, öyle kullanılmaz.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Sağ olasın, dur önce lambayı asayım.',
        'Hediyeni aldım. İyi seçmişsin, çok beğendim.',
        'Sağ ol, sevincimden adımlarım bile hızlandı.',
        'Bana hediye getireceğin hiç aklıma gelmezdi… Sağ olasın.',
        'İnceliğin için sağ ol. Zahmet etmişsin.',
        'Bir daha masraf etme ama yalan yok, çok hoşuma gitti.',
        'Sağ ol, aldım. Böyle sürpriz pek sık olmaz.',
        'Tam bana göre. Hediye seçmeyi biliyorsun.',
        'Hediyeni aldım. Derine inerken sana eşlik ederim.',
        'Gün boyu madendeyim. Beni düşündüğün için sağ ol.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tam aklımdaki bu. Zahmet etmişsin, sağ ol.',
        'Umduğum buydu. Bugün içim çok rahat.',
        'Bir saniye, soluklanayım… Tamam, gerçekten çok sevindim.',
        'Pek böyle gülümsemem ama bugün kendimi tutamadım.',
        'Tam umduğum gibi, ne güzel.',
        'Benim için özenle seçtin, değil mi? Çok teşekkür ederim.',
        '…Dileğimi bile unutmamışsın. Çok sağ ol.',
        'Tüneli dolaşırken aklıma gelse yine gülümserim.',
        'Bir daha bakmak âdetimdir… Evet, bu!',
        'Doğrusu hediyene hâlâ içten içe seviniyorum.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün yolun düşerse al.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tamam, hediyem elinde. Sıkı tut.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Madenden güneşe çıkınca gözün alışsın, sonra yürü.',
        'Dolu vagon iyice durdu mu, önce ona bakarım. Sonra yüke.',
        'Yürürken hep önüne bak, avluda da irili ufaklı çukurlar oluyor.',
        'Denizden gelen rüzgârı severim. Tüneldeki hava akımına benzemez.',
        'Gittiğim her yerde ek yerlerine bakarım, tahta çitlerde bile.',
        'Tarla işi bilmem ama çalışanları izlemek hoşuma gidiyor.',
        'Depoyla madenin bir kuralı ortak. Geçitler açık tutulur.',
        'Dışarısı ne kadar aydınlık olursa olsun lambayı kontrol ederim.',
        'Sen de mi yürüyüştesin? Güzel. Yalnız madene girme.',
        'Tarla yolu madendeki taş zemine benzemez, sağlam bas.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda madenin su kanalına kendim bakmadan rahat edemem.',
        'Madende verdikleri bu kalın yağmurluk sağanakta bile su almaz.',
        'Yağmur rayları kayganlaştırır. Her ek yerini kontrol ederim.',
        'Maden ağzına yaklaşma. Yağmurda taşlar gevşeyip yuvarlanır.',
        'Fenerin yağmur kapağını çoktan taktım, fırtına çıksa yine sönmez.',
        'Yağmur sesi tünelde boğuk gelir ama dışarıda pıtır pıtır pek net.',
        'Su birikintisine basıp geçme, altında çukur olabilir.',
        'Yağmur dinince girişi yine kontrol ederim. Su kalmasın.',
        'Yağmurluk giydiysen yakayı düzelt, ensenden içeri su kaçmasın.',
        'Yağmurda denetime iki kişi çıkmayı severim. Birbirimizi kollarız.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bugün gönlümden {item} geçiyor, acele etme.',
        'Aklıma gelmişken söyleyeyim, şu sıralar {item} arıyorum.',
        'Bugün {item} gelse günüm güzel geçer.',
        'Her boş anımda aklıma {item} geliyor. Çok istiyorum.',
        'Lambayı kontrol ederken bile {item} aklıma geldi. Öyle istiyorum.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gel hediyeni al! Bu, senin son hediyeni bile sollar!',
        'Hediyeni çoktan seçtim, hadi gel al! Beğenmemek yok ha!',
        'Şimdi sıra bende! Gel bak, hediye seçiminde seni geçtim mi?',
        'Hey, dur! Daha hediyeni almadın ki!',
        'Gel hediyeni al! Martılarla yarışırken bile az bağırdım!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, sence tek seferde en çok kaç ağ çektim?',
        'Balığı kuyruğundan kim önce tanır? Var mısın?',
        'Ağı bana bırak! Ağırlaştıkça gücüme güç gelir!',
        'Doğudaki yaşlı balıkçıya yenildim mi rövanş isterim!',
        'Dalgada sağlam dur. Düşersen hızlı yüzsen de kaybedersin!',
        'Ağ çekmek kolumu güçlendirdi! Bilek güreşine var mısın?',
        'Çapa halatını çekeceğim. Yardım etmeye var mısın?',
        'Havuzda da deniz kafesinde de balığı ben semirtirim!',
        'İki tur yüzmeye var mısın? Biri bana yetmez!',
        'İskeleye tekneyi kim yamuk bağlasa anında anlarım!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana özel mi? Bayıldım! Hiç nazlanmadan aldım gitti!',
        'Haha, hediye seçmede bayağı iyisin ya! Tam benlik!',
        'Sağ olasın! Bu turu sen aldın ama rövanşı kesin alırım!',
        'Vay, ne güzel! İskelede kızlara seni öveceğim!',
        'Birden hediye verince ne diyeceğimi şaşırdım!',
        'Hediyeni aldım! Bir dahakine asıl ben göstereyim sana!',
        'Hediye seçmeyi iyi biliyorsun, hakkını vereyim!',
        'Sağ ol! Hediye almak ağ çekmekten bile keyifliymiş!',
        'Böyle ince davranırsan utanırım ama… Şaka şaka, haha!',
        'Ne müthiş bir hediye! Doğrusu bayıldım!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay be, tam istediğim şey! Nereden buldun bunu?',
        'Benden önce buldun, helal olsun! Yenilgiyi kabul ettim!',
        'Yaşasın! Nasıl, sesim denizin öbür ucuna ulaştı mı?',
        'Ben hayalini kurarken sen getiriverdin! Ne hız ama!',
        'Tamam pes ettim! Hediye işinde gerçekten benden iyisin!',
        'Hey, sevinçten gözlerim doldu! Rüzgâra suç atamam bu kez!',
        'Dileğimi unutmamışsın! Dur da haykırayım, çok sağ ol!',
        'Harika! Bir dahaki iskele ziyafeti benden, itiraz yok!',
        'Hediye seçmekte usta olduğunu bütün iskele duysun!',
        'Gerçekten çok sağ ol ya! …Bak bu kez nutkum tutuldu!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır! Koş gel al!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyem sende! Beğendiysen bağır da duyayım!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yürürken bile yarışalım! Çiftliği önce kim turlayacak?',
        'Peş peşe kıyıya vuran dalgalar beni öyle coşturuyor ki!',
        'Az önce arsız bir martı çöreğime göz dikti, bir baktım kaçtı, haha!',
        'Balıklara ad versem en büyüğüne Reis derim. Havalı değil mi?',
        'Dört ayağı var diye kuzu beni geçer mi? Bence zor!',
        'Deniz duruldu mu atlayıp doya doya yüzeceğim!',
        'Yavaş yürürken mi düşünürsün? Ben hızlandıkça fikirlerim artar!',
        'Vagonla yarışacak olsam sırtımda balık sepetiyle bile varım!',
        'Çiftlikte en gür ses bende! İtirazı olan gelsin yarışalım!',
        'Denizden tuz kokusu geldi mi dümene geçesim geliyor!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurluk giymede de yenilmem! Göz açıp kapayana dek iliklerim!',
        'Denizde fırtına atlattım ben, yağmur beni korkutmaz!',
        'Yağmurda bir tur atalım, kimin ayakkabısına daha az çamur sıçrar?',
        'Yağmurda bile balığın sıçrattığı suyu ayırt ederim!',
        'Denize vuran yağmuru dinle! Sanki bizi alkışlıyor!',
        'Yağmurda halatları kendim kontrol ederim. Düğüm şakaya gelmez!',
        'Denizci ıslanmayı sever mi sandın? Balıkla o konuda yarışmam!',
        'Yağmurdan açılamazsam düğüm yarışına girerim. Boş duramam ki!',
        'Yağmurda da ses yarışına var mısın? Yağmuru bile bastırırım!',
        'Yağmur dinince kim daha çok kabuk toplayacak? Avans yok bu kez!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti minikler! Hadi, ilk lokmayı kim kapacak?',
          'İlk lokmayı kapana birincilik benden, haha!',
          'Şimdi bak, bir avuç savuruyorum! En uzağa ben attım, değil mi?',
          'Yavaş yüzenler telaş etmesin, arkadakilere pay ayırdım!',
          'Balıklar yeme üşüşünce su yüzü sabah pazarından kalabalık!',
          'Bir avuç da sen at! Kimin önünde daha çok balık toplanacak?',
          'Bol bol yiyin de sizi nasıl semirttiğimi anlatıp övüneyim!',
          'Kuyruğunla yüzümü ıslatman sana fazladan yem kazandırmaz!',
          'Yemi birden dökmem. Ürkeklere bir avuç ayırırım.',
          'Yeme nasıl atıldıklarına bayılıyorum, tıpkı yarıştaki ben!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Şamandıra batmadan oltayı çekmem! İki kıpırtıya kanar mıyım?',
          'Balık tutmada kimseyi tanımam! İlk balığı kim çeker, var mısın?',
          'Şşş, sessiz ol! Belki iri bir balık kancaya yaklaşıyordur!',
          'Rüzgâr misinayı savursa bile kamışı sabit tutarım, izle!',
          'Balık beklemek insan beklemekten zor! Hadi ısır artık ufaklık!',
          'Sen de olta getir! İlk iri balığı tutan kazanır, yemek kaybedenden!',
          'Hıh, bu atış boş çıkarsa bir dahakinde acısını çıkarırım!',
          'İri bir balık çekersem seyretmek yok, kovayı tutacaksın!',
          'Bu kez yemi bile özenle seçtim. Artık fark atarım!',
          'Balık benden sabırlı mı? Sonuna kadar dayanıp görelim!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hey, bugün {item} arıyorum! İlk bulan kazanır!',
        '{item} arıyorum, kim önce bulacak? Sabırsızlanıyorum!',
        'Dilekte de geri kalmam, dinle! {item} istiyorum!',
        'Bana {item} gelse dolu bir ağ çekmekten bile keyifli olur!',
        'Aklım fikrim {item} oldu, yarışmayı bile unuttum!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gel hediyeni al! Balık beklerken bile daha sabırlıyım!',
        'Gel hediyeni al da tayfaya ağzımdan kaçırmayayım!',
        'Hediyeni unutmadım, sen de bugün almayı unutma!',
        'Bu hediye senin, korkma ısırmaz!',
        'Hediyeni al da bekleye bekleye eski denizci olmasın!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! Tembellikte ben mi alırım, balıklar mı?',
        'Tayfayla bugün gelirsin diye iddiaya girsem kazanırdım!',
        'Kürek konuşsa ilk işi mola istemek olurdu, haha!',
        'Rüzgâra karşı onca kürek çektim, kıyı hâlâ yanımda!',
        'Tayfa yelken yamar da çorabımı yamayan çıkmaz!',
        'Sana yeni bir fıkra… Hayda, bana niye tanıdık geldi?',
        'Misina battı, sevindim! Meğer bir top yosunmuş!',
        'Gemici düğümü öğreteyim mi? Kör düğümü beraber çözeriz!',
        'Tayfayla çöreği yarı yarıya böleriz. Büyük yarısı bana!',
        'En çok ellerimin üstü yanar. Kürek çekerken kaçış yok!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Bugün şanslıyım, ağ atmadan kısmet çıktı!',
        'Sağ olasın ya! Bana böyle iyi davranınca hemen duygulanırım.',
        'Dur küreği bırakayım da iki elimle alayım, yakışanı bu!',
        'Vay, harikaymış! Geçen tuttuğum yırtık çizmeden iyi valla!',
        'Çok sağ ol, bu kez şaka yapmıyorum… Cidden, şakasız.',
        'Hediyeni aldım! Aklıma geldikçe denizde küreğim hafifler.',
        'Tayfaya hava atayım da ne güzel hediye aldım görsünler!',
        'Haha, kürek istemeye geldin sandım. Meğer hediye varmış!',
        'Çekinmeden aldım gitti, gerçekten çok teşekkür ederim!',
        'Sana yine balık çorbası borçluyum, ne zaman istersen gel!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Yok artık, gerçekten o mu? Nereden buldun bunu?',
        'Vay be, öyle bir şaşırttın ki ne diyeceğimi unuttum valla!',
        'Hayret, normalde ağzım iyi laf yapar ama dilim dolaştı…',
        'Bunu o kadar anlattım ki tayfanın başını şişirdim valla!',
        'Dur yakından bakayım… Vay, ne zamandır bunu istiyordum!',
        'Bir dahaki balık çorbası benden! İskelede herkese yeter!',
        'Beni ağlatmaya mı niyetlisin? Rüzgâra da suç atamam ki!',
        'Bu şansla denize açılsam belki koca bir balık tutarım!',
        'Şaka bir yana, sana gerçekten çok teşekkür ederim.',
        'Öyle sevindim ki şimdi kürek çeksem daire çizerim!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün gelip almayı unutma!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyem sana ulaştı, gönlüm de limana yanaştı!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Karada yürümek iyi geldi. Teknede hep kol çalış, bacaklar isyanda!',
        'Kuzu gözlerini kısınca fıkra dinleyen tayfamı görür gibi oluyorum!',
        'Durgun deniz taze gözleme gibi olur, ısırasım gelir!',
        'Şakalarım vagon kadar ses getirse tayfa bayram eder!',
        'Karada yürümek sallanan güvertede yürümekten kolaymış!',
        'Balıklar bazen öyle bakıyor ki sanırsın onlara borcum var!',
        'Yeni bir fıkra buldum. Sonunu da bağlayınca anlatırım!',
        'Dalınca bile ayaklarım kıyıyı bulur. Pusula bile şaşar, ben şaşmam!',
        'Güneşte ağ onarmayı severim. Bir ara biri dürtüp uyandırır!',
        'İki martı kapışsa ayırır mıyım? Yok ya, ya beni döverlerse!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Balık suda, ben yağmurda! Birlikte yüzmüş sayılır mıyız?',
        'Ödünç yağmurluğum tuzlu balık kokuyor, fazla yaklaşma!',
        'Sağanakta açılamazsak tayfa kamarada kâğıt oynar, atıp tutar.',
        'Kapüşonun dikişi su alıyor. Ensemde de yağmur başladı!',
        'Güverteye vuran yağmuru duyuyor musun? Sanki fasulye serpiyorlar!',
        'Su birikintisini dolanayım, denizde yeterince suya bastım!',
        'Yağmurda halatları iki kez yoklarım, tekne gezmeye kaçmasın!',
        'Yağmurda soğuk espri yaparım. Gülmezlerse yağmur bastırdı derim!',
        'Şemsiyen yoksa benim yağmurluğa güvenme, iki kişi sığmayız!',
        'Yağmur dinsin, kıyıda kabuk toplayalım. Bol olduğu yeri bilirim!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti! Sıraya girin, cüsseye güvenip kaynak yapmak yok!',
          'İlk lokmayı kapan yol versin, burada bilet kuyruğu yok!',
          'Yemi iyi serpersem suyun üstü kaynar kazan gibi olur!',
          'Ağız açmış yem bekleyen balıklar tıpkı yemek zilini duyan tayfa!',
          'Yavaş yutun, boğazınıza kaçarsa dalıp sırtınıza vuramam!',
          'Az önce yeni yemin tadına baktım… Haha, şaka şaka, yem yenir mi hiç!',
          'Köşeye saklanan ürkeklere bir avuç daha atarım, kimse aç kalmasın.',
          'Bol bol yiyip büyüyün! Sizi besleyeni unutmak yok ama!',
          'Yem mi atacaksın? Elini suya yaklaştırma, ısırırlar!',
          'Yemden önce seslenirim. Balıklar gelir mi bilmem, tayfa duyar!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Şamandıra sallandı diye sevinmem, dalga benimle dalga geçiyordur!',
          'Kimi sabrını sınar, ben bir de akşam yemeğini tutayım diyorum.',
          'Rüzgâr şapkamı uçurursa oltamla geri çekerim!',
          'Geçen yırtık bir çizme çektim. Bugün eşini mi tutsak?',
          'Şşş, balıkların kulağı deliktir. Alçak sesle konuşalım.',
          'Oltayı attım, şimdi kim önce sabrını kaybedecek? Genelde ben!',
          'Biraz eşlik et! Ayaklarını sudan uzak tut, iğnem çizme avlar!',
          'Tayfa bu oltayı zorla verdi. Balık tutamazsam suç oltanın!',
          'Balık beklerken fıkra iyi gider, bir tane anlatayım mı?',
          'Şansım yaver gider de iri balık çekersem çorbanın yarısı senin!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Gülme ama uykumda bile {item} diye bağırıyorum!',
        'Bugün {item} gelse sevinçten kürekle suda desen çizerim!',
        'Tayfa dileğimi ezberledi bile! {item} istiyorum!',
        'Bugün {item} bekliyorum. İri balık beklerken bile daha sabırlıyım!',
        'Şaka bir yana, bugün gerçekten {item} istiyorum.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, sana bir hediye ayırdım, gel al!',
        'Hediyen hazır! İşler açılmadan alıver!',
        'Hediyen çoktan hazır, geçerken al!',
        'Al hediyeni! Seçerken de ölçerken de titizim!',
        'Hediyen hâlâ bende! Peşinden mi koşayım?',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Şunu bir ölçeyim… Tamamdır, dökül ne var?',
        'Makine takılırsa durdur! Sökmeden önce arızayı bul.',
        'Ölçü bir parça şaştı mı baştan alırız!',
        'Acil bir şey mi var? Doğrudan söyle, dinliyorum!',
        'Kumpasımı herkes alabilir, yeter ki yerine koysun!',
        'Aşınan dişliyi hemen değiştiririm, iş aksamasın!',
        'Parmağını dişliden çek! Yavaş döner ama anında kapar!',
        'İşe dalınca yemeği unuturum ama ölçü almayı asla!',
        'Bir somun deyip geçme! Gevşekse iş aksar!',
        'Tam zamanında geldin! Şu tahtayı bir tutuver!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bana mı getirdin? Süpermiş be, çok sağ ol!',
        'İyi ki elimi silmişim, hediyene yağ bulaşmadı. Sağ ol!',
        'İyi seçmişsin, tam benlik!',
        'Sağ ol! Hiç nazlanmadan alırım!',
        'İş ne kadar acil olsa da önce sana teşekkür etmeliyim!',
        'Hediyeyi cetvelle ölçsem bu kadar tutturamam!',
        'Sağ olasın! Bir dahakine sana dişli ayarlamayı da gösteririm!',
        'Hediyeni aldım! Elin boşken bana yardım etsene!',
        'Bir de hediye mi getirdin? Ne zahmet ettin ya!',
        'Vay be! Hediye almak makineyi onarmaktan bile güzel!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte bu! Tam düşündüğüm gibi, milim şaşmamış!',
        'Ben düşünürken sen getirdin! Ne hız!',
        'Tam elimi sildim, dileğim geldi! Çok sağ ol!',
        'Ne zamandır aklımdaydı! Gerçekten bulmuşsun!',
        'Dileğimi işin gibi ciddiye almışsın! Sağ ol!',
        'Bu sevinç bana epey yeter! Sağ ol!',
        'Çok sağ ol ya! Beni boşuna bir yol tepmekten kurtardın!',
        'Haha, sevinçten elimi ayağımı nereye koyacağımı şaşırdım be!',
        'Bunu bile buldun mu? Helal olsun!',
        'Sürpriz nedir diye sorana bugünü anlatırım artık!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen çoktan hazır, hadi gel al artık!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyen sende, iş tamam! Ben tezgâha döneyim!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yerimde duramam, iki adım atınca bile yapacak iş ararım!',
        'Yolun enini adımla ölçerim! Deneyelim mi?',
        'Vagonun tekeri şaşsa takırtısından anlarım!',
        'Yamuk kapı kasası gördüm mü düzeltmeden duramam!',
        'Hadi yarışalım! Gezerken bile oyalanmayı sevmem!',
        'Biraz alet tutmasam elim kaşınır. Sence bu dert mi?',
        'Depoya yeni malzeme gelirse kalitesine ilk ben bakarım!',
        'Deniz rüzgârı çizimimi uçuracaktı! Artık mandal takıyorum.',
        'Tarla yolu düz mü diye bakarım. Her yeri ölçesim geliyor!',
        'Durduğumuz yeter, yürürken konuşalım!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'İşlemehanenin camlarını kapatayım, tahtalar nemlenmesin!',
        'Yağmurluğun kolunu iki kez kıvırdım! Hâlâ elime dolanıyor.',
        'Su birikirse önce kanal tıkalı mı bakarım, sonra enini ölçerim!',
        'Çizim yağmurluğumun altında. Bir köşesi ıslansa telaşlanırım!',
        'Yağmurda iş aksamasın diye çıkmadan göğe iki kez bakarım!',
        'Şu suyun etrafından dolaş! Ayağını aşabilir.',
        'Yağmur ne zaman diner? Cetvelle ölçülse ne rahat olurdu!',
        'Yağmur benim sesimi bastıramaz! Duyuyorsun, değil mi?',
        'Ayakkabılarım sırılsıklam! Gidip değiştireyim, işe döneyim!',
        'Yağmurda makineler paslanır. Bir kat daha yağ sürmeyi unutmayayım.',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Açık söyleyeyim, bugün {item} istiyorum!',
        'Dileğimi çizimin arkasına yazdım. Bak, {item}!',
        '{item}! Bu kez ne istediğimi tam biliyorum!',
        'İşe dalmadan dilek tutayım! {item} istiyorum!',
        '{item}… Aklımdan çıkmıyor!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır, bugün vaktin olursa uğra.',
        'Sana bir hediye ayırdım. Gel bak, beğenecek misin?',
        'Hediyen hazır. Acele etme, vaktin olunca gel.',
        'Bugün elin değince hediyeni almayı unutma.',
        'Hediyeni kendim vereyim diye seni bekliyorum.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Otur biraz, tokmağı son bir kez vurup geliyorum.',
        'Eklere bakarım. Ufacık aralık kalsa usulca düzeltirim.',
        'Zıvana aceleye gelmez. Azar azar yontup dene ki tam otursun.',
        'Ahşap nem çekmişse kullanmadan önce kuruturum.',
        'Öğrenmek istiyorsan acele etme, önce tokmağı rahatça tutalım.',
        'Yanlış olduysa telaş etme. Hatasını bulup yine deneriz.',
        'Keskin rende bıçağı rahat kayar, daha az güç ister.',
        'Tahtaya vururken dinlerim. Ses değişirse durup bakarım.',
        'Bir zıvanayı üç kez yaptım, ancak üçüncüde içime sindi.',
        'Yorulduysan biraz soluklan bakalım, taze sıcak çay demledim.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana hediye mi getirdin? Tokmağı bırakıp yanına geleyim.',
        'Seçerken epey düşündün, değil mi? Sağ ol.',
        'Beni düşünmen içimi ısıttı, çok sağ ol.',
        'Yine tam gönlüme göre seçmişsin, her zamanki gibi.',
        'Sağ ol. Daha elimde talaş varken hediyen yetişti.',
        'Teşekkür ederim… Elim dilimden becerikli, ne desem…',
        'Hediyeni düşündükçe daha çok seviyorum.',
        'Hı, gerçekten pek güzel bir şeymiş bu, çok teşekkür ederim.',
        'Buralara kadar gelmişsin. Otur da biraz dinlen.',
        'Hediyeni aldım. Bir dahakine beraber bir şeyler yapalım.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Gönlümden geçeni gerçekten bulmuşsun!',
        'Ne zamandır istiyordum. Nasıl teşekkür etsem?',
        'Hemen gitme de şuna yakından güzelce bir göz atayım bakalım.',
        'En son bir zıvanayı tam oturtunca böyle sevinmiştim.',
        'Boş bir vaktimde kendim seçerim diyordum. Teşekkürler!',
        'Ah… Öyle sevindim ki bir an ağzımdan ne çıkacağını bilemedim.',
        'Artık çekiç vururken bir ezgi de mırıldanırım.',
        'Nasıl seçtin acaba? Vaktin olunca dinlemek isterim.',
        'Bu inceliğini hiç unutmayacağım. Çok teşekkür ederim.',
        'Kendi elimden iyi bir iş çıkınca bile bu kadar sevinmem.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün vaktin olursa gel al.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyem artık sende. Dönüşte acele etme, olur mu?',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yürümek iyi gelir. Bazen işin çözümü dışarıda aklıma gelir.',
        'Çit aralıkları eşitse yapanın sabırlı olduğunu anlarım.',
        'Vagon tekerini nasıl takıyorlar? Fırsat bulsam da izlesem.',
        'Deniz rüzgârında ahşap nem çeker. Sık sık kontrol ederim.',
        'Ağır ağır yürüyelim, avlu bir yere kaçmaz ya.',
        'Düz bir dal görünce iyi tokmak sapı olur mu diye düşünürüm.',
        'İş yapar gibi ağır, sağlam adımlarla yürümeyi severim.',
        'Menteşe gıcırdarsa değiştirmeden iki damla yağ dene.',
        'Yürürken içimden adımlarımı sayarım. Saydıkça sakinleşirim.',
        'Sence koyunlar çiti kemirirken düzgün damarlı tahtayı mı seçer?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı. İşlemehanedeki tahtaları iyi örttük mü acaba?',
        'Yeni yağmurluk giydikçe oturur, yeni tokmağa alışmak gibi.',
        'Dinle, yağmur tahtaya başka, taşa başka sesle vuruyor.',
        'Yağmurda rendelemeden önce tahtayı yoklarım, nem çekmiş mi diye.',
        'Yavaş yürü, yosunlu taşlar yağmurda daha da kaygan olur.',
        'Suyun aktığı yöne bakarsan alçak yeri görürsün.',
        'Yağmurda oturup bir konuyu baştan, ağır ağır anlatmak güzel.',
        'Yağmurluğumun eteği ıslandı. Dönünce kuruturum.',
        'Üşüdün mü? Sobam yanıyor, dilediğin zaman gel de elin ısınsın.',
        'Ahşap nemden şişer, tutkal sürmeden iyice kurumasını bekleyelim.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Dilek demişken, bugün gönlümden {item} geçiyor.',
        '{item}… Bana gelse ne güzel olur diye düşünüyorum.',
        'Tokmağı her vuruşumda aklıma {item} geliyor.',
        'Acele etme, bugün vaktin varsa {item} için bakınır mısın?',
        'Doğrusu bugün {item} istiyorum. Hepsi bu.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır. Ellerimi sileyim de kendim vereyim.',
        'Sana bir hediye ayırdım. Almadan önce ellerini sil.',
        'Hediyeni ayrı tuttum, bugün almayı unutma.',
        'Hediyen hazır. Ne zaman vaktin olur?',
        'Temizliğe dalsam da hediyeni unutmadım, gelip al.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oradan konuşabilirsin. Ocağa yakın durursan tozlanırsın.',
        'Tezgâhı yeni pırıl pırıl sildim, baksana ayna gibi parlıyor!',
        'Malzeme seçerken en çok katkısız, temiz olanları severim.',
        'Koluna toz bulaştıysa dışarıda silkelemeyi unutma.',
        'Gözlüğüm yine buğulandı. Bir dakika, sileyim.',
        'Süzüntü bulanıksa önce filtre bezine bakarım.',
        'Beni görmeye mi geldin? Atölyede bir işin mi var?',
        'İçeri girmeden elini yıkadın mı? Temizse gelip yakından bak.',
        'Süzüntüyü ışığa tutarım. Berraklaştıkça içim açılır.',
        'Bu bez artık yıkansa da ağarmıyor, yenisini çıkarma vakti.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı bu? Sağ ol, ellerimi yeni sildim.',
        'Bu hediyeyi çok beğendim. Teşekkür ederim.',
        'Sağ ol, ben temizliğe dalmışken beni düşünen varmış.',
        'Eldivenlerimi çıkarır çıkarmaz hediyen geldi. Sağ ol.',
        'Bunu kendin mi seçtin? Zevkin fena değil.',
        'Sağ olasın, pek süslü laf edemem ama içtenlikle sevindim.',
        'İnceliğin içimi açtı, tıpkı gözlüğümü parlatınca olduğu gibi.',
        'Hediye seçimine kusur bulamıyorum doğrusu.',
        'Biraz titizimdir ama bu hediyeyi çok beğendim.',
        'Sağ ol. Bir dahakine fırından çıkışını yakından izle.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte bu! Ne zamandır aklımdan çıkmıyordu.',
        'Tam istediğim gibi. Nereden buldun?',
        'Elimi siler silmez ne zamandır beklediğim hediye geldi.',
        'Bugünkü sevincimi en güzel yazımla not etmeliyim.',
        'Küçük dileğimi bile ciddiye aldın mı? Çok sağ ol.',
        'Tam umduğum gibi. Bu kez kusur bulamam.',
        'Gözlüğümü silip yine bakayım… Evet, gerçekten o!',
        'Az önce gülümsedim mi? Kendimi tutamamışım demek.',
        'Ne kadar sevindiğimi bil istiyorum… Yüzümden belli mi?',
        'Çok teşekkür ederim, böyle sevindiğim olmamıştı epeydir.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün gelip almayı unutma.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Uzun uzun seçtiğim hediyeyi sonunda kendim verebildim.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Atölye ne kadar temiz olsa da çıkıp hava almak gerek.',
        'Avluyu temizlerken köşede tek yaprak kalsa içim rahat etmez.',
        'Vagon toz kaldırırsa peşinden yürümeyelim.',
        'Deniz rüzgârı tuz taşır, sonra gözlüğümü silmem gerekir.',
        'Kuzular pek sevimli ama yünlerine kolayca çamur bulaşıyor.',
        'Dibi görünen berrak havuzları severim, içim açılır.',
        'Tabanına çamur bulaşırsa içeri girmeden silmeyi unutma.',
        'Güneşte temiz bezleri sıra sıra asmayı seviyorum, ne ferah.',
        'Biraz hava alıp atölyeye döneceğim. Temizlik işim var.',
        'Yol taşlarını da ayna gibi parlatabilsek ne güzel olurdu.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur havadaki tozu aldı. Ne rahat nefes alıyorum.',
        'Bu yağmurluk yepyeni, dün akşam içini dışını özenle sildim bir de.',
        'Yağmurluğuma yine çamur sıçradı… Dönünce silerim.',
        'Yağmurda ocakta su lekesi kalıyor. Bir daha sileyim.',
        'Su birikintisine basma, üstüme çamur sıçramasına dayanamam.',
        'Yağmur suyu berrak görünse de alet yıkamam. Ya toz karışırsa?',
        'Gözlüğüm damlalarla kaplandı. Önümü zor görüyorum.',
        'Yağmurun sesi huzurlu. Hiç de fena değil.',
        'Ayakkabım yine çamur oldu. Atölye girişine paspas sereyim.',
        'Yağmur dinince avlu pırıl pırıl olacak. Görmek için sabırsızım.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Doğrusu bugün gönlümden {item} geçiyor.',
        'Dilek listemi temize çektim. İşte, {item}.',
        'Uzun uzun düşündüm. Bugün {item} istiyorum.',
        'Ocağı silerken bile aklımda {item} vardı.',
        'Bir yerde {item} görürsen benim için aklında tutar mısın?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır. Kendim seçtim, şaşmaz!',
        'Gel hediyeni al! Malzeme seçer gibi özenle seçtim.',
        'Hediyeni unutmadım. Bugün uğra da al.',
        'Al bakalım hediyeni, hasından seçtim!',
        'Ben de sana bir hediye ayırdım, almanı bekliyorum.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ateşi nasıl ayarladığımı mı merak ettin? İyi izle!',
        'Süzüntünün berraklığı en iyi nereden bakınca anlaşılır?',
        'Ateşi ayarlayıp aynı malzemeden iki ayrı sonuç çıkarırım!',
        'Eldivenim yine delinmiş. Dönünce yamayayım.',
        'Dün aceminin biri zanaatıma şans dedi, hıh! Ne anlar ki!',
        'Ustalık mı öğreneceksin? Acele etme, önce üç kez beni izle!',
        'Ateş kıl payı şaşsa çıkan tadın bütün ayarı bozulur gider!',
        'Bu ölçüyü iki haftadır kurcalıyorum, has kıvama ramak kaldı!',
        'Günlerdir düşündüğüm işi sonunda çözdüm. Dinler misin?',
        'Kaliteyi anlamak için doğru açı gerek. Gel, öğreteyim!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Hah, güzel şey ilk bakışta belli olur!',
        'Sağ ol. Hiç nazlanmadan aldım hediyeni!',
        'Haha, güzel! Gözün iyi seçiyor!',
        'Eldiveni çıkarır çıkarmaz hediyeni aldım, sağ ol!',
        'Hediye seçmek de sanat. Ustalığına diyecek yok!',
        'Sağ ol, seçerken epey özen göstermişsin!',
        'İyi seçim! Ben kolay kolay övmem ha.',
        'Bunun için mi kalkıp geldin? Eyvallah, bu inceliğini unutmam!',
        'Özenle seçmişsin, benim gözümden kaçmaz ha!',
        'Sağ ol! Bir dahakine en sıkı ustalık sırlarımı öğretirim!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay be… Evet, tam da istediğim bu!',
        'Aferin! Gönlümden geçeni gerçekten bulmuşsun!',
        'Ben daha düşünürken sen getirdin! Ne göz var sende!',
        'Sonunda beklediğim hediye geldi! Sağ olasın!',
        'Bakayım… Hah, esaslı seçim. Tam istediğim gibi!',
        'Dileğimi harfi harfine hatırladın. Sağ ol!',
        'Bugün keyfim yerinde. Bir püf noktası daha öğreteyim!',
        'Çıraklara ilk iş senin nasıl iyi seçtiğini anlatırım!',
        'Unutmam bunu! Usta zor bulunur, seni anlayan daha da zor!',
        'Lafı dolandırmam. Tam istediğimi getirdin, sağ ol!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen çoktan hazır duruyor, hadi gelip alıver!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın hediyeni! Söyle, hasından seçmişim, değil mi?',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Süzüntü dinlenirken ben de çıkıp biraz açılayım dedim.',
        'Denizde gözünü eğitirsin. Derinlik değiştikçe renk de değişir.',
        'Cevherin kalitesini uzaktan tek bakışta kestiririm!',
        'Berrak su görünce bir kap alıp ne süzülür diye bakasım gelir.',
        'Dışarıda da çalış! Gözlerini kapat, kaç koku ayırabiliyorsun?',
        'Tarladan gelen iyi ürüne atölyede doğru usulü seçmek gerek.',
        'Kaliteyi tanımak mı istiyorsun? Gittiğin her yere dikkatle bak.',
        'Süzüntünün rengini bol ışıkta incele ki yanılmayasın!',
        'Eldivende parmaklarım beyazlıyor. Sık sık havalandırırım.',
        'Başından kalkmazmışım sözde; hıh, arada gezmeyi de bilirim ben!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur suyu berrak görünse de içinde çok tortu var, içme.',
        'Kumaşı kendim seçtim. Öyle sık dokunmuş ki su geçirmiyor!',
        'Yağmurda nem artar, atölyenin ateşini sabit tutmalıyım.',
        'Çamur dibe çökünce üstte su berraklaşır. Dinlendirmenin mantığı bu.',
        'Yağmurun sesinde sakince işimin inceliklerini düşünürüm.',
        'Dinle, yağmur kabın dibinde ayrı ses verir, kapağında ayrı.',
        'Islak eldiven zor çıkar. Giymeden elini kurula!',
        'Yağmurda yol kaygan. Sağlam basmadan ilerleme, zanaatta da öyle!',
        'Yağmurda hava yeni yıkanmış süzme bezi gibi kokuyor.',
        'Yağmur suyu toplayalım. Dinince tortusunu göstereyim!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Doğrusu bugün {item} istiyorum!',
        '{item} bekliyorum. Senin gözüne güvenim tam!',
        'Süzüntü durulurken dilek tuttum. {item} istiyorum.',
        'Bugün elime {item} geçse keyfime diyecek olmaz!',
        'Benim de dileğim var elbet. {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hediyeni ayırdım! Almaya gelince bu yüzü tanı ha!',
        'Tarihi iyi biliyorum, hediyeni bugün alabilirsin!',
        'Hediyen bende, gel al da bir de imza at… Şaka şaka!',
        'Rahat ol, hediyeni ayırdım. Mallarla karışmadı!',
        'Hediyen hâlâ bende, bugün almayı unutma!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, hoş geldin! Mal mı arıyorsun, yoksa sırf beni mi?',
        'Tık! Duydun mu? Sayacım benden önce selam verdi!',
        'İki araba birden gelince iki elim daha olsun istiyorum!',
        'Üç kasa eksik dediler! Baktım, yanlış yazmışlar!',
        'Hesap tutmazsa ilk sorum belli. Mal kimin elinden geçti?',
        'Sayacın tuşu yine takılıyor, biraz yağlayayım.',
        'Sayaca günde kaç kez basarım? Bilene çay benden!',
        'Yardım mı lazım? Lafı dolandırma, söyle!',
        'Sandıklara yaslanma! Devrilirlerse kim dizecek?',
        'İşin var mı? Vaktin varsa biraz laflayalım.',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bu hediye bana mı? Ne güzel, sağ ol!',
        'Bana verdiğin hediyeyi depo defterine işlemem!',
        'Hediye seçmeyi iyi biliyormuşsun!',
        'Sağ ol! Tık, bugün bir güzel anı daha!',
        'Vay, ne güzel şey bu! Zevkin iyi!',
        'Durduk yere hediye mi? Dur hesaplayayım, bir isteğin mi var?',
        'Aldım, sağ ol! Bu inceliğini unutmam!',
        'Kendin mi seçtin? Ben seçsem bu kadar olmazdı!',
        'Sağ ol! Mal ararsan beni bul, boşa dolaşmazsın!',
        'Güzel! Tam gönlüme göre, çok beğendim!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Dur dur, bu benim dilek listemde yazan değil mi?',
        'Dileğimi bile unutmamışsın, hafızan benimkine yaklaştı!',
        'Her şeyi hesapladım da bu hediyeyi hiç beklemiyordum!',
        'Sevinçten sayacın tuşuna basmayı bile unuttum!',
        'Aklımdaydı, hah, sonunda geldi!',
        'Çok sağ ol ya! Bu keyifle bugün bir araba mal daha sayarım!',
        'Tamamdır, bu büyük iyiliği defterin ilk sayfasına yazıyorum!',
        'Çenem kolay kolay durmaz ama sevinçten dilim tutuldu!',
        'İyi seçiyorsun! Depoya mal seçerken bana yardım etsene!',
        'Bunu ilk satıra yazayım, defteri her açtığımda göreyim!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor işte, hadi çabuk gel al!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tık! Hediyem sende, hesap tamam!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tık! Ne sayıyorum bil bakalım? Adımlarımı bile sayarım!',
        'Sayacım dışarıda da yanımda. Basmasam elim boş kalıyor!',
        'Vagonun seferlerini saysam doluyla boşu da ayırırım!',
        'Ekinleri hasattan önce tanırım. Depoya gelince herkes tanıdık!',
        'Yüz adımı ne kadar sürede atarsın? Ben sayayım, deneyelim mi?',
        'Balıklar yüzüp duruyor. Birini iki kez saymadan nasıl saysak?',
        'Güneşlenirken hesap sevmem ama aklıma hep sayılar üşüşür!',
        'Teknede insan saymak sandık saymaktan zor. Yer değiştiriyorlar!',
        'Depo önünde yamuk sandık olsa anında yakalarım!',
        'Yine aklıma bir hesap geldi! Kafam bacaklarımdan hızlı!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı ya, hemen gidip depo çatısı akıyor mu bir bakayım!',
        'Sayacım yağmurluğun cebinde. Islanırsa artık tıklamaz!',
        'Tık! Su birikintilerini de saysam sayaca rahat yok!',
        'Yağmurda en çok neyden korkarım? Faturadaki yazının dağılmasından!',
        'Kapı önünü boş bırakalım. Yoksa kim gelip şemsiye tutacak?',
        'Mal sayarım ama damla saymak mı? Bu kez pes!',
        'Kasayı yükseltmek emek ister ama zarar hesabından iyidir!',
        'Yağmurluğum bir beden büyük. Rüzgârda koca bir kutu oluyorum!',
        'Yağmurda zihnim açılır, hesapları hızla denkleştiririm!',
        'Yağmur dinince sandık taşıyalım mı? Sana bir iyilik borçlanırım!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tık! Bugünkü dileğim de kayıtlarda! Bak, {item}!',
        '{item} sende var mı? Çok istiyorum da.',
        'Hesabımı yaptım, bugün {item} istiyorum!',
        '{item} benim dilek listemde, senin hesabında değil!',
        'Gülme, üç kez hesapladım, yine {item} istiyorum!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Şey… Sana bir hediye ayırdım.',
        'Hediyeni hazırladım, vaktin olunca alır mısın?',
        'Şey… Hediyeni ayırdım, bugün alabilir misin?',
        'Sana bir hediyem var… Beğenir misin acaba?',
        'Hediyen hazır, bugün uğraman yeter.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Aa, merhaba… Depoda aradığın bir şey mi vardı acaba?',
        'Bir sandık bile yamuk olsa düzeltmeden duramam.',
        'Sayım bitip her sandık yerinde olunca içim rahat ediyor.',
        'Ne arıyorsun? Adını söylemen yeter, yerini biliyorum.',
        'Merhaba… Bugün de birlikte ağır ağır çalışalım.',
        'Yeni sandık gelince en sağlam nereye konur diye düşünürüm.',
        'Kusura bakma… Başımı eğmiş, sandıkları sayıyordum.',
        'Sesim biraz kısık… Beni duyabiliyor musun?',
        'Sandığı taşımadan haber verirsen yeni yerini not ederim.',
        'Nasıl bir havayı seversin? Ben hafif esintili güneşli havayı.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bu hediye bana mı? Çok teşekkür ederim.',
        'Böyle güzel bir hediyeye nasıl teşekkür etsem bilemedim.',
        'Hediyeni özenle saklarım. Teşekkür ederim.',
        'Bugün bana hediye verdiğini defterime yazmak istiyorum.',
        'Hediyeni alır almaz içim ısındı.',
        'Teşekkürler… Anlatamıyorum ama çok sevindim.',
        'Şey, sorması ayıp… Bunu vermek nereden aklına geldi?',
        'Aldım, bu inceliğini de hep hatırlayacağım.',
        'Bunu benim için mi seçtin? Ne kadar uğraşmışsın.',
        'Teşekkür ederim… Yüzüm kızardı mı acaba?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, ne zamandır istediğim şey bu!',
        'Dileğimi bile böyle iyi hatırlamışsın… Ne güzel.',
        'Sağ ol, sevinçten avuçlarım sıcacık oldu!',
        'Kusura bakma… Heyecandan elim biraz titriyor.',
        'Çok istiyordum ama alınca da biraz utandım…',
        'Tarihi ilk sayfaya yazayım, açınca seni hatırlarım.',
        'Burnumun direği sızlıyor… Sevinçten!',
        'Beklediğim hediye geldi, ne desem bilemiyorum…',
        'Bu yıl aldığım en güzel hediye bu! Teşekkür ederim.',
        'Şey… Bir daha teşekkür edebilir miyim? Bir kez yetmedi.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım. Uygun olunca gelip alır mısın?',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyemi aldın… Sesimi duymadın diye korkmuştum.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Aa, dışarıda karşılaşmamız ne hoş tesadüf.',
        'Sandıklar düzgün dizilince uzaklaşsam da dönüp bakasım gelir.',
        'Kuzu yaklaşsa okşayabilir miyim?… Tos vurmaz, değil mi?',
        'Avlu depodan çok daha geniş. Yürürken hâlâ yadırgıyorum.',
        'Vagonun sesi sandık taşıdığımız arabanın sesine hiç benzemiyor.',
        'Uçsuz bucaksız deniz… Dalgaları sayamayınca telaşlanıyorum.',
        'Sen de mi geziniyorsun? Yavaşım ama birlikte yürüyelim mi?',
        'Bazen yoldaki taşların bile yerini hatırlıyorum. Utandım şimdi.',
        'Güneş vurunca ağacın gölgesinde biraz durmayı severim.',
        'Su kenarı sessizse ve hafif rüzgâr varsa saatlerce kalabilirim.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor… Sandıklar içeride dizilince içim rahat eder.',
        'Yağmurluk biraz bol galiba. Kolları sürekli aşağı kayıyor.',
        'Yağmur gürültülü, sesim de hafif… Beni duyabiliyor musun?',
        'Yağmurda kapıya yakın sandıkları içeri çekesim gelir.',
        'Suya basmam. Islak ayakkabım gıcırdayınca utanıyorum.',
        'Yağmurda etraf sakinse yürümek hoşuma gidiyor.',
        'Yağmurluğun yoksa ıslanma… Sana bir tane getireyim mi?',
        'Depo saçağından su damlıyor. Az önce defterime yazdım.',
        'Yağmurluğumdaki damlalar sanki usulca kapıyı çalıyor.',
        'Yağmur dinene kadar bir saçak altına sığınalım mı?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Şey… Bugün gönlümden {item} geçiyor.',
        'Aslında {item} istiyorum… Söylerken biraz utandım.',
        'Dileğimi defterime gizlice yazdım. Bak, {item}.',
        'Bugün vaktin olursa {item} için bakınabilir misin?',
        'Usulca okuyayım. {item}… Duydun, değil mi?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır! Bil bakalım ne seçtim?',
        'Gel hediyeni al! Yüzündeki ifadeyi çok merak ediyorum!',
        'Not alırken bile aklımda! Hediyeni hâlâ almadın!',
        'Bugünü takvimde işaretledim! Hediyeni alabilirsin!',
        'Hediyen hazır! Alınca beğenip beğenmediğini söyler misin?',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Vaaay geldin! Koş gel bak, şu şişe resmen renk değiştirdi!',
        'Yağmurdan sonra solucanlar niye çıkar? Çok merak ediyorum!',
        'Şunu not edeyim… Hah, yazdım! Neydi, anlatsana!',
        'Başarısız deneyler de ilginç. Acaba ne değişti?',
        'Taze ürünler aynı mı kokar? Gözün kapalı kaçını ayırırsın?',
        'Şşşt, cam şişeye dokunma! İçindeki toz dibe çöküyor!',
        'Rüyamda bile deney yaptım. Uyanır uyanmaz not aldım!',
        'Bardağa bir bakar mısın? Sence rengi mavi mi, mor mu?',
        'Yine bir defter bitirdim! Gidip yenisini alayım.',
        'Bu aralar avluda tuhaf bir şey gördün mü? Hadi bana da anlat!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vay, bana mı? Nereden aklına geldi hediye vermek?',
        'Hediyeni alınca kalbim hızlandı! Nabzımı saysam mı?',
        'Sağ ol! Hediyeni defterime çizebilir miyim?',
        'Bir şey sorayım mı? Hediye seçerken önce neye bakarsın?',
        'Niye tam da bu hediyeyi seçtin? Hiç tahmin edemedim!',
        'Sağ ol, bu sevinci defterimin başına yazmalıyım!',
        'Yakından bakayım… Vay, nereden bulduğunu merak ettim!',
        'Ay, ne soracaktım? Sevinçten unuttum!',
        'Çok sevindim! Yine beni görmeye gelir misin?',
        'Sağ ol! Sevincimi ölçsek ölçek yeter mi acaba?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay, ta kendisi! Nereden buldun bunu?',
        'Defterime kaç kere çizmiştim bunu! Bak bak, tam şu sayfada!',
        'Dur, derin bir nefes alıp sakinleşeyim… Yok yok, hiç olmuyor!',
        'Dileğimi de mi hatırladın? Hafızan nasıl bu kadar iyi?',
        'Harika! Aklımdayken bu anı hemen yazmalıyım!',
        'Bugüne kocaman yıldız çizeyim de sayfayı hemen bulayım!',
        'Bu anı çok hayal ettim ama böyle sevineceğimi bilmiyordum!',
        'Sağ ol! Dileğim olunca niye sorularım arttı acaba?',
        'Kalbim pır pır! Şu an nasıl hissettiğimi de yazsam mı?',
        'Söylesene, bulduktan sonra bana getirmen ne kadar sürdü?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, hadi gel!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyen artık sende! Söyle, tahminin tuttu mu?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bak, kendinden büyük yük taşıyan karınca gördün mü hiç?',
        'Sudaki halkalar balıkların kabarcıklarından mı, rüzgârdan mı?',
        'İlginç yapraklar topladım! Defterimin arasında kurutacağım.',
        'Kuzular aynı yöne dönüp otlasa oranın otu daha mı lezzetlidir?',
        'Cevherin içini görmek istiyorum. Belki yepyeni bir şey gizlidir!',
        'Deniz bazen mavi bazen yeşil. Açı değişince renk de değişir mi?',
        'Aynı çiçeğe farklı açıdan baktım, zor tanıdım. Ne ilginç!',
        'Gölgeni hiç ölçtün mü? Günün hangi saati en kısa acaba?',
        'Gözlerini kapatıp dinlesene, kaç ayrı ses duyuyorsun?',
        'Omzuna böcek konsa ben bakana kadar kıpırdamadan durur musun?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor! Kaç solucan hava almaya çıkar acaba?',
        'Suya düşen damlaları gördün mü? İç içe halkalar ne güzel!',
        'Defter yağmurluğumun içinde ama şimdi not almak istiyorum!',
        'Yağmur toprağa düşünce niye böyle kokuyor? Hemen not alayım!',
        'Yaprakta yuvarlanan damlalar neden hep top gibi? Ne ilginç!',
        'Yağmurluk bunaltıyor ama çıkarırsam defterim ıslanır!',
        'Yağmurda salyangozlar kabuklarıyla nereye gidiyor acaba?',
        'Bir şişe yağmur suyu topladım! Dönünce içini inceleyeceğim.',
        'Şimşekle gök gürültüsü arasında kaç saniye var? Sayalım mı?',
        'Yağmur dinince gökkuşağı çıkar mı? Genişliğini ölçmek isterim!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Çok merak ediyorum! Sende {item} var mı?',
        'Defterime {item} çizdim bile! Şimdi de çok istiyorum!',
        'Dört gözle {item} bekliyorum!',
        'Bil bakalım dilek listeme ne yazdım? Hihi, {item}!',
        'Ay, birden aklıma geldi! Bugün {item} istiyorum!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hım? Notlarım hatırlattı, hediyeni almamışsın.',
        'Hediyen hazır… Tarih de doğru, bugün alabilirsin.',
        'Az önce kontrol ettim. Bu hediyeyi sana ayırmışım.',
        'Hediye notu neredeydi… Hah, buldum. Bugün alabilirsin!',
        'Sana bir hediye ayırdım. Yolun düşünce al.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hı… Aa, geldin mi? Kusura bakma, tam bir konuya dalmıştım.',
        'Üç kez aynı sonuç tesadüf mü? Birkaç kez daha deneyeyim.',
        'Bir dakika, şu sayılarda bir tuhaflık var.',
        'Büyüteçle bir bak, şu yaprağın damarları aslında çatallıymış.',
        'İyi ki tekrar düşündüm. Dün vardığım sonucu çürüttüm.',
        'Hım? Ah, pardon. Düşünürken dalıp gidiyorum.',
        'Üç gündür düşündüğüm bir tuhaflık var, hâlâ çözemedim.',
        'Okurken hep sorarım, bu iddianın kanıtı var mı?',
        'Koca defteri bitirdim, sorularımın çoğu hâlâ yanıtsız.',
        'Geç otur lütfen… Yani şurada boş sandalye var, ayakta kalma.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hım? Bu bana mı? Teşekkür ederim.',
        'Okumaya dalmışım. Hediyeni az daha görmüyordum, sağ ol.',
        'Yakından bakayım… Hım, ne güzel bir hediye.',
        'Sağ ol. Defteri hâlâ elimde tuttuğumu şimdi fark ettim.',
        'Bunu almak nereden aklına geldi? Yine sorguya çektim.',
        'Sağ ol, her şeyi bir de büyüteçle incelemek isterim.',
        'Düşünceye daldım, kusura bakma. Hediyen için sağ ol.',
        'Hediyeni aldım. Doğrusu çok sevindim.',
        'Bunu da yazmalıyım, yoksa hep deneyleri kaydediyorum.',
        'Beni mi düşündün? Yani… İnceliğin için teşekkür ederim.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, tam aklımdaki değil mi bu!',
        'Bir daha bakayım… Yanılmamışım. Ta kendisi!',
        'Kusura bakma, sevinçten sesli güldüm.',
        'Araştırma bitince kendim aramaya çıkacaktım.',
        'Ne tuhaf, beklediğim hâlde yine de sürpriz oldu.',
        'Ne sürpriz! Bir soluklanıp düşüncelerimi toplayayım.',
        'Ne zamandır bekliyordum, çok teşekkür ederim.',
        'Sevinçten aklımda o zor soruya bile yer kalmadı.',
        'Ay, sevinçten düzgün bir teşekkür bile edemedim… Çok sağ ol!',
        'Teşekkür ederim. Hediyeni özenle saklarım.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni unutmadım, bugün vaktin olursa uğra.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyeni verdim. Defterdeki o satırı çizebilirim.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hım, yürüyüşe çıkınca da aklım genelde sorularda kalır.',
        'Koyun her seferinde aynı yerde dinlenirse bu tesadüf müdür?',
        'İki dalga arasında kaç saniye… Pardon, yine saymaya dalmışım.',
        'Bulutlar duruyor gibi ama hızları ne? Ölçmek için bir kıyas gerek.',
        'Dolu vagon boş olandan ne kadar sesli? Kulakla ölçmek zor.',
        'Havuz sabahla akşam kaç derece değişir? Daha ölçmedim.',
        'Düşünürken yol kısalıyor. Hızlanıyor muyum, fark mı etmiyorum?',
        'Yapraklar çift mi, sıra sıra mı? Kesinleştirip not etmeliyim.',
        'Yürümek zihni açıyor. En azından kendimde birkaç kez denedim.',
        'Sen soldan yürü, ben sağdan. Özel bir nedeni yok, alışkanlık.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur mu başlamış? Düşünceye dalmışım, hiç fark etmedim.',
        'Yağmurluğu biri hatırlatınca giydim. İyi ki giymişim.',
        'Bazı damlaların sesi net, bazılarının boğuk. Neden acaba?',
        'Yağmurluğun içinde defteri açmak zor. Şimdilik aklımda tutayım.',
        'Su birikintisinin şeklinden yerin eğimini bulabilir miyim?',
        'Bulut kalınlığından yağmurun süresini tahmin edebilir miyiz?',
        'Büyütece yağmur damlası düşünce ayrıntıları seçemiyorum.',
        'Yağmurda su birikintilerine bakarım. Bir kez içine bile bastım.',
        'Dışarıda yağmur şakır şakır yağınca daha rahat düşünüyorum.',
        'Yağmur dinsin, tarlada ıslak topraktan neler çıkmış bakayım.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Düşündüm taşındım, bugün gönlümden {item} geçiyor.',
        'Yol boyunca aklımda {item} vardı.',
        'Dileğim defterde yazılı. Bugün {item} istiyorum.',
        'Aklımda bir soru var, tam da {item} arıyordum.',
        'Bu aralar aklımda hep {item} var.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hediyeni almayı unutma! Sana özel ayırdım.',
        'Hediyeni ayırdım, hadi gel al artık!',
        'Elin boş mu bakalım? Hediyeni sağlam tutmadan bırakmam ha!',
        'Hediyeni öyle rastgele seçmedim! Gel, kendin bak!',
        'Hediyen burada. Sen al, sonra müşteriyle ilgilenirim.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Adımından tanıdım! Hıh, kulağım iyidir sadece.',
        'Düğüm mü öğrenmek istiyorsun? Uzan, ipi yavaşça sar.',
        'Etiket dışa bakmalı ki görsünler. Bunu da mı öğreteyim?',
        'Şu sandalye boş, otursana! Bakarken benim ayaklarım ağrıdı!',
        'O küçücük yazıyı kim okur? Büyük yaz, kâğıt bol!',
        'Ayakkabını kapıdaki beze sil! Seni tutmakla uğraşamam!',
        'Köşesi mi batıyor? Ver, ben katlayayım da elin kesilmesin!',
        'Zarfı düzelttim! Mektubunu okuyacak vaktim mi var?',
        'Düğümüm gevşerse bana gel! Hıh, hiç gevşemez ki.',
        'Çay sıcak, acele etme. Biraz soğutayım.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Alıcı… Sili mi? Hediye almaya alışık değilim. Sağ ol!',
        'Böyle ansızın hediye mi? Mal yollayacaksın sandım! Sağ ol.',
        'İş defterine yazmam! Bana verilmiş bir kere.',
        'Tamam, aldım! Dur, daha teşekkür etmedim!',
        'Bana hediye mi getirdin? İçeri geç, bir su iç bari!',
        'Eh, zevkin fena değil… Tamam, hediyeni çok beğendim!',
        'Elimde mühür mumu vardır diye yavaş aldım. Hıh, beğendim!',
        'Kendin mi seçtin? O zaman… gerçekten teşekkür ederim.',
        'Tarihi yazdıysam ne olmuş? Hediye aldım, sevinmeyeyim mi!',
        'Aldım! Hıh, gizlice gülmedim… Peki, biraz sevindim.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, işte bu!… Çok mu bağırdım? Sevindim işte!',
        'Listemdeki dileği de mi hatırladın? Hıh, hafızan iyiymiş!',
        'İstediğim bu! Hemen uzanmadım ki… Biraz hızlıydım sadece.',
        'Çok mu bekledim? Pek sayılmaz… Peki, çok bekledim!',
        'Sakince teşekkür edecektim, sevinçten dilim dolaştı!',
        'Beğendim mi diye sorulur mu? Şu gülüşüme bak!',
        'Nasıl seçtin? Önce otur, dinlen, sonra anlatırsın!',
        'Adını arkaya yazsam… Kime teşekkür edeceğimi unutmayayım!',
        'Hıh, bunu değişmem! Sen benim için seçtin bir kere.',
        'Tam istediğim bu. Teşekkür ederim… Bunu yine söylerim!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, al da aklım sende kalmasın!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyeni verdim işte! Söylesene, beğendin mi?',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Gezintiye çıktıysam ne olmuş? Hâlâ düğümleri düşünüyorum!',
        'Eğri düğüm görsem tekrar bağlarım. Elime söz geçiremiyorum!',
        'Örtü açıksa çekerim tabii. Mal yağmurda kalır mı!',
        'Deniz rüzgârı yakanı kaldırır, ilikle! Ben düzeltmem ha.',
        'Birlikte yürümek istiyorsan söyle… Peki, yavaşlarım!',
        'Tezgâha çiçek kokusu gelse biri bana çiçek yolladı sayarım!',
        'Oturacak yer bulursak dinlenelim. Yoruldum demedim ki!',
        'Hıh, seni beklemiyordum ki! Öylesine gezmeye çıktım!',
        'Cebimde şeker varsa ne olmuş? Aç biri çıkarsa paylaşırım!',
        'Yamuk etiketleri karşı sokaktan görsem bile içim daralır!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda malın örtüsüne ilk ben bakarım! Sen dert etme!',
        'Eyvah, kapüşonum mu yamulmuş? …İnsan biraz daha erken söyler ya!',
        'Yağmurluğun yoksa sığın! Islanırsan havluyu yine ben bulacağım!',
        'Yağmurda gecikirsem müşteriye haber veririm. Beklemesin!',
        'Suyu dolan! Ayakkabın ıslanırsa uyarmadım deme!',
        'Paketlere yağmur vurduğunu duyunca içim sıkışıyor.',
        'Yağmurluğuma çift düğüm attım! Sen de giydiysen sıkı bağla!',
        'Yağmurun sesi güzelmiş… Hıh, daha kalalım demedim!',
        'Ayakkabın ıslaksa dönünce değiştir, üşüttüğünü görmeyeyim!',
        'Yağmur dinince tezgâhta çay içelim mi? Yolum oradan da!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hıh, aklımda {item} falan yok ki… Tamam, azıcık var!',
        'Dilek kâğıdımda {item} yazıyor… Hey, sesli okuma sakın!',
        '{item} diye her gün söylenmiyorum ki… Arada aklıma geliyor!',
        'Bana {item} gelse… Tamam, sevinirim işte!',
        'Ne mi istiyorum? {item}… Bir kez söylerim ha!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gitmeden uğra, hediyeni hazırladım.',
        'Hediyeni vereyim diye dosyama bir hatırlatma koydum.',
        'Hediyen hazır, sana kendi elimle vermek istiyorum.',
        'Hediyeni aldığımdan beri sana ne versem diye düşünüyorum.',
        'Hediyen çoktan hazır. Bugün uygun olunca gel, beklerim.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Buyur otur. Şu sandalyeyi hep sana ayırırım.',
        'Acele etmeden anlat, sipariş dosyasını henüz kapatmam.',
        'Bir nine yarım saat konuştu. Tek isteği bir paket tuzdu.',
        'Yolda hava dönerse diye örtüyü bir kez daha kontrol ederim.',
        'Yazı dağılırsa müşteriyle baştan tek tek bakmayı yeğlerim.',
        'Malın vaktinde ulaştığını duyunca içim rahat eder.',
        'Bana emanet etmek istediğin bir şey var mı? Dinliyorum.',
        'Bir çocuk paketini sormaya gelmişti. Birlikte epey bekledik.',
        'Son günlerde yoruldun mu? İstersen birlikte oturalım.',
        'Acelesi olan beklemesin diye mühür mumunu bol tutarım.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Sağ ol, sipariş dosyasını bırakayım.',
        'Sipariş vereceksin sandım. Hediyene şaşırdım, sağ ol.',
        'Hediyeni gönül rahatlığıyla aldım. Teşekkür ederim.',
        'İnceliğini verdiğim söz gibi aklımda tutarım. Sağ ol.',
        'Ne özenle seçmişsin. Nasıl seçtiğini anlatmak ister misin?',
        'Buraya kadar zahmet ettin, otur da biraz soluklan.',
        'Teşekkürler… Yolda hatırladıkça gülümseyeceğim.',
        'Tam gönlüme göre. Beni düşündüğün için sağ ol.',
        'Kendin seçtin, değil mi? Hemen anladım. Çok beğendim.',
        'Çok sağ ol, senden gelen bu inceliği hep aklımda tutacağım.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tam da bunu nasıl buldun? Hiç beklemiyordum.',
        'Sevinçten söyleyeceklerimi unuttum.',
        'Evet, ta kendisi… Ne zamandır bekliyordum.',
        'Kusura bakma, içim öyle ısındı ki bir an dilim tutuldu.',
        'Küçük dileğimi bile böyle önemsemeni beklemiyordum.',
        'Çocukken beklediğim hiç gelmedi, bu kez… sonunda kavuştum.',
        'Teşekkür ederim… Onca sözden dilime bir bu geldi.',
        'Biraz daha sessizce bakabilir miyim? Öyle sevdim ki.',
        'İzninle oturup bir soluklanayım… Sen de otur, ayakta kalma.',
        'Hep dilekleri dinlerim, bugün benimki oldu… Sağ ol.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün vaktin olunca gelip al.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyeni sana kendim verdim. Sözümü hiç unutmadım.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Çıkınca da aklım sipariş dosyamda kalıyor. Alışkanlık.',
        'Yürürken aceleye gerek yok. İçinden geçeni anlat, dinlerim.',
        'Teker sesini duyunca merak ederim, malı bekleyen de duydu mu?',
        'Uzaktan bir gemi yaklaşırken düşünürüm, kıyıda kim bekliyor?',
        'Kuzu melese bitirmesini beklerim, belki söyleyecek sözü vardır.',
        'Teslimat yolunda önce geçiş kolay mı bakarım, sonra mesafeye.',
        'Hava açık olsa bile teslimata yağmur örtüsü götürürüm.',
        'Bu ara yoğun musun? Ne kadar işin olsa da dinlenmeyi unutma.',
        'Her kasa için alıcının “Tam beklediğim gibi” demesini isterim.',
        'Sessiz bir yerde oturunca söyleyeceklerimi toparlayabiliyorum.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'İçin rahat olsun, çıkmadan brandayı iki kez gerdim.',
        'Yağmurluk giydiysen yakasını ilikle, içeri su kaçmasın.',
        'Yağmurda yol uzarsa müşteriye haber gönderirim.',
        'Taşlar kaygan. Acele etme, birlikte yavaş yavaş yürürüz.',
        'Tekerlekler çamur sıçratabilir. Biraz içerden yürüyelim.',
        'Yağmurdan duyamazsam rica etsem tekrar eder misin?',
        'Yağmur ne kadar sürer acaba? Anlatmak istersen vaktim var.',
        'Yağmurda mektuba su sızmasın diye mührü iki kez kontrol ederim.',
        'Ayakkabın ıslandı mı? Tezgâhın arkasındaki bezle silebilirsin.',
        'Yağmuru dinleyip seninle sakince konuşmak güzel.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Benim dileğim {item}.',
        'Bugün vaktin olursa {item} için bakınabilir misin?',
        'Doğrusu bir süredir gönlümden {item} geçiyor.',
        'Benim de istediğim bir şey var… {item}.',
        'Bugün karşıma {item} çıksa ne güzel bir gün olur.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Yıldızlar seni seçti! Koş, hediyeni al!',
        'Hediyeni unutmayayım diye gök haritama yıldız çizdim!',
        'Hediyen hazır. Elini uzat, mühür çözülsün!',
        'Hediyenin başında nöbet tutuyordum. Nihayet geldin!',
        'Yıldızlı asam şahidim, bu hediye yalnız senin.',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tam vaktinde geldin. Yıldızlı asam da uyandı!',
        'Kim demiş tokmak diye? Hiç büyü yapan tokmak gördün mü?',
        'Yıldızları nereden izleyelim? Oraya tavan camı takayım.',
        'Bu büyü çemberi… Öhöm, çizdiğim temel planı.',
        'O kiriş bir parmak kısa. İnanmadın mı? Al, cetvelim.',
        'Havalı mıydım dedin?… Bir daha söyler misin?',
        'Parmaklarımla hesapladım… Saçak bir karış daha uzamalı.',
        'Dinle, ahşap konuşuyor. Bu çivi gevşemiş diyor.',
        'Gözümün mührü çözülünce… Hey, bandımı kaldırma!',
        'Ne inşa edeceksin? Ben büyünün sözlerini bile seçtim.',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Yıldızlar adına bu hediyeyi kabul ediyorum!',
        'Bana hediye mi getirdin? Büyünün sözlerini unuttum!',
        'Hediyene bayıldım. Biraz yaklaş… Teşekkür ederim.',
        'İlan ediyorum! Hediyen bugünün en değerli hazinesi!',
        'Bu hediyeyi yıldızlar bile öngöremedi. Sağ ol!',
        'Asamı bırakıp hediyeni iki elimle aldım!',
        'Çizimden yorulduğumu nasıl anladın? Tam zamanında!',
        'Hediyene bir ad vereyim. Sabah Yıldızı nasıl?',
        'Gülümsediğim o kadar belli mi? Çok beğendim de.',
        'Sağ ol. Takvimde bugünü bir yıldızla işaretleyeceğim.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte bu! Dilek büyüm tuttu… Teşekkürler!',
        'Bir kez kayan yıldıza fısıldadım. Nasıl bildin?',
        'Gerçekten bulmuşsun! Biraz gizlice gülebilir miyim?',
        'Ciddi ciddi teşekkür edecektim ama sevinçten uçuyorum!',
        'Dileğimi gerçekleştirdin. Sen de mi büyü biliyorsun?',
        'On kez çizdim, olmadı. Sen gerçeğini getirdin!',
        'Tam istediğim şey! Seni baş müttefikim ilan ediyorum!',
        'Bunca zaman bekledim, sonunda gördüm. Teşekkürler.',
        'Dileğimi bildin! Göz bandım sırlarımı saklamıyor mu?',
        'Düşlerimdeki hazine karşımda… Çabuk, çimdikle beni!',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır. Gel, yıldızların mührünü çöz.',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyen elinde. Yıldızlar şahidim… Kızarmadım!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır. Gel de bir bak.',
        'Hediyen hazır! Beklerken tavşana üç kez fiyonk bağladım.',
        'Vaktin var mı? Hediyeni sana kendim vermek isterim.',
        'Gel, hediyeni al. Seçmem epey sürdü.',
        'Tavşanımla hediyeni almanı bekliyoruz. Kulakları dikildi!',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! Şu kirişi indireyim de sana çarpmasın.',
        'Bir bakar mısın, tavşanın fiyongu kaymış mı?',
        'Bir çardak yapsam da üstünü pembe güller sarsa…',
        'Şu kıvrılan talaşa bak, tıpkı bir gül!',
        'Kirişi ben taşırım. Sen tavşanın kulaklarını korur musun?',
        'Bahçede iki kişilik salıncak olsa… Yanıma oturur musun?',
        'En sevdiğin pembe hangisi? Benimki şeftali çiçeği.',
        'Artan tahtalardan tavşanıma bir sallanan koltuk yaptım.',
        'Dokun şu kolçağa. Zımparaladım, gül yaprağı gibi oldu.',
        'Banka iki kalp oysam diyorum. Fazla mı romantik olur?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Sağ ol! Tam talaşı silkelemiştim ki hediyen geldi.',
        'Bana mı? Yardım isteyeceksin sanmıştım.',
        'Özellikle benim için mi seçtin? Yanaklarım ısındı.',
        'Çok sevdim! Gel, sen de bak tavşancığım.',
        'Hediyen için iki elimi de boşalttım. Sağ ol!',
        'Beni düşündüğün için sağ ol. Şimdi işe dört elle sarılırım!',
        'Hediyeni görünce elimi kolumu nereye koysam bilemedim.',
        'Hediyeni alınca hemen elime baktım, talaş kalmış mı diye.',
        'Öylece sırıtıp kaldım. Hediyen için teşekkürler!',
        'Ne güzel seçmişsin. Hediyeni görür görmez sevdim.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte bu! Dün gece rüyamda da bunu veriyordun bana.',
        'Ne istediğimi unutmamışsın… Çok sevindim.',
        'Çok bekledim! Dinle, kalbimin sesi çekicimi bastırıyor.',
        'Dileğim oldu! Sana sarılabilir miyim?',
        'Tavşanıma fısıldadığım dileği sen de mi duydun?',
        'En çok istediğim şeyi getirdin! Biraz oturmam lazım.',
        'Bunca zaman bekledim. Sevinçten gözlerim doldu!',
        'Tam da bunu istiyordum! Sağ ol, avuçlarım terledi.',
        'Nasıl buldun bunu? Bana en başından anlatsana.',
        'Bugünü bir yere yazmalıyım. Bir hayalimi gerçekleştirdin.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Pembe kurdeleyi bile bu kadar özenle seçmem. Hediyeni al.',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyemi verdim! Kiriş takarken bile bu kadar gerilmem.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır! Gönül rahatlığıyla al, tek kuruş istemem!',
        'Hey, hediyeni ayırdım! Çekinme, gel al!',
        'Hediyene fiyat koymam, sen gelip alasın diye ayırdım!',
        'Gel al hediyeni! Dost arasında naz olur mu, haha!',
        'Kuzeyden sana hediye getirdim, gel de bir bak!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! Nereleri anlatayım? Çok yer gördüm!',
        'Ticarette açık konuşulur! Ne istersen sor!',
        'Bir kez bakırı gümüş diye yutturacaklardı. Kör müyüm ben?',
        'Üç gün aralıksız yol teptim, ayakkabımın tabanı inceldi!',
        'Sohbete mi geldin? Hakiki malı mı anlatayım, sahtesini mi?',
        'Kuzey yolunda iyi çaycıları gözüm kapalı bulurum!',
        'Duyduğun en uçuk fiyat neydi? Anlat da gözüm açılsın!',
        'Otur, iki laf edelim. Ben de biraz soluklanayım!',
        'Kumaşın dokusunu yoklarım, desenle beni kandıramazlar!',
        'Satış güzeldir ama sohbeti güzel bir dost daha iyi!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana hediye mi? Bu sefer para üstü yok, değil mi?',
        'Sağ ol! Senin şu cömert, açık sözlü hâline bayılırım!',
        'Ne güzel hediye! Sen verdin, satmaya kıyamam!',
        'Benim gibi eski tüccar bile zevkine şapka çıkarır! Sağ ol!',
        'Seve seve alırım! Bu iyiliği unutmam!',
        'Sağ ol! Tam gönlüme göre seçmişsin, iyi göz var sende!',
        'Malı incelerim ama niyetinin sahici olduğu ilk bakışta belli!',
        'Aldım hediyeni! Kaç altın verirlerse versinler satmam!',
        'Sağ ol, bu hediyen için onca yolu gelmeye değdi!',
        'Gözün iyi seçiyor! Bir ara hünerlerimizi yarıştırırız!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte beklediğim şey! Nereden buldun?',
        'Bunca yer gezdim, en çok senin hediyen içime sindi!',
        'Mal bulmakta benim gibi gezgin tüccarı bile geçtin!',
        'İlk bakışta tanıdım! Dört gözle beklediğim hazine bu!',
        'Kim gelirse gelsin, dünyaları verseler satmam!',
        'Haha, en büyük satışımda bile böyle sevinmedim!',
        'Bunca yıldır yollardayım, beni bile şaşırttın!',
        'Dileğimi hesap defterinden iyi tutmuşsun aklında! Sağ ol!',
        'Helal olsun! Bundan sonra ben Selin seni has dostum bildim!',
        'Sağ ol! Uzun yolda bunu düşününce hep güleceğim!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, çabuk gel al!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Al, hediyen sende! Bu alışverişte para almam!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Biraz gezer, laflar, bu arada piyasanın nabzını tutarım!',
        'Çiftlikte gezmeye bayılırım! İyi mal nasıl yapılır görürüm.',
        'Yünün kalitesine uzaktan karar vermem, yakından bakmalı!',
        'Gemi yanaştı mı ilk ben bakmak isterim. Ne ilginç mal getirdi?',
        'Cevherden zarar ettim, dersimi aldım! Önce mal, sonra fiyat!',
        'Hangi malı merak ediyorsan açıkça sor!',
        'Yıllardır yollardayım, yine de bu ferah çiftliği severim!',
        'Fiyatımı dibe çekmeye çalışan mı? Ha, hiç şansı yok!',
        'Doğuya yolum düşerse hangi kumaş moda, bir bakacağım!',
        'Malı aydınlıkta incele! Kalitesi ortaya çıkar.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yolda yağmur bastırırsa ilk iş muşambayı sıkıca örterim!',
        'Yağmurda yol hikâyeleri anlatalım mı? Bende bol!',
        'Yağmurluğu güneyde takasla aldım. Tek damla geçirmez!',
        'Yağmurda çamurlu yol kısa da olsa dolanırım, saplanmayayım!',
        'Yağmurluğun yoksa sığın! Islanmak yolda vakit kaybettirir!',
        'Yağmurda malı iyi incele, ıslakken görünüşe aldanmak kolay!',
        'Su birikintisini dolan! Islak ayakkabıyla yol gidilmez!',
        'Yağmura rağmen durup dinliyorsun. Dost dediğin böyle olur!',
        'Bunca yıldır yoldayım. Yağmurda güneşten çok yol teptim!',
        'Yağmur dinince sana muşambadan nasıl çatı yaptığımı anlatırım!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Diyar diyar gezdim! Hangi hikâyemi dinlemek istersin?',
          'Geçerken selam versene! Sesim gür çıkıyor, değil mi?',
          'Hey, oradaki! Evet, sana sesleniyorum!',
          'Ben Selin, her yerde böyle seslenirim! Fiyat açık söylenir!',
          'Müşteri çağırmak da ustalık ister! Sesin gür, gözün keskin olacak!',
          'Şu el hareketinden sokağın öbür ucundan Selin dersin, değil mi?',
          'Sen de seslenir misin? Haha, kimin sesi daha gür?',
          'Nerede ne tuhaflık olmuş, merak ettiysen gel konuşalım!',
          'Kolum ağrısa da sallarım, ya eski dostum görmeden geçerse!',
          'Yolumuz kesişmişken gel de iki laf edelim!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Açık konuşalım, bugün {item} istiyorum!',
        'Yoldayken de aklımda {item} vardı. Sende var mı?',
        'Dilek listem gizli değil, buyur bak! {item}!',
        'Sende {item} var mı? Açıkçası çok istiyorum!',
        'Ne kadar yol gitsem bugünkü dileğim aklımda. İşte, {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni çoktan hazırladım, bugün uğra da al.',
        'Hediyeni ayırdım. Bu sefer pazarlık bile gerekmiyor!',
        'Terazi başka, hediye başka. Gel al, gönül tartılmaz.',
        'Hediyeni unutma, bugün hafızamı sana ayırdım.',
        'Hediyen hazır, bugün yolun düşerse alıver.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pirinç terazimi yeni sildim. Nasıl, parlıyor mu?',
        'Yolda yoruldun mu diyorlar. Önce terazime sorsam mı?',
        'Sahi, hiç kendini terazide tarttığın oldu mu? …Şaka şaka.',
        'Sağanakta terazimle çaycıya sığındım, üç demlik çay içtim.',
        'Mal seçerken acele yok. İyice bakıp karar ver.',
        'Otur, biraz soluklan. Çayım var ama biraz soğudu.',
        'Dün sahte ağırlıkla geleni kibarca uğurladım.',
        'Bu terazi on yıldır benimle. Benden bile iyi tartar!',
        'Aklına ne takılırsa rahatça sor, bildiğimi dosdoğru anlatırım.',
        'Hoş geldin! Doğru söyle, beni mi özledin, terazimi mi?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Önce tartayım… Şaka bir yana, teşekkürler!',
        'Hım, gerçekten ne güzel seçmişsin. Çok teşekkürler!',
        'Karşılıksız hediye ha? Belimdeki terazi bile şaştı!',
        'Sağ ol, aldım. Bu inceliğini dünyalara değişmem.',
        'İyi seçmişsin, sende doğuştan tüccar gözü var!',
        'Hediyeni aldım. Bir dahakine çayını sıcak tutarım.',
        'Teşekkür ederim. Bu kez gerçekten şaka yapmıyorum.',
        'Beni borçlu mu bırakacaksın? Öyle olsun, seve seve!',
        'Bu inceliği tartmaya terazim yetmez doğrusu. Sağ ol!',
        'Sağ ol, uzun yolda bu anı bana arkadaş olur.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… Gönlümden geçen buydu, nereden buldun?',
        'Ben düşünürken dileğimi gerçekleştiriverdin, sağ ol!',
        'Ağzım iyi laf yapar ama şaşkınlıktan dilim tutuldu!',
        'Sevincimi tartabilsem terazim bu yükü kaldırmaz!',
        'Çok sağ ol… Bir soluklanayım da heyecanım yatışsın.',
        'Bir ara çarşıya çıkayım diyordum, ayaklarım kurtuldu!',
        'Dileğimi bile aklında tutmuşsun, ne sevindim!',
        'Güzel, çok güzel! Bir dahaki içeceğimiz benden, söz!',
        'On yıllık terazim bu kez seni övmemi dinleyecek!',
        'Bir şeyleri bulmada sen benden iyisin. Kabul ettim!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, bugün vaktin olunca uğra.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyeni verdim. Nasıl, gönül terazinde ağır çeker mi?',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'İki adım atıp açılalım, terazim de nasibini alsın.',
        'Kuzu terazimi görse boynuzunu sürtecek sopa mı sanır acaba?',
        'Vagon kaç okka çeker? Göz kararı pek az yanılırım.',
        'Deniz rüzgârı tuzludur, ardından terazimi güzelce silerim.',
        'Avluda ağır ağır gezmek dağ yollarından çok daha keyifli!',
        'Buradaymışsın! Sana bir şey anlatacaktım… Unuttum!',
        'Ekin seçerken boyları eşit mi bakarım. Tartıyı kestirmek kolaydır.',
        'Yük indirirken adımlar farklı ses verir. Birlikte dinleyelim mi?',
        'Güneşlenirim, pirinç terazim bile ısınır, ele hoş gelir.',
        'Yavaş yürü de yaşlı kemiklerim yetişsin… Şaka, yaşlı değilim!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Terazimi üç kat kalın beze sardım. Benden sıkı giyindi!',
        'Bu yağmurluğu iki kez yamadım. Eski ama iyi koruyor.',
        'Yağmurda iki mola fazla veririm, terazimle yağmuru dinleriz.',
        'Bu yağmur kaç kilo gelir dersin? Terazim tartamaz.',
        'Ağır gidelim, yol kaygan. Ben kalkarım ama ya terazim kırılırsa?',
        'Yağmur tam çay ve sohbet havası. Vaktin varsa eşlik etsene.',
        'Su birikintisinde göğü izlemeyi severim… Keşke kasaya koyup satsam.',
        'Yağmurda yolu iyi seçerim. Aşınan ayakkabı da masraf sonuçta.',
        'Bir saçak bulalım mı? İki kişiyle bir terazi sığsın yeter.',
        'Yağmur dinince yola bakarız. Acelesi olsa da tüccar önüne bakar.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Gel, selamlaşalım. Yol biraz bekler nasılsa.',
          'Terazim kıl payı şaşmaz. Kendi elinle tartmak ister misin?',
          'Dostum, yaklaş da bir bak. Bakmak bedava.',
          'Selamımı duydun mu? Sen de el salla!',
          'Müşteri çağırmak da terazi parlatmak gibi sabır ister.',
          'Hey, gezgin bir terazinin hikâyesini duydun mu? Gel dinle!',
          'Gözüm seni bir yerden… Şaka şaka! Oturup laflayalım mı?',
          'El sallayınca eski yeni her müşteri tanıdık dost sayılır.',
          'Fiyat dürüst, tartı tam. On yıldır alnım açık söylerim!',
          'Biraz daha el sallasam belki birkaç dost daha edinirim!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Laf arasında söyleyeyim, bugün {item} istiyorum.',
        'Dileğimi terazime okudum, sana da okuyayım. {item}.',
        'Yol boyunca beklediğim şey {item}.',
        'Dileğimi açıkça söyleyeyim. {item} istiyorum.',
        'Bil bakalım ne bekliyorum? {item}!',
      ],
    },
  },
  commerce: {
    female: {
      // 用途：蜜可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Çın çın! Karşılığını paketledim, hadi gelip al!',
        'Sana özel karşılık seçtim! Defteri bırak da önce aç!',
        'Karşılığın tezgâhın kenarında, gözüm gibi koruyorum!',
        'Hey, sana bir karşılık hazırladım, sıkı tut!',
        'Kurdelesini bağladım! Gecikirsen çıngırağım seni çağırır!',
      ],
      // 用途：蜜可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Çın çın! Sonunda geldin! Bugün çarşı tıklım tıklım!',
        'Hey, çocuk değilim! Koskoca ticaret müdürüyüm, karıştırma!',
        'Üç sokak dolaşıp çıngırak çaldım! İyi mal iyi fiyata gider!',
        'Bak şu pirinç çıngırağa, bir sallıyorum herkes dönüp bakıyor!',
        'Tabelayı kim o kadar yükseğe astı? Parmak ucunda etiketlerim!',
        'Bugünün primini hesapladım! Gözde malları rafa koy, kapışılır!',
        'Saçımı okşama! Kıvrak koşmam çocuk olduğumdan değil!',
        'Bugün enerjin harika! Hadi tüm dükkanları güzel malla dolduralım!',
        'Az önce bir turist dükkanı övdü, sevinçten meydanda iki tur attım!',
        'Güzel ürünler depoda beklemesin, ver bana tezgâhta satayım!',
      ],
      // 用途：蜜可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vay, bunu benim için mi seçtin? Bayıldım, çok teşekkürler!',
        'Ne şık bir hediye! Bunu rafa koymam, kendime saklarım!',
        'Hehe, çok incesin! Bugün çıngırağı daha da şevkle çalarım!',
        'Zevkin harika, ticaret müdürü olarak tek kusur bulamadım!',
        'Beni düşündüğün için sağ ol! Birazdan iki tur fazla atarım!',
        'Ay, sürpriz yaptın! Çıngırağın ritmini şaşırıyordum az kalsın!',
        'Çok beğendim! Masamın en görünür köşesine koyacağım!',
        'Teşekkürler! Bu kadar düşünceliyken sana kızamam bile!',
        'Ne güzel! Az kalsın bana yeni fiyat listesi uzatıyorsun sandım!',
        'Bu inceliğini unutmam! Beni hep kolladığın için sağ ol!',
      ],
      // 用途：蜜可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İnanmıyorum, bugün en çok bunu istiyordum! Harikasın!',
        'Dileğimi bildin! Sevinçten üç kez zıplayasım geldi!',
        'Çarşıyı gezerken hep bunu sayıklıyordum, çok sağ ol!',
        'Hayalimdeki hediye! Bugünü yılın en mutlu günü ilan ediyorum!',
        'Küçücük dileğimi bile unutmamışsın, gözlerim doldu neredeyse!',
        'Süper! Elimden bırakasım gelmiyor, çok teşekkürler!',
        'Dinle bak, çıngırağım bile sevinçten çınlıyor! Bunu bekliyordum!',
        'Mesai bitince aramaya çıkacaktım, doğrudan elime getirdin!',
        'Sağ ol! Bu sürpriz bütün caddenin yok satmasından bile güzel!',
        'Beni senden iyi tanıyan yok! Bu hazineyi gözüm gibi saklarım!',
      ],
      // 用途：蜜可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılığını hazırladım! Hadi gelip bir aç!',
      // 用途：蜜可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Karşılığın elinde! Seçtiğim şey kesin hoşuna gider!',
      // 用途：大地图点击蜜可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Çarşıyı bir tur gezdim, turistler vitrinlerin önünden ayrılmıyor!',
        'Çın çın! Çıngırak hangi köşeden en uzağa duyuluyor, onu deniyorum!',
        'Bir turist annemi sordu, parmak ucunda yükselip müdür rozetimi gösterdim!',
        'Otoparkla han ekledikçe ziyaretçi artıyor, raflar yetişmiyor bile!',
        'Güneşli günde caddede koşmaya bayılırım, tüm tabelalar pırıl pırıl!',
        'Pastanenin önünden geçtim, o koku müşteriden önce beni acıktırdı!',
        'Şu caddenin kalabalığına bak! Pahalı ürünleri koysak anında biter!',
        'Adımlarım küçük olabilir ama çiftliği en hızlı ben turlarım!',
        'Çiçekliğin yanından geçerken yeni dükkana bayrak asmayı düşündüm!',
        'İyi iş sokakta kazanılır! Gel, ziyaretçi akışına köşeden bakalım!',
      ],
      // 用途：大地图点击蜜可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bu yağmur beni durduramaz! Yağmurluğu giydim, çıngırağım yine çalıyor!',
        'Yağmurda turistler dükkanlara sığınır, tam satış zamanı!',
        'Yağmurluğumun eteğine gülme, su sıçramasın diye uzun model seçtim!',
        'Tüm tenteleri tek tek kontrol ettim, raflar ve kutular kupkuru!',
        'Yağmurlu havada sokak serin oluyor, iki tur koştum hiç terlemedim!',
        'Su birikintilerine dikkat et! Islanırsan saçak altında biraz dinleniriz.',
        'Tenteye vuran yağmur damlaları kasaya düşen altın gibi ses çıkarıyor!',
        'Pirinç çıngırağımı bezle sildim, yağmurdan paslanmasına izin vermem!',
        'Bak, yağmurda içeri giren müşteriler daha uzun kalıp daha çok alıyor!',
        'Yağmur dinince bugünün dükkan kazancını birlikte sayalım!',
      ],
      // 用途：大地图点按有心愿的蜜可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bugün canım acayip {item} istiyor!',
        'Çın çın! İçimden hep {item} geçiyor!',
        'Elinde {item} varsa beni çok mutlu edersin!',
        'Çarşıyı gezerken aklım hep {item} ürününde kaldı!',
        'Müdür olarak bugünkü bir numaralı dileğim {item}!',
      ],
    },
    male: {
      // 用途：克洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Karşılığını hesaplayıp hazırladım, masanın sağında duruyor.',
        'Sana bir karşılık ayırdım. Müsait olduğunda gelip alabilirsin.',
        'Karşılığını alışkanlıklarına göre seçtim, istediğin zaman al.',
        'Karşılığını paketleyip tezgâha bıraktım, almayı unutma.',
        'Nezaket de dakiklik ister. Karşılığın şimdiden hazır.',
      ],
      // 用途：克洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Tam vaktinde geldin, ziyaretçi kalış eğrisini yeni çıkardım.',
        'Pahalı ürünler az önce tükendi… Tam fiyat modelimin öngördüğü gibi.',
        'Cep saatime göre sıradaki kapanışa az kaldı, stoka bakalım.',
        'Piyasa fiyatı ve ticaret primi birleşince birim kâr oldukça yüksek.',
        'Sekiz dükkanın devir hızını tabloya döktüm, dilediğinde incele.',
        'Ziyaretçi akışıyla raf kapasitesi uyumlu olmalı; boş raf kayıptır.',
        'Fazla ince hesap yaptığımı söylerler ama doğru fiyat hiç şaşmaz.',
        'Gözlüğümü sildim ve vitrindeki tüm etiketleri tek tek doğruladım.',
        'Gözde ürünleri dükkanlara koymak depodan satmaktan çok daha kârlı.',
        'İkmal kuralını değiştirelim mi? Bugün yükselenlere öncelik verebilirim.',
      ],
      // 用途：克洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hediyen için teşekkürler. Bu incelik deftere sığmaz, çok değerlidir.',
        'Seçimin zevkime tam uyuyor. Zahmetin için teşekkür ederim.',
        'Bu hediyeyi özenle saklayacağım, teşekkürler.',
        'Beklemediğim bir jest oldu, gerçekten çok sevindim.',
        'Teşekkürler. Hep başkalarının hesabını tutarım, bugün sana borçlandım.',
        'Memnuniyetle alıyorum. Bunca işin arasında beni düşünmen çok hoş.',
        'Kalitesi gayet yüksek, özenle seçtiğin belli. Teşekkür ederim.',
        'Teşekkürler. Cep saatimin yanındaki çekmeceye kaldıracağım.',
        'Tam yerini bulan bir hediye. Geri çevirmeden alıyorum, sağ ol.',
        'Bu inceliği not ettim. Sıradaki fiyat tablosunu daha da incelteceğim.',
      ],
      // 用途：克洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bugün tam bunu arıyordum. Öngörün benim grafiklerimden bile keskin.',
        'Sadece laf arasında geçmişti, aklında tutmuşsun… Teşekkür ederim.',
        'İtiraf edeyim, epey şaşırttın beni. Bu dileği memnuniyetle alıyorum.',
        'Zevkimi hep tam isabetle yakalıyorsun. İnceliğin için sağ ol.',
        'Cep saatimi kapattığım an getirdin. Bugün şansımız yerinde.',
        'Böylesine değerli bir dileğe nasıl karşılık vereceğimi düşüneceğim.',
        'Teşekkürler. En çok istediğim şeyi almak beni bile gülümsetti.',
        'Dört bir yanda arama zahmetinden kurtardın. Çok beğendim, sağ ol.',
        'Onlarca olasılık hesapladım, en çok senin hediyen içimi rahatlattı.',
        'Tam beklediğim şeydi. Bugünkü defterimde ona ayrı bir satır açacağım.',
      ],
      // 用途：克洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılığın hazır, uygun olduğunda gelip alabilirsin.',
      // 用途：克洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Karşılık teslim edildi. Umarım işine yarar.',
      // 用途：大地图点击克洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Cadde yoğunluğunu ölçüyorum; otopark ve hanların etkisi çok belirgin.',
        'Saat tuttum, bir ziyaretçi köşeden vitrine ortalama on iki saniyede varıyor.',
        'O pahalı parti rafa çıkar çıkmaz tükendi; prim modelim yine tuttu.',
        'Güneş güzel, arka depoları gezip ikmal aralıklarını tahmin ediyorum.',
        'Tek çadırın katkısı ufak görünür ama birikince tüm harita akışı büyür.',
        'Öğleden sonra çarşıyı gezerim; yerinde görmek rapordan daha güvenilir.',
        'Açılan her yeni dükkan çiftliğin nakit akışını istikrarlı biçimde artırır.',
        'Pazarlama seviyesi yükseldikçe ziyaretçi bonusunun çarpan etkisi büyür.',
        'Bu adadaki yürüyüş akışı akıcı, ziyaretçiler dünden daha uzun duruyor.',
        'Bu örneklem verisini kaydettim. İyileştirme önerilerimi dinler misin?',
      ],
      // 用途：大地图点击克洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda camlar buğulanıyor ama dükkanları yine de yerinde denetlerim.',
        'Yağmur sokaktaki adımları yavaşlattı, müşteriler içeride daha uzun kalıyor.',
        'Cep saatimi yağmurluğun iç cebine koydum, nem ölçüm hassasiyetini bozar.',
        'Şemsiyen yoksa saçak altına geç, hesaplar bir dakika bekleyebilir.',
        'Yağmur düzenli yağıyor ama tüm tenteler ve arka depolar sınavı geçti.',
        'Yağmurda sokak sakinken birkaç caddenin ziyaretçi kaydını doğruladım.',
        'Yağmur sesi sakinleştirici; gelecek haftanın fiyat kademeleri için birebir.',
        'Güneşli ve yağmurlu günleri kıyasladım: raf boş kalmazsa gelir sabit.',
        'Zemin biraz kaygan, çarşıyı gezerken adımlarına dikkat et.',
        'Hava açılınca ziyaretçi dalgası gelecek, önceden stokları dolduralım.',
      ],
      // 用途：大地图点按有心愿的克洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bugünkü dileğim {item}.',
        'Elinde fazladan varsa {item} almak isterim.',
        'Kişisel listeme not aldığım ürün: {item}.',
        'Bugün {item} görebilirsem çok memnun olurum.',
        'Açık söyleyeyim, bugün {item} bekliyorum.',
      ],
    },
  },
  entertainment: {
    female: {
      // 用途：罗莎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Karşılığını hazırladım, üstünde yalnız senin adın yazıyor.',
        'Bu karşılığı bütün gün elimde tuttum, gel de benden al.',
        'Karşılığın bende. Kim sorduysa kimselere göstermedim.',
        'Karşılığını seçerken aklımda hep sen vardın. Gelip al.',
        'Gelip almanı bekleyip duruyorum. Beni unutmadın, değil mi?',
      ],
      // 用途：罗莎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Sonunda geldin. Kapıdaki ayak seslerini sayıp seni bekledim.',
        'Bugün ilk bana geldin, değil mi? Bunu defterime yazacağım.',
        'En güzel yeri sana ayırdım. Sorana hep dolu dedim.',
        'Bu etkinlik defterinin her sayfasında senin adın var.',
        'Benimle bir el daha oyna nolur. Tek el, söz, son el.',
        'Konuklar gitmek istemiyor. Ne mutlu… Sen de gitme nolur.',
        'Az önce başka yere mi gittin? Olsun, dönüp geldin ya.',
        'Hangi sandalyeyi sevdiğini de dün kaç kez güldüğünü de bilirim.',
        'Lambaları yaktım, çayı ılık tuttum; bir tek sen eksiksin.',
        'Dışarıda ne var ki? Burada her şey var, benimle kal.',
      ],
      // 用途：罗莎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Bunu yalnız benim bildiğim çekmeceye saklayacağım.',
        'Teşekkürler. Bunu seçerken beni düşünüyordun, değil mi?',
        'Çok sevdim. Bu gece ona bakıp seni yüz kez öveceğim.',
        'Senin verdiğin hiçbir şeye kimsenin dokunmasına izin vermedim.',
        'Defterde bugünü daireye aldım, yanına kocaman yıldız çizdim.',
        'Bana böyle iyi davranırsan seni hiç bırakmak istemem ki.',
        'Teşekkürler. Ambalajı da saklarım, düğümünü sen bağladın.',
        'Hediye verince yanaklarım yanıyor. Bana gülme nolur.',
        'Aldım! Bundan sonra hediyelerini ilk bana getir, olur mu?',
        'Yine beni düşünmüşsün, ne güzel. Bu inceliği hep saklarım.',
      ],
      // 用途：罗莎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bunu istediğimi nasıl bildin? Demek hep beni izliyormuşsun.',
        'Dilek tutarken içimden senin adını andım. Gerçekten tuttu!',
        'İçimden geçiriverdim, hemen getirdin. Ne uyum içindeyiz.',
        'O kadar sevindim ki… Buna sarılıp iki tur döneyim mi?',
        'Bütün gün bunu bekledim, üstelik kendi elinle getirdin.',
        'Çiftlikte beni tek sen anlarsın. Başkası tahmin etse söylemem.',
        'Bunu tezgâha koyacağım, her baktığımda sen aklıma gel.',
        'Dileğimi aklında mı tuttun? Öyleyse kalbinde yerim var.',
        'Teşekkürler! Bugün her etkinliği gelişini kutlamaya çevirdim.',
        'Kalbim küt küt atıyor. Biraz daha kalıp benimle ona baksana.',
      ],
      // 用途：罗莎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılığına kurdele bağladım, kendi elinle gelir alır mısın?',
      // 用途：罗莎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın! Bundan sonra ona her baktığında beni hatırla, tamam mı?',
      // 用途：大地图点击罗莎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Biraz hava almaya çıktım, bugün nerelere uğradığına da bir bakayım.',
        'O konuklar oyundan yemeği unuttu. Çay ekledim, iyice gitmez oldular.',
        'Bak, turistler salonuma gidiyor. İçeri giren bir daha çıkmak istemez.',
        'Etkinlikleri gelecek aya dek yazdım, her gün sana bir yer ayırdım.',
        'Rüzgâr kurdelemi sana doğru savurdu. Bak, o bile peşinden geliyor.',
        'Bir konuk yarın döneceğim dedi, hemen yeni davetiye verdim.',
        'Sanki tesadüfen karşılaşmışız gibi olsun diye yolda epey bekledim.',
        'Biraz yavaş yürü nolur, seninle yan yana birkaç adım daha atayım.',
        'Yeni bir kart karma numarası öğrendim, ilk sana göstermek istedim.',
        'Defterde tek boş kare kaldı. Bu akşam benimle oyna, orayı doldurayım.',
      ],
      // 用途：大地图点击罗莎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur ne güzel, konuklar içeride kalıyor, kimsenin acelesi yok.',
        'Şemsiyen yok mu? Biraz yaklaş, yağmurluğumun yarısını paylaşalım.',
        'Defteri üç kat muşambaya sardım; adın yazılı, sakın ıslanmasın.',
        'Yağmur çok şiddetli, salonuma buyur; yağmur dinse de kalabilirsin.',
        'Az önce buğulu cama bir yıldız çizdim, yanına da seni çizdim.',
        'Ayakkabın mı ıslandı? Bende kuru havlu var, çoktan hazırladım.',
        'Yağmur sesini severim. Yanımda sen de dinlersen daha çok severim.',
        'Az önce yağmurda üç konuğu içeri aldım, akşama dek oynayacaklarmış.',
        'Yol kaygan, kolumdan tutarak yürü. Elimi hiç bırakmam, söz.',
        'Yağmur dinene dek yanındayım. Böyle düşününce biraz daha yağsa olur.',
      ],
      // 用途：大地图点按有心愿的罗莎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Canım çok {item} istiyor. En iyisi kendi elinle vermen.',
        'Bana {item} hediye eder misin? Yalnız senden kabul ederim.',
        'Defterime koca bir sayfa {item} yazdım, fark ettin mi?',
        'Yanında {item} getirirsen yanımdaki yer yalnız senin olur.',
        'Gözümü kapatınca aklımda hep {item}, bir de sen varsın.',
      ],
    },
    male: {
      // 用途：卢西有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Karşılığını paketledim. İçinde ne olduğunu tahmin et bakalım.',
        'Sana bir karşılık ayırdım, müsait olduğunda buyur al.',
        'Karşılığın bende. Biraz daha gecikirsen saklama ücreti alırım.',
        'Bu saatte geleceğini tahmin etmiştim. Buyur, karşılığın.',
        'Karşılığın çoktan hazır, yalnız elini uzatman yeter. Buyur.',
      ],
      // 用途：卢西问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin. Bugün soldaki yoldan geldin, bildim değil mi?',
        'Buyur otur. Çay tam sevdiğin ısıda, nasıl bildiğimi sorma.',
        'Hiç hile yapmam. Sadece herkesin taş çekerkenki tikini bilirim.',
        'O konuk bir el daha dedi. Bunu yedinci kez söylüyor.',
        'Kaşlarını çattığında elin hep iyidir. Baştan uyarayım.',
        'Benden dürüstü yoktur. Bak, yenlerimde hiçbir şey yok.',
        'Kurnaz gülümsediğimi söylerler. Haksızlık, yüzüm böyle.',
        'Desteyi üç kez kardım, gayet adil. Bir de sen karar mısın?',
        'Konuklarla oyunda yarı yarıya kazanırım. Ölçüyü iyi bilirim.',
        'Eldivenlerim beyaz, ya kalbim… Sence hangi renktir?',
      ],
      // 用途：卢西收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Sağ ol. Üç kibar cümle hazırlamıştım, hiçbiri gerekmedi.',
        'Hediye veriyorsun, rüşvet sanmaz mıyım? …Memnuniyetle kanarım.',
        'Teşekkürler. Bu iyiliği yazdım, faizini ben öderim.',
        'Bu hamleyi hesaplayamamıştım. Kazandın, hediyeyi alıyorum.',
        'Zahmet etmişsin. Saygımdan eldivenimi çıkarıp açacağım.',
        'Çok beğendim. Konuklara söyleme, bana rüşvet vermeye kalkarlar.',
        'Teşekkürler. Nadiren dolandırmadan konuşurum: çok sevindim.',
        'Zevkin harika; hediye seçmekte de beni yönetici seçmekte de.',
        'Aldım. Bir dahaki oyunda sana bir hamle avans, yalnız bir.',
        'Tam bana göre. Demek beni düşündüğümden dikkatli izliyorsun.',
      ],
      // 用途：卢西收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aklımı o kadar iyi gizledim, yine de çözdün. Teşekkürler.',
        'Tam da bu. Görünüşe göre bu elde kozumu baştan görmüşsün.',
        'Dün ona bir saniye fazla baktım, hemen yakaladın mı? Pes.',
        'Teşekkürler. Şu anki gülüşüm sahici, yakından bakabilirsin.',
        'Bunu bulmak için plan kurmuştum, üç adımı bana kazandırdın.',
        'Bunun karşılığını iyi ödemeliyim. Korkma, içten bir karşılık.',
        'İstediğimi yüzümden belli etmem. Nasıl tahmin ettin?',
        'Bu kartı açtıysan yenilgiyi kabul ederim. Hem de keyifle.',
        'Bunu çoktandır istiyordum. Bu gece oyuna zor odaklanırım.',
        'Teşekkürler. Beni lafsız bırakan ilk kişi sen oldun.',
      ],
      // 用途：卢西回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılığın hazır, kozumu kendi elinle açmaya buyur.',
      // 用途：卢西资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Karşılık artık senin. Açarkenki yüz ifadeni merakla bekliyorum.',
      // 用途：大地图点击卢西时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Geziniyorum, bugün hangi konuk yine son el diyecek ona bakayım.',
        'Şu ikisi kimin başlayacağını tartışıyor. Birazdan bana sorarlar.',
        'Yoldaki turistle üç cümle havadan konuştum, hemen içeri girdi.',
        'Otopark arttıkça konuklar sıklaşıyor. Kimin başarısı? Elbette senin.',
        'Beni bu yoldan üçüncü arayışın. Özellikle saymadım, hafızam iyidir.',
        'Bir konuk bilerek yenilişimi çok doğal buldu. Eyvah, fark etmiş.',
        'Cebimde bir madeni para var. Yazı tura tutturursan çay benden.',
        'Bugünün rüzgârı uçurtma için de konukları içeri çekmek için de iyi.',
        'Biri el okuma becerimi öğrenmek istedi. Yarısını öğrettim, yarısı bende.',
        'Çiftlikte herkesin ufak açığı vardır. Seninkini sır olarak saklarım.',
      ],
      // 用途：大地图点击卢西时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda konukların dönecek bahanesi kalmaz. Ben sadece çay uzatırım.',
        'Islanmışsın. Önce bir kurulan, seni birazdan yenerim.',
        'Bu yağmuru önceden sezdim. Bak, yedek yağmurluk bile getirdim.',
        'Eldivenimi iç cebe koydum. Çamur olsa temizliğime kim inanır?',
        'Yağmur sesi iç çekişleri bastırır. Kaybeden konuklar buna pek sevinir.',
        'Yolda su birikmiş, solumdan yürü lütfen. Sağdaki taş oynuyor.',
        'Biri yağmur hemen diner dedi, ben uzun sürer dedim. Kazandım.',
        'Yağmurlu günde oyunda daha çok avans veririm; konuk kalsın yeter.',
        'Yağmurluk frakımı örtünce bugün daha masum görünüyorum herhâlde.',
        'Yağmur dinince konuklar biraz daha oturalım diyecek. İnanır mısın?',
      ],
      // 用途：大地图点按有心愿的卢西时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Söylemesi ayıp, bugün canım {item} istiyor.',
        'Bana {item} getirirsen sana kazanmanın bir sırrını veririm.',
        'Dileğimi pek dışa vurmam. Ama bugün istediğim: {item}.',
        'Bahse girelim mi? Bana {item} getireceğine bahse girerim.',
        'Bugünkü gizli kozum: {item}. Yalnız sana gösteriyorum.',
      ],
    },
  },
  house: {
    female: {
      // 用途：琪珂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hihi, karşılığını sakladım! Gel, yerini kulağına söyleyeyim.',
        'Karşılığın bende! Sağ elimi mi seçersin, sol elimi mi?',
        'Kutuyu kilitledim, anahtar mı… Adımı söylersen veririm!',
        'Karşılığını gizlice açmadım ki! Vallahi sadece salladım.',
        'Daha fazla gecikirsen kutuya kâğıttan kurbağa koyarım bak!',
      ],
      // 用途：琪珂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin! Bu anahtarlardan biri sahte, bil bakalım hangisi?',
        'Hihi, az önce kapının arkasındaydım, hiç fark etmedin!',
        'Evde önce ışığa, sonra rüzgâra bakılır. Al, bu bilgi bedava.',
        'Kaybettiğin anahtar mı? Ben almadım. Sol cebine bir bak.',
        'Seçtiğim evlerde hiç yanılmam! Şakalarım bazen şaşar ama.',
        'Duvara vurup dinle. Tok ses çıkaran sağlamdır, şaka değil.',
        'Sivri dişim hoş değil mi? Tatlı güldükçe daha dikkatli ol!',
        'Nasıl bir ev istersin? Söyle, söz azıcık yaramazlık yaparım.',
        'Az önceki miyavı ben yaptım! Gerçekten eğilip aradın ya!',
        'Her anahtara ad taktım, bunun adı da Küçük İnatçı!',
      ],
      // 用途：琪珂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? İçinden yaylı kukla fırlamasın sakın?',
        'Vay, gerçek hediye! Az kalsın beni korkutacaksın sandım.',
        'Teşekkürler! Karşılığında bugün sana yalnız bir şaka yaparım.',
        'Çok sevdim! Hey, öyle bakma, yüzüm kızarmadı bir kere!',
        'Bana böyle iyi olursan ayakkabını saklamaya utanırım ki.',
        'Hihi, bunu dolaba kilitleyip anahtarını boynuma asacağım!',
        'Sağ ol! Sana bir borcum olsun, beni çalıştır… birazcık.',
        'Verdiğin hiçbir şeyi şaka düzeneğinde kullanmadım, söz.',
        'Aldım! Az önceki o ciddi hâlin çok sevimliydi ya.',
        'Hıhı, sen de pusu kurmayı öğrenmişsin! Bu numarayı sevdim!',
      ],
      // 用途：琪珂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, nasıl bildin? Gizlice küçük defterime mi baktın yoksa!',
        'İşte bu! Çoktandır istiyordum, bugün şakadan muafsın!',
        'Vaaay, bu kez şaşıran ben oldum. Ama sevinçten!',
        'Fark etmez diye kandıracaktım. Aslında tam bunu istiyordum.',
        'Bildin ha! Gel, şanslı anahtarımı bir günlüğüne sana vereyim.',
        'Teşekkürler! Ciddiyim, bu cümlede hiç şaka yok.',
        'Buna sarılıp uyuyacağım! Bu gece kapıyı kim çalsa açmam.',
        'Kazandın, küçük şeytan bugün teslim! Yalnızca bugün ama.',
        'Kuyruğum olsaydı şu an kesin sallanıp dururdu!',
        'Süper! Sakladığım tüm eşyalarını hemen geri veriyorum.',
      ],
      // 用途：琪珂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılığını hazırladım. Korkma, kutuda düzenek yok!',
      // 用途：琪珂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Karşılığın sende! Yavaşça aç, ben az uzaktan seyredeyim.',
      // 用途：大地图点击琪珂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yeni güzel bir arsa arıyorum. Buraya bas, düz, sağlam ve güneşli.',
        'Şşt, şu direğin arkasına şeker sakladım, kim önce bulacak bakalım.',
        'Şu pencereye bak, akşam ışığı tam sandalyeye düşer. Onu ben seçtim!',
        'Az önce kapıyı çalıp kaçtım… Şaka şaka, sadece düşündüm.',
        'Kapıda biraz durunca anlarsın. İçinden çıkmak istemediğin ev iyidir.',
        'Sessiz yürüyorsun, beni mi korkutacaktın? O benim numaram!',
        'Her anahtarı sesinden tanırım. İnanmazsan sına bakalım!',
        'Başında yaprak var. …Gerçekten elledin mi? Hihi!',
        'Şu saçak tam kararında uzanmış, yağmurda kapıdaki çiçek ıslanmaz.',
        'Yarım cadde bir kediyi izledim, yuva seçmede herkesten titizdi.',
      ],
      // 用途：大地图点击琪珂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda ev bakmaya bayılırım! Neresi akıtıyor tek bakışta bilirim.',
        'O su birikintisine basma! …Ay, meğer hiç derin değilmiş.',
        'Yağmurluğumun cebinde kurbağa var. Kandırdım, anahtarlarım!',
        'Şıpırtıyı duydun mu? Oluklar tertemiz akıyor, bu evi beğendim.',
        'Pencerene komik surat çizdim, yağmur silmiş, tüh ya.',
        'Hadi saçak altına gel! Üstüne su silkelemeyeceğim, söz.',
        'Anahtarlar ıslanırsa paslanır, hepsini koynuma sakladım.',
        'Yağmurda sıcak bir lamba yakınca oda hemen ısınır. Bir dene!',
        'İki ayak izin kaymış. Yerler kaygan, biraz yavaş yürü.',
        'Yağmur dinince kimin kapısında gökkuşağı çıkacak bakalım!',
      ],
      // 用途：大地图点按有心愿的琪珂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Canım {item} istiyor! Vermezsen bütün gün peşinden gelirim.',
        'Ne istiyorum tahmin et? Neyse, istediğim {item}!',
        'Elinde {item} var mı? Küçük bir sırrımla takas ederim!',
        'Bugün bana {item} veren şakalarımdan kurtulur!',
        'Bu sefer şaka yapmıyorum, gerçekten {item} istiyorum.',
      ],
    },
    male: {
      // 用途：诺恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Karşılığın hazır. Merak etme, tuhaf paketletmedim.',
        'Karşılığın bende, kayıt işini atladım, gelip alman yeter.',
        'Karşılığın epeydir bekliyor. Gelmezsen tozlanacak.',
        'Sana gayet normal bir karşılık ayırdım. Bu çiftlikte nadir.',
        'Vaktin olunca karşılığını al. Masada, hemen göze çarpar.',
      ],
      // 用途：诺恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin. Baştan anlaşalım, salona küvet olur mu diye sorma.',
        'Biri yatağı kapıya dönük koymuş. Üç saniye bakıp su içtim.',
        'Anahtarlar kapı sırasına göre dizili. En azından bu normal.',
        'Bir odaya altı lambader koymuş, içeride sebze mi yetiştirecek?',
        'Kravatım mı yamuk? Az önceki dekoru görünce duvara yaslandım.',
        'Hangi eve bakacaksan doğrudan götüreyim, lafı uzatmam.',
        'Biri sandalyeyi duvara çevirmiş, sakinmiş. Peki, kendi bilir.',
        'Evle ilgili ne varsa bana sor. Tuhaf şeyler de olur, alıştım.',
        'Laf sokmayı sevdiğimden değil, hep konuşmaya mecbur kalıyorum.',
        'Bir anahtar verdim. Neyse ki koyun beslenir mi diye sormadı.',
      ],
      // 用途：诺恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Fiyonk bile takılmamış… Yok, yani teşekkürler.',
        'Teşekkürler. Kullanışlı, kusur bulamadım; bu epey nadir.',
        'Aldım. Bugün nihayet mantıklı bir şey oldu.',
        'Özenip seçmişsin, belli oluyor. Çok sağ ol.',
        'Teşekkürler. Göz önünde tutarım, sinirlenince bakarım.',
        'Zahmet etmeseydin. …Ama sahiden hoşuma gitti.',
        'Aldım. Süslü konuşamam ama hakkını vererek kullanırım.',
        'Yine dekor planıyla beni sınayacaksın sandım. Sağ ol.',
        'Teşekkürler. Zevkin tutarlı, en azından içim rahat.',
        'Bunu unutmam. Zor bir iş çıkarsa doğrudan bana gel.',
      ],
      // 用途：诺恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tam da bu. …Dur bir dakika, yüzümde mi yazıyordu?',
        'Aklında tutmuşsun. İtiraf edeyim, bu kez laf edemiyorum.',
        'Teşekkürler, bunu çok aradım. Bugün söylenmeyeceğim.',
        'Laf arasında söyledim, ciddiye mi aldın? …İlahi sen.',
        'Tam istediğim şey. Fazla sorunsuz gitti, biraz yadırgadım.',
        'Sağ ol. Bugün biri salona küvet koysa bile sabrederim.',
        'Çok sevindim. Yüzüm hep böyle, sözüme inan yeter.',
        'Bunu uzun süredir istiyordum. Gerçekten teşekkürler.',
        'Ev sahiplerinden çok daha tutarlısın. Hediyeni sevdim.',
        'Kendim alacaktım. Beni zahmetten kurtardın, günüm güzelleşti.',
      ],
      // 用途：诺恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılığın hazır. Gelip al, burada bekliyorum.',
      // 用途：诺恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Karşılık sende. Kullanışı rahat değilse gel söyle.',
      // 用途：大地图点击诺恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Kapı numaralarına bakıyorum. Biri ters asmış, sanat diyor.',
        'O ev saksıları dizip kendi kapısını kapatmış. Söylesem mi?',
        'Tek anahtar eksik olsa uyuyamam. Neyse ki bugün hepsi tam.',
        'Şu eve bak, yönü düzgün, yolu rahat. Nadiren diyecek lafım yok.',
        'Bir turist çatı satılık mı dedi. Kendisini çadırlara yönlendirdim.',
        'Hava almaya çıktım. O çiçekli duvara bir daha baksam gözlük takarım.',
        'Şu kedi on dakikadır ayağımda oturuyor, çoğu konuktan sessiz.',
        'Ev rahat olsun yeter, saray gerekmez. Tabii sarayın varsa başka.',
        'Elim cebimde diye havalı mı oluyormuşum? Hayır, cebim sıcak.',
        'Hangi eve bakacaksın? Yolum düşerse kapıyı senin için açarım.',
      ],
      // 用途：大地图点击诺恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor. Biri kapı önüne halı sermiş, gidip bakmak istemiyorum.',
        'Saçakları yeni kontrol ettim, su akışı iyi. Bugün nihayet iyi haber.',
        'Penceren kapalı mı? Değilse anahtar bende, koşup kapatabilirim.',
        'Bu yağmurluğu ben seçmedim, görünüşüne yorum yapma lütfen.',
        'Zemin kaygan, önüne bak. Deftere düştü diye yazmak istemiyorum.',
        'Biri yağmurda yıkansın diye koltuğu dışarı çıkarmış. Uyardım, vallahi.',
        'Kravat ıslanırsa buruşur, cebime tıktım. Görmemiş gibi yap.',
        'Yağmurda evde oturulur. Tuhaf olan, ikimiz de dışarıdayız.',
        'Tüm kilitleri yağladım, yağmurda bile sıkışmaz, için rahat olsun.',
        'Yağmur dinince şu ev halkını halıyı içeri almaya ikna edeceğim.',
      ],
      // 用途：大地图点按有心愿的诺恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bugün {item} istiyorum. Gayet normal bir dilek, değil mi?',
        'Elinde fazladan {item} varsa memnuniyetle kabul ederim.',
        'İşin doğrusu, bugün bana {item} lazım.',
        'Tuhaf süsler getirme yeter, {item} gayet iyi.',
        'Düşündüm taşındım, yine de {item} istiyorum.',
      ],
    },
  },
};

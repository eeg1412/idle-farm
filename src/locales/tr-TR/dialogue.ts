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
      returnPrompts: ['Hediye paketlendi. Teslim al.', 'Paket bulundu. Teslim alma komutu hazır.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ekin çevrimiçi. Vardiya devri tamam.',
        'Denetim bitti. İşlem kayıtları hazır.',
        'Gece vardiyası etkin. Komut bekleniyor.',
        'Ses alımı normal. İşlemler hazır.',
        'İş kayıtları eşitlendi. Gece başlayabilir.',
        'Görev kaydı alındı. Bir işlem seç.',
        'Tohum numaraları doğru. Kılavuz hazır.',
        'Hoş geldin. Gece vardiyası kayıtları hazır.',
        'İşitme ayarlandı. Komut bekleniyor.',
        'Gece terminali açık. Ekin nöbette.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hediye alındı. Özel kayıt güncellendi. Sağ ol.',
        'Alıcı benim. Özel bölme açıldı.',
        'Duygu kaydı: sevinç. Hediye için sağ ol.',
        'Eşya güvende. Vardiya sonunda bakacağım.',
        'Hediye kaydedildi. Yer açıldı.',
        'Hediye doğrulandı. Adın kaydedildi.',
        'Hediye alındı. Ekin’in duygu kaydı güncel.',
        'Özel bölme güncellendi. Hediye için sağ ol.',
        'Doku tarandı. Düşüncen alındı.',
        'Kaydedildi. Hediye olarak işaretlendi.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Dilek eşleşti. Özel bölmeye öncelikli kayıt.',
        'Tam beklediğim eşya. Sağ ol.',
        'Dilek dosyası güncel. Hediye ayrı kaydedildi.',
        'Tam eşleşme. Dilek görevi tamamlandı.',
        'Bugünkü Dilek alındı. Teşekkürler.',
        'Arama bitti. Doğru eşyayı buldun.',
        'Kayıt başarılı. Dilek durumu: sevinç.',
        'Numune eşleşti. Sevinç durumu sürüyor.',
        'Özel dosya güncel. Alış saati de saklanacak.',
        'Işık kutlama modunda. Teşekkürler.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılık hediyesi hazır. Teslim al.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Teslim alındı. Hediye kaydı güncel.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Hediye doğrulandı. Teslim bekleniyor.', 'Paket hazır. Teslimi onayla.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ölçer çevrimiçi. Terminal eşitlendi.',
        'Gece denetimi tamam. Sonuç normal.',
        'Vardiya alındı. Bir işlem seç.',
        'Önceki vardiya kaydı okundu. Terminal hazır.',
        'İzleme kanalı açık. Komut bekleniyor.',
        'Tanı paneli ayarlandı. Görev bilgisi hazır.',
        'Vardiya kaydı güncel. Ölçer nöbette.',
        'Öz denetim tamam. Etkileşim kanalı açık.',
        'Ziyaret algılandı. İşlem paneli hazır.',
        'Vardiya devri tamam. İstek bekleniyor.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Eşya kaydedildi. Özel hediye. Teşekkürler.',
        'Teslim onaylandı. Tanı sonucu… sevinç.',
        'Paket onaylandı. Hediye özel dosyaya eklendi.',
        'Hediye tarandı. Çantamın özel gözüne kondu.',
        'Eşyanın kaynağı doğrulandı. Sağ ol.',
        'Çantamda. Özel hediye olarak kaydedildi.',
        'Beklenmedik girdi: hediye. Teşekkürler.',
        'Ölçüm bitti. Hediye güvende.',
        'Hediye alındı. Kayıt kalıcı olarak saklanacak.',
        'Alındı. Ölçer’e ayırdığın için sağ ol.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Dilek listesiyle eşleşti. Öncelikli kayıt.',
        'Dilek doğrulandı. İsabet için teşekkürler.',
        'Tam eşleşme. Tahminim hoş biçimde saptı.',
        'Dilek kaydıyla eşleşti. Kayıt sabitlendi.',
        'Beklenen eşya ulaştı. Arama durduruldu.',
        'Dilek listemde var. Doğrulandı. Sağ ol.',
        'Tam eşleşme. Duygu modülü tekrar sağ ol diyor.',
        'Dosya eşleşti. Özel bölme boşaltıldı.',
        'Eşya kutuda. Ambalajını saklayabilir miyim?',
        'Dilek gerçekleşti. Kalıcı kayda alındı.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılık paketlendi. Teslim noktası hazır.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Teslim onaylandı. Hediye arşive alındı.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hemen gitme ya! Hediyeni ilk sıraya yazdım bak.',
        'Hediyen görev kâğıtlarının altında, gel al hadi!',
        'Bugün hediye alma sırası sende ya, gel bakalım!',
        'Elindeki iş bitince uğra tamam mı, hediyen bende.',
        'Hediyeni çoktan paketledim, bir tek sen kaldın ya!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Liste bitti ama araya bir iş sıkıştırırız.',
        'Yavaş ol ya, kapıdan üç iş birden getirdin sanki!',
        'Acele etme canım, bir su iç de en acilini söyle.',
        'Sabah iki iş çakıştı, zor ayırdım valla.',
        'Doğru söyle, dün yine sondaki işi öne aldın değil mi?',
        'Ay, şu yığına dokunma sakın! Dağılırsa sabahım gider.',
        'Bugün ne rüzgâr var ya! İki kâğıt peşinde koşturdum.',
        'Hı? Fikrin mi değişti? Söyle yeter, hemen düzeltirim.',
        'Şu yazıma bak ya, aceleden ben bile okuyamıyorum!',
        'İşin bitti mi? Bitmediyse de otur biraz, ne olacak.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ay, bana mı bu? Yeni görev kâğıdı sandım valla!',
        'Bir saniye, kalemi bırakayım… Tamam, ver bakalım!',
        'Alemsin ya, kendi işin dururken beni düşünmüşsün.',
        'Alayım bunu, akşam keyifle açarım. Gülme sakın!',
        'Sağ ol ya! Bunu bugünkü listenin en başına yazacağım.',
        'Şey… ne diyecektim ben ya? Aman boş ver, çok sağ ol!',
        'Oh be, masada nihayet işle ilgisi olmayan bir şey var!',
        'Sen mi seçtin? Çok hoşmuş, dur kâğıtları ezmesin.',
        'Ay, benden önce davrandın ya! Ben de sana alacaktım.',
        'Seve seve aldım! Hadi ayakta kalma, otur biraz.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaa, geçen lafını ettiğim şey mi bu? Cidden buldun mu!',
        'Dur dur, bir şey deme, doya doya bir bakayım ya!',
        'Vaktim olunca alırım diye en sona yazmıştım ya…',
        'Ay, bugünkü planım altüst oldu, hep senin yüzünden!',
        'Nereden bildin ya? Öylesine bir kere söylemiştim!',
        'Tamam, bugün liste falan yok! Oturup buna bakacağım!',
        'Ellerim titriyor valla… Ay, öyle bakmasana ya!',
        'Ben sıraya bile koyamadım, sen şıp diye halletmişsin.',
        'Güzel bir yer bulayım… Şurası mı? Yok, içeri koyayım.',
        'E bu iyiliğin karşılığı listede en başa geçer artık!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor, işin bitince gel al tamam mı?',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Tamam, bunu da listeden çiziyorum o zaman!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bir nefes alayım dedim, liste yapmaktan gözüm yoruldu ya.',
        'Ağıla baksana, kuzular bile sıraya girip su içiyor, ne tatlı!',
        'Az önce göz gezdirdim, bugün avlu dünden çok daha hareketli.',
        'Havuz kenarındaki bank ne güzel ya, liste bitsin oturacağım.',
        'Maden vagonu hep saat gibi, oyalananlara ders olsun valla, haha!',
        'Ay, şu çime basma sakın! Tarladakiler sabah uyardı bak.',
        'Aramızda kalsın, cebimde hâlâ iki iş kâğıdı taşıyorum ya.',
        'Güneş güzelken biraz dolaşayım, öğleden sonra işler daha kolay akar.',
        'Bil bakalım en başa hangi işi yazdım? Hihi, söylemem ki!',
        'Avluyu bir turladım mı kim boşta, kim koşturuyor hemen anlıyorum.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Cebimdeki kâğıtlar sakın ıslanmasın, üç kat yağlı kâğıda sardım!',
        'Yağmurda avlu sakinleşiyor ya, listeyi kafam rahat toparlıyorum.',
        'Ay, dalgınlıktan su birikintisine bastım! Gülme de çekiver hadi!',
        'Amma yağıyor ya, dışarıdaki işleri mecburen erteleyeceğiz bugün.',
        'Yağmur şakır şakır vurdukça biri beni acele ettiriyor sanki ya.',
        'Ay, yağmurluğun nerede senin? Saçağın altına koş, hemen geliyorum!',
        'Yağmurda boş oturulmaz ki, yarın ilk sıraya ne yazsam diye düşünüyorum.',
        'Şapkadan hep su damlıyor ya, not alırken başımı eğmekten yoruldum.',
        'Havuzun suyu bayağı yükselmiş, balıkçıların işi başından aşkın bugün.',
        'Yağmur dinince bana uğra tamam mı, biriken işleri beraber bölüşelim.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Aslında bugün ilk sıraya {item} yazdım ya, aramızda kalsın!',
        'Bil bakalım listemin en dibinde ne yazıyor? {item} işte!',
        'Bugün {item} gelse var ya, öğleden sonra işler su gibi akar!',
        'Bak, laf arasında {item} dedim diye hemen görev sanma tamam mı!',
        'Bu görev falan değil ya, bugün canım fena hâlde {item} istiyor.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır bak, üçüncü çekmecede. Gelip alabilirsin.',
        'Aslında özel bir konu var da… Hediyeni bugün alabilirsin.',
        'Hediyen burada bekliyor, gel de kendin teslim al.',
        'Hediyeni bugünkü plana özellikle yazdım, müsait olunca gel.',
        'Geçenki iyiliğin hep aklımdaydı, gel karşılığını al hadi.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Merhaba! Görev için mi uğradın, yoksa yolun mu düştü?',
        'Bir saniye, şu satırı bitireyim… Hah, tamam, dinliyorum.',
        'Ha, “yarın” derken sabahı mı kastettin, bütün günü mü?',
        'Eyvah, mürekkep hafif dağılmış. En iyisi baştan yazayım.',
        'Dünkü kayda üç kez baktım, hata benimmiş… Kusura bakma ya.',
        'Şey, “şu” dediğinde hangisi olduğunu gösterebilir misin?',
        'Otur lütfen, hesap tutmadığımda o kadar ciddi değilim ya.',
        'Mürekkep bitmek üzere ya, yanında yedek kalem var mı?',
        'Bugün çeyrek saat erken geldim ama hesap hâlâ bitmedi.',
        'Geçen düzeltmemi istediğin satırı özenle güncelledim.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bu bana mı? Bir saniye, önce defteri kapatayım.',
        'Sağ ol ya! Tarihi not etmem gerekmez, değil mi? Alışkanlık…',
        'Teslim aldım… Yani şey, gerçekten çok teşekkür ederim!',
        'Ne muntazam sarmışsın ya! Düzgün paketlere bayılırım.',
        'Bunu kayda geçirmem artık, kendime saklayacağım.',
        'Pek hediye almam da, tutuşum fazla kasıntı olmadı değil mi?',
        'Çok sağ ol, deftere yazmasam da bugünü hiç unutmam.',
        'Görev değiştirmeye geldin sandım, oh, ne güzel sürprizmiş!',
        'Köşeye koyayım… Yok, en iyisi elimde tutayım ben.',
        'Buraya kadar zahmet ettin, çok sağ ol, aklımda tutarım.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tam bahsettiğim türden bu! Rengi de biçimi de birebir!',
        'Öylesine söylediğim o ufak ayrıntıları bile mi hatırladın?',
        'Dur, derin bir nefes alıp bir daha bakayım… Ta kendisi!',
        'Defterin arkasına gizlice yazıp utanarak çizmiştim bunu.',
        'Normalde dilim tutulmaz da… Gerçekten çok teşekkürler!',
        'Benden bile iyi hatırlamışsın, doğrusu mahcup oldum ya.',
        'Gelecek aya planlamıştım, o planı iptal edelim gitsin!',
        'Allah Allah, kalemi nereye koydum? Aman boş ver kalemi!',
        'Sevinçten söz bulamadım, içimden defalarca sağ ol diyorum!',
        'Bugünün sayfasını hatıra diye köşesinden katlayacağım.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni özenle hazırladım, müsait olunca gel al lütfen.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Eline ulaştıysa içim rahat, kabul ettiğin için sağ ol.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bugünün havasını not ediyordum da: açık, hafif rüzgârlı, pek hoş.',
        'Çıkmadan defteri kapattım, yürürken biraz kafamı dinlemek lazım.',
        'Fark ettin mi? Maden vagonu her seferinde neredeyse aynı sürede dönüyor.',
        'Tarladaki sıralara baksana, ip gibi dümdüz! İnsanın içi açılıyor.',
        'Az önce bir kuzu peşime takılıp yürüdü, neyse, onu kayda geçirmeyeyim.',
        'Öğleden sonra şöyle yürümek iyi geliyor, günün planını kafamda toparlıyorum.',
        'Sen de mi hava almaya çıktın? Ne güzel, biraz birlikte yürüyelim mi?',
        'Depo önündeki kasalar öyle düzgün dizilmiş ki geçerken dönüp baktım.',
        'Oturacak düz bir taş arıyorum, üstünde iki satır not da alabilsem ne iyi.',
        'Bir an bir görevi unuttum sandım… Oh, düşününce çoktan yazdığımı hatırladım.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur girmesin diye yağmurluğu en üst düğmesine kadar ilikledim.',
        'Defteri yağmurluğun en içine, göğsüme sakladım; kesin ıslanmaz.',
        'Nemden mürekkep dağılıyor ya, bugün doğrudan kurşun kaleme geçtim.',
        'Yerler hep su birikintisi, benim bastığım yerlere bas da kayma.',
        'Yağmur tam sabah sekizde başladı, hemen defterin kenarına not ettim.',
        'Dışarıdaki işler hep ertelenecek, tarihleri tek tek düzeltmem gerekecek.',
        'Yağmur sesinden tam duyamadım da, zahmet olmazsa bir daha söyler misin?',
        'Şemsiye zarif ama yağmurluk daha rahat, iki elim de serbest kalıyor.',
        'Su birikintisindeki yansımam yamuk yumuk ama geçerken yine de bakıyorum.',
        'Yağmur dinmeden avluyu yine tam tur dolanayım dedim, alışkanlık işte.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Aslında özel bir ricam var da… Bugün canım {item} istiyor.',
        'Defterin arkasına gizlice yazdığım şey {item}… Doğrusu çok isterim.',
        'Bir kerelik şahsi not düşsem mi? Bugün {item} istiyorum, kayda geçmez!',
        'Müsait olursan {item} isterim ama zahmet olacaksa hiç sorun değil.',
        'Tam olarak söylemek gerekirse bugün aklımdaki {item}, başka bir şey değil.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Bir saniye canım, hediyeni elden vermek istiyorum ya.',
        'Hediyen albüm dolabında, otur biraz da alıp geleyim.',
        'Nihayet sıra bana geldi ya, vaktin olunca bir uğra.',
        'Senin hediyen hep masamda, şimdi sıra bende canım.',
        'İşin bitince bir çayımı iç, hediyeni de götürürsün.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Buyur içeri, dışarısı çok sıcak; şöyle gölgeye gel.',
        'Ay, anahtarlar yine dolaşmış… Bir saniye çözeyim.',
        'Yeni çalışan çok hamarat ama utangaç, pek konuşmuyor.',
        'Albümü kim bu sayfada bırakmış? Aramaktan kurtuldum.',
        'Yemek yedin mi? Aç gezme sakın, mutfakta sıcak çorba var.',
        'Bir arkadaşın beli ağrıyordu, dinlenmeye yolladım canım.',
        'Buyur otur, hiç çekinme ya. Çay da taze demlendi.',
        'Doğu kapısı epey sıkışıyor, birini çağırıp baktırayım.',
        'Bugün yüzün pek güleç ya, güzel bir haber mi var?',
        'Sen güneşi mi seversin, yağmuru mu? Ben yağmura bayılırım.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ay, bana mı bu? Çok sağ ol, iki elimle alayım bari.',
        'Çok naziksin ya, doğrusu içim gitti, bayıldım buna!',
        'Hep ben dağıtırım ya, hediye alınca şaşırdım valla.',
        'Öyle özenli sarmışsın ki açmaya kıyamıyorum ya.',
        'Çok sağ ol canım, masama koyayım da hep gözümde olsun.',
        'Ay halime bak, sevinçten anahtarları düşürüyordum!',
        'Ne ince düşünmüşsün ya, bizimkilere ballandıracağım.',
        'Ne kadar zarif! Senin zevkin benimkinden çok iyi ya.',
        'Beni düşündüğün için sağ ol. Soğuk çay iç de git.',
        'Gönül rahatlığıyla aldım. Bir daha zahmet etme, gel yeter.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ay… geçen lafını ettiğim şey mi bu? Duyulmadı sanmıştım.',
        'Kusura bakma canım, sevinçten diyecek söz bulamadım.',
        'Kaç dükkâna sordurdum, bulamadık. Nereden buldun bunu?',
        'Bir saniye lütfen, oturup sakin sakin doya doya bakayım.',
        'Sana nasıl teşekkür etsem… Ay, öyle gülüp durma ama!',
        'Hayalimdekinin aynısı! Hatta daha bile güzelmiş ya!',
        'Bir gün boş vaktim olunca ararım diyordum ya…',
        'Böyle kıymetli şeyi kilitli dolapta özenle saklarım.',
        'Ufacık dileğimi bile aklında tutmuşsun, mahcup oldum ya.',
        'Bugün ne güzel bir gün oldu ya… Yürekten sağ ol canım.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni çoktan hazırladım canım, vaktin olunca gel al.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Eline ulaştı işte, yolda giderken sıkı tut tamam mı?',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bizimkilere bir göz atayım dedim, bugün herkesin neşesi yerinde.',
        'Avluda çiçekler açmış ya, iki dal kesip masama koyayım, pek yakışır.',
        'Belimdeki anahtarlar şıngırdadıkça geldiğimi taa uzaktan anlıyorlar.',
        'Tarladakiler güneşte kavruldu, az önce soğuk çay yolladım onlara.',
        'Havuz kenarı ne güzel esiyor ya, yorulduysan biraz orada dinlen.',
        'Albümü açınca baktım da, avlu ilk geldiğin günkü tadını hâlâ koruyor.',
        'Çiftlikten böyle neşeli sesler geldikçe içim huzurla doluyor ya.',
        'Yavaş yürü canım, çiftliğimiz ufak ama her köşesi gezmeye değer.',
        'Depo kapısı biraz sıkışmış, yağlatmak lazım; aklımda tutuyorum.',
        'Hava ne şahane ya, akşam sofrasını avluya kurup hep beraber yesek mi?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı işte, bilirsin, böyle çiseleyen havalara bayılırım.',
        'Bu yağmurluk yılların yadigârı, kolu azıcık sızdırıyor ama ne olacak.',
        'Bizimkiler hep sundurmaya sığınınca avlu birden sakinleşiverdi ya.',
        'Dinle bak, depo çatısına vuran yağmur her ezgiden güzel geliyor.',
        'Taşlar kaygan, koluma gir lütfen… Ay dur, benim sana girmem lazımdı!',
        'Bugün tarla sulamak yok işte, bizimkiler de yarım gün dinlenir.',
        'Mutfakta sıcak zencefil çorbası pişti, ıslanan herkes bir kâse içsin.',
        'Yağmurda çiftliğin renkleri koyulaşıyor, albümdeki resimler gibi.',
        'Saçak altındaki kovalar dolmuş bile, yarın çiçek sulamaya birebir.',
        'Aman yağmurda durup ıslanma canım! Gel yanıma, buranın saçağı geniş.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Yaprakları toplayıp tarlaya gübre yapacağız, hiçbiri ziyan olmasın.',
          'Avlu derli toplu olunca herkesin girip çıkarken içi açılıyor ya.',
          'Baksana, burası süpürüldü, şurası kaldı. Nasıl da belli oluyor değil mi?',
          'Bu süpürge yeni bağlandı, hışır hışır öyle güzel oturuyor ki ele.',
          'Azıcık yana çekil lütfen, toz kalkıp da ayakkabıların kirlenmesin.',
          'Her gün özenle süpürünce avlunun sevgiyle bakıldığı hemen belli olur.',
          'Bu mavi taşı ne zaman süpürsem çiftliğe ilk geldiğim günler aklıma gelir.',
          'Bizimkiler hep biz yapalım der ama ben kendi elimle süpürmeyi seviyorum.',
          'Kapı önü tertemiz dursun ki misafir gelince yüzümüz ak olsun, değil mi?',
          'Şurayı da bitireyim canım, sonra içeri geçip birer sıcak çay içelim.',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Söylemeye biraz utanıyorum ama… Bugün canım {item} istiyor.',
        'Vaktin olursa bana bir {item} bulabilir misin canım?',
        'Masamda tam bir yer boş kaldı, oraya {item} pek yakışırdı.',
        'Hep başkalarına koşturuyorum ya, bugün kendim için {item} istedim.',
        'Böyle yağmurlu bir günde evde {item} olsa ne keyifli olurdu ya.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, bu hediyeyi üç gün aradım! Bir bakıp gitme sakın!',
        'Haritayı bırak da şuna bak, sana özel hediye hazırladım!',
        'Gel gel, hediyen burada! Bil bakalım ne seçtim senin için?',
        'Hep senden almak yakışmaz bana! Al bakalım, sıra bende!',
        'Hediyen hazır işte, açarken başında durup izleyeceğim ha!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, nihayet geldin! Şu yeni yolu nasıl çizelim, bir bak!',
        'Hey, kuzey yamacı kaç adım çıktı bil bakalım? Bilemezsin!',
        'O boş araziyi ne yapacaksın? Anlat da şahane fikir vereyim!',
        'Dün komşu çiftlikle bayağı lafladım, harika haberler var!',
        'Yahu rüzgâr yine planı kıvırdı, şu köşeye bir basıver!',
        'Nelerle uğraşıyorsun ya? Kaç gündür uğrayıp iki laflamadın!',
        'Gel gel, müthiş bir fikrim var! Dinlemeden olmaz deme ha!',
        'Bacaklarım koptu valla, batı yamacı ölç ölç bitmiyor!',
        'Oo, bugün pek şıksın ya! Hangi dükkândan aldın bunu?',
        'Hey, başını sallayıp durma! Cidden fikrim nasıl olmuş?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bana mı? Hemen senin gözünün önünde açıyorum o zaman!',
        'Senden de hiç belli olmuyor ama beni iyi düşünüyorsun ha!',
        'Sağ olasın! Bugün kimi görsem bu hediyeyi ballandıracağım!',
        'Vay, ne iyi seçmişsin! Geçen dükkândakinden kat kat güzel!',
        'Ha, tam yeni haritayı gösterecektim, benden önce davrandın!',
        'İşte zevk buna denir! Biz iyi anlaşıyoruz demiştim ya!',
        'Bana özel mi? E o zaman göğsümü gere gere alırım valla!',
        'Şahane ya! Tam da eksik olan… Hah, işte tam bu lazımdı!',
        'Çok sağ ol dostum! Bir dahakine içecekler kesin benden ha!',
        'Dur şuraya bir yer açayım, masa haritadan görünmüyor, haha!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay be! Nasıl anladın ya? Sadece bir kere lafı geçmişti!',
        'İşte bu, işte bu! Ne zamandır istiyordum, helal olsun sana!',
        'Dur dur, yakından bakayım… Tabii ya, ta kendisi bu!',
        'Vay canına, hazırladığım bütün havalı laflar aklımdan uçtu!',
        'Sana sağlam bir borçlandım bak, hesabıma yaz çekinme ha!',
        'Gelecek ay aratacaktım, benden bir adım önde çıktın valla!',
        'Cidden dinlemişsin ya! Kulak arkası ettin sanmıştım valla!',
        'Dur kıpırdama, bu anı aklıma kazıyayım… Tamam, çok sağ ol!',
        'Bugün herkese gösterip hava atacağım, sakın karışma ha!',
        'Tamam tamam, bu tur senin! Hangi araziyi planlayayım söyle!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni çoktan seçtim, gel de zevkimi bir gör bakalım!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nasıl ama? İyi seçmişim değil mi, zevkime güven!',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oo, sen de mi geziniyorsun? İyi denk geldi, harika bir fikrim var!',
        'Buradan tarla, ağıl, havuz nasıl da yakışmış! E tabii, ben çizdim!',
        'Doğru söyle, maden ağzındaki o boşluğa bir gölgelik kursak nasıl olur?',
        'Haha, az önce koyuna plan anlattım, kuyruğunu sallayıp takmadı bile!',
        'Hayret, avluyu yine adımladım ama geçen seferden üç adım farklı çıktı!',
        'Bak bak, denizin üstündeki şu bulut tıpkı açık bir harita gibi değil mi?',
        'Hey, o kadar hızlı yürüme ya! Daha lafımın yarısına bile gelmedim!',
        'Deponun arka yolunu azıcık genişletmeyi düşünüyorum, ferah ferah yürürüz!',
        'Bugün keyfin bayağı yerinde ha! Rüzgâr gibi uçarak yürüyorsun valla!',
        'Gel bir göz at bakalım, şu taslak birazcık yamuk mu olmuş dersin?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda da çıkılır canım! Tahliye oluğu açık mı, gözümle görmem lazım!',
        'Hey, bu yağmurluk bir beden büyük olmuş, yürürken yelken gibi şişiyor!',
        'Eyvah, az kalsın suya basıyordum! …Haha sorun yok, harita sapasağlam!',
        'Yağmurda ölçüm yapılmıyor, harita hemen ıslanıyor. Sıkıntıdan patladım!',
        'Baksana patika göle dönmüş, oraya çakıl döküp yükseltmek lazım.',
        'Yağmur amma gürültülü ya! Sesim geliyor mu? Geliyor mu? Süper!',
        'Gerçi tam çay demleyip seninle çiftlik planı konuşmalık hava bu ya.',
        'Havuzun suyu neredeyse kıyıya dayandı, hemen defterime not düşeyim!',
        'Yahu şu kapüşon sürekli gözüme düşüyor, bir el atıp tutuverir misin?',
        'Bu yağmur bir dinsin, tertemiz avlu yeni çizilmiş harita gibi parlar!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Hey, süpürmek de teknik ister! Rüzgârı arkana aldın mı yarı yarıya rahat!',
          'Süpürürken gözüm yolda tabii—bak şu taş oynamış, sonra mutlaka onarırım!',
          'Ha! Süpürürken aklıma şahane bir fikir geldi, anlatayım mı ister misin?',
          'Hey basma, orayı yeni süpürdüm! …Aman boş ver, bastın artık, haha!',
          'Hayret, bu yapraklar hangi ağaçtan uçtu ya? Rüzgâr yönüne bir bakayım!',
          'Zemin pırıl pırıl oldu mu çizgiler net görünür, ölçüm de kolaylaşır!',
          'Oo, sen de mi süpürge kaptın? Hadi yarışalım, kim daha hızlı bitirecek!',
          'Vallahi koca avluyu şöyle temiz süpürmek, tam plan çizmekten yorucuymuş!',
          'Köşedeki yapraklara bakınca anlaşılıyor, rüzgâr hep buradan içeri doluyor!',
          'Şurayı da çabucak bitireyim ha, sonra dün gece çizdiğim yeni planı göstereyim!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vallahi bugün aklım fikrim bir tek {item} oldu ya!',
        'Hey, bugün ne istiyorum bil bakalım? Bilemezsin—{item} tabii!',
        'Şahane fikrim var: sen {item} getir, ben arazine bakayım, nasıl?',
        'Ölçüm peşinde koşturduktan sonra bir {item} olsa ne şahane gider!',
        'Öyle gülüp başını sallama, ciddiyim! Bugün fena hâlde {item} istiyorum!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Dur dur ya! Hediyeni daha vermedim ki, gitme hemen!',
        'Çabuk gel bak, hediyeni samanların arkasına sakladım!',
        'Kuzu hediyene göz kulak oluyor ya, hadi gel al!',
        'Bu kez sıra bende işte! İtiraz yok, hemen al bakalım!',
        'Hediyen hazır ama kuzu kucağımda, gelip alıversene!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi! Bak bak, kuzu bugün kendi başına ayağa kalktı!',
        'Şşşt, bu ufaklık yeni uyudu ya, kısık sesle konuşalım.',
        'Sabah dörtte kalktım valla, acıkınca hep melediler!',
        'Hihi, üstün hep ot olmuş ya! Tarladan geliyorsun değil mi?',
        'Hadi sev onu ya! Yavaşça, hah işte, sırtından aşağı!',
        'Bugün iki minik daha geldi! Ad koymama yardım et nolur!',
        'Ay, önlüğüm ya! Sabah giydim, kuzu yine ucunu kemirmiş!',
        'Dürüst ol: kuzu mu, buzağı mı? İkisi de demek yok ha!',
        'Duydun mu sana seslendi! Hoş geldin diyor bak, çok mutlu!',
        'Dün bir civciv kaçtı ya, kovalayacağım diye bittim valla!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vaaay, gerçekten bana mı?! Şimdi açayım mı, nolur ya?',
        'Çok sağ ol ya! Kuzu bak bak, bana özel hediye gelmiş!',
        'Hehe, öyle mutluyum ki gülüşümü saklayamıyorum değil mi?',
        'Dur kuzuyu indireyim… Ay inmiyor ki! Kucağıma koyuver!',
        'Vay canına, çok tatlı bu! Nereden buldun böyle güzel şeyi?',
        'Bugün biraz halsizdim ya, bunu görünce resmen canlandım!',
        'Sağ ol, sağ ol! Kuzu büyüyünce ilk sana göstereceğim!',
        'Ay çok utandım ya, ben daha sana bir şey hazırlayamadım…',
        'Başucuma koyacağım! Yok yok, ağılın yanı daha güzel ya!',
        'Bayılarak aldım ya! Bugün resmen en şahane gün oldu!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaa! Gerçekten bu o ya! Yanılmıyorum değil mi, tam bu!',
        'Vay, nasıl buldun bunu ya?! Ne zamandır arayıp duruyordum!',
        'Duygulandım, ağlayacağım ya… Olmaz, kuzu bakıyor!',
        'Öylesine bir kez dedim, aklında mı tuttun? Çok iyisin ya!',
        'Dur bir iki zıplayayım… Hah tamam, gerçekten çok sağ ol!',
        'Kuzu bak bak! Dileğim gerçekten gerçek oldu, yaşasın!',
        'Sana sarılabilir miyim? Utandıysan ben de kuzuya sarılırım!',
        'Ay aman aman, heyecandan bu gece kesin gözüme uyku girmez!',
        'Bunun için aylarca para biriktiririm sanıyordum, çok sağ ol!',
        'Bu yıl aldığım en en en güzel şey bu, kesinlikle ya!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen burada seni bekliyor ya, çabuk gelip al hadi!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Beğendin mi, çabuk söyle beğendin mi ya?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Biraz gezineyim dedim ya! Kuzu da geldi ama iki adımda yattı kaldı!',
        'Bak bak, şu tombiş bulut tıpkı pofuduk bir kuzu gibi değil mi?',
        'Kuzuların hepsine tatlı adlar koydum! Sayayım mı? Epey uzun sürer ama!',
        'Havuzdaki balıklar bana bakıyor sanki ya! Acaba karınları mı acıktı?',
        'Tarla kenarındaki taze otlar ne güzel! Kuzular görse bayılırdı valla!',
        'Az önce kuzu avucumu yaladı ya! Ay, gıdıklanmaktan kıkır kıkır güldüm!',
        'Kokuyu alıyor musun? Rüzgâr mis gibi taze ot kokuyor, harika bir gün!',
        'Dört yapraklı yonca arıyorum! Bulursam kuzunun kulağına takacağım ya!',
        'Maden vagonu çok tangırdıyor ya, kuzular her geçişte yerinden sıçrıyor!',
        'Gezinti bitince ağıla uğrayacağım ya, sen de benimle gelsene, nolur!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı ya! Kuzular pofuduk pofuduk ağıla doluştu, çok tatlılar!',
        'Yağmurluğum parlak sarı ya! Kuzu beni kocaman bir çiçek sanıyor galiba!',
        'Ay, su birikintisine bastım! Hihi, sıçraması çok eğlenceli, bir daha!',
        'Kuzular gök gürleyince korkuyor ya, birazdan koşup yanlarına döneyim.',
        'Dinle bak, yağmur kapüşonuma pıtır pıtır vuruyor. Ne tatlı bir ses!',
        'Ay, yağmurluğun yok mu ya? Gel yaklaş, koca kapüşonumu paylaşalım!',
        'Yünleri ıslanınca ağırlaşıyor ya, o yüzden kuzuları bugün salmadım!',
        'Yağmurda hava güneşli gündeki ot gibi kokmuyor ya, fark ettin mi?',
        'Sence kuzular ağılda dururken çıkıp şu sulara basmak istiyor mudur?',
        'Yağmur dinince gökkuşağı çıkar mı dersin? Çıkarsa hemen kuzuyu götürürüm!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti, yemek vakti! Sıraya girin, itişmeyin ya! …Beni dinleyen yok.',
          'Yavaş yiyin, yavaş! Yemlik dolu, kimse yemeğinizi kapmayacak ya!',
          'Şu obura bak bak! Yemi bütün yüzüne bulaştırmış, hihi, çok komik!',
          'Köşedeki ufaklık araya giremiyor ya, ona gizlice bir avuç fazla atayım!',
          'Yemi eşit saçmalıyım ki tombullar şişip cılızlar aç kalmasın, değil mi?',
          'Sen de bir avuç atmak ister misin? Elini aç, bak böyle hafifçe savur!',
          'Hışır hışır yemelerini dinlemek öyle huzurlu ki bütün gün sıkılmam!',
          'Duydun mu meledi! Bana teşekkür ediyor işte, ben kuzu dilini anlarım!',
          'Aferin, bol bol yiyin de tombiş ve güçlü büyüyün, tamam mı, tamam mı?',
          'Ay, avucumu yalayıp durma, gıdıklanıyorum! Elimde yem kalmadı ki!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sabahtan beri aklımda hep {item} var ya, aşırı istiyorum!',
        'Kuzu {item} istiyormuş! …Hihi tamam, aslında isteyen benim ya.',
        'Bugün {item} gelse var ya, sevinçten yerimde üç tur dönerim!',
        'Dinle bak, dinle! Bugün tek dileğim {item}, hep onu düşünüyorum!',
        'Hihi, sana gizli bir şey söyleyeyim mi? Bugün {item} bekliyorum!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni sundurmaya astım, yolun düşünce alıverirsin.',
        'Sana bir hediye ayırdım ya, acele yok, ne zaman istersen.',
        'Hey, hediyeni almadın değil mi? Bende sapasağlam duruyor.',
        'Geçen verdiğini hâlâ kullanıyorum, sıra bende; gel al!',
        'Hediyen hazır işte, ağılın önünden geçerken seslen yeter.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin mi? Çekinme otur, şu saman pek yumuşaktır.',
        'Sarıkız sabah iki yemlik silip süpürdü! İştaha bak be!',
        'Şu kapıyı bir tutuverir misin ya? Menteşe yine gevşemiş.',
        'Bugün güneş yakıyor, hayvanlar gölgede; ben de uzansam.',
        'Yedin mi? Közde sıcak patates var, al bir tane ye bakalım.',
        'Bu yuları kendim ördüm, yumuşacık oldu. Bir dokun bak.',
        'Sırtını fırçaladım ya, keyiften mırıldanıp duruyor, ha.',
        'Acele yok canım, ağır ağır anlat; işim yok, dinliyorum.',
        'Gece yağmurda üç kez ağıla baktım, şükür damlatmıyor.',
        'Köşedekine bak, hep tek başına kenara sıkışır; pek inatçı.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Haha, zahmet edip bana da mı getirdin? Ne gerek vardı be!',
        'Dur önce elimi sileyim ya, yem verdikten sonra hep ot oldu.',
        'Oo, bayağı sağlam şeymiş bu! Çok sağ ol, eksik olma.',
        'Hediye alınca süslü laf edemem ama içim açıldı valla!',
        'Baksana, sığır bile merak edip başını uzattı, haha!',
        'Ağılın girişine asayım, girip çıktıkça görürüm; ne güzel.',
        'Yahu ben altı üstü hayvan bakarım, ne masraf ettin böyle.',
        'Aldım gitti! Bir dahaki gelişinde köz patatesler benden!',
        'Tam bana göre, pek kullanışlıymış! Bayıldım valla.',
        'Sağ olasın ya! Ayakta dikilme de bir tabure çek otur.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Harika bir şey bu be, tam gönlüme göre!',
        'Vay canına, aklımdan geçen tam buydu, nasıl anladın ya?',
        'Geçen öylesine iki laf etmiştim, ciddiye almışsın ya!',
        'Bak halime, kulaklarım ağzıma vardı! Ne şanslı gün be!',
        'Hasat bitince pazarda ararım diyordum, sen getirmişsin!',
        'Bu akşam hayvanlara yemi bol koyalım da onlar da sevinsin!',
        'Senin gibi dost zor bulunur valla, helal olsun sana!',
        'Gidip Sarıkız’a da göstereyim, görünce o da sevinir ha!',
        'Ben pek güzel konuşamam ama içim öyle rahatladı ki…',
        'Ne zamandır aklımdaki derdi şıp diye çözdün, çok sağ ol!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor ya, yolun düşünce uğra alıver.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut bakalım, yolda acele etme, yavaş yavaş git.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Güneş güzelken çıkıp biraz ısındım, kemiklerim gevşedi valla.',
        'Avluda şöyle ağır ağır dolanmak hayvan gezdirmek gibi, ha!',
        'Şu koyunlara bak, karınları tok, çime serilmişler; keyif onlarda!',
        'Havuz kenarındaki gölge pek serin, boşken oturup yular örerim.',
        'Acele yok, ağır ağır yürü. Bugün hayvanlar uysal, işler tıkırında.',
        'Yolda pürüzsüz güzel bir taş buldum, Sarıkız’ın toynağını törpülerim.',
        'Tarla kenarındaki otlar ne gür çıkmış, biçsem hayvanlara günlerce yeter.',
        'Derin bir nefes al bak, rüzgârda mis gibi kuru ot kokusu var. Oh be!',
        'Maden vagonu ikide bir tangırdıyor ya, hayvanlar artık hiç aldırmıyor.',
        'Yoruldun mu? Şu saman yığını yumuşacık, gel yaslanıp biraz soluklanalım.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı işte, hayvanlar ağılda uslu uslu; ben de bir turlayayım.',
        'Bu yağmurluk omuzdan biraz dar ama geçen yıl da böyle idare ettik ya.',
        'Böyle ağır ağır yağan çise pek güzel, toprak doysun ki otlar coşsun.',
        'Ağılın kiremitlerini geçen gün yeniledim, ne kadar yağsa artık akmaz.',
        'Oo, sen de mi yağmurda gezmeye çıktın? Haha, kafalarımız aynı demek!',
        'Yollar çamurlu, ağır yürü sakın; kayıp düşersen canın fena yanar.',
        'Bu şırıl şırıl yağmur insanın uykusunu getiriyor, gidip biraz kestireyim.',
        'Yağmurda hayvanlar az kıpırdanıp az yiyor, bana da biraz mola çıkıyor.',
        'Birazdan ağıla geçelim de sana sıcak bir köz patates yapayım, elin ısınır.',
        'Su birikintisindeki şu halkalara baktıkça insanın içi öyle bir duruluyor ki.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Gelin bakalım, yemek vakti! Ağır ağır yiyin, bugün yem bol!',
          'Şu avucu uzağa savurayım da kenardaki inatçı da payını alsın.',
          'Şu kıtır kıtır yemelerini dinle hele, iştahlı yiyince içim rahatlıyor.',
          'Bugün yeme azıcık iri tuz kattım ya, bak nasıl da iştahla yumuldular!',
          'Şuna bak, karnı davul gibi oldu hâlâ öne sokuluyor! Obur seni!',
          'Bir avuç da sen atmak ister misin? Acele etme, bileğini gevşetip savur.',
          'Böyle iştahlı yemelerini izlerken benim de karnım guruldadı valla, haha!',
          'İtişmeyin bakalım, sırayla! Bugün bol koyduk, hepinize yeter.',
          'Şöyle karınları güzelce doysun, öğleden sonra güneşe çıkarıp serpilirler.',
          'Yem saçarken rüzgârı arkana alacaksın ki gözüne toz kaçmasın, ha.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'İçimden geçiriyordum da, bugün {item} olsa ne şahane olurdu be!',
        'Hiç acelesi yok ya, bir gün yolun düşerse {item} getiriverirsin.',
        '{item} dedin mi… Eh, aklıma gelince bile yüzüm gülüyor valla.',
        'Hayvanların keyfi yerinde, ben de canım {item} çekti diye bekliyorum, haha!',
        'Sana ufak bir dileğimi söyleyeyim: {item} istiyorum ya, deyince rahatladım.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sana bir hediye ayırdım, tarla kulübesinde duruyor bak.',
        'Hediyen hazır ya, almaya gelince yeni fidelere de bakarız.',
        'Bu kez sıra bende, gelince beraber açalım mı, olur mu?',
        'Hediyen bende güvende, ne zaman vaktin olursa gel ya.',
        'Bunu seçmek için epey düşündüm ya, müsait olunca gel bak.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Bastığın yere dikkat et, burası yeni filizlendi.',
        'Şu minik yaprağa bak, dün kıvrıktı, bugün açılıvermiş.',
        'Sabah çiyi henüz kurumadı ya, girersen ayakkabın ıslanır.',
        'Üçüncü sıra biraz kısa kalmış, toprak kuru mu geldi acaba?',
        'Yaprak uçları hafif sararmış… Sen anlat, sonra bakarım.',
        'Güneş ne tatlı ısıtıyor ya, bütün fideler dimdik doğruldu.',
        'Şöyle çömelip yakından baksana, yeni kökler görünüyor.',
        'Gece böcek uğramış galiba, yaprak kenarında ufak izler var.',
        'Az önce saydım, kırk iki fide çıkmış; üçü daha yolda.',
        'Rüzgârla buğdaylar hışır hışır dalgalanıyor, duydun mu?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bana mı bu? Bir saniye, ellerim hâlâ topraklı ya.',
        'Çok sağ ol… Doğrusu ne zamandır hediye almamıştım ya.',
        'Önce usulca saklayayım, elimi yıkayıp bakarım; kirlenmesin.',
        'Ne kadar hoş… Tarlada yeni açan çiçekle aynı renkte ya.',
        'Çok sağ ol ya, fideler de güzel, bu da… Bugün çifte sevinç.',
        'Öyle içime sindi ki… Seçerken dükkânda uzun baktın mı?',
        'Pencere kenarına koyayım da her sabah uyanınca göreyim.',
        'Ah… sevinince diyecek söz bulamıyorum, gerçekten çok sağ ol.',
        'Bugün sadece fidelere bakarım sanmıştım, ne güzel sürpriz.',
        'Onca işin arasında bana uğraman içimi öyle ısıttı ki…',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Ta kendisi bu, ilk bakışta tanıdım. Ne kadar güzel…',
        'Tarla kenarında sadece bir kere laf arasında söylemiştim…',
        'Bir saniye, yakından bakayım… Ay, gerçekten ta kendisi!',
        'Ne zamandır aklımdaydı, istemeye bile çekiniyordum ya…',
        'Nasıl teşekkür etsem bilmiyorum… Gözlerim doldu valla.',
        'Söylediğimi gerçekten unutmamışsın, aklında tutmuşsun ya.',
        'Tıpkı yeni filizlere bakar gibi buna da her gün bakacağım.',
        'Çok sağ ol ya… Bu mevsimin en mutlu günü kesinlikle bugün.',
        'Hasat bitince ağır ağır kendim ararım diye düşünüyordum…',
        'Böyle sevdiğim şeyi elimde tutunca kalbim pır pır etti ya.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni kulübeye özenle koydum, vaktin olunca gel al ya.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut tamam mı? Dönünce yavaş yavaş doya doya bak.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tarla kenarına gelince ayaklarım hep duruyor… Fidelere bakmadan geçemiyorum.',
        'Bak dinle, rüzgâr buğdayda hışır hışır, yaprakta başka türlü esiyor.',
        'Ağılın önünden geçerken fark ettim, oranın toprağı bizimkinden daha koyu.',
        'Az önce koluma minik bir uğur böceği kondu, kıyamadım kovalamaya.',
        'Bugün bulutlar incecik, güneş öyle yumuşak ki taze yapraklar hiç yanmaz.',
        'Havuz kıyısındaki yosunlar kadife gibi olmuş, çöküp uzun uzun izledim.',
        '…Azıcık yavaş yürür müsün? Öyle olunca arkandan rahatça yetişebiliyorum.',
        'Avludaki koca ağacın birkaç yaprağının altı beyazlamış, sonra bir bakayım.',
        'Yürürken bir yandan düşünüyorum da, gelecek mevsim oraya ne eksem acaba?',
        'Sen de avluda şöyle ağır ağır gezmeyi sever misin? Öyle sakin ve huzurlu ki.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı… Bugün sulamaya gerek yok, fideler kana kana içsin.',
        'Bu kapüşon bana biraz büyük geliyor ya, alnıma kayıp tarlayı kapatıyor.',
        'Sakin sakin dinle bak, yağmur yaprağa başka, toprağa bambaşka düşüyor.',
        'Yağmur biraz daha hızlanırsa alçak sıralar su tutar, gidip bir bakayım.',
        'Böyle doyurucu yağmurdan sonra topraktan taze filizler fışkırır, sabırsızlanıyorum.',
        'Ay… ayakkabım çamurda sırılsıklam oldu. Olsun, tarla da güzelce nemlendi.',
        'Yağmurda solucanlar nefes almaya çıkmış, yürürken sakın üstlerine basma.',
        'Aslında böyle çiseleyen yağmur toprağa birebir, kökler daha derine iner.',
        'Az önce saçak altında durup yağmurun yaprakları pırıl pırıl yıkamasını izledim.',
        'Yağmurda tarladan öyle hoş bir koku yükseliyor ki, tıpkı taze sürülmüş toprak gibi.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Suyu köklere doğru yavaşça dökmeli, taze yapraklara pek değmesin.',
          'Kabı hafifçe eğip ağır ağır dökeyim ki toprak rahat rahat çeksin.',
          'Bu fideler epey susamış galiba, diplerindeki toprak hep daha çabuk kuruyor.',
          '…Baksana, daha yeni suladım ama solgun yapraklar şimdiden canlanıverdi.',
          'Şu sırayı da özenle suladım mı elimdeki sulama kabı neredeyse bitiyor.',
          'Aslında en güzeli sabah erkenden sulamak, güneş henüz yakmıyor ya.',
          'Suyun toprağa işlerken çıkardığı o ince sesi ancak çömelince duyabiliyorsun.',
          'Bu fide dün biraz solgun görünüyordu, bugün ona azıcık daha su verdim.',
          'Sen de sulamak ister misin? Ağzını alçak tut ki taze fideler ezilmesin.',
          'Bak, toprağın rengi yavaş yavaş koyulaştı; tam kararında içtiler işte.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Aslında bugün içimden biraz {item} geçiyor ya.',
        'Tarla kenarında uzun uzun düşündüm… Yine de canım {item} istiyor.',
        '{item} olsa tam pencere kenarına, tarlayı gören yere koyardım.',
        'Gülme sakın ama günlerdir aklımda gizlice {item} var ya.',
        'Fideler bugün yağmur bekliyor, benim gönlümde de {item} var…',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır bak, pahalı değil ama pek işe yarar; gel al!',
        'Sana bir hediye ayırdım yahu, çabuk gel al da bozulmasın.',
        'Hediyen tohum sepetinin yanında duruyor, geçerken alıver.',
        'Hep senden almak olur mu be? Ben de sana aldım, tut hadi!',
        'Hediyeni çoktan toparladım bile, boşalınca uğrayıp al.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Ayağına dikkat et be, yeni tohumlara basma!',
        'Çapa sapı yine gevşedi, iple sıkıca sararım, mis gibi gider!',
        'Sabah çukura bir avuç tohum döktüm, tek tek topladım yahu!',
        'Yeni sepet neymiş, boşa masraf! Eskiyi onar, üç yıl gider.',
        'Hey, kol ağzın sökülmüş! Hemen dik de iyice yırtılmasın.',
        'Bu tohumları geçen yıldan ayırdım, alınanlardan kat kat iyi!',
        'Gel otur bakalım, işin varsa söyle; yoksa iki laflarız.',
        'Aman şu eski bezi atma be! Yıkayıp çapa sileriz, yazık!',
        'Hava bozuyor, yağmur gelecek; tohumları hemen içeri alayım.',
        'Kalan ekmeği sakın atma ha, ufalayıp tavuklara veririm!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Ne diye para harcadın be… Neyse, aldım!',
        'Vay, beni de mi düşündün? Eksik olma, çok sağ ol!',
        'Bayağı sağlammış bu, özenle kullanırsam yıllarca gider!',
        'Merak etme, her gün kullanırım; kenarda toz tutmaz bu!',
        'Şu ambalaj kâğıdını yırtma ha, düzeltip tohum sararım!',
        'Yine masraf ettin değil mi? …Aldım ama bir daha olmasın!',
        'Sağlam, tam işime yarayan şeymiş; çekinmeden aldım gitti!',
        'Sağ olasın ya! Süslü laf bilmem ama gönlümden geçeni bil.',
        'İyi seçmişsin valla, pazardan kendi aldığımdan bile sağlam.',
        'Tohum sepetine koyayım, orası kuru; en güvenlisi orası.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Buna pazarda kaç kez baktım da para vermeye kıyamadım be!',
        'Nereden bildin bunu istediğimi? Bir kere mırıldanmıştım!',
        'Hı… Vallahi harikaymış! Çok sağ ol, bu iyiliğini unutmam!',
        'Gelecek yıla dek para biriktiririm diyordum, getirmişsin!',
        'Bayağı pahalıdır bu… Neyse sormayayım, içim acır şimdi!',
        'Hafızan benimkinden sağlam valla, ben bile unutuyordum!',
        'Kalın bir bez bulup sıkıca sarayım da çizilmesin sakın!',
        'Heh… Yalan yok, bunu alınca bugün cidden çok sevindim be!',
        'Nihayet aklım kalmaktan kurtuldum, gerçekten çok sağ ol!',
        'Gözüm gibi bakıp ömür boyu kullanırım, merak etme!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende sapasağlam duruyor, boşalınca gel al hadi!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut ha, yolda gözünü dört aç da düşürüp kaybetme!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Boşken iki adım atayım dedim, belki yere düşmüş tohum falan bulurum.',
        'Tarla kenarındaki şu sağlam tuğla tohum sepetinin altına tam gider!',
        'Ağıldaki koyun gübresi sakın ziyan olmasın, kuruyunca altın gibi gübre!',
        'Havuz kıyısında dünya kadar ot var, toplayıp gübre yapsak bedavaya gelir!',
        'Hı, bugünkü güneşle rüzgâr tam kararında; toprak çabuk kurur, oh!',
        'Bu ipi kim yola atmış yahu? Sapasağlam daha, alıp çit bağlarım!',
        'Vagondan dökülen taşları sakın atmayın, toplayıp çukurlara döşeriz!',
        'Nasıl olsa boşum ya, dolanırken bir sıra daha ekecek köşe bakıyorum.',
        'Hey, bağcığın çözülmüş yerlerde sürünüyor! Bağla hemen, takılıp düşme!',
        'Bugün güneş böyle bolken öğleden sonra tohumları serip iyice kurutayım.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur iyi oldu valla! Gökten bedava sulama, kova taşımaktan kurtuldum!',
        'Bu yağmurluğu eski çuvaldan diktim ya, çirkin ama tek damla geçirmiyor!',
        'Gök gürlemeden tohum çuvallarını içeri aldım, tek damla değmedi; içim rahat.',
        'Saçağın altına bir sıra kova dizdim, yarın bahçeyi yağmur suyuyla sularım!',
        'Yağmurda tarlaya girilmez, ben de kulübede oturup eski çapaları onarayım.',
        'Hı, bu yağmur toprağa güzelce işledi; fideler birkaç gün idare eder artık.',
        'Yürürken çamura basma be! Ayakkabı kirlenince yıkaması dünya kadar su!',
        'Yağmur iyice bastırdı, küreği alıp kanaldan biraz su salmam lazım.',
        'Sen de mi yağmura çıktın yahu? Yağmurluğun yok, al şu muşambayı başına tut!',
        'Yağmur dinince toprak yumuşacık olur, yarın sürmesi yarı yarıya kolaylaşır!',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Suyu tam köke vereceksin ki tek bir damlası bile boşa gitmesin!',
          'Kuyu suyu bedava diye har vurup harman savrulmaz, onu da idareli kullan!',
          'Hı, rengine bakılırsa bu sıra suya doydu; oyalanmadan sıradakine geçeyim.',
          'Sulamanın ayarı önemli: fazlası kökü çürütür, azı da boşa emek!',
          'Bu eski kabın dibi delinmişti, balmumuyla tıkadım; tıkır tıkır çalışıyor!',
          'Azıcık kenara çekil yahu, ayakkabın ıslanırsa bir de onu kurutursun!',
          'Akşam güneşi inince sulamak en akıllıcası, su hemen buhar olup uçmaz!',
          'Şu fidelere bak nasıl da boy attılar! Bunca günkü emeğime değdi valla!',
          'Eyvah, elim kaydı da yola su döküldü! …Yazık oldu güzelim suya be!',
          'Şu kısmı da çabucak sulayayım da kenara oturup bir soluklanalım.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Doğruyu söyleyeyim, bugün canım {item} istiyor… Aklımda bir tek o var.',
        'Hı, elimde {item} eksik ya, kendim para verip almaya kıyamadım işte.',
        'Bir gün yolun düşerse bana bir {item} getiriverir misin be?',
        'O {item} yok mu, kaç kez dönüp baktım; hâlâ içimde kaldı valla.',
        'Eski sepeti sapasağlam onardım, şimdi tek eksiğim {item} kaldı!',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Sana bir hediye ayırdım, gelip al bakalım.',
        'Şey, sana vereceğim bir şey var, bir uğrar mısın?',
        'Hediyeni lambanın altına koydum, gel al.',
        '…Küçük bir hediye hazırladım, alır mısın?',
        'Seni bekliyorum burada, hediyeni daha vermedim ya.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Hı, hoş geldin.',
        'İçerideki lambalar hep yanıyor, için rahat olsun.',
        'Tüneli az önce dolaştım, her şey yerli yerinde.',
        '…Bugün de gelmişsin ya, ne güzel.',
        'Bugün kayaların içinden incecik su sesi geliyor.',
        'Baretinin bağı gevşemiş, sıkı bağla tamam mı?',
        '…Sessizce dinleyince taşlar bile fısıldıyor sanki.',
        'Yorulduysan şöyle biraz otur, hiç acelesi yok.',
        '…Lambanın fitilini yeni değiştirdim, epey aydınlandı.',
        'Yanağına biraz toz bulaşmış… Dur, sileyim.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…Bana mı getirdin bunu? Çok sağ ol.',
        '…Hı, sağ ol. Gerçekten hoşuma gitti.',
        'Özenle alayım o zaman, çok teşekkürler.',
        '…Ne güzelmiş, beni düşündüğün için sağ ol.',
        'Lambamın yanına koyayım da başımı kaldırınca göreyim.',
        '…Rengi pek güzelmiş ya, çok beğendim.',
        'Sağ ol… Yani gerçekten çok sevindim.',
        '…Merak etme, gözüm gibi saklayacağım.',
        'Elimde sıcacık duruyor, çok hoşuma gitti.',
        'Sağ ol ya… Bir dahakine sana parlak kristalleri göstereyim.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Aa! Gerçekten buymuş ya.',
        'Tam bu işte… Hep aklımdan geçen buydu.',
        '…Demek unutmamışsın, çok sağ ol.',
        'Bunu ne zamandır istiyordum… Çok mutlu oldum.',
        '…Avucumda tutup biraz daha bakayım, pek güzel.',
        '…Teşekkür ederim, gerçekten çok sağ ol.',
        'Birazdan lambanın altına götürüp iyice inceleyeceğim.',
        '…Çok sevdim ya, hayal ettiğimden bile güzelmiş.',
        'Sevinçten ne diyeceğimi bilemedim… Çok sağ ol.',
        '…Bugünkü sevincimi uzun süre hiç unutmayacağım.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Hediyeni hazırlayıp koydum, gelip alsana.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Hı, dikkatli tut, düşürme tamam mı?',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…Dışarısı epey aydınlıkmış, güneşte içi ısınıyor insanın.',
        'Rüzgâr ne ılık esiyor, madenin içinden çok daha rahat ya.',
        '…Maden vagonu yine tıkır tıkır gidiyor, iyi bari.',
        'Uzaklardaki dalga uğultusu biraz tüneldeki yankıya benziyor.',
        'Az önce bir kuzu başını eğip bana baktı durdu, pek usluydu.',
        '…Arada çıkıp şöyle ağır ağır yürüyünce insanın içi ferahlıyor.',
        'Güneş epey parlakmış, madenden yeni çıkınca gözüm kamaşıyor.',
        'Havuzun suyunda bulutların gölgesi usulca sallanıyor bak.',
        'Sen de mi yürüyüşe çıktın? …Biraz birlikte ağır ağır yürüyelim mi?',
        '…Çimenlere basınca yumuşacık geliyor, tünelin taşlarına hiç benzemiyor.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Yağmur başlamış işte, hava tatlı tatlı serinledi.',
        'Yağmurluğun siperliğinden durmadan damla düşüyor ya.',
        'Yağmur bastırdı, gidip maden ağzında su birikmiş mi bakayım.',
        '…Sessizce dinleyince yağmurun sesi pek huzurlu geliyor ya.',
        'Taş yollar ıslanıp kayganlaşmış, biraz yavaş yürüyelim.',
        'Lambaya çoktan kapağını taktım, içeri su falan girmez.',
        '…Yağmur suyunun yamaçtan süzülüşünü izlemek içimi dinlendiriyor.',
        'Aa, yağmurluk giymeden çıkmışsın… Hadi bir yere sığınalım.',
        'Dışarıda yağmur yağsa da madenin içi kupkuru duruyor.',
        '…Fark etmeden su birikintisine bastım, buz gibiymiş.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Bugün içimden bayağı {item} geçiyor ya.',
        'Şey… bu aralar biraz {item} istiyorum da.',
        '…Bugün {item} olsa ne güzel olurdu sanki.',
        'Lambamın yanında ufak bir yer boş, oraya {item} koymak isterdim.',
        '…Şey, vaktin olursa bana bir {item} getirebilir misin?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen alet rafının ikinci katında, inerken alıver.',
        'Sana bir hediye ayırdım, madenden çıkınca uğrayıp al.',
        'Hediyen hazır duruyor, bugün paydostan önce uğra al.',
        'Karşılıksız olmaz ya, ben de aldım; gel elden vereyim.',
        'Hediyen lamba odasında masada, kapı açık; alabilirsin.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'İndin mi? Tünele girmeden baretini sıkı tak, ihmal etme.',
        'Üçüncü yol biraz sızdırdı, kapattım; oraya gitme sakın.',
        'Lamba yağlarını yeni doldurdum, bütün gün rahat yeter.',
        'Geçen aletleri rafa pek düzenli koymuşsun, aferin.',
        'Yedinci rayın eki gevşemişti, sıktım; şimdi sağlam.',
        'Giriş fena esiyor, üşütme sakın; içeri gel de konuşalım.',
        'Bugün dünden iki vagon fazla çıkardık, işler tıkırında.',
        'Denetimden yeni çıktım, soluklanıyorum; otur sen de.',
        'Uyuyabiliyor musun? Göz altların morarmış, kendini yorma.',
        'Fenerin camı incecik çatlamış, öğleden sonra değiştireyim.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Sağ olasın, dur önce lambayı asayım.',
        'Aldım bakalım, işçiliği epey sağlammış; pek güzel.',
        'Sağ ol, lamba odasına koyayım; madende darbe almasın.',
        'Bana hediye getireceğin hiç aklıma gelmezdi… Sağ olasın.',
        'Günlük işlerde çok işime yarar bu, düşündüğün için sağ ol.',
        'Bir daha masraf etme ama yalan yok, çok hoşuma gitti.',
        'Sağ ol ya, şimdi kenara koyayım da paydosta iyice bakarım.',
        'Tam bana göre seçmişsin, zevkin sağlam valla.',
        'Aldım gitti. Bir dahaki inişinde sana ben eşlik ederim.',
        'Sağ olasın ya, madende hep kendi hâlimdeyim; iyi geldi.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bak sen, daha önce bahsettiğim şey bu! Unutmamışsın ha.',
        'İki aydır arayıp bulamadığım şey bu, çok sağ olasın!',
        'Bir saniye, soluklanayım… Tamam, gerçekten çok sevindim.',
        'Kolay kolay böyle gülümsemem ama bugün istisna olsun.',
        'Tam aklımdakinin aynısı, üstelik işçiliği de taş gibi!',
        'Benim için mi arayıp buldun? O zaman bir kat daha sağ ol.',
        '…Öylesine söyledim, kimse tutmaz sanmıştım. Çok sağ ol.',
        'Bu akşam paydos eder etmez ilk iş çıkarıp bakacağım.',
        'Bir de fener ışığında bakayım… Hah, en ufak kusur yok!',
        'Doğrusu bunu alınca içim açıldı, gülümseyesim geldi ya.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen lamba odasında duruyor, paydostan önce uğra al.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tamamdır, eline ulaştı; yolda sağlam tut bakalım.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bir hava alayım diye çıktım, dışarının güneşi ilk başta göz alıyor.',
        'Dolu vagon yeni döndü, dakikasına baktım; bugün seferler şaşmıyor.',
        'Yürürken hep önüne bak, avluda da irili ufaklı çukurlar oluyor.',
        'Denizden ne ferah esiyor ya, madenin havasından kat kat temiz.',
        'Ağıldan geçerken çitin bir tahtası gevşemişti, az sonra haber vereyim.',
        'Dışarıdaki çiftlik işlerinden anlamam ama herkesi izlemek hoşuma gidiyor.',
        'Deponun ışığı hâlâ yanıyor, içeride biri dikkatlice sayım yapıyor galiba.',
        'Gündüz gözüyle bile şu feneri elimde taşırım, onsuz içim rahat etmiyor.',
        'Sen de mi yürüyüşe çıktın? İyi bari ama maden ağzına pek sokulma.',
        'Tarla kenarındaki toprağa bastım da, tünelin sert taşından çok yumuşakmış.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı, maden ağzındaki oluğa kendim bakmalıyım; ihmale gelmez.',
        'Bu yağmurluk madenden, kumaşı kalın; ne kadar yağsa su geçirmez.',
        'Yağmurda raylar iyice kayganlaşır, vagonu yavaş sürsünler diye tembihledim.',
        'Gezerken sakın maden ağzına yaklaşma, yağmurda gevşeyen taşlar yuvarlanır.',
        'Fenerin yağmur kapağını çoktan taktım, fırtına çıksa yine sönmez.',
        'Yağmur sesi tünelde boğuk gelir ama dışarıda pıtır pıtır pek net.',
        'Öndeki su sığ görünse de içine basma, altında çukur olup olmadığı belli olmaz.',
        'Bu yağmur tamamen dinene kadar maden ağzının yakınında nöbet tutacağım.',
        'Kapüşonunu biraz öne indir bakalım, rüzgârla ensene su kaçmasın.',
        'Böyle yağışlı havada madene tek inilmez, kural gereği ben de yanında giderim.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Doğrusu bugün canım {item} istiyor ama acelesi yok, müsait olunca.',
        'Laf arasında söyleyeyim dedim, bu aralar bir {item} arıyorum.',
        'Bugün paydostan sonra {item} olsa gün tam anlamıyla tamam olur.',
        'Ne zamandır {item} arıyorum ya, bugün de aklımdan çıkmadı.',
        'Lamba odasında fenerin yanında bir boşluk var, oraya {item} yakışır.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, gel hediyeni al! Geçen seninkini sollar bu, bak!',
        'Hediyeni çoktan seçtim, hadi gel al! Beğenmemek yok ha!',
        'Bu kez ben öne geçtim işte! Bakalım beni geçebilecek misin?',
        'Hey, dur hemen gitme ya! Hediyeni daha almadın ki!',
        'Hediyen ağların yanında duruyor, martı kapmadan koş gel!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin mi? Sabah altı ağ çektim, dünden kaç fazla bil?',
        'Hey, var mısın yarışa? Bu balığı ilk kim tanıyacak?',
        'Çekil kenara, bana bırak! O koca ağı kaldıramazsın ya!',
        'Haha, dün ihtiyara yenildim ama bugün fena rövanş aldım!',
        'Bugün dalga sert ha, sağlam dur; düşersen kahkaha atarım!',
        'Ellerime bak, hep ağ çekme izi! Gurur nişanı be bunlar!',
        'Tam zamanında geldin ya! Tut ucundan, şu halatı çekelim!',
        'Bugünün balıkları tombul mu tombul, bekle de gözün açılsın!',
        'Sabah denizde iki tur yüzdüm be! Hadi, sen yapabilir misin?',
        'Allah Allah, tekneyi kim eğri bağladı? …Haha, benmişim ya!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana özel mi? Bayıldım! Hiç nazlanmadan aldım gitti!',
        'Haha, hediye seçmede bayağı iyisin ya! Tam benlik!',
        'Sağ olasın! Bu turu sen aldın ama rövanşı kesin alırım!',
        'Vay, ne havalı şey! İskeledeki kızlara hemen hava atacağım!',
        'Hey, pat diye hediye verince ne diyeceğimi şaşırdım ya!',
        'Bayılarak aldım! Bekle de gör, benden daha iyisi gelecek!',
        'Aferin be, gözün epey keskinmiş; kabul, sana pes!',
        'Çok sağ ol ya! Ellerim sırılsıklam, cebime atıverir misin?',
        'Böyle ince davranırsan utanırım ama… Şaka şaka, haha!',
        'Süper, süper! Bu hediyeye yürekten bayıldım valla!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vaaay, tam bu, tam bu! Nereden bulup çıkardın bunu ya?!',
        'Hahaha, helal olsun yenildim! Benden önce sen buldun ya!',
        'Dur tutma beni, denize karşı bir haykırayım: ŞAHANE BE!',
        'Bütün mevsim arayıp bulamadım bunu, ne beceriklisin be!',
        'Tamam pes ettim! Hediye işinde gerçekten benden iyisin!',
        'Hey, ağlamıyorum ki ben! Deniz rüzgârı gözüme kaçtı ya!',
        'Cidden unutmamışsın ha! Geçen avaz avaz istediğim şey bu!',
        'Harika! Bu akşam iskele ziyafeti benden, kimse karışmasın!',
        'Bunu tam pruvaya asacağım ki bütün iskele görüp imrensin!',
        'Gerçekten çok sağ ol ya! …Bak bu kez nutkum tutuldu!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor işte, çabuk koş gel al hadi!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sağlam tut ha! Beğendiysen yüksek sesle söyle, haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yürüyüşte bile yarış var! Avluyu ilk kim turlar? Hadi başladık—',
        'Şu denize bak be! Bugün beyaz dalgalar insanın içini coşturuyor!',
        'Az önce arsız bir martı çöreğime göz dikti, bir baktım kaçtı, haha!',
        'Havuzdaki en koca balığa havalı bir ad taktım: Reis! Yakışmış değil mi?',
        'Haha, az önce kuzuyla yarıştım, dört ayakla bile beni geçemedi ya!',
        'Güneş tam kararında be! İşim bitsin denize dalıp doya doya yüzeceğim!',
        'Hey, bu ne ağırlık ya? Kaytarıyor musun yoksa derin düşüncede misin?',
        'Şu maden vagonu ne yavaş be! Sırtımda balık küfesiyle bile geçerim onu!',
        'Çiftlikte en gür ses bende valla! İtirazı olan varsa gelsin yarışalım!',
        'Bugün rüzgâr doğrudan denizden esiyor, mis gibi tuz kokusu! Oh be!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurluk korkak işidir derdim ama… tamam tamam, ben de giydim, haha!',
        'Buna yağmur mu denir ya? Açık denizdeki fırtınayı bir görsen!',
        'Öndeki koca su birikintisine bak! Var mısın, kim daha uzağa atlayacak?',
        'Yağmurda balıklar yüzeye çıkar, biraz dinsin de ağı öyle çekelim!',
        'Denize vuran yağmuru dinle bak! Sanki bize tezahürat yapıyorlar!',
        'Merak etme, iskeledeki tekneleri tek tek kontrol ettim; hepsi sapasağlam!',
        'Haha, şu hâline bak sırılsıklam olmuşsun! Denizci olan benim, sen değil!',
        'Yağmurda tekneyle açılamayınca yerimde duramıyorum, içim içimi yiyor!',
        'Rüzgâr kapüşonumu iki kez uçurdu! Bir daha uçurursa denize atlarım ha!',
        'Yağmur dinsin kabuk toplama yarışı yapalım! Yağmur sonrası kıyı dolar!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti, yemek vakti! Hızlı yüzün bakalım, ilk lokmayı kim kapacak!',
          'Şu uyanık yine birinci oldu! Haha, hırsı tıpkı bana çekmiş!',
          'İyi izle şimdi uzağa savuruyorum—hey, en uzağa kesin benimki gitti!',
          'Arkada sallananlar, hızlı gelmezseniz aç kalırsınız; benden demesi!',
          'Vay be, su yüzeyi ağızdan görünmüyor! Sabah iskelesinden bile şenlikli!',
          'Sen de bir avuç atsana! Yarışalım, kimin önüne daha çok balık toplanacak!',
          'Bol bol yiyip tombullaşın bakalım ki sizinle göğsümü gere gere övüneyim!',
          'Haha, kuyruğunu vurup yüzümü ıslattı! Bunun huyu amma sertmiş ha!',
          'Hepsini bir kerede dökme, köşedeki çekingenlere de bir avuç ayır tamam mı?',
          'Nasıl da kıran kırana kapışıyorlar! Yarışa çıkınca tıpkı ben!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Şamandıra battı bak! …Ay rüzgârmış ya, hareket yok; bu sayılmaz!',
          'Balık tutmada hiç yenilmedim ben! Bugün de birincilik bende!',
          'Şşş, çıt çıkarma! Aşağıda gölge var, kesin koca bir balık yanaştı!',
          'Rüzgâr karşıdan esip misinayı eğiyor ama asıl ustalık böyle belli olur!',
          'Balık beklemek insan beklemekten fena ya! Hadi ısır artık ufaklık!',
          'Sen de olta kapıp otur! İlk iri balığı tutan kazanır, yemek kaybedenden!',
          'Hıh, bu atış boş çıkarsa bir saat daha buradan kalkmam, inat değil mi!',
          'Haha, takıldı! Kovanın başında dur, öyle aval aval bakıp durma ya!',
          'Taptaze yem taktım şimdi, bu el kesin büyük zafer benim olacak!',
          'Dalga ayağıma vurdu, oh mis gibi serinledi! Aşağıdaki balıklar da uyanmıştır!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hey, bugün gözümü {item} üstüne diktim! İlk getiren kazanır ha!',
        'Var mısın yarışa? Bakalım ne kadar hızlı {item} bulup getireceksin!',
        'Bugün fena hâlde {item} istiyorum! Nasıl, sesim ta oradan duyuldu mu?',
        'Ağları çektikten sonra bir {item} olsa var ya, tadından yenmez!',
        'İtiraf edeyim, bütün gün aklımdan {item} çıkmadı; bu kez yenildim!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni gelip al artık, yoksa balıklara vereceğim bak!',
        'Gel al şunu ya, küreğim taşımaktan belini büktü valla!',
        'Hediyen kamarada güvende, tek damla değmedi; gel al!',
        'Saklanma ya, hediyen sana özel; korkma, ısırmaz valla!',
        'Hey, hediyen güvertede güneşlenip duruyor, gelip alsana!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin mi? Bugün balıklar benden bile tembel valla!',
        'Bugün iskeleye gelirsin diye bahse girdim, kazandım ha!',
        'Aman küreğe dikkat! …Çarpmadı değil mi? İyi bari, haha!',
        'Rüzgâr öyle sert ki az kalsın kıyıya geri savruluyordum!',
        'Şu yelkeni üç gün yamadılar, ne jilet gibi olmuş değil mi?',
        'Sana yeni bir şaka anlatayım… Dur, dün anlatmıştım galiba.',
        'Vay, balık takıldı! …Eh, yosunmuş ya, boşuna sevindim!',
        'Denizci düğümünü kaptın mı? Uzat elini, bir daha deneyelim.',
        'Sabah cebime sıcak çörek sıkıştırmışlar, ne kral tayfa be!',
        'Yine mi yanmışım? Haha, senle tamamen aynı tona geldik!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bana mı getirdin? Bugün kesin şanslı ayağımla kalktım!',
        'Sağ olasın ya! Bana böyle iyi davranınca hemen duygulanırım.',
        'Dur küreği bırakayım da iki elimle alayım, yakışanı bu!',
        'Vay, harikaymış! Geçen tuttuğum yırtık çizmeden iyi valla!',
        'Çok sağ ol, bu kez şaka yapmıyorum… Cidden, şakasız.',
        'Kamaramda en güzel yere koyarım da her gün gözümde olur.',
        'Hey tayfa, toplanın da bana ne hediye gelmiş bir görün!',
        'Haha, gelirken borç isteyeceksin sandım, korkuttun beni!',
        'Çekinmeden aldım gitti, gerçekten çok teşekkür ederim!',
        'Sana yine bir tencere balık çorbası borçlandım, yaz kenara!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Yok artık! Gerçekten bu o mu? Nereden buldun bunu sen ya?!',
        'Vay be, öyle bir şaşırttın ki ne diyeceğimi unuttum valla!',
        'Hayret, normalde ağzım iyi laf yapar ama dilim dolaştı…',
        'Bunu o kadar anlattım ki tayfanın başını şişirdim valla!',
        'Göster hele yakından… Vay canına, gerçekten beklediğim bu!',
        'Akşam balık çorbası benden! Bütün iskeleye ziyafet var ha!',
        'Ağlatacak mısın beni ya? Deniz rüzgârı zaten göz yakıyor!',
        'Bunu tam pruvaya uğur diye asacağım, her seferde yanımda!',
        'Tamam, şakayı bıraktım, ciddi söylüyorum: gerçekten sağ ol.',
        'Halime bak, sırıtmaktan elimdeki küreği suya düşürüyordum!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen kamarada seni bekliyor, unutma gelip al tamam mı?',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut bakalım, yolda kayıp da denize düşürme sakın!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Biraz karaya çıkıp bacaklarımı açayım dedim, kürek de teknede dinlensin.',
        'Hey, çitin oradaki kuzuya bak; tıpkı bizim tayfa gibi dalıp gitmiş!',
        'Bugün deniz çarşaf gibi, taze lavaş misali; vallahi ısırasım geldi!',
        'Dinle, maden vagonu yine tangır tungur geliyor; şakalarımdan dakik valla!',
        'Düz yerde ağır ağır yürümek sallanan güverteden ne kadar kolaymış, haha!',
        'Az önce havuzun yanından geçtim, balıklar borcum varmış gibi dik dik baktı!',
        'Aklıma şahane bir şaka geldi ama sonunu daha bağlayamadım; sonra anlatırım!',
        'Sen önden yürü dostum, ben arkandan geleyim de dalıp yine denize gitmeyeyim!',
        'Güneş güzelken biraz kemiklerim ısınsın, sonra ağları dinç kafayla onarırım.',
        'İskelede iki martı fena kapışmış, ayırsam mı? Yok ya, beni de döverler!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı işte: balıklar suda, ben yağmurda; ıslanmayan kalmadı, ha!',
        'Bu yağmurluğu tayfadan ödünç aldım, fena tuzlu balık kokuyor; pek yaklaşma!',
        'Böyle yağmurda denize çıkılmaz ya, bizimkiler kamarada iskambil çeviriyordur.',
        'Eyvah, bu kapüşon dikişten su alıyor; ensemde resmen özel yağmur yağıyor!',
        'Şu sağanağın sesini dinle, sanki biri güverteye avuç avuç fasulye serpiyor!',
        'Su birikintisine basmak mı? Ömrüm suyun üstünde geçti, etrafından dolanalım!',
        'Yağmur sert ama merak etme, bütün tekneleri kendi elimle çift düğümledim!',
        'Yağmurda bayat şaka yapmak harika oluyor, kimse gülmese de yağmur sesi örtüyor!',
        'Şemsiyen yok mu ya? Gel yağmurluğuma sığın—ay dur, ikimize pek yetmedi!',
        'Yağmur dinsin kıyıda kabuk toplayalım, hangi kayada bol çıkar avucum gibi bilirim!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti, yemek vakti! Sıraya girin bakalım, cüsseye güvenip kaynak yok ha!',
          'Şu tosun yine ilk lokmayı kaptı! Be kardeşim, biraz rejim mi yapsan artık?',
          'Suya bir avuç attım mı koca havuz bir anda fokur fokur kaynıyor, haha!',
          'Ağızlarını açmış nasıl da dizilmişler, öğle yemeği zilini duyan ben gibiler!',
          'Ağır ağır yutun ya, boğazınıza kılçık kaçarsa sırtınıza vuracak kimse yok!',
          'Az önce yeni yemin tadına baktım… Haha, şaka şaka, yem yenir mi hiç!',
          'Köşede saklanan şu utangaçlara da birkaç avuç fazla atayım da mahrum kalmasınlar.',
          'Afiyetle yiyip kocaman olun bakalım, büyüyünce sizi besleyen beni unutmayın ha!',
          'Sen de mi balık besleyeceksin? Elini suya fazla indirme, hızını alamayıp ısırırlar!',
          'Valla havuzdakiler denizdekilerden çok daha uslu, bir seslendin mi toplanıyorlar!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Bak bak, şamandıra oynadı… Eyvah, boşuna heyecanlandım; dalgaymış meğer!',
          'Balık tutmak hem sabır işi hem de işin ucunda taze akşam yemeği var, değil mi?',
          'Bugün deniz rüzgârı öyle esiyor ki neredeyse benim şapkayı da oltaya takacak!',
          'Geçen gün kan ter içinde tek bir yırtık çizme çektim, bugün eşini bulsak bari!',
          'Şşş, aşağıdakilerin kulağı pek deliktir; sohbeti biraz kısık sesle edelim ha.',
          'Misinayı güzelce saldım, şimdi sabırsızlanma sırası aşağıdaki balıklarda!',
          'Sen şu yüksek kayaya otur dostum, orası kuru; dalga ayakkabına ulaşmaz.',
          'Bu oltayı tayfa zorla elime tutuşturdu, balık tutamazsam suç tamamen oltada!',
          'Balık beklerken can sıkıntısına en iyi şaka gider, bir tane anlatayım mı?',
          'Bugün şansım yaver gider de iri bir balık çekersek, akşam çorbanın yarısı senin!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sana bir şaka: dün rüyamda bile {item} diye sayıklamışım… Vallahi gerçek!',
        'Bugün {item} gelse var ya, sevincimden ayağımın altındaki tekne sallanır!',
        'Bütün iskeledeki tayfa {item} beklediğimi biliyor, bir tek sen kaldın ha!',
        '{item} deyince… Düşünmesi bile koca bir balık tutmaktan keyifli valla!',
        'Arada şakayı bırakıp ciddi konuşayım: bugün gerçekten {item} istiyorum.',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hediyen tezgâhın üstünde duruyor; hadi gel al!',
        'Hadi çabuk gel al hediyeni, birazdan yeni partiye bakacağım!',
        'Hediyen çoktan hazır ya, iki adımlık yol; gelip alıver!',
        'Al bakalım, ölçüsünü elimle aldım; tam işine yarar bu!',
        'Hey, hediyen burada! Peşinden koşturup zorla mı vereyim ya!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Şunu bir ölçeyim… Tamamdır, dökül ne var?',
        'İkinci makine yine inat edip tıkandı, söküp taktım da düzeldi!',
        'Dur dur, şu ölçü hiç tutmuyor ya; iki çizgi eksik kalmış!',
        'Hey, söyleyeceksen çabuk söyle; elimde üç acil iş bekliyor!',
        'Kumpasımı kim aldı yine ya? Kullanıp yerine koyan yok!',
        'Şu dişliye bak, dümdüz erimiş; birazdan kesin değiştirmeli.',
        'Oh, az kalsın parmağımı kıstırıyordum be! Ucuz atlattık!',
        'Öğle yemeği mi? Fırsat mı kaldı ya, şu parti bitsin yerim!',
        'Baksana, şu somun hiç sıkılmamış; böyle savsaklık olmaz!',
        'Oh, tam zamanında geldin ya! Şu tahtanın ucundan bir tutuver!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bana mı getirdin? Süpermiş be, çok sağ ol!',
        'Eyvah, ellerim yağlı ya! Kenara koy, silip hemen alırım!',
        'Hey, bayağı iyiymiş bu ya; tam iş görecek cinsten!',
        'Çok sağ ol ya! Hiç bekletmeden hemen açıyorum bak!',
        'Vay, ne hoş duruyor ya! Gerçekten çok teşekkürler!',
        'Vay be, tam da bunun eksik olduğunu nereden bildin?',
        'Sağ olasın! Bir dahakine sana dişli ayarlamayı da gösteririm!',
        'Tamamdır aldım gitti! E öyle dikilme, gel bir el at bari!',
        'Ha, bir de hediye mi getirdin? Bana ne zahmet ediyorsun ya!',
        'Hemen alet kutusuna kilitleyeyim de orada sapasağlam dursun!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hah, tam bu işte! Ölçmüştüm, milimi milimine tutuyor!',
        'Nereden bildin bunu ya? Öylesine bir kere ağzımdan kaçmıştı!',
        'Dur kıpırdama, yağlı elimi bir sileyim… Tamamdır, ver bakalım!',
        'Vay canına, şahane bu be! Ne zamandır aklımdaydı ya!',
        'Tamam, günahını almışım; beni hiç dinlemiyorsun sanmıştım!',
        'Tamamdır, işe beş dakika mola! Şunun tadını çıkarayım biraz!',
        'Çok sağ ol ya! Beni boşuna bir yol tepmekten kurtardın!',
        'Haha, sevinçten elimi ayağımı nereye koyacağımı şaşırdım be!',
        'Tamam, helal olsun sana; bu kez hakkını teslim ettim!',
        'Oh be, harika oldu! Bu akşam hemen iş başına koyarım bunu!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen çoktan hazır, hadi gel al artık!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Tamamdır, şimdi sıradaki işe koşalım!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Biraz bacaklarımı açıp hemen döneceğim, içeride dünya kadar iş bekliyor!',
        'Bu yol kaç metre acaba… Göz kararı bir yirmi gibi, sonra ölçeyim bari.',
        'Maden vagonunun tekeri yamuk dönüyor, şu takır tukur sesi duydun mu?',
        'Ağılın kapı kasası iyice yamulmuş ya, gözüme batıyor; birine düzelttireyim!',
        'Hadi biraz hızlan ya! Yürüyüşe çıktık diye bu kadar da sallanılmaz ki!',
        'Azıcık güneşlenip hemen dönerim, elim durduk yere alet arayıp duruyor!',
        'Depodan yeni mal çıkmış diye duydum, gidip kalitesine bir göz atayım!',
        'Kıyıdaki rüzgâr ne sertmiş be, az kalsın çizimimi elimden uçuruyordu!',
        'Şu tarla sınırı düz mü çekilmiş… Hı, fena değil, pek sapmamış.',
        'Öyle dikilip bakma ya, hadi yetiş de yürürken konuşalım!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı, işlemehanenin camını sıkıca kapatmalı; tahtalar nem kapmasın!',
        'Bu yağmurluğun kolu ne uzunmuş ya, iki kat kıvırdım hâlâ elime dolanıyor!',
        'Vay be, su ne çabuk birikmiş! Oluğu biraz daha genişletmek şart oldu.',
        'Çizimi yağmurluğun içine sıkıca sakladım, bir köşesi ıslansa çıldırırım!',
        'Yağmurda işler ağır aksak gidiyor, içim sıkıldı da iki tur atmaya çıktım.',
        'Aman o çukura basma ha! Ayakkabını aşar valla, az önce ölçtüm!',
        'Yağmur amma sıkı bastırdı ya, kolay kolay dineceğe de benzemiyor!',
        'Yağmurun gürültüsünden duyulmuyor ki, biraz yüksek konuşsana!',
        'Ayakkabılarım sırılsıklam oldu, hemen değişip işe döneyim; vakit kaybetmemeli!',
        'Yağmurlu havada makineler hemen paslanır, bir kat daha yağ sürmeli; not ettim!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ben açık sözlüyümdür: bugün canım {item} istiyor ya!',
        'Elimdeki işin tıkır tıkır yürümesi için bir {item} eksik kaldı!',
        'Ölçtüm biçtim, şu an tek eksiğim {item} işte!',
        'Yürürken söyleyeyim de aklında kalsın: bugün {item} istiyorum!',
        'Elimde bir {item} olsa var ya, işi iki kat hızlı çıkarırım!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sana ayırdığım hediye hazır oldu ya, müsait olunca uğrayıp al.',
        'Tezgâhın kenarına senin için bir hediye koydum, aklında olsun.',
        'Hediyen hazır duruyor, hiç acele etme; ne zaman istersen gel al.',
        'Bir dahaki gelişinde hediyeni de yanına almayı unutma tamam mı?',
        'Sana vereceğim bir hediye var ya, burada bekliyorum seni.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin, geç otur bakalım; şu son vuruşu da yapıp geliyorum.',
        'Şu aralığa bir bak, iki hafif vuruşla cuk diye oturur yerine.',
        'Bu adımda hiç acele olmaz ya, yavaş yavaş gidelim; iyice izle.',
        'Bugün tahtalar biraz nem çekmiş, önce güzelce havalandıralım.',
        'Öğrenmek istiyorsan acele etme, önce tokmağı rahatça tutalım.',
        'Tüh, bu parça biraz şaşmış; hiç dert etme, baştan yaparız.',
        'Rende bıçağını sabah güzelce biledim, şimdi yağ gibi kayıyor.',
        'Şu vuruşun sesini dinle, hafif boğuk; demek ki tam oturmamış.',
        'Bu zıvanayı sabırla üç kez yaptım, ancak üçüncü içime sindi.',
        'Yorulduysan biraz soluklan bakalım, taze sıcak çay demledim.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin bunu? Çok sağ ol ya, önce tokmağı bırakayım.',
        'Vay, ne kadar özenli yapılmış ya; el emeği göz nuru değil mi?',
        'Gerçekten çok sağ ol, elimden düşürmeden sık sık kullanacağım.',
        'Hep böyle yerinde, ölçülü şeyler seçersin; çok hoşuma gitti.',
        'Bir saniye bekle ya, önce elimdeki talaşları güzelce silkeleyeyim.',
        'Sağ olasın… Pek hediye almadığımdan süslü laf edemiyorum ya.',
        'Tezgâhın kenarına koyayım da başımı kaldırınca hep gözümde olsun.',
        'Hı, gerçekten pek güzel bir şeymiş bu, çok teşekkür ederim.',
        'Bunun için mi zahmet edip geldin? Otur da biraz dinlen bakalım.',
        'Aldım gitti o zaman, bir dahakine ben de sana bir şey yaparım.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Geçen öylesine bahsettiğim şey değil mi bu? Gerçekten hatırlamışsın!',
        'Bunu ne zamandır aklımdan geçiriyordum… Nasıl teşekkür etsem ki.',
        'Hemen gitme de şuna yakından güzelce bir göz atayım bakalım.',
        'Şu sağlam işçiliğe bak, sıradan bir şey olmadığı ilk bakışta belli.',
        'Yavaş yavaş kendim biriktirip alırım diyordum, ne güzel sürpriz oldu.',
        'Ah… Öyle sevindim ki bir an ağzımdan ne çıkacağını bilemedim.',
        'Bugünkü işi azıcık kenara bırakayım da şunun tadını çıkarayım.',
        'Nasıl buldun bunu ya? Epey arayıp uğraşmışsındır mutlaka.',
        'Bunu ömür boyu gözüm gibi saklayacağım, gerçekten çok sağ ol.',
        'Böyle bir sevinç, elde sağlam bir iş çıkarmaktan bile güzelmiş.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen tezgâhın üstünde duruyor ya, vaktin olunca gel al.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut bakalım, dönüş yolunda bir yere çarpıp çizilmesin.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Biraz çıkıp yürüyeyim dedim, işe ara verince insanın zihni açılıyor.',
        'Şu çitlerin aralığına bak, milim şaşmamış; yapan epey sabırlıymış.',
        'Maden vagonunun tekeri demir kaplı ahşapmış, bir gün açıp bakmak isterim.',
        'Denizden rüzgâr estikçe ahşap nem çeker, bunu hiç akıldan çıkarmamalı.',
        'Yavaş yavaş yürüyelim, acelemiz ne; avlu burada duruyor, bir yere kaçmaz.',
        'Şu ağacın dalı ne güzel büyümüş, tam tokmak sapı olur; şimdilik kıyamam.',
        'Adımların artık ne kadar oturaklı olmuş, ilk geldiğin güne göre çok sağlam.',
        'Depo kapısının menteşesi hep gıcırdıyor, bozuk değil ya; biraz yağ istiyor.',
        'Yürürken içimden adımlarımı sayarım, saydıkça gönlüm öyle bir sakinleşir ki.',
        'Ağılın tahtasından bir köşe kemirilmiş; koyun bile iyi ağaçtan anlıyor bak.',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı işte, neyse ki işlemehanedeki tahtaları dün sıkıca örttüm.',
        'Yeni yağmurluk başta biraz sert oluyor, giydikçe yumuşar; yeni tokmak gibi.',
        'Dinle bak, yağmur damlası tahtaya başka, taşa bambaşka sesle vuruyor.',
        'Yağmurda hava epey nemli oluyor, bugün rende yerine ince işlere bakalım.',
        'Ağır ağır yürü tamam mı, taşların üstü yosun tutmuş; kayıverirsin.',
        'Bak, bütün su doğuya doğru akıyor; demek ki o taraf biraz daha alçak.',
        'Böyle ince ince yağarken oturup bir konuyu baştan sona anlatmak pek hoş.',
        'Yağmurluğun eteği azıcık ıslandı ama dert değil, dönünce ateşte kuruturum.',
        'Üşüdün mü acaba? Bende küçük soba yanıyor, canın isterse gelip ısın.',
        'Yağmur dinince ağaç biraz şişer ya, tutkal işini birkaç gün bekletelim.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Baştan anlatayım bakalım: bugün gönlümden {item} geçiyor ya.',
        'Bir fırsat bulsam da şu {item} işçiliğine yakından baksam diyorum.',
        'Her vuruşun arasında aklımdan hep {item} geçip duruyor ya.',
        'Hiç acele etme, bugün vaktin olursa bana bir {item} getirebilir misin?',
        'Doğrusu bugün canım {item} istiyor, işte bu kadar basit.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni tertemiz sardım bile, gönül rahatlığıyla gel al.',
        'Sana bir hediye ayırdım ya, almaya gelmeden elini bir sil!',
        'Hediyen en üst rafta, zerre toz konmadı; hadi gel al.',
        'Sana hazırladığım hediye hazır duruyor, müsait olunca uğra.',
        'Hediyeyi kapakla sıkıca örttüm, gelince kendin açarsın.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oradan konuşsan yeter ya, ocağa pek sokulma da toz olmasın.',
        'Tezgâhı yeni pırıl pırıl sildim, baksana ayna gibi parlıyor!',
        'Bugünkü parti şaşılacak kadar temiz çıktı ya, ne nadir şey!',
        'Eyvah, koluna toz bulaşmış… Sakın benim odamda silkeleme ha!',
        'Gözlüğüm yine buğulandı ya, tertemiz sileyim de öyle konuşalım.',
        'Sabahki kazan biraz bulanıktı, dayanamayıp döktüm; baştan aldım.',
        'Hı, beni bulduğuna göre bir işin mi var? Anlat bakalım.',
        'İçeri girmeden elini yıkadın mı? Temizse gelip yakından bak.',
        'Şu rengin berraklığına bir baksana, içime öyle sindi ki!',
        'Bu bez artık yıkansa da ağarmıyor, yenisini çıkarma vakti.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Paketi de pek temizmiş, çok teşekkürler.',
        'Hı, bu gerçekten çok hoşuma gitti ya, sağ olasın.',
        'Çok sağ ol, hemen dolaba kaldırayım da tek zerre toz konmasın.',
        'Bir saniye bekle lütfen, önce şu tozlu eldivenleri çıkarayım.',
        'Bunu kendin mi seçtin? Zevkin fena değilmiş ya, tam benlik.',
        'Sağ olasın, pek süslü laf edemem ama içtenlikle sevindim.',
        'Rengi ne hoşmuş ya, bakınca insanın içi açılıyor; tertemiz!',
        'Biraz yaklaştır da bakayım… Hı, en ufak kusur yok; gayet iyi.',
        'Hı… Gerçekten pek güzelmiş ya, çok beğendim.',
        'Sağ olasın, bir dahakine fırından çıkışı izlemene izin veririm.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… tam da ne zamandır aklımdan çıkmayan şey değil mi?!',
        'Tek bir kusuru bile yok ya, bu kadar temizini nereden buldun?',
        'Dur hemen uzatma, önce ellerimi tertemiz silmem lazım!',
        'Bunu dolabın en temiz gözüne koyacağım, kimsecikler dokunmasın!',
        'Öylesine bir kere ağzımdan çıkmıştı, gerçekten aklında mı tuttun?',
        'Işığa tutunca cam gibi parlıyor, tıpkı hayal ettiğim gibi!',
        'Aman, gözlüğü takmayayım şimdi; çıplak gözle çok daha net!',
        'Ay, az önce gülümsedim mi? …Peki, elimde olmadan gülümsedim.',
        'Bu nadide parçaya gözüm gibi bakacağım, kimse elini süremesin!',
        'Çok sağ ol ya! Bugün fırını yakmayalım, oturup bunu izleyeyim.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni tertemiz silip kaldırdım, istediğin zaman gel al.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut tamam mı, dönüş yolunda sakın toz toprak bulaşmasın!',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bütün sabah atölyeyi pırıl pırıl sildim, çıkıp biraz hava almak iyi geldi.',
        'Avlu fena sayılmaz, epey derli toplu… Şu köşedeki yapraklar hariç.',
        'Maden vagonu geçerken hep toz kaldırıyor, sakın arkasından yürüme ya.',
        'Deniz havası hep tuz taşıyor, dönünce gözlüğümü yine güzelce silmeli.',
        'Şu kuzular sevimli olmasına sevimli de yünleri hep biraz çamurlu ya.',
        'Havuzun suyu ne kadar berrakmış, böyle duru şeylere bayılırım işte.',
        'Eyvah, ayakkabının altı çamur olmuş! Sakın az önce geçtiğim yere basma!',
        'Güneş tam kararındayken hem biraz ısınayım hem bezimi serip kurutayım.',
        'Kısa bir tur atıp hava alayım dedim, birazdan dönüp atölyeyi toparlarım.',
        'Şu taş ne dümdüzmüş ya, güzelce silsen ayna gibi yüzünü gösterir valla.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağdı ya, havadaki bütün toz toprak yıkandı; ne ferah oldu!',
        'Bu yağmurluk yepyeni, dün akşam içini dışını özenle sildim bir de.',
        'Eyvah, eteğine yine çamur sıçramış… Dönünce hemen silip temizlemeli.',
        'Yağmurda nem artınca su lekesi kalır, ocağı bir kat daha silmek şart.',
        'Öndeki su birikintisine sakın basma ya… Evet, sana diyorum işte!',
        'Yağmur suyu bayağı berrak görünüyor, biraz biriktirip alet durulasak iyi.',
        'Gözlüğüm yağmur damlasıyla doldu ya, buğudan önümü göremez oldum!',
        'Hı, bu yağmurun sesi pek sakin ve duruymuş; hiç de fena değilmiş ya.',
        'Tabanıma yine azıcık çamur bulaştı, atölyenin kapısına paspas koymalı.',
        'Şu yağmur bir dinsin, bütün avlu pırıl pırıl yıkanmış olacak; bekliyorum.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Doğrusu canım {item} istiyor ya, ama tertemiz olanından olsun!',
        'Raftaki en temiz göz hâlâ boş duruyor, özellikle {item} için ayırdım.',
        'Elimde bir {item} olsa ışığa tutunca kim bilir ne berrak parlar.',
        'Ocağı pırıl pırıl sildim ya, şimdi de aklıma {item} düştü bak.',
        'Elinde {item} varsa aman iyi koru, başkalarının eli değmesin ha!',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen çoktan hazır be! Bizzat seçtim, kalitesi şaşmaz!',
        'Gel al hediyeni, ayarını tek tek kendi gözümle yokladım!',
        'Hediyen süzgecin hemen yanında duruyor, hadi gelip alıver.',
        'Al bakalım, sana ayırdığım hediye; halis muhlis sağlam maldır!',
        'Ben de sana bir hediye ayırdım ya, gel de al bakalım.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Tam zamanında, ateşi nasıl ayarladığıma iyi bak!',
        'Şu süzüntüye bak, berrak mı? Söyle bakalım, gözün alışmış mı?',
        'Bu kazan dünkünden bile has oldu ya, aradaki farkı kaptın mı?',
        'Tüh, bu eldiven yine delinmiş be! Birazdan sağlamca yamamalı.',
        'Dün aceminin biri zanaatıma şans dedi, hıh! Ne anlar ki!',
        'Ustalık mı öğreneceksin? Acele etme, önce üç kez beni izle!',
        'Ateş kıl payı şaşsa çıkan tadın bütün ayarı bozulur gider!',
        'Bu ölçüyü iki haftadır kurcalıyorum, has kıvama ramak kaldı!',
        'Geçen sorduğun püf noktasını gece çözdüm, birazdan anlatırım!',
        'Biraz daha yaklaş be, asıl rengi buradan bakınca görülür!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Hı, bakışta belli; epey sağlam malmış!',
        'Sağ olasın ya, hiç nazlanmadan aldım gitti o zaman!',
        'Haha, aferin aferin! Senin gözün günden güne açılıyor be!',
        'Dur şu eldiveni çıkarayım da öyle alayım… Tamam, ver bakalım!',
        'Halis malmış valla, dönünce işçiliğini enine boyuna incelerim.',
        'Çok sağ ol ya, tam da elimde kullanacağım türden bir parça!',
        'Hah, işte böyle! Seçimin yerinde, işçiliği de taş gibi!',
        'Bunun için mi kalkıp geldin? Eyvallah, bu inceliğini unutmam!',
        'Öylesine alıp geçmediğin belli, bu ihtiyar gözden kaçmaz ha.',
        'Sağ olasın! Bir dahakine sana sandıktan birkaç sır öğretirim!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay be, bu… evet evet, aradığım nadide parça tam da bu!',
        'Helal olsun sana, bu kez has malın alasını bulup getirmişsin!',
        'Kaç diyar aradım da bulamadım ya, nereden çıkardın bunu?',
        'Haha, şahane, harika be! Gerçekten çok teşekkür ederim!',
        'Bir göz atayım hele… Hı, ayarı tastamam; kusur bile yok!',
        'Öylesine bir laf etmiştim, aklında mı tuttun? Helal olsun!',
        'Haha, bugün keyfim pek yerinde; sana bir ustalık sırrı daha!',
        'Süzgeç biraz bekleyiversin, şimdi bütün aklım şuna bakmakta!',
        'Böyle nadide bir parçayı benden sonrakilere özenle bırakmalı!',
        'Çok sağ ol ya… Süslü laf bilmem, bütün yüreğimle söyledim!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen çoktan hazır duruyor, hadi gelip alıver!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sağlam tut ha, halis muhlis has maldır bu!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Azıcık çıkıp dolaşayım dedim, süzgeç de dinlenmeli insan da be.',
        'Şu denizin rengine bak, kat kat duru; tıpkı has bir süzüntü gibi!',
        'Vagonun getirdiği taşların ayarını ta uzaktan tek bakışta anlarım.',
        'Havuzun suyu berrak olmasına berrak da bence daha da durulabilir.',
        'Gezinti de ustalık idmanıdır ya; göz dinlenir ama koku almaya devam!',
        'Tarlada yetişen o güzelim mahsuller er geç benim kazanıma girer.',
        'Etrafı mı süzüyorsun? Benim gibi gözlem yapıyorsun demek, aferin!',
        'Bugünkü gün ışığında süzüntü rengi şahane seçilir ama numune almadım.',
        'Eldiveni çıkarıp hava aldırayım, sabahtan beri parmaklarım bembeyaz oldu.',
        'Başından kalkmazmışım sözde; hıh, arada gezmeyi de bilirim ben!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur suyu berrak görünür ama içi tortu doludur, sakın içmeye kalkma!',
        'Bu yağmurluğun kumaşını kendim seçtim, sık dokuma; tek damla geçirmez!',
        'Yağmur bastırınca nem yükselir, atölyenin ateşini daha kararlı yakmalı.',
        'Şu su birikintisine bak, çamur dibe çökünce üstü durulur; usul hep aynı.',
        'Yağmur gürül gürül yağarken kimse bölmez, zanaat düşünmeye birebir!',
        'Bu yağmur ağır ağır düzenli yağıyor ya, hemen dineceğe benzemiyor.',
        'Eldiven ıslandı mı elden çıkmıyor, yağmurlu günde hiç takmıyorum!',
        'Yerler kaygan ha, benim bastığım izden gel; en sağlamı orası!',
        'Yağmurda hava ne ferah kokuyor ya, tıpkı yeni yıkanmış süzme bezi gibi.',
        'Yağmur dinince bir maşrapa toplayayım da içindeki tortuyu sana göstereyim!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sana açık konuşayım: canım {item} istiyor ama has mal olsun!',
        'Bana halis bir {item} bulabilir misin? Bu kez sana güvendim ha!',
        'Süzgeç dinlenirken benim aklım fikrim hep {item} üstünde ya.',
        'Bugün elime bir {item} geçse sana bir ustalık sırrı daha öğretirim!',
        'Hıh, benim de istediğim bir şey var elbet—o da {item} işte!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hediyen üçüncü raf ikinci gözde; sakın karıştırma ha!',
        'Hediyeni ayırdım duruyor, gelesin diye gün sayıyorum bak!',
        'Hediyen bende, gel al da bir de imza at… Şaka şaka!',
        'İçin rahat olsun, hediyeni ayrı koydum; mallara karışmadı!',
        'Çabuk gel al hediyeni, yoksa senden depo kirası keserim!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, hoş geldin! Mal mı arıyorsun, yoksa sırf beni mi?',
        'Tık—kırk yedinci kutu da tamam! Hadi bakalım, dökül ne var?',
        'Sabah iki koca araba mal indi, saymaktan parmağım yandı!',
        'Az önce üç kutu eksik diye tutturdular, kendileri yanlış saymış!',
        'Hey, elinde ne taşıyorsun öyle? Giriş çıkış kaydı yapıldı mı?',
        'Bu sayaç yine tutukluk yapıyor, birazdan yağ damlatmalı.',
        'Depoda bugün kaç kutu var bil bakalım; bilirsen çay benden!',
        'Haha, yüzünden belli; benden bir şey isteyeceksin değil mi?',
        'Şu yığına sakın yaslanma ha, devrilirse hesabını sorarım!',
        'Meşgul müyüm? Eh, idare eder; hayırdır, ne lazım bakalım?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Aferin sana be, çok sağ ol!',
        'Bunu stok defterine yazmam gerekmiyor, değil mi? Cebe attım!',
        'Heh, hiç belli etmiyorsun ama işini biliyorsun valla!',
        'Sağ ol ya! Bir tıkla sayayım—bir adet, ne eksik ne fazla!',
        'Oo, pek güzelmiş bu ya; gözün bayağı keskinmiş!',
        'Durduk yere hediye mi? Dur hesaplayayım, bir isteğin mi var?',
        'Aldım gitti, çok sağ ol! Kendi çekmeceme kilitleyeyim hemen!',
        'Kendin mi seçtin? Kendi aldıklarımdan bile şık duruyor valla!',
        'Çok sağ ol ya! Bir dahaki gelişinde sana sıradan öncelik!',
        'Süpermiş ya, tam benim kalemim; gerçekten çok sevdim!',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Dur dur, geçen gün bahsettiğim şey bu değil mi?!',
        'Hey, bunu nereden öğrendin ya? Kimseye çıtlatmamıştım!',
        'Ha, helal olsun! Bu kez bütün hesabımı altüst ettin!',
        'Ay… Öyle şaşırdım ki elimdeki sayaca basmayı bile unuttum!',
        'Bunu ararken neredeyse bütün depoyu altüst ettim be!',
        'Çok sağ ol ya! Bu keyifle bugün bir araba mal daha sayarım!',
        'Tamamdır, bu büyük iyiliği defterin ilk sayfasına yazıyorum!',
        'Normalde dilim pabuç gibidir ama şimdi ne diyeceğimi şaşırdım!',
        'Bu zehir gibi gözle gel de depoya mal seçmeme yardım et bari!',
        'En görünür göze yerleştireyim de her gün başımı kaldırınca göreyim!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor işte, hadi çabuk gel al!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut bakalım! Tık—depodan çıkış kaydı tamam!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tık—avludaki on ikinci koyun! Boş durmayayım diye öylesine sayıverdim.',
        'Gezmeye çıkarken bile sayacımı yanıma alırım, basmayınca elim boş kalıyor.',
        'Maden vagonu bugün kaç sefer yaptı? Ben biliyorum, hadi tahmin et!',
        'Tarladakiler hasat olunca benim depoya gelecek, şimdiden yüzlerine alışayım.',
        'Az önce kaç adım attığını çaktırmadan saydım ya, duymak ister misin?',
        'Havuzda kaç balık var? Valla sayamadım, durmadan sağa sola kaçışıyorlar!',
        'Güneşlenmek de resmi mola sayılır ya, sakın bu güzel yerimi kapma!',
        'Kıyıdaki teknedekileri üç kez saydım, tam beş kişi var; şaşmaz!',
        'Depo önüne bu kasaları kim yamuk yumuk yığdı ya? Dönünce baştan dizmeli!',
        'Yürürken aklıma bir hesap düştü, dert değil; hepsi kafamda kayıtlı!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı ya, hemen gidip depo çatısı akıyor mu bir bakayım!',
        'Sayacı yağmurluğun cebine sıkıca sakladım, ıslanırsa bir daha tıklamaz!',
        'Tık—beşinci su birikintisi! Bugün de avluda ne çok gölet olmuş ya!',
        'Yağmurda mal gelişi azalır, hazır biraz boşalmışken iki tur atayım dedim.',
        'Hey, depo kapısında dikilip durma ya! İçeri su girerse senden bilirim!',
        'Yağmur damlaları o kadar sık düşüyor ki saymaya yetişemedim, pes ettim!',
        'İçin rahat olsun, kasaları yüksekçe dizdim; yer su dolsa tek damla değmez!',
        'Yağmurluk bir beden büyük geldi, rüzgâr dolunca şişkin kutu gibi oldum!',
        'Yağmurda gelen giden az olur, ortalık sakinleşince hesap tıkır tıkır tutar.',
        'Yağmur dinince gelip iki kasa taşımama yardım edeceksin, sözleştik ha!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tık—bugünkü dilek listemde tek bir kalem var: {item}!',
        'Depoyu altüst ettim ama {item} bulamadım, sende var mı?',
        'Çoktan hesabını yaptım, bugün tek eksiğim {item} işte!',
        'Aklımda {item} var ya, bunu şimdiden senin hesabına yazayım mı?',
        'Gülme ya, üç kez sayıp emin oldum; yine {item} istiyorum!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Şey… sana ayırdığım hediye hâlâ bende duruyor ya.',
        'Sana ufak bir hediye hazırladım, vaktin olunca gelip alır mısın?',
        'Hediyen doğuda üçüncü sırada, istersen ben götüreyim seni.',
        'Iı, şey… sana vereceğim bir hediye var da beğenir misin acaba?',
        'Hediyeni güzelce hazırlayıp koydum, ne zaman istersen gel al.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Aa, merhaba… Depoda aradığın bir şey mi vardı acaba?',
        'Şey, beşinci sıradaki kutu kaymış da usulca yerine düzelttim.',
        'Az önce hepsini kontrol ettim, bugün bütün kutular yerli yerinde.',
        'Hangi malı arıyorsun? Adını söylemen yeter, hepsinin yerini bilirim.',
        'Günaydın ya… Bugün de işlerimizi ağır ağır halledelim olur mu?',
        'Bu kutu yeni geldi de en sağlam köşe neresi diye bakıyorum.',
        'Kusura bakma ya, dalmış değildim; içimden kutuları sayıyordum.',
        'Aslında sesini kısmana gerek yok ya, yakındayım; rahatça duyuyorum.',
        'Batıdaki kutuların yerini biri değiştirmiş… Keşke önceden haber verseler.',
        'Bugün avluda hava ne kadar güzel değil mi? Sen de sevdin mi?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ay, bana mı getirdin bunu? Gerçekten çok teşekkür ederim ya.',
        'Şey… böyle güzel hediye alınca nasıl teşekkür etsem bilemedim.',
        'Çok sağ ol ya, bunu gözüm gibi özenle saklayacağım.',
        'Birazdan kendi özel gözüme koyarım, orada tertemiz durur.',
        'Ne kadar güzelmiş ya, bakınca insanın içi sıcacık oluyor.',
        'Çok teşekkürler… Pek hediye almam da o yüzden çok mutlu oldum.',
        'Şey, kusura bakma ama… bunu şimdi usulca açıp bakabilir miyim?',
        'İçin rahat olsun, bunu sapasağlam ve düzenli bir yere koyacağım.',
        'Bunu benim için mi seçtin? Zahmet edip uğraşmışsın, çok sağ ol.',
        'Teşekkür ederim… Ay, yüzüm kızardı mı acaba? Kusura bakma ya.',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, bu tam da ne zamandır içimden istediğim şey değil mi?!',
        'Gerçekten hatırlamışsın ya? Kısık sesle sadece bir kez söylemiştim…',
        'Çok teşekkür ederim, o kadar sevindim ki avuçlarım sıcacık oldu!',
        'Ay, kusura bakma… heyecanlanınca ellerim hafiften titredi ya.',
        'Bunu hep çok istedim ama birine söylemeye çekiniyordum hep…',
        'Bunu en dipteki gözüme koyup özenle saklayacağım, hiç zarar gelmez.',
        'Şey… burnumun direği sızladı biraz; üzüntüden değil, çok sevindim!',
        'Aklımdan geçeni nasıl bildin ya? Ne diyeceğimi hiç bilemiyorum…',
        'Çok sağ ol ya, bu yıl aldığım en güzel hediye kesinlikle bu!',
        'Şey… buna bir kez sarılabilir miyim? Ay, yani hediyeye demek istedim!',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Şey… sana ayırdığım hediye bende duruyor, müsait olunca gel al.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkıca tutabildin mi? İyi bari, yolun açık olsun; yavaş git.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Aa, ne güzel tesadüf; ben de azıcık hava alıp esneyeyim diye çıkmıştım.',
        'Şu yığılı kasalara bak, ta buradan bile ip gibi düzenli görünüyorlar.',
        'Eyvah, bir kuzu ağır ağır buraya geliyor… Usludur, tos vurmaz değil mi?',
        'Avlu ne kadar genişmiş ya, depodan kat kat büyük; hâlâ tam alışamadım.',
        'Maden vagonunun o gürültülü sesi var ya, ben onu depodan bile duyuyorum.',
        'Denizin ucu bucağı görünmüyor, böyle sayamadığım şeyler beni biraz geriyor.',
        'Sen de mi yürüyüşe çıktın? Yavaş yürümem dert olmazsa biraz birlikte gidelim mi?',
        'A, ayağımın dibindeki şu taşı biri oynatmış galiba; dünkü yerinde değil.',
        'Dışarıda güneş biraz yakıyor ya, şu ağacın gölgesinde azıcık serinleyeyim.',
        'Havuzun kenarı pek sakin, rüzgârı da tatlı esiyor; böyle yerleri çok severim.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı ama bütün kasalar içeride düzenli duruyor, hiç dert yok.',
        'Bu yağmurluk bana biraz bol geldi galiba, kolları hep aşağı kayıp duruyor.',
        'Yağmur şırıl şırıl epey ses yapıyor ya, böyle kısık konuşsam duyabiliyor musun?',
        'Merak etme, kapıdaki kasaları çoktan içeri taşıdım; tek damla değmedi.',
        'Su birikintilerinin etrafından dolanıyorum, ıslak ayakkabı ses yapınca utanıyorum.',
        'Yağmurlu günde ortalık tenhalaşıyor ya, inanmazsın ama ben bu sakinliği seviyorum.',
        'Aa, yağmurluk giymemişsin… Islanma sakın, gidip içeriden bir tane getireyim mi?',
        'Az önce depo saçağında bir yerin usulca damlattığını gördüm, deftere not ettim.',
        'Yağmurluğa pıtır pıtır vuran damlalar sanki biri hafifçe kapı çalıyormuş gibi.',
        'Yağmur dinene kadar şu saçağın altında biraz daha durayım, sen de gelsene.',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Şey… kusura bakma ama bugün biraz {item} istiyorum galiba.',
        'Aslında epeydir canım {item} istiyor da sana söylesem olur mu?',
        'Elimde bir {item} olsa onu en dipteki gözümde özenle saklardım.',
        'Sakın acele etme ya, {item} ne zaman müsait olursa o zaman yeter.',
        'Alçak sesle bir kez fısıldayayım: {item}… Duyabildin mi acaba?',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır oldu bile! Gel de ne seçtiğimi tahmin et ya!',
        'Hadi çabuk gel al hediyeni, açınca yüzünü görmek istiyorum!',
        'Hediyen üçüncü rafta duruyor, yanındaki şişelere değme ha!',
        'Bak, defterime kocaman çizdim: hediyen hâlâ seni bekliyor!',
        'Hediyen burada işte! Alınca beğendin mi mutlaka söyle!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Vaaay geldin! Koş gel bak, şu şişe resmen renk değiştirdi!',
        'Yağmurda solucanlar niye çıkar ya? Sabahtan beri düşünüyorum!',
        'Dur dur şunu bir not edeyim… Tamamdır, hadi söyle ne var?',
        'Üçüncü deney yine şaştı ama tahmin et, acayip ilginç sonuç!',
        'Mis gibi ne ferah kokuyorsun ya! Yeni hasat edilen ekin mi?',
        'Şşşt, şu cam şişeye sakın dokunma ha; içinde usulca çökeliyor!',
        'Gece rüyamda bile deney yaptım, gözümü açar açmaz deftere yazdım!',
        'Koş bir bakıver ya, sence bunun rengi mavi mi yoksa mor mu?',
        'Eyvah, defterim yine ağzına kadar doldu; gidip yenisini almalı!',
        'Bu aralar avluda tuhaf bir şey gördün mü? Hadi bana da anlat!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vay, bana mı getirdin bunu? İçinde ne var, ne var acaba?!',
        'Ne acayip şey ya, bunu nasıl yapmışlar acaba? Biliyor musun?',
        'Çok sağ ol ya! Bunu defterime çizsem olur mu? Tek satırcık!',
        'Ne kadar güzelmiş! Bu harika rengi nasıl tutturmuşlar acaba?',
        'Aaa, bana tam bunu almak nereden aklına geldi? Ne güzel sürpriz!',
        'Çok teşekkürler, hemen defterimin yanına koyayım da hep bakayım!',
        'Yakından bir koklayayım… Mmm, ne mis kokuyor ya; çok sağ ol!',
        'Bir saniye yer açayım, masa ağzına kadar şişeyle dolmuş da!',
        'Ay, öyle çok sevindim ki! Bir daha yine beni görmeye gelir misin?',
        'Sağ olasın! Hemen pencereye tutup güneşte nasıl parlıyor bakayım!',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vaaay! Ta kendisi, ta kendisi! Bunu nereden bulup çıkardın ya?!',
        'Defterime kaç kere çizmiştim bunu! Bak bak, tam şu sayfada!',
        'Dur, derin bir nefes alıp sakinleşeyim… Yok yok, hiç olmuyor!',
        'Bunu istediğimi nereden bildin ya? Uykumda mı sayıkladım yoksa?!',
        'Harika, şahane be! Heyecanı geçmeden bütün detayları yazmalıyım!',
        'Deney masamın tam ortasına baş hazinem diye koyacağım bunu!',
        'Bunu ne zamandır arayıp duruyordum ya, sonunda gözümle gördüm!',
        'Çok teşekkürler! Bugün bütün deneyler iptal, sırf bunu inceleyeceğim!',
        'Ay kalbim pır pır atıyor ya… Şu anki duygumu da deftere yazsam mı?',
        'Doğru söyle, defterimi mi okudun? Yok mu? O zaman müthişsin be!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sana ayırdığım hediyeyi bende saklıyorum, hadi çabuk gel!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Açıp baktın mı? Hadi çabuk söyle bana, beğendin mi ya?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yürüyüş de saha gözlemi sayılır! Şu karıncaya bak, yükü kendinden iri!',
        'Havuzda niye hep halkalar çıkıyor ya? Balık nefesi mi, rüzgâr mı acaba?',
        'Yolda acayip ilginç yapraklar topladım, defterime kurutup saklayacağım!',
        'Kuzular otlarken niye hep aynı yöne dönüp duruyor ya? Sebebini biliyor musun?',
        'Maden vagonunun getirdiği taşlarda hiç görmediğim yeni bir şey çıkabilir!',
        'Deniz bir mavi parlıyor bir yeşil, ne acayip ya! Hemen not etmeliyim!',
        'Vay, bu çiçeği ilk kez görüyorum… Ay, görmüşüm ya; başka açıdanmış!',
        'Aşağıya bak, gölgen sabahkine göre ne kadar da kısalmış değil mi!',
        'Kulak kesilip saydım, avluda aynı anda en az yedi ayrı ses duyuluyor!',
        'Şşşt, sakın kıpırdama! Omzuna hiç görmediğim süper tatlı bir böcek kondu!',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı, yaşasın! Solucanlar çıkmış, tek tek kaç taneymiş sayacağım!',
        'Su birikintisine damlalar düştükçe iç içe halkalar açılıyor, şahane ya!',
        'Defterimi yağmurluğa sıkıca sakladım ama elim kaşınıyor, hemen not alsam!',
        'Yağmur suyunun tadı nasıl acaba? Hı… pek tadı yokmuş, hemen yazayım!',
        'Şu yaprağa bak, üstündeki damlalar niye hep boncuk gibi yuvarlak duruyor?!',
        'Yağmurluk biraz bunaltıyor ama defterim ıslanmasın diye mecburen giydim!',
        'Yağmur yağınca salyangozlar dökülmüş, kabuklarıyla nereye gezmeye gidiyorlar?',
        'Az önce bir şişecik yağmur suyu doldurdum, dönünce içinde ne var bakacağım!',
        'Şimşekle gök gürültüsü arası kaç saniyeydi ya? İçimden dikkatle sayıyorum!',
        'Yağmur dinince gökkuşağı çıkar mı acaba? Eni kaç metreymiş ölçmek istiyorum!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Şu {item} nasıl bir şeymiş iyice incelemek istiyorum, hem de bugün!',
        'Defterime kaç kere {item} çizdim ama gerçeğini hâlâ hiç görmedim ya!',
        'Acaba {item} elde nasıl bir his veriyordur? Aşırı merak ediyorum!',
        'Bugün elime bir {item} geçse deney masam resmen tamam olacak!',
        'Ay dur, şimdi aklıma şimşek gibi çaktı—bugün canım {item} istiyor!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hı? Aa, hediyen ya; defterimin hemen yanında duruyor, gel al.',
        'Hediyeni çoktan hazırladım… Dur, gününü karıştırmadım değil mi?',
        'Sana vereceğim bir hediye var ya, az önce baktım; kesin senin.',
        'Hediyeni nereye koymuştum… Hah, tam elimin altındaymış; gel al.',
        'Sana ufak bir hediye ayırdım da yolun düşünce uğrayıp alıver.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hı… Aa, geldin mi? Kusura bakma, tam bir konuya dalmıştım.',
        'Tesadüf mü diyorsun? Tuhaf ya, üst üste üç kez aynı sonuç çıktı.',
        'Heh, bir saniye dur; şu rakamlarda sanki ufak bir tuhaflık var.',
        'Büyüteçle bir bak, şu yaprağın damarları aslında çatallıymış.',
        'Dünkü tahminimden az önce vazgeçtim, heh; iyi ki bir daha düşündüm.',
        'Hı, az önce ne demiştin? Heh… kusura bakma ya, yine dalmışım.',
        'Şu tuhaf meseleye üç gündür kafa yoruyorum, hâlâ içinden çıkamadım.',
        'Bunun bir dayanağı var mı acaba? Emin değilsek bir daha bakalım.',
        'Koca defterin son sayfasına geldim, soruların yarısı hâlâ duruyor.',
        'Geç otur lütfen… Yani şurada boş sandalye var, ayakta kalma.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hı, bunu bana mı getirdin? Vallahi çok teşekkür ederim ya.',
        'Heh, okumaya dalıp fark etmemişim bile; gerçekten çok sağ ol.',
        'Şuna yakından bir göz atayım… Hı, doğrusu pek güzel bir parça.',
        'Çok teşekkürler, bir saniye şu elimdeki defteri kenara koyayım.',
        'Bunu almak nereden aklına geldi? Neyse kurcalamayayım, sağ ol!',
        'İşçiliği ne kadar inceymiş ya, sonra büyüteçle uzun uzun bakarım.',
        'Çok sağ ol ya, düşüncelere dalıp seni beklettim; kusura bakma.',
        'O zaman alayım bakalım… Heh, doğrusu içtenlikle çok sevindim.',
        'Tam da işime yarayacak bir şeymiş bu, gerçekten çok sağ ol.',
        'Beni de mi aklında tuttun? …Yani inceliğin için çok teşekkürler.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaa, bu tam da daha önce bahsettiğim o parça değil mi ya!',
        'Dur, bir daha dikkatle bakayım… Heh, şaşmaz; ta kendisi işte!',
        'Heh, hehehe… Kusura bakma ya, sevinçten kendimi tutamayıp güldüm.',
        'Şu araştırma bitince çıkıp kendim ararım diye düşünüyordum oysa.',
        'Tuhaf ya, nereden bildin? Bunu sadece defterime usulca yazmıştım.',
        'Öyle büyük sürpriz oldu ki… Dur bir soluklanıp kafamı toplayayım.',
        'Bunu ne zamandır bekliyordum ya, gerçekten çok teşekkür ederim.',
        'Bugünkü zor soruları kenara koyalım, başka bir şeye aklım gitmez.',
        'Ay, sevinçten düzgün bir teşekkür bile edemedim… Çok sağ ol!',
        'Gerçekten çok teşekkür ederim ya, bunu özenle saklayacağım.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen defterimin yanında duruyor, müsait olunca uğrayıp al.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sağlamca aldın değil mi? Heh, o zaman içim rahat.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hı, yürüyüşe çıktım güya ama yol boyu aklımda hep bir mesele dönüyor.',
        'Tuhaf ya, şu koyun dinlenmek için hep aynı noktayı seçiyor; tesadüf mü?',
        'Dalgaların kıyıya vuruş aralığı… Heh, kusura bakma; yine saymaya başlamışım.',
        'Şu bulut neye mi benziyor? Bana sorarsan henüz çözülmemiş bir bilmeceye.',
        'Vagonun bıraktığı iz düne göre hafif derinleşmiş, birazdan gidip ölçeyim.',
        'Havuzun suyu sabahla akşam arası kaç derece oynuyor acaba? Hiç ölçmedim.',
        'Aa, ben ne zamandır burada dikiliyorum? …Vay be, o kadar olmuş mu?',
        'Tarla kenarındaki şu otun yaprakları karşılıklı gibi, sonra bir daha bakayım.',
        'Sahi, dışarı çıkıp yürüyünce insanın zihni açılıyor; bunu kaç kez yaşadım.',
        'Sen soldan yürü ben sağdan… Heh, özel bir sebebi yok ya; alışkanlık işte.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Aa, yağmur mu başlamış… Düşüncelere öyle dalmışım ki hiç fark etmedim.',
        'Bu yağmurluğu da biri hatırlatınca giydim ya, heh; iyi ki giymişim.',
        'Kimi damla tıkır tıkır, kimi boğuk düşüyor; sesleri niye farklı, pek ilginç.',
        'Defter yağmurluğun içinde, açıp yazamıyorum; şimdilik hepsini aklımda tutayım.',
        'Su birikintilerinin şekline bakılırsa bizim avlunun zemini pek düz değilmiş.',
        'Akşama dek sürer mi diyorsun? Bulut yoğunluğuna mı baktın? Hı, mantıklı.',
        'Büyütecin üstü yağmur damlasıyla buğulanıyor, bu havada ayrıntı görmek zor.',
        'Hı, su birikintisinin içinde mi duruyorum? Heh, ayağım niye üşüdü belli oldu!',
        'Dışarıda şırıl şırıl yağmur yağınca daha rahat odaklanıyorum, en azından ben.',
        'Yağmur bir dinsin, tarla kenarına uğrayıp ıslak topraktan ne çıkmış bakayım.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Düşündüm taşındım, bugün en çok istediğim şey yine {item} galiba.',
        'Hı… Yol boyunca aklımdan hep {item} geçip durdu ya.',
        'Defterimde {item} yazıyor, yanına da üç soru işareti koymuşum.',
        'Elimde bir {item} olsa şu kafamdaki soru işareti belki çözülürdü.',
        'Heh, söylemesi biraz tuhaf ama bugün aklımda hep {item} var.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, geçip gittin! Üstünde adın yazan hediyeyi almıyor musun?',
        'Mavi ipli paketi kaç saattir ayırdım, gelip alsana artık!',
        'Elin boş mu bakalım? Hediyeni sağlam tutmadan bırakmam ha!',
        'Sevdiğin rengi unutmadım elbet, paketi aç da gör bakalım!',
        'Hediyen burada işte, sen sağlamca al da ben müşteriye bakayım.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ayak sesinden tanıdım bile, eşiğe hep ayağını sürtüyorsun ya!',
        'Uzat elini! Şu düğümü kaç kez öğrettim… Off, bir daha göstereyim!',
        'Mavi etiket dışa dönsün ki taşıyan görsün; bak, senin için çevirdim.',
        'Şu sandalye boş ya, otursana; dikilmenden ben yoruldum!',
        'Geçen yazın ne küçükmüş öyle! Neyse ki el yazını bir ben tanıyorum.',
        'Ayakkabının altı nasıl ıslanmış öyle! Kapıdaki bezle sil, kayacaksın!',
        'Ne acelen var, paketin köşesi batıyor ya! Katlayayım… Al bakalım!',
        'Hıh, mektubuna bakmadım ki! Kapağı açılacaktı da bastırıverdim!',
        'Öğrettiğin düğüm epey sağlammış… Bunu bir daha demem ha!',
        'Döndün mü? Taze çay çok sıcaktı da senin için biraz soğutayım dedim.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Alıcı Sili mi? …Ay benimmiş ya, ağzım alışmış; çok sağ ol!',
        'Pat diye uzatınca kargo sandım be! Dur, düzgünce elime alayım!',
        'Tezgâhta herkes elini sürer, kıyamam ki! Çabuk ver bana!',
        'Tamam tamam aldım işte! Ne koşuyorsun ya, daha teşekkür etmedim!',
        'Sırf bunu getirmek için mi bunca yol geldin? Gel bir su iç bari!',
        'Zevkin fena değilmiş hani… Tamam, pek güzelmiş; eve götüreceğim!',
        'Hey, kim beğenmedim dedi ya! Masayı yeni sildim, kuruyunca koyarım!',
        'Kendin mi seçtin bunu? Raftakilerden farklı duruyor, sevdim valla.',
        'Çekmeceme saklasam ne olmuş yani? Özel eşyalarımı oraya koyarım ben!',
        'Hediyeni aldım işte! Ne kıs kıs gülüyorsun ya… Tamam, biraz sevindim!',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ay, tam bu! …Çok mu bağırdım? Günlerdir arayıp duruyordum ya!',
        'Tezgâhtan usulca bir kez mırıldandım, onu bile mi duydun?!',
        'Hadi ver şunu, ne diye havaya kaldırıyorsun! İsteyen karşında ya!',
        'Çekmecede yerini çoktan ayırdım… Tamam bildin, epeydir bekliyordum!',
        'Sözde sakin kalıp teşekkür edecektim, bak etiketi ters tutmuşum!',
        'Bile bile sorma ya! Şu halimden, gülüşümden belli olmuyor mu?!',
        'Bunu nereden buldun ya? Yol zor muydu? Yaklaş da tek tek anlat!',
        'Dilek kâğıdını artık kaldırırım, arkasına adını yazacağım!',
        'Hıh, kimseye değişmem bunu! Benim için seçmişsin, lafı mı olur!',
        'En çok bunu istiyordum, çok sağ ol ya… Bu lafı bir kez daha derim!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'O paketi sana ayırdım duruyor, gel al da aklım kalmasın!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İpin ucunu dışta bıraktım çekince açılır, beğenirsen haber ver!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Azıcık güneşe çıktım ya… Kaytarmıyorum ki, bütün paketleri bağladım!',
        'Ağılın kapısındaki ipi ne biçim bağlamışlar ya, dayanamayıp yeniden bağladım!',
        'Maden vagonunun üstü açık kalmış… Off, laftan anlamazlar; gidip örteyim!',
        'Kıyıda rüzgâr ne sert, yakan kalkmış bak! Kıpırdama da düzelteyim şunu.',
        'Yürüyüşe çıktım ya, ne diye peşime takıldın? …İyi, madem beraber gidelim!',
        'Kimin çiçeği açtıysa rüzgâr estikçe mis gibi kokusu tezgâha kadar geliyor.',
        'Havuz kenarındaki en rahat oturulan taşı biliyorsundur, oturmadım deme sakın!',
        'Hıh, buradan geçmeni falan beklemiyordum ki! Öylesine dolaşmaya çıktım!',
        'Cebimde bir tek şeker kalmış bak… Al işte, şanslı günündesin!',
        'Depodan çıkan kasaların etiketi hep yamuk yapışmış, baktıkça sinirim bozuluyor!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Bütün yükü sıkıca örtüp de çıktım, boşuna benim yerime telaşlanma ya!',
        'Eyvah, kapüşonum mu yamulmuş? …İnsan biraz daha erken söyler ya!',
        'Şu hâline bak, yine yağmurluksuz fırlamışsın! Gel çabuk, yanıma sokul!',
        'Yağmurda teslimat gecikir, müşteri sorunca nasıl yatıştırsam diye düşünüyorum.',
        'Yerler gölet olmuş ya, benim bastığım izden yürü de ayakkabın ıslanmasın!',
        'Yağmur damlalarının paketlere patır patır vurduğunu duyunca içim sıkışıyor ya.',
        'Yağmurluğuma çift düğüm attım, fırtına çıksa açılmaz! Seninki sağlam mı?',
        'Bu yağmurun sesi de pek hoşmuş… Hıh, burada daha kalalım demedim ha!',
        'Dönünce ilk iş o ıslak ayakkabını değiştir, sakın üşüttüğünü görmeyeyim!',
        'Yağmur dinince tezgâhta birer sıcak çay içelim mi? …Yol üstü diye dedim!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hıh, aklımda {item} falan yok ki… Tamam, azıcık var!',
        'Dilek kâğıdımda {item} yazıyor… Hey, sesli okuma sakın!',
        'Çekmecedeki o göz hâlâ boş, sırf {item} için ayırdım!',
        'Biri bana {item} getirse paket düğümünü ekstra özenli atarım!',
        'Ne mi istiyorum? {item} işte… Bir daha tekrarlamam ha!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gitmeden bir uğra lütfen, sana söz verdiğim hediye hazır oldu.',
        'Sana ayırdığım hediyeyi özenle mühürledim, üstünde adın yazılı.',
        'Hediyen tezgâhın altında duruyor, gel de kendi elimle vereyim.',
        'Geçen günkü inceliğini hiç unutmadım, karşılığı burada seni bekliyor.',
        'Hediyen çoktan hazır, ne zaman müsait olursan gel; bekliyorum.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin, buyur otur; yanındaki sandalyeyi hep sana ayırırım.',
        'Hiç acele etme, ağır ağır anlat; sipariş dosyasını kapatmadım.',
        'Sabah bir teyze yarım saat dertleşip tek paket tuz aldı ya.',
        'Öğleden sonra yağmur yağacak gibi, gidip brandayı bir daha gereyim.',
        'Bu fiş ıslanıp silinmiş ya, müşteriyle yeniden teyit etmem gerek.',
        'Dün yolladığımız bütün yükler vaktinde ulaşmış, içim öyle rahatladı ki.',
        'Hı, sen yavaş yavaş anlatmaya devam et; can kulağıyla dinliyorum.',
        'Az önce bir çocuk paketini sordu, daha gelmemiş; birlikte bekledik.',
        'Bugün her zamankinden biraz daha sessizsin, çok mu yoruldun acaba?',
        'Mühür mumumuz tam bitmiş ya, öğleden sonra yenisini temin edeyim.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bunu bana mı getirdin? Çok sağ ol ya, önce dosyayı usulca bırakayım.',
        'Sipariş vermeye geldin sanmıştım, ne güzel sürpriz oldu; çok sağ ol.',
        'İçim rahat ederek alıyorum o zaman, gerçekten çok teşekkür ederim.',
        'Çok sağ ol ya, eve dönünce pencere kenarına koyup her gün bakarım.',
        'Öyle özenle paketlemişsin ki açarken ben de aynı incelikle açacağım.',
        'Bunun için zahmet edip buraya kadar gelmişsin, otur biraz soluklan.',
        'Sağ olasın… Bugün iş çıkışı yol boyu gülümseyeceğim galiba.',
        'Tam gönlüme göre bir şeymiş bu, beni düşündüğün için çok sağ ol.',
        'Kendi elinle mi seçtin? İlk bakışta anladım, gerçekten çok beğendim.',
        'Çok sağ ol, senden gelen bu inceliği hep aklımda tutacağım.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… bunu tam zamanında nasıl buldun? Gerçekten çok şaşırdım ya.',
        'Ay, o kadar sevindim ki az önce söyleyeceğim her şeyi unutuverdim.',
        'Evet, tam bu işte… Bunu ne zamandır içten içe bekliyordum ya.',
        'Kusura bakma, içim öyle bir ısındı ki bir an ne diyeceğimi bilemedim.',
        'Öylesine bir kere laf arasında söylemiştim, gerçekten unutmamışsın.',
        'Çocukken beklediğim hiç gelmedi, bu kez… sonunda kavuştum.',
        'Çok sağ ol ya… İçimde bir sürü söz var ama en içteni yine bu.',
        'Şuna biraz daha sessizce bakmama izin ver, azıcık; çok sevdim çünkü.',
        'İzninle oturup bir soluklanayım… Sen de otur, ayakta kalma.',
        'Böyle hediyeden sonra bugünkü siparişleri iyice özenle yapayım.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sana ayırdığım hediyeyi özenle mühürledim, müsait olunca gel al.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Kendi ellerimle sana teslim ettim ya, artık içim çok rahat.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Sipariş dosyasını tezgâhta bırakıp çıktım, ellerim boş yürümek pek ferah.',
        'Yürüyüş dediğin aceleye gelmez ya, anlatmak istediğin ne varsa ağır ağır anlat.',
        'Maden vagonunun ağır ağır çıkışını her gördüğümde sıradaki sevkiyatı hatırlarım.',
        'Denizin ufkunda bir tekne belirmiş, büyük ihtimalle teslimattan dönüyordur.',
        'Az önce bir kuzu bana doğru meledi, sözünü bitirsin diye durup bekledim.',
        'Avludaki onca patika içinde yük arabalarının en çok geçtiği yol işte bu.',
        'Bugün gökyüzü tertemiz, yola çıkacak yüklere kalın branda çekmeye gerek yok.',
        'Bu aralar epey yoğun olmalısın, işlerin ne kadar çok olsa da arada dinlen.',
        'Depodan yine birkaç koca kasa çıktı, öğleden sonra epey işimiz olacak gibi.',
        'Havuzun kenarında sessizce oturmak insanın içindeki sözleri toparlamasına birebir.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı ama için rahat olsun, çıkmadan brandayı iki kez sıkıca gerdim.',
        'Aa, yağmurluğunun yakası biraz gevşemiş; kıpırdama, hemen ilikleyivereyim.',
        'Yağmurlu günde teslimat biraz gecikir, müşterilere önceden haber veririm hep.',
        'Hiç acele etme, yağmurda taşlar kaygan olur; ağır ağır gidelim, yanındayım.',
        'Araba tekeri su birikintisinden geçerken sıçratır, biraz içeri doğru yürüyelim.',
        'Yağmurun şırıltısından birazını kaçırdım, zahmet olmazsa tekrarlar mısın?',
        'Bu yağmur ince ince düzenli yağıyor, akşama kadar pek dineceğe benzemiyor.',
        'Yağmurda gelen sipariş azalır, hazır fırsat varken mühür mumlarını tamamlayayım.',
        'Ayakkabın ıslandı mı? Tezgâhın arkasında kuru bez hazır, birazdan kurularsın.',
        'Yağmur altında avlu öyle sakinleşiyor ki seni böyle ağır ağır dinlemek pek güzel.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sana eksiksiz söylemek istediğim bir şey var: gönlümden {item} geçiyor.',
        'Hiç acele etme ya, müsait olduğun bir gün bana {item} getirebilir misin?',
        'Doğrusu bir süredir içimden {item} bekleyip duruyorum ya.',
        '…{item} işte, gülme lütfen; sadece içimden geçeni sesli söyledim.',
        'Bugün karşıma bir {item} çıkarsa gerçekten pek güzel bir gün olur.',
      ],
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen geldi! Tek kuruş istemiyorum, gönül rahatlığıyla al!',
        'Hey, hediyeni hep ayırıp sakladım; çekinme, gel al!',
        'Hediyen en üst rafta duruyor, satılık değil; sana özel!',
        'Gel bakalım, hediyen hazır! Bu alışveriş benden zarar, haha!',
        'Kuzeyden sana özel hediye getirdim ya, koş gel de bir bak!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! Bugün neye bakıyorsun? Bizde fiyatlar dosdoğrudur!',
        'Buna mı göz koydun? Gelişine bırakırım sana, kimseye çıtlatma!',
        'Biri bakırı gümüş diye yutturacaktı, ha! Beni kör mü sandı!',
        'Üç gün aralıksız yol teptim ya, ayakkabımın altı inceldi gitti!',
        'Oo, gözlerin parladığına göre güzel bir şey kestirdin; söyle hadi!',
        'Kuzeyde bu yıl yağmur dinmedi, gözde mallar hep zamlandı gitti.',
        'Pazarlık mı? Bayılırım! Hadi sağlam bir fiyat söyle de dinleyeyim!',
        'Aman hemen kaçma ya, otur iki laflayalım; ben de soluklanayım!',
        'Şu kumaşa bir dokun bak, hakiki birinci sınıf mal; tek hile yok!',
        'Bugün tezgâhı erken açtım, şimdiden tıkır tıkır üç satış yaptım!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bunu bana mı getirdin? Haha, bunda para üstü yok değil mi?',
        'Sağ olasın be! Senin şu açık sözlü, cömert hâline bayılıyorum!',
        'Vay, ne hakiki malmış be! Bunu hayatta rafa koyup satmam!',
        'Vay canına, benim raftakilerden bile parlak duruyor; çok sağ ol!',
        'Hiç nazlanmadan aldım gitti! Bir dahaki alışında büyük indirim!',
        'Çok sağ ol ya! Tam da buna ihtiyacım vardı, nereden bildin be?',
        'Haha, pat diye bedava hediye mi? Dur bir hakiki mi yoklayayım!',
        'Tamamdır, bunu özenle saklarım; kaç altın verseler satmam ha!',
        'Çok sağ ol ya, senin bu hediyenle bütün yorgunluğuma değdi!',
        'Gözün zehir gibiymiş, bir ara beraber mal seçelim senle!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vaaay! Ta kendisi, ta kendisi! Bunu nereden bulup çıkardın ya?!',
        'Üç kasaba gezdim de izini bulamadım, sen şıp diye getirmişsin!',
        'Aferin sana be, diyar gezen tüccardan bile usta çıkmışsın valla!',
        'Dur yakından yoklayayım… Halis muhlis hakiki mal! Şaşmaz valla!',
        'Dünyaları önüme serseler bunu satmam, kim gelirse gelsin satmam!',
        'Hahaha, bugün keyfim tavan! Tezgâhı erken kapatıp paydos edelim!',
        'Vay canına, bunca yıl yollardayım; bu kez beni cidden şaşırttın!',
        'Öylesine bir kere mırıldanmıştım, ben bile unutuyordum; hatırlamışsın!',
        'Helal olsun! Bundan sonra ben Selin seni has dostum bildim!',
        'Çok teşekkürler! Özenle sarıp saklayayım da yolda hiç sarsılmasın!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sana ayırdığım hediye bende duruyor ya, hadi gel al!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut bakalım! Tek kuruş borcun yok, için rahat olsun!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tezgâh önü biraz sakinleşti ya, çıkıp iki tur atıp piyasayı yoklayayım.',
        'Sizin şu avluda çıkan mallar var ya, kasabada her biri altın eder!',
        'Bu yılki yünlerin kalitesi pırıl pırıl, geçerken tek bakışta anladım!',
        'Denizden yanaşan teknede ne nadir mallar vardır kim bilir, hemen bakayım!',
        'Vagonun getirdiği o mallar kuzeyde iki katına gider, yeminle abartmıyorum!',
        'Hey, öyle peşimde dolanıp durma ya; gözüne kestirdiğin varsa açık söyle!',
        'Diyar diyar ticaret yaptım ama bu kadar düzenli, bereketli avlu az gördüm!',
        'Az önce uyanığın biri fiyatı öldürmeye kalktı, hah; avucunu yaladı gitti!',
        'Dönüşte doğu yolundan geçeceğim, o tarafta kaliteli kumaş kapış kapışmış!',
        'Bugün güneş pırıl pırıl, malları azıcık havalandırayım da rengi açılsın!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı ama muşambayı sıkıca çektim, tek mala damla değmedi!',
        'Yağmurda alışveriş biraz durgun olur, hazır fırsat varken soluklanayım!',
        'Bu yağmurluğu güneyde takas edip aldım, taş gibi; tek damla geçirmez!',
        'Yağmurda yollar çamur olur ya, sonraki sefere birkaç gün geç çıkarım artık.',
        'Yağmurluğun yok mu? Bende bol, sana ucuza vereyim… Şaka şaka!',
        'Yağmur böyle bastırdı mı bazı mallar hemen zamlanır, benden kaçmaz!',
        'Öndeki su birikintisine sakın basma ya, ıslak ayakkabıyla yol gidilmez!',
        'Yağmurda kalkıp gelen hakiki müşteridir, ona hep en dürüst fiyatı veririm!',
        'Yıllardır yollardayım, yağmur altında güneşli günden çok yol tepmişimdir!',
        'Yağmur dinince yeni gelen nadide malları dizeceğim, ilk seçme hakkı senin!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Gel bak, gel bak! İyi mal beklemez, geç kalırsan kapış kapış biter!',
          'Yolcu, bakmakla yetinme ya; elinle dokun da ne has malmış kendin gör!',
          'Heey—oradaki! Evet sana diyorum, gel de tezgâha bir göz at!',
          'Etiketler açık seçik ortada, genci yaşlısı fark etmez; şişirme fiyat yok!',
          'Müşteri çağırmak da ayrı ustalık ya, ses gür, göz de açık olacak!',
          'Gördün mü, şu kişi tezgâhıma üç kez göz attı; kesin uğrayacak!',
          'Boş durma da sen de bir seslen bari! Satıştan sana onda bir pay, haha!',
          'Taptaze yeni mallar indi! Kuzeyden sırtımda getirdim, elde bunlar kaldı!',
          'Kolum yorulsa da sallamaya devam, tezgâh ne kadar canlıysa müşteri o kadar gelir!',
          'Geçip gitme canım, almasan bile uğrayıp bir göz atıver!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Açık sözlüyümdür: bugün canım {item} istiyor, o kadar!',
        'Üç kasaba aradım da {item} bulamadım, sende kesin vardır değil mi?',
        'Şu {item} var ya, ilk gördüğüm anda gözüme kestirdim!',
        'Lafı dolandırmayalım: elinde {item} var mı? Çok istiyorum da!',
        'Bu sefer yola çıkmadan yanıma bir {item} alıp gitmek isterim!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sana ayırdığım hediyeyi tarttım bile, epey ağır basıyor; gel al!',
        'Sana ufak bir hediye ayırdım ya, ne para var ne pazarlık!',
        'Hediyen mal sandığında duruyor, başını da benim terazi bekliyor.',
        'Çabuk gel al hediyeni, yoksa iki gün daha durursa vermeye kıyamam.',
        'Hediyen çoktan hazır ya, bir gün yolun düşerse uğrayıp alıver.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, hoş geldin! Pirinç terazimi yeni parlattım, nasıl parlıyor bak?',
        'Hava bugün pek tatlı, işlere gelince… haha, idare ediyoruz işte.',
        'Sahi, hiç kendini terazide tarttığın oldu mu? …Şaka şaka.',
        'Geçen yolda sağanağa yakalandık, terazimle ağaç altına sığındık.',
        'Bunu mu beğendin? Hiç acele etme, eline alıp iyice incele.',
        'Buyur otur soluklan biraz, çayım var ama biraz soğumuş ya.',
        'Dün biri sahte ağırlıkla beni kandırmaya kalktı, kibarca uğurladım.',
        'Bu terazi on yıldır benimle, doğrusunu istersen benden bile şaşmaz.',
        'Aklına ne takılırsa rahatça sor, bildiğimi dosdoğru anlatırım.',
        'Oo, yine buluştuk! Doğru söyle, beni mi özledin mallarımı mı?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Önce terazide bir tartayım… Şaka şaka, sağ ol!',
        'Hı, gerçekten zor bulunur güzel bir parça bu; çok teşekkürler!',
        'Oo, bana bedava hediye veren pek nadir çıkar; terazim bile şaştı!',
        'Çok sağ ol ya, sandığın en dibine saklarım; hayatta satmam bunu.',
        'Ne isabetli seçmişsin ya, sende doğuştan tüccar gözü var valla!',
        'Aldım gitti o zaman, bir dahaki gelişinde çayı sıcacık tutarım!',
        'Çok teşekkürler… Doğrusunu istersen bu kez hiç şaka yapmıyorum.',
        'Beni bilerek borçlu çıkarıyorsun değil mi? Peki, seve seve kabul!',
        'Avuçta ne güzel bir ağırlığı var ya, tam kararında; çok sağ ol!',
        'Çok sağ ol, gözüm gibi saklayıp uzun yollarda da yanımda taşırım.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay canına… Bu kadar nadide şeyi sen nereden bulup çıkardın ya?',
        'Yıllardır diyar diyar aradım izi yoktu, sen bir çırpıda bulmuşsun!',
        'Normalde dilim iyi döner ama bugün beni resmen şaşırttın!',
        'Bir tartayım diyecektim de… vallahi kefeye koymaya bile kıyamadım!',
        'Çok sağ ol ya… Derin bir nefes alıp şu heyecanımı yatıştırayım.',
        'Bir dahaki güney seferinde şansımı denerim diyordum, ne sürpriz oldu!',
        'Laf arasında öylesine söylemiştim, gerçekten aklında mı tuttun ya?',
        'Şahane, harika! Bugün hiç itiraz yok, paydosta bir içecek benden!',
        'Bunu pirinç terazimin yanına asacağım, nereye gitsem her gün görürüm!',
        'Tamam tamam, bu kez kesin sen kazandın; sana tamamen pes ettim!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sana ayırdığım hediye mal sandığında duruyor, vaktin olunca gel al.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sağlam tut bakalım, ağırlığı kesinlikle tam ve yerindedir!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tezgâhı terazime emanet ettim, çıkıp iki adım atayım da kemiklerim açılsın.',
        'Şu koyuna bak, ne güzel beslenmiş… Merak etme, canlı hayvan almam!',
        'Maden vagonu seferde kaç okka çeker? Göz kararı şıp diye tuttururum.',
        'Deniz rüzgârı epey tuzlu esiyor, dönünce terazimi yine güzelce silmeli.',
        'Sizin avluda şöyle ağır ağır turlamak bütün gün dağ yolu yürümekten keyifli!',
        'Oo, buradaymışsın! Sana bir laf edecektim ama… ay, dilimin ucundaydı unuttum!',
        'Tarladaki mahsullerin hepsi bir örnek, dışarıda satarken ayıklamaya gerek yok.',
        'Depoya yine yeni mal indi değil mi? Yaklaşmadan ayak sesinden anladım bile.',
        'Güneşe çıkınca insan da terazi de ısınıyor, dilim bile daha yumuşak dönüyor.',
        'Biraz yavaş yürü ya, benim ihtiyar kemikler… Haha şaka, daha gencim ben!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı, terazimi üç kat kalın beze sardım; benden bile sıkı giyindi!',
        'Bu yağmurluk biraz eskidi, iki yama yedi ama yağmuru hâlâ taş gibi kesiyor.',
        'Yağmurlu günde yolda kimse olmaz, ticaret de bir gün mola versin ne güzel.',
        'Damlaların ne düzenli yağdığına bak, tıpkı benim terazim gibi; ne eksik ne fazla.',
        'Yerler kaygan, ağır ağır gidelim; ben düşsem kalkarım ama teraziye bir şey olmasın!',
        'Doğrusu yağmurlu hava çay içip sohbet etmeye birebir; kimsenin acelesi yok.',
        'Su birikintisinde gri gök yansımış, pek hoş… Yazık ki sandığa koyup satılmıyor.',
        'Yağmur bastırdı mı piyasa fiyatları biraz oynar, zihnimden ufak bir hesap yapayım.',
        'Eyvah, ıslandın mı? Gel benim tezgâhın altına sığın, koca tentem var!',
        'Yağmur dinse de çamurlu yollar iki gün kurumadan yola çıkmak pek akıllıca değil.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Gelin bakalım, mallara bir göz atın; acele yok, inceleyip öyle karar verin!',
          'İçiniz rahat olsun, terazim kıl payı şaşmaz; inanmazsanız kendi elinizle tartın!',
          'Geçen dostlar hiç çekinmesin, yaklaşıp iki göz atmak tamamen bedava!',
          'Güle güle… Hey, sahiden dönüp son bir kez daha bakmayacak mısınız?',
          'Müşteri çağırmak da terazi silmek gibidir ya, aceleye gelmez; hep sabır işi.',
          'Yeni sandık daha yeni açıldı, elde birkaç nadide parça var; bitince yok!',
          'Oradaki pek tanıdık geldi ya… Haha şaka şaka, gel de otur iki laflayalım!',
          'Tezgâh başında el salladım durdum, hep eski dostlar geldi; böyle de pek şenlikli.',
          'Fiyatı dürüst, tartısı tam—bu sözü on yıldır alnım açık söylüyorum!',
          'Bugün güneş de güzel, gelip geçen de bol; el sallamayı hiç bırakmamalı!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Laf arasında şaka gibi ama ciddi söylüyorum: canım {item} istiyor.',
        'Pirinç terazimin yanında ufak bir yer boş, oraya {item} pek yakışır.',
        'Doğrusu yıllardır aradığım {item} bugün yine aklıma düşüverdi.',
        'Bu kez hiç pazarlık etmeyeceğim, sadece bir {item} istiyorum ya!',
        'Bu sefer yanımda ne götürmek isterim bil? {item} işte, şakasız!',
      ],
    },
  },
};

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
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Dur, hediyeni almayı unutma sakın!',
        'Hediyeni hazırladım, önce onu aradan çıkaralım mı?',
        'Bugün hediye alma sırası sende ya, gel bakalım!',
        'Elindeki iş bitince uğra tamam mı, hediyen bende.',
        'Hediyen çoktan hazır, bir sen eksiksin!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! İşler biriktiyse sıraya koyalım mı?',
        'Yavaş ol ya, kapıdan üç iş birden getirdin sanki!',
        'Acele etme canım, bir su iç de en acilini söyle.',
        'İki iş çakışırsa önce hangisi bekleyebilir diye sorarım.',
        'Sen de bazen en sondaki işi önce yapmak ister misin?',
        'Aman, o desteyi dağıtma! Dizmesi epey sürer.',
        'Bir ara iki kâğıt uçtu da peşlerinden avluyu turladım!',
        'Plan mı değişti? Anlat, birlikte düzene koyalım.',
        'Şu yazıma bak ya, aceleden ben bile okuyamıyorum!',
        'İşin bitti mi? Bitmediyse de otur biraz, ne olacak.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ay, bana mı bu? Yeni görev kâğıdı sandım valla!',
        'Şu kalemi bırakayım… Hah, şimdi alabilirim!',
        'Bana da vakit ayırmışsın ya, sağ ol!',
        'Aldım bile! Bugün deftere güzel bir anı daha eklendi.',
        'Sağ ol ya! Bunu bugünkü listenin en başına yazacağım.',
        'Şey… ne diyecektim ben ya? Aman boş ver, çok sağ ol!',
        'Hep iş geliyor, bu kez sürpriz geldi!',
        'Kendin mi seçtin? Çok teşekkür ederim!',
        'Ay, benden önce davrandın ya! Ben de sana alacaktım.',
        'Seve seve aldım! Hadi ayakta kalma, otur biraz.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, tam da istediğim şey! Gerçekten bulmuşsun!',
        'Dur dur, bir şey deme, doya doya bir bakayım ya!',
        'Vaktim olunca alırım diye en sona yazmıştım ya…',
        'Ay, bugünkü planım altüst oldu, hep senin yüzünden!',
        'Ufacık dileğimi bile unutmamışsın, teşekkürler!',
        'Ay, sevinçten teşekkür etmeyi unuttum. Sağ ol!',
        'Ellerim titriyor valla… Ay, öyle bakmasana ya!',
        'Ben ne zaman arasam derken sen bulmuşsun bile.',
        'Bunu yazayım da yaşlanınca okuyup yine güleyim!',
        'E bu iyiliğin karşılığı listede en başa geçer artık!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor, işin bitince gel al tamam mı?',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Tamam, bunu da listeden çiziyorum o zaman!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bir nefes alayım dedim, liste yapmaktan gözüm yoruldu ya.',
        'Kuzular da sıraya girse saymak ne kolay olurdu!',
        'Gelip geçeni izlerim, kimin ne zaman işi çok hemen anlarım.',
        'Yol kenarına bir bank koysak da iş çıkışı herkes dinlense.',
        'Sence herkesin gününü planlayan biri de geç kalır mı?',
        'Yürürken gözün hep listede olmasın. Ben ağaca çarptım da!',
        'Aramızda kalsın, cebimde hâlâ iki iş kâğıdı taşıyorum ya.',
        'Yürüyünce kafam açılıyor, işleri daha rahat sıralıyorum.',
        'Bil bakalım en başa hangi işi yazdım? Hihi, söylemem ki!',
        'Avluyu bir turladım mı kim boşta, kim koşturuyor hemen anlıyorum.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Cebimdeki kâğıtlar sakın ıslanmasın, üç kat yağlı kâğıda sardım!',
        'Yağmurda avlu sakinleşiyor ya, listeyi kafam rahat toparlıyorum.',
        'Su birikintilerini dolanmak da vakit alır. Biraz pay bırakalım.',
        'Yağmurda yoldakilere vakit tanıyalım, acele edip düşmesinler.',
        'Yağmur şakır şakır vurdukça biri beni acele ettiriyor sanki ya.',
        'Yağmurluğun yoksa bir yere sığın, acele etme olur mu?',
        'Yağmurda boş oturulmaz ki, yarın ilk sıraya ne yazsam diye düşünüyorum.',
        'Şapkadan hep su damlıyor ya, not alırken başımı eğmekten yoruldum.',
        'Bu yağmura yakalanan kuryeler için kuru havlu ayırayım.',
        'Yağmur dinsin de öyle çık. Islanan kâğıt zor okunur.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Yoğun olsam da dileğimi unutmadım. Bugün {item} istiyorum!',
        'Bil bakalım en alta gizlice ne yazdım? {item}!',
        '{item} gelir belki diye listeleri öyle hevesle diziyorum ki!',
        'Gönlümden {item} geçiyor. Sakın görev sanma!',
        'Bu kez dilek sırası bende. Hımm… {item}!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni hazırladım, vaktin olunca uğra lütfen.',
        'Aslında özel bir konu var da… Hediyeni bugün alabilirsin.',
        'Hediyen burada bekliyor, gel de kendin teslim al.',
        'Hediyeni bugünkü plana özellikle yazdım, müsait olunca gel.',
        'Hediyen için teşekkür ederim. Bunu da sen al lütfen.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Merhaba! Görev için mi uğradın, yoksa yolun mu düştü?',
        'Bir saniye, şu satırı bitireyim… Evet, seni dinliyorum.',
        'Yarın buluşalım derken saati de sormadan edemem.',
        'Eyvah, mürekkep hafif dağılmış. En iyisi baştan yazayım.',
        'Dünkü kayda üç kez baktım, hata benimmiş… Kusura bakma ya.',
        'Şey, “şu” dediğinde hangisi olduğunu gösterebilir misin?',
        'Otur lütfen, hesap tutmadığımda o kadar ciddi değilim ya.',
        'Mürekkep bitmek üzere ya, yanında yedek kalem var mı?',
        'Listeyi kontrol ederken sonlara doğru daha da titizlenirim.',
        'Değişen satırları tutarsızlık olmasın diye tekrar okurum.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bu bana mı? Bir saniye, önce defteri kapatayım.',
        'Sağ ol ya! Tarihi not etmem gerekmez, değil mi? Alışkanlık…',
        'Teslim aldım… Yani şey, gerçekten çok teşekkür ederim!',
        'Teşekkür ederim. Bu inceliğini tarihiyle not düşeyim.',
        'Bunu iş defterine değil, kendi defterime yazacağım.',
        'Hediye alırken çok mu resmî duruyorum? Çok sevindim oysa.',
        'Çok sağ ol, deftere yazmasam da bugünü hiç unutmam.',
        'Görev değiştirmeye geldin sandım, oh, ne güzel sürprizmiş!',
        'Aldım, benim için özenle seçtiğin belli. Teşekkürler.',
        'Buraya kadar zahmet ettin, çok sağ ol, aklımda tutarım.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aklımdan bir daha geçirdim. Evet, tam istediğim bu!',
        'Sen… dileğimi bile bu kadar iyi hatırlıyor musun?',
        'Dur, derin bir nefes alıp bir daha bakayım… Ta kendisi!',
        'Defterin arkasına gizlice yazıp utanarak çizmiştim bunu.',
        'Normalde dilim tutulmaz da… Gerçekten çok teşekkürler!',
        'Dileğimi harfi harfine hatırlamana biraz mahcup oldum.',
        'Alışveriş listeme yazmıştım. Artık üstünü çizebilirim.',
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
        'Hava durumunu not ederim. Gün içinde kaç kez değiştiğini bile.',
        'Çıkmadan defteri kapattım, yürürken biraz kafamı dinlemek lazım.',
        'Çiftliği turlamak kaç dakika sürer? Saate bakıp ölçesim var.',
        'Tarla sıraları ne kadar düzgünse bakınca o kadar rahatlıyorum.',
        'Gezerken adımlarımı da mı sayayım? Hım… O da eksik kalsın.',
        'Yürürken bugünkü planı zihnimde toparlamak iyi geliyor.',
        'Sen de mi hava almaya çıktın? Ne güzel, biraz birlikte yürüyelim mi?',
        'Düzgün dizilmiş sandıkları görünce saymadan edemiyorum.',
        'Oturacak düz bir taş arıyorum, üstünde iki satır not da alabilsem ne iyi.',
        'Bir an bir görevi unuttum sandım… Oh, düşününce çoktan yazdığımı hatırladım.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur girmesin diye yağmurluğu en üst düğmesine kadar ilikledim.',
        'Defteri yağmurluğun en içine, göğsüme sakladım; kesin ıslanmaz.',
        'Nemden mürekkep dağılıyor ya, bugün doğrudan kurşun kaleme geçtim.',
        'Yol kaygan. Su birikintilerinin çevresinden geçmek daha güvenli.',
        'Yağmur saat kaçta başladı acaba? Saati de not etmek istiyorum.',
        'Mürekkep yağmurda dağılırsa yazıyı temize çekmek bile zor.',
        'Yağmurda sesler karışıyor, buluşma saatini iki kez soruyorum.',
        'Şemsiye zarif ama yağmurluk daha rahat, iki elim de serbest kalıyor.',
        'Su birikintisindeki yansımam yamuk yumuk ama geçerken yine de bakıyorum.',
        'Yağmur dinmeden avluyu yine tam tur dolanayım dedim, alışkanlık işte.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Özel bir ricam olacak… Bugün aklımda {item} var.',
        'Defterin arkasındaki ince yazı okunuyor mu? {item} yazdım.',
        'İşi bir yana bırakalım. Bugün gönlümden {item} geçiyor.',
        'Zahmet olmazsa {item} için etrafa göz atar mısın?',
        'Dileğimi de açıkça yazdım. Bak, {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Bir saniye canım, hediyeni elden vermek istiyorum ya.',
        'Hediyen hazır. Lütfen bu küçük armağanımı kabul et.',
        'Nihayet sıra bana geldi ya, vaktin olunca bir uğra.',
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
        'Benim için özenle seçmen bile beni mutlu etti.',
        'Çok teşekkür ederim, bu inceliğini hiç unutmayacağım.',
        'Ay halime bak, sevinçten anahtarları düşürüyordum!',
        'Ne ince düşünmüşsün ya, bizimkilere ballandıracağım.',
        'Hediyeni çok beğendim. Ne güzel zevkin var!',
        'Beni düşündüğün için sağ ol. Gitmeden bir çay iç.',
        'Gönül rahatlığıyla aldım. Bir daha zahmet etme, gel yeter.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… Tam gönlümden geçen bu. Ne zahmet ettin!',
        'Kusura bakma canım, sevinçten diyecek söz bulamadım.',
        'Küçük dileğim için zahmet etmene öyle sevindim ki.',
        'Bir saniye lütfen, oturup sakin sakin doya doya bakayım.',
        'Nasıl teşekkür etsem… Ah, yüzüm kızardı, gördün mü?',
        'Hayalimdekinin aynısı! Hatta daha bile güzelmiş ya!',
        'Aslında işler bitince kendim seçerim diyordum…',
        'Bu sevinci günlüğüme yazayım da okudukça mutlu olayım.',
        'Ufacık dileğimi bile aklında tutmuşsun, mahcup oldum ya.',
        'Bugün ne güzel bir gün oldu ya… Yürekten sağ ol canım.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni çoktan hazırladım canım, vaktin olunca gel al.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Eline ulaştı işte, yolda giderken sıkı tut tamam mı?',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Bir dolaşayım dedim. İşler nasıl, yardıma ihtiyacı olan var mı?',
        'Masama iki çiçek koysam albümü açınca mis gibi kokar.',
        'Belimdeki anahtarlar şıngırdadıkça geldiğimi taa uzaktan anlıyorlar.',
        'Dışarıda işe dalanlar su içmeyi unutur, sıkça hatırlatmalı.',
        'Yorulduysan dinlen. Başkalarına baktığın gibi kendine de bak.',
        'Albümü açınca baktım da, avlu ilk geldiğin günkü tadını hâlâ koruyor.',
        'En sevdiğim ses herkesin gülüşü. Duyunca içim rahat eder.',
        'Yavaş yürüyelim mi? Çiftliğin her köşesi görülmeye değer.',
        'Depo kapısı biraz sıkışmış, yağlatmak lazım; aklımda tutuyorum.',
        'Güzel bir gün sofrayı avluya kursak da hep birlikte yesek mi?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Çocukluğumdan beri yağmuru severim. Sesi bile huzur verir.',
        'Bu yağmurluk yılların yadigârı, kolu azıcık sızdırıyor ama ne olacak.',
        'Islananlar olursa önce kuru giysiler verelim, olur mu?',
        'Dinle bak, depo çatısına vuran yağmur her ezgiden güzel geliyor.',
        'Taşlar kaygan, koluma gir lütfen… Ay dur, benim sana girmem lazımdı!',
        'Yağmurda dışarıda çalışanlar adımlarına dikkat etmeli.',
        'Yağmurda bir tencere zencefil çorbası yaparım, ıslananlar içsin.',
        'Yağmurda çiftliğin renkleri koyulaşıyor, albümdeki resimler gibi.',
        'Saçaktan akan suyu kovaya toplasak çiçeklere ne iyi gelir.',
        'Çok ıslanma, geniş bir saçağın altına sığın istersen.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Yaprakları toplayıp tarlaya gübre yapacağız, hiçbiri ziyan olmasın.',
          'Avlu derli toplu olunca herkesin girip çıkarken içi açılıyor ya.',
          'Yoldan geçenlere yer kalsın diye kenardan içe süpürürüm.',
          'Bu süpürge yeni bağlandı, hışır hışır öyle güzel oturuyor ki ele.',
          'Azıcık yana çekil lütfen, toz kalkıp da ayakkabıların kirlenmesin.',
          'Her gün özenle süpürünce avlunun sevgiyle bakıldığı hemen belli olur.',
          'Süpürgeyi her elime aldığımda çiftliğe ilk gelişimi hatırlarım.',
          'Bizimkiler hep biz yapalım der ama ben kendi elimle süpürmeyi seviyorum.',
          'Yolu güzelce süpüreyim de konuklarımız rahatça yürüsün.',
          'Şurayı da bitireyim canım, sonra içeri geçip birer sıcak çay içelim.',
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
        'Dün komşu çiftlikle bayağı lafladım, harika haberler var!',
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
        'Ha, tam yeni haritayı gösterecektim, benden önce davrandın!',
        'İşte zevk buna denir! Biz iyi anlaşıyoruz demiştim ya!',
        'Bana özel mi? E o zaman göğsümü gere gere alırım valla!',
        'İşte hediye dediğin! Sen bu işi biliyorsun!',
        'Çok sağ ol dostum! Bir dahakine içecekler kesin benden ha!',
        'Hah, hediyeni görünce planı unuttum! Sağ ol.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay be! Dileğimi de unutmamışsın. Dost dediğin böyle olur!',
        'İşte bu, işte bu! Ne zamandır istiyordum, helal olsun sana!',
        'Dur dur, yakından bakayım… Tabii ya, ta kendisi bu!',
        'Vay canına, hazırladığım bütün havalı laflar aklımdan uçtu!',
        'Sana sağlam bir borçlandım bak, hesabıma yaz çekinme ha!',
        'Boş bir vaktimde seçerim diyordum, sen benden hızlı çıktın!',
        'Gerçekten bulmuşsun! Artık herkese hava atarım!',
        'Dur kıpırdama, bu anı aklıma kazıyayım… Tamam, çok sağ ol!',
        'Beni ne iyi tanıdığını herkese anlatırım, tutma beni!',
        'Hediye seçiminde sen kazandın! Ama ölçü işini bana bırak!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni çoktan seçtim, gel de zevkimi bir gör bakalım!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nasıl ama? İyi seçmişim değil mi, zevkime güven!',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Oo, sen de mi geziniyorsun? İyi denk geldi, harika bir fikrim var!',
        'Tarlalar sıra sıra mı olsun, çember mi? Ben sıraya oy veririm!',
        'Maden girişine bir gölgelik yapsak sence nasıl olur?',
        'Planı kuzuya sorsam kesin daha çok çayır ister!',
        'Hayret, avluyu yine adımladım ama geçen seferden üç adım farklı çıktı!',
        'Haritaya benzeyen bulut gördün mü? Az kalsın birini çiziyordum!',
        'Gel, iki laf edelim! En iyi fikirler yürürken çıkıyor.',
        'Depo yolu geniş olsun ki iki araba karşılaşınca rahat geçsin!',
        'Yol boyu banklar olsa herkes daha sık yürüyüşe çıkar mı dersin?',
        'Fikir ver bakalım, bütün çiftliği çizmek için nerede durmalı?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda da çıkılır canım! Tahliye oluğu açık mı, gözümle görmem lazım!',
        'Hey, bu yağmurluk bir beden büyük olmuş, yürürken yelken gibi şişiyor!',
        'Eyvah, az kalsın suya basıyordum! …Haha sorun yok, harita sapasağlam!',
        'Yağmurda ölçüm yapılmıyor, harita hemen ıslanıyor. Sıkıntıdan patladım!',
        'Yağmurda su nerede toplanıyor görürüz, sonra çakılla doldururuz!',
        'Yağmur mu daha gür, benim sesim mi? Doğru söyle ha!',
        'Tam çay demleyip çiftliğin planını konuşacak hava, ne dersin?',
        'Ayakkabıyı ıslatmayan bir yol haritası çizsem işe yarar mı?',
        'Yahu şu kapüşon sürekli gözüme düşüyor, bir el atıp tutuverir misin?',
        'Bu yağmur bir dinsin, tertemiz avlu yeni çizilmiş harita gibi parlar!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Hey, süpürmek de teknik ister! Rüzgârı arkana aldın mı yarı yarıya rahat!',
          'Süpürürken yola bakıyorum, kalkmış taş varsa gözümden kaçmaz!',
          'Ha! Süpürürken aklıma şahane bir fikir geldi, anlatayım mı ister misin?',
          'Yeni süpürdüm, basmaya kıyamıyorum! Ha, yol da yürümek için ya!',
          'Yaprak süpürürken rüzgârın yönü belli oluyor. Çizerken işime yarar!',
          'Temiz zeminde ölçü çizgileri çok daha net görünür!',
          'Yardıma mı geldin? Kim daha hızlı ve temiz süpürecek, var mısın?',
          'Vallahi koca avluyu şöyle temiz süpürmek, tam plan çizmekten yorucuymuş!',
          'Yapraklar hep aynı köşede birikirse orası rüzgâr almıyor demektir!',
          'Şurayı da çabucak bitireyim ha, sonra dün gece çizdiğim yeni planı göstereyim!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Valla bugün aklım fikrim {item}!',
        'Bil bakalım bugün ne istiyorum? Bilemezsin… {item}!',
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
        'Bu kez sıra bende işte! İtiraz yok, hemen al bakalım!',
        'Hediyen hazır! Kuzu benim kucağıma, hediye sana, hihi!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin! Bak bak, kuzum kucağımda ne uslu duruyor!',
        'Kuzuma seslensene! Yavaşça ama, ürkmesin.',
        'Acıkınca öyle meliyor ki! Anlıyorum, yemeği soruyor!',
        'Bil bakalım en çok nereme ot yapışıyor? Saçlarıma!',
        'Hadi sev onu ya! Yavaşça, hah işte, sırtından aşağı!',
        'İkiz gibi iki kuzun olsa adlarını ne koyardın?',
        'Ay, önlüğü kollamalıyım! Kuzum ucunu kemirmeye bayılır!',
        'Dürüst ol: kuzu mu, buzağı mı? İkisi de demek yok ha!',
        'Kuzu sana meliyorsa selam veriyor demektir!',
        'Kaçan bir civcivin peşinde kaç tur attım, yetişemedim!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vay, gerçekten bana mı? Kuzuma hava atacağım şimdi!',
        'Çok sağ ol ya! Kuzu bak bak, bana özel hediye gelmiş!',
        'Hehe, öyle mutluyum ki gülüşümü saklayamıyorum değil mi?',
        'Ay, kucağımda kuzu, bir de hediye! İki elim daha olsa!',
        'Ne güzel sürpriz! Bunu bana vermek nereden aklına geldi?',
        'Bugün biraz halsizdim ya, bunu görünce resmen canlandım!',
        'Sağ ol, sağ ol! Kuzu büyüyünce ilk sana göstereceğim!',
        'Ay, sevinçten teşekkür etmeyi unutuyordum!',
        'Sevincimi kuzuma anlatacağım! Hem de iki kere!',
        'Bayılarak aldım ya! Bugün resmen en şahane gün oldu!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaa! Gerçekten bu o ya! Yanılmıyorum değil mi, tam bu!',
        'Vay, nasıl seçtin? Söylesene, ben de öğrenmek istiyorum!',
        'Duygulandım, ağlayacağım ya… Olmaz, kuzu bakıyor!',
        'Ufacık dileğimi bile hatırladın mı? Çok tatlısın!',
        'Dur bir iki zıplayayım… Hah tamam, gerçekten çok sağ ol!',
        'Kuzu bak bak! Dileğim gerçekten gerçek oldu, yaşasın!',
        'Sana sarılabilir miyim? Utandıysan ben de kuzuya sarılırım!',
        'Ay, artık rüyamda bile kahkaha atarım!',
        'Daha çok beklerim sanıyordum. Ay, çok sağ ol!',
        'Bu yıl aldığım en en en güzel şey bu, kesinlikle ya!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen burada seni bekliyor ya, çabuk gelip al hadi!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Beğendin mi, çabuk söyle beğendin mi ya?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'İki adımda yorulan ne çok kuzu taşıdım ben, hihi!',
        'Tombul bir beyaz bulut görünce iki kuzu boynuzu çizesim geliyor!',
        'Kuzuların hepsine tatlı adlar koydum! Sayayım mı? Epey uzun sürer ama!',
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
        'Ay, su birikintisine bastım! Hihi, sıçraması çok eğlenceli, bir daha!',
        'Gök gürlerse kuzumu kucaklarım, birlikte dinleriz! Korkmasın.',
        'Dinle bak, yağmur kapüşonuma pıtır pıtır vuruyor. Ne tatlı bir ses!',
        'Yağmurluğun yoksa hemen bir yere sığın, sırılsıklam olma!',
        'Islak yün çok ağır! Kuzuma kuru bir yer bulmalıyım.',
        'Yağmurda hava güneşli gündeki ot gibi kokmuyor ya, fark ettin mi?',
        'Sence kuzular ağılda dururken çıkıp şu sulara basmak istiyor mudur?',
        'Yağmur dinince gökkuşağı çıkar mı dersin? Çıkarsa hemen kuzuyu götürürüm!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti! Yavaş olun, itişmek yok!',
          'Yavaş yiyin minikler, daha yem serpeceğim!',
          'Seni obur! Yemekten sonra yüzüne bakayım, yine ot dolmasın!',
          'Ufaklık araya giremiyorsa kenara da bir avuç serperim!',
          'Yemi eşit saçmalıyım ki tombullar şişip cılızlar aç kalmasın, değil mi?',
          'Sen de bir avuç atmak ister misin? Elini aç, bak böyle hafifçe savur!',
          'Hışır hışır yemelerini dinlemek öyle huzurlu ki bütün gün sıkılmam!',
          'Doyunca meliyorsa teşekkür ediyor! Kuzu dilini bilirim ben!',
          'Aferin, bol bol yiyin de tombiş ve güçlü büyüyün, tamam mı, tamam mı?',
          'Avucumda yem kalsa da bir minik yalasa… Ay, çok gıdıklıyor!',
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
        'Yedin mi? Közde sıcak patates var, al bir tane ye bakalım.',
        'Bu yuları kendim ördüm, yumuşacık oldu. Bir dokun bak.',
        'Sırtını fırçalarken keyiften homurdanmaz mı, pek hoşuma gider.',
        'Acele yok canım, ağır ağır anlat; işim yok, dinliyorum.',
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
        'Tam bana göre, pek kullanışlıymış! Bayıldım valla.',
        'Sağ olasın ya! Ayakta dikilme de bir tabure çek otur.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Harika bir şey bu be, tam gönlüme göre!',
        'Vay be, aklımdan geçeni bulmuşsun gerçekten!',
        'Ufacık dileğimi de ciddiye almışsın demek!',
        'Bak halime, kulaklarım ağzıma vardı! Ne şanslı gün be!',
        'Ne zaman pazara gitsem diyordum. İşim kolaylaştı be!',
        'Haha, bir daha yem vermeye giderken türkü söylerim!',
        'Senin gibi dost zor bulunur valla, helal olsun sana!',
        'Taze ot gören inekten bile mutluyum be!',
        'Ben pek güzel konuşamam ama içim öyle rahatladı ki…',
        'Ne zamandır aklımdaki derdi şıp diye çözdün, çok sağ ol!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, bugün vaktin olursa uğra da al.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut bakalım, yolda acele etme, yavaş yavaş git.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Güneşte ağır ağır gezmeyi severim, sen de sever misin?',
        'Avluda şöyle ağır ağır dolanmak hayvan gezdirmek gibi, ha!',
        'Koyun doyar, çimene uzanır. Keyfini benden iyi bilir valla.',
        'Gölgede ağır ağır bir yular örersin, bakmışsın yarım gün geçmiş.',
        'Acelemiz yok ya, ağır ağır yürüyüp laflayalım.',
        'Yolda düz çakıl toplarım. İpin ucuna koyunca örerken kaymaz.',
        'Otu tazesinden biçmeli. Sert sap zor çiğnenir, onlar da seçer.',
        'Kuru ot kokusunu duydum mu yığına yaslanıp kestiresim gelir.',
        'Vagonu ilk duyunca kulak dikerler, alışınca dert etmezler.',
        'Yoruldun mu? Bir yere yaslanıp soluklanalım.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor, hayvanlara kuru bir yer ayırmayı unutmamalı.',
        'Bu yağmurluk omuzdan biraz dar ama geçen yıl da böyle idare ettik ya.',
        'Yağmurun da hayrı var, toprak suya doyar ki otlar boy atsın.',
        'Ağılın kiremitlerini geçen gün yeniledim, ne kadar yağsa artık akmaz.',
        'Oo, sen de mi yağmurda gezmeye çıktın? Haha, kafalarımız aynı demek!',
        'Yollar çamurlu, ağır yürü sakın; kayıp düşersen canın fena yanar.',
        'Bu şırıl şırıl yağmur insanın uykusunu getiriyor, gidip biraz kestireyim.',
        'Yağmurda aklım hep altlıkta. Kuru olsun da rahat yatsınlar.',
        'Birazdan ağıla geçelim de sana sıcak bir köz patates yapayım, elin ısınır.',
        'Su birikintisinde yağmurun çizdiği halkaları izlemek huzur verir.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Gelin bakalım, yemek vakti! Ağır ağır yiyin, bugün yem bol!',
          'Şunu uzağa serpeyim de kenarda yemeyi sevenler de nasiplensin.',
          'Ot çiğnerken çıkan kıtır kıtır sesi severim, içim rahat eder.',
          'İştahları yem verirken belli olur, az yiyene dikkat etmeli.',
          'Bazı oburlar karınları şişse bile bir lokma daha ister.',
          'Bir avuç da sen atmak ister misin? Acele etme, bileğini gevşetip savur.',
          'Yem verirken önce ben acıkacağım diye korkarım! Ne iştah ama!',
          'İtişmeyin bakalım, sırayla! Bugün bol koyduk, hepinize yeter.',
          'Yemekten sonra rahat rahat dinlensinler biraz.',
          'Rüzgâr varsa arkamıza alalım, yem gözümüze kaçmasın.',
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
        'Bunu seçmek için epey düşündüm ya, müsait olunca gel bak.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin. Tarla yolunda dikkat et, filizler ezilmesin.',
        'Dün kıvrık bir yaprağın bugün açılışını izlemeyi seviyorum.',
        'Sabah çiy kurumadan tarlaya girersen ayakkabın ıslanabilir.',
        'Bir sıra yavaş büyürse toprağa dokunurum. Kuru mu acaba?',
        'Yaprak ucu sararırsa nedenini anlamak için sık sık bakarım.',
        'Güneşe doğru doğrulan fideler ne canlı görünür, bayılırım.',
        'Çimlenen tohumu gördün mü? Önce minicik beyaz bir kök çıkar.',
        'Yaprağın kenarı delikse minik böcekleri arama vakti gelmiş.',
        'Yeni filizleri iki kez sayarım, minikleri atlamayayım diye.',
        'Rüzgârda buğday dalga dalga hışırdar. O sesi sever misin?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Aa, bana mı bu? Bir saniye, ellerim hâlâ topraklı ya.',
        'Sağ ol… Böyle umulmadık sürprizleri çok severim.',
        'Özenle alayım da ellerimi yıkayınca yakından bakayım.',
        'Hediyeni alınca sanki ansızın açan bir çiçek gördüm.',
        'Sağ ol, bunca iş arasında hatırlanmak ne güzel.',
        'Tam gönlüme göre seçmişsin. Epey düşündün mü acaba?',
        'Aldım… Bu sevinç uzun süre içimi ısıtır.',
        'Ah… sevinince diyecek söz bulamıyorum, gerçekten çok sağ ol.',
        'Sıradan bir gün sanıyordum, ne hoş bir sürpriz oldu.',
        'Onca işin arasında bana uğraman içimi öyle ısıttı ki…',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Ta kendisi bu, ilk bakışta tanıdım. Ne kadar güzel…',
        'Küçücük dileğimi bile gerçekleştirmek istemişsin…',
        'Bir saniye, yakından bakayım… Ay, gerçekten ta kendisi!',
        'Geleceğini düşündükçe kaç kez kendi kendime gülümsedim.',
        'Nasıl teşekkür etsem bilmiyorum… Gözlerim doldu valla.',
        'Dileği olunca insanın içi böyle mi ısınıyormuş?',
        'Uzun zamandır beklediğim bir tohum filizlenmiş gibi!',
        'Çok sağ ol ya… Bu mevsimin en mutlu günü kesinlikle bugün.',
        'İşlerim bitince kendim yavaş yavaş ararım diyordum…',
        'Bu kadar sevdiğim bir hediye alınca kalbim hızlandı.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni hazırladım, bugün almaya gelmeyi unutma.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Umarım sen de beğenirsin.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tarladan geçerken durup yeni filiz var mı diye bakmadan edemem.',
        'Fark ettin mi? Rüzgâr başaklarda başka, yapraklarda başka eser.',
        'Yürürken toprağın açık koyu tonlarına bakmak çok hoşuma gider.',
        'Az önce koluma minik bir uğur böceği kondu, kıyamadım kovalamaya.',
        'İnce bulutların süzdüğü ışık yapraklara tül gibi serilir.',
        'Yosunu saatlerce izleyebilirim. Yakından minicik bir orman gibi.',
        'Yavaş yürüyelim mi? Belki yol kenarında çiçekler açmıştır.',
        'Yaprakların altına bakarım, böcek yumurtaları iyi gizlenir.',
        'Merak ettim, boş bir yerin olsa en çok ne ekmek isterdin?',
        'Sen de avluda şöyle ağır ağır gezmeyi sever misin? Öyle sakin ve huzurlu ki.',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor… Toprak iyice ıslansa fideler de suya doyar.',
        'Bu kapüşon bana biraz büyük geliyor ya, alnıma kayıp tarlayı kapatıyor.',
        'Sakin sakin dinle bak, yağmur yaprağa başka, toprağa bambaşka düşüyor.',
        'Yağmurda aklım alçak yerlerde kalıyor. Kökler suda kalmasın.',
        'Bol yağmurdan sonra yeni filizler göreceğim diye heyecanlanırım.',
        'Ay… ayakkabım çamurda sırılsıklam oldu. Olsun, tarla da güzelce nemlendi.',
        'Yağmurda solucanlar çıkabilir, dikkat et de üstlerine basma.',
        'İnce yağmur yavaşça toprağa işler, incecik köklere ulaşır.',
        'Yağmurun yıkadığı yaprakları severim, pırıl pırıl yeşerirler.',
        'Yağmurda tarladan öyle hoş bir koku yükseliyor ki, tıpkı taze sürülmüş toprak gibi.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Suyu köklere doğru yavaşça dökmeli, taze yapraklara pek değmesin.',
          'Kabı hafifçe eğip ağır ağır dökeyim ki toprak rahat rahat çeksin.',
          'Sulamadan toprağı yoklarım. Çabuk kuruyan yerler özen ister.',
          'Sulayınca solgun yaprakların usulca doğrulmasına bayılırım.',
          'Bir kap su nereye kadar yeter? Toprağın kuruluğuna bağlı.',
          'Şu şırıltıyı duyuyor musun? Sanki su fidelerle konuşuyor.',
          'Suyun toprağa işlerken çıkardığı o ince sesi ancak çömelince duyabiliyorsun.',
          'Yapraklar solmuşsa toprağa dokun, kuruysa biraz daha su ver.',
          'Sen de sulamak ister misin? Ağzını alçak tut ki taze fideler ezilmesin.',
          'Sularken toprağın suyu emip yavaşça koyulaşmasını izlerim.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Bugün gönlümden {item} geçiyor.',
        'Tarla yolunda epey düşündüm… Aklım hâlâ {item} diyor.',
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
        'Hediyeni çoktan toparladım bile, boşalınca uğrayıp al.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Tarlada dikkat et, ezilen fidana yazık.',
        'Çapa sapı yine gevşedi, iple sıkıca sararım, mis gibi gider!',
        'Tohumları hendeğe döktüm bir kez, tek tek topladım!',
        'Yeni sepet neymiş, boşa masraf! Eskiyi onar, üç yıl gider.',
        'Kol ağzı sökülünce hemen dikmeli ki delik büyümesin.',
        'Bu tohumları geçen yıldan ayırdım, alınanlardan kat kat iyi!',
        'Gel otur bakalım, işin varsa söyle; yoksa iki laflarız.',
        'Eski bezi atmaya kıyamam, yıkar çapayı silerim.',
        'Tohum çuvalı içeride dursun, yağmurda telaş olmasın.',
        'Ekmek kırıntısına bile kıyamam. Buğday kolay mı yetişir!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Masraf etmedin ya? Alayım o zaman.',
        'Vay, beni de mi düşündün? Eksik olma, çok sağ ol!',
        'Ben hiçbir şeyi ziyan etmem, senin hediyen hele!',
        'Merak etme, sen seçmişsin, hiç ziyan eder miyim?',
        'Tek tohumu bile ziyan etmem, hele böyle bir hediyeyi!',
        'Ne diye zahmet ettin… Öyle diyorum ama çok sevindim be!',
        'Sağlam, tam işime yarayan şeymiş; çekinmeden aldım gitti!',
        'Sağ olasın ya! Süslü laf bilmem ama gönlümden geçeni bil.',
        'İyi seçmişsin! Pazarda kendim seçsem bu kadar olmaz.',
        'Aldım! Tohum seçeceğin zaman da ben sana yardım ederim.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Buna pazarda kaç kez baktım da para vermeye kıyamadım be!',
        'Heh, aklımdaki buydu! Beklediğime değdi be!',
        'Hı… Vallahi harikaymış! Çok sağ ol, bu iyiliğini unutmam!',
        'Ben daha hesap yaparken sen getiriverdin!',
        'Çok masraf etmedin ya? Fazla harcamana gönlüm razı olmaz.',
        'Ben tasarrufu düşündüm, sen dileğimi düşündün!',
        'Günlerdir almaya kıyamıyordum, çok sağ ol be!',
        'Heh… Yalan yok, bunu alınca bugün cidden çok sevindim be!',
        'Nihayet aklım kalmaktan kurtuldum, gerçekten çok sağ ol!',
        'Tam gönlüme göre! Zerresini ziyan etmem.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende sapasağlam duruyor, boşalınca gel al hadi!',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut da yolda kaybetme ha!',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yürürken gözüm yerdedir, olur ya bir tohum düşmüştür.',
        'Sağlam tuğlayı sepet altına, kırığını yola koy. Hepsi işe yarar.',
        'Koyun gübresini ziyan etme, çürüyünce tarlaya birebir!',
        'Havuzdan çıkan otlardan gübre yaparsan paran cebinde kalır!',
        'Güneşle hafif rüzgâr olunca tohumu kurutmak kolaylaşır.',
        'Kısa ipi bile atma, çit bağlamaya yarar!',
        'Çakılı hendeğe süpürme, yoldaki çukurları doldururuz.',
        'Yürürken düşünüyorum da hangi köşeye bir sıra daha eksem?',
        'Bağcığın çözülürse bağla, basıp koparırsan yenisine para gider.',
        'Açık havada tohumları eski hasıra serip kurutmayı severim.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur iyi oldu valla! Gökten bedava sulama, kova taşımaktan kurtuldum!',
        'Bu yağmurluğu eski çuvaldan diktim ya, çirkin ama tek damla geçirmiyor!',
        'Yağmurda tohum nemlenmesin diye çuvalı içeri almadan rahat etmem.',
        'Saçağın altına bir sıra kova dizdim, yarın bahçeyi yağmur suyuyla sularım!',
        'Yağmurda tarlaya giremiyorsak eski çapaları onarırız.',
        'Yağmur toprağa iyice işlerse su taşıma zahmetinden kurtuluruz.',
        'Yürürken çamura basma be! Ayakkabı kirlenince yıkaması dünya kadar su!',
        'Yağmurda aklım hendekte. Tıkanır da fideleri su basarsa yazık!',
        'Yağmurluğun yoksa muşambayla örtün, sırılsıklam olmak fena.',
        'Yağmur dinince toprağa bak. Çapaya yapışmıyorsa işlemesi kolay!',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Suyu tam köke vereceksin ki tek bir damlası bile boşa gitmesin!',
          'Kuyu suyu bedava diye har vurup harman savrulmaz, onu da idareli kullan!',
          'Toprak koyulaştı mı dur, bir kap suyu tek yere boşaltma.',
          'Sulamanın ayarı önemli: fazlası kökü çürütür, azı da boşa emek!',
          'Bu eski kabın dibi delinmişti, balmumuyla tıkadım; tıkır tıkır çalışıyor!',
          'Azıcık kenara çekil yahu, ayakkabın ıslanırsa bir de onu kurutursun!',
          'Kenardaki sırayı da sulayayım da bir daha gelmeyeyim!',
          'Fideler gürbüz büyüyünce o kadar suladığına değiyor be!',
          'Eyvah, elim kaydı da yola su döküldü! …Yazık oldu güzelim suya be!',
          'Şu kaptaki su bitsin de oturup soluklanalım.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Yalan yok, bugün {item} istiyorum be.',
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
        '…Sana bir hediye ayırdım, gelip al bakalım.',
        'Şey, sana vereceğim bir şey var, bir uğrar mısın?',
        'Hediyen hazır, almayı unutma.',
        '…Küçük bir hediye hazırladım, alır mısın?',
        'Seni bekliyorum burada, hediyeni daha vermedim ya.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Hı, hoş geldin.',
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
        '…Hı, sağ ol. Gerçekten hoşuma gitti.',
        'Özenle alayım o zaman, çok teşekkürler.',
        '…Ne güzelmiş, beni düşündüğün için sağ ol.',
        '…Bu inceliğini unutmayacağım.',
        '…Senin seçtiğini çok beğendim.',
        'Sağ ol… Yani gerçekten çok sevindim.',
        '…Merak etme, özen gösteririm.',
        'İçim ısındı, sağ ol.',
        'Sağ ol ya… Bir dahakine sana parlak kristalleri göstereyim.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Aa! Gerçekten buymuş ya.',
        'Tam bu işte… Hep aklımdan geçen buydu.',
        '…Dileğimi hatırlamışsın. Sağ ol.',
        'Bunu ne zamandır istiyordum… Çok mutlu oldum.',
        '…Biraz daha bakayım. Ne güzel.',
        '…Teşekkür ederim, gerçekten çok sağ ol.',
        '…Bir daha bakayım. Evet, gerçekten o.',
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
        '…Güneşlenmeyi severim, içim ısınır.',
        'Dışarıdaki rüzgârın yüzüme değmesini seviyorum.',
        '…Vagon sarsılmadan gidince içim rahat.',
        'Uzakta dalga sesi madendeki yankıya benziyor.',
        'Kuzular başını eğip bakınca çok sevimli oluyor.',
        '…Arada çıkıp şöyle ağır ağır yürüyünce insanın içi ferahlıyor.',
        'Karanlıktan aydınlığa çıkınca gözlerimi kısarım.',
        'Suda bulutların salınışını izlemeyi seviyorum.',
        'Sen de mi yürüyüşe çıktın? …Biraz birlikte ağır ağır yürüyelim mi?',
        '…Çim taş zeminden yumuşak. Yürümek rahat.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Yağmurun sesi ne kadar net geliyor.',
        'Yağmurluğun siperliğinden durmadan damla düşüyor ya.',
        'Yağmur yağıyor. Umarım girişte su birikmez.',
        '…Sessizce dinleyince yağmurun sesi pek huzurlu geliyor ya.',
        'Taş yollar ıslanıp kayganlaşmış, biraz yavaş yürüyelim.',
        'Lambaya çoktan kapağını taktım, içeri su falan girmez.',
        '…Yağmur suyunun yamaçtan süzülüşünü izlemek içimi dinlendiriyor.',
        '…Yağmurluğun yoksa bir yere sığın.',
        '…Yağmurda madene girmeden tabanlarını kurula.',
        '…Fark etmeden su birikintisine bastım, buz gibiymiş.',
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
        'Karşılıksız olmaz ya, ben de aldım; gel elden vereyim.',
        'Hatırlatayım, hediyeni henüz almadın.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Tünele girmeden kaskını sıkıca bağla.',
        'Su sızarsa tüneli kapatır, nedeni bulana kadar girmeyiz.',
        'Lamba yağına önceden bak. Işık kısılınca geç olur.',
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
        'Aldım. Hediye seçmeyi biliyorsun, çok beğendim.',
        'Sağ ol, sevincimden adımlarım bile hızlandı.',
        'Bana hediye getireceğin hiç aklıma gelmezdi… Sağ olasın.',
        'İnceliğini gördüm, sağ ol.',
        'Bir daha masraf etme ama yalan yok, çok hoşuma gitti.',
        'Sağ ol, aldım. Böyle sürpriz pek sık olmaz.',
        'Tam bana göre seçmişsin, zevkin sağlam valla.',
        'Aldım gitti. Bir dahaki inişinde sana ben eşlik ederim.',
        'Sağ olasın ya, madende hep kendi hâlimdeyim; iyi geldi.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tam aklımdaki bu. Zahmet etmişsin, sağ ol.',
        'Umduğum buydu. Bugün içim çok rahat.',
        'Bir saniye, soluklanayım… Tamam, gerçekten çok sevindim.',
        'Kolay kolay böyle gülümsemem ama bugün istisna olsun.',
        'Tam umduğum gibi, ne güzel.',
        'Benim için özenle seçtin, değil mi? Çok teşekkür ederim.',
        '…Dileğimi bile unutmamışsın. Çok sağ ol.',
        'Tüneli dolaşırken aklıma gelse yine gülümserim.',
        'Bir daha bakmak âdetimdir… Evet, bu!',
        'Doğrusu bunu alınca içim açıldı, gülümseyesim geldi ya.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün yolun düşerse al.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tamamdır, eline ulaştı; yolda sağlam tut bakalım.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Madenden güneşe çıkınca gözün alışsın, sonra yürü.',
        'Vagon dolu döndüğünde önce durduğuna emin olur, sonra yüke bakarım.',
        'Yürürken hep önüne bak, avluda da irili ufaklı çukurlar oluyor.',
        'Denizden gelen rüzgârı severim. Tüneldeki hava akımına benzemez.',
        'Gittiğim her yerde ek yerlerine bakarım, tahta çitlerde bile.',
        'Dışarıdaki çiftlik işlerinden anlamam ama herkesi izlemek hoşuma gidiyor.',
        'Depoyla madenin bir kuralı ortak. Geçitler açık tutulur.',
        'Dışarısı ne kadar aydınlık olursa olsun lambayı kontrol ederim.',
        'Sen de mi yürüyüşe çıktın? İyi bari ama maden ağzına pek sokulma.',
        'Tarla yolu madendeki taş zemine benzemez, sağlam bas.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda madenin su kanalına kendim bakmadan rahat edemem.',
        'Bu yağmurluk madenden, kumaşı kalın; ne kadar yağsa su geçirmez.',
        'Yağmurda raylar kayar. Ek yerlerini de kontrol et.',
        'Gezerken sakın maden ağzına yaklaşma, yağmurda gevşeyen taşlar yuvarlanır.',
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
        'Hey, gel hediyeni al! Geçen seninkini sollar bu, bak!',
        'Hediyeni çoktan seçtim, hadi gel al! Beğenmemek yok ha!',
        'Şimdi sıra bende! Gel bak, hediye seçiminde seni geçtim mi?',
        'Hey, dur hemen gitme ya! Hediyeni daha almadın ki!',
        'Gel hediyeni al! Martılara bile böyle bağırmadım!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hey, sence tek seferde en çok kaç ağ çektim?',
        'Balığı kuyruğundan kim önce tanır? Var mısın?',
        'Ağı bana bırak! Ağırlaştıkça gücüme güç gelir!',
        'Doğudaki yaşlı balıkçıya yenildim mi rövanş isterim!',
        'Dalga büyükse sağlam dur, düşersen yüzsen de kaybedersin!',
        'Ağ çekmek kolumu güçlendirdi! Bilek güreşine var mısın?',
        'Demir halatını çekerken kim yardım eder? Cesaretin var mı?',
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
        'Hey, pat diye hediye verince ne diyeceğimi şaşırdım ya!',
        'Seve seve alırım! Bir dahakine ben de hünerimi gösteririm!',
        'Aferin be, gözün epey keskinmiş; kabul, sana pes!',
        'Sağ ol! Hediye almak ağ çekmekten bile keyifliymiş!',
        'Böyle ince davranırsan utanırım ama… Şaka şaka, haha!',
        'Süper, süper! Bu hediyeye yürekten bayıldım valla!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vaaay, tam bu, tam bu! Nereden bulup çıkardın bunu ya?!',
        'Hahaha, helal olsun yenildim! Benden önce sen buldun ya!',
        'Yaşasın! Nasıl, sesim denizin öbür ucuna ulaştı mı?',
        'Ben hayalini kurarken sen getiriverdin! Ne hız ama!',
        'Tamam pes ettim! Hediye işinde gerçekten benden iyisin!',
        'Hey, sevinçten gözlerim doldu! Rüzgâra suç atamam bu kez!',
        'Dileğimi hiç unutmamışsın! Bağıra bağıra teşekkür ederim!',
        'Harika! Bir dahaki iskele ziyafeti benden, itiraz yok!',
        'Hediye seçmekte usta olduğunu bütün iskele duysun!',
        'Gerçekten çok sağ ol ya! …Bak bu kez nutkum tutuldu!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor işte, çabuk koş gel al hadi!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sağlam tut ha! Beğendiysen yüksek sesle söyle, haha!',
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
        'Çiftlikte en gür ses bende valla! İtirazı olan varsa gelsin yarışalım!',
        'Denizden tuz kokusu geldi mi dümene geçesim geliyor!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurluk giymede de yenilmem! Göz açıp kapayana dek iliklerim!',
        'Denizde fırtına atlattım ben, yağmur beni korkutmaz!',
        'Yağmurda bir tur atalım, kimin ayakkabısına daha az çamur sıçrar?',
        'Yağmurda bile hangi su sıçraması balıktan, hemen anlarım!',
        'Denize vuran yağmuru dinle bak! Sanki bize tezahürat yapıyorlar!',
        'Yağmurda halatları kendim kontrol ederim. Düğüm şakaya gelmez!',
        'Denizci ıslanmayı sever mi sandın? Balıkla o konuda yarışmam!',
        'Yağmurdan açılamazsam düğüm yarışına girerim. Boş duramam ki!',
        'Yağmurda da ses yarışına var mısın? Yağmuru bile bastırırım!',
        'Yağmur dinince kim daha çok kabuk toplayacak? Avans yok bu kez!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti, yemek vakti! Hızlı yüzün bakalım, ilk lokmayı kim kapacak!',
          'İlk lokmayı kapana birincilik benden, haha!',
          'İyi izle şimdi uzağa savuruyorum—hey, en uzağa kesin benimki gitti!',
          'Yavaş yüzüyorsan telaş etme, arkadakilerin payı bende!',
          'Balıklar yeme üşüşünce su yüzü sabah pazarından kalabalık!',
          'Sen de bir avuç atsana! Yarışalım, kimin önüne daha çok balık toplanacak!',
          'Bol bol yiyip tombullaşın bakalım ki sizinle göğsümü gere gere övüneyim!',
          'Kuyruğunla yüzümü ıslatman sana fazladan yem kazandırmaz!',
          'Yemi birden dökme, ürkeklere de bir avuç ayır.',
          'Yeme nasıl atıldıklarına bayılıyorum, tıpkı yarıştaki ben!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'İyi bak, şamandıra batmalı! Bir sallanmayla beni kandıramazsın!',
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
        'Hediyen hazır! Bugün gel, balık beklerken bile daha sabırlıyım!',
        'Gel hediyeni al da tayfaya ağzımdan kaçırmayayım!',
        'Hediyeni unutmadım, sen de bugün almayı unutma!',
        'Bu hediye senin, korkma ısırmaz!',
        'Hediyeni al da bekleye bekleye eski denizci olmasın!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! Tembellikte ben mi alırım, balıklar mı?',
        'Gelişine bahse girsem gelirsin derdim, bak kazandım!',
        'Kürek konuşsa ilk işi mola istemek olurdu, haha!',
        'Rüzgâra karşı onca kürek çektim, kıyı hâlâ yanımda!',
        'Tayfa yelken yamar da çorabımı yamayan çıkmaz!',
        'Sana yeni bir fıkra… Hayda, bana niye tanıdık geldi?',
        'Misina battı, sevindim! Meğer bir top yosunmuş!',
        'Gemici düğümü öğrenir misin? Kör düğümü birlikte çözeriz!',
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
        'Aldım! Bunu hatırladıkça küreğim hafifler denizde.',
        'Tayfaya hava atayım da ne güzel hediye aldım görsünler!',
        'Haha, kürek istemeye geldin sandım. Meğer hediye varmış!',
        'Çekinmeden aldım gitti, gerçekten çok teşekkür ederim!',
        'Sana yine bir tencere balık çorbası borçlandım, yaz kenara!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Yok artık, gerçekten o mu? Nereden buldun bunu?',
        'Vay be, öyle bir şaşırttın ki ne diyeceğimi unuttum valla!',
        'Hayret, normalde ağzım iyi laf yapar ama dilim dolaştı…',
        'Bunu o kadar anlattım ki tayfanın başını şişirdim valla!',
        'Göster hele yakından… Vay canına, gerçekten beklediğim bu!',
        'Bir dahaki balık çorbası benden! İskelede herkese yeter!',
        'Beni ağlatmaya mı niyetlisin? Rüzgâra da suç atamam ki!',
        'Bu şansla denize açılsam belki koca bir balık tutarım!',
        'Şaka bir yana, sana gerçekten çok teşekkür ederim.',
        'Öyle sevindim ki şimdi kürek çeksem daire çizerim!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün gelip almayı unutma!',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tuttun mu? Oh, gönlüm de limana yanaştı!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Karada yürümek iyi geldi. Teknede hep kol çalış, bacaklar isyanda!',
        'Kuzu gözlerini kısınca fıkra dinleyen tayfamı görür gibi oluyorum!',
        'Durgun deniz taze gözleme gibi olur, ısırasım gelir!',
        'Şakalarım vagon kadar ses getirse tayfa bayram eder!',
        'Düz yerde ağır ağır yürümek sallanan güverteden ne kadar kolaymış, haha!',
        'Balıklar bazen öyle bakıyor ki sanırsın onlara borcum var!',
        'Aklıma şahane bir şaka geldi ama sonunu daha bağlayamadım; sonra anlatırım!',
        'Yürürken daldım mı denize saparım. Pusuladan bile şaşmam!',
        'Güneşte ağ onarmayı severim. Bir ara biri dürtüp uyandırır!',
        'İki martı kapışsa ayırır mıyım? Yok ya, ya beni döverlerse!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Balık suda, ben yağmurda! Birlikte yüzmüş sayılır mıyız?',
        'Bu yağmurluğu tayfadan ödünç aldım, fena tuzlu balık kokuyor; pek yaklaşma!',
        'Böyle yağmurda denize çıkılmaz ya, bizimkiler kamarada iskambil çeviriyordur.',
        'Eyvah, bu kapüşon dikişten su alıyor; ensemde resmen özel yağmur yağıyor!',
        'Güverteye vuran yağmurun sesi sanki biri fasulye saçıyor!',
        'Su birikintisini dolanayım, denizde yeterince suya bastım!',
        'Yağmurda halatları iki kez yoklarım, tekne gezmeye kaçmasın!',
        'Yağmurda kötü şaka anlatırım. Gülenleri duymadım derim!',
        'Şemsiyen yoksa benim yağmurluğa güvenme, iki kişi sığmayız!',
        'Yağmur dinsin kıyıda kabuk toplayalım, hangi kayada bol çıkar avucum gibi bilirim!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Yemek vakti, yemek vakti! Sıraya girin bakalım, cüsseye güvenip kaynak yok ha!',
          'İlk lokmayı kapan yol versin, burada bilet kuyruğu yok!',
          'Yemi iyi serpersem suyun üstü kaynar kazan gibi olur!',
          'Ağız açmış yem bekleyen balıklar tıpkı yemek zilini duyan tayfa!',
          'Yavaş yutun, boğazınıza kaçarsa dalıp sırtınıza vuramam!',
          'Az önce yeni yemin tadına baktım… Haha, şaka şaka, yem yenir mi hiç!',
          'Köşeye saklanan ürkeklere bir avuç daha atarım, kimse aç kalmasın.',
          'Afiyetle yiyip kocaman olun bakalım, büyüyünce sizi besleyen beni unutmayın ha!',
          'Sen de mi balık besleyeceksin? Elini suya fazla indirme, hızını alamayıp ısırırlar!',
          'Yemden önce seslenirim. Balıklar gelir mi bilmem, tayfa duyar!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Şamandıra sallandı diye sevinmem, dalga benimle dalga geçiyordur!',
          'Balık tutmak hem sabır işi hem de işin ucunda taze akşam yemeği var, değil mi?',
          'Rüzgâr şapkamı tutarsa ben de oltayla geri tutarım!',
          'Geçen gün kan ter içinde tek bir yırtık çizme çektim, bugün eşini bulsak bari!',
          'Şşş, aşağıdakilerin kulağı pek deliktir; sohbeti biraz kısık sesle edelim ha.',
          'Oltayı attım, şimdi kim önce sabrını kaybedecek? Genelde ben!',
          'Biraz eşlik et! Ayaklarını sudan uzak tut, iğnem çizme avlar!',
          'Bu oltayı tayfa zorla elime tutuşturdu, balık tutamazsam suç tamamen oltada!',
          'Balık beklerken fıkra iyi gider, bir tane anlatayım mı?',
          'Şansım yaver gider de iri balık çekersem çorbanın yarısı senin!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bir fıkra anlatayım, uykumda {item} diye sesleniyorum… Gerçek ama!',
        'Bugün {item} gelse sevinçten kürekle suda desen çizerim!',
        'Tayfa neredeyse dileğimi ezberledi. Ne mi? {item}!',
        '{item} düşüncesi bile koca balık tutmaktan keyifli!',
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
        'Hey, hediyen burada! Peşinden koşturup zorla mı vereyim ya!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Şunu bir ölçeyim… Tamamdır, dökül ne var?',
        'Makine takılırsa durdur! Sökmeden önce arızayı bul.',
        'Ölçü bir parça şaştı mı baştan alırız!',
        'Acil bir şey mi var? Doğrudan söyle, dinliyorum!',
        'Kumpasımı herkes alabilir, yeter ki yerine koysun!',
        'Aşınan dişliyi değiştir! Beklemek daha çok zaman alır.',
        'Parmağını dişliden çek! Yavaş döner ama anında kapar!',
        'İşe dalınca yemeği unuturum ama ölçü almayı asla!',
        'Bir somun deyip geçme! Gevşekse iş aksar!',
        'Oh, tam zamanında geldin ya! Şu tahtanın ucundan bir tutuver!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bana mı getirdin? Süpermiş be, çok sağ ol!',
        'Dur, elimi sileyim… Tamam, aldım! Sağ ol!',
        'İyi seçmişsin, tam benlik!',
        'Sağ ol! Hiç nazlanmadan alırım!',
        'İş ne kadar acil olsa da önce sana teşekkür etmeliyim!',
        'Seçimin benim cetvelden bile şaşmaz!',
        'Sağ olasın! Bir dahakine sana dişli ayarlamayı da gösteririm!',
        'Tamamdır aldım gitti! E öyle dikilme, gel bir el at bari!',
        'Bir de hediye mi getirdin? Ne zahmet ettin ya!',
        'Vay be! Hediye almak makineyi onarmaktan bile güzel!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte bu! Tam düşündüğüm gibi, milim şaşmamış!',
        'Ben düşünürken sen getirdin! Ne hız!',
        'Elimi sileyim… İşte beklediğim an!',
        'Vay canına, şahane bu be! Ne zamandır aklımdaydı ya!',
        'Dileğimi işin gibi ciddiye almışsın! Sağ ol!',
        'Önce bir sevineyim! Haha, çok teşekkür ederim!',
        'Çok sağ ol ya! Beni boşuna bir yol tepmekten kurtardın!',
        'Haha, sevinçten elimi ayağımı nereye koyacağımı şaşırdım be!',
        'Tamam, helal olsun sana; bu kez hakkını teslim ettim!',
        'Sürpriz nedir diye sorana bugünü anlatırım artık!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen çoktan hazır, hadi gel al artık!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Tamamdır, şimdi sıradaki işe koşalım!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yerimde duramam, iki adım atınca bile yapacak iş ararım!',
        'Yolun enini adımla ölçerim! Deneyelim mi?',
        'Vagonun tekeri şaşsa takırtısından anlarım!',
        'Yamuk kapı kasası gördüm mü düzeltmeden duramam!',
        'Hadi, kim daha hızlı? Yürüyüşte de vakit kazanalım!',
        'Biraz alet tutmasam elim kaşınır. Sence bu dert mi?',
        'Depoya yeni malzeme gelirse kalitesine ilk ben bakarım!',
        'Deniz rüzgârı çizimimi uçuracaktı! Artık mandal takıyorum.',
        'Tarla yolu düz mü diye bakarım. Cetvele alışınca her yeri ölçesim gelir!',
        'Durduğumuz yeter, yürürken konuşalım!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı, işlemehanenin camını sıkıca kapatmalı; tahtalar nem kapmasın!',
        'Bu yağmurluğun kolu ne uzunmuş ya, iki kat kıvırdım hâlâ elime dolanıyor!',
        'Su birikirse önce kanalı kontrol et! Tıkalı mı, eni yetiyor mu?',
        'Çizimi yağmurluğun içine sıkıca sakladım, bir köşesi ıslansa çıldırırım!',
        'Yağmurda iş aksamasın diye çıkmadan göğe iki kez bakarım!',
        'Suya basma! Kim bilir ayağını ne kadar aşar!',
        'Yağmur ne zaman diner? Cetvelle ölçülse ne rahat olurdu!',
        'Yağmur benim sesimi bastıramaz! Duyuyorsun, değil mi?',
        'Ayakkabılarım sırılsıklam oldu, hemen değişip işe döneyim; vakit kaybetmemeli!',
        'Yağmurlu havada makineler hemen paslanır, bir kat daha yağ sürmeli; not ettim!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Açık söyleyeyim, bugün {item} istiyorum!',
        'Dileğimi çizimin arkasına yazdım. Bak, {item}!',
        '{item}! Bu kez ne istediğimi tam biliyorum!',
        'İşe dalmadan dilek tutayım! {item} istiyorum!',
        'Bana {item} gelse ölçüyü tutturmaktan bile çok sevinirim!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır, bugün vaktin olursa uğra.',
        'Sana bir hediye ayırdım. Gel bak, beğenecek misin?',
        'Hediyen hazır, bugün uygun olduğunda alabilirsin.',
        'Bugün elin değince hediyeni almayı unutma.',
        'Sana vereceğim bir hediye var ya, burada bekliyorum seni.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin, geç otur bakalım; şu son vuruşu da yapıp geliyorum.',
        'Ahşabı birleştirirken aralık kalırsa usulca düzeltmek gerek.',
        'Zıvana aceleye gelmez. Azar azar yontup dene ki tam otursun.',
        'Ahşap nem çekmişse kullanmadan önce havalandıralım.',
        'Öğrenmek istiyorsan acele etme, önce tokmağı rahatça tutalım.',
        'Yanlış olduysa telaş etme. Hatasını bulup yine deneriz.',
        'Keskin rende bıçağı rahat kayar, daha az güç ister.',
        'Tahtaya vururken dinlerim. Ses değişirse durup bakarım.',
        'Bir zıvanayı üç kez yaptım, ancak üçüncüde içime sindi.',
        'Yorulduysan biraz soluklan bakalım, taze sıcak çay demledim.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin bunu? Çok sağ ol ya, önce tokmağı bırakayım.',
        'Seçerken epey düşündün, değil mi? Sağ ol.',
        'Beni düşünmen içimi ısıttı, çok sağ ol.',
        'Hep böyle yerinde, ölçülü şeyler seçersin; çok hoşuma gitti.',
        'Bir saniye bekle ya, önce elimdeki talaşları güzelce silkeleyeyim.',
        'Teşekkür ederim… Elim dilimden becerikli, ne desem…',
        'Bu inceliğini düşündükçe daha da seviniyorum.',
        'Hı, gerçekten pek güzel bir şeymiş bu, çok teşekkür ederim.',
        'Bunun için mi zahmet edip geldin? Otur da biraz dinlen bakalım.',
        'Alayım o zaman. Bir ara birlikte bir şeyler yapalım.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Gönlümden geçeni gerçekten bulmuşsun!',
        'Bunu ne zamandır aklımdan geçiriyordum… Nasıl teşekkür etsem ki.',
        'Hemen gitme de şuna yakından güzelce bir göz atayım bakalım.',
        'Ne güzel! Sabırla yonttuğun zıvana tam oturur ya, öyle.',
        'Boş bir vaktimde kendim seçerim diyordum. Hiç beklemedim.',
        'Ah… Öyle sevindim ki bir an ağzımdan ne çıkacağını bilemedim.',
        'Artık çekiç vururken bir ezgi de mırıldanırım.',
        'Nasıl seçtin acaba? Vaktin olunca dinlemek isterim.',
        'Bu inceliğini hiç unutmayacağım. Çok teşekkür ederim.',
        'Kendi elimden iyi bir iş çıkınca bile bu kadar sevinmem.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün vaktin olursa gel al.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut da dönüşte bir şey olmasın.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Yürümek iyi gelir. Bazen işin çözümü dışarıda aklıma gelir.',
        'Çit aralıkları eşitse yapanın sabırlı olduğunu anlarım.',
        'Vagon tekerini nasıl takıyorlar? Fırsat bulsam da izlesem.',
        'Denizden rüzgâr estikçe ahşap nem çeker, bunu hiç akıldan çıkarmamalı.',
        'Yavaş yavaş yürüyelim, acelemiz ne; avlu burada duruyor, bir yere kaçmaz.',
        'Düz bir dal görünce iyi tokmak sapı olur mu diye düşünürüm.',
        'İş yapar gibi ağır, sağlam adımlarla yürümeyi severim.',
        'Menteşe gıcırdarsa değiştirmeden iki damla yağ dene.',
        'Yürürken içimden adımlarımı sayarım, saydıkça gönlüm öyle bir sakinleşir ki.',
        'Sence koyunlar çiti kemirirken düzgün damarlı tahtayı mı seçer?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor, işlemehanedeki ahşabı iyice örtmek gerek.',
        'Yeni yağmurluk giydikçe oturur, yeni tokmağa alışmak gibi.',
        'Dinle bak, yağmur damlası tahtaya başka, taşa bambaşka sesle vuruyor.',
        'Yağmurda rendelemeden önce tahtaya dokun. Nem çekmiş mi?',
        'Yavaş yürü, yosunlu taşlar yağmurda daha da kaygan olur.',
        'Suyun aktığı yöne bakarsan alçak yeri görürsün.',
        'Yağmurda oturup bir konuyu baştan, ağır ağır anlatmak güzel.',
        'Yağmurluğun eteği azıcık ıslandı ama dert değil, dönünce ateşte kuruturum.',
        'Üşüdün mü acaba? Bende küçük soba yanıyor, canın isterse gelip ısın.',
        'Ahşap nemden şişer, tutkal sürmeden iyice kurumasını bekleyelim.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Dilek demişken, bugün gönlümden {item} geçiyor.',
        '{item}… Bana gelse ne güzel olur diye düşünüyorum.',
        'Her vuruşun arasında aklımdan hep {item} geçip duruyor ya.',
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
        'Sana bir hediye ayırdım ya, almaya gelmeden elini bir sil!',
        'Hediyeni ayrı tuttum, bugün almayı unutma.',
        'Sana hazırladığım hediye hazır duruyor, müsait olunca uğra.',
        'Temizliğe dalsam da hediyeni unutmadım, gelip al.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oradan konuşsan yeter ya, ocağa pek sokulma da toz olmasın.',
        'Tezgâhı yeni pırıl pırıl sildim, baksana ayna gibi parlıyor!',
        'Malzeme seçerken en çok katkısız, temiz olanları severim.',
        'Koluna toz bulaştıysa dışarıda silkelemeyi unutma.',
        'Gözlüğüm yine buğulandı ya, tertemiz sileyim de öyle konuşalım.',
        'Süzüntü bulanıksa önce beze bakarım. Öyle bırakılır mı?',
        'Hı, beni bulduğuna göre bir işin mi var? Anlat bakalım.',
        'İçeri girmeden elini yıkadın mı? Temizse gelip yakından bak.',
        'Süzüntüyü ışığa tutarım. Berraklaştıkça içim açılır.',
        'Bu bez artık yıkansa da ağarmıyor, yenisini çıkarma vakti.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Sağ ol, önce ellerimi temizleyeyim.',
        'Hı, bu gerçekten çok hoşuma gitti ya, sağ olasın.',
        'Sağ ol, ben temizliğe dalmışken beni düşünen varmış.',
        'Eldivenlerimi çıkarayım… Tamam, teşekkür ederim.',
        'Bunu kendin mi seçtin? Zevkin fena değilmiş ya, tam benlik.',
        'Sağ olasın, pek süslü laf edemem ama içtenlikle sevindim.',
        'İnceliğin içimi açtı, tıpkı gözlüğümü parlatınca olduğu gibi.',
        'Hediye seçimine kusur bulamıyorum doğrusu.',
        'Biraz titizimdir ama bu hediyeyi çok beğendim.',
        'Sağ olasın, bir dahakine fırından çıkışı izlemene izin veririm.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… tam da ne zamandır aklımdan çıkmayan şey değil mi?!',
        'Tam istediğim gibi. Nereden buldun?',
        'Ellerimi sileyim… Şimdi hediyeni alabilirim.',
        'Bugünkü sevincimi en güzel yazımla not etmeliyim.',
        'Küçük dileğimi bile ciddiye aldın mı? Çok sağ ol.',
        'Tam umduğum gibi. Bu kez kusur bulamam.',
        'Gözlüğümü silip yine bakayım… Evet, gerçekten o!',
        'Ay, az önce gülümsedim mi? …Peki, elimde olmadan gülümsedim.',
        'Ne kadar sevindiğimi bil istiyorum… Yüzümden belli mi?',
        'Çok teşekkür ederim, böyle sevindiğim olmamıştı epeydir.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün gelip almayı unutma.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Şimdi içim rahat.',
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
        'Kısa bir tur atıp hava alayım dedim, birazdan dönüp atölyeyi toparlarım.',
        'Yol taşlarını da ayna gibi parlatabilsek ne güzel olurdu.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağdı ya, havadaki bütün toz toprak yıkandı; ne ferah oldu!',
        'Bu yağmurluk yepyeni, dün akşam içini dışını özenle sildim bir de.',
        'Eyvah, eteğine yine çamur sıçramış… Dönünce hemen silip temizlemeli.',
        'Yağmurda nem artınca su lekesi kalır, ocağı bir kat daha silmek şart.',
        'Su birikintisine basma, üstüme çamur sıçramasına dayanamam.',
        'Yağmur suyu berrak görünse de alet yıkamam. Ya toz karışırsa?',
        'Gözlüğüm yağmur damlasıyla doldu ya, buğudan önümü göremez oldum!',
        'Hı, bu yağmurun sesi pek sakin ve duruymuş; hiç de fena değilmiş ya.',
        'Tabanıma yine azıcık çamur bulaştı, atölyenin kapısına paspas koymalı.',
        'Şu yağmur bir dinsin, bütün avlu pırıl pırıl yıkanmış olacak; bekliyorum.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Doğrusu bugün gönlümden {item} geçiyor.',
        'Dilek listemi temize çektim. İşte, {item}.',
        '{item}… Bana gelse biraz olsun titizliği bırakırım.',
        'Ocağı silerken aklımda {item} vardı. Aynı yeri üç kez silecektim.',
        'Bir yerde {item} görürsen benim için aklında tutar mısın?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır. Kendim seçtim, şaşmaz!',
        'Gel hediyeni al! Malzeme seçer gibi özenle seçtim.',
        'Hediyeni unutmadım. Bugün uğra da al.',
        'Sana ayırdığım bu, gönül rahatlığıyla al!',
        'Ben de sana bir hediye ayırdım ya, gel de al bakalım.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Ateşi nasıl ayarlıyorum, iyi izle!',
        'Süzüntünün berraklığı en iyi nereden bakınca anlaşılır?',
        'Aynı malzeme iki ayrı ateşte iki sonuç verir. İşin sırrı bu!',
        'Tüh, bu eldiven yine delinmiş be! Birazdan sağlamca yamamalı.',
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
        'Sağ olasın ya, hiç nazlanmadan aldım gitti o zaman!',
        'Haha, güzel! Gözün iyi seçiyor!',
        'Eldiveni çıkarayım… Aldım, sağ ol!',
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
        'Haha, şahane, harika be! Gerçekten çok teşekkür ederim!',
        'Bakayım… Hah, esaslı seçim. Tam istediğim gibi!',
        'Dileğimi harfi harfine hatırladın. Sağ ol!',
        'Haha, bugün keyfim pek yerinde; sana bir ustalık sırrı daha!',
        'Haha, çıraklara ilk iş senin gözünü öveceğim!',
        'Unutmam bunu! Usta zor bulunur, seni anlayan daha da zor!',
        'Çok sağ ol ya… Süslü laf bilmem, bütün yüreğimle söyledim!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen çoktan hazır duruyor, hadi gelip alıver!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sağlam tut ha, halis muhlis has maldır bu!',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Azıcık çıkıp dolaşayım dedim, süzgeç de dinlenmeli insan da be.',
        'Denizde gözünü eğitirsin. Derinlik değiştikçe renk de değişir.',
        'Cevherin kalitesini uzaktan tek bakışta kestiririm!',
        'Berrak su görünce bir kap alıp ne süzülür diye bakasım gelir.',
        'Dışarıda da çalış! Gözlerini kapat, kaç koku ayırabiliyorsun?',
        'Tarladan gelen iyi ürüne atölyede doğru usulü seçmek gerek.',
        'Kaliteyi tanımak mı istiyorsun? Gittiğin her yere dikkatle bak.',
        'Süzüntünün rengini bol ışıkta incele ki yanılmayasın!',
        'Eldiven uzun kalırsa parmaklar beyazlar. Sık sık hava aldır!',
        'Başından kalkmazmışım sözde; hıh, arada gezmeyi de bilirim ben!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur suyu berrak görünür ama içi tortu doludur, sakın içmeye kalkma!',
        'Bu yağmurluğun kumaşını kendim seçtim, sık dokuma; tek damla geçirmez!',
        'Yağmur bastırınca nem yükselir, atölyenin ateşini daha kararlı yakmalı.',
        'Çamur dibe çökünce üstte su berraklaşır. Dinlendirmenin mantığı bu.',
        'Yağmurun sesinde sakince işimin inceliklerini düşünürüm.',
        'Dinle, yağmur kabın dibinde ayrı ses verir, kapağında ayrı.',
        'Islak eldiven zor çıkar. Giymeden elini kurula!',
        'Yağmurda yol kayar. Sağlam basmadan ilerleme, zanaatta da öyle!',
        'Yağmurda hava ne ferah kokuyor ya, tıpkı yeni yıkanmış süzme bezi gibi.',
        'Bir kap yağmur suyu topla, dinince içindekileri göstereyim!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Doğrusu bugün {item} istiyorum!',
        '{item} bekliyorum. Senin gözüne güvenim tam!',
        'Süzüntü durulsun diye beklerken aklımda hep {item} vardı.',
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
        'Gel hediyeni al, sadece bugün ayırabilirim!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, hoş geldin! Mal mı arıyorsun, yoksa sırf beni mi?',
        'Tık! Duydun mu? Sayacım benden önce selam verdi!',
        'İki araba birden gelince iki elim daha olsun istiyorum!',
        'Üç kasa eksik dediler! Baktım, yanlış yazmışlar!',
        'Depo hesabı tutmazsa ilk sorum şu olur. Kimin elinden geçti?',
        'Bu sayaç yine tutukluk yapıyor, birazdan yağ damlatmalı.',
        'Sayaca günde kaç kez basarım? Bilene çay benden!',
        'Yardım mı lazım? Dolandırma, söyle bakalım!',
        'Sandıklara yaslanma! Devrilirlerse kim dizecek?',
        'İşin var mı? Vaktin varsa biraz laflayalım.',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Aferin sana be, çok sağ ol!',
        'Bu benimse deponun defterine yazmam artık!',
        'Heh, hiç belli etmiyorsun ama işini biliyorsun valla!',
        'Sağ ol! Tık, bugün bir güzel anı daha!',
        'Oo, pek güzelmiş bu ya; gözün bayağı keskinmiş!',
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
        'Ha, helal olsun! Bu kez bütün hesabımı altüst ettin!',
        'Ay… Öyle şaşırdım ki elimdeki sayaca basmayı bile unuttum!',
        'Aklımdaydı, hah, sonunda geldi!',
        'Çok sağ ol ya! Bu keyifle bugün bir araba mal daha sayarım!',
        'Tamamdır, bu büyük iyiliği defterin ilk sayfasına yazıyorum!',
        'Normalde dilim pabuç gibidir ama şimdi ne diyeceğimi şaşırdım!',
        'Bu zehir gibi gözle gel de depoya mal seçmeme yardım et bari!',
        'Bunu ilk satıra yazayım, defteri her açtığımda göreyim!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende duruyor işte, hadi çabuk gel al!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut! Tık, bu iyiliğin hesabı da denk geldi!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Tık! Ne sayıyorum bil bakalım? Adımlarımı bile sayarım!',
        'Sayacım dışarıda da yanımda. Basmasam elim boş kalıyor!',
        'Vagonun seferlerini saysam doluyla boşu da ayırırım!',
        'Ekinleri hasattan önce tanırım. Depoya gelince herkes tanıdık!',
        'Yüz adımı ne kadar sürede atarsın? Ben sayayım, deneyelim mi?',
        'Yüzüp duran balıkları aynı balığı iki kez saymadan nasıl saymalı?',
        'Güneşlenirken hesap sevmem ama aklıma hep sayılar üşüşür!',
        'Teknede insan saymak sandık saymaktan zor. Yer değiştiriyorlar!',
        'Depo önünde yamuk sandık olsa anında yakalarım!',
        'Yürürken aklıma hesap düştü. Kafam bacaklarımdan yoğun!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı ya, hemen gidip depo çatısı akıyor mu bir bakayım!',
        'Sayacı yağmurluğun cebine sıkıca sakladım, ıslanırsa bir daha tıklamaz!',
        'Tık! Su birikintilerini de saysam sayaca rahat yok!',
        'Yağmurda en büyük korkum ne? Alım listesinin mürekkebi dağılır!',
        'Mal taşırken kapıyı açık tut. Yoksa bana kim şemsiye tutacak?',
        'Mal sayarım ama damla saymak mı? Bu kez pes!',
        'Kasayı yükseltmek emek ister ama zarar hesabından iyidir!',
        'Yağmurluk bir beden büyük geldi, rüzgâr dolunca şişkin kutu gibi oldum!',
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
        'Şey… sana ayırdığım hediye hâlâ bende duruyor ya.',
        'Sana ufak bir hediye hazırladım, vaktin olunca gelip alır mısın?',
        'Şey… Hediyeni ayırdım, bugün alabilir misin?',
        'Iı, şey… sana vereceğim bir hediye var da beğenir misin acaba?',
        'Hediyen hazır, bugün uğraman yeter.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Aa, merhaba… Depoda aradığın bir şey mi vardı acaba?',
        'Bir sandık bile yamuk olsa düzeltmeden duramam.',
        'Sayım bitip her sandık yerinde olunca içim rahat ediyor.',
        'Hangi malı arıyorsun? Adını söylemen yeter, hepsinin yerini bilirim.',
        'Merhaba… Bugün de birlikte ağır ağır çalışalım.',
        'Yeni sandık gelince en sağlam nereye konur diye düşünürüm.',
        'Kusura bakma ya, dalmış değildim; içimden kutuları sayıyordum.',
        'Sesim biraz kısık… Beni duyabiliyor musun?',
        'Sandığı taşımadan haber verirsen yeni yerini not ederim.',
        'Nasıl bir havayı seversin? Ben hafif esintili güneşli havayı.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ay, bana mı getirdin bunu? Gerçekten çok teşekkür ederim ya.',
        'Şey… böyle güzel hediye alınca nasıl teşekkür etsem bilemedim.',
        'Çok sağ ol ya, bunu gözüm gibi özenle saklayacağım.',
        'Bugünü kendi defterime yazacağım. Teşekkür ederim.',
        'Hediyeni alır almaz içim ısındı.',
        'Teşekkürler… Anlatamıyorum ama çok sevindim.',
        'Şey, sorması ayıp… Bunu vermek nereden aklına geldi?',
        'Aldım, bu inceliğini de hep hatırlayacağım.',
        'Bunu benim için mi seçtin? Zahmet edip uğraşmışsın, çok sağ ol.',
        'Teşekkür ederim… Ay, yüzüm kızardı mı acaba? Kusura bakma ya.',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, bu tam da ne zamandır içimden istediğim şey değil mi?!',
        'Dileğimi bile böyle iyi hatırlamışsın… Ne güzel.',
        'Çok teşekkür ederim, o kadar sevindim ki avuçlarım sıcacık oldu!',
        'Ay, kusura bakma… heyecanlanınca ellerim hafiften titredi ya.',
        'Çok istiyordum ama alınca da biraz utandım…',
        'Bugünün tarihini ilk sayfaya yazayım, açınca hatırlarım.',
        'Şey… burnumun direği sızladı biraz; üzüntüden değil, çok sevindim!',
        'Beklediğim hediye geldi, ne desem bilemiyorum…',
        'Çok sağ ol ya, bu yıl aldığım en güzel hediye kesinlikle bu!',
        'Şey… Bir daha teşekkür edebilir miyim? Bir kez yetmedi.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Şey… sana ayırdığım hediye bende duruyor, müsait olunca gel al.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkıca tutabildin mi? İyi bari, yolun açık olsun; yavaş git.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Aa, dışarıda karşılaşmamız ne hoş tesadüf.',
        'Sandıklar düzgün dizilince uzaklaşsam da dönüp bakasım gelir.',
        'Kuzu yaklaşsa okşayabilir miyim?… Tos vurmaz, değil mi?',
        'Avlu ne kadar genişmiş ya, depodan kat kat büyük; hâlâ tam alışamadım.',
        'Vagonun sesi sandık taşıdığımız arabanın sesine hiç benzemiyor.',
        'Denizin ucu bucağı görünmüyor, böyle sayamadığım şeyler beni biraz geriyor.',
        'Sen de mi yürüyüşe çıktın? Yavaş yürümem dert olmazsa biraz birlikte gidelim mi?',
        'Bazen yoldaki taşların bile yerini hatırlıyorum. Utandım şimdi.',
        'Güneş vurunca ağacın gölgesinde biraz durmayı severim.',
        'Su kenarı sessizse ve hafif rüzgâr varsa saatlerce kalabilirim.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur yağıyor… Sandıklar içeride dizilince içim rahat eder.',
        'Bu yağmurluk bana biraz bol geldi galiba, kolları hep aşağı kayıp duruyor.',
        'Bu yağmur sesinde böyle yavaş konuşsam duyuyor musun?',
        'Yağmurda kapıya yakın sandıkları içeri çekesim gelir.',
        'Su birikintilerinin etrafından dolanıyorum, ıslak ayakkabı ses yapınca utanıyorum.',
        'Yağmurda etraf sakinse yürümek hoşuma gidiyor.',
        'Yağmurluğun yoksa ıslanma… Sana bir tane getireyim mi?',
        'Az önce depo saçağında bir yerin usulca damlattığını gördüm, deftere not ettim.',
        'Yağmurluğa pıtır pıtır vuran damlalar sanki biri hafifçe kapı çalıyormuş gibi.',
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
        'Hediyen hazır oldu bile! Gel de ne seçtiğimi tahmin et ya!',
        'Hadi hediyeni al! Yüzünün hâlini çok merak ediyorum!',
        'Not alırken bile aklımda! Hediyeni hâlâ almadın!',
        'Bak, burayı daireye aldım! Bugün hediyeni almayı unutma!',
        'Hediyen burada işte! Alınca beğendin mi mutlaka söyle!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Vaaay geldin! Koş gel bak, şu şişe resmen renk değiştirdi!',
        'Yağmurdan sonra solucanlar niye çıkar? Çok merak ediyorum!',
        'Şunu not edeyim… Hah, yazdım! Neydi, anlatsana!',
        'Başarısız deneyler de ilginç. Acaba ne değişti?',
        'Taze ürünler aynı mı kokar? Gözün kapalı kaçını ayırırsın?',
        'Şşşt, şu cam şişeye sakın dokunma ha; içinde usulca çökeliyor!',
        'Gece rüyamda bile deney yaptım, gözümü açar açmaz deftere yazdım!',
        'Koş bir bakıver ya, sence bunun rengi mavi mi yoksa mor mu?',
        'Eyvah, defterim yine ağzına kadar doldu; gidip yenisini almalı!',
        'Bu aralar avluda tuhaf bir şey gördün mü? Hadi bana da anlat!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Vay, bana mı? Nereden aklına geldi hediye vermek?',
        'İlginç, hediye alınca kalbim hızlandı! Sayabilir miyim?',
        'Çok sağ ol! Defterime minnacık bir resmini çizebilir miyim?',
        'Bir şey sorayım mı? Hediye seçerken önce neye bakarsın?',
        'Aaa, bana tam bunu almak nereden aklına geldi? Ne güzel sürpriz!',
        'Sağ ol, bu sevinci defterimin başına yazmalıyım!',
        'Yakından bakayım… Vay, nereden bulduğunu merak ettim!',
        'Ay, ne soracaktım? Sevinçten unuttum!',
        'Ay, öyle çok sevindim ki! Bir daha yine beni görmeye gelir misin?',
        'Sağ ol! Sevincimi ölçsek ölçek yeter mi acaba?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vaaay! Ta kendisi, ta kendisi! Bunu nereden bulup çıkardın ya?!',
        'Defterime kaç kere çizmiştim bunu! Bak bak, tam şu sayfada!',
        'Dur, derin bir nefes alıp sakinleşeyim… Yok yok, hiç olmuyor!',
        'Dileğimi de mi hatırladın? Hafızan nasıl bu kadar iyi?',
        'Harika! Aklımdayken bu anı hemen yazmalıyım!',
        'Bugüne kocaman yıldız çizeyim de sayfayı hemen bulayım!',
        'Bu anı çok hayal ettim ama böyle sevineceğimi bilmiyordum!',
        'Sağ ol! Dileğim olunca niye sorularım arttı acaba?',
        'Ay kalbim pır pır atıyor ya… Şu anki duygumu da deftere yazsam mı?',
        'Söylesene, bulduktan sonra bana getirmen ne kadar sürdü?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, hadi gel!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Hadi söyle, beğendin mi?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Dışarısı da gözlem yeri! Kendinden büyük yük taşıyan karınca gördün mü?',
        'Sudaki halkalar balıkların kabarcıklarından mı, rüzgârdan mı?',
        'Yolda acayip ilginç yapraklar topladım, defterime kurutup saklayacağım!',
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
        'Defterimi yağmurluğa sıkıca sakladım ama elim kaşınıyor, hemen not alsam!',
        'Yağmur toprağa düşünce niye böyle kokuyor? Hemen not alayım!',
        'Yaprakta yuvarlanan damlalar neden hep top gibi? Ne ilginç!',
        'Yağmurluk biraz bunaltıyor ama defterim ıslanmasın diye mecburen giydim!',
        'Yağmurda salyangozlar kabuklarıyla nereye gidiyor acaba?',
        'Az önce bir şişecik yağmur suyu doldurdum, dönünce içinde ne var bakacağım!',
        'Gök gürlerse şimşekten sonra kaç saniye geçtiğini sayarım. Dener misin?',
        'Yağmur dinince gökkuşağı çıkar mı acaba? Eni kaç metreymiş ölçmek istiyorum!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bugün {item} bulup yakından incelemek istiyorum!',
        'Defterime {item} çizdim bile! Şimdi de çok istiyorum!',
        'Bugün bana {item} gelse ne kadar sevinirim acaba?',
        'Bil bakalım dilek listeme ne yazdım? Hihi, {item}!',
        'Ay, birden aklıma geldi! Bugün {item} istiyorum!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hım? Notlarım hatırlattı, hediyeni almamışsın.',
        'Hediyen hazır… Tarih de doğru, bugün alabilirsin.',
        'Sana vereceğim bir hediye var ya, az önce baktım; kesin senin.',
        'Hediye notu neredeydi… Hah, buldum. Bugün alabilirsin!',
        'Sana ufak bir hediye ayırdım da yolun düşünce uğrayıp alıver.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hı… Aa, geldin mi? Kusura bakma, tam bir konuya dalmıştım.',
        'Üç kez aynı sonuç tesadüf mü? Hım, yine denemeli.',
        'Heh, bir saniye dur; şu rakamlarda sanki ufak bir tuhaflık var.',
        'Büyüteçle bir bak, şu yaprağın damarları aslında çatallıymış.',
        'Dünkü tahminimden az önce vazgeçtim, heh; iyi ki bir daha düşündüm.',
        'Hım? Ah, pardon. Düşünürken dalıp gidiyorum.',
        'Üç gündür düşündüğüm bir tuhaflık var, hâlâ çözemedim.',
        'Okurken hep sorarım, bu iddianın kanıtı var mı?',
        'Koca defterin son sayfasına geldim, soruların yarısı hâlâ duruyor.',
        'Geç otur lütfen… Yani şurada boş sandalye var, ayakta kalma.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hı, bunu bana mı getirdin? Vallahi çok teşekkür ederim ya.',
        'Heh, okumaya dalıp fark etmemişim bile; gerçekten çok sağ ol.',
        'Yakından bakayım… Hım, ne güzel bir hediye.',
        'Çok teşekkürler, bir saniye şu elimdeki defteri kenara koyayım.',
        'Bunu almak nereden aklına geldi? Neyse kurcalamayayım, sağ ol!',
        'Sağ ol, her şeyi bir de büyüteçle incelemek isterim.',
        'Çok sağ ol ya, düşüncelere dalıp seni beklettim; kusura bakma.',
        'O zaman alayım bakalım… Heh, doğrusu içtenlikle çok sevindim.',
        'Bunu da yazmalıyım, yoksa hep deneyleri kaydediyorum.',
        'Beni de mi aklında tuttun? …Yani inceliğin için çok teşekkürler.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, tam aklımdaki değil mi bu!',
        'Dur, bir daha dikkatle bakayım… Heh, şaşmaz; ta kendisi işte!',
        'Heh, hehehe… Kusura bakma ya, sevinçten kendimi tutamayıp güldüm.',
        'Şu araştırma bitince çıkıp kendim ararım diye düşünüyordum oysa.',
        'Ne tuhaf, beklediğim hâlde yine de sürpriz oldu.',
        'Öyle büyük sürpriz oldu ki… Dur bir soluklanıp kafamı toplayayım.',
        'Bunu ne zamandır bekliyordum ya, gerçekten çok teşekkür ederim.',
        'Aklım sevincimle doldu. O zor soru da uçtu gitti.',
        'Ay, sevinçten düzgün bir teşekkür bile edemedim… Çok sağ ol!',
        'Gerçekten çok teşekkür ederim ya, bunu özenle saklayacağım.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni unutmadım, bugün vaktin olursa uğra.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sağlamca aldın değil mi? Heh, o zaman içim rahat.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hım, yürüyüşe çıkınca da aklım genelde sorularda kalır.',
        'Koyun her seferinde aynı yerde dinlenirse bu tesadüf müdür?',
        'Dalgaların kıyıya vuruş aralığı… Heh, kusura bakma; yine saymaya başlamışım.',
        'Bulutlar duruyor gibi ama hızları ne? Ölçmek için bir kıyas gerek.',
        'Dolu vagon boş olandan ne kadar sesli? Kulakla ölçmek zor.',
        'Havuzun suyu sabahla akşam arası kaç derece oynuyor acaba? Hiç ölçmedim.',
        'Düşünürken yol kısalıyor. Hızlanıyor muyum, fark mı etmiyorum?',
        'Yapraklar çift mi, sıra sıra mı? Kesinleştirip not etmeliyim.',
        'Yürümek zihni açıyor. En azından kendimde birkaç kez denedim.',
        'Sen soldan yürü ben sağdan… Heh, özel bir sebebi yok ya; alışkanlık işte.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Aa, yağmur mu başlamış… Düşüncelere öyle dalmışım ki hiç fark etmedim.',
        'Bu yağmurluğu da biri hatırlatınca giydim ya, heh; iyi ki giymişim.',
        'Kimi damla tıkır tıkır, kimi boğuk düşüyor; sesleri niye farklı, pek ilginç.',
        'Defter yağmurluğun içinde, açıp yazamıyorum; şimdilik hepsini aklımda tutayım.',
        'Su birikintisinin şeklinden zeminin eğimini çıkarabilir miyiz?',
        'Bulut kalınlığından yağmurun süresini tahmin edebilir miyiz?',
        'Büyütecin üstü yağmur damlasıyla buğulanıyor, bu havada ayrıntı görmek zor.',
        'Yağmurda su birikintilerine bakarım. Bir kez içine bile bastım.',
        'Dışarıda şırıl şırıl yağmur yağınca daha rahat odaklanıyorum, en azından ben.',
        'Yağmur bir dinsin, tarla kenarına uğrayıp ıslak topraktan ne çıkmış bakayım.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Düşündüm taşındım, bugün gönlümden {item} geçiyor.',
        'Hım… Dışarı çıkarken bile aklımda {item} vardı.',
        'Defterimde {item} yazıyor, yanına da üç soru işareti koymuşum.',
        'Belki {item} görürsem aklımdaki soru yanıt bulur.',
        'Heh, söylemesi biraz tuhaf ama bugün aklımda hep {item} var.',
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
        'Öylesine seçmedim! Beğenecek misin, gel kendin gör!',
        'Hediyen burada işte, sen sağlamca al da ben müşteriye bakayım.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Adımından tanıdım! Hıh, kulağım iyidir sadece.',
        'Düğüm mü öğrenmek istiyorsun? Elini ver, yavaşça dola.',
        'Etiket dışa bakmalı ki görsünler. Bunu da mı öğreteyim?',
        'Şu sandalye boş ya, otursana; dikilmenden ben yoruldum!',
        'O küçücük yazıyı kim okur? Büyük yaz, kâğıt bol!',
        'Tabanın ıslaksa kapıdaki beze sil. Düşersen tutmam ha!',
        'Köşe batıyorsa içe katla. Ver, ben yapayım da elin kesilmesin!',
        'Mühür kalkmışsa bastırırım tabii! Mektup okuyacak vaktim mi var?',
        'Düğümüm gevşerse bana gel! Hıh, hiç gevşemez ki.',
        'Geldin mi? Sıcak çayı hemen içme, soğuturum ben.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Alıcı… Sili mi? Hediye almaya alışık değilim. Sağ ol!',
        'Böyle ansızın hediye mi? Mal yollayacaksın sandım! Sağ ol.',
        'İş defterine yazmam! Bana verilmiş bir kere.',
        'Tamam, aldım! Dur, daha teşekkür etmedim!',
        'Bana hediye mi getirdin? İçeri geç, bir su iç bari!',
        'Eh, zevkin fena değil… Tamam, güzel. Aldım işte!',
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
        'Adını arkaya yazayım… Hıh, kime teşekkür edeceğimi unutmayayım!',
        'Hıh, kimseye değişmem bunu! Benim için seçmişsin, lafı mı olur!',
        'Tam istediğim bu. Teşekkür ederim… Bunu yine söylerim!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, al da aklım sende kalmasın!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Beğendiysen söyle… Öylesine sordum!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Gezintiye çıktıysam ne olmuş? Hâlâ düğümleri düşünüyorum!',
        'Eğri düğüm görsem tekrar bağlarım. Elime söz geçiremiyorum!',
        'Örtü açıksa çekerim tabii. Mal yağmurda kalır mı!',
        'Deniz rüzgârı yakanı kaldırır, ilikle! Ben düzeltmem ha.',
        'Birlikte yürümek istiyorsan söyle… Peki, yavaşlarım!',
        'Tezgâha çiçek kokusu gelse biri bana çiçek yolladı sayarım!',
        'Oturacak yer bulursak dinlenelim. Yoruldum demedim ki!',
        'Hıh, buradan geçmeni falan beklemiyordum ki! Öylesine dolaşmaya çıktım!',
        'Cebimde şeker varsa ne olmuş? Aç biri çıkarsa paylaşırım!',
        'Yamuk etiketleri karşı sokaktan görsem bile içim daralır!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmurda ilk iş mal örtülü mü bakarım. Bunu da düşünmeyin!',
        'Eyvah, kapüşonum mu yamulmuş? …İnsan biraz daha erken söyler ya!',
        'Yağmurluğun yoksa sığın! Islanırsan havluyu yine ben bulacağım!',
        'Yağmur teslimi geciktirirse haber ver! Müşteri boşuna beklemesin!',
        'Suyu dolan! Ayakkabın ıslanırsa uyarmadım deme!',
        'Yağmur damlalarının paketlere patır patır vurduğunu duyunca içim sıkışıyor ya.',
        'Yağmurluğuma çift düğüm attım! Sen de giydiysen sıkı bağla!',
        'Bu yağmurun sesi de pek hoşmuş… Hıh, burada daha kalalım demedim ha!',
        'Ayakkabın ıslaksa dönünce değiştir, üşüttüğünü görmeyeyim!',
        'Yağmur dinince tezgâhta birer sıcak çay içelim mi? …Yol üstü diye dedim!',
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
        'Geçen günkü inceliğini hiç unutmadım, karşılığı burada seni bekliyor.',
        'Hediyen çoktan hazır. Bugün uygun olunca gel, beklerim.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin, buyur otur; yanındaki sandalyeyi hep sana ayırırım.',
        'Hiç acele etme, ağır ağır anlat; sipariş dosyasını kapatmadım.',
        'Bir nine yarım saat anlattı, bir paket tuz istedi. Ne tatlıydı.',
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
        'Bunu bana mı getirdin? Çok sağ ol ya, önce dosyayı usulca bırakayım.',
        'Sipariş vermeye geldin sanmıştım, ne güzel sürpriz oldu; çok sağ ol.',
        'İçim rahat ederek alıyorum o zaman, gerçekten çok teşekkür ederim.',
        'İnceliğini verdiğim söz gibi aklımda tutarım. Sağ ol.',
        'Seçmek emek ister. Nasıl seçtiğini anlatmak ister misin?',
        'Bunun için zahmet edip buraya kadar gelmişsin, otur biraz soluklan.',
        'Teşekkürler… Yolda hatırladıkça gülümseyeceğim.',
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
        'Küçük dileğimi bile böyle önemsemeni beklemiyordum.',
        'Çocukken beklediğim hiç gelmedi, bu kez… sonunda kavuştum.',
        'Çok sağ ol ya… İçimde bir sürü söz var ama en içteni yine bu.',
        'Şuna biraz daha sessizce bakmama izin ver, azıcık; çok sevdim çünkü.',
        'İzninle oturup bir soluklanayım… Sen de otur, ayakta kalma.',
        'Hep dilekleri dinlerim, bugün benimki oldu… Sağ ol.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, bugün vaktin olunca gelip al.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Kendi ellerimle sana teslim ettim ya, artık içim çok rahat.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Çıkınca da aklım sipariş dosyamda kalıyor. Alışkanlık.',
        'Yürürken aceleye gerek yok. İçinden geçeni anlat, dinlerim.',
        'Teker sesini duyunca merak ederim, malı bekleyen de duydu mu?',
        'Uzaktan bir gemi yaklaşırken düşünürüm, kıyıda kim bekliyor?',
        'Kuzu melese bitirmesini beklerim, belki söyleyecek sözü vardır.',
        'Teslimat yolunda önce geçiş kolay mı bakarım, sonra mesafeye.',
        'Hava açık olsa bile teslimata yağmur örtüsü götürürüm.',
        'Bu aralar epey yoğun olmalısın, işlerin ne kadar çok olsa da arada dinlen.',
        'Her kasa için alıcının “Tam beklediğim gibi” demesini isterim.',
        'Sessiz bir yerde oturunca söyleyeceklerimi toparlayabiliyorum.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur başladı ama için rahat olsun, çıkmadan brandayı iki kez sıkıca gerdim.',
        'Yağmurluk giydiysen yakasını ilikle, içeri su kaçmasın.',
        'Yağmurda yol uzarsa müşteriye haber gönderirim.',
        'Hiç acele etme, yağmurda taşlar kaygan olur; ağır ağır gidelim, yanındayım.',
        'Araba tekeri su birikintisinden geçerken sıçratır, biraz içeri doğru yürüyelim.',
        'Yağmurdan duyamazsam rica etsem tekrar eder misin?',
        'Yağmur ne kadar sürer acaba? Anlatmak istersen vaktim var.',
        'Yağmurda mektuba su sızmasın diye mührü iki kez kontrol ederim.',
        'Ayakkabın ıslandı mı? Tezgâhın arkasında kuru bez hazır, birazdan kurularsın.',
        'Yağmuru dinleyip seninle sakince konuşmak güzel.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Bir dileğim var, sana söyleyeyim… Bugün {item} istiyorum.',
        'Bugün vaktin olursa {item} için bakınabilir misin?',
        'Doğrusu bir süredir gönlümden {item} geçiyor.',
        '…{item} işte, gülme lütfen; sadece içimden geçeni sesli söyledim.',
        'Bugün karşıma {item} çıksa ne güzel bir gün olur.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Yıldızlar seni seçti! Koş, hediyeni al!',
        'Hediyene bir yıldız çizdim. Gelip bakar mısın?',
        'Hediyen elimde. Elini uzat, mühür çözülsün!',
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
        'Az önce havalı mıydım dedin? … Bir daha söylesene.',
        'Parmaklarımla hesapladım… Saçak bir karış daha uzamalı.',
        'Dinle, ahşap konuşuyor. Bu çivi gevşemiş diyor.',
        'Gözümün mührü çözülünce… Hey, bandımı kaldırma!',
        'Ne yapacağına karar verdin mi? Ben büyüyü bile seçtim.',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Yıldızlar adına bu hediyeyi kabul ediyorum!',
        'Bana hediye mi getirdin? Büyünün sözlerini unuttum!',
        'Hediyene bayıldım. Biraz yaklaş… Teşekkür ederim.',
        'Hediyene en güzel yeri bulmalıyım. Cam kenarı nasıl?',
        'Bu hediyeyi yıldızlar bile öngöremedi. Sağ ol!',
        'Asamı bırakayım. Hediyen iki elle alınmayı hak ediyor.',
        'Çizimden yorulduğumu nasıl anladın? Tam zamanında!',
        'Hediyene bir ad vereyim. Sabah Yıldızı nasıl?',
        'Gülümsediğim o kadar belli mi? Çok beğendim de.',
        'Sağ ol. Takvimde bugünü bir yıldızla işaretleyeceğim.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte bu! Dilek büyüm tuttu… Teşekkürler!',
        'Bir kez kayan yıldıza fısıldadım. Nasıl bildin?',
        'Gerçekten bulmuşsun! Biraz sarılıp gülebilir miyim?',
        'Ciddi ciddi teşekkür edecektim ama sevinçten uçuyorum!',
        'Dileğimi gerçekleştirdin. Sen de mi büyü biliyorsun?',
        'On kez çizdim, olmadı. Sen gerçeğini getirdin!',
        'Tam istediğim şey! Seni baş müttefikim ilan ediyorum!',
        'Bunca zaman bekledim, sonunda dokunabildim. Sağ ol.',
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
        'Hediyeni paketledim. Gel de aç.',
        'Hediyen burada. Fiyongunu üç kez bağladım.',
        'Vaktin var mı? Hediyeni sana kendim vermek isterim.',
        'Gel, hediyeni al. Seçmem epey sürdü.',
        'Hediyen tavşanın yanında. Bak, kurdeleleri bile takım.',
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
        'Sağ ol! Önce elimdeki talaşı silkeleyeyim.',
        'Bana mı? Yardım isteyeceksin sanmıştım.',
        'Özellikle benim için mi seçtin? Yanaklarım ısındı.',
        'Çok sevdim! Gel, sen de bak tavşancığım.',
        'Bir saniye, iki elimi de boşaltıp öyle alayım.',
        'Beni düşündüğün için sağ ol. Şimdi işe dört elle sarılırım!',
        'Hediyeni görünce elimi kolumu nereye koysam bilemedim.',
        'Hediyeni uzağa koyayım da üstüne talaş bulaşmasın.',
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
        'Çok istiyordum ama bu kadar sevineceğimi düşünmemiştim!',
        'Tam da bunu istiyordum! Sağ ol, avuçlarım terledi.',
        'Nasıl buldun bunu? Bana en başından anlatsana.',
        'Bugünü bir yere yazmalıyım. Bir hayalimi gerçekleştirdin.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni pembe kurdeleyle bağladım, gel al.',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hediyemi aldın! Kiriş takarken bile bu kadar gerilmem.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen geldi! Tek kuruş istemiyorum, gönül rahatlığıyla al!',
        'Hey, hediyeni hep ayırıp sakladım; çekinme, gel al!',
        'Hediyene fiyat koymam, sen gelip alasın diye ayırdım!',
        'Gel al hediyeni! Dost arasında naz olur mu, haha!',
        'Kuzeyden sana özel hediye getirdim ya, koş gel de bir bak!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin! Nereleri anlatayım? Çok yer gördüm!',
        'Ticarette açık konuşulur! Ne istersen sor!',
        'Bir kez bakırı gümüş diye yutturacaklardı. Kör müyüm ben?',
        'Üç gün aralıksız yol teptim ya, ayakkabımın altı inceldi gitti!',
        'Sohbete mi geldin? Hakiki malı mı anlatayım, sahtesini mi?',
        'Kuzey yolunda iyi çaycıları gözüm kapalı bulurum!',
        'Duyduğun en uçuk fiyat neydi? Anlat da gözüm açılsın!',
        'Aman hemen kaçma ya, otur iki laflayalım; ben de soluklanayım!',
        'Kumaşın desenine aldanmam, dokusuna bakarım. Beni kandıramazlar!',
        'Satış güzeldir ama sohbeti güzel bir dost daha iyi!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bunu bana mı getirdin? Haha, bunda para üstü yok değil mi?',
        'Sağ olasın be! Senin şu açık sözlü, cömert hâline bayılıyorum!',
        'Vay, ne hakiki malmış be! Bunu hayatta rafa koyup satmam!',
        'Benim gibi eski tüccar bile zevkine şapka çıkarır! Sağ ol!',
        'Seve seve alırım! Bu iyiliği unutmam!',
        'Sağ ol! Tam gönlüme göre seçmişsin, iyi göz var sende!',
        'Malı incelerim ama niyetinin sahici olduğu ilk bakışta belli!',
        'Tamamdır, bunu özenle saklarım; kaç altın verseler satmam ha!',
        'Çok sağ ol ya, senin bu hediyenle bütün yorgunluğuma değdi!',
        'Gözün iyi seçiyor! Bir ara hünerlerimizi yarıştırırız!',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vaaay! Ta kendisi, ta kendisi! Bunu nereden bulup çıkardın ya?!',
        'Bunca yer gezdim, en çok senin hediyen içime sindi!',
        'Aferin sana be, diyar gezen tüccardan bile usta çıkmışsın valla!',
        'Dur yakından yoklayayım… Halis muhlis hakiki mal! Şaşmaz valla!',
        'Dünyaları önüme serseler bunu satmam, kim gelirse gelsin satmam!',
        'Haha, en büyük satışımda bile böyle sevinmedim!',
        'Vay canına, bunca yıl yollardayım; bu kez beni cidden şaşırttın!',
        'Dileğimi hesap defterinden iyi tutmuşsun aklında! Sağ ol!',
        'Helal olsun! Bundan sonra ben Selin seni has dostum bildim!',
        'Sağ ol! Uzun yolda bunu düşününce hep güleceğim!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sana ayırdığım hediye bende duruyor ya, hadi gel al!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut bakalım! Tek kuruş borcun yok, için rahat olsun!',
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
        'Yolda yağmur bastırırsa ilk iş muşambayı sıkı örtmek!',
        'Yağmurda yol hikâyeleri anlatalım mı? Bende bol!',
        'Bu yağmurluğu güneyde takas edip aldım, taş gibi; tek damla geçirmez!',
        'Yağmurda çamurlu yol kısa da olsa dolanırım, saplanmayayım!',
        'Yağmurluğun yoksa sığın! Islanmak yolda vakit kaybettirir!',
        'Yağmurda malı iyi incele, ıslakken görünüşe aldanmak kolay!',
        'Öndeki su birikintisine sakın basma ya, ıslak ayakkabıyla yol gidilmez!',
        'Yağmura rağmen durup dinliyorsun. Dost dediğin böyle olur!',
        'Yıllardır yollardayım, yağmur altında güneşli günden çok yol tepmişimdir!',
        'Yağmur dinince sana muşambadan nasıl çatı yaptığımı anlatırım!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Gel, bak! Dünyanın dört yanından hikâyelerim var!',
          'Geçen dostlar, bir selam verin! Sesim gür, değil mi?',
          'Heey—oradaki! Evet sana diyorum, gel de tezgâha bir göz at!',
          'Ben Selin, her yerde böyle seslenirim! Fiyat açık söylenir!',
          'Müşteri çağırmak da ayrı ustalık ya, ses gür, göz de açık olacak!',
          'Şu el hareketinden sokağın öbür ucundan Selin dersin, değil mi?',
          'Sen de seslenir misin? Haha, kimin sesi daha gür?',
          'Nerede ne tuhaflık olmuş, merak ettiysen gel konuşalım!',
          'Kolum ağrısa da sallarım, ya eski dostum görmeden geçerse!',
          'Gelip geçen, kaçırmayın! Gelin, iki laf edelim!',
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
        'Sana ufak bir hediye ayırdım ya, ne para var ne pazarlık!',
        'Terazi başka, hediye başka. Gel al, gönül tartılmaz.',
        'Hediyeni unutma, bugün hafızamı sana ayırdım.',
        'Hediyen hazır, bugün yolun düşerse alıver.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, hoş geldin! Pirinç terazimi yeni parlattım, nasıl parlıyor bak?',
        'Yolda yoruldun mu diyorlar. Önce terazime sorsam mı?',
        'Sahi, hiç kendini terazide tarttığın oldu mu? …Şaka şaka.',
        'Sağanakta terazimle çaycıya sığındım, üç demlik çay içtim.',
        'Mal seçerken acele yok. İyice bakıp karar ver.',
        'Buyur otur soluklan biraz, çayım var ama biraz soğumuş ya.',
        'Dün biri sahte ağırlıkla beni kandırmaya kalktı, kibarca uğurladım.',
        'Bu terazi on yıldır benimle, doğrusunu istersen benden bile şaşmaz.',
        'Aklına ne takılırsa rahatça sor, bildiğimi dosdoğru anlatırım.',
        'Hoş geldin! Doğru söyle, beni mi özledin, terazimi mi?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı getirdin? Önce terazide bir tartayım… Şaka şaka, sağ ol!',
        'Hım, gerçekten ne güzel seçmişsin. Çok teşekkürler!',
        'Oo, bana bedava hediye veren pek nadir çıkar; terazim bile şaştı!',
        'Sağ ol, kabul ettim. Bu inceliği kaça olsa satmam.',
        'Ne isabetli seçmişsin ya, sende doğuştan tüccar gözü var valla!',
        'Aldım gitti o zaman, bir dahaki gelişinde çayı sıcacık tutarım!',
        'Çok teşekkürler… Doğrusunu istersen bu kez hiç şaka yapmıyorum.',
        'Beni bilerek borçlu çıkarıyorsun değil mi? Peki, seve seve kabul!',
        'Bu inceliği tartmaya terazim yetmez doğrusu. Sağ ol!',
        'Sağ ol, uzun yolda bu anı bana arkadaş olur.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… Gönlümden geçen buydu, nereden buldun?',
        'Ben düşünürken dileğimi gerçekleştiriverdin, sağ ol!',
        'Normalde dilim iyi döner ama bugün beni resmen şaşırttın!',
        'Sevincimi tartabilsem terazim bu yükü kaldırmaz!',
        'Çok sağ ol ya… Derin bir nefes alıp şu heyecanımı yatıştırayım.',
        'Bir ara çarşıya çıkayım diyordum, ayaklarım kurtuldu!',
        'Dileğimi bile aklında tutmuşsun, ne sevindim!',
        'Güzel, çok güzel! Bir dahaki içeceğimiz benden, söz!',
        'On yıllık terazim bu kez seni övmemi dinleyecek!',
        'Tamam tamam, bu kez kesin sen kazandın; sana tamamen pes ettim!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni ayırdım, bugün vaktin olunca uğra.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut, gönülden verdim, hafif sayılmaz!',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'İki adım atıp açılalım, terazim de nasibini alsın.',
        'Kuzu terazimi görse boynuzunu sürtecek sopa mı sanır acaba?',
        'Maden vagonu seferde kaç okka çeker? Göz kararı şıp diye tuttururum.',
        'Deniz rüzgârı tuzludur, ardından terazimi güzelce silerim.',
        'Avluda ağır ağır gezmek dağ yollarından çok daha keyifli!',
        'Oo, buradaymışsın! Sana bir laf edecektim ama… ay, dilimin ucundaydı unuttum!',
        'Ekin seçerken boyları eşit mi bakarım. Tartıyı kestirmek kolaydır.',
        'Yük indirirken adımlar farklı ses verir. Birlikte dinleyelim mi?',
        'Güneşlenirim, pirinç terazim bile ısınır, ele hoş gelir.',
        'Yavaş yürü de yaşlı kemiklerim yetişsin… Şaka, yaşlı değilim!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Yağmur bastırdı, terazimi üç kat kalın beze sardım; benden bile sıkı giyindi!',
        'Bu yağmurluk biraz eskidi, iki yama yedi ama yağmuru hâlâ taş gibi kesiyor.',
        'Yağmurda iki mola fazla veririm, terazimle yağmuru dinleriz.',
        'Bu yağmur kaç kilo gelir dersin? Terazim tartamaz.',
        'Yerler kaygan, ağır ağır gidelim; ben düşsem kalkarım ama teraziye bir şey olmasın!',
        'Yağmur tam çay ve sohbet havası. Vaktin varsa eşlik etsene.',
        'Su birikintisinde göğü izlemeyi severim… Keşke kasaya koyup satsam.',
        'Yağmurda yolu iyi seçerim. Aşınan ayakkabı da masraf sonuçta.',
        'Bir saçak bulalım mı? İki kişiyle bir terazi sığsın yeter.',
        'Yağmur dinince yola bakalım. Acelemiz olsa da ayağa dikkat.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Gel, selamlaşalım. Yol biraz bekler nasılsa.',
          'İçiniz rahat olsun, terazim kıl payı şaşmaz; inanmazsanız kendi elinizle tartın!',
          'Geçen dostlar hiç çekinmesin, yaklaşıp iki göz atmak tamamen bedava!',
          'Güle güle… Selamımı duyduysan sen de el sallar mısın?',
          'Müşteri çağırmak da terazi silmek gibidir ya, aceleye gelmez; hep sabır işi.',
          'Hey, gezgin bir terazinin hikâyesini duydun mu? Gel dinle!',
          'Oradaki pek tanıdık geldi ya… Haha şaka şaka, gel de otur iki laflayalım!',
          'El sallayınca eski yeni her müşteri tanıdık dost sayılır.',
          'Fiyatı dürüst, tartısı tam—bu sözü on yıldır alnım açık söylüyorum!',
          'Biraz daha el sallasam belki birkaç dost daha edinirim!',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Laf arasında söyleyeyim, aslında ciddi. {item} istiyorum.',
        'Dileğimi terazime okudum, sana da okuyayım. {item}.',
        'Doğrusu yoldayken bile aklımda {item} var.',
        'Pazarlık ticarette olur. Dileğimi açık söylerim, {item} istiyorum.',
        'Bil bakalım bu kez ne götürmek isterim? {item} işte!',
      ],
    },
  },
};

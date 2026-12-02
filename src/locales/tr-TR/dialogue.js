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
        'Dur, gitme. Karşılık hediyen bugünkü ilk işim.',
        'Hediyen görev kâğıtlarının altında, gel al.',
        'Bugün hediye alma sırası sende, gel.',
        'Elindeki işi bitirince bana uğra.',
        'Hediyen paketlendi, bir tek teslim almak kaldı.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hoş geldin. Liste hazır, araya bir iş sıkıştırabiliriz.',
        'Yavaş, kapıdan üç iş birden getirdin sanki.',
        'Önce su iç. Hangisi en acil?',
        'Sabah iki iş çakıştı. Ayırmak epey sürdü.',
        'Dün yine sondaki işi öne aldın, değil mi?',
        'Şu yığına dokunma, bütün sabahım gider.',
        'Rüzgâr iki kâğıdı uçurdu, avluda koşturdum.',
        'Fikrin mi değişti? Söyle, sırayı yeniden kurarım.',
        'Şu yazıya bak, aceleden ben de okuyamıyorum.',
        'Bitti mi? Bitmediyse de otur, azıcık.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Yeni görev kâğıdı sandım!',
        'Dur, kalemi bırakayım… Tamam, ver.',
        'Kendi işin dururken beni düşünmüşsün.',
        'Akşama saklayıp usulca açacağım. Gülme.',
        'Sağ ol. Bunu bugünkü listenin başına yazayım.',
        'Ne diyecektim ben? Neyse, teşekkürler.',
        'Nihayet masada işle ilgisi olmayan bir şey!',
        'Sen mi seçtin? Güzelmiş. Kâğıtların üstüne koyma.',
        'Benden önce davrandın. Ben de sana alacaktım.',
        'Aldım. Ayakta kalma, otur.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… geçen bahsettiğim mi? Gerçekten aradın mı?',
        'Bir dur, bir bakayım önce.',
        'Vaktim olunca alırım diye en sona yazmıştım…',
        'Aaa, bugünkü program altüst oldu. Senin yüzünden!',
        'Nereden bildin? Bir kere lafı geçmişti!',
        'Bugün liste yok. Bütün gün buna bakacağım.',
        'Ellerim titriyor… Bakma bana.',
        'Bunu sıraya koyamadım, sen hemen hallettin.',
        'İyi bir yer bulayım. Şuraya mı? Yok, buraya.',
        'Bu iyiliğinin karşılığı listede öne geçecek.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, işin bitince gel al.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Bunu da listeden siliyorum.',
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen üçüncü çekmecede. Gel al, kaydedeyim.',
        'Özel bir konu. Hediyeni bugün alabilirsin.',
        'Hediyen burada. Alıcının sen olduğunu doğrula.',
        'Hediyeni bugünkü kayda ekledim. Gel al.',
        'Geçen hediyenin kaydı açık kaldı. Karşılığını al.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Merhaba. Görev için mi geldin, yolun mu düştü?',
        'Bir dakika, şu satırı bitireyim… Söyle.',
        '“Yarın” derken sabah mı, bütün gün mü?',
        'Mürekkep dağılmış. Bu sayfayı baştan yazmalıyım.',
        'Dün üç kez baktım. Yazım hatası benimmiş.',
        '“Şu” dediğinde hangisi olduğunu göster lütfen.',
        'Otur. Hesap tutmazken o kadar ciddi değilim.',
        'Mürekkep bitiyor. Yanında kalem var mı?',
        'Erken geldim, hesap hâlâ denk değil.',
        'Geçen değiştirdiğin satırı güncelledim.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bu… bana mı? Bir dakika, defteri kapatayım.',
        'Sağ ol. Tarihi yazayım mı? …Alışkanlık.',
        'Teslim aldım. …Yani, teşekkür ederim.',
        'Ne düzgün sarmışsın! Düzgün paketleri severim.',
        'Bunu hesaba geçirmem, kendim saklarım.',
        'Pek hediye almam. Elimi nasıl uzatacağım?',
        'Teşekkürler. Bu sayfanın tarihini unutmayacağım.',
        'Görev değiştirmeye geldin sandım. İyi ki değil.',
        'Buraya koy… Bir dakika, elimde kalsın.',
        'Sağ ol. Buraya kadar geldin, sana borçlandım.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tam tarif ettiğim gibi. Biçimi de rengi de.',
        'Ayrıntıları bile hatırladın mı?',
        'Bir dakika, emin olayım… Ta kendisi.',
        'Defterin arkasına yazıp sonra üstünü çizmiştim.',
        'Sözüm pek yarıda kalmaz… Sağ ol. Çok sağ ol.',
        'Benden iyi hatırlamışsın. Mahcup oldum.',
        'Gelecek ay alacaktım. O plan iptal artık.',
        '…Kalem nerede? Neyse, kalemi boş ver.',
        'Doğru kelimeyi bulamıyorum. Defalarca sağ ol.',
        'Bu sayfanın köşesini katlayacağım.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Karşılık hediyen hazır, gel al.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Teslim tamam. …Aldığın için sağ ol.',
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Dur lütfen. Hediyeni elden vermek istiyorum.',
        'Hediyen albüm dolabında. Bekle, alıp geleyim.',
        'Bugün sıra bende. Bana bir uğra.',
        'Seninki hâlâ masamda. Bu kez sıra bende.',
        'Vaktin olunca oturmaya gel, hediyeni de al.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Buyur. Dışarısı sıcak, gölgeye gel.',
        'Anahtarlar karışmış… Bir dakika.',
        'Yeni çalışan çok becerikli ama pek konuşmuyor.',
        'Albümü kim bu sayfada açtı? Aramama gerek kalmadı.',
        'Yemek yedin mi? Mutfakta çorba var.',
        'Çalışanın beli ağrıyordu, dinlenmeye yolladım.',
        'Otur, resmiyete gerek yok. Çay yeni demlendi.',
        'Doğu kapısı sıkışıyor. Tamirci çağırayım.',
        'Bugün iyi görünüyorsun. Güzel haber mi var?',
        'Güneş mi yağmur mu? Ben yağmuru severim.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bu benim için mi? Sağ ol, elden alayım.',
        'Çok kibarsın. Bunu çok beğendim.',
        'Hep başkasına verirken şimdi nasıl alacağım?',
        'Öyle özenle sarmışsın ki açmaya kıyamadım.',
        'Sağ ol. Masamda, gözümün önünde dursun.',
        'Ay, bak, anahtar da elimden düştü.',
        'Dönünce arkadaşlara bu hediyeyi anlatacağım.',
        'Ne güzel. Seçimlerin benimkinden iyi.',
        'Beni hatırladığın için sağ ol. Sıcakta gitme, çay iç.',
        'Aldım. Sonraki gelişinde kendin gel, yeter.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… o gün bahsettiğim mi? Kimse duymadı sandım.',
        'Kusura bakma, bir an söz bulamadım.',
        'Kaç dükkâna baktım, yoktu. Nerede buldun?',
        'Bekle lütfen, oturup doya doya bakayım.',
        'Sana nasıl teşekkür etsem… Gülme ama.',
        'Tam düşündüğüm gibi. Hatta daha güzel.',
        'Bir gün fırsat bulunca ararım diyordum.',
        'Bunu kilitli dolaba kaldıracağım.',
        'Dileğimi bile hatırlamışsın, mahcup oldum.',
        'Bugün… güzel bir gün. Sağ ol.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, gel al lütfen.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Senin artık. Yolda sıkı tut.',
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Üç gün hediye seçtim. Bir bakıp geçme.',
        'Haritayı bırak, sana aldığım hediyeye bak.',
        'Gel, hediyen burada. Bil bakalım ne aldım?',
        'Senden hep hediye almak olmaz. Al, bu senin.',
        'Hediyen hazır. Açarken yanında olacağım.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin! Şu yolu bulmama yardım et.',
        'Kuzey yamacının genişliğini tahmin et bakalım.',
        'Tarlanı nasıl kullanacaksın? Anlat, fikir vereyim.',
        'Dün komşu çiftlikle konuştum, çok şey öğrendim.',
        'Haritayı rüzgâr kıvırdı. Köşesine bastır.',
        'Neler yapıyorsun? Kaç gündür uğramadın.',
        'Bir fikrim var. Başını sallamadan önce dinle.',
        'Bacaklarım inceldi, batı yamacı hâlâ ölçülmedi.',
        'Üstündeki güzelmiş. Nereden aldın?',
        'Başını sallayıp durma. Ne düşünüyorsun?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bana mı? Yanında açayım.',
        'Pek belli etmiyorsun ama beni düşünüyorsun.',
        'Sağ ol! Bugün her konuştuğuma anlatacağım.',
        'İyi seçim. Geçen dükkândakinden güzel.',
        'Harita gösterecektim, benden önce davrandın.',
        'Zevklisin. İyi anlaşıyoruz demiştim.',
        'Bana mı? Öyleyse gönül rahatlığıyla alırım.',
        'Güzel! Tam da buna ihtiyacım vardı.',
        'Sağ ol. Bir dahaki içecek benden.',
        'Yer bulayım, haritalar her yanı kapladı.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay! Nasıl bildin? Bir kere söylemiştim!',
        'Tam bu! Çoktandır istiyordum. Harikasın!',
        'Dur dur, bir bakayım… Evet, ta kendisi!',
        'Vay be, hazırladığım bütün sözler boşa gitti.',
        'Sana büyük borcum var, unutma.',
        'Gelecek ay arayacaktım, önce sen buldun.',
        'Dinlemişsin! Bir kulağından girdi sandım.',
        'Kıpırdama, anı hatırlayayım… Tamam, sağ ol!',
        'Bugün herkese gösterip övüneceğim, engel olma.',
        'Kazandın. Hangi tarlana bakmamı istersin?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyeni seçtim. Gel de zevkime bak.',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Nasıl? İyi seçmişim, değil mi?',
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Dur dur! Hediyeni daha vermedim!',
        'Çabuk gel! Hediyen yem yığınının arkasında!',
        'Kuzu hediyeni bekliyor, gel al!',
        'Bu kez sıra bende! Bir şey deme, al!',
        'Hediyen hazır! Tek elle tutamıyorum, gel al!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin! Bak, kuzu bugün kendi başına kalktı!',
        'Şşşt, yeni uyudu. Sessiz olalım.',
        'Dörtte kalktım, minikler açlıktan bağırıyordu!',
        'Üstün ot olmuş! Tarladan geliyorsun, değil mi?',
        'Sev onu! Yavaşça, sırtından aşağıya doğru.',
        'İki tane daha geldi! Ad koymaya yardım eder misin?',
        'Ah, önlüğüm! Yeni değiştirdim, yine kemirmişler.',
        'Kuzu mu buzağı mı? İkisi birden olmaz!',
        'Sana seslendi! Selam veriyor.',
        'Dün bir civciv kaçtı. Peşinde çok yoruldum!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı?! Şimdi açabilir miyim? Hemen?',
        'Sağ ol! Kuzu bak, bana hediye getirmişler!',
        'Hehe, çok sevindim, belli oluyor mu?',
        'Kuzu inmiyor… Sen hediyeyi kucağıma koy!',
        'Vay, ne güzel! Nereden aldın?',
        'Bugün keyfim yoktu. Şimdi çok iyiyim!',
        'Sağ ol, sağ ol! Kuzuyu büyüyünce önce sen görürsün.',
        'Ay, sana verecek bir şey hazırlamamışım…',
        'Başucuma koyacağım! Yok, ağılın yanına!',
        'Aldım! Ne güzel bir gün!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaa! Bu o! Değil mi?',
        'Na-nasıl buldun? Çok uzun süredir arıyordum!',
        'Ağlayacağım… Olmaz, kuzu bakıyor.',
        'Bir kere söyledim, hatırladın mı? Çok iyisin!',
        'Dur, bir zıplayayım… Tamam, teşekkürler!',
        'Kuzu bak! Dileğim gerçek oldu!',
        'Sana sarılabilir miyim? Olmazsa kuzuya!',
        'Aman aman! Bu gece kesin uyuyamam!',
        'Almak için çok para biriktirmem gerek sanmıştım…',
        'Bu yıl aldığım en güzel şey! Kesinlikle!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende! Gel al!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Beğendin mi? Beğendin mi?',
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen sundurmada asılı. Uğrayınca alırsın.',
        'Sana hediye ayırdım. Acele yok.',
        'Hediyeni almadın, değil mi? Bende duruyor.',
        'Getirdiğini hâlâ kullanıyorum. Sıra bende, gel al.',
        'Hediyen hazır. Gelince seslen.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin. Çekinme, saman yumuşaktır.',
        'Sarıkız iki yemlik bitirdi! İştahına bak!',
        'Kapıyı tutar mısın? Menteşe yine gevşedi.',
        'Hava sıcak. Hayvanlar yatıyor, ben de yatsam.',
        'Yedin mi? Köz patates var, bir tane al.',
        'Yuları kendim ördüm. Yumuşaktır, dokun.',
        'Tüylerini fırçaladım, keyiften homurdanıyor.',
        'Acele yok. Yavaşça anlat, dinliyorum.',
        'Yağmurda üç kez ağıla baktım. Sızdırmıyor.',
        'Şuna bak, hep kenara sıkışır. İnatçıdır.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Haha, bana da mı getirdin? Ne gerek vardı!',
        'Ellerimi sileyim, yem kokuyor.',
        'Güzel şeymiş. Sağ ol, sağ ol.',
        'Hediye alınca dilim tutulur ama sevindim.',
        'Baksana, inek bile görmeye geldi, haha!',
        'Ağıla asayım, her gün görürüm.',
        'Ay, ben hayvan beslerim, buna layık mıyım?',
        'Aldım. Bir dahaki sefere köz patates bol.',
        'İşe yarar bu, hoşuma gitti.',
        'Sağ ol. Ayakta durma, otur biraz.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Bu çok iyi, çok iyi!',
        'Bunu istediğimi nereden bildin?',
        'Öylesine söylemiştim, ciddiye almışsın.',
        'Bak, ağzım açık kaldı!',
        'Hasattan sonra pazarda bakarım diyordum.',
        'Bu akşam yemi bol koyalım, onlar da sevinsin.',
        'İyi ki dost olmuşuz.',
        'Sarıkız’a göstereyim. O da sevinir kesin.',
        'Sözüm pek iyi değildir ama… harika bu!',
        'Aklımdakini sen hallettin. Sağ ol.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, yolun düşerse al.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut, yolda acele etme.',
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni tarla kulübesine koydum.',
        'Hediyen hazır. Gelirken fidelere de bak.',
        'Bu kez sıra bende. Gelince açalım mı?',
        'Hediyen bende, istediğin zaman gel.',
        'Seçmek çok sürdü. Gel de bak.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin. Dikkat et, şu sıra yeni filizlendi.',
        'Yaprak dün kıvrıktı, bugün açılmış.',
        'Çiy kurumadı, ayakkabıların ıslanır.',
        'Üçüncü sıra kısa. Topraktan mı acaba?',
        'Bunlar sararmış… Sen anlat, sonra bakarım.',
        'Güneş güzel. Fideler doğruldu.',
        'Çömelip bak, yeni kökler buradan görünüyor.',
        'Dün böcek gelmiş galiba. Yapraklar delik.',
        'Kırk iki fide çıktı, üçü kaldı.',
        'Rüzgârda buğday dalgalanıyor. Duyuyor musun?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Dur, ellerim çamur.',
        'Sağ ol. Uzun süredir hediye almıyordum.',
        'Sonra iyice bakarım. Kirlenmesin şimdi.',
        'Güzelmiş. Yeni açan çiçekle aynı renk.',
        'Sağ ol. Fideler de iyi. İki güzel şey.',
        'Seçerken sen de uzun uzun baktın mı?',
        'Aldım. Pencereye koyayım, her gün görürüm.',
        'Ah… Ne desem? Teşekkür ederim.',
        'Bugün yalnız fidelere bakarım sanmıştım.',
        'Uğramayı unutmadın. Sevindim.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Ta kendisi. Bir bakışta tanıdım.',
        'Tarla kenarında bir kere bahsetmiştim.',
        'Bir dakika, yakından bakayım… Gerçekmiş.',
        'O kadar uzun zamandır istiyordum ki…',
        'Ne diyeceğimi bilmiyorum. Gözlerim doldu.',
        'Hatırladın. Gerçekten hatırladın.',
        'Fidelere bakar gibi her gün bakacağım.',
        'Sağ ol. Bu mevsimin en güzel günü.',
        'Hasattan sonra arayacaktım.',
        'Elimde tutunca kalbim hızlandı.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen kulübede. Almayı unutma.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut. Dönünce iyice bak.',
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır. Ucuz ama işe yarar.',
        'Hediye var, gel al. Bozulmasın.',
        'Hediyen tohum sepetinin yanında. Uğrayınca al.',
        'Ben de sana aldım. Tut.',
        'Hazır. Gel al.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin. Tohumlara basma.',
        'Çapa gevşedi. İple sararsam idare eder.',
        'Sabah çukura tohum döktüm. Toplamak zor oldu.',
        'Yeni sepet mi? Eskiyi onar, üç yıl daha gider.',
        'Kol ağzını dikmek gerek.',
        'Tohumu geçen yıl ayırdım. Satın alınandan iyi.',
        'İşin varsa söyle. Yoksa otur biraz.',
        'Bezi atma. Çapayı sileriz.',
        'Yağmur geliyor. Tohum çuvallarını alayım.',
        'Kalan ekmeği atma, tavuklara veririm.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Ne diye para harcadın? …Peki, aldım.',
        'Hı. Sağ ol.',
        'Sağlammış. Yıllarca gider.',
        'Kullanırım. Toz tutmaz.',
        'Kâğıdı atma. Tohum sararım.',
        'Çok para verdin, değil mi? …Bir daha olmasın.',
        'İyiymiş. Saklayacağım.',
        'Sağ ol. Süslü sözler bilmem.',
        'Hı. Benim aldığımdan iyi.',
        'Tohum sepetine koy, orası kuru.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Buna kaç kez baktım, almaya kıyamadım.',
        'Nereden bildin? Bir kere mırıldanmıştım.',
        'Hı. …Hı. Güzel. Sağ ol.',
        'Gelecek yıla kadar biriktiririm diyordum.',
        'Kaç para bu? …Neyse, sormayayım.',
        'Hafızan benimkinden iyi.',
        'Bir bezle sarayım, darbe almasın.',
        'Heh… Gerçekten sevindim.',
        'Artık aklım kalmaz. Sağ ol.',
        'Ömür boyu kullanırım.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, gel al.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut. Kaybetme.',
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Hediye. Sana.',
        'Gel. Bir şey var.',
        'Hediyen lambanın altında.',
        '…Al.',
        'Seni bekliyorum. Hediye.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Hı.',
        'Lamba yanıyor.',
        'İçeriye baktım.',
        '…Geldin.',
        'Bugün… su sesi var.',
        'Baret bağın. Sıkı bağla.',
        '…Taşlar ses çıkarıyor.',
        'Otur.',
        '…Fitil değişti.',
        'Yüzünde toz var.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…Bana mı?',
        '…Hı. Sağ ol.',
        'Aldım.',
        '…Güzel.',
        'Lambanın yanına koy.',
        '…Çok güzel.',
        'Sağ ol. …Gerçekten.',
        '…Saklayacağım.',
        'Hı. Beğendim.',
        '…Sonra kristalleri gösteririm.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…!',
        'Bu. …Ta kendisi.',
        '…Hatırlamışsın.',
        'Uzun zamandır istiyordum.',
        '…Biraz bakayım.',
        '…Sağ ol. Sağ ol.',
        'Işıkta bir daha bakayım.',
        '…Sevdim. Çok sevdim.',
        'Ben… diyemiyorum.',
        '…Bugünü unutmayacağım.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Hediye. Gel al.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Hı. İyi tut.',
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen alet rafında. İkinci katta.',
        'Hediyen var. Madenden çıkınca uğra.',
        'Hediyen hazır. Vardiya bitmeden al.',
        'Ben de hediye aldım. Gel, elden vereyim.',
        'Hediyen lamba odasında. Kapı açık.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'İndin mi? Önce baretini tak.',
        'Üçüncü yol sızdırdı, kapattım. Oraya gitme.',
        'Lamba yağı dolu. Bütün gün yeter.',
        'Aleti doğru yere bırakmışsın. Güzel.',
        'Yedinci ray gevşemişti, sıktım.',
        'Giriş rüzgârlı. İçeri gel.',
        'Düne göre iki vagon fazla çıkardık. İyi.',
        'Denetim bitti, dinleniyorum. Otur sen de.',
        'Uyuyor musun? Gözlerinin altı kararmış.',
        'Fenerin camı çatladı. Öğleden sonra değişecek.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Sağ ol. Önce lambayı asayım.',
        'Aldım. İşçiliği çok iyi.',
        'Sağ ol. Lamba odasında kalır, darbe almasın.',
        'Beklemiyordum. …Teşekkür ederim.',
        'Bu işime yarar. Çok sağ ol.',
        'Masraf etmen gerekmezdi. Çok beğendim.',
        'Sağ ol. İş çıkışı iyice bakarım.',
        'İyi seçmişsin. Zevkin var.',
        'Aldım. Bir dahaki inişinde sana eşlik ederim.',
        'Sağ ol. Pek kimse beni düşünmez.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… bahsettiğim şey. Hatırlamışsın.',
        'İki ay aradım, bulamadım. Sağ ol.',
        'Bir saniye, biraz zaman ver. …Tamam.',
        'Pek böyle sevinmem. Bugün başka.',
        'Tam düşündüğüm gibi. İşçiliği de iyi.',
        'Benim için mi aradın? Çok teşekkür ederim.',
        '…Kimse hatırlamaz sanmıştım.',
        'İş bitince ilk iş çıkarıp bakacağım.',
        'Bir de ışığa tutayım. …Evet, ta kendisi.',
        'Doğrusu gülümseyesim var.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen lamba odasında. İş bitmeden al.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Senindir. İyi tut.',
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey! Hediyen burada. Geçen seninkinden iyi!',
        'Hediyeni seçtim, gel al! Beğenmemek yok!',
        'Bu kez ben önce verdim! Gelecek sefer beni geç!',
        'Dur! Hediyeni almadın!',
        'Hediyen ağların yanında. Martı kapmadan gel!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Altı ağ çektim! Dünden kaç fazla?',
        'Yarışalım mı? Balığı önce kim tanıyacak?',
        'Bırak, ben alırım. O ağı kaldıramazsın.',
        'Dün doğudaki ihtiyara yenildim, bugün kazandım!',
        'Dalga büyük. Sıkı dur, düşersen gülerim.',
        'Ellerim iz dolu! Gururla taşıyorum!',
        'Tam zamanında! Şu ipi çekmeme yardım et!',
        'Bugünün balıkları tombul, bekle de gör.',
        'Sabah iki tur yüzdüm. Sen yapabilir misin?',
        'Tekneyi kim eğri bağladı? …Benmişim, haha.',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Harika! Aldım!',
        'Haha, iyi seçim yapıyorsun!',
        'Sağ ol! Bu turu sen kazandın.',
        'Güzelmiş! Herkese gösterip övüneceğim.',
        'Hediye çıkınca ne diyeceğimi şaşırdım.',
        'Aldım! Sonraki hediyem daha güzel olacak.',
        'Zevkin var, kabul.',
        'Sağ ol! Elim ıslak, cebime koyar mısın?',
        'Mahcup edeceksin… Şaka, haha!',
        'Güzel, güzel! Beğendim!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ta kendisi! Nasıl buldun?',
        'Hahaha, yenildim! Benden önce buldun!',
        'Dur, haykırmam lazım: harika!',
        'Bütün mevsim aradım! Helal sana!',
        'Teslim oluyorum, hediyede daha iyisin!',
        'A-ağlamıyorum, deniz rüzgârı!',
        'O gün bağırıp çağırdığım şeyi hatırladın mı?',
        'Bugün yemek benden! Kimse karışmasın!',
        'Pruvaya asacağım, bütün iskele görecek!',
        'Sağ ol! …Bu kez söz bulamadım.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, çabuk gel al!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sıkı tut! Beğendiysen yüksek sesle söyle!',
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni al, yoksa balıklara veririm.',
        'Gel al, küreğim ağırlığına dayanmıyor.',
        'Hediye kamarada, ıslanmadı, merak etme.',
        'Saklanma. Hediyen ısırmaz.',
        'Hey, hediyen burada güneşleniyor.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin. Bugün balıklar benden tembel.',
        'Bugün gelirsin diye bahse girdim. Kazandım.',
        'Küreğe dikkat! …Değmedi ya? İyi.',
        'Rüzgâr beni neredeyse kıyıya attı, haha.',
        'Yelkeni üç gün yamadılar. Güzel, değil mi?',
        'Bir şaka anlatayım… Neyse, dün anlattım.',
        'Balık oltada! …Yok, yosunmuş.',
        'Düğümü öğrendin mi? Elini ver, tekrar.',
        'Sabah yarım çörek ayırmışlar. İncelik işte.',
        'Bronzlaştım mı? Sen de, aynı tona geldik.',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oo, bana mı? Bugün şanslı günüm.',
        'Sağ ol. Bana iyi davranınca duygulanırım.',
        'Küreği bırakıp iki elle alayım.',
        'Oltama takılan çizmeden güzel!',
        'Bu kez şakasız söylüyorum. …Gerçekten.',
        'Kamaraya koyarım, her gün bakarım.',
        'Hey tayfa, ne aldığıma bakın!',
        'Haha, borç istemeye geldin sandım!',
        'Aldım. Teşekkür ederim.',
        'Sana balık çorbası borçlandım, yaz.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Yok artık, bu o mu? Nereden çıktı?',
        'Ah, şimdi gerçekten ne diyeceğimi bilmiyorum.',
        'Normalde d-dilim çok çeviktir…',
        'O kadar bahsettim ki tayfa usanmıştı.',
        'Çabuk göster… Gerçekten o!',
        'Akşam balık çorbası benden! İskeleye yetecek!',
        'Ağlatacaksın beni, deniz rüzgârı zaten sert.',
        'Pruvaya uğur getirsin diye asarım.',
        'Bir kez ciddi konuşayım. Sağ ol.',
        'Bak, gülerken küreği düşüreceğim.',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen kamarada. Almayı unutma.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut, suya düşmesin.',
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen! Tezgâhta, al!',
        'Gel al, bir partiye daha bakacağım.',
        'Hediyen hazır. İki adım at, al.',
        'Hediyeni ölçtüm. Tam uyuyor.',
        'Hey, hediyen! Peşinden koşturma beni.',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Şunu ölçeyim… Tamam, söyle.',
        'İkinci makine yine tıkandı. Sök tak, sök tak.',
        'Dur, ölçü tutmuyor. İki çizgi eksik.',
        'Çabuk söyle, elimde üç iş var.',
        'Kumpasımı kim aldı? Yerine koymamış!',
        'Dişe bak, dümdüz olmuş. Değişmeli.',
        'Az kalsın elimi sıkıştırıyordum, ucuz atlattım.',
        'Öğle yemeği mi? Yemedim. İş bitsin.',
        'Şu somun gevşek, bak.',
        'Tam zamanında, şu tahtayı tut.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Güzel, sağ ol!',
        'Elim yağlı. Oraya koy, sonra alırım.',
        'Güzelmiş, kullanışlı.',
        'Sağ ol! Hemen açıyorum.',
        'Hı, güzel. Gerçekten. Sağ ol.',
        'Buna ihtiyacım olduğunu nereden bildin?',
        'Sağ ol, sonra sana dişli ayarını öğretirim.',
        'Aldım. Ayakta durma, yardım et.',
        'Heh, hediye de getirmişsin. Sağ ol.',
        'Alet kutusuna koyayım, orası güvenli.',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'İşte bu! Ölçmüştüm, tam bu boyda!',
        'Nereden bildin? Bir kez söylemiştim!',
        'Dur, ellerimi sileyim… Tamam, ver!',
        'Vay, harika! Çoktandır istiyordum!',
        'Yanılmışım, dinlemiyorsun sanmıştım.',
        'Bugün işe beş dakika ara!',
        'Çok sağ ol! Bir yolculuktan kurtardın!',
        'Ellerimi nereye koyayım şaşırdım, haha!',
        'Peki, iyisin. Kabul.',
        'Bu akşam kullanacağım!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, gel al!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Güzel, sıradaki!',
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır. Vaktin olunca al.',
        'Sana hediye ayırdım, tezgâhta.',
        'Hediyen hazır. Acele yok.',
        'Gelince hediyeni de al.',
        'Sana hediye vereceğim. Bekliyorum.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin. Otur, son vuruşu yapayım.',
        'Aralığa bak. İki vuruşta kapanır.',
        'Bu adımda acele olmaz. İyice izle.',
        'Tahta nemli. Önce havalandıralım.',
        'Önce tokmağı tutmayı öğren. Elini gevşet.',
        'Bu parça olmadı. Sorun değil, baştan.',
        'Bıçağı sabah biledim, şimdi daha rahat.',
        'Ses boğuk. Demek ki yerine oturmadı.',
        'Bu zıvanayı üç kez yaptım. Sonuncusu iyi.',
        'Yorulduysan dinlen, çayım var.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Sağ ol. Tokmağı bırakayım.',
        'Ne ince iş. El yapımı mı?',
        'Sağ ol. Sık sık kullanacağım.',
        'Yerinde bir seçim. Beğendim.',
        'Bir dakika, elimdeki talaşı silkeleyeyim.',
        'Sağ ol. …Pek hediye almam, söz bulamadım.',
        'Tezgâhın kenarına koyayım. Başımı kaldırınca görürüm.',
        'Hı. Güzel şey. Sağ ol.',
        'Bunun için mi geldin? Yorulmuşsundur, otur.',
        'Aldım. Bir dahaki sefere sana bir şey yaparım.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… söylediğim şey. Hatırlamışsın.',
        'Uzun zamandır istiyordum. …Sağ ol.',
        'Bir dakika, iyice bakayım.',
        'İşçiliğini ilk bakışta gördüm.',
        'Kendim biriktirip alırım sanıyordum.',
        '…Ne diyeceğimi pek bilmiyorum.',
        'Bugünkü işi biraz bırakalım.',
        'Nasıl buldun? Çok uğraştın mı?',
        'Bunu hep saklayacağım.',
        'İyi bir iş bitirmekten daha çok sevindim.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen tezgâhta, gel al.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut. Bir yere çarpmasın.',
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen paketlendi. Temiz, rahatça al.',
        'Hediyen var. Gelirken ellerini sil.',
        'Hediyen üst rafta. Tozlanmadı.',
        'Hediyeni hazırladım. Gel al.',
        'Hediyen kapağın altında. Gelince aç.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Orada dur, ocağa fazla yaklaşma.',
        'Yeni sildim. Bak, parlıyor.',
        'Bu parti temiz. Nadir olur.',
        'Kolunda toz var. …Burada silkeleme.',
        'Gözlük yine buğulandı. Bekle.',
        'Sabahki kazan bulanıktı, döktüm.',
        'Hı. Bir işin mi var?',
        'Ellerini yıkadın mı? Yıkadıysan gel bak.',
        'Rengi duru, değil mi? Çok memnunum.',
        'Bez değişmeli. Artık beyazlamıyor.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? …Paketi temiz. Sağ ol.',
        'Hı. Bunu sevdim.',
        'Sağ ol. Dolaba koyarım, toz yok.',
        'Bir dakika, eldivenleri çıkarayım.',
        'Sen mi seçtin? Fena değil.',
        'Teşekkürler. Başka söz bulamıyorum.',
        'Rengi güzel. Çok saf.',
        'Yaklaştır. …Kusur yok.',
        '…Hı. Çok sevdim.',
        'Sağ ol. Sonra fırından çıkışı gösteririm.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… hep istediğim şey.',
        'Kusursuz. Nasıl buldun?',
        'Ö-önce ellerimi sileyim.',
        'En temiz göze koyacağım.',
        'Söylediğimi hatırladın mı?',
        'Işığa tutunca saydam. Tam düşündüğüm gibi.',
        'Gözlük… Neyse, çıplak gözle bakayım.',
        'Gülümsedim mi? …Belki.',
        'Buna kimseyi dokundurmam.',
        'Sağ ol. Bugün fırını yakmayacağım.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, gel al.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut. Tozlanmasın.',
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır. Ben seçtim, iyidir.',
        'Gel al. Kalitesine kendim baktım.',
        'Hediyen süzgecin yanında. Gel al.',
        'Hediyen. Al, iyi mal.',
        'Ben de sana ayırdım. Gel.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin mi? Ateşi nasıl ayarladığıma bak.',
        'Süzüntü berrak mı? Söyle.',
        'Bu dünkünden iyi. Farkı gördün mü?',
        'Eldiven yine delindi. Yama lazım.',
        'Dün aceminin biri şans dedi. Hah.',
        'Öğrenecek misin? Üç kez izle, sonra dene.',
        'Ateş azıcık şaşsa tat çok değişir.',
        'İki haftadır düşünüyorum, hâlâ tam oturmadı.',
        'Geçen sorduğun şeyi çözdüm.',
        'Yaklaş. Rengi buradan iyi görünür.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? İyi malmış.',
        'Sağ ol. Alıyorum.',
        'Zevkin gelişiyor, haha.',
        'Eldiveni çıkarayım… Tamam, ver.',
        'Güzel. İşçiliğine sonra iyice bakarım.',
        'Teşekkürler. Bu işime yarar.',
        'İyi seçtin. İşçiliği sağlam.',
        'Bunun için mi geldin? Unutmam.',
        'Rastgele seçmediğini görüyorum.',
        'Sağ ol. Sonra yeni bir şey öğretirim.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… Evet, ta kendisi!',
        'İşte buna asıl mal derim!',
        'Nerelere baktım, yoktu. Nerede buldun?',
        'Haha! Güzel, güzel! Sağ ol!',
        'Bakayım… Hı. Kalitesi yerinde.',
        'Hatırlamışsın. İncelik etmişsin.',
        'Bugün sevindim. Bir püf noktası daha öğreteyim.',
        'Süzgeci bırakıp buna bakacağım.',
        'Bunu benden sonrakilere bırakacağım.',
        'Teşekkür ederim. …Dilimin döndüğü bu.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen hazır, gel al.',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut. Sağlam maldır.',
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, hediyen! Üçüncü raf, ikinci göz.',
        'Hediyeni ayırdım. Gün sayıyorum.',
        'Hediyen bende. Al, bir de imzala… Şaka.',
        'Hediyen ayrı duruyor, mallara karışmadı.',
        'Gel al, yoksa depo parası isterim.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oo, geldin. Mal mı arıyorsun, beni mi?',
        'Tık. Kırk yedinci kutu. Evet, söyle.',
        'İki araba geldi, bütün sabah saydım.',
        'Üç kutu eksik dediler. Yanlış saymışlar.',
        'Elindeki ne? Kaydedildi mi?',
        'Sayaç yine takıldı. Yağ ister.',
        'Kaç kutu var, bil. Bilirsen çay benden.',
        'Yüzüne bakılırsa benden bir şey isteyeceksin.',
        'Yığına yaklaşma. Devrilirse seni bulurum.',
        'Meşgul mü? Eh. Ne var?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Vay, sağ ol.',
        'Hesaba geçmez, değil mi? Ben saklarım.',
        'Sen bu işleri biliyorsun.',
        'Sağ ol! Sayayım… Bir tane. Eksik yok.',
        'Güzel, zevkin var.',
        'Durduk yere hediye? Bir isteğin mi var?',
        'Aldım, sağ ol. Çekmeceme koyayım.',
        'Sen mi seçtin? Benden iyi seçmişsin.',
        'Sağ ol. Sonraki alışında sırayı atla.',
        'Güzel, bunu sevdim.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Dur, bu… bahsettiğim şey mi?',
        'Nereden bildin? Kimseye anlatmadım!',
        'Ha! Bu hesabı yapamamışım.',
        'Sa-sayaca basmayı unuttum…',
        'Çok aradım, depoyu altüst ettim!',
        'Sağ ol! Bugün bir araba daha sayarım!',
        'Bu iyiliği büyük deftere yazıyorum.',
        'Dilim hızlıdır ama şimdi söz bulamıyorum.',
        'Bu zevkle depoya mal seçmeye gel.',
        'En görünür göze koyayım, her gün bakarım.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, gel al.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın, depodan çıkış tamam!',
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Şey… Hediyen b-bende.',
        'Hediye hazırladım… Vaktin olursa.',
        'Doğuda, üçüncü sırada… S-seni götüreyim.',
        'Hı, şey… Hediye var, senin için.',
        'H-hediyen hazır. Gel al.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah… Merhaba. B-bir şey mi arıyorsun?',
        'Şey… Beşinci sıra bozulmuş. Düzelttim.',
        'Hı… Bugün bütün kutular yerinde.',
        'Ne arıyorsun? …Yerini biliyorum.',
        'G-günaydın.',
        'Bu kutu yeni… Yerini seçemedim.',
        'D-dalmış değildim. Sayıyordum.',
        'Fısıldama, d-duyabiliyorum.',
        'Batıdaki kutu yer değiştirmiş… Haber vermediler.',
        'Bugün… hava güzel, değil mi?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'B-bana mı? …Sağ ol.',
        'Ah… N-ne diyeceğimi bilmiyorum.',
        'Hı… Teşekkür ederim.',
        'Bunu… kendi gözüme koyarım.',
        'Bu… çok güzelmiş.',
        'Sağ ol… P-pek hediye almam.',
        'Ş-şimdi açabilir miyim?',
        'Hı. S-sağlam koyarım.',
        'Bunu… benim için mi seçtin?',
        'Te-teşekkürler. Yüzüm kızardı mı?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'B-bu… istediğim şey mi?',
        'H-hatırladın mı? Bir kere söylemiştim…',
        'Ben, ben… Sağ ol, çok sağ ol!',
        'Ah… Elim titriyor.',
        'Çok istedim ama s-söylemeye çekindim…',
        'En dipteki göze koyarım, kimse bulamaz.',
        'A-ağlayacağım galiba. Üzüntüden değil.',
        'Nasıl bildin? …S-söz bulamıyorum.',
        'Sağ ol… Bu yılın en, en… En güzel hediyesi.',
        'S-sarılabilir miyim? …Hediyeye yani.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'H-hediyen bende…',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'A-aldın mı? İyi öyleyse.',
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen hazır! Bil bakalım ne?',
        'Gel al! Açınca yüzünü görmek istiyorum.',
        'Hediyen üçüncü rafta. Şişelere dokunma!',
        'Defterime yazdım: hediye henüz alınmadı.',
        'Hediyen burada! Beğendin mi, söyle!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin! Bak, bu şişe renk değiştirdi!',
        'Yağmurda solucanlar niye çıkar? Çözemedim.',
        'Dur, not alayım… Tamam, söyle.',
        'Üçüncü grup yine tutmadı. Çok ilginç!',
        'Nasıl kokuyorsun! Yeni bir ekin mi?',
        'Şşşt, şişeyi oynatma. Çökeliyor.',
        'Rüyamda deney yaptım, uyanınca yazdım.',
        'Bu sence mavi mi mor mu?',
        'Defter doldu. Yenisi gerek.',
        'Garip bir şey gördün mü? Anlatsana!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Ne, ne acaba?',
        'Vay, bunu nasıl yapmışlar? Biliyor musun?',
        'Sağ ol! Not alsam olur mu? Tek satır!',
        'Güzel! O rengi nasıl karıştırmışlar?',
        'Bunu vermek nasıl aklına geldi?',
        'Sağ ol! Defterimin yanına koyayım.',
        'Koklayayım… Güzel kokuyor. Sağ ol!',
        'Dur, yer açayım. Masa şişe dolu.',
        'Çok sevindim! Yine gelecek misin?',
        'Sağ ol! Pencereye tutup güneşte bakayım.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aa, ta kendisi! Nerede buldun?',
        'Deftere çizmiştim! Bak, bu sayfada!',
        'Bir sakinleşeyim… Olmuyor!',
        'Bunu istediğimi nasıl bildin? Söyledim mi?',
        'Harika, harika! Hemen not etmeliyim!',
        'Deney masasının tam ortasına koyacağım!',
        'Çok aradım, biliyor musun? Çok!',
        'Sağ ol! Bugün deney yapmayacağım!',
        'Kalbim hızlandı… Deftere yazılır mı?',
        'Defteri okudun mu? Yok mu? Harikasın!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, çabuk gel!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? Söyle, beğendin mi?',
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hı? Ah, hediye. Defterin yanında, al.',
        'Hediyen hazır. …Günü karıştırmadım ya?',
        'Hediyen var. Kontrol ettim, senin.',
        'Hediye… Neredeydi? Ha, burada. Gel al.',
        'Hediye hazırladım. Gel al.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hı… Ah, geldin. Bir şeyi düşünüyordum.',
        'Tesadüf mü? Üçüncü kez niye aynısı oldu?',
        'Heh, bir dakika. Bu sayı tutmuyor.',
        'Büyüteçle bak. Yaprağın damarları çatallı.',
        'Dünkü sonucu çürüttüm. İyi ki.',
        'Ne dedin? …Heh, yine dalmışım.',
        'Üç gündür düşünüyorum. Hâlâ çözemedim.',
        'Kanıtın var mı? …Yoksa tekrar bakalım.',
        'Defter bitti, soruların yarısı duruyor.',
        'Otur. …Yani, şurada sandalye var.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hı? Bana mı? …Sağ ol.',
        'Heh, fark etmemişim. Teşekkür ederim.',
        'Bir bakayım… Hı, güzel.',
        'Sağ ol. Önce defteri bırakayım.',
        'Bu niye aklına geldi? …Neyse, sağ ol.',
        'İnce işçilik. Büyüteçle bakayım.',
        'Teşekkürler. Düşüncelere dalmışım.',
        'Aldım. …Heh, biraz sevindim.',
        'Bu işime yarar. Teşekkürler.',
        'Beni hatırladın mı? …Yani, sağ ol.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… bahsettiğim şey mi?',
        'Bir bakayım… Evet, ta kendisi.',
        'Heh, hehehe… Elimde olmadan güldüm.',
        'Araştırma bitsin de ararım diyordum.',
        'Nereden bildin? Yalnız deftere yazdım.',
        'Biraz zaman ver, kafamı toparlayayım.',
        'Uzun zamandır bekliyordum. Sağ ol.',
        'Bugünkü soruyu bir kenara bırakalım.',
        'Nasıl teşekkür etsem? Gerçekten bilmiyorum.',
        'Hı… Sağ ol. Hep saklayacağım.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen not defterinin yanında. Gel al.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aldın mı? …Heh, iyi.',
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hey, geçtin! Hediyenin üstünde adın var.',
        'Mavi ipli paketi ayırdım. Gel de al.',
        'Elin boş mu? Hediyen. İyi tut, bırakayım.',
        'Sevdiğin rengi hatırladım. Paketi aç da gör.',
        'Hediyen burada. Al, sonra müşteriye bakarım.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Adımlarından tanıdım. Eşiğe hep iki kez sürtüyorsun.',
        'Elini uzat. Düğümü öğrettim ya… Bir daha göstereyim.',
        'Mavi etiketi dışa çevir. Taşırken görünsün. Seninkini çevirdim.',
        'Sandalye boş. Tezgâhta dikilme, otur.',
        'Yazın ne küçüktü! Neyse ki el yazını tanıyorum.',
        'Ayakkabın sırılsıklam! Kapıda bez var, sil.',
        'Dur, paketin köşesi batıyor. Katlayayım… Al.',
        'Mektubu okumadım. Açılacak gibiydi, bastırdım.',
        'Öğrettiğin düğüm sağlam çıktı. Bir daha söylemem.',
        'Döndün mü? Çay sıcaktı, senin için soğuttum.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Alıcı Sili mi? …Ha, benim. Dalgınlık. Sağ ol.',
        'Gönderilecek mal sandım. Dur, düzgünce alayım.',
        'Tezgâhta herkes dokunur. Kıyamam, ver bana.',
        'Aldım, aldım. Yavaş, daha teşekkür etmedim.',
        'Bunun için o kadar yol mu geldin? İçeri gel, su iç.',
        'Zevkin fena değil. …Güzelmiş. Eve götürürüm.',
        'Kim beğenmedim dedi? Masa yeni silindi, kurusun.',
        'Sen mi seçtin? Raftakilerden farklı. Sevdim.',
        'Çekmeceye koysam ne olur? Özel eşyalarım orada.',
        'Aldım. Niye gülüyorsun? Ben de sevindim.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ta kendisi! …Çok mu bağırdım? Günlerdir aradım.',
        'Tezgâhtan bir kez mırıldandım. Onu bile mi duydun?',
        'Önce ver, havaya kaldırma! İsteyen karşında.',
        'Çekmecede yer ayırmıştım. Evet, çok bekledim.',
        'Sakin kalacaktım. Bak, etiketi ters tutuyorum.',
        'Beğendin mi deme. Gülüşüm belli olmuyor mu?',
        'Nerede buldun? Yol iyi miydi? Yaklaş da anlat.',
        'Dilek kâğıdını kaldırayım. Arkasına adını yazacağım.',
        'Kimseye değişmem. Benim için seçtin, yeter.',
        'En istediğim buydu. Sağ ol. …Bir daha söylerim.',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Paketi sana ayırdım. Al da aklım kalmasın.',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İpin ucunu dışta bıraktım. Çekince açılır. Beğenirsen söyle.',
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Gitmeden uğra. Sana bir hediye sözüm vardı.',
        'Hediye mühürlendi. Alıcı sensin.',
        'Hediyen tezgâhın altında. Elden vereyim.',
        'Hediyeni unutmadım. Karşılığı burada.',
        'Hediyen hazır. Ne zaman uygunsa gel.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin. Otur, sandalyeyi sana ayırdım.',
        'Yavaşça anlat, sipariş dosyası açık.',
        'Yaşlı kadın yarım saat anlattı, bir paket tuz aldı.',
        'Öğleden sonra yağmur var. Örtüyü tekrar gereceğim.',
        'Fiş ıslandı. Müşteriyle tekrar doğrulamalıyım.',
        'Dünkü yük zamanında ulaştı. İçim rahat.',
        'Hı, söyle. Seni dinliyorum.',
        'Çocuk paketini sordu. Gelmemişti, beraber bekledik.',
        'Bugün az konuşuyorsun. Yorgun musun?',
        'Mühür mumu bitti. Öğleden sonra alayım.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? …Sağ ol. Dosyayı bırakayım.',
        'Siparişe geldin sandım. Teşekkür ederim.',
        'Hı, aldım.',
        'Sağ ol. Eve dönünce pencereye koyarım.',
        'Çok özenle sardın. Ben de özenle açarım.',
        'Buraya kadar gelmişsin. Biraz otur.',
        'Sağ ol. …İş çıkışında yüzüm gülecek.',
        'Güzelmiş. Sağ ol.',
        'Sen mi seçtin? …Çok beğendim.',
        'Sağ ol. Senden geldiğini hatırlarım.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Bu… Nasıl…?',
        'N-ne diyecektim?',
        'Ta kendisi. …Çoktandır bekliyordum.',
        'Bir an… Söz bulamadım.',
        'Bir kez bahsettim. Hatırlamışsın.',
        'Çocukken beklediğim gelmedi. Bu kez geldi.',
        'Sağ ol. Ben… Sağ ol.',
        'Biraz bakayım. Azıcık.',
        'Oturmam gerek. …Sen de otur.',
        'Bugünkü siparişleri yavaş halledeceğim.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediye mühürlü, gelmeni bekliyorum.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Eline ulaştı. …İyi.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyen! Para istemiyorum, al!',
        'Hey, hediyeni ayırdım, çekinme.',
        'Hediyen üst rafta. O göz satılık değil.',
        'Gel, hediyen var! Bu kez zarar benden, haha!',
        'Hediyen kuzeyden, çabuk gel al!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin! Neye bakıyorsun? Fiyatlar dürüst.',
        'Bu mu? Maliyetine sana. Kimseye söyleme.',
        'Bakırı gümüş diye verdi biri. Kör müyüm?',
        'Üç gün yürüdüm, tabanım inceldi.',
        'Gözüne bir şey kestirdin. Söyle!',
        'Kuzey yağışlı, birçok mal pahalandı.',
        'Pazarlık mı? Söyle bakalım fiyatını.',
        'Gel otur, ben de dinleniyorum.',
        'Kumaşa dokun. İyi mal, yalan yok.',
        'Erken açtım, üç satış yaptım!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Para üstü yok, değil mi?',
        'Sağ ol! Açık sözlülüğünü seviyorum.',
        'İyi mal! Bunu rafa koymam.',
        'Oo, raftakilerden daha iyi.',
        'Aldım! Sonraki alışta küsurat benden.',
        'Sağ ol! Tam da buna ihtiyacım vardı!',
        'Haha, sürpriz hediye! Bir gerçek mi bakayım.',
        'Bu bende kalır, satılmaz.',
        'Sağ ol, bu yolculuğa değdi.',
        'Zevkin iyi, bir ara alıma çıkalım.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Vay, ta kendisi! Nereden buldun?',
        'Üç kasaba gezdim, bulamadım!',
        'Vay be, tüccardan iyi mal buluyorsun!',
        'Dur, bakayım… Gerçek mal! Gerçek!',
        'Dünyaları verseler bunu satmam!',
        'Hahaha, tezgâhı kapattım! Bugün satış yok!',
        'B-bu kez beni gerçekten şaşırttın.',
        'O lafımı hatırladın mı? Ben bile unutuyordum!',
        'Tamam, artık dostumsun.',
        'Sağ ol! Yolda sarsılmasın diye iyi saklarım.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen bende, gel al!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut! Ücretsiz, merak etme!',
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hediyeni tarttım. Çekiyor, gel al.',
        'Sana hediye var. Para da pazarlık da yok.',
        'Hediyen mal sandığında. Terazi üstünde.',
        'Gel al, yoksa vermeye kıyamayacağım.',
        'Hediyen hazır. Yolun düşerse al.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Geldin demek. Teraziyi sildim, parlıyor mu?',
        'Hava güzel. İşler… eh işte. Ha.',
        'Kendini tarttın mı? …Şaka.',
        'Yağmur bastı. Teraziyle ağaca sığındık.',
        'Bunu mu istiyorsun? Acele etme, iyi bak.',
        'Otur. Çay var ama soğumuş.',
        'Sahte ağırlık satmaya çalıştılar. Yolladım.',
        'On yıllık terazim. Benden daha şaşmaz.',
        'Ne soracaksın? Bildiğimi anlatırım.',
        'Yine mi geldin? Beni mi özledin, malları mı?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Bana mı? Tartayım… Şaka. Sağ ol.',
        'İyi mal. Sağ ol.',
        'Hediye mi? Terazi bile şaşırdı.',
        'Sağ ol. Sandığın dibine koyarım. Satılmaz.',
        'İyi seçtin. Tüccar gözü var sende.',
        'Aldım. Bir dahaki çayı sıcak tutarım.',
        'Sağ ol. …Bu kez şaka yok.',
        'Beni borçlu çıkarıyorsun. Peki, kabul.',
        'İyiymiş. Tam ağırlığında.',
        'Sağ ol. Saklarım, yola da götürürüm.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ha… Nerede buldun bunu?',
        'Yıllardır aradım. Sen hemen buldun.',
        'Normalde dilim iyi döner. Bugün dönmüyor.',
        'Tartayım diyecektim… Üstüne koymaya kıyamam.',
        'Sağ ol. …Biraz soluklanayım.',
        'Sonraki sefer güneyde ararım diyordum.',
        'Öylesine dediğim lafı hatırladın mı?',
        'Peki, bugün içecek benden.',
        'Terazinin yanına asacağım, her gün görürüm.',
        'Bu kez kazandın, sözüm yok.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Hediyen mal sandığında. Gel al.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'İyi tut. Ağırdır.',
    },
  },
};

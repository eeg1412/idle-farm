// 新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Çiftliğe hoş geldin ya! Ben görev yöneticisi Lufi, burayı beraber şenlendireceğiz, şimdiden kolay gelsin!',
      'Aslında alışması çok kolay: ekin yetiştir, işle, mamul yap, satışla ya da siparişle kazanıp çiftliği büyüt işte.',
      'Yapılacakları 「Görevler」 tabelalı panoya astım bile; hadi gel, önce oraya bir bakalım!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Çiftliğe hoş geldin, ben görev yöneticisi Vino. Bundan sonra görevleri birlikte sıraya koyarız, memnun oldum.',
      'Aslında işleyiş gayet net: önce tarladan malzeme topla, işleyip mamul yap, satış ya da siparişle gelir kazanıp geliştir.',
      'Yapılacakları sırayla 「Görevler」 tabelalı panoya astım; rica etsem önce bir göz atar mısın?',
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Üretim robotu Ekin çevrimiçi. Gece vardiyası rehberi başlıyor.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Üretim robotu Ölçer çevrimiçi. Gece vardiyası rehberi başlıyor.',
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      ' İş akışı yüklendi. Ekin yetiştir, işle, mamul üret. Satış ya da sipariş gelirini genişletme ve yükseltmede kullan.',
      ' 「Görevler」 panosu bulundu. İlk görevi okumak için panoya git.',
    ],
  },
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Bak, görev listemiz burası! Başlangıç görevlerini sırayla yap, acele etme, her birinin ödülü hazır!',
      'Karttaki 「Git · Tarla」 gibi düğmelere dokununca hemen gidersin; takılırsan 「？」 düğmesinden bana sor, tamam mı?',
      'Hadi bakalım, ilk görevden başlıyoruz!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'İşte görev listemiz burası. Başlangıç görevlerini sıraya dizdim, tek tek bitirdikçe ödülleri alacaksın.',
      'Karttaki 「Git · Tarla」 gibi düğmeler seni doğrudan götürür; emin olamadığın yerde 「？」 simgesinden bana sorabilirsin.',
      'O hâlde önce ilk görevden başlayalım.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Sipariş planı hatları o siparişe ayırır ya; kabul edince kartta 「Sipariş Planı」na dokun!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Sipariş planı hatları tek siparişe odaklar; kabul ettikten sonra 「Sipariş Planı」na basman yeterli.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Meydan Okuma yeni ürün ister ama ödülü şahane, ilk seferde Zaman Kapsülü de hediye!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Meydan Okuma yeni ürün ister, getirisi yüksektir; ilk tamamlayışında Zaman Kapsülü de kazanırsın.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Seferle depodaki malları uzağa yollarsın, dönüşte Altın ve Araştırma Puanı gelir!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Depodaki malları arabaya yükleyip uzağa gönderirsin; dönüşte Altın ve Araştırma Puanı getirir.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Gezgin Tüccar’da nadir mallar var, elindekini de alır; tezgâh açılınca bir uğra!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Gezgin Tüccar hem nadir mal satar hem bizden alır; koşullar dolup açılınca bir alışveriş yapalım.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Depo piyasası her gün değişir ya, fiyatı yükselenleri seçip satarsan ekstra kazanırsın!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Depo piyasası her gün yenilenir; fiyatı artanlara göz atıp onları satmak en kârlısıdır.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hediye verince yakınlık artar canım, herkesle samimi oldukça sana daha çok destek olurlar!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Herkese hediye vermek yakınlığı artırır; aramız ısındıkça vereceğimiz destek de büyür.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Bugün hediye verdiğin kişi yarın karşılık getirir. Sana yakınlığı bugün en az 300 puan artarsa Zaman Kapsülü de getirir!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hediye verdiğin kişi ertesi gün karşılık getirir. Hediyeyi aldığı gün yakınlığı en az 300 puan artarsa Zaman Kapsülü de verir.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Zaman Kapsülü bir tesis türünü topluca ileri sarar; zaman kazanırsın, ürünler de depoya girer!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Zaman Kapsülü aynı türdeki tüm tesisleri birlikte hızlandırır; ürünler normal şekilde depoya işlenir.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Haritada arada balonlu sandıklar süzülür ya, görünce hemen dokun, içinden küçük hediyeler çıkar!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Haritada zaman zaman balonlu sandıklar geçer; denk gelince dokun, içinde ufak hediyeler oluyor.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Her iş tarladan başlar canım! Önce bir parti buğday biçelim ki sonraki işlemlerin malzemesi hazır olsun.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce en temelinden başlayalım: tarladan bir parti buğday topla, ileride pek çok işlem buna dayanacak.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Buğdayı una çevirince değeri hemen artar ya! İşlemehanedeki ilk ciddi adımımız bu işte.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Şimdi buğdayı işlemehanede öğütüp un yapalım. Ham madde işlendikçe değer kazanır, ilk aşamamız bu.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Undan neler çıkar neler! Araştırma Puanı ile bir kez araştırıp Paketli Köy Ekmeği tarifini öğren, sonra pişiririz.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Un hazırsa mamule geçebiliriz. Araştırma Puanı harcayıp bir kez araştır; Paketli Köy Ekmeği tarifi açılsın, sonra üretiriz.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Unu atölyede Paketli Köy Ekmeği’ne çevirince iyi para eder! Bu hattı bir döndürdün mü gerisi çorap söküğü gibi gelir.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atölyede undan Paketli Köy Ekmeği yapalım. Tarladan mamule bütün zinciri bir kez tamamlayınca düzen iyice oturur.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Siparişin adedi de ödemesi de baştan bellidir ya; gözüne kestirdiğini kabul et, eksiksiz teslim edip kazan!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Aslında siparişlerin adedi ve ödemesi çıktığı anda sabitlenir. Uygun birini kabul edip tam adette teslim etmen yeter.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Depoda bekleyen mal altın etmez ki! Satış yapıp elini rahatlat ki genişletme ve yükseltmeler dönsün.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mallar satılınca altına dönüşür. Çiftliğin büyümesi ve yükseltmeleri büyük ölçüde bu gelirle dönecek.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir tarla daha demek, bir hasat daha demek! İleride her yer malzeme isteyecek, şimdiden bir tarla daha açalım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir tarla daha eklersek ham madde akışı rahatlar. İlerledikçe ihtiyaç artacak, erkenden genişlemek daha sağlam olur.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tarlayı yükseltince her hasatta epey fazla ürün gelir ya! Hep yeni tarla almak yerine arada yükseltmek de çok kârlı.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tarla seviyesi arttıkça her partinin verimi yükselir. Yeni tarla almakla birlikte yürütürsek üretim hızla artar.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sadece buğdayla yapabileceklerimiz kısıtlı kalıyor ya. Bir kez daha araştırıp Şeker Kamışı açalım, elimiz bollaşsın!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Şu an elimizde yalnız buğday var. Bir kez daha araştırıp Şeker Kamışı’nı açalım ki yeni bir ham madde hattımız olsun.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Şeker Kamışı elimizde olduğuna göre hemen bir tarlaya ekelim! Ham madde çeşitlendikçe yeni mamuller de açılır.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Şeker Kamışı açıldı, şimdi bir tarlaya ekip üretime geçelim. Yeni ham madde demek daha zengin mamul seçenekleri demek.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Elinde kalsın istediğin ürüne saklanan stok koy, tezgâhlar otomatik çalışırken dokunmaz. Biraz buğday ayır, hepsi un olmasın!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Saklamak istediğin miktara sınır koyarsan işlemehane ve atölye otomatik çalışırken ona dokunmaz; buğdayın hepsi öğütülmez.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tek işleme tezgâhı aynı anda bir parti çevirir ya; bir tane daha ekle, iki iş birden aksın, oh ne rahat!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tek işleme tezgâhı aynı anda bir parti işler. İkinciyi kurarsak paralel çalışırlar, planlama çok daha rahat olur.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Atölye de aynı mantık canım; bir tezgâh daha ekleyince iki mamul birden çıkar, teslimatlar hiç aksamaz!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atölye tezgâhında da durum aynı. İkinciyi eklediğimizde aynı anda iki mamul üretebilir, dönüşü epey hızlandırabiliriz.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tezgâhı yükseltince her partide hem giren hem çıkan birlikte artar! Yalnız aklında olsun, bir sonraki partide başlar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tezgâh yükselince parti başına girdi ve çıktı birlikte artar; yalnız bu etki sonraki partide devreye girer, aklında olsun.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Elinde birkaç tarif olunca hep aynı mamule takılıp kalmazsın ya. Fırsat buldukça araştırıp üç tarife ulaşalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Araştırmayla mamul tariflerimizi artıralım, önce üç tarife ulaşalım. Seçenek çoğaldıkça üretimi dengelemek kolaylaşır.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tarlayı onuncu seviyeye çekince bir hasatta çıkan ürün bayağı fark eder ya; işlemehane de atölye de rahatlar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir tarlayı onuncu seviyeye çıkarmayı deneyelim. Parti verimi epey artınca tezgâhların malzeme yükü hafifler.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Katalog açtığın bütün güzel ürünleri kaydeder! Yirmi çeşidi doldurunca çiftliğimizin önü iyice açılacak.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Katalog, açtığın her ürünü otomatik kaydeder. Yirmi çeşide ulaştığımızda çiftliğin üretim yelpazesi iyice zenginleşir.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sadece tarlayla kalmayalım, tatlı hayvanlar da yetiştirelim! Önce bir ağıl kurup hayvancılığa başlayalım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hayvancılık bize yeni bir ham madde kapısı açacak. Önce ilk ağılı kurup bu hattı devreye alalım.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ağıl kuruldu bile! Hadi ilk hayvansal ürünü çıkaralım, yalnız depoya girince sayılır, aklında olsun!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ağılı kurduk, şimdi üretimi başlatalım. İlk hayvansal ürün sorunsuzca depoya girince bu görev tamam olur.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir ağılda tek tür yetişir ya. Bir tane daha kuralım ki hayvancılıkta başka bir ham maddemiz daha olsun!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Her ağılda aynı anda tek tür yetişiyor. İkinci ağılı eklersek hem üretim miktarı hem çeşitlilik artar.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ağıl da tarla gibi, seviyesi arttıkça her partide daha çok ürün verir. Önce beşinci seviyeye bir çıkaralım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ağıl da tarla gibi yükseldikçe parti verimi artar. Şimdilik küçük bir hedef koyup beşinci seviyeye çıkaralım.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hayvansal ürünleri ham satmak yerine işleyince çok daha iyi değerlenir! Hemen işlemehanede bir parti deneyelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hayvansal ham maddeler işlenince daha yüksek değer kazanır. Rica etsem işlemehanede bir hayvansal ara ürün üretir misin?',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sadece kara değil, suyun da bereketi var! Bir balık havuzu kuralım da balıkçılık tarafı şenlensin.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Balıkçılık da önemli bir ham madde hattı. Önce ilk balık havuzumuzu kurup bu tarafı hazırlayalım.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Balık havuzu hazır bile! Biraz sabredelim, ilk yetişen balığı depoya alınca tamamdır!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Havuz kurulduğuna göre yetiştirmeye geçebiliriz. İlk balık yetişip depoya girdiğinde görev bitmiş olacak.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hadi bir balık havuzu daha ekleyelim de hem miktar artsın hem farklı balıklar yetiştirelim!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İkinci bir balık havuzu daha kuralım; böylece hem üretim miktarı hem yetiştirebildiğimiz balık çeşidi genişler.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Havuz da yükseldikçe her partide daha bol balık verir. Gel, önce beşinci seviyeye bir çıkaralım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Balık havuzunu yükseltmek de parti verimini artırır. Önce güzelce beşinci seviyeye çıkaralım.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Balığı işlemehaneden geçirince kıymeti hemen artar! Hadi ilk olarak bir parti işleyip görelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Su ürünleri de işlendikçe daha fazla değer kazanır. İşlemehanede bir balık ara ürünü hazırlayalım.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hey, yerin altında da ne hazineler var bilsen! Bir maden açalım ki cevherlerimiz eksik olmasın.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Madencilik dördüncü ham madde hattımız olacak. İlk madeni kurup yer altı üretimini de bağlayalım.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Madenimiz hazır! Şimdi ilk vagonun yükünü sağ salim çıkarıp depoya boşaltmasını bekleyelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Maden kuruldu, kazı başlayabilir. İlk maden ürünü depoya ulaştığında bu görevi tamamlamış oluruz.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir maden daha açalım bence, hem daha çok cevher çıkar hem çeşitlerimiz artar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir maden daha eklersek hem cevher miktarını hem çıkarabildiğimiz türleri rahatça genişletebiliriz.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Madeni yükselttikçe her partide daha bol cevher çıkar ya! Hadi önce beşinci seviyeye çıkaralım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Madenin seviyesi arttıkça parti başına çıkan cevher çoğalır. Önce beşinci seviyeye çıkarıp farkı görelim.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cevherleri de önce işlemehaneden geçirmek lazım ki sonraki mamullerde işe yarasın. Hadi bir tane yapalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cevherler sonraki üretimde kullanılmadan önce işlenmeli. İşlemehanede bir maden ara ürünü hazırlayalım.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Atölyede en az iki sektörün malzemesini kullanan karma bir mamul seçip depoya çıkaralım, hadi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atölyede karma bir mamul üretip depolayalım; yalnız tarifte en az iki farklı sektörden malzeme olmasına dikkat et.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bu turda yeterince üretim değeri birikince çiftliği devredip İleri Araştırma Puanı alırsın; yeni turda uçarsın valla!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Toplam üretim değeri hedefe ulaşınca çiftliği satabilirsin. Kazandığın İleri Araştırma Puanı kalıcı iyileştirmelerde kalır.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'İleri Araştırma Puanı’yla alınan kalıcı iyileştirmeler çiftliği satsan bile gitmez! Hadi birini seçip yükselt.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İleri Araştırma Puanı’yla yükseltilen kalıcı iyileştirmeler yeni turlara taşınır, erkenden almak çok rahatlatır. Birini deneyelim.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sen yokken de çiftlik tıkır tıkır döner ya; Vardiya Süresi’ni yükselt de çiftliğine daha uzun süre göz kulak olalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Çevrimdışıyken üretim Vardiya Süresi boyunca devam eder. Bunu yükseltirsen biz de çiftliğe daha uzun süre bakarız.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ay, ağıl almadan önce yetiştirecek bir hayvan türü lazım! Araştırma sayfasında birkaç kez dene, açılınca hemen başlarız.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hayvan türü araştırmayla açılmadan ağıl alınamıyor. Araştırma sayfasında birkaç kez araştır, açılma şansı var.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Balık havuzu almak için de önce bir balık türü açılmalı ya! Araştırma sayfasında birkaç kez dene, çıkınca hemen yetiştiririz.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce araştırmayla bir balık türü açmamız gerekiyor, yoksa havuz alınamıyor. Araştırma sayfasında birkaç kez dene bakalım.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Maden açmak için önce çıkarılacak bir cevher türü lazım canım! Araştırmada birkaç kez dene, açıldı mı hemen kazıya geçeriz.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cevher türü de araştırmayla açılıyor; açılmadan maden alamıyoruz. Araştırma sayfasında birkaç kez araştırıp şansını dene.',
    },
  },
};

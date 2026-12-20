// 新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Çiftliğe hoş geldin ya! Ben görev yöneticisi Lufi, burayı beraber şenlendireceğiz, şimdiden kolay gelsin!',
      'Buğday ekip un öğütelim, ekmek pişirelim. Satışla veya siparişle kazandığımız Altınla tarla alır, yükseltiriz!',
      'İşleri panoya astım. 「Görevler」 tabelasını gördün mü? Hadi gidip bakalım!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Çiftliğe hoş geldin. Ben görev yöneticisi Vino. Hangi işi önce yapacağımıza birlikte karar verelim.',
      'Buğdayı ekip işlemehanede öğütür, atölyede ekmek yaparız. Satış ve sipariş geliriyle çiftliği büyütüp yükseltebiliriz.',
      'İşleri sıraya koydum. Önce 「Görevler」 tabelalı panoya bakar mısın?',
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
      'Tarlaya gitmek için kartta 「Git · Tarla」 düğmesine dokun. Takıldığın yerde 「？」 ile bana sorabilirsin!',
      'Hadi bakalım, ilk görevden başlıyoruz!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Burası görev listesi. Başlangıç görevlerini sıraladım. Her birini tamamladığında ödül alırsın.',
      'Örneğin tarlaya geçmek için görev kartında 「Git · Tarla」 düğmesine dokun. Emin değilsen 「？」 ile bana sor.',
      'O hâlde önce ilk görevden başlayalım.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Kabul ettin mi? Kartta 「Sipariş Planı」 ile hatlara bakalım!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "「Sipariş Planı」 ile hatlara bakıp 「Planı Onayla」 de.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Her mamulün ilk 「Meydan Okuma」 ödülünde Zaman Kapsülü var!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Her mamulün ilk 「Meydan Okuma」 teslimi Zaman Kapsülü de verir.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Yolu seç, yükle, çık! Dönüşte 「Ödülleri al」 demeyi unutma!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Önce rota seçip yükle. Kervan dönünce 「Ödülleri al」 de.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Gezgin Tüccar ile alışveriş yapalım! Almak da satmak da olur.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Gezgin Tüccar ile tek işlem yeter. Alım da satış da sayılır.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Depo piyasası her gün değişir ya, fiyatı yükselenleri seçip satarsan ekstra kazanırsın!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Depoda 「Piyasa」yı aç, 「Yükselen」 içinden stokta olanı sat.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Birine hediye ver! Dileği olursa Yakınlık daha hızlı artar.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hediye Yakınlığı artırır. Seçmeden önce dileğe bak.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Karşılığını ertesi gün al! Aynı kişinin Yakınlığı hediye gününde 300 artarsa Zaman Kapsülü de verebilir!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Karşılığı ertesi gün al. Hediye günü aynı kişinin Yakınlığı 300 artarsa Zaman Kapsülü de gelebilir.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Zaman Kapsülü için 「Hızlandır」 de, aynı tür hatlar hızlansın!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Çalışan bir hat türü seçip 「Hızlandır」 ile Zaman Kapsülü kullan. O türün hatları birlikte ilerler.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Haritada arada balonlu sandıklar süzülür ya, görünce hemen dokun, içinden küçük hediyeler çıkar!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Haritada zaman zaman balonlu sandıklar geçer; denk gelince dokun, içinde ufak hediyeler oluyor.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hadi buğday ekelim! Olgunlaşınca kendiliğinden depoya girer, sonra da un yaparız.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce buğday ekelim. Olgunlaşıp depoya girince bu görev tamamlanır.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Buğdayı topladık! İşlemehanede un yapalım, ekmek pişireceğiz!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Şimdi işlemehanede Buğday Unu tarifini seçip buğdayı öğütelim.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Un hazır, bir tek tarif eksik! 「Araştırma」 sayfasında 「Bir Kez Araştır」 de, Paketli Köy Ekmeği yapmayı öğrenelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce tarifi öğrenelim. 100 Araştırma Puanı biriktirip 「Bir Kez Araştır」 dersen Paketli Köy Ekmeği açılır.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pişirme vakti! Atölyede Paketli Köy Ekmeği tarifini seç. Bu parti depoya girince sevk edebiliriz!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atölyede Paketli Köy Ekmeği seçelim. Pişip depoya girince siparişe verecek mamulümüz olur.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Adede ve ödemeye bakıp kabul et. Mal tamamsa 「Teslim Et」 de! Henüz kabul etmediysen doğrudan 「Hemen Teslim Et」 de!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Adedi ve ödemeyi kontrol et. Kabul ettiysen mal tamamlanınca 「Teslim Et」 de. Mal tamamsa kabul etmeden 「Hemen Teslim Et」 de.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Depoda biraz mal 「Sat」! Sipariş teslimi de sevkiyat sayılır. Kazandığımız Altınla tarla alıp yükseltebiliriz!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Depodan bir ürün satmak da bir sipariş teslim etmek de sevkiyat sayılır. Gelen Altınla çiftliği büyütebiliriz.',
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
      female: 'Şeker Kamışı ekmek ister misin? 「Araştırma」 sayfasında Paketli Köy Ekmeği açılınca sırada Şeker Kamışı var!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir ekin daha açalım. Paketli Köy Ekmeği tarifinden sonra 「Bir Kez Araştır」 ile Şeker Kamışı açılır.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bu kez buğday dışında bir şey ekelim! Boş tarlada 「Tohum Ek」, buğdayın yerine ekeceksen 「Ekin Değiştir」 de.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Buğdaydan başka bir ekin seç, mesela Şeker Kamışı. Boş tarlada 「Tohum Ek」, buğday ekiliyse 「Ekin Değiştir」 de.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Buğdayın hepsi un olmasın mı? Ayrıntıları aç, 「Saklanan Stok」 miktarını ayarla ve 「Kaydet」 de!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: '「Saklanan Stok」 ayarlarsan işlemehane ve atölye yalnızca fazlasını kullanır. Mesela buğdayın hepsi öğütülmez.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tek işleme tezgâhı aynı anda bir parti çevirir ya; bir tane daha ekle, iki iş birden aksın, oh ne rahat!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İşleme tezgâhı bir parti işler. İki tezgâh, yeterli malzemeyle aynı anda iki parti işler.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Atölyeye bir tezgâh daha ekleyelim! İki mamulü beklemeden birlikte yaparız.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir atölye tezgâhı daha ekleyelim. Malzeme yeterse iki parti mamulü aynı anda üretebiliriz.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir işleme ya da atölye tezgâhını 2. seviyeye çıkar. Sonraki parti daha büyük, fazla malzeme ayırmayı unutma!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir işleme veya atölye tezgâhını 2. seviyeye çıkaralım. Sonraki partiden itibaren üretim de malzeme kullanımı da artar.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Elinde birkaç tarif olunca hep aynı mamule takılıp kalmazsın ya. Fırsat buldukça araştırıp üç tarife ulaşalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bu kez üç mamul tarifi toplamalıyız. Birkaç kez araştıralım. Her yeni mamul bir tarif sayılır.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir tarlayı onuncu seviyeye çıkaralım! Bol hasatla işlemehaneye de atölyeye de daha çok malzeme kalır.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir tarlayı onuncu seviyeye çıkarmayı deneyelim. Parti verimi epey artınca tezgâhların malzeme yükü hafifler.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kataloğu dolduralım mı? 「Araştırma」 sayfasında açtığın her şey eklenir. Önce yirmi çeşide ulaşalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Katalogda açılmış ürünler yer alır. Yirmi çeşide ulaşmadıysak 「Araştırma」 sayfasında birkaç kez daha deneyelim.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sadece tarlayla kalmayalım, tatlı hayvanlar da yetiştirelim! Önce bir ağıl kurup hayvancılığa başlayalım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hayvancılık bize yeni bir ham madde kapısı açacak. Önce ilk ağılı kurup bu hattı devreye alalım.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ağılda 「Yetiştirmeye Başla」! İlk parti depoya girince tamam!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ağılda tür seç. İlk parti depoya girince görev tamamlanır.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir ağıl daha alalım, iki türü ayrı ayrı yetiştirelim!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir ağılda tek tür yetişir. İki ağılda iki tür yetişir.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ağıl da tarla gibi, seviyesi arttıkça her partide daha çok ürün verir. Önce beşinci seviyeye bir çıkaralım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ağıl da tarla gibi yükseldikçe parti verimi artar. Şimdilik küçük bir hedef koyup beşinci seviyeye çıkaralım.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'İşlemehanede yumurtadan Çırpılmış Yumurta yapalım mesela!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hayvansal işleme tarifi seç, örneğin Çırpılmış Yumurta.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sadece kara değil, suyun da bereketi var! Bir balık havuzu kuralım da balıkçılık tarafı şenlensin.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir havuz alalım. Tür seçince balık yetiştirebiliriz.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Havuzda 「Yetiştirmeye Başla」! Tür seç, büyüyen depoya girer.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Balık türünü seç. İlk parti depoya girince görev tamam.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir havuz daha alalım! İkisinde ayrı türler yetiştirebiliriz.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir havuz daha alırsak aynı anda iki tür yetiştirebiliriz.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Havuz da yükseldikçe her partide daha bol balık verir. Gel, önce beşinci seviyeye bir çıkaralım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Balık havuzunu yükseltmek de parti verimini artırır. Önce güzelce beşinci seviyeye çıkaralım.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'İşlemehanede balık işleyelim! Mesela Havuz Sazanı Ezmesi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Balık işleme tarifi seç, örneğin Havuz Sazanı Ezmesi.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hey, yerin altında da ne hazineler var bilsen! Bir maden açalım ki cevherlerimiz eksik olmasın.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce maden alalım. Cevheri seçince kazıya başlayabiliriz.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Madende 「Kazıya Başla」! Tür seç, ilk vagon depoya gitsin!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cevher seçip kazıya başla. İlk parti depoya girince tamam.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir maden daha alalım, iki parti birden çıkaralım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir maden daha alıp aynı anda iki cevher çıkarabiliriz.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Madeni yükselttikçe her partide daha bol cevher çıkar ya! Hadi önce beşinci seviyeye çıkaralım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Madenin seviyesi arttıkça parti başına çıkan cevher çoğalır. Önce beşinci seviyeye çıkarıp farkı görelim.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cevher depoda! İşlemehanede bir cevher tarifi deneyelim!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İşlemehanede cevher işleyelim. Bir parti ara ürün yeter.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Atölyede en az iki sektörün malzemesini kullanan karma bir mamul seçip depoya çıkaralım, hadi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atölyede karma bir mamul üretip depolayalım; yalnız tarifte en az iki farklı sektörden malzeme olmasına dikkat et.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kartta toplam üretim değerine bak. Ana giriş görevleri bitince 「Çiftliği Sat」 açılır. Önce neler kalacak, göz at!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Toplam üretim değeri ve satış sayısı önemli. Ana giriş görevleri 「Çiftliği Sat」 seçeneğini açar. Geliri ve sıfırlanacakları incele.',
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
      female: '「Araştırma」 sayfasında birkaç kez deneyelim. Hayvan türü açılınca ağıl alabiliriz!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ağıl almadan önce bir hayvan türü açman gerekir. 「Araştırma」 sayfasında birkaç deneme yapabilirsin.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Havuz almak için balık türü lazım! 「Araştırma」 sayfasında birkaç kez deneyelim, bakalım ne çıkacak?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce 「Araştırma」 sayfasında deneyelim. Bir balık türü açılınca havuz satın alabiliriz.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '「Araştırma」 sayfasında birkaç kez deneyelim! Cevher türü açılınca maden alabiliriz.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Maden almadan önce cevher türü açmalıyız. 「Araştırma」 sayfasında birkaç kez denersen açılabilir.',
    },
  },
};

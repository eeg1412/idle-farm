// 新手引导（src/view/onboarding-text.js）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.js）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      ' Hoş geldin! Ben görev yöneticisi Lufi. Birlikte güzel işler yapacağız.',
      ' Tarladan çıkan ürünü işle, mamule dönüştür. Satış ve siparişlerden altın kazanınca çiftliği büyütüp yükseltirsin. Buranın düzeni böyle.',
      ' Yapılacakları 「Görevler」 yazan panoya astım. Önce oraya uğra!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      ' Hoş geldin. Ben görev yöneticisi Vino. Buradaki işleri sıraya koyarım.',
      ' İş sırası şöyle ilerler. Ekin yetiştir, işle, mamule dönüştür. Satış ya da siparişle altın kazan, sonra genişletip yükselt.',
      ' Görevler 「Görevler」 yazılı panoda. Lütfen önce oraya bak.',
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
      ' İşte görev listesi! Başlangıç görevlerini sırayla yap. Her birinin ödülü var.',
      ' Karttaki 「Git · Tarla」 gibi düğmeler seni ilgili yere götürür. Yardım istersen 「？」 düğmesine dokun.',
      ' Hadi ilk görevden başlayalım!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      ' Bu panel görev listesidir. Başlangıç görevleri sırayla tamamlanır. Her görev sonunda ödül verilir.',
      ' Görev kartındaki 「Git · Tarla」 gibi düğmeler ilgili yere götürür. Yardım için 「？」 düğmesine dokun.',
      ' İlk görevden başla.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hatları siparişe ayırabilirsin. Siparişi kabul edip kartında 「Üretimi Planla」 düğmesine dokun.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hatlar sadece o siparişe çalışsın. Kabul et ve 「Üretimi Planla」 düğmesine bas.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Meydan Okuma daha önce yapmadığın bir ürünü ister. Ödülü büyük, ilk başarıda Zaman Kapsülü de var.",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Meydan Okuma yeni ürün ister, çok kazandırır. İlkinde Zaman Kapsülü de alırsın.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Seferler depodaki malları uzağa götürür, Altın ve Araştırma Puanı getirir.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Malları yükleyip uzağa satarsın. Dönüşte Altın ve Araştırma Puanı gelir.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Gezgin Tüccar nadir mallar satar, seninkileri de alır. Açılınca bir alışveriş yap.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Gezgin Tüccar hem alır hem satar. Şartları sağla ve alışveriş yap.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Depo fiyatları her gün değişir. Fiyatı artanları satmak daha kârlı.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Her gün bir şeyin fiyatı artar. En iyi kazanç onları satmakta.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hediye vermek yakınlığı artırır. Yakınlaştıkça daha çok yardım alırsın.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Hediyeyle yakınlık artar. Yakınlık arttıkça yardım da artar.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Hediyenin karşılığı ertesi gün gelir. Aynı gün 300 yakınlık kazanırsan Zaman Kapsülü de alırsın.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Bugün hediye ver, yarın karşılığını al. Bugün 300 yakınlık kazanırsan Zaman Kapsülü de var.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Zaman Kapsülleri aynı türdeki tüm tesisleri hızlandırır. Ürünler normal şekilde depoya girer.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Kapsüller bir tesis türünü topluca hızlandırır. Mallar yine depoya gider.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Haritada bazen balonlu sandıklar süzülür. İçlerinde küçük hediyeler var.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Haritada arada balonlu sandıklar geçer. İçinde ufak tefek şeyler olur.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Her şey tarlada başlar. Bir parti buğday biçersen işlenecek malzemen hazır olur.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' İlk görev bir parti buğday hasadı. Sonraki işlemler için ham madde sağlar.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Buğdayı öğütüp un yapınca değeri artar. İşlemehanedeki ilk iş bu.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Buğdayı una dönüştür. İşlemehanenin ilk aşamasında buğday değer kazanır.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Unu mamule dönüştürelim. Araştırma Puanı ile bir kez araştır, Paketli Köy Ekmeği tarifini öğren; sonra fırına geçeriz.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Unun ardından mamul gelir. Araştırma Puanı harcayıp bir kez araştır, Paketli Köy Ekmeği tarifini aç. Üretim sonraki adımda.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Atölyede buğday unundan köy ekmeği yapınca daha iyi fiyata satarsın. Bu hattı bir kere işletince gerisi kolay!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Atölyede undan Paketli Köy Ekmeği üret. Ham maddeden mamule kadar hattı bir kez tamamla.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Sipariş çıktığında adet ve ödeme belli olur. Uygun birini kabul et, istenen adedi teslim et.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Sipariş adedi ve ödeme oluştuğu anda sabitlenir. Kabul ettiğinde istenen adedi teslim et.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Ürün satınca altın kazanırsın. Genişletme ve geliştirme için bu gelir lazım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Satılan mallar altına dönüşür. Genişletme ve geliştirme bu gelirle finanse edilir.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Bir tarla daha, bir hasat daha demek. Sonra çok ham madde gerekecek. Şimdiden hazır ol!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Yeni tarla ham madde üretimini artırır. İlerledikçe malzeme gereksinimi artacak.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Tarlayı yükseltirsen her hasatta daha çok alırsın. Yeni tarla almak kadar işe yarar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Tarla seviyesi parti verimini artırır. Yeni tarla almanın yanında ikinci bir üretim artışı yoludur.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Sadece buğdayla az şey yapabiliyoruz. Bir kez daha araştırıp Şeker Kamışı açarsan yeni bir ham madden olur.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Şu anda tek ekin buğday. Bir kez daha araştırıp Şeker Kamışı açarsan ham madde çeşidi bir artar.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Şeker kamışı hazırsa bir tarlaya ek. Ham madde çeşitlendikçe daha çok mamul yaparız!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Şeker kamışı açıldı. Şimdi ekim yap. Yeni ham madde daha çok mamule olanak verir.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Saklamak istediğin ürün için saklanan stok ayarla. İşlemehane ve atölye otomatik çalışınca ona dokunmaz. Biraz buğday saklarsan hepsi un olmaz!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Saklanan stok, işlemehane ve atölyenin otomatik partilerinde kullanılmaz. Buğday saklarsan hepsi öğütülmez.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Bir işleme tezgâhı aynı anda bir parti yapar. Bir tezgâh daha ekle, iki iş birden yürüsün.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Her işleme tezgâhı aynı anda tek parti işler. İkinci tezgâh paralel işleme sağlar.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Atölye de öyle. İkinci tezgâhla birden fazla mamul hazırlayıp daha çok mal çıkarırsın.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Atölyede de her tezgâh bir parti işler. İkinci tezgâh iki farklı mamulü aynı anda üretebilir.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Tezgâh yükselince her partide hem giren hem çıkan artar. Etki sonraki partide başlar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Tezgâh seviyesi parti girdisini ve çıktısını birlikte artırır. Değişiklik sonraki partide başlar.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Daha çok tarifin olunca hep aynı mamulü yapmazsın. Birkaç kez araştır, üç tarife ulaşalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Araştırmayla çıkan mamul tarifleri üçe ulaşmalı. Daha fazla çeşit üretim planını esnek kılar.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Onuncu seviyede tarlanın hasadı epey artar. İşlemehane ve atölyeye daha çok malzeme kalır.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Bir tarlayı onuncu seviyeye yükselt. Yüksek parti verimi işlemehane ve atölyeye daha çok ham madde sağlar.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Katalog açtığın ürünleri gösterir. Yirmi çeşide çıkınca çiftliğin seçenekleri artar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Katalog açılan ürünleri sayar. Yirmi çeşit daha geniş bir üretim yelpazesi sağlar.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Tarımın yanında hayvan da yetiştirebiliriz. Bir ağıl kurup bu işe de girelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Hayvancılık yeni bir ham madde kaynağıdır. Önce ilk ağılı kur.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Ağıl hazır. İlk hayvansal ürün depoya girince görev tamam!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Ağılda üretim yap. İlk hayvansal ürün depoya girince görev tamamlanır.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Bir ağılda bir tür yetişir. Bir tane daha kurarsan başka bir ham madden olur.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Her ağılda tek tür yetişir. İkinci ağıl miktarı ve çeşitliliği artırır.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Ağıl da tarla gibi yükseldikçe daha çok ürün verir. Önce beşinci seviyeyi dene!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Ağıl seviyesi parti verimini artırır. Hedef beşinci seviye.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Hayvansal ürünü işleyince daha değerli olur. İşlemehanede bir tane hazırla!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' İşlemehanede bir hayvansal ara ürün üret. İşleme sonucu ürün değer kazanır.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Sudaki hasadı unutma! Bir balık havuzu kur, balıkçılık başlasın.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Balıkçılık başka bir ham madde kaynağıdır. İlk balık havuzunu kur.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Havuz hazır. İlk balık yetişip depoya girsin.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Havuzda üretim yap. İlk balık depoya girdiğinde görev tamamlanır.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Bir havuz daha ekleyince hem daha çok hem farklı balık yetişir.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' İkinci balık havuzu üretimi ve çeşitliliği artırır.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Havuz seviyesi yükseldikçe partide daha çok balık gelir. Beşinci seviyeye bir çıkalım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Havuz seviyesi parti verimini artırır. Hedef beşinci seviye.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' İşlemehanede balığın değeri artar. Bir tane işleyip deneyelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' İşlemehanede bir balık ara ürünü üret. İşleme sonucu ürün değer kazanır.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Yer altında da hazine var. Maden aç ki cevherimiz olsun!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Madencilik dördüncü ham madde kaynağıdır. İlk madeni kur.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Maden hazır. İlk vagonun yükünü çıkarıp depoya taşımasını bekle.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Madende üretim yap. İlk maden ürünü depoya girince görev tamamlanır.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Bir maden daha açarsan daha çok ve daha çeşitli cevher çıkarırsın.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' İkinci maden miktarı ve çeşitliliği artırır.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Maden yükselince her partide daha çok çıkarırsın. Hadi beşinci seviyeye!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Maden seviyesi parti verimini artırır. Hedef beşinci seviye.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Cevherin mamule girmeden önce işlemehaneye uğraması lazım. Bir tane hazırla.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Maden ürünü sonraki aşamaya girmeden işlenir. İşlemehanede bir maden ara ürünü üret.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Atölyede bir karma mamul üretip depola. Tarifinde en az iki sektörden malzeme var.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atölyede herhangi bir karma mamul üret ve depola. Tarifi en az iki sektörün malzemelerini içerir.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Yeterince üretim değeri biriktirince çiftliği devredip İleri Araştırma Puanı alabilirsin. Yeni çiftliğe daha hızlı başlarsın!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Toplam üretim değeri hedefe ulaşınca çiftliği satabilirsin. Kalıcı iyileştirmelerde kullanılan İleri Araştırma Puanı kazanırsın.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' İleri Araştırma Puanıyla kalıcı iyileştirmeler alırsın. Çiftliği satınca da kalırlar. Birini yükseltmeyi dene!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Kalıcı teknoloji yeni çiftliğe taşınır. İleri Araştırma Puanıyla bir seviye yükselt.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: ' Sen yokken de çiftlik işler. Vardiya Süresini yükseltirsen sen yokken çiftliğe daha uzun süre bakarlar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: ' Çevrimdışı üretim Vardiya Süresine göre hesaplanır. Yükseltme bu süreyi uzatır.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ağıl almak için yetiştirecek bir tür gerek. Araştırma sayfasında birkaç kez araştır; şansla hayvan türü açılabilir, açılınca hemen yetiştirirsin.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hayvan türleri araştırmayla açılır; açılmadan ağıl alınamaz. Araştırma sayfasında birkaç kez araştır, açılma şansı var.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Havuz almak için yetiştirecek bir balık türü gerek. Araştırma sayfasında birkaç kez araştır; şansla balık türü açılabilir, açılınca hemen yetiştirirsin.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Balık türleri araştırmayla açılır; açılmadan havuz alınamaz. Araştırma sayfasında birkaç kez araştır, açılma şansı var.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Maden almak için çıkarılacak bir cevher türü gerek. Araştırma sayfasında birkaç kez araştır; şansla cevher türü açılabilir, açılınca hemen kazarsın.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cevher türleri araştırmayla açılır; açılmadan maden alınamaz. Araştırma sayfasında birkaç kez araştır, açılma şansı var.',
    },
  },
};

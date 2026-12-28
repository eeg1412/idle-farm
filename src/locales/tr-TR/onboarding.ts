// 新手引导（src/view/onboarding-text.ts）的全部台词：新庄园开场白、代工机开场白、任务页介绍、
// 各任务「？」讲解。female／male 为任务管理员女声（露斐）／男声（维诺）；代工机讲解使用 male。
// 全部台词显示在管理员头顶气泡（src/view/onboarding-overlay.ts）：320 逻辑像素竖屏下气泡文字区 268px，15px 字，
// 每行全角 17／半角 32，最多 4 行；「」括起的词显示为红色强调。
export default {
  profileWelcome: {
    // 用途：首次打开庄园资料设定弹窗顶层叠放的欢迎语，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Konak Çiftliği’ne hoş geldin! Ben görev yöneticisi Lufi. Bundan böyle çiftliğe birlikte bakacağız.',
      'İşe koyulmadan önce, önündeki 「Konak Profili」 ekranında adları yazıp görünümünü seç bakalım.',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Konak Çiftliği’ne hoş geldin. Ben görev yöneticisi Vino. Hangi işi önce yapacağımıza birlikte karar verelim.',
      'Başlamadan önce, önündeki 「Konak Profili」 ekranından adları ve görünümü belirleyelim.',
    ],
  },
  // 新庄园开场的继承询问，只在支持云存档的版本出现，接在 profileWelcome 第一句（代工机为 robotProfileWelcome.greeting）之后。
  // robot 为夜班代工机播报。「同步码」与 cloudSave.code.title 用词一致。
  inherit: {
    // 用途：询问气泡台词下方左键，作为新玩家继续开场（两键并排，每键文字区约 122px，15px 字，单行，超宽等比缩小）｜上限：全角 8／半角 14
    newPlayer: 'Yeni Oyuncu',
    // 用途：询问气泡台词下方右键，打开同步码输入框（尺寸同左键）｜上限：全角 8／半角 14
    inherit: 'Kaydı Getir',
    ask: {
      // 用途：询问玩家是否已有庄园（女声，头顶气泡，下方有两个按钮，「」内与两个按钮逐字一致）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Buraya ilk gelişin mi? O zaman 「Yeni Oyuncu」 seç! Zaten bir çiftliğin varsa 「Kaydı Getir」 ile onu alalım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Buraya ilk gelişinse 「Yeni Oyuncu」 seç. Zaten bir çiftliğin varsa 「Kaydı Getir」 seçeneğine dokun.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Sorgu: Mevcut çiftliğiniz var mı? Varsa 「Kaydı Getir」, yoksa 「Yeni Oyuncu」 seçin.',
    },
    done: {
      // 用途：继承存档成功、新庄园显示后，确认已经继承（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tekrar hoş geldin! Çiftliğin sağ salim geldi, buluta son kaydettiğin her şey burada!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tekrar hoş geldin. Kaydın getirildi. Buluttaki son ilerlemeni kontrol ettim, hepsi yerinde.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Aktarım tamamlandı. Bulut kaydı yüklendi. Tekrar hoş geldiniz.',
    },
    failed: {
      notFound: {
        // 用途：同步码没有对应的云存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Eyvah, bu eşitleme koduyla bir çiftlik bulamadım. Bir daha bak bakalım, yanlış yazılmış olmasın.',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Bu eşitleme koduyla eşleşen bir çiftlik bulamadım. Tekrar kontrol eder misin? Bir karakter yanlış olabilir.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Çiftlik bulunamadı. Lütfen eşitleme kodunu kontrol edin.',
      },
      network: {
        // 用途：断网、超时或请求失败，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'İnternete bağlanamadım, çiftliğini henüz getiremiyorum. Bağlantına bir bak, sonra yine deneyelim!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Ağ bağlantısı kurulamadı, çiftliğine şu an ulaşamıyorum. Bağlantını kontrol et, sonra tekrar deneyelim.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Ağ bağlantısı başarısız. Lütfen ağı kontrol edip tekrar deneyin.',
      },
      outdated: {
        // 用途：本机游戏版本低于云端存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Çiftliğin daha yeni bir sürümde kaydedilmiş, burası hâlâ eski sürüm. Önce sayfayı yenile, sonra onu getirelim!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Çiftliğin oyunun daha yeni bir sürümünde kaydedilmiş, buradaki sürüm eski. Sayfayı yenileyip tekrar dener misin?',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Oyun sürümü eski. Lütfen sayfayı yenileyip tekrar deneyin.',
      },
      unavailable: {
        // 用途：云端停用、繁忙或存档无法读取，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Bulut şu an çiftliğini getiremiyor. Acele etme, birazdan yine deneriz!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Bulut şu an çiftliğine erişemiyor. Biraz sonra tekrar deneyelim.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Çiftlik buluttan geçici olarak okunamıyor. Lütfen daha sonra tekrar deneyin.',
      },
    },
  },
  robotProfileWelcome: {
    greeting: {
      // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Gece üretim robotu Ekin çevrimiçi. Konak Çiftliği’ne hoş geldiniz.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Gece üretim robotu Ölçer çevrimiçi. Konak Çiftliği’ne hoş geldiniz.',
    },
    // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第二句，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Başlatma öncesi 「Konak Profili」 kaydı gereklidir. Lütfen önce adları ve görünümü belirleyin.',
    ],
  },
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Harika, Konak Profili kaydoldu! Hadi şimdi işe koyulalım.',
      'Buğday ekelim, öğütüp un yapalım, ekmek pişirelim. Satış ve sipariş geliriyle tarla alıp yükseltiriz!',
      'İşleri panoya astım. 「Görevler」 tabelasını gördün mü? Hadi gidip bakalım!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Konak Profili kaydedildi. Artık konuya geçip çiftliği yönetmeye başlayalım.',
      'Buğdayı ekip işlemehanede öğütür, atölyede ekmek yaparız. Satış ve sipariş geliriyle çiftliği büyütüp yükseltebiliriz.',
      'İşleri sıraya koydum. Gel, 「Görevler」 panosuna birlikte bakalım.',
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
  // 用途：夜班代工机完成庄园资料录入后的承接开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
  robotPostProfile: [
    'Konak Profili kaydedildi. İş akışı yüklendi: ekin yetiştir, işle, mamul üret, satış veya sipariş geliriyle genişlet ve yükselt.',
    '「Görevler」 panosu bulundu. İlk görevi okumak için panoya git.',
  ],
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      'Bak, görev listemiz burada! Başlangıç görevlerini sırayla yap. Bitirdiğin her görev için ödül alırsın!',
      'Tarlaya gitmek için kartta 「Git · Tarla」 düğmesine dokun. Takıldığın yerde 「？」 ile bana sorabilirsin!',
      'Hadi bakalım, ilk görevden başlıyoruz!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Burası görev listesi. Başlangıç görevlerini sıraladım. Her birini tamamladığında ödül alırsın.',
      'İlk kartta 「Git · Tarla」 düğmesine dokununca tarlaya geçersin. Anlatamadığım bir yer varsa 「？」 ile sor.',
      'Öyleyse listeye uyup ilk görevle başlayalım.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Alınca 「Sipariş Planı」na bak, uygunsa 「Planı Onayla」 de!",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Kabul et, 「Sipariş Planı」na bakıp 「Planı Onayla」 de.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: '「Meydan Okuma」 teslim edersen hem Araştırma Puanı hem platin sikke alırsın, çok kârlı!',
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: '「Meydan Okuma」 teslim ettiğinde Altın yanında Araştırma Puanı ve platin sikke de kazanırsın.',
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Rota seç, yükle, yola çık! Dönünce 「Ödülleri al」 de!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Rotayı seçip yükle. Kervan dönünce 「Ödülleri al」 de.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Gezgin Tüccar ile alışveriş yapalım! Almak da satmak da olur.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Gezgin Tüccar ile tek işlem yeter. Alım da satış da sayılır.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Depoda fiyatlara bak. Yükseleni satarsan kârın artar!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Depoda 「Piyasa」yı aç, 「Yükselen」 içinden stokta olanı sat.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Kime hediye verelim? Dileğini seç, Yakınlık hızla artsın!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Dileğine göre hediye seçersen Yakınlık daha hızlı artar.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Ertesi gün karşılığa bak! Hediye günü o kişinin Yakınlığı en az 300 artarsa Zaman Kapsülü de gelebilir!",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Karşılığa ertesi gün bak. Hediye günü o kişinin Yakınlığı en az 300 artarsa Zaman Kapsülü de alabilirsin.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Zaman Kapsülüyle 「Hızlandır」 de, aynı tür hatlar ilerlesin!",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Türü seç. 「Hızlandır」 ile Zaman Kapsülü o türü ilerletir.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Haritada balonlu sandığı aç, içinde ufak bir hediye var!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Haritada süzülen balonlu sandığa dokunup hediyeni al.",
    },
    firstHouseBuild: {
      // 用途：支线任务 firstHouseBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "「İnşa et」 menüsünden 「Evler」 sekmesine geç, bir 「Stüdyo ev」 alıp haritaya koy!",
      // 用途：支线任务 firstHouseBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "「İnşa et」 altında 「Evler」 sekmesinden bir 「Stüdyo ev」 alıp haritaya yerleştir.",
    },
    firstHouseSurface: {
      // 用途：支线任务 firstHouseSurface「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Eve girip 「Dekore et」 aç, yeni 「Zemin」, 「Duvar」 ve 「Kapılar」 uygula!",
      // 用途：支线任务 firstHouseSurface「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Eve girip 「Dekore et」 üzerinden yeni 「Zemin」, 「Duvar」 ve 「Kapılar」 uygula.",
    },
    firstHouseFurnish: {
      // 用途：支线任务 firstHouseFurnish「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "「Dekore et」 ile evin içine 8 temel yaşam mobilyasını yerleştir, evin hemen canlanır!",
      // 用途：支线任务 firstHouseFurnish「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "「Dekore et」 açıp evin içine 8 temel yaşam mobilyasının tamamını yerleştir.",
    },
    firstHouseComplete: {
      // 用途：支线任务 firstHouseComplete「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "3 yerleşme görevini de tamamla, 1.000 platin sikke ödülü kap!",
      // 用途：支线任务 firstHouseComplete「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Tüm 3 yerleşme görevini tamamlayınca 1.000 platin sikke ödül kazanırsın.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Hadi buğday ekelim! Olgunlaşınca kendiliğinden depoya girer, sonra da un yaparız.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce buğday ekelim. Olgunlaşıp depoya girince bu görev tamamlanır.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ekmek için un lazım. Topladığımız buğdayı işlemehanede öğütelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İşlemehanede Buğday Unu tarifini seç. Buğday öğütülünce atölyede ekmek yapmak için unumuz olur.',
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
      female: 'Adede ve ödemeye bakıp kabul et. Mal hazırsa 「Teslim Et」 de! Daha kabul etmediysen doğrudan 「Hemen Teslim Et」 de!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Adedi ve ödemeyi incele. Mal hazırsa kabul ettiğin siparişte 「Teslim Et」, diğerinde 「Hemen Teslim Et」 de.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Depoda biraz mal 「Sat」! Sipariş teslimi de sevkiyat sayılır. Kazandığımız Altınla tarla alıp yükseltebiliriz!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Depodan bir ürün satmak da bir sipariş teslim etmek de sevkiyat sayılır. Gelen Altınla çiftliği büyütebiliriz.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'İşlemehaneye bol tahıl gerekecek. Bir tarla daha alalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir tarla daha alalım. Böylece daha çok ekin yetiştirip işlemehaneye malzeme ayırabiliriz.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Yükseltmek de hasadı artırır! Bir tarlayı 2. seviyeye çıkaralım, her seferinde daha çok ürün alalım.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir tarlayı 2. seviyeye çıkarman yeter. O tarladan her hasatta daha fazla ürün alırsın.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Şeker Kamışı ekmek ister misin? Paketli Köy Ekmeği açılınca 「Araştırma」 sayfasında bir kez daha dene, tohum açılır!',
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
      female: 'Biraz buğday kalsın mı? Buğdayın ayrıntılarını aç, 「Saklanan Stok」 miktarını ayarla ve 「Kaydet」 de!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: '「Saklanan Stok」 ayarlarsan işlemehane ve atölye yalnızca fazlasını kullanır. Mesela buğdayın hepsi öğütülmez.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir işleme tezgâhı tek parti işler. Bir tane daha ekleyelim, malzeme yetince iki iş birden yürüsün!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir işleme tezgâhı tek parti işler. Bir tane daha eklersek malzeme yettiğinde ikisi birlikte çalışır.',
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
      female: 'Hep aynı mamulü yapmayalım. Birkaç kez daha araştırıp üç mamul tarifini tamamlayalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bu kez üç mamul tarifi toplamalıyız. Birkaç kez araştıralım. Her yeni mamul bir tarif sayılır.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir tarlayı onuncu seviyeye çıkaralım! Bol hasatla işlemehaneye de atölyeye de daha çok malzeme kalır.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir tarlayı onuncu seviyeye çıkar. Her hasatta daha çok ürün toplar, işlemehaneye ve atölyeye daha çok malzeme ayırırız.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Kataloğu dolduralım mı? 「Araştırma」 sayfasında açtığın her şey eklenir. Önce yirmi çeşide ulaşalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Katalogda açılmış ürünler yer alır. Yirmi çeşide ulaşmadıysak 「Araştırma」 sayfasında birkaç kez daha deneyelim.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sen de hayvan yetiştirmek ister misin? Önce bir ağıl alalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hayvan yetiştirmek için önce bir ağıl alalım. Böylece işlemehaneye gereken yumurtayı da sağlayabiliriz.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ağılda 「Yetiştirmeye Başla」 deyip bir tür seç. İlk ürünler depoya girince görev tamam!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Ağılda bir tür seç. Görev, hayvanlardan aldığın ilk ürünler depoya girince tamamlanır.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir ağıl daha alalım, iki türü ayrı ayrı yetiştirelim!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir ağılda tek tür yetişir. İki türü birlikte yetiştirmek için bir ağıl daha alalım.',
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
      male: 'İşlemehanede bir hayvansal tarif seçip bir parti yap. Örneğin yumurtadan Çırpılmış Yumurta yapabiliriz.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Suda da bereket var! Bir balık havuzu alıp yetiştireceğimiz balığı seçelim.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir havuz alalım. Tür seçince balık yetiştirebiliriz.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Havuzda 「Yetiştirmeye Başla」 deyip bir tür seç. Balıklar büyüyünce kendiliğinden depoya gider!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Havuz için balık türünü seç. İlk parti balık yetişip depoya girince görev tamamlanır.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir havuz daha alalım! İkisinde ayrı türler yetiştirebiliriz.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir havuz daha alırsan iki partiyi birlikte yetiştirebilirsin. Her havuza ayrı bir tür seçebilirsin.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Havuz da yükseldikçe her partide daha bol balık verir. Gel, önce beşinci seviyeye bir çıkaralım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Balık havuzunu yükseltmek de parti verimini artırır. Önce güzelce beşinci seviyeye çıkaralım.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Balığı satabilir ya da işleyebilirsin. İşlemehanede bir parti Havuz Sazanı Ezmesi yapalım mı?',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İşlemehanede bir parti balık işleyelim. Örneğin Havuz Sazanı Ezmesi tarifini seçebilirsin.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir maden alalım! İşlemehaneye gereken cevheri kendimiz çıkarırız.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Önce maden alalım. Cevheri seçince kazıya başlayabiliriz.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Madende 「Kazıya Başla」 deyip cevheri seç. İlk vagondaki cevher depoya girsin, yeter!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Madende cevheri seçip kazıya başla. İlk parti cevher depoya girince görev tamamlanır.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir maden daha alalım, iki parti birden çıkaralım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Bir maden daha alalım. İkisi aynı anda çalışır, her birine ayrı cevher seçebilirsin.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Bir madeni beşinci seviyeye çıkaralım. Seviye arttıkça her seferinde daha çok cevher çıkar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Madenin seviyesi arttıkça parti başına çıkan cevher çoğalır. Önce beşinci seviyeye çıkarıp farkı görelim.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'İşlemehaneye cevher de gönderebiliriz. Bir cevher tarifi seçip bir parti deneyelim!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İşlemehanede cevher işleyelim. Bir parti ara ürün yeter.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Atölyede en az iki sektörün malzemesini kullanan karma bir mamul seçip depoya çıkaralım, hadi!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Atölyede en az iki sektörden malzeme içeren karma bir tarif seç. Bir mamul yapıp depoya girmesini bekleyelim.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'İlk ana görevler bitince 「Çiftliği Sat」 açılır. Bu görev için toplam üretim değeri de önemli. Satmadan ne kalacak, bak!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İlk ana görevler 「Çiftliği Sat」ı açar. Görev satış sayısı ve toplam üretim değerine bakar. Kazançla sıfırlananları incele.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'İleri Araştırma Puanı ile kalıcı bir iyileştirmeyi bir seviye yükseltelim. Çiftliği satsan da sende kalır!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'İleri Araştırma Puanı ile kalıcı bir iyileştirmeyi bir seviye yükselt. Sattıktan sonra yeni çiftliğinde de kullanırsın.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sen yokken çiftliğe biz bakarız. Vardiya Süresini bir seviye yükselt de biraz daha uzun kalalım!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Çevrimdışı üretim süreni Vardiya Süresi belirler. Bir seviye yükseltirsen çiftliğine daha uzun süre bakarız.',
    },
    firstShopBuild: {
      // 用途：商业支线任务 firstShopBuild「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: '「Ticaret」 sayfasından bir dükkan seç, 「İnşa Et」 deyip haritaya yerleştir!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: '「Ticaret」 sayfasında bir dükkan seç ve 「İnşa Et」 ile haritaya yerleştir.',
    },
    firstShopRestock: {
      // 用途：商业支线任务 firstShopRestock「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: '「Dükkanı Gör」 ile dükkanı aç, 「Hızlı İkmal」 deyip rafları doldur!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: '「Dükkanı Gör」 ile dükkanı açıp 「Hızlı İkmal」 düğmesiyle rafları doldur.',
    },
    firstShopSale: {
      // 用途：商业支线任务 firstShopSale「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Raflar dolunca dükkan kendiliğinden satar! 10 ürün satılana kadar ikmal yap.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Dükkan, raflardaki ürünleri piyasa üstüne otomatik satar. 10 ürün satılana kadar stok tut.',
    },
    firstShopUpgrade: {
      // 用途：商业支线任务 firstShopUpgrade「？」讲解（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: '「Dükkanı Gör」 de, platin sikkeyle 「Stok Yükselt」 veya 「Pazarlama」 yükselt!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: '「Dükkanı Gör」 ile dükkanı aç, platin sikkeyle 「Stok Yükselt」 ya da 「Pazarlama」 yükselt.',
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

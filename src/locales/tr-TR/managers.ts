// 管理员页与资料：各角色的称号、男女两套外观的名字与简介，管理员横幅按钮、管理员资料弹窗、送礼、全员送礼与回礼结果弹窗的界面文字。
// 对白台词见 dialogue.js；帮助与引导正文见 help.js。
// 上限按 320 逻辑像素竖屏计算：弹窗内容宽约 280px；资料卡头像占 34%，右侧文字区宽约 170px。
export default {
  roles: {
    robot: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gece Vardiyası Robotu',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Ekin',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Üretim robotu CS-01. Önlüğündeki tohum torbasıyla terazisini ayarlar, her akşam yöneticinin iş defterini devralır. Hediyelerini kişisel dosyasına kaydeder.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Ölçer',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Üretim robotu CS-02. Dişlilerin titreşimini tanı paneliyle dinler, vardiya devrinde her arızayı kaydeder. Bel çantasının içinde hediyelere ayırdığı bir gözü var.',
      },
    },
    tasks: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Görev Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Lufi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Çiftlikteki her görev onun elinden geçer. Masasındaki kâğıtlar sıralıdır. Sırayı bozanı bir bakışta fark eder.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Vino',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Defterini elinden düşürmez. Her görevin kime verildiğini ve saatini matbaa gibi düzgün yazısıyla kaydeder.',
      },
    },
    estate: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Çiftlik Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Sera',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Çiftliğin anahtarları ve planları onda. Kimin yorulduğunu, kimin gönlünün kırıldığını ilk o anlar.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Filo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Arazi planını yanından ayırmaz. Karşısına çıkana açıp anlatır. Fikrini sormasan da gelip söyler.',
      },
    },
    livestock: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Hayvancılık Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Miron',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Kucağından kuzu eksik olmaz. Konuşmaya başlayınca durmak bilmez. Bir yavru hapşırsa koşup bakar.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tapo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Elinde genellikle yumuşak bir dizgin çevirir, ağır ağır konuşur. Hayvanları iştahla yerse o da sevinir.',
      },
    },
    field: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Tarla Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Liv',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Saatlerce tarla kıyısına çömelip fideleri inceler. Bir yaprak kıvrılsa ilk o fark eder.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Riko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Tohum sepetini üç kez onardı, hâlâ kullanıyor. Yere tek tohum düşse eğilip alır.',
      },
    },
    mine: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Maden Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nor',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Maden lambasını elinden bırakmaz. Sesi tüneldeki yankı kadar seyrek duyulur. İşe başlamadan önce tüneli baştan sona gezer.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Semu',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Elinde fener, madene girmeden önce rayların her bölümünü yürüyerek denetler. Az konuşur, sözünü yarım bırakmaz.',
      },
    },
    fish: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Balıkçılık Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tilan',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'İskelenin en gür seslisi. Ağı herkesten hızlı toplar. Kazanınca güler, kaybedince rövanş ister.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Borne',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Omzunda küreği, dilinde hep yeni bir şakası vardır. Tekne arkadaşına sataşanın karşısına ilk o dikilir.',
      },
    },
    processing: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'İşlemehane Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rita',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Kızıl at kuyruğu sıkıca bağlıdır. Bir eli yumruk, öbüründe rulo planı. Eli de dili de çabuktur. İşe ölçüleri sorarak başlar.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kofi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Kısa bir tahta tokmak kullanır. Her vuruştan sonra durup bakar. Nasıl yaptığını sorarsan en baştan anlatır.',
      },
    },
    refining: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Atölye Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Sela',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Gözlüğünü alnına kaldırır, bezini elinden bırakmaz. Ocağı kendi yansımasını görene kadar silmeden yakmaz.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nodor',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Kalın eldivenleriyle süzgecin başında damlaları izler. Öğretmeyi sever, ama iyi izlemen gerekir.',
      },
    },
    warehouse: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Depo Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Viper',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Belindeki pirinç sayaç durmadan tıklar. Hesap karışırsa hatalı satırı bir bakışta bulur.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Mion',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Konuşmadan önce duraksar, sesi sandıkları uyandırmaktan çekinir gibi hafiftir. Her yığını gözleri kapalı bulur.',
      },
    },
    research: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Araştırma Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Futi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Defteri ağzına kadar dolu, reaktif şişeleri sıra sıra. Yeni bir şey görürse öğleden sonra boyunca soru sorar.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'İlo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Bir elinde büyüteç, ötekinde not defteri. Düşünürken cevap vermeyi unutur. Biri “herhâlde” dese bir kez daha dener.',
      },
    },
    orders: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Sipariş Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Sili',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Tezgâhın arkasından müdavimleri adımlarından tanır. Düğümünü beğenmez. Paket eline geçtiğinde ipi çoktan gizlice sıkmıştır.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Orin',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Müşteri sözünü bitirmeden sipariş dosyasını kapatmaz. Araba yola çıkmadan yağmurluğun bağlarını kendi eliyle çeker.',
      },
    },
    construction: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'İnşaat Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nia',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Yıldızlı tokmağı asasıdır. Bu dâhi mimar eğri kirişi hemen görür, övülünce planın ardına saklanır.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Hermann',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Tek omuzda kiriş taşır. Tavşanının fiyongunu kendi diken bu marangoz pembe çiçekli bir bahçe düşler.',
      },
    },
    merchant: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gezgin Tüccar',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Selin',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Küçük tezgâhı sırtında diyar diyar gezer. Fiyatı bir kerede söyler. Oyun çevirmeye kalkışanın lafını bitirmesini beklemez.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Loti',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Belinde pirinç bir terazi taşır, boş kalınca çıkarıp parlatır. Ağır ağır konuşur. Şakasının ortasında asıl meseleye gelir.',
      },
    },
    commerce: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Ticaret Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Miko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Ufak tefek ama enerji dolu ticaret müdürü. Pirinç çıngırağını sallayıp müşteri çeker. Çocuk sanılınca parmak ucunda yükselip itiraz eder.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kelo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Altın çerçeveli gözlüğü ve cep saatiyle hesap tutan yönetici. Mesafeli görünür ama pahalı ürünler kapışılınca gözlüğünü gururla düzeltir.',
      },
    },
    entertainment: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Eğlence Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rosa',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Yıldızlı defterinde her sayfa senin adınla dolu. Konuklar gitmek istemeyince gülümser, seni de yanında tutmak ister.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Lusi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Beyaz eldivenli, fraklı eğlence şefi. Çayda ve yer göstermede kusursuzdur; konuk daha oturmadan elini gülerek çözer.',
      },
    },
    house: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Ev Yöneticisi',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kiko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Anahtarıyla takılan, sivri dişli küçük şeytan. Kapı arkasından korkutur ama seçtiği evler hep aydınlık ve ferahtır.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Noen',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Kravatı hep düzgün, bir eli cebindedir. Tuhaf dekorları görünce lafını esirgemez ama emanet edilen işi kusursuz yapar.',
      },
    },
  },
  units: {
    // 用途：金额显示，{value} 为已缩写的数字，如「1.2K 金币」｜上限：半角 6 加数字
    coins: '{value} altın',
    // 用途：件数显示，{value} 为已缩写的数字，如「12 件」｜上限：半角 4 加数字
    pieces: '{value} adet',
    // 用途：好感点数显示，{value} 为数字或「当前 / 上限」｜上限：半角 4 加数字
    points: '{value} puan',
    // 用途：好感等级显示，{level} 为等级数字｜上限：半角 4 加数字
    level: 'Sv. {level}',
    // 用途：好感变化，{before}、{after}、{cap} 为点数｜上限：半角 10 加数字
    affinityChange: '{before} → {after} / {cap} puan',
  },
  banner: {
    // 用途：管理员横幅右侧图标按钮的名称（图标按钮 48px，名称用于朗读与提示）｜上限：全角 5／半角 10
    info: 'Yönetici Bilgisi',
    // 用途：管理员横幅与角色管理卡的送礼图标按钮名称｜上限：全角 5／半角 10
    gift: 'Hediye Ver',
    // 用途：管理员横幅、资料弹窗与角色管理卡的切换外观按钮名称｜上限：全角 5／半角 10
    switch: 'Karakter Değiştir',
  },
  info: {
    // 用途：管理员资料弹窗标题｜上限：全角 12／半角 22
    title: 'Yönetici Bilgisi',
    // 用途：资料弹窗与送礼弹窗中的好感等级行标签（行标签约 120px，15px 字）｜上限：全角 8／半角 14
    level: 'Yakınlık Seviyesi',
    // 用途：资料弹窗进度条下方的距下一级点数，{value} 为点数｜上限：全角 18／半角 33
    nextLevel: 'Sonraki seviyeye {value} puan',
    // 用途：资料弹窗、送礼弹窗、角色管理卡与全员送礼的今日好感行标签｜上限：全角 6／半角 11
    dailyAffinity: 'Bugünkü Yakınlık',
    // 用途：资料弹窗中距今日好感上限所需礼物价值的行标签｜上限：全角 8／半角 14
    toDailyCap: 'Sınıra Kalan',
    // 用途：资料弹窗「今天涨满还需」的值，{amount} 为金额｜上限：全角 10／半角 18
    toDailyCapValue: 'Normal hediye {amount}',
    // 用途：资料弹窗回礼比例行标签｜上限：全角 8／半角 14
    returnRate: 'Karşılık Oranı',
    // 用途：资料弹窗中今日好感已满的说明（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    dailyFull: 'Bugünkü yakınlık doldu. Hediye verebilirsin.',
    // 用途：资料弹窗与送礼弹窗中提示需先生产才能继续提高好感（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    produceForAffinity: 'Yakınlığı artırmak için üretim yap.',
    // 用途：资料弹窗今日心愿小标题（17px 字）｜上限：全角 12／半角 22
    wants: 'Bugünkü Dilek',
    // 用途：今日心愿物品行右侧的好感倍率｜上限：全角 5／半角 9
    wantBonus: 'Yakınlık ×2',
    // 用途：资料弹窗中回礼待领取但无合适物品的说明（14px 字）｜上限：全角 20／半角 36
    returnWaiting: 'Uygun ürün olunca karşılığı alabilirsin.',
    // 用途：资料弹窗收回礼按钮｜上限：全角 5／半角 10
    receive: 'Karşılığı Al',
  },
  passive: {
    // 用途：管理员资料「岗位专长」明细首行左列标签（detailRows 单行，卡内宽约 266px，16px 字，与专长名同行）｜上限：全角 4／半角 8
    label: 'Uzmanlık',
    // 用途：管理员资料「岗位专长」首行右列，好感满级时的专长名，{name} 为专长名（与标签同行，约 196px，16px 字）｜上限：全角 12／半角 22（含专长名）
    maxed: '{name} (maks.)',
    // 用途：管理员资料专长效果行右列，当前值到下一级值，{current}、{next} 为已格式化的效果值（16px 字）｜上限：两侧各半角 6，合计半角 15
    change: '{current} → {next}',
    roles: {
      field: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Bereketli Bakım',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: '%50 fazla hasat',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '%{value}',
        },
      },
      livestock: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Özenli Bakım',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Hayvancılık hızı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
      },
      fish: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Bereketli Av',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'İki kat balık',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '%{value}',
        },
      },
      mine: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Usta Maden Arama',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Madencilik hızı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
      },
      processing: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Malzeme Tasarrufu',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Yarı girdi iadesi',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '%{value}',
        },
      },
      refining: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Usta İşi',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: '%50 fazla ürün',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '%{value}',
        },
      },
      warehouse: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Pazar Bağlantıları',
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Fiyat kotası',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
      },
      merchant: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Müdavim Ayrıcalığı',
        budget: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Stok bütçesi',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Raf',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        wanted: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Çift fiyat talebi',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}/30',
        },
        expedition: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Sefer ganimeti',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
      },
      orders: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Güvenilir Tedarik',
        research: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Sipariş araştırma',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
        decayFloor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Yüksek bedel alt sınırı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '%{value}',
        },
      },
      research: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'İlham Defteri',
        unlock: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Açılma olasılığı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
        double: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Çift kalite artışı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '%{value}',
        },
      },
      estate: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Çiftlik İtibarı',
        dailyCap: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Günlük yakınlık sınırı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        startingCoins: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Başlangıç altını',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
      },
      tasks: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Verimli Planlama',
        step: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: '100 kapsül başına',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} sn',
        },
      },
      construction: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'İnşa Tasarrufu',
        line: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Hat alım bedeli',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-%{value}',
        },
        decor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Süs alım bedeli',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-%{value}',
        },
      },
      commerce: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Fiyat Sezgisi',
        markup: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Dükkan fiyatı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的两位小数｜上限：半角 8（含数字）
          value: '+{value} kat',
        },
      },
      entertainment: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Tıklım Tıklım',
        income: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Eğlence geliri',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
      },
      house: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Yuva Sıcaklığı',
        capsules: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Kapsül sınırı',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
      },
      robot: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Hassas Gece Vardiyası',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Gece hızı (22–06)',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+%{value}',
        },
      },
    },
  },
  returns: {
    // 用途：领取回礼后的结果弹窗标题｜上限：全角 12／半角 22
    title: 'Hediye Karşılığı',
    // 用途：回礼结果列表中时空胶囊行的名称｜上限：全角 10／半角 18
    capsule: 'Zaman Kapsülü',
  },
  gift: {
    // 用途：送礼弹窗标题｜上限：全角 12／半角 22
    title: 'Hediye Ver',
    // 用途：送礼数量弹窗标题，{item} 为物品名｜上限：全角 12／半角 22（含物品名）
    quantityTitle: 'Hediye Ver · {item}',
    // 用途：送礼弹窗顶部共享礼物额度行标签｜上限：全角 10／半角 18
    remaining: 'Kalan Hediye Hakkı',
    // 用途：送礼与数量弹窗中好感进度说明，{progress}、{target} 为点数｜上限：全角 18／半角 33
    levelProgress: 'Sonraki seviye {progress} / {target} puan',
    // 用途：送礼额度用完时的说明（14px 字）｜上限：全角 20／半角 36
    noAllowance: 'Hediye vermek için depodan satış yap.',
    // 用途：额度用完时从仓库管理员打开的按钮｜上限：全角 6／半角 12
    backToWarehouse: 'Depoya Dön',
    // 用途：额度用完时从其他管理员打开的按钮｜上限：全角 6／半角 12
    goWarehouse: 'Depoya Git',
    // 用途：送礼弹窗中没有库存时的空状态｜上限：全角 18／半角 33
    noStock: 'Hediyelik stok yok.',
    // 用途：送礼弹窗筛选后无物品时的空状态｜上限：全角 18／半角 33
    noMatch: 'Filtreye uyan ürün yok.',
    // 用途：送礼弹窗分类筛选按钮（四个并排，每格约 66px，14px 字）｜上限：全角 4／半角 8
    types: { all: 'Tümü', raw: 'Ham Madde', processed: 'İşlenmiş', product: 'Mamul' },
    // 用途：礼物列表行状态，{pieces} 为件数｜上限：全角 10／半角 18
    available: 'Eldeki {pieces}',
    // 用途：礼物列表行状态后缀，物品为今日心愿时追加｜上限：全角 5／半角 9
    wishSuffix: ' · Dilek',
    // 用途：心愿标记文字（红色强调）；须与 wishSuffix 中的心愿字样一致｜上限：全角 4／半角 8
    wish: 'Dilek',
    // 用途：送礼弹窗中部分物品超出额度的说明｜上限：全角 20／半角 36
    overLimitSome: 'Diğerleri hediye hakkını aşıyor.',
    // 用途：送礼弹窗中全部物品超出额度的说明｜上限：全角 20／半角 36
    overLimitAll: 'Hediye hakkı yetersiz.',
    // 用途：数量按钮不可用原因：今日额度已用完｜上限：全角 18／半角 33
    reasonDone: 'Bugünkü hediye hakkı doldu',
    // 用途：数量按钮不可用原因：物品没有存货｜上限：全角 18／半角 33
    reasonNoStock: 'Bu hediye stokta kalmadı',
    // 用途：数量按钮不可用原因：剩余额度不足一件｜上限：全角 18／半角 33
    reasonNoBudget: 'Kalan hak bu hediyeye yetmiyor',
    // 用途：确认送礼不可用原因：超出可送数量｜上限：全角 18／半角 33
    reasonTooMany: 'Bugünkü miktarı aştın',
    // 用途：数量弹窗中今日心愿提示（14px 字）｜上限：全角 16／半角 30
    wantLine: 'Bugünkü Dilek · Yakınlık ×2',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset25: '%25',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset50: '%50',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：全角 4／半角 5
    preset100: '%100',
    // 用途：数量弹窗明细行：礼物价值｜上限：全角 6／半角 11
    value: 'Hediye Değeri',
    // 用途：数量弹窗明细行：增加好感｜上限：全角 6／半角 11
    gain: 'Yakınlık',
    // 用途：增加好感的值，{value} 为点数｜上限：半角 10
    gainValue: '+{value} puan',
    // 用途：增加好感值后缀，达到今日上限时追加（红色）｜上限：全角 8／半角 14
    atDailyCap: '(günlük sınır)',
    // 用途：数量弹窗明细行：明日回礼｜上限：全角 6／半角 11
    tomorrowReturn: 'Yarın Karşılık',
    // 用途：报价无效时的最多可送件数说明，{pieces} 为件数｜上限：全角 20／半角 36
    maximum: 'En çok {pieces} verebilirsin.',
    // 用途：报价变化后的提示｜上限：全角 20／半角 36
    revised: 'Fiyat güncellendi. Göndermeden bak.',
    // 用途：数量弹窗按钮：返回物品列表｜上限：全角 6／半角 12
    reselect: 'Ürün Seç',
    // 用途：数量弹窗按钮：报价变化时先核对｜上限：全角 6／半角 12
    check: 'Fiyatı Gör',
    // 用途：数量弹窗与全员送礼的确认按钮｜上限：全角 6／半角 12
    confirm: 'Hediye Ver',
  },
  directory: {
    // 用途：角色管理卡中好感等级，{level} 为等级数字（15px 字，文字区约 160px）｜上限：全角 10／半角 18
    level: 'Yakınlık Sv. {level}',
    // 用途：角色管理卡资料按钮｜上限：全角 3／半角 6
    info: 'Bilgi',
    // 用途：角色管理页底部全员收礼按钮（两个并排，每个约 140px）｜上限：全角 6／半角 12
    receiveAll: 'Tümünü Al',
    // 用途：全员收礼不可用原因｜上限：全角 18／半角 33
    noReturns: 'Henüz karşılık yok',
    // 用途：角色管理页底部全员送礼按钮与全员送礼弹窗标题｜上限：全角 6／半角 12
    giftAll: 'Herkese Ver',
    // 用途：全员送礼不可用原因：仓库没有可送物品｜上限：全角 18／半角 33
    nothingToGive: 'Depoda hediye yok',
  },
  giftAll: {
    // 用途：全员送礼弹窗顶部礼物总值行标签｜上限：全角 14／半角 26
    total: 'Hediye Değeri / Kalan Hak',
    // 用途：全员送礼平均分配开关｜上限：全角 8／半角 14
    even: 'Eşit Paylaştır',
    // 用途：全员送礼模式筛选按钮（两个并排，每个约 135px）｜上限：全角 8／半角 15
    modes: { cap: 'Yakınlığı Doldur', all: 'Tüm Hakkı Kullan' },
    // 用途：全员送礼计划因条件变化重算后的提示｜上限：全角 20／半角 36
    changed: 'Koşullar değişti. Yeniden onayla',
    // 用途：全员送礼卡片副标题，{change} 为好感变化｜上限：全角 18／半角 33（含数字）
    dailyAffinity: 'Bugünkü Yakınlık {change}',
    // 用途：全员送礼卡片与单人弹窗中未安排礼物的说明，以及单人弹窗清空按钮｜上限：全角 6／半角 12
    skip: 'Hediye Yok',
    // 用途：全员送礼确认不可用原因｜上限：全角 18／半角 33
    pickFirst: 'Önce bir hediye seç',
    // 用途：单人礼物弹窗中添加礼物小标题（17px 字）｜上限：全角 12／半角 22
    add: 'Hediye Ekle',
    // 用途：单人礼物弹窗完成按钮｜上限：全角 6／半角 12
    done: 'Tamam',
  },
};

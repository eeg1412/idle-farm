// Türkçe yönetici yardımı (tr-TR, tr).
// 「」内为按钮或页面名称，界面按「」自动标红；译文中按钮名称须与对应按钮文字一致，并保留可识别的引号。
// 「管理员气泡」：320 逻辑像素竖屏下管理员横幅气泡，文字宽约 165px，基准 14px 字，3 行内放下，超出整体缩小字号；
// 单行约全角 11／半角 21，故正文上限写作「多行，单段建议全角 33 以内（管理员气泡）」。
// 参数：{slot} 为「第 N 个 设施」短语（见 format.slot）；{name}、{item} 为物品名；{purchase}、{button} 为按钮名；
// {place} 为设施名或页面名；{target} 为目标等级；{what} 为扩建对象（addMore）或研究可解锁的对象类别（见 research.targets）；{minutes}、{left} 为已格式化数字；{branch} 为来源分类名；
// {next} 为下一项任务的完整引导句；{text} 为引导正文。
export default {
  format: {
    // 用途：引导句中的工位序号短语，{index} 为序号，{place} 为设施名，如「第2个料坊位」｜上限：全角 8／半角 14
    slot: '{index}. {place}',
  },
  // 用途：引导句中的设施名称，按设施种类 C 田地／L 畜牧／F 鱼塘／M 矿洞／I 料坊／P 工房｜上限：全角 4／半角 8
  places: { C: 'Tarla', L: 'Ağıl', F: 'Balık Havuzu', M: 'Maden', I: 'İşleme Tezgâhı', P: 'Atölye Tezgâhı' },
  // 用途：引导句中引用的购置按钮名称，须与各生产页购置按钮文字一致｜上限：全角 6／半角 12
  purchases: { C: 'Tarla Al', L: 'Ağıl Al', F: 'Balık Havuzu Al', M: 'Maden Al', I: 'Ekle · İşleme Tezgâhı', P: 'Ekle · Atölye Tezgâhı' },
  // 用途：扩建引导中的扩建对象（田地、料坊、工房）｜上限：全角 6／半角 12
  additions: { C: 'bir tarla', I: 'bir işleme tezgâhı', P: 'bir atölye tezgâhı' },
  // 用途：引导句中引用的空位排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  assignments: { C: 'Tohum Ek', L: 'Yetiştirmeye Başla', F: 'Yetiştirmeye Başla', M: 'Kazıya Başla', I: 'Tarif Seç', P: 'Tarif Seç' },
  // 用途：引导句中引用的更换排产按钮名称，须与各生产页按钮文字一致｜上限：全角 5／半角 10
  replacements: { C: 'Ekin Değiştir', L: 'Tür Değiştir', F: 'Tür Değiştir', M: 'Cevher Değiştir', I: 'Tarif Değiştir', P: 'Tarif Değiştir' },
  buttons: {
    // 用途：引导句中引用的「批量管理」按钮名称，须与生产页按钮文字一致｜上限：全角 5／半角 10
    batchManage: 'Toplu Yönetim',
    // 用途：工位缺料提示中引用的「查看来源」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    viewSource: 'Kaynakları Gör',
    // 用途：工位闲置提示中引用的「选择配方」按钮名称，须与工位按钮文字一致｜上限：全角 5／半角 10
    chooseRecipe: 'Tarif Seç',
  },
  emphasis: {
    // 用途：买卖未开放提示中额外标红的词，须与行脚商页买入／卖出条件卡标题（merchant.gate.title）一致｜上限：全角 6／半角 12
    merchantConditions: "Ticaret Koşulları",
  },
  // 用途：田地／畜牧／鱼塘／矿洞页尚无设施时提示中额外标红的词（未出现在正文中的词不显示）｜上限：每项全角 6／半角 12
  facilityEmphasis: {
    field: ['Tarla Al', 'büyümesini izle', 'Tohum toprağa', 'bir tarla'],
    livestock: ['Ağıl Al', 'bir minik seç', 'uygun bir hayvan', 'bir ağıl ekle', 'Hayvanlara yer lazım'],
    fish: ['Balık Havuzu Al', 'balık seç', 'bir tür seç', 'havuz lazım', 'Havuz hazır'],
    mine: ['Maden Al', 'cevher seç', 'cevher seçilmedi', 'Önce maden al', 'maden al'],
  },
  // 排产、购置、升级引导。robot 为夜班代工机器人（男女共用）；其余按角色与性别。
  // 缺少的条目由代码按固定规则回退（addMore 用本角色 buy，其他用 tasks 同性别），各语言保持与简体中文相同的键集合。
  production: {
    robot: {
      // 用途：机器人·尚无生产位置时的购置引导（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buy: 'Üretim yeri yok. 「{purchase}」 ve fiyatı kontrol edip 「Satın Al」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Hedef için yeni yer gerek. 「{purchase}」, fiyatı kontrol et ve 「Satın Al」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Eklenecek yer {what}. 「{purchase}」, fiyatı kontrol et ve 「Satın Al」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Altın yetersiz. Depoda 「Sat」. Altın yetince dönüp 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Yükseltme için Altın yetersiz. Depoda 「Sat」, Altın yetince 「Toplu Yönetim」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: '{slot} boş. 「{button}」 ile 「{name}」 seç.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} boş. 「{button}」 ile bir tür seç.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 kilitli. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca üretime dön.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: '「{name}」 üretiliyor. Süre dolunca depoya girer ve göreve sayılır.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: '「{name}」 sırada. Girdiler tamamlanınca başlar, bitince depoya girer.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamla, 「{name}」 üretimi başlar.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamla, üretim başlar.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} beklemede. 「Tarif Seç」 ile üretimi başlat.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Hedef {target}. seviye {place}. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: '{place} yükseltilebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Önce bir üretim yeri açalım ya! 「{purchase}」 de, fiyat uygunsa 「Satın Al」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Hadi bir tane daha kuralım! 「{purchase}」 de, fiyat uygunsa 「Satın Al」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Bir tane daha ekleyelim: {what}! 「{purchase}」 de, uygunsa 「Satın Al」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın biraz eksik kalmış, merak etme! Depodan biraz ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye biraz daha Altın lazım, dert etme! Depoda birkaç ürün 「Sat」, sonra 「Toplu Yönetim」den yükselt.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} buraya tam uyar! 「{button}」 de, 「{name}」 seç yeter.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 henüz açılmamış ya. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca gelip başlatalım.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 çoktan hazırlanıyor! Süre dolup depoya girince göreve sayılır.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sıraya alındı bile; malzeme tamam olunca kendi başlar, depoya girer.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik kalmış. 「Kaynakları Gör」 de bakalım, tamamlanınca 「{name}」 hemen başlar.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik kalmış. 「Kaynakları Gör」 ile tamamlayınca bu parti hemen başlar.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bir {place} {target}. seviyeye çıkmalı canım. 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Yükseltilecek {place} var! 「Toplu Yönetim」den 「Tümünü Seç」, sonra 「Yükselt」 ve tekrar 「Yükselt」 de.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Önce bir üretim yeri edinmemiz gerekiyor. 「{purchase}」 de, tutarı kontrol edip 「Satın Al」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir tane daha ekleyelim. 「{purchase}」 de, fiyat uygunsa 「Satın Al」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: 'Bir ekleme yapalım: {what}. 「{purchase}」 de, fiyat uygunsa 「Satın Al」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Alış için Altın biraz eksik kalıyor. Rica etsem depodan biraz ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye biraz daha Altın gerek. Önce depodan ürün 「Sat」, yetince 「Toplu Yönetim」den yükseltelim.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 için {slot} gayet düzenli olur. 「{button}」 ile seçebilirsin.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Aslında 「{name}」 henüz açılmadı. Araştırma sayfasında 「Bir Kez Araştır」, açılınca gelip ayarlayalım.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 şu an üretiliyor. Görev depoya girişte sayılır, sürenin dolmasını bekleyelim.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sıraya alındı. Malzeme tamamlanınca kendiliğinden başlayıp depoya girer, için rahat olsun.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik görünüyor. 「Kaynakları Gör」 ile tamamlayınca 「{name}」 hemen başlar.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik görünüyor. 「Kaynakları Gör」 ile tamamlayınca bu parti başlar.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bir {place} {target}. seviyeye çıkmalı. 「Toplu Yönetim」den seçip 「Yükselt」, sonra tekrar 「Yükselt」 de.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} yükseltmeye hazır. 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve tekrar 「Yükselt」 ile tek seferde halledelim.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir tarla daha açalım da daha çok güzel filiz yetiştirelim. 「{purchase}」 de, fiyata bakıp 「Satın Al」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Yeni tarlaya Altın biraz eksik kalmış. Depodan birkaç ürün 「Sat」, birikince 「{purchase}」 de.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye biraz Altın gerek. Önce depodan birkaç ürün 「Sat」, sonra 「Toplu Yönetim」e gelelim.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bak, {slot} toprağı boş kalmış. 「{button}」 de, 「{name}」 ekelim.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Elimizde henüz 「{name}」 tohumu yok. Araştırma sayfasında 「Bir Kez Araştır」, belki çıkar.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 usulca büyüyor. Süre dolunca hasat kendiliğinden depoya girer, merak etme.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 güzelce seçildi. Gerekli olan gelince kendi başlar, olgunlaşınca depoya girer.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye bir tarlamız olsun. 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Yükseltebileceğimiz tarlalar var, hasat epey güzelleşir. 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Hadi bir tarla daha açalım. 「{purchase}」 de, fiyata iyi bakıp 「Satın Al」; para boşa gitmesin ha.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para yetmiyorsa zorlamayalım ya. Depodan biraz ürün 「Sat」, tamam olunca 「{purchase}」 de.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para yetmiyor ya. Önce depodan biraz 「Sat」, yetince 「Toplu Yönetim」e gel.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} boş duruyor, yazık valla! 「{button}」 de, hemen 「{name}」 ekelim.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Henüz 「{name}」 tohumumuz yok ki. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca ekeriz.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 güzelce büyüyor, sakın dokunma. Vakti gelince kendi depoya gider.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sıraya girdi bile; malzemesi tamamsa kendi başlar, hasat da depoya gider, ne rahat!',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye tarla lazım bize. 「Toplu Yönetim」den birini seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Tarlalar yükselmeye hazır, çok daha bol hasat gelir! 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Hadi bir ağıl ekleyelim! 「{purchase}」 ve 「Satın Al」 de, hemen minikler seçelim!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir ağıl daha kuralım, daha çok tatlı minik gelsin! 「{purchase}」 ve 「Satın Al」 de!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Ay, biraz Altın eksik kalmış! Koş depoda birkaç ürün 「Sat」, yetince 「{purchase}」 de!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Ay, yükseltmeye azıcık daha Altın lazım! Depoda biraz 「Sat」, sonra hemen 「Toplu Yönetim」e gel!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Baksana, {slot} bomboş duruyor! 「{button}」 de, 「{name}」 getirelim!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 mı yetiştirelim? Önce Araştırma sayfasında 「Bir Kez Araştır」, bakalım çıkacak mı!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Hihi, 「{name}」 afiyetle yiyor! Süre bitince ürünleri kendiliğinden depoya girer!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ayarlandı bile! Her şey tamam olunca başlar, ürünler de kendi depoya gider!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye ağıl lazım bize! 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Yaşasın, ağıllar yükselebilir! 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」 de, hepsi şipşak!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Önce bir ağıl kuralım da hayvanların rahat bir yeri olsun. 「{purchase}」 de, uygunsa 「Satın Al」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir ağıl daha yapalım, yer geniş olunca onlar da ferahlar ya. 「{purchase}」 de, uygunsa 「Satın Al」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın biraz eksik kalmış, acele yok. Depodan biraz ürün 「Sat」, yetince 「{purchase}」 dersin.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye biraz para lazım, acele yok. Depodan biraz 「Sat」, sonra 「Toplu Yönetim」e uğra.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} boş duracağına 「{name}」 bakalım, iyi olur ya. 「{button}」 ile seçmen yeter.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 henüz açılmamış ya. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca yetiştiririz.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 güzelce yetişiyor, yavaş yavaş. Süre dolunca ürünler kendi depoya girer.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sıraya alındı. Her şey tamamsa kendi başlar, ürünler de depoya gider, dertsiz iş.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye bir ağıl lazım bize. 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ağıllar yükselmeye hazır, vaktin olunca 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」 de.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Hey, önce havuzu al, balıklar bende! 「{purchase}」 ve 「Satın Al」 de, hemen başlayalım!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir havuz daha açalım ya, onu da bereketlendiririm! 「{purchase}」 ve 「Satın Al」 de!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın mı eksik? O zaman mal satalım! Depoda bir parti 「Sat」, yetince hemen 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para mı yetmedi? Depodan bir parti 「Sat」, sonra koş 「Toplu Yönetim」e!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{name}」 yakışır! Hadi 「{button}」 ile seç, başlayalım!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 henüz açılmamış. Araştırma sayfasında 「Bir Kez Araştır」, çıktı mı gerisi bende!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor, gözüm üstünde! Süre bitti mi kendiliğinden depoya girer.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sıraya alındı! Her şey tamam oldu mu başlar, ürün kendi depoya girer, sağlam iş!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Hedef {target}. seviye havuz! 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Haha, havuzlar yükselebilir! 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」 de, tek hamlede uçuralım!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Havuz olmadan balık nerede yaşasın ya? 「{purchase}」 de, fiyat hoşuna giderse 「Satın Al」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Tek havuz biraz dar geliyor, bir tane daha açalım. 「{purchase}」 de, uygunsa 「Satın Al」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Oo, cüzdan havuzdan bile sığ kalmış. Depodan biraz ürün 「Sat」, sonra dönüp 「{purchase}」 de.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Oo, cüzdan yükseltmeye yetişmiyor. Depodan biraz 「Sat」, sonra 「Toplu Yönetim」e uğra.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} o kadar boş ki yankı yapıyor valla! 「{name}」 atalım içine, 「{button}」 yeter.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 henüz açılmamış, boş olta atsak gelmez. Araştırma sayfasında 「Bir Kez Araştır」, şansını dene.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor işte, acele ettirsek de hızlı yüzmez. Süre bitince kendi depoya gider.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 hazırlandı. Her şey tamam olunca başlar, kepçe bile sallamadan depoya girer.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bu sefer {target}. seviye havuz lazım. 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Havuzlar yükselebiliyor, ne güzel! 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」 de, tek seferde bitsin.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Önce bir maden almamız gerek. 「{purchase}」 deyip 「Satın Al」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Bir maden daha açalım. 「{purchase}」 deyip 「Satın Al」 yeterli.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın biraz eksik kalmış… Depodan biraz ürün 「Sat」, yetince 「{purchase}」 de.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye Altın yetmiyor… Depodan biraz 「Sat」, sonra 「Toplu Yönetim」e dön.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} hâlâ boş duruyor. 「{button}」 ile 「{name}」 seçelim.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 henüz açılmamış… Araştırma sayfasında 「Bir Kez Araştır」 deyip deneyelim.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 çıkarılıyor, süre dolunca kendiliğinden depoya girer.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sıraya alındı. Her şey tamamsa başlar, ürün de depoya gider.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye maden lazım… 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Madenler yükselebiliyor… 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」 de.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Madensiz yer altına inilmez. 「{purchase}」 de, tutarı iyice kontrol edip 「Satın Al」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir maden daha açalım. 「{purchase}」 de, tutarı gözden geçirip sağlamca 「Satın Al」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın henüz yetmiyor, aceleye gerek yok. Depodan biraz 「Sat」, tamam olunca 「{purchase}」 de.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye biraz daha Altın lazım. Depodan birkaç ürün 「Sat」, yetince 「Toplu Yönetim」e dön.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Kazıyı {slot} üzerinden yapalım. 「{button}」 ile 「{name}」 seçmen yeterli.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 şu an çıkarılamıyor. Önce Araştırma sayfasında 「Bir Kez Araştır」, açılınca gelip kazarız.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 tıkır tıkır çıkarılıyor, sakın kurcalama. Süre dolunca kendi depoya girer.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 ayarlandı. Koşullar tamamsa kendiliğinden başlayıp depoya girer, merak etme.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye maden gerekiyor. 「Toplu Yönetim」den seç, 「Yükselt」 de, fiyata bakıp 「Yükselt」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Madenler yükselebiliyor, verim artar. 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve fiyata bakıp 「Yükselt」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tezgâh yetmiyor! Hemen 「{purchase}」 ve 「Satın Al」 de, şipşak işe koyulalım!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Elde Altın azalmış! Koş depodan bir parti 「Sat」, yetince dönüp 「{purchase}」 de!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye Altın eksik! Depodan bir parti 「Sat」, hemen dönüp 「Toplu Yönetim」e gir!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 için {slot} biçilmiş kaftan! Çabuk 「{button}」 ile seç!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 henüz açılmamış! Araştırma sayfasında 「Bir Kez Araştır」, oyalanma!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 yapılıyor bile; süre bitti mi doğrudan depoya girer!',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Tamamdır, 「{name}」 sıraya alındı! Malzeme geldi mi kendi başlar, bitince depoya gider.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik, 「{name}」 tıkandı! 「Kaynakları Gör」 ile tamamla, hemen başlasın!',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik, bu parti bekliyor! 「Kaynakları Gör」 ile tamamla, hemen başlasın!',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş yatıyor! Çabuk 「Tarif Seç」 de bir iş ver, tezgâh durmasın!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye {place} lazım! 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} yükselebiliyor! 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」 de, şipşak bitsin!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir parti daha çevirmek için yeni tezgâh lazım. 「{purchase}」 de, fiyata bakıp 「Satın Al」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın biraz eksik, acele etme. Önce depoda birkaç ürün 「Sat」, birikince 「{purchase}」 de.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye biraz daha Altın lazım, acele etme. Depodan ürün 「Sat」, sonra 「Toplu Yönetim」e dön.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Önce {slot} üzerinde 「{name}」 yapalım. 「{button}」 de, listeden seçmen yeterli.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifini henüz öğrenmedik. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca gelip yaparız.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 şu an özenle hazırlanıyor; süre dolunca kendi kendine depoya girer.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 güzelce seçildi. Malzeme tamamlanınca kendiliğinden başlayıp depoya girer.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik kalmış. 「Kaynakları Gör」 de nereden gelir bakalım, tamamlanınca 「{name}」 başlar.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik kalmış. 「Kaynakları Gör」 ile bakalım, tamamlanınca bu parti başlar.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} üzerinde ne yapalım? 「Tarif Seç」 ile belirle, sonra malzemeyi adım adım hazırlarız.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Görev için {target}. seviye {place} gerekiyor. 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} yükselebiliyor, her partide daha çok çıkar. 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir atölye tezgâhı daha ekleyelim. 「{purchase}」 de, tutarı iyice görüp 「Satın Al」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın henüz yetmiyor. Önce depodan birkaç ürün 「Sat」, tamamlayınca 「{purchase}」 de.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye Altın yetmiyor. Depodan biraz ürün 「Sat」, tamamlayınca 「Toplu Yönetim」e gel.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} pırıl pırıl silindi, tam 「{name}」 yapmalık. 「{button}」 ile seç bakalım.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Elimizde 「{name}」 tarifi yok. Araştırma sayfasında 「Bir Kez Araştır」 de.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 hazırlanıyor, aman kirletme. Süre dolunca mamul kendiliğinden depoya girer.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 belirlendi. Malzeme gelince kendiliğinden başlar, mamul de depoya girer.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamla ki üretim hemen başlasın.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} tertemiz boş bekliyor, önce ne yapacağımızı seçelim. 「Tarif Seç」 de bakalım.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye {place} gerekiyor. 「Toplu Yönetim」den seç, 「Yükselt」 de, tutarı görüp 「Yükselt」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} yükselebiliyor. 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 de, fiyatı kontrol edip 「Yükselt」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Daha fazla iş çıkaracaksan önce tezgâhı ekle. 「{purchase}」 de, fiyata göz atıp 「Satın Al」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para eksikse önce biraz mal çıkar. Depodan 「Sat」, birikince gel 「{purchase}」 de.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para eksikse depodan biraz 「Sat」, yetince gel 「Toplu Yönetim」den hallet.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 mı, o işin ustalığını ben öğretirim. {slot} için 「{button}」 de, listeden seç.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifi elimizde yok daha. Araştırma sayfasında 「Bir Kez Araştır」, çıktı mı yaparız.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 henüz kıvamını bulmadı, sabret bakalım. Süre dolunca kendi depoya gider.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 tamamdır, hakiki tarifle gidiyoruz! Malzeme geldi mi başlar, mamul depoya girer.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik kalmış. 「Kaynakları Gör」 ile tamamla da hemen işe koyulalım!',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Hangi zanaatı öğrenmek istersin? {slot} boş duruyor, 「Tarif Seç」 ile kararını ver.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye {place} lazım bize. 「Toplu Yönetim」den seç, 「Yükselt」 ve tekrar 「Yükselt」 de.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Haha, {place} yükselebilir, ustalıkla daha bol iş çıkar! 「Toplu Yönetim」den 「Tümünü Seç」, 「Yükselt」 ve 「Yükselt」.',
      },
    },
  },
  // 研究引导分句：按顺序拼接 here／go／away（所在页面）、lack／points（普通研发点不足时），各为完整句。
  // {what} 为 targets 中的解锁对象类别；研究抽取有随机性，分句只说「有机会解锁」，不点名具体项目。
  research: {
    // 用途：研究引导分句与无品种购置提示中的解锁对象类别，按 L 牲畜／F 鱼／M 矿／IL 畜牧加工／IF 水产加工／IM 矿业加工／
    // mixed 多来源商品／product 商品｜上限：每项全角 8／半角 15
    targets: {
      L: 'hayvan türü', F: 'balık türü', M: 'cevher türü', IL: 'hayvansal işleme tarifi', IF: 'balık işleme tarifi',
      IM: 'cevher işleme tarifi', mixed: 'karma ürün tarifi', product: 'ürün tarifi',
    },
    robot: {
      // 用途：机器人·在研究页时的研究操作分句｜上限：单句建议全角 30 以内（管理员气泡）
      here: '「Araştırma」 sekmesinde birkaç kez 「Bir Kez Araştır」. Şansla {what} açılabilir.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Araştırma sayfasında birkaç kez 「Bir Kez Araştır」. Şansla {what} açılabilir.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Araştırma Puanı yetersiz. Önce sipariş teslim et.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: 'Burada birkaç kez 「Bir Kez Araştır」 de, şansla {what} açılabilir.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Birkaç kez 「Bir Kez Araştır」 de, şansla {what} açılabilir.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Araştırma sayfasında birkaç kez dene, şansla {what} açılabilir.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Araştırma Puanı biraz eksik kalmış, önce sipariş teslim edelim.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Birkaç kez 「Bir Kez Araştır」 de, şansla {what} açılabilir.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Birkaç kez 「Bir Kez Araştır」 demen yeter, şansla {what} açılabilir.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Araştırma sayfasında birkaç kez araştır, şansla {what} açılabilir.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Araştırma Puanı henüz yetmiyor, önce sipariş teslim edelim.',
    },
  },
  // 新手任务引导，按任务 ID。robot、female、male 为通用版本（female／male 由任务管理员等未专设台词的角色使用）；
  // roles.<角色> 为该角色专设台词，缺少的条目回退到同性别通用版本。
  // orderWaiting 三种形态：无后续任务、Next 接下一项引导、Go 先说前往的页面再接引导。
  // recipeNext、collectLocked、processingLocked、mixedLocked、purchaseLocked 之后接研究引导分句；breadLack 之后接普通研发点不足分句。
  // purchaseLocked：养殖场／鱼塘／矿洞所属类别尚无已解锁品种、不能购置时，{what} 为解锁对象类别（见 research.targets），{purchase} 为购置按钮名。
  tasks: {
    robot: {
      // 用途：机器人·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Kabul edilen sipariş kartında 「Sipariş Planı」, ardından 「Planı Onayla」 düğmesine basın.",
      // 用途：机器人·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Meydan Okuma」 siparişini kabul edin. Hazır olunca 「Teslim Et」 düğmesine basın.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Sefer kilitli. Üretilen ham madde ve ara ürün çeşidi: {count}/10.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Otomatik yükle」 düğmesine basın. Rota seçip 「Yola çık」, dönüşte 「Ödülleri al」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Ticaret kilitli. 「Satın Al」 sekmesindeki 「Ticaret Koşulları」 bölümünü inceleyin.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "「Satın Al」 altında 「Alışı Onayla」 ya da 「Sat」 altında 「Satışı Onayla」 düğmesine basın.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Piyasa kilitli. Bu tur gereken toplam üretim değeri: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "「Piyasa」 içindeki 「Yükselen」 sekmesinden bir ürün satın.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "「Yöneticiler」 bölümünde karakter seçin. 「Hediye Ver」, ardından 「Hediye Ver」 düğmesine basın.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık hazır. 「Yöneticiler」 bölümünde ilgili profili açın ve 「Karşılığı Al」 düğmesine basın.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Karşılık ertesi gün alınır. Önce hediye verin.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "100 Zaman Kapsülü gerekli. Kaynaklar: karşılıklar, balonlu sandıklar, görevler.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Üretim sırasında altta 「Hızlandır」 düğmesine basın. Miktarı seçin ve 「Hızlandır」 düğmesine basın.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada rastgele balonlu sandıklar belirir. Almak için dokunun.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Hedef 「Paketli Köy Ekmeği」 tarifini açmak. 「Araştırma」 sekmesinde 「Bir Kez Araştır」 yeterli.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Bir sipariş seçip 「Kabul Et」. Stok tamamlanınca 「Teslim Et」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Sipariş sayacı başlamadı. Önce bir parti ürün üretip depoya al.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sıradaki sipariş yaklaşık {minutes} dakika sonra.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Sıradaki sipariş yaklaşık {minutes} dakika sonra. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Sıradaki sipariş yaklaşık {minutes} dakika sonra. 「{place}」 sayfasına git. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Teslime hazır sipariş var. Siparişi aç ve 「Teslim Et」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Sipariş için {left} adet 「{item}」 eksik. Stok tamamlanınca 「Teslim Et」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: '「{name}」 şimdilik açılamıyor.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Araştırma Puanı yetersiz, önce sipariş teslim et.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Depoda 「Sat」, miktarı seç ve 「Satışı Onayla」. Veya sipariş stokunu tamamlayıp 「Teslim Et」.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Hedef 「Şeker Kamışı」nı açmak. 「Araştırma」 sekmesinde 「Bir Kez Araştır」 yeterli.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Şimdilik yalnızca buğday ekilebilir. Araştırma sayfasında 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç. Tarlada 「Ekin Değiştir」 ile seç.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Bir ürünün ayrıntılarında 「Saklanan Stok」u seç. Sıfırdan büyük miktar girip 「Kaydet」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Üç ürün tarifi aç. 「Araştırma」 sekmesinde 「Bir Kez Araştır」; çıkan yeni ürün tarifi sayılır.',
      // 用途：机器人·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Açılan ürün tarifi sayısı yetersiz.',
      // 用途：机器人·图鉴20种任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Katalogda yirmi tür aç. Araştırma sayfasında 「Bir Kez Araştır」; çıkan yeni ürünler kataloğa girer.',
      // 用途：机器人·分支品种未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: '{branch} türleri kilitli.',
      // 用途：机器人·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: '{branch} işleme tarifleri kilitli.',
      // 用途：机器人·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Birden çok kaynaktan beslenen ürün tarifleri kilitli.',
      // 用途：机器人·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Açılmış {what} yok; 「{purchase}」 şu an olmaz.',
      // 用途：机器人·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Üretim değeri devir için yetersiz. Hedefe ulaşınca 「Çiftliği Sat」ta gelir ve sıfırlananları incele, 「Satışı Onayla」.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Üretim değeri devir için yeterli. 「Çiftliği Sat」ta gelir ve sıfırlananları incele, 「Satışı Onayla」.',
      // 用途：机器人·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Devir koşulları eksik. Önce 「Görevler」de başlangıç görevlerini bitir.',
      // 用途：机器人·首次经营改良任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Bir iyileştirmeyi yükselt. 「İyileştirmeler」den seviyesi dolmamış olanı seç. İleri Araştırma Puanı yetince 「Yükselt」.',
      // 用途：机器人·升级代管时长任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Hedef 「Vardiya Süresi」. 「İyileştirmeler」de seç, İleri Araştırma Puanı yetince 「Yükselt」.',
      // 用途：机器人·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'İleri Araştırma Puanı yetersiz. 「Çiftliği Sat」 ile puan edin. 「İyileştirmeler」de seç ve 「Yükselt」.',
      // 用途：机器人·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'İleri Araştırma Puanı yetersiz. 「Çiftliği Sat」 ile puan edin. 「İyileştirmeler」de 「Vardiya Süresi」ni seç, 「Yükselt」.',
      // 用途：机器人·任务卡送到仓库赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earn: 'Altın yetersiz. Depodan ürün 「Sat」. Altın yetince 「{place}」 sayfasına dönüp 「{button}」.',
      // 用途：机器人·仓库页金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
      earnDone: 'Altın yeterli. 「{place}」 sayfasına dönüp 「{button}」.',
      // 用途：机器人·研究页该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDone: 'Hedef açıldı. 「{place}」 sayfasına dön ve üretime al.',
      // 用途：机器人·研究页该购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      researchDonePurchase: 'Tür açıldı. 「{place}」 sayfasına dön ve 「{purchase}」.',
    },
    female: {
      // 用途：女管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Kabul ettiğin siparişte 「Sipariş Planı」 ve 「Planı Onayla」 de, hatlar hemen hazırlasın!",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Siparişler’de 「Meydan Okuma」 çıkınca kabul et, mallar hazır olunca 「Teslim Et」 de!",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Sefer henüz açılmadı ya; 10 çeşit ham madde ya da ara ürün üretmen gerek, şu an {count} çeşit oldu.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Sefer」de 「Otomatik yükle」, rota seçip 「Yola çık」 de; dönünce 「Ödülleri al」 de!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Tüccar henüz tezgâh açmadı; 「Satın Al」daki 「Ticaret Koşulları」na bak, ikisi de dolmalı.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "「Satın Al」da bir şey seçip 「Alışı Onayla」 ya da 「Sat」ta 「Satışı Onayla」 desen yeter!",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Bu tur toplam üretim değeri {value} olunca depoda 「Piyasa」 açılır, üretime devam!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Depodaki 「Piyasa」yı aç, 「Yükselen」 kısmından elinde olan bir ürünü sat yeter!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "「Yöneticiler」den birini seçip 「Hediye Ver」 de, hediyeni seçince tekrar 「Hediye Ver」!",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık getiren var! 「Yöneticiler」den profilini açıp 「Karşılığı Al」 de hemen!",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Bugün hediye verirsen yarın karşılık getirirler ya; hadi önce bir hediye ver!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Zaman Kapsülü 100’ü bulmamış daha; karşılıklardan, balonlu sandıklardan ve görevlerden gelir!",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Üretim sürerken sayfanın altındaki 「Hızlandır」a dokun, miktar seçip tekrar 「Hızlandır」 de!",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada arada balonlu sandıklar süzülür ya, görünce dokunup alıver!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Şimdilik sadece tarifi öğreniyoruz, ekmek sonra! 「Araştırma」da 「Bir Kez Araştır」 de, 「Paketli Köy Ekmeği」 açılsın.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Gözüne kestirdiğin siparişte 「Kabul Et」 de, depoda mal tamam olunca 「Teslim Et」!',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Önce bir parti mamul üretelim canım, depoya girince siparişlere bakarız.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sıradaki siparişe {minutes} dakika var daha, bu arada başka işlerle oyalan!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Sıradaki siparişe {minutes} dakika var daha. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Sıradaki siparişe {minutes} dakika var, önce 「{place}」 tarafına uğrayalım. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Malların hepsi tamam! O siparişi açıp hemen 「Teslim Et」 de!',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Siparişi aldık bile; {left} adet {item} eksik, tamamlayınca 「Teslim Et」 dersin.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 açmaya azıcık daha var.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Depoda 「Sat」 ve 「Satışı Onayla」 de yeter; ya da kabul ettiğin siparişi 「Teslim Et」!',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Hadi önce Şeker Kamışı’nı açalım; 「Araştırma」da 「Bir Kez Araştır」 demen yeter!',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Şimdilik yalnız buğday var ya. Araştırma’da 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlada 「Ekin Değiştir」 de.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Bir ürünün ayrıntısını aç, 「Saklanan Stok」a sıfırdan büyük sayı girip 「Kaydet」 de ki elinde kalsın!',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Toplam 3 mamul tarifi açmamız gerek! 「Araştırma」da 「Bir Kez Araştır」 de, yeni mamul tarifi çıkınca sayılır.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Bir mamul tarifi daha açmamız lazım.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Katalogda 20 çeşide ulaşalım! Araştırma sayfasında 「Bir Kez Araştır」 de, yeni açılanlar kendi kaydedilir.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Henüz açık {branch} türü yok ya.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Henüz {branch} işleme tarifi açılmamış.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Karma mamul tarifimiz henüz yok.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Henüz {what} yok, şimdilik 「{purchase}」 olmuyor.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Üretim değeri biraz eksik kalmış, devam! Yetince 「Çiftliği Sat」ta gelir ve sıfırlananlara bakıp 「Satışı Onayla」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Üretim değeri doldu, devredebiliriz! Gelire ve sıfırlananlara bakıp 「Çiftliği Sat」 ve 「Satışı Onayla」 de.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Devir için başlangıç görevleri bitmeli canım! Önce 「Görevler」deki ana görevleri tamamlayalım.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: '「İyileştirmeler」den seviyesi dolmamış birini seç, İleri Araştırma Puanı yetince 「Yükselt」 de!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Bu sefer 「Vardiya Süresi」ni yükseltelim! 「İyileştirmeler」de seç, puan yetince 「Yükselt」 de.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'İleri Araştırma Puanı 「Çiftliği Sat」 ile gelir ya; puan alınca 「İyileştirmeler」den birini 「Yükselt」!',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'İleri Araştırma Puanı 「Çiftliği Sat」 ile gelir; alınca 「İyileştirmeler」de 「Vardiya Süresi」ni 「Yükselt」!',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Kabul ettiğin siparişte 「Sipariş Planı」 ve 「Planı Onayla」 de, hatlar doğrudan ona çalışsın.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Meydan Okuma」 çıktığında kabul et, mallar hazır olunca 「Teslim Et」 demen yeter.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Sefer için 10 çeşit ham madde ya da ara ürün üretmemiz gerek; şu an {count} çeşit oldu.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Sefer」de 「Otomatik yükle」, rotayı seçip 「Yola çık」 de; dönünce 「Ödülleri al」 de.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Ticaret henüz açılmadı. 「Satın Al」daki 「Ticaret Koşulları」na bakalım, iki şart da dolmalı.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Tüccarla tek bir alışveriş yeter; 「Alışı Onayla」 ya da 「Satışı Onayla」 hangisi uyarsa.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Depoda 「Piyasa」 açılması için bu tur {value} üretim değerine ulaşalım, üretime devam.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Depoda 「Piyasa」ya bak, 「Yükselen」 sekmesinden stokta olan birini satman yeterli.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "「Yöneticiler」den birini seçip 「Hediye Ver」 de, eşyayı belirleyince tekrar 「Hediye Ver」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık gelmiş; rica etsem 「Yöneticiler」den profili açıp 「Karşılığı Al」 der misin?",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Bugün bir hediye verelim ki yarın alacağımız karşılık gelsin.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Kapsüller henüz 100’e ulaşmamış; karşılıklar ve balonlu sandıklarla rahatça birikir.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Hat çalışırken alttaki 「Hızlandır」a bas, miktarı seçip yeniden 「Hızlandır」 de.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada arada balonlu sandık geçer, görünce dokunup alabilirsin.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Bu adımda yalnız 「Paketli Köy Ekmeği」 tarifini açıyoruz, üretim sonra. 「Araştırma」da 「Bir Kez Araştır」 de.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Bir siparişi 「Kabul Et」, adedi aklında tut; stok tamamlanınca 「Teslim Et」 dersin.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Önce bir parti mamul üretip depoya alalım, siparişlere ondan sonra bakarız.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sıradaki siparişe {minutes} dakika var; yeni sipariş gelince kabul ederiz.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Sıradaki siparişe {minutes} dakika var. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Sıradaki siparişe {minutes} dakika var; önce 「{place}」 tarafına geçelim. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Bir siparişin malları tamam olmuş, 「Teslim Et」 diyebilirsin.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Aldığın siparişe {left} adet {item} eksik kalmış, tamamlayınca 「Teslim Et」 de.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 şu an açılmıyor.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Depoda 「Satışı Onayla」 ya da Siparişler’de 「Teslim Et」 de; bir adet satman yeterli.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Bu adımda 「Şeker Kamışı」nı açıyoruz; 「Araştırma」da 「Bir Kez Araştır」 de.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Buğday dışında ekinimiz yok daha. Araştırma’da 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlada 「Ekin Değiştir」 de.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Kaydettiğin miktar sıfırdan büyük olmalı. Bir ürün ayrıntısında 「Saklanan Stok」a sayı girip 「Kaydet」 de.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Toplam 3 mamul tarifi açmamız gerekiyor. 「Araştırma」da 「Bir Kez Araştır」 de, yeni mamul tarifi çıkınca sayılır.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Bir mamul tarifi daha açmamız gerekiyor.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Katalog açılan ürünleri toplar, 20 çeşide ulaşmalıyız. Araştırma’da 「Bir Kez Araştır」 de, yeniler sayılır.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: 'Şu an açık {branch} türü yok.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: '{branch} işleme tarifimiz henüz eksik.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Henüz karma mamul tarifimiz yok.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Henüz {what} yok, şu an 「{purchase}」 yapamıyoruz.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Üretim değeri henüz az, biraz daha üretelim. Yetince 「Çiftliği Sat」ta gelir ve sıfırlananlara bakıp 「Satışı Onayla」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Toplam üretim değeri tamam! Gelire ve sıfırlananlara göz atıp 「Çiftliği Sat」 ve 「Satışı Onayla」 de.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Başlangıç görevleri bitmeden devir yapamıyoruz. Önce 「Görevler」deki ana görevleri bitirelim.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: '「İyileştirmeler」den seviyesi dolmamış birini seç, İleri Araştırma Puanı yetince 「Yükselt」 de.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Bu sefer 「Vardiya Süresi」ni yükseltiyoruz. 「İyileştirmeler」de seç, puan yetince 「Yükselt」 de.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'İleri Araştırma Puanı 「Çiftliği Sat」 ile kazanılır. Puan gelince 「İyileştirmeler」den birini 「Yükselt」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'İleri Araştırma Puanı 「Çiftliği Sat」 ile gelir; alınca 「İyileştirmeler」de 「Vardiya Süresi」ni 「Yükselt」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Ay, ekmek tarifi nasıl acaba, merak etmiyor musun? Hemen 「Bir Kez Araştır」, 「Paketli Köy Ekmeği」 açılsın!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Sıradaki Şeker Kamışı! Hemen 「Bir Kez Araştır」 de, şipşak açılsın!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Üç mamul tarifi açarsak ne eğlenceli olur! 「Bir Kez Araştır」 de bakalım, yeni mamul tarifi çıkınca sayılır!',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'İyileştirince neler değişecek acaba? 「İyileştirmeler」de birini seç, puan yetince 「Yükselt」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Vardiya daha uzun sürebilir mi acaba? 「İyileştirmeler」de 「Vardiya Süresi」ni seç, puan yetince 「Yükselt」!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Aaa, 「{name}」 niye açılmıyor ki?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Hadi bir mamul tarifi daha açalım!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Vay, {branch} türleri araştırmada saklıymış!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '{branch} işleme tarifleri nasıl acaba?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Farklı kaynakları karıştırınca ne çıkar acaba?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz {what} yokken 「{purchase}」 olmaz ki!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'İleri Araştırma Puanı 「Çiftliği Sat」 ile geliyor! Puan alınca koş 「İyileştirmeler」de 「Yükselt」!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Vardiya uzasın mı? 「Çiftliği Sat」 ile puan al, sonra 「Vardiya Süresi」ni seçip 「Yükselt」!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Vay, bu açıldı bile! Koş 「{place}」 tarafına, üretime koyup ne oluyor bakalım!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Tür açıldı bile! Hemen 「{place}」 sayfasına dön, 「{purchase}」 de ve başlayalım!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Hım, bu adımda yalnız tarifi açıyoruz, ekmek acele değil. 「Bir Kez Araştır」 de, 「Paketli Köy Ekmeği」 açılır.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Bu sefer hedefimiz 「Şeker Kamışı」. 「Bir Kez Araştır」 dediğinde açılır.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Sayılan şey açılmış mamul tarifleri, üç tane olmalı. 「Bir Kez Araştır」 de, yeni mamul tarifi çıkınca sayılır.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Dikkat, buna İleri Araştırma Puanı gerek. 「İyileştirmeler」de dolmamış birini seç, puan yetince 「Yükselt」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Vardiyayı uzatmak için 「İyileştirmeler」de 「Vardiya Süresi」ni seç; puan yetiyorsa 「Yükselt」 de.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Hım? 「{name}」 şu an açılmıyor.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Mamul tarifleri henüz üçe ulaşmadı.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Hım, {branch} türleri araştırmayla açılır.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: 'Baksana, {branch} işleme tarifi henüz eksik.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Karma mamul tarifimiz henüz yok.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz {what} yokken 「{purchase}」 yürümüyor.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'İleri Araştırma Puanı ancak 「Çiftliği Sat」 ile gelir. Puan birikince 「İyileştirmeler」de 「Yükselt」 de.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'İleri Araştırma Puanı 「Çiftliği Sat」 ile geliyor; alınca 「İyileştirmeler」de 「Vardiya Süresi」ni 「Yükselt」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Oo, bu açılmış bile. 「{place}」 sayfasına dönüp üretime geçebilirsin.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Tür açılmış. 「{place}」 sayfasına dönüp 「{purchase}」 demen yeterli.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Benden satacaksan miktar seçip 「Satışı Onayla」 de yeter! Sipariş aldıysan 「Teslim Et」 de sayılır.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Bir ürün ayrıntısında 「Saklanan Stok」a sıfırdan büyük sayı yazıp 「Kaydet」 de; ne kadar kalacağı sana kalmış.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Para mı eksik? Malı Altına çevir! Birkaç ürün 「Sat」, tamam olunca 「{place}」 sayfasında 「{button}」 de.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Tık, hesabı kontrol ettim, Altın tamam! Hadi 「{place}」 sayfasına dönüp 「{button}」 de.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Şey, depoda 「Sat」 deyip miktarı seç, sonra 「Satışı Onayla」. Sipariş hazırsa 「Teslim Et」 de olur.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Bir ürünün ayrıntısından 「Saklanan Stok」a sıfırdan büyük miktar yazıp 「Kaydet」 de, malzemen ayrılmış olur.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Şey, Altın biraz eksik gibi. Birkaç ürün 「Sat」, yetince 「{place}」 sayfasına dönüp 「{button}」 de.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Mm, az önce saydım, Altın yetiyor artık. 「{place}」 sayfasına dönüp 「{button}」 demen yeterli.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Katalogda 20 çeşidi dolduralım. Araştırma sayfasında 「Bir Kez Araştır」 de, yeni açılanlar kendiliğinden işlenir.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Üretim değerimiz biraz daha artmalı, acele etmeyelim. Yetince 「Çiftliği Sat」ta inceler, 「Satışı Onayla」 dersin.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Artık devredebilirsin. Lütfen beklenen geliri ve sıfırlananları incele, sonra 「Çiftliği Sat」 ve 「Satışı Onayla」 de.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Başlangıç görevleri bitmeden devir yapamıyoruz. Lütfen önce 「Görevler」deki ana görevleri sakince tamamla.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Bak bakalım, katalogda kaç çeşit kalmış? Araştırma’da 「Bir Kez Araştır」 de, 20’yi bulduk mu tamamdır!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Oo, üretim değeri azıcık eksik kalmış! Biraz daha üret, yetince 「Çiftliği Sat」ta bakıp 「Satışı Onayla」 de.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Yeni tur için aklında ne var? Gelire ve sıfırlananlara bir göz at, karar verince 「Çiftliği Sat」 ve 「Satışı Onayla」!',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Oo, şimdiden devir telaşı mı? Önce 「Görevler」deki ana görevleri bitirelim, sonra keyifle konuşuruz!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Hey, bana bakacağına siparişe baksana! Alacaksan 「Kabul Et」, mallar hazırsa 「Teslim Et」 işte.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Tezgâh önünde dikilince mal kendi kendine çıkmıyor ya! Önce bir parti mamul yapıp depoya koy, sonra gel.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Sıradaki siparişe {minutes} dakika var… Ayakta dikilmekten yorulmadın mı? Git otur biraz ya.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Sıradaki siparişe {minutes} dakika var, boş dikilme orada. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Sıradaki siparişe {minutes} dakika var, boş durma da 「{place}」 tarafına git! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Hıh, siparişini çoktan ayırdım! {left} adet {item} eksik, sakın yine yanlış sayma ha!',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Senin yerine saydım, tek eksik yok! Ne bakıyorsun öyle, hadi 「Teslim Et」!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Adetlere rahatça bak, içine sinerse 「Kabul Et」; mallar tamamlanınca 「Teslim Et」 dersin.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Şimdilik elimizde yalnız buğday var. Araştırma’da 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlada 「Ekin Değiştir」 de.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Başka tohum olmadan neyle değiştireceğiz ki? Araştırma’da 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlada 「Ekin Değiştir」.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Önce bakacağımız minikleri açalım!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz bakacak minik yok, ağıl biraz beklesin!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Yetiştirecek tür henüz açılmamış ya.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz açılan tür yok, ağıl için acele etmeyelim.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Önce balık türünü aç, gerisi bende!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Balık türü yokken havuz biraz beklesin!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Balık türü olmadan beklemekle balık gelmez ya.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Balık türü yoksa havuz alıp anca su besleriz.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Önce bir cevher türü açmamız gerek.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Henüz cevher türümüz yok, şimdilik maden alamayız.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Kazıya başlamadan önce cevher türü açılmalı.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Elimizde cevher türü yok, maden şimdilik alınmıyor.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: '{branch} işleme tarifi eksik kalmış!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Önce {branch} işleme tarifini öğrenmemiz gerek.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Karma mamul yapmak için önce tarifi almalıyız.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Karma mamul yapacaksak önce tarifini öğrenelim.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'İşlem yeri 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Önce 「{place}」 tarafına geçelim! {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Hadi 「{place}」 sayfasına gidelim. {text}',
  },
  mixedProduct: {
    // 用途：复合商品任务引导开头标明任务标题（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    context: 'Görev 「{task}」. {text}',
    // 用途：复合商品尚未排产时提示相应工位和按钮（管理员气泡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    notScheduled: '「{name}」 henüz üretim planında yok. {slot} üzerinde 「{button}」 düğmesine dokun.',
  },
  // 工位升级任务中本类工位已达标、需升级另一类工位时的提示。
  otherStation: {
    // 用途：机器人·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
    robot: 'Bu tezgâhlar hedef seviyede. Diğer türde 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
    tasks: {
      // 用途：露斐（及未专设台词的女管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Bu tezgâhlar yeterince yükselmiş bile! Diğer türe geçip 「Yükselt」 ve tekrar 「Yükselt」 de.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Bu tezgâhlar hedef seviyeye ulaşmış, sıra diğerinde. Orada 「Yükselt」 de, tutara bakıp tekrar 「Yükselt」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'İşleme tezgâhları tamam! Koş diğer türe geç, 「Yükselt」 ve tekrar 「Yükselt」 de, bitsin!',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'İşleme tezgâhları hedefe ulaştı, sıra öbür tezgâhlarda. Orada 「Yükselt」 de, tutarı görüp 「Yükselt」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Atölye tezgâhları tamamlandı, şimdi diğer tür kaldı. Orada 「Yükselt」 de, tutarı kontrol edip 「Yükselt」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Atölye tezgâhları tamam olmuş, sıra öbür tarafta. Geçip 「Yükselt」 ve tekrar 「Yükselt」 de.',
    },
  },
  // 研究页「研究」页签与经营改良提示；qualityAll 在可研究多次时追加在 quality 之后，{name} 为经营改良名称。
  researchHelp: {
    robot: {
      // 用途：机器人·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Araştırma Puanı yeterli. 「Bir Kez Araştır」.',
      // 用途：机器人·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Toplu için 「Tümünü Araştır」.',
      // 用途：机器人·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「İyileştirmeler」de 「{name}」 yükseltilebilir. Etki ve fiyata bak, 「Yükselt」.',
    },
    female: {
      // 用途：芙缇·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Araştırma Puanı doldu! Hemen 「Bir Kez Araştır」, acaba ne çıkacak?',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Sabırsızlanıyorsan 「Tümünü Araştır」!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「İyileştirmeler」deki 「{name}」 yine yükselebiliyor! Etkisine bak, beğenirsen 「Yükselt」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Hım, bir araştırmaya puan yetiyor, 「Bir Kez Araştır」 de.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Hepsini kullanacaksan 「Tümünü Araştır」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「İyileştirmeler」deki 「{name}」 hazır olmuş. Etkiyle fiyata göz at, uygunsa 「Yükselt」 de.',
    },
  },
  // 庄园管理员在角色管理、成就、统计、出售庄园历史、图鉴、出售庄园、设置页的页面介绍。
  introductions: {
    robot: {
      // 用途：机器人·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Kayıt yüklendi. Kazanılan ve kalan başarıları inceleyin.",
      // 用途：机器人·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Liste hazır. Yakınlık, Bugünkü Dilek, hediye ve yönetici değiştirme burada.',
      // 用途：机器人·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Üretim Durumu, Stok Değeri ve Toplam Gelir görüntülenebilir.',
      // 用途：机器人·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Devir kayıtları hazır. Satış Zamanı ve Üretim Değeri görüntülenebilir.',
      // 用途：机器人·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Katalog hazır. Malzemeler, Kaynak, Kullanım ve Araştırma Koşulları burada.',
      // 用途：机器人·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Devir beklemede. Beklenen İleri Araştırma Puanı ve Yeni Tur Ayarlarını incele.',
      // 用途：机器人·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ayarlar hazır. Ses ve Kayıt yönetilebilir.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Bunca emeğinin izi hep burada saklı canım; sıradaki hedefin de bir bakışta belli olur.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Herkesin Yakınlık durumu ve Bugünkü Dilek burada; hediye verebilir, yönetici değiştirebilirsin. Zamanla hepsini tanırsın.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Üretim Durumu, Stok Değeri ve Toplam Gelir hep bu sayfada; nereye el atmak gerek, bir bakışta görürsün.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Önceki çiftlik satışlarının Zaman bilgisiyle Üretim Değeri’ni senin için tek tek buraya kaydettim.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Ürünlerin Malzemeler, Kaynak ve Kullanım bilgileri hep burada; kilitli olanlara tıklayıp Araştırma Koşulları’na da bakabilirsin.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Devretmeden önce beklenen İleri Araştırma Puanı ile Yeni Tur Ayarları’nı sakince incele, içine sinince satarsın.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ses ve Kayıt ayarları burada; nasıl rahat ediyorsan gönlünce düzenle.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Oo, işte bütün başarı karnen burada! Hangileri kalmış bir bak, birini gözüne kestirip kap!",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Gel gel, önce kimi tanımak istersin? Yakınlık ve Bugünkü Dilek burada; hediye vermek de yönetici değiştirmek de şipşak!',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Üretim Durumu, Stok Değeri ve Toplam Gelir önümüzde işte; sence hangi tarafa biraz daha yüklenelim?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Eski defterleri mi karıştırıyoruz? Her satışın Zaman kaydı ve Üretim Değeri burada, bak neler başarmışız!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Ne yapacağına buradan bir bak: Malzemeler, Kaynak ve Kullanım hepsi ortada; kilitli olanların Araştırma Koşulları da açılıyor!',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Yeni tur için planın hazır mı? Önce İleri Araştırma Puanı ve Yeni Tur Ayarları’na bir bakalım, beraber karar veririz!',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ses ayarlarını buradan şipşak yaparsın; Kayıt aktarmak ya da yedeklemek için de adres burası!',
    },
  },
  // 用途：页面介绍中额外标红的关键词，须与对应介绍正文中的写法一致（未出现的词不显示）｜上限：每项全角 6／半角 12
  introductionEmphasis: {
    // 用途：成就页介绍额外标红词（管理员气泡）｜上限：每项全角 6／半角 12
    achievements: [],
    managers: ['Yakınlık', 'Bugünkü Dilek', 'hediye', 'yönetici değiştir'],
    settings: ['Ses', 'Kayıt'],
    statistics: ['Üretim Durumu', 'Stok Değeri', 'Toplam Gelir'],
    saleHistory: ['Zaman', 'Üretim Değeri'],
    codex: ['Malzemeler', 'Kaynak', 'Kullanım', 'Araştırma Koşulları'],
    farmSale: ['İleri Araştırma Puanı', 'Yeni Tur Ayarları'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} hâlâ boş duruyor. 「{button}」 de bir ekin seç, büyümesini izle.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş kalmış, güzelim toprak yatmasın! 「{button}」 de, hemen tohum ekelim.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Baksana, {slot} bomboş! Hemen 「{button}」 de, bir minik seç!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş duruyor, daha hayvan alır ya. 「{button}」 ile bir tür seç bakalım.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} boş kalmış, orası da bende! Hadi 「{button}」 ile balık seç!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Oo, {slot} hazır bekliyor ama balıklar ortada yok. 「{button}」 ile bir tür seç bakalım.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} henüz boş duruyor… 「{button}」 ile cevher seçelim.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} kazıya hazır bekliyor. 「{button}」 ile cevher seç de başlayalım.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Mevcut hat boş. 「{button}」 ile bir tür seç.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'Mevcut hat için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamla, üretim başlar.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'Mevcut hat beklemede. 「Tarif Seç」 ile üretimi başlat.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Bu tarla hâlâ boş duruyor. 「{button}」 de bir ekin seç, büyümesini izle.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Bu tarla boş kalmış, güzelim toprak yatmasın! 「{button}」 de, hemen tohum ekelim.',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Baksana, bu ağıl bomboş! Hemen 「{button}」 de, bir minik seç!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Bu ağıl boş duruyor, daha hayvan alır ya. 「{button}」 ile bir tür seç bakalım.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Bu balık havuzu boş kalmış, orası da bende! Hadi 「{button}」 ile balık seç!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Oo, bu balık havuzu hazır bekliyor ama balıklar ortada yok. 「{button}」 ile bir tür seç bakalım.',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Bu maden henüz boş duruyor… 「{button}」 ile cevher seçelim.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Bu maden kazıya hazır bekliyor. 「{button}」 ile cevher seç de başlayalım.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bu işleme tezgâhı için 「{item}」 eksik, bu parti bekliyor! 「Kaynakları Gör」 ile tamamla, hemen başlasın!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bu işleme tezgâhı boş yatıyor! Çabuk 「Tarif Seç」 de bir iş ver, tezgâh durmasın!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bu işleme tezgâhı için 「{item}」 eksik kalmış. 「Kaynakları Gör」 ile bakalım, tamamlanınca bu parti başlar.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bu işleme tezgâhı üzerinde ne yapalım? 「Tarif Seç」 ile belirle, sonra malzemeyi adım adım hazırlarız.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bu atölye tezgâhı için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamla ki üretim hemen başlasın.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Bu atölye tezgâhı tertemiz boş bekliyor, önce ne yapacağımızı seçelim. 「Tarif Seç」 de bakalım.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bu atölye tezgâhı için 「{item}」 eksik kalmış. 「Kaynakları Gör」 ile tamamla da hemen işe koyulalım!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Hangi zanaatı öğrenmek istersin? Bu atölye tezgâhı boş duruyor, 「Tarif Seç」 ile kararını ver.',
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: '「{purchase}」, fiyatı kontrol ettikten sonra 「Satın Al」.',
    // 用途：机器人·尚无养殖场／鱼塘／矿洞且该类无已解锁品种时的提示，{what} 为解锁对象类别（见 research.targets）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchaseLocked: 'Kullanılabilir {what} bulunamadı. Araştırma sayfasında birkaç kez 「Bir Kez Araştır」; şansla açılabilir.',
    // 用途：机器人·仓库页某物品今日售价下调，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseDown: '「{name}」 bugün depoda daha ucuza gider. 「Sat」 ile adet ve fiyata bak.',
    // 用途：机器人·仓库页某物品今日售价上调｜上限：多行，单段建议全角 33 以内（管理员气泡）
    warehouseUp: '「{name}」 bugün depoda daha pahalıya gider. 「Sat」 ile adet ve fiyata bak.',
    // 用途：机器人·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
    research: 'Araştırma Puanı yeterli. 「Araştırma」 sekmesinde 「Bir Kez Araştır」.',
    // 用途：机器人·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchant: "Ticaret henüz açılmadı. 「Ticaret Koşulları」na bak.",
    // 用途：机器人·远征页签未开放（行脚商页「远征」页签，指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
    merchantExpedition: "Seferler henüz açılmadı. 「Sefer koşulları」na bak.",
    orders: {
      // 用途：机器人·订单中心有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Teslime hazır sipariş var. Siparişi aç ve 「Teslim Et」.',
      // 用途：机器人·订单中心有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      pending: 'Yeni sipariş yanıt bekliyor. Adet ve ödüle bakıp 「Kabul Et」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Sipariş yok. Yeni siparişler burada görünür.',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Sıradaki görevimiz 「{name}」 canım; bunu halledelim, sonrakine geçeriz!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Sırada 「{name}」 var; başlamadan koşullara bir göz atalım.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Devretmeyi düşünüyorsan önce 「Çiftliği Sat」ta İleri Araştırma Puanı tahminine bak, yeni turu tasarlayıp karar ver.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Oo, yeni tura mı geçiyoruz? 「Çiftliği Sat」ta İleri Araştırma Puanı tahminine bir bak, karar vermeden beni çağır!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Boş ağıl var ya! Hemen 「Yetiştirmeye Başla」 de, bir minik seç!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce bir ağıl ekle! 「Ağıl Al」 ve 「Satın Al」 de, hemen minikleri getirelim!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Henüz bakacak minik yok! Araştırma sayfasında birkaç kez dene, şansla hayvan türü açılabilir!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bu ağıl boş duruyor, daha yer var ya. 「Yetiştirmeye Başla」 ile uygun bir hayvan seç.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Hayvanlara yer lazım ki rahat etsinler. 「Ağıl Al」 de, fiyat uygunsa 「Satın Al」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Şu an yetiştirecek tür yok ya. Araştırma sayfasında birkaç kez dene, şansla hayvan türü açılabilir.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bu tarla boş kalmış canım. 「Tohum Ek」 ile bir ekin seç, büyümesini izle.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce bir tarla alalım. 「Tarla Al」 de, fiyata göz atıp 「Satın Al」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Güzelim tarla boş bırakılır mı ya! 「Tohum Ek」 ile seç, Tohum toprağa düşmeden hasat olmaz.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Tarla olmadan tohumu nereye ekeceksin? 「Tarla Al」 de, fiyata iyi bakıp 「Satın Al」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Maden boş kalmış. 「Kazıya Başla」 ile cevher seçelim.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Önce maden alalım. 「Maden Al」 deyip 「Satın Al」 yeterli.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Henüz cevher türümüz yok. Araştırma sayfasında birkaç kez denersen açılabilir.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Maden hazır ama cevher seçilmedi. 「Kazıya Başla」 ile listeden birini seçelim.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Yer altına inmeden önce maden alalım. 「Maden Al」 de, tutara bakıp 「Satın Al」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Elimizde cevher türü yok, şimdilik maden alınmıyor. Araştırma sayfasında birkaç kez dene, cevher türü açılabilir.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bu havuz bende! Hadi 「Yetiştirmeye Başla」 ile balık seç, hemen başlayalım!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Balık yetiştirmek için havuz lazım! 「Balık Havuzu Al」 ve 「Satın Al」 de, başlayalım!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Henüz balık türü yok! Araştırma sayfasında birkaç kez dene, balık türü çıktı mı gerisi bende!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Havuz hazır bekliyor da balıklar daha gelmemiş. 「Yetiştirmeye Başla」 ile bir tür seç bakalım.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Havuz olmadan balık nerede yaşasın? 「Balık Havuzu Al」 de, fiyat hoşuna giderse 「Satın Al」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Balık türü yoksa havuz alıp anca su besleriz. Araştırma sayfasında birkaç kez dene, balık türü açılabilir.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik kalmış! Çabuk 「Kaynakları Gör」 ile tamamla, hemen başlasın!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tezgâh boş bekliyor! Hadi 「Tarif Seç」 de bir iş ver, oyalanma!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bu parti için 「{name}」 eksik kalmış. 「Kaynakları Gör」 ile bakalım, tamamlanınca kendi başlar.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Önce bir tarif belirleyelim. 「Tarif Seç」 de, sonra adım adım yaparız.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik görünüyor. 「Kaynakları Gör」 ile tamamla, malzeme gelince başlar.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Atölye tezgâhı tertemiz boş duruyor. 「Tarif Seç」 ile mamulü belirle, malzemeyi hazırlayalım.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Tarife 「{name}」 eksik kalmış. 「Kaynakları Gör」 ile tamamla da hemen işe koyulalım!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Hangi zanaatı öğrenmek istersin? 「Tarif Seç」 de, o tariften başlayalım!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Oo, 「{name}」 bugün düşmüş. Satacaksan 「Sat」 de, adetle tutara kendin göz at.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Haha, 「{name}」 bugün fırlamış! Çıkaracaksan 「Sat」 de, kaç adet satacağın sana kalmış.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Şey, 「{name}」 bugün biraz ucuzlamış. Satmak istersen 「Sat」 deyip adet ve tutara bakabilirsin.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 bugün pahalanmış, az önce kontrol ettim. Satacaksan 「Sat」 demen yeterli.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Ay, Araştırma Puanı dolmuş! Hemen 「Araştırma」da 「Bir Kez Araştır」 de, belki yeni tarif çıkar!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Hım, bir araştırmaya puan yetiyor. 「Araştırma」 sekmesinde 「Bir Kez Araştır」 de.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Hey, daha tezgâhı açamadık! Aşağıda 「Ticaret Koşulları」na bak, eksikler tamam oldu mu şahane pazarlık ederiz!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Kervan daha toplanmadı! Aşağıda 「Sefer koşulları」na bak, eksikler tamam oldu mu hemen yola çıkarız!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Ticaret daha açılmadı ama acele yok, mallara göz atabilirsin. Aşağıda 「Ticaret Koşulları」na bak, tamamlayıp gel.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Kervan henüz hazır değil, aceleye gerek yok. Aşağıda 「Sefer koşulları」na bak, tamam olunca yola çıkarız.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Siparişini çoktan saydım, tek eksik yok! Ne dikiliyorsun öyle, hadi 「Teslim Et」!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Yeni sipariş ortada işte. Adede bak, alacaksan 「Kabul Et」; bana bakıp durma ya!',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Şimdilik sipariş yok. Tezgâh önünde boş dikilme, yenisi gelince buraya düşer zaten.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Bu siparişin malları hazır. 「Teslim Et」 de, verdiğin sözü gönül rahatlığıyla tutmuş ol.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Yanıt bekleyen yeni bir sipariş var. Adetle ödüle rahatça bak, içine sinerse 「Kabul Et」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Şimdilik yeni sipariş gelmemiş. Acele etme, geldiğinde burada görünür, o zaman bakarsın.',
      },
    },
  },
};

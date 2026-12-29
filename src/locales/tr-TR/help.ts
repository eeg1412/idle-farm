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
      buy: '「{purchase}」, 「Yer seç」, ardından 「Yerleştir」.',
      // 用途：机器人·任务需要再建一座设施时的购置引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      buyMore: 'Ek tesis gerekli. 「{purchase}」, 「Yer seç」, 「Yerleştir」.',
      // 用途：机器人·任务需要再添田地或工位时的扩建引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      addMore: 'Eklenecek: {what}. 「{purchase}」, 「Yer seç」, 「Yerleştir」.',
      // 用途：机器人·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      funds: 'Altın yetersiz. Depoda 「Sat」. Altın yetince dönüp 「{purchase}」.',
      // 用途：机器人·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeFunds: 'Yükseltme için Altın yetersiz. Depoda 「Sat」, Altın yetince 「Toplu Yönetim」.',
      // 用途：机器人·空位排产引导（指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: '{slot} için 「{button}」 ile 「{name}」 seç.',
      // 用途：机器人·空位排产引导（页面情境提示，未指定品种）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      emptyUnnamed: '{slot} boş. 「{button}」 ile bir tür seç.',
      // 用途：机器人·目标品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
      locked: '「{name}」 kilitli. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca üretime dön.',
      // 用途：机器人·目标品种生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: '「{name}」 üretimde. Süre sonunda depoya girer.',
      // 用途：机器人·目标品种已排产待开工｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: '「{name}」 planlandı. Parti bitince otomatik depolanır.',
      // 用途：机器人·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: '{slot} için 「{name}」 üretiminde 「{item}」 eksik. 「Kaynakları Gör」 ile sorgula.',
      // 用途：机器人·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile sorgula.',
      // 用途：机器人·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: '{slot} beklemede. 「Tarif Seç」 ile üretimi başlat.',
      // 用途：机器人·升级任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgrade: 'Hedef {target}. seviye {place}. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      // 用途：机器人·有设施可升级时的提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      upgradeReady: '{place} hazır. 「Toplu Yönetim」de seç, 「Yükselt」 ile iki kez onayla.',
    },
    tasks: {
      female: {
        // 用途：任务管理员露斐·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」, sonra 「Yer seç」 de. Seçince 「Yerleştir」!',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir tane daha! 「{purchase}」, 「Yer seç」, sonra 「Yerleştir」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: '{what} ekleyelim! 「{purchase}」, 「Yer seç」, 「Yerleştir」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın az. Depoda mal 「Sat」, yetince 「{purchase}」 de.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın eksik. Depoda mal 「Sat」, 「Toplu Yönetim」e dön.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 ile 「{name}」 seçelim.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırmada 「Bir Kez Araştır」 de, açılınca dön.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 üretimde! Süre dolunca ürün depoya girer.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 planlandı! Bitince kendiliğinden depoya girer.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{name}」 yapmaya 「{item}」 lazım. 「Kaynakları Gör」e bak.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile bakalım.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} {target}. seviye olsun! 「Toplu Yönetim」de 「Yükselt」, sonra yine 「Yükselt」 de.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} hazır! 「Toplu Yönetim」de seç, 「Yükselt」, yine 「Yükselt」 de.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」 ile başla. 「Yer seç」, kontrol edip 「Yerleştir」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir tane daha ekle. 「{purchase}」, 「Yer seç」 ve 「Yerleştir」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: '{what} ekle. 「{purchase}」, 「Yer seç」, ardından 「Yerleştir」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın yetmiyor. Depoda ürün 「Sat」, yetince 「{purchase}」 de.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın eksik. Depoda ürün 「Sat」, yetince 「Toplu Yönetim」e dön.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 deyip 「{name}」 seçmen yeter.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırmada 「Bir Kez Araştır」 de, açılınca planla.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 üretimi başladı. Süre dolunca depoya girer.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 planlandı. Bu parti bitince otomatik depolanır.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{name}」 üretiminde 「{item}」 eksik. 「Kaynakları Gör」e bak.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」e bak.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} {target}. seviye olmalı. 「Toplu Yönetim」de 「Yükselt」, yine 「Yükselt」 de.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} hazır. 「Toplu Yönetim」de seçip 「Yükselt」, yine 「Yükselt」 de.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tarla ekleyelim. 「{purchase}」, 「Yer seç」, sonra 「Yerleştir」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın az. Depodan ürün 「Sat」, yetince 「{purchase}」 de.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın eksik. Depodan ürün 「Sat」, sonra 「Toplu Yönetim」e dön.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 de, 「{name}」 ekelim.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tohumu yok. Araştırmada 「Bir Kez Araştır」 diyelim.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor. Süre dolunca hasat depoya gider.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçtik. Olgunlaşınca kendiliğinden depoya girer.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Tarlayı {target}. seviyeye çıkaralım. 「Toplu Yönetim」de 「Yükselt」 de, sonra yine 「Yükselt」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Tarla hazır. 「Toplu Yönetim」de seç, 「Yükselt」, yine 「Yükselt」 de.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」, 「Yer seç」 de. İyi bak, sonra 「Yerleştir」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para eksik. Depodan ürün 「Sat」, yetince 「{purchase}」 de.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Para az. Depodan ürün 「Sat」, yetince 「Toplu Yönetim」e dön.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 de, 「{name}」 ekiver.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tohumu yok. Araştırmada 「Bir Kez Araştır」 de, çıkarsa ek.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor. Süre dolunca hasat depoya gider, ne rahat!',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçildi, olgunlaşınca depoya gider. Ne rahat!',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Tarla {target}. seviye olmalı. 「Toplu Yönetim」de seçip 「Yükselt」 de, yine 「Yükselt」 de.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '「Toplu Yönetim」de tarlayı seç, 「Yükselt」 de. Tutar uyarsa yine 「Yükselt」 de.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Hadi 「{purchase}」 de! Şimdi 「Yer seç」 ve 「Yerleştir」!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir ağıl daha! 「{purchase}」, 「Yer seç」, sonra 「Yerleştir」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın az! Depoda ürün 「Sat」, yetince 「{purchase}」 de!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın eksik! Depodan 「Sat」, yetince 「Toplu Yönetim」e koş!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」! Hadi 「{name}」 yetiştirelim!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 için Araştırmada 「Bir Kez Araştır」 de! Çıkar mı dersin?',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 yetişiyor! Süre dolunca ürün depoya gider!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçtik! Ben bakarım, büyüyünce ürün alırız!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ağıl {target}. seviye olsun! 「Toplu Yönetim」de 「Yükselt」 de, bir daha 「Yükselt」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ağıl hazır! 「Toplu Yönetim」de seç. 「Yükselt」, yine 「Yükselt」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」 deyip 「Yer seç」. Hoşuna gittiyse 「Yerleştir」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir tane daha kuralım. 「{purchase}」, 「Yer seç」 ve 「Yerleştir」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın az. Depodan ürün 「Sat」, yetince 「{purchase}」 dersin.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Para az. Depodan ürün 「Sat」, yetince 「Toplu Yönetim」e uğra.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{name}」 iyi olur. 「{button}」 ile seçiver.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırmada 「Bir Kez Araştır」 de, açılırsa bakarız.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 yetişiyor. Süre dolunca ürün depoya girer.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 bakımını üstlendim, sen rahatça bekle.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Ağılı {target}. seviyeye alalım. 「Toplu Yönetim」de 「Yükselt」 de, ardından yine 「Yükselt」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ağıl hazır. 「Toplu Yönetim」de seç, 「Yükselt」, yine 「Yükselt」 de.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」, 「Yer seç」 ve 「Yerleştir」 de, gerisi bende!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir havuz daha! 「{purchase}」, 「Yer seç」 ve 「Yerleştir」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın az! Depoda mal 「Sat」, yetince 「{purchase}」 de!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Para eksik! Depodan 「Sat」, yetince 「Toplu Yönetim」e dön!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{name}」 iyi! 「{button}」 ile seç!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırmada 「Bir Kez Araştır」 de. Açılırsa iş bende!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 bende! Süre dolunca balık depoya girer.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçtik! Ben bakarım, sen avı bekle!',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Havuzu {target}. seviyeye çıkar! 「Toplu Yönetim」de 「Yükselt」 de, sonra yine 「Yükselt」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Havuz hazır! 「Toplu Yönetim」de seç, 「Yükselt」, yine 「Yükselt」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」 de. 「Yer seç」, beğendin mi 「Yerleştir」!',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir havuz daha! 「{purchase}」, 「Yer seç」, ardından 「Yerleştir」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Cep boş. Depoda mal 「Sat」, yetince 「{purchase}」 de.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Cep boş. Depoda mal 「Sat」, sonra 「Toplu Yönetim」e uğra.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{name}」 nasıl? 「{button}」 ile seçiver.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Olta yetmez, Araştırmada 「Bir Kez Araştır」 de!',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 acele etmez. Süre dolunca balık depoya girer.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçtik. Sen dinlen, ağı ben çekerim!',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Havuz {target}. seviyeye çıksın. 「Toplu Yönetim」de 「Yükselt」 de, bir daha 「Yükselt」 de.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Havuz hazır! 「Toplu Yönetim」de seç, 「Yükselt」, bir daha 「Yükselt」!',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…「{purchase}」 de. 「Yer seç」, sonra 「Yerleştir」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Bir tane daha açalım. 「{purchase}」, 「Yer seç」, 「Yerleştir」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın eksik… Depoda ürün 「Sat」, yetince 「{purchase}」 de.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın yetmiyor. Depodan ürün 「Sat」, 「Toplu Yönetim」e dön.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 de… 「{name}」 seçmen yeter.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırmada 「Bir Kez Araştır」 de.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 çıkarıyorum. Süre dolunca cevher depoya gider.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '…「{name}」 seçtik. Çıkarınca depoya gider.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Maden {target}. seviye olmalı. 「Toplu Yönetim」de 「Yükselt」, yine 「Yükselt」 de.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Maden hazır. 「Toplu Yönetim」de seç. 「Yükselt」, yine 「Yükselt」 de.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '「{purchase}」 deyip 「Yer seç」. Kontrol et, sonra 「Yerleştir」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir maden daha aç. 「{purchase}」, 「Yer seç」, sonra 「Yerleştir」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın yetmiyor. Depoda mal 「Sat」, yetince 「{purchase}」 de.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın eksik. Depodan 「Sat」, yetince 「Toplu Yönetim」e dön.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 ile 「{name}」 seç, kazıya başlayalım.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırmada 「Bir Kez Araştır」 de, açılınca dön.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 çıkarıyoruz. Süre dolunca cevher depoya girer.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Cevher belli, 「{name}」 çıkaracağız. Bitince depoya girer.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Madeni {target}. seviyeye çıkar. 「Toplu Yönetim」de 「Yükselt」 de, 「Yükselt」 ile onayla.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '「Toplu Yönetim」de madeni seç, 「Yükselt」 de. Tutarı kontrol et, yine 「Yükselt」 de.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tezgâh ekle! 「{purchase}」, 「Yer seç」, sonra 「Yerleştir」!',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para az! Depoda mal 「Sat」, yetince 「{purchase}」 de!',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Para eksik! Depodan 「Sat」, yetince 「Toplu Yönetim」e koş!',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 ile 「{name}」 seç, hazırlanalım!',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli! Araştırmada 「Bir Kez Araştır」 de!',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 üretimde! Süre dolunca ürün depoya girer.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçtik! Malzeme yetince iş başlar, ürün depoya gider.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik! 「Kaynakları Gör」 ile bul, 「{name}」 yap.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 bul, işe girişelim! 「Kaynakları Gör」e bak.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş yatıyor! Hadi 「Tarif Seç」 de!',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} {target}. seviye olsun! 「Toplu Yönetim」de 「Yükselt」, yine 「Yükselt」!',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} hazır! 「Toplu Yönetim」de seç, 「Yükselt」 de, bir kez daha 「Yükselt」!',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tezgâh ekleyelim. 「{purchase}」, 「Yer seç」 ve 「Yerleştir」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın az. Depodan mal 「Sat」, yetince 「{purchase}」 dersin.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın eksik. Depodan 「Sat」, yetince 「Toplu Yönetim」e dön.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 ile 「{name}」 seçelim.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifi yok. Araştırmada 「Bir Kez Araştır」 diyelim.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 hazırlanıyor. Süre dolunca ürün depoya girer.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçtik. Malzeme yetince iş başlar, ürün depoya gider.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{name}」 yapmaya 「{item}」 lazım. 「Kaynakları Gör」e bakalım.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」e bakalım.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş. 「Tarif Seç」 de, malzemeyi hazırlayalım.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} {target}. seviyeye çıksın. 「Toplu Yönetim」de 「Yükselt」 de, ardından yine 「Yükselt」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} hazır. 「Toplu Yönetim」de seç, 「Yükselt」, yine 「Yükselt」 de.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tezgâh ekle. 「{purchase}」, 「Yer seç」, ardından 「Yerleştir」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın eksik. Depoda ürün 「Sat」, yetince 「{purchase}」 de.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın az. Depodan ürün 「Sat」, yetince 「Toplu Yönetim」e dön.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{button}」 de, 「{name}」 tarifini seç.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifi yok. Araştırmada 「Bir Kez Araştır」 de.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 yapıyorum, kirletme. Bitince mamul depoya girer.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçildi. Malzeme yetince iş başlar, mamul depoya gider.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」e bakıp hazırla.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş. 「Tarif Seç」 ile ne yapacağımızı belirle.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} {target}. seviye olmalı. 「Toplu Yönetim」de 「Yükselt」 de, 「Yükselt」 ile onayla.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} hazır. 「Toplu Yönetim」de seçip 「Yükselt」, yine 「Yükselt」 de.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tezgâh lazım! 「{purchase}」, 「Yer seç」 de, bakıp 「Yerleştir」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para az. Depodan mal 「Sat」, yetince 「{purchase}」 de.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Para yetmez. Depodan 「Sat」, yetince 「Toplu Yönetim」e dön.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 yapmayı mı öğreneceksin? {slot} için 「{button}」 ile seç.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifi yok. Araştırmada 「Bir Kez Araştır」 de, çıkarsa yaparız.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 sürüyor, sabret. Süre dolunca depoya girer.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçtik! Malzeme yetince iş başlar, mamul depoya gider.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 bul, işe koyulalım! 「Kaynakları Gör」e bak.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş. Hangi işi öğrenmek istersin? 「Tarif Seç」 de.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{place} {target}. seviyeye çıksın! 「Toplu Yönetim」de 「Yükselt」 de, bir daha 「Yükselt」 de.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} hazır! 「Toplu Yönetim」de seç, 「Yükselt」 ile açıp 「Yükselt」 ile onayla.',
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
      here: '「Bir Kez Araştır」 ile {what} açılabilir.',
      // 用途：机器人·在其他页时的研究操作分句｜上限：单句建议全角 33 以内（管理员气泡）
      away: 'Araştırma sayfasında 「Bir Kez Araştır」 ile {what} açılabilir.',
      // 用途：机器人·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      points: 'Araştırma Puanı eksik. Görev tamamla veya sipariş teslim et.',
    },
    female: {
      // 用途：女管理员·在研究页时的研究操作分句｜上限：单句建议全角 26 以内（管理员气泡）
      here: '「Bir Kez Araştır」 de, belki {what} açılır!',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Bir Kez Araştır」 ile {what} açılabilir.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: '「Araştırma」da dene, belki {what} açılır.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Araştırma Puanı az. Görev yap ya da sipariş teslim et.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: '「Bir Kez Araştır」 ile {what} açılabilir.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Bir Kez Araştır」 de, {what} açılabilir.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: '「Araştırma」da denersen {what} açılabilir.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Araştırma Puanı eksik. Görev yap veya sipariş teslim et.',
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
      firstChallenge: "「Meydan Okuma」 hazırsa 「Teslim Et」. Kabul edilmediyse 「Hemen Teslim Et」.",
      // 用途：机器人·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Sefer kapalı. Bu tur ham madde ve ara ürün çeşidi {count}. Hedef 10.",
      // 用途：机器人·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Rota seç. 「Otomatik yükle」 ve 「Yola çık」. Dönüşte 「Ödülleri al」.",
      // 用途：机器人·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Ticaret kilitli. 「Satın Al」 sekmesindeki 「Ticaret Koşulları」 bölümünü inceleyin.",
      // 用途：机器人·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "「Satın Al」 altında 「Alışı Onayla」 ya da 「Sat」 altında 「Satışı Onayla」 düğmesine basın.",
      // 用途：机器人·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Piyasa kilitli. Bu tur gereken toplam üretim değeri: {value}.",
      // 用途：机器人·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "「Piyasa」 içindeki 「Yükselen」 sekmesinden bir ürün satın.",
      // 用途：机器人·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Karakter seç. 「Hediye Ver」. Hediye seçip tekrar 「Hediye Ver」.",
      // 用途：机器人·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık hazır. İlgili profilde 「Karşılığı Al」 komutunu kullan.",
      // 用途：机器人·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Karşılık yok. Hediyenin ertesi günü kontrol et.",
      // 用途：机器人·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "100 Zaman Kapsülü gerekli. Kaynaklar: karşılıklar, balonlu sandıklar, görevler.",
      // 用途：机器人·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Üretim sırasında altta 「Hızlandır」 düğmesine basın. Miktarı seçin ve 「Hızlandır」 düğmesine basın.",
      // 用途：机器人·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada rastgele balonlu sandıklar belirir. Almak için dokunun.",
      // 用途：机器人·「解锁乡村面包」任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: '「Paketli Köy Ekmeği」 için 「Bir Kez Araştır」 komutunu kullan.',
      // 用途：机器人·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Mal tamsa 「Hemen Teslim Et」. Eksikse 「Kabul Et」, tamamlanınca 「Teslim Et」.',
      // 用途：机器人·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Sipariş sayacı başlamadı. Önce bir parti ürün üretip depoya al.',
      // 用途：机器人·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sipariş yok. {minutes} dakika sonra kontrol et.',
      // 用途：机器人·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: '{minutes} dakika sonra kontrol et. {next}',
      // 用途：机器人·等待下一单，先说前往页面再接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: '{minutes} dakika sonra kontrol et. Önce 「{place}」 sayfasına git. {next}',
      // 用途：机器人·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Teslime hazır sipariş var. Siparişi aç ve 「Teslim Et」.',
      // 用途：机器人·已接订单尚缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Sipariş için {left} adet 「{item}」 eksik. Stok tamamlanınca 「Teslim Et」.',
      // 用途：机器人·面包配方暂不能解锁｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadLack: '「{name}」 şimdilik açılamıyor.',
      // 用途：机器人·面包配方研究所需普通研发点不足时追加的分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLackPoints: 'Araştırma Puanı eksik. Görev tamamla veya sipariş teslim et.',
      // 用途：机器人·首次出售任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: '「Sat」 komutunu seç. Miktarı belirle. 「Satışı Onayla」.',
      // 用途：机器人·解锁甘蔗任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: '「Bir Kez Araştır」. 「Paketli Köy Ekmeği」 sonrası 「Şeker Kamışı」.',
      // 用途：机器人·首次换种任务（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: '「Araştırma」da 「Şeker Kamışı」 aç. Tarlada 「Tohum Ek」 veya 「Ekin Değiştir」.',
      // 用途：机器人·设置留存数量任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Bir ürünün ayrıntılarında 「Saklanan Stok」u seç. Sıfırdan büyük miktar girip 「Kaydet」.',
      // 用途：机器人·解锁3种商品配方任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Hedef 3 mamul tarifi. 「Bir Kez Araştır」 ile açılan her yeni mamul sayılır.',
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
      newFarmGate: 'Toplam üretim değeri yetersiz. Üretime devam et.',
      // 用途：机器人·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Getiriyi ve sıfırlanacakları kontrol et. Satış için 「Çiftliği Sat」, 「Satışı Onayla」.',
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
      orderPlan: "Kabulden sonra 「Sipariş Planı」na bakıp 「Planı Onayla」 de.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Meydan Okuma」 hazır mı? Kabul etmediysen 「Hemen Teslim Et」, ettiysen 「Teslim Et」 de!",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Sefer için bu tur 10 çeşit ham madde veya ara ürün üretelim. {count} oldu!",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Sefer」de yol seç, 「Otomatik yükle」, 「Yola çık」 de. Dönüşte 「Ödülleri al」!",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Tezgâh kapalı. 「Satın Al」da 「Ticaret Koşulları」na bak.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "「Satın Al」da 「Alışı Onayla」 ya da 「Sat」ta 「Satışı Onayla」 de!",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Bu tur üretim değeri {value} olunca depoda 「Piyasa」 açılır!",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Depoda 「Piyasa」yı aç. 「Yükselen」den stokta olanı sat!",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Kişi seçip 「Hediye Ver」 de. Seçince yine 「Hediye Ver」!",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık hazır! Verenin profilinde 「Karşılığı Al」 de.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Hediye verdiysen ertesi gün karşılık var mı diye bak!",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "Zaman Kapsülün 100’den az. Karşılık, balonlu sandık ve görevlerle biriktir!",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Hat çalışırken altta 「Hızlandır」 de, adet seçip yine 「Hızlandır」 de.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada balonlu sandık görünce dokunup al!",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: '「Bir Kez Araştır」 ile 「Paketli Köy Ekmeği」 öğrenip pişirelim!',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Hazırsa 「Hemen Teslim Et」! Eksikse 「Kabul Et」, tamamlayınca 「Teslim Et」 de.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Atölyede mamul yapalım, depoya girince siparişe bakalım.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: '{minutes} dakika sonra yeni sipariş var mı diye bakalım!',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: '{minutes} dakika sonra siparişe bakalım. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: '{minutes} dk sonra siparişe bak. Önce 「{place}」 sayfasına! {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Malların hepsi tamam! O siparişi açıp hemen 「Teslim Et」 de!',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: '{left} adet 「{item}」 eksik. Tamamlayınca 「Teslim Et」 de!',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 henüz açılmıyor.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Mal seçip 「Sat」 de. Adedi seç, 「Satışı Onayla」 de!',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: '「Bir Kez Araştır」 de! 「Paketli Köy Ekmeği」 sonrası 「Şeker Kamışı」!',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: '「Araştırma」da 「Şeker Kamışı」 aç. Tarlada 「Ekin Değiştir」 veya 「Tohum Ek」 de.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Ayrıntılarda 「Saklanan Stok」a pozitif sayı gir, 「Kaydet」 de!',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: '3 mamul tarifi lazım! 「Bir Kez Araştır」 diyelim.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Henüz 3 mamul tarifimiz yok.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: '「Araştırma」da 「Bir Kez Araştır」 de. 20 çeşit açalım!',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: '{branch} türleri henüz açılmadı.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: 'Henüz {branch} işleme tarifi açılmamış.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Karma mamul tarifimiz henüz yok.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Henüz {what} yok, şimdilik 「{purchase}」 olmuyor.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Görev için toplam üretim değeri az. Üretime devam edelim.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Getiri ve sıfırlanacaklara bak. Eminsen 「Çiftliği Sat」, 「Satışı Onayla」 de.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Devir için önce 「Görevler」deki ana görevleri bitirelim.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: '「İyileştirmeler」de son seviyede olmayanı seç. İleri Araştırma Puanı yeterse 「Yükselt」 de!',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: '「İyileştirmeler」de 「Vardiya Süresi」ni seç. İleri Araştırma Puanı yeterse 「Yükselt」 de.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı alıp 「İyileştirmeler」de yükseltme yapalım!',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı alıp 「İyileştirmeler」de 「Vardiya Süresi」ni uzatalım.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Kabulden sonra 「Sipariş Planı」nı incele, 「Planı Onayla」 de.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Meydan Okuma」 hazırsa kabul ettiğine 「Teslim Et」, etmediğine 「Hemen Teslim Et」 de.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Bu tur {count} çeşit ham madde ve ara ürün ürettik. Sefer için 10 çeşit gerek.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "Rota seç, 「Otomatik yükle」 ve 「Yola çık」 de. Dönüşte 「Ödülleri al」 de.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Dükkân kapalı. 「Satın Al」da 「Ticaret Koşulları」na bakalım.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Tüccarda 「Alışı Onayla」 ya da 「Satışı Onayla」 demen yeter.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Bu tur üretim değeri {value} olunca depoda 「Piyasa」 açılır.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Depoda 「Piyasa」yı açıp 「Yükselen」den stokta olanı sat.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "Kişi seç, 「Hediye Ver」 de. Hediyeyi seçip yine 「Hediye Ver」 de.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık hazır. Kişinin profilini açıp 「Karşılığı Al」 de.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Hediye verdiğin günün ertesinde karşılık var mı diye bak.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "100 Zaman Kapsülün yok. Karşılık ve balonlu sandıklarla biriktir.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Hat çalışırken altta 「Hızlandır」 de. Miktar seçip yine 「Hızlandır」 de.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada balonlu sandık geçerse dokunup alabilirsin.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: '「Bir Kez Araştır」 ile 「Paketli Köy Ekmeği」 tarifini açıp pişirelim.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Mal tamsa 「Hemen Teslim Et」 de. Eksikse 「Kabul Et」, hazır olunca 「Teslim Et」 de.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Atölyede mamul yapalım. Depoya girince siparişe bakalım.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: '{minutes} dakika sonra yeni sipariş var mı diye bakalım.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: '{minutes} dakika sonra siparişleri kontrol edelim. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: '{minutes} dk sonra siparişe bak. Önce 「{place}」 sayfasına git. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Mal hazır. Siparişi açıp 「Teslim Et」 de.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: '{left} adet 「{item}」 eksik. Tamamlayınca 「Teslim Et」 de.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 şu an açılmıyor.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: '「Sat」 deyip adedi kontrol et, ardından 「Satışı Onayla」 de.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: '「Bir Kez Araştır」 de. 「Paketli Köy Ekmeği」 sonrasında 「Şeker Kamışı」 açılır.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: '「Araştırma」da 「Şeker Kamışı」 aç. Tarlaya dönüp 「Tohum Ek」 veya 「Ekin Değiştir」 de.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Ayrıntılarda 「Saklanan Stok」a pozitif sayı girip 「Kaydet」 de.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: '3 mamul tarifi açmalıyız. 「Bir Kez Araştır」 diyelim.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Henüz 3 mamul tarifimiz yok.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: '「Araştırma」da yeni ürün aç. Kataloğa 20 çeşit yeter.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: '{branch} için seçilecek tür yok.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: '{branch} işleme tarifimiz henüz eksik.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Henüz karma mamul tarifimiz yok.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Henüz {what} yok, şu an 「{purchase}」 yapamıyoruz.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Görev için toplam üretim değeri yetmiyor. Üretimi sürdürelim.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Getiri ve sıfırlanacaklara bak. Kararın kesinse 「Çiftliği Sat」, 「Satışı Onayla」 de.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Devir için önce 「Görevler」de ana görevleri bitirmeliyiz.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: '「İyileştirmeler」de son seviyede olmayanı seç. İleri Araştırma Puanına bakıp 「Yükselt」 de.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: '「İyileştirmeler」de 「Vardiya Süresi」ni seç. İleri Araştırma Puanı yetince 「Yükselt」 de.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı alırsın. Yetince 「İyileştirmeler」de birini yükselt.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı kazan. 「İyileştirmeler」de 「Vardiya Süresi」ni uzat.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: '「Paketli Köy Ekmeği」 nasıl yapılır? Hadi 「Bir Kez Araştır」!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: '「Bir Kez Araştır」 de! 「Paketli Köy Ekmeği」 sonrası 「Şeker Kamışı」 açılıyor!',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: '3 mamul tarifi lazım! 「Bir Kez Araştır」 de, ne çıkacak?',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'Merak ettin mi? 「İyileştirmeler」de birini seçip 「Yükselt」 de!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Uzatalım mı? 「İyileştirmeler」de 「Vardiya Süresi」ni seçip 「Yükselt」 de!',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Aa, 「{name}」 henüz açılmıyor!',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Daha 3 mamul tarifimiz yok!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Aa, {branch} için hiç tür açılmamış mı?',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '{branch} işleme tarifi henüz açılmadı!',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Karma mamul tarifi açılmamış!',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz {what} yokken 「{purchase}」 olmaz ki!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı gelir! Yetince 「İyileştirmeler」de yükselt!',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı alıp 「Vardiya Süresi」ni uzatabilirsin!',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Açıldı! 「{place}」 sayfasında üretelim, sonucu görelim!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Tür açıldı! 「{place}」 sayfasında 「{purchase}」 de, yer seç!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Önce 「Bir Kez Araştır」 ile 「Paketli Köy Ekmeği」 tarifini öğren.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Hım, 「Şeker Kamışı」, 「Paketli Köy Ekmeği」 sonrası açılır. 「Bir Kez Araştır」 de.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: '3 mamul tarifi gerek. 「Bir Kez Araştır」 de, kaç eksik bakalım.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: '「İyileştirmeler」de etkiyi ve fiyatı incele, birini seçip 「Yükselt」 de.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: '「İyileştirmeler」de 「Vardiya Süresi」ni seç, tutara bakıp 「Yükselt」 de.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: 'Hım, 「{name}」 şu an açılmıyor.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Mamul tarifleri henüz üçe ulaşmadı.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '{branch} için henüz tür açılmadı.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '{branch} işleme tarifimiz yok.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Karma mamul tarifimiz henüz yok.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '{what} henüz yok. 「{purchase}」 için beklemeliyiz.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı gelir. Yetince 「İyileştirmeler」de birini yükselt.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: '「Çiftliği Sat」 ile İleri Araştırma Puanı al. Yetince 「İyileştirmeler」de 「Vardiya Süresi」ni uzat.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Açılmış. 「{place}」 sayfasına dönüp üretime geçebilirsin.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Tür açıldı. 「{place}」 sayfasına dönüp 「{purchase}」 de.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: '「Sat」 de, adede bak, 「Satışı Onayla」 de. Teslim de sayılır!',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Ayrıntılarda 「Saklanan Stok」a pozitif sayı gir, 「Kaydet」 de!',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Mal 「Sat」! Altın yetince 「{place}」 sayfasında 「{button}」 de.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Tık, Altın tamam! 「{place}」 sayfasına dönüp 「{button}」 de.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: '「Sat」 de, adedi seçip 「Satışı Onayla」 de. Teslim de sayılır.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Ayrıntılarda 「Saklanan Stok」a pozitif sayı girip 「Kaydet」 de.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Önce mal 「Sat」. Altın yetince 「{place}」 sayfasında 「{button}」 de.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Saydım, Altın yeterli. 「{place}」 sayfasına dönüp 「{button}」 de.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Katalogda 20 çeşit yok. 「Araştırma」da 「Bir Kez Araştır」 de.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Görev için toplam üretim değeri az. Biraz daha üretelim.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Kazanca ve sıfırlanacaklara bak. Eminsen 「Çiftliği Sat」 ve 「Satışı Onayla」 de.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Önce 「Görevler」de ana görevleri bitirelim, sonra devri konuşuruz.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Kataloğa 20 çeşit yeter! 「Araştırma」da 「Bir Kez Araştır」 de!',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Görev için üretim değeri az! Biraz üretip satışı konuşalım.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Kazanca ve sıfırlanacaklara bakıp 「Çiftliği Sat」 ve 「Satışı Onayla」 diyelim mi?',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Satış mı? Önce 「Görevler」de ana görevleri bitirelim!',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Hazırsa 「Hemen Teslim Et」! Eksikse 「Kabul Et」, tamamlayınca 「Teslim Et」!',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Beklemekle mal gelmez! Mamul yap, depoya girince gel!',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Boş bekleme, {minutes} dakika sonra yeni sipariş var mı bak!',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: '{minutes} dk sonra siparişe bak. Önce şu iş! {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: '{minutes} dk sonra siparişe bak. Önce 「{place}」 sayfasına! {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Senin için saydım! {left} adet 「{item}」 eksik, unutma ha!',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Saydım, tek eksik yok! Hadi 「Teslim Et」 desene!',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Hazırsa 「Hemen Teslim Et」 de. Eksikse 「Kabul Et」, hazır olunca 「Teslim Et」 de.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Yalnız buğday var. 「Araştırma」da 「Şeker Kamışı」 aç. Dönüp 「Tohum Ek」 veya 「Ekin Değiştir」 de.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: '「Araştırma」da 「Şeker Kamışı」 aç. Boşsa 「Tohum Ek」, buğday varsa 「Ekin Değiştir」 de.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Henüz yetiştirecek bir minik açmadık!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz bakacak minik yok, ağıl biraz beklesin!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Henüz hayvan türü açmadık.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz açılan tür yok, ağıl için acele etmeyelim.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Daha balık türü açmadık!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Balık türü yok, havuz alamayız.',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Balık türü yok, beklemekle de gelmez!',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Balık türü yok, havuz biraz beklesin bakalım.',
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
          purchaseLocked: 'Cevher türü açılmadı. Henüz maden alamayız.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: '{branch} işleme tarifi eksik kalmış!' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: '{branch} işleme tarifini henüz öğrenmedik.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Karma mamul tarifini henüz açmadık.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Henüz karma mamul yapmayı öğrenmedik.' },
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
      female: 'Bu tür tamam! Diğerinde 「Yükselt」, yine 「Yükselt」 de.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Bu tür tamam. Diğerinde 「Yükselt」 de, tutara bakıp yine 「Yükselt」 de.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'İşleme tamam! Atölyede 「Yükselt」, yine 「Yükselt」 de!',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'İşleme tamam. Atölyede 「Yükselt」 de. Tutarı görüp 「Yükselt」 de.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Atölye tamam. İşlemehanede 「Yükselt」 de. Tutarı kontrol edip 「Yükselt」 de.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Atölye tamam. İşlemehanede 「Yükselt」, yine 「Yükselt」 de.',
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
      quality: 'Araştırma Puanı yeter! Hadi 「Bir Kez Araştır」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'İstersen 「Tümünü Araştır」 de!',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「İyileştirmeler」de 「{name}」 hazır! Etkiye bakıp 「Yükselt」 de.',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Araştırma Puanı yetiyor. 「Bir Kez Araştır」 de.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Daha fazlası için 「Tümünü Araştır」 de.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「İyileştirmeler」de 「{name}」 hazır. Tutara bakıp 「Yükselt」 de.',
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
      // 用途：机器人·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Ticaret özeti yüklendi. 「Hızlı İkmal」 kullanın veya her dükkanda 「Stok」 ve 「Pazarlama」 yükseltin.',
      // 用途：机器人·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Eğlence özeti yüklendi. İşletme Geliri burada; 「Gir」 ile salona geçin.',
      // 用途：机器人·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Ev özeti yüklendi. Günlük kapsül sınırı burada; 「Gir」 ile içeri geçin.',
    },
    female: {
      // 用途：女管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "Başarıların burada. Sıradaki hedefini acele etmeden seç.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Yakınlık ve Bugünkü Dilek burada. Birini seçip hediye ver ya da yönetici değiştir.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Buyur, Üretim Durumu, Stok Değeri ve Toplam Gelir burada.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Her satışın Zaman ve Üretim Değeri bilgilerini kaydettim.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Malzemeler, Kaynak ve Kullanım burada. Kilitli ürünlerde Araştırma Koşulları da var.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Karar vermeden İleri Araştırma Puanı tahminine ve Yeni Tur Ayarlarına bak lütfen.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ses ve Kayıt ayarlarını burada dilediğin gibi düzenle.',
      // 用途：蜜可·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: '「Hızlı İkmal」 ile rafları hemen doldur, dükkanlarda 「Stok」 ve 「Pazarlama」 yükselt!',
      // 用途：罗莎·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'Her salonun İşletme Geliri defterimde. 「Gir」 de, gelip benimle oyna.',
      // 用途：琪珂·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Evlerin ve günlük kapsül sınırı burada! 「Gir」 de, kapıyı ben açayım.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "İşte başarıların! Sırada hangisini kazanalım?",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Kimi tanıyalım? Yakınlık ve Bugünkü Dilek burada. Bir hediye ver ya da yönetici değiştir!',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Üretim Durumu, Stok Değeri ve Toplam Gelir burada! Ne yapalım?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Eski defterler mi? Satış Zamanı ve Üretim Değeri burada!',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Malzemeler, Kaynak, Kullanım… Hepsi burada! Kilitli ürüne dokun, Araştırma Koşulları da orada!',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'İleri Araştırma Puanı tahmini ve Yeni Tur Ayarları burada. Satışı konuşalım mı?',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ses mi ayarlıyoruz, Kayıt mı aktarıyoruz? İkisi de burada!',
      // 用途：克洛·商业页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      commerce: 'Hesaplar hazır. 「Hızlı İkmal」 ile ürün koy, dükkanlarda 「Stok」 ve 「Pazarlama」 yükselt.',
      // 用途：卢西·娱乐页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      entertainment: 'İşletme Geliri burada, tek sikke şaşmaz. Bir el için 「Gir」 demen yeter.',
      // 用途：诺恩·房屋页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      house: 'Evlerin ve günlük kapsül sınırı burada. İçeri bakmak için 「Gir」 de.',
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
    commerce: ['Hızlı İkmal', 'Stok', 'Pazarlama'],
    entertainment: ['İşletme Geliri'],
    house: ['kapsül sınırı'],
  },
  // 田地、畜牧、鱼塘、矿洞页存在空位时的页面情境提示，{slot} 为空位，{button} 为排产按钮。
  context: {
    field: {
      // 用途：莉芙·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} boş. 「{button}」 ile tohum seç, büyümesini izle.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş kalmasın! 「{button}」 de, tohum seç.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} boş! 「{button}」 de, sevdiğin türü seç!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş duruyor. 「{button}」 ile tür seçiver.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} boş! 「{button}」 ile balık seç, gerisi bende!',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Hey, {slot} balık bekliyor. 「{button}」 ile bir tür seç!',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} henüz boş duruyor… 「{button}」 ile cevher seçelim.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş. 「{button}」 ile cevher seç, kazıya başlayalım.',
    },
  },
  // 产线详情横幅的本线提示：详情只指当前这一条产线，句中不写序号。{button} 为排产按钮，{item} 为缺少的物品名。
  lineDetail: {
    robot: {
      // 用途：机器人·产线详情·本线空置待排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
      empty: 'Mevcut hat boş. 「{button}」 ile bir tür seç.',
      // 用途：机器人·产线详情·本线工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
      missing: 'Bu hat için 「{item}」 eksik. 「Kaynakları Gör」 ile sorgula.',
      // 用途：机器人·产线详情·本线工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      idle: 'Mevcut hat beklemede. 「Tarif Seç」 ile üretimi başlat.',
    },
    context: {
      field: {
        // 用途：莉芙·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Tarla boş. 「{button}」 ile tohum seç, büyümesini izle.',
        // 用途：芮可·产线详情·这块田空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Güzelim tarla boş kalmasın! 「{button}」 de, tohum seç.',
      },
      livestock: {
        // 用途：米绒·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Ağıl boş! 「{button}」 ile sevdiğin türü seç!',
        // 用途：塔珀·产线详情·这个养殖场空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Bu ağıl boş. 「{button}」 ile bir tür seçelim.',
      },
      fish: {
        // 用途：缇澜·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Havuz boş. 「{button}」 ile balık seç, gerisi bende!',
        // 用途：泊恩·产线详情·这口鱼塘空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Balıklar gelmemiş! 「{button}」 ile bir tür seç bakalım.',
      },
      mine: {
        // 用途：诺珥·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        female: 'Henüz kazıya başlamadık. 「{button}」 ile cevher seç.',
        // 用途：赛穆·产线详情·这座矿洞空置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        male: 'Kazı başlamadı. 「{button}」 ile cevher seç, başlayalım.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 eksik! 「Kaynakları Gör」 de, tamamlanınca başlarız!',
        // 用途：芮塔·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tezgâh boş! Çabuk 「Tarif Seç」 de, başlayalım!',
      },
      male: {
        // 用途：柯斐·产线详情·这个料坊位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 eksik. 「Kaynakları Gör」e bakıp bulalım.',
        // 用途：柯斐·产线详情·这个料坊位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ne yapalım? 「Tarif Seç」 de, malzemeleri sırayla hazırlarız.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 eksik. 「Kaynakları Gör」 ile bakıp hazırla.',
        // 用途：塞菈·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tezgâh boş. Önce 「Tarif Seç」 ile ne yapacağımızı belirle.',
      },
      male: {
        // 用途：诺铎·产线详情·这个工房位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{item}」 eksik! 「Kaynakları Gör」 ile bul, sonra başlayalım!',
        // 用途：诺铎·产线详情·这个工房位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tezgâh boş. Ne öğrenmek istersen 「Tarif Seç」 ile seç.',
      },
    },
  },
  // 夜班代工机器人在各角色页面的情境提示。
  robotCharacter: {
    // 用途：机器人·尚无田地／养殖场／鱼塘／矿洞时的购置提示，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
    purchase: '「{purchase}」, 「Yer seç」, ardından 「Yerleştir」.',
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
      pending: 'Sipariş bekliyor. Mal hazırsa 「Hemen Teslim Et」, değilse 「Kabul Et」.',
      // 用途：机器人·订单中心无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      none: 'Sipariş yok. Yeni siparişler burada görünür.',
    },
    commerce: {
      // 用途：机器人·商业页尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noShop: 'Açık dükkan bulunamadı. 「İnşa Et」 ile haritada bir dükkan kurun.',
      // 用途：机器人·商业页有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      restock: 'Boş dükkan ve depoda stok tespit edildi. 「Tüm Dükkanları Doldur」 kullanın.',
    },
    entertainment: {
      // 用途：机器人·娱乐页尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noBuilding: 'Eğlence yapısı bulunamadı. 「İnşa Et」 ile seçip yerleştirin.',
      // 用途：机器人·娱乐页娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
      running: 'Eğlence yapıları açık, gelir saatlik yatar. Oyun için 「Gir」 kullanın.',
    },
    house: {
      // 用途：机器人·房屋页尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
      noHouse: 'Ev bulunamadı. 「İnşa Et」 ile bir ev seçip yerleştirin.',
      // 用途：机器人·房屋页有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unqualified: 'Oturulmaz ev tespit edildi. 「Gir」 ile eksik koşulları tamamlayın.',
      // 用途：机器人·房屋页房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      unfurnished: 'Döşenmemiş oda var. Oda başı 2 farklı mobilya yeter; lambalar sayılmaz.',
      // 用途：机器人·房屋页全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
      ready: 'Tüm odalar döşendi. Şu an bekleyen işlem yok.',
    },
  },
  // 「全部产线」弹窗管理员横幅的情境提示（help）。none：六类合计没有产线；idle：有空闲产线且「智能排产」可用；
  // plan 用于「智能排产」弹窗、upgrade 用于「产线升级」弹窗。
  // 「」内文字与 harbor.build、production.manage.autoPlan、production.autoPlan.confirm、production.common.upgrade 逐字一致。
  lineOverview: {
    robot: {
      // 用途：夜班代工机器人·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Hat bulunamadı. Haritada 「İnşa et」 ile bir hat yerleştirin.',
      // 用途：夜班代工机器人·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Boş hat: {count}. Üretim atamak için 「Akıllı Plan」 kullanın.',
      // 用途：夜班代工机器人·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Kapsamı seçin. Değişiklikleri inceleyip 「Uygula」 düğmesine basın.',
      // 用途：夜班代工机器人·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Kaydırıcıyla altını belirleyin, ardından 「Yükselt」 düğmesine basın.',
    },
    female: {
      // 用途：瑟菈·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Henüz hattımız yok. Haritada 「İnşa et」 ile bir tane ekler misin?',
      // 用途：瑟菈·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: '{count} hattımız hâlâ boş duruyor. Lütfen 「Akıllı Plan」 ile iş ver.',
      // 用途：瑟菈·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Lütfen kapsamı seç, değişikliklere göz at, sonra 「Uygula」 de.',
      // 用途：瑟菈·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Çubuğu kaydır, ne kadar altın ayıracağını seç, sonra 「Yükselt」 de.',
    },
    male: {
      // 用途：斐洛·全部产线·六类合计没有产线，引导到大地图建造｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      none: 'Daha hattımız yok! Haritada 「İnşa et」 de, ilkini birlikte açalım!',
      // 用途：斐洛·全部产线·有空闲产线，count 为六类空闲产线合计（传入前已缩写，可能为 1）｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      idle: 'Baksana, {count} hat boş duruyor! 「Akıllı Plan」 de, işleri dizelim!',
      // 用途：斐洛·「智能排产」弹窗，引导选范围、看改动后执行｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      plan: 'Gel gel, önce kapsamı seç! Değişiklikler hoşuna gittiyse 「Uygula」 de!',
      // 用途：斐洛·「产线升级」弹窗，引导用进度条定投入金币后升级｜上限：多行，单段建议全角 33／半角 60 以内（管理员气泡）
      upgrade: 'Ne kadar altın harcayalım? Çubuğu kaydır, 「Yükselt」 de, tamamdır!',
    },
  },
  // 「存档管理」弹窗的庄园管理员横幅。「」内文字与 cloudSave.action、cloudSave.code.title、management.settings.export 逐字一致。
  saveManager: {
    robot: {
      // 用途：夜班代工机器人·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Bulut kapalı. 「Bulutu Aç」 düğmesine, kodunuz varsa 「Kod Gir」 düğmesine basın.',
      // 用途：夜班代工机器人·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Bulut bu cihazda kapalı. 「Bulutu Aç」 aynı kayda yeniden bağlanır.',
      // 用途：夜班代工机器人·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Bulut etkin. Başka cihaz için 「Eşitleme Kodu」 bilgisini not edin.',
      // 用途：夜班代工机器人·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Bulut hatası. 「{button}」 düğmesine basın. Bu cihazdaki ilerleme sağlam.',
      // 用途：夜班代工机器人·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Cihaz değiştirmeden veya tarayıcıyı temizlemeden önce: 「Kaydı Dışa Aktar」.',
    },
    female: {
      // 用途：瑟菈·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: '「Bulutu Aç」 dersen başka cihazda da devam edersin. Kodun varsa lütfen 「Kod Gir」 de.',
      // 用途：瑟菈·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Bulut bu cihazda kapalı duruyor. 「Bulutu Aç」 dersen eski kaydın geri gelir.',
      // 用途：瑟菈·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Çiftlik buluta kendiliğinden kaydoluyor. 「Eşitleme Kodu」 bir yerde yazılı dursun.',
      // 用途：瑟菈·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Bulutta bir aksilik var. Lütfen 「{button}」 de, bu cihazdaki ilerlemen güvende.',
      // 用途：瑟菈·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Cihaz değiştirmeden ya da tarayıcıyı temizlemeden önce 「Kaydı Dışa Aktar」 de.',
    },
    male: {
      // 用途：斐洛·存档管理·云存档未开启，引导开启或输入已有同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      off: 'Baksana, 「Bulutu Aç」 de, her cihazda devam et! Kodun mu var? 「Kod Gir」!',
      // 用途：斐洛·存档管理·在本机关闭过云存档，引导重新开启接回原存档｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      paused: 'Bulut bu cihazda kapalı! 「Bulutu Aç」 de, eski kaydın hemen gelsin!',
      // 用途：斐洛·存档管理·云存档已开启，提醒抄下同步码｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      linked: 'Bulut her şeyi kaydediyor! 「Eşitleme Kodu」 yazılı dursun, yeni cihazda lazım olur!',
      // 用途：斐洛·存档管理·云存档出错，{button} 为分区内主按钮的文字，说明本机进度仍在｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      failed: 'Hoppala, bulut takıldı! 「{button}」 demeyi dene, bu cihazdaki ilerlemen güvende!',
      // 用途：斐洛·存档管理·不支持云存档的版本，引导导出备份｜上限：多行，单段建议全角 40／半角 80 以内（管理员气泡）
      local: 'Cihaz mı değişiyor, tarayıcı mı temizleniyor? Önce 「Kaydı Dışa Aktar」!',
    },
  },
  // 各角色在自己页面的情境提示（help）。none：尚无设施；locked：尚无设施且该类无已解锁品种；empty：有空位；
  // missing：工位缺料（{name} 为材料）；idle：工位闲置。
  character: {
    tasks: {
      // 用途：露斐·下一项任务提示，{name} 为任务名｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { next: 'Sırada 「{name}」 var. Bitirelim, sonra devam edelim!' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Sırada 「{name}」 var. Önce koşullara bakalım.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: '「Çiftliği Sat」ta İleri Araştırma Puanı tahminine bak, yeni turu düşünüp karar ver.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Yeni tur mu? 「Çiftliği Sat」ta İleri Araştırma Puanı tahminine bakalım, sonra konuşuruz!' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ağıl boş! 「Yetiştirmeye Başla」 de, bir minik seç!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Hadi bir ağıl ekle! 「Ağıl Al」, 「Yer seç」, 「Yerleştir」!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Minikler kilitli! Araştırmada belki hayvan türü açılır!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Ağıl boş. 「Yetiştirmeye Başla」 ile uygun bir hayvan seç.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Hayvanlara yer lazım. 「Ağıl Al」, 「Yer seç」 ve 「Yerleştir」 de.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Tür yok. Araştırmada dene, belki hayvan türü açılır.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Tarla boş. 「Tohum Ek」 ile ekin seç, büyümesini izle.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce bir tarla alalım. 「Tarla Al」, 「Yer seç」 ve 「Yerleştir」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「Tohum Ek」 de! Tohum toprağa düşmeden hasat olmaz.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce bir tarla! 「Tarla Al」, 「Yer seç」 de, bakıp 「Yerleştir」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Maden boş kalmış. 「Kazıya Başla」 ile cevher seçelim.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Önce maden al. 「Maden Al」, 「Yer seç」 ve 「Yerleştir」 de.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Cevher türü yok. Araştırmada denersen açılabilir.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Maden hazır. 「Kazıya Başla」 de, listeden cevher seç.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce maden al. 「Maden Al」, 「Yer seç」 de, bakıp 「Yerleştir」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Cevher türü yok, maden alamayız. 「Araştırma」da dene.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Havuz bende! 「Yetiştirmeye Başla」 ile balık seç!',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce havuz lazım! 「Balık Havuzu Al」, 「Yer seç」, 「Yerleştir」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Balık türü yok! 「Araştırma」da dene, açılınca bana bırak!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Havuz hazır, balık yok! 「Yetiştirmeye Başla」 ile bir tür seç.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce havuz lazım. 「Balık Havuzu Al」, 「Yer seç」, 「Yerleştir」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Havuz beklesin. 「Araştırma」da belki balık türü açılır.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik! 「Kaynakları Gör」e bak, bulunca başlayalım!',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tezgâh boş! Hemen 「Tarif Seç」 de!',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik. 「Kaynakları Gör」e bakıp bulalım.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '「Tarif Seç」 de. Sonra adım adım ilerleyelim.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik. 「Kaynakları Gör」 ile bakıp hazırla.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tezgâh boş. Önce 「Tarif Seç」 de, sonra malzemeyi hazırla.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik. 「Kaynakları Gör」 ile bul, işe koyulalım!',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ne öğrenmek istersin? 「Tarif Seç」 de, oradan başlayalım!',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 ucuzladı. 「Sat」 de, adede ve tutara bak.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 pahalandı! 「Sat」 de. Kaç adet, sen seç!',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Şey… 「{name}」 ucuzladı. 「Sat」 deyip adet ve tutara bak.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: 'Kontrol ettim, 「{name}」 pahalandı. 「Sat」 diyebilirsin.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Araştırma Puanı tam! 「Araştırma」da 「Bir Kez Araştır」 de!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Araştırma Puanı yetiyor. 「Araştırma」da 「Bir Kez Araştır」 de.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Henüz açmadım! 「Ticaret Koşulları」na bak, eksiği tamamla!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "「Sefer koşulları」na bak. Bu tur 10 çeşit ham madde veya ara ürün üret!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Daha açmadık. 「Ticaret Koşulları」na bak, sonra konuşuruz.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "「Sefer koşulları」na bak, kaç çeşit eksikmiş?",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Malı saydım, tek eksik yok! Hadi 「Teslim Et」 desene!',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Yeni sipariş! Hazırsa 「Hemen Teslim Et」, değilse 「Kabul Et」!',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sipariş yok. Dikilme, yeni sipariş gelince koyarım!',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Mallar hazır. 「Teslim Et」 de, sözümüzü tutalım.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Adede bak. Mal hazırsa 「Hemen Teslim Et」, değilse 「Kabul Et」 de.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Sipariş yok. Yenisi burada görünür, sonra yine bak.',
      },
    },
    commerce: {
      female: {
        // 用途：蜜可·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: 'Caddede dükkan yok! 「İnşa Et」 ile bir dükkan kur, hemen çıngırak çalayım!',
        // 用途：蜜可·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: 'Çın çın! Bir dükkan boşaldı! Hadi 「Tüm Dükkanları Doldur」 de!',
      },
      male: {
        // 用途：克洛·尚无已建商店｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noShop: 'Caddede henüz dükkan yok. 「İnşa Et」 ile ilkini kur ki ziyaretçi gelire dönsün.',
        // 用途：克洛·有空仓商店可补货｜上限：多行，单段建议全角 33 以内（管理员气泡）
        restock: 'Stoku biten dükkan var. Ziyaretçileri kaçırmamak için 「Tüm Dükkanları Doldur」 de.',
      },
    },
    entertainment: {
      female: {
        // 用途：罗莎·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Henüz eğlence salonumuz yok. 「İnşa Et」 ile bir tane kur, konukları tutayım.',
        // 用途：罗莎·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Konuklar gitmek istemiyor. Sen de 「Gir」 de, benimle bir el oyna nolur.',
      },
      male: {
        // 用途：卢西·尚无已建娱乐建筑｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noBuilding: 'Salon olmayınca kart karacak yer yok. 「İnşa Et」 ile ilkini açalım.',
        // 用途：卢西·娱乐建筑营业中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: 'Konuklar masaları doldurdu. 「Gir」 de bir el oynayalım; eline bakmam, söz.',
      },
    },
    house: {
      female: {
        // 用途：琪珂·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: 'Aa, hâlâ evin yok mu? 「İnşa Et」 ile bir tane seç, anahtarı vereyim!',
        // 用途：琪珂·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: 'Oturulmaz bir ev var! 「Gir」 de, eksikleri hemen tamamlayalım.',
        // 用途：琪珂·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: 'Hâlâ boş oda var! Oda başı iki farklı mobilya yeter, lambalar sayılmaz!',
        // 用途：琪珂·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Her oda döşendi! Hihi, dolaba saklanıp eve dönmeni bekleyeceğim.',
      },
      male: {
        // 用途：诺恩·尚无已摆放房屋｜上限：多行，单段建议全角 33 以内（管理员气泡）
        noHouse: 'Henüz evin yok, anahtarlarım boşa duruyor. 「İnşa Et」 ile bir tane seç.',
        // 用途：诺恩·有房屋未合格｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unqualified: 'Oturulmaz bir ev var. 「Gir」 de eksikleri tamamla, kapıda bekliyorum.',
        // 用途：诺恩·房屋都已合格，仍有房间没布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        unfurnished: 'Döşenmemiş oda var. Oda başı iki farklı mobilya yeter, lamba sayılmaz.',
        // 用途：诺恩·全部房屋都已布置好｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Her oda döşenmiş, laf edecek bir şey bulamadım. Rahatça otur.',
      },
    },
  },
};

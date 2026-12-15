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
        buy: 'Önce bir üretim yeri lazım. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：露斐·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir tane daha kuralım. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：露斐·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: '{what} daha ekleyelim. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：露斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Biraz Altın eksik. Depoda birkaç ürün 「Sat」, yeterince olunca 「{purchase}」.',
        // 用途：露斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye az kaldı. Depoda birkaç ürün 「Sat」, sonra 「Toplu Yönetim」den yükselt.',
        // 用途：露斐·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} uygun. 「{button}」 ile 「{name}」 seç.',
        // 用途：露斐·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca üretime al.',
        // 用途：露斐·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 hazırlanıyor. Süre bitip depoya girince göreve sayılır.',
        // 用途：露斐·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada. Malzeme tamamlanınca başlar, bitince depoya girer.',
        // 用途：露斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamla, 「{name}」 üretimi başlar.',
        // 用途：露斐·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamlayınca bu parti başlar.',
        // 用途：露斐·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bir {place}, {target}. seviyeye çıkmalı. 「Toplu Yönetim」de işaretle, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：露斐·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} yükselirse daha çok verir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
      male: {
        // 用途：任务管理员维诺·尚无生产位置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Üretim yeri yok. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：维诺·再建一座设施｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir yer daha ekle. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：维诺·再添田地或工位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        addMore: '{what} daha ekle. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：维诺·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para yetmiyor. Depodan biraz ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：维诺·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para yetmiyor. Depodan ürün 「Sat」, sonra 「Toplu Yönetim」den yükselt.',
        // 用途：维诺·空位排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{name}」. 「{button}」 ile seç.',
        // 用途：维诺·目标未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Önce 「{name}」 açılsın: Araştırma sayfasında 「Bir Kez Araştır」, çıkınca üretime dön.',
        // 用途：维诺·目标生产中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 üretiliyor. Parti bitip depoya girince göreve sayılır.',
        // 用途：维诺·目标已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 planlandı. Malzeme tamamlanınca başlar, ürün depoya girer.',
        // 用途：维诺·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamlayınca 「{name}」 başlar.',
        // 用途：维诺·工位缺料（未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamlanınca parti başlar.',
        // 用途：维诺·升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Bir {place}, {target}. seviye olmalı. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：维诺·有设施可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} yükseltilebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
    },
    field: {
      female: {
        // 用途：农田管理员莉芙·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir tarla daha açalım, daha çok ekelim. 「{purchase}」 ve fiyat uygunsa 「Satın Al」.',
        // 用途：莉芙·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Biraz Altın eksik. Depodan birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：莉芙·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye Altın lazım. Depodan birkaç ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：莉芙·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} boş kaldı. 「{button}」 ile 「{name}」 ekelim.',
        // 用途：莉芙·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tohumu yok. Araştırma sayfasında 「Bir Kez Araştır」, belki çıkar.',
        // 用途：莉芙·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor. Süre dolunca hasat kendiliğinden depoya girer.',
        // 用途：莉芙·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçildi. Girdiler hazır olunca başlar, hasat depoya girer.',
        // 用途：莉芙·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye bir tarla lazım. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：莉芙·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Birkaç tarla yükseltilebilir. Daha çok hasat için 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
      male: {
        // 用途：农田管理员芮可·购地引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir tarla ekle. 「{purchase}」, fiyatı kontrol et ve 「Satın Al」.',
        // 用途：芮可·购地金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para yetmiyor. Depodan birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：芮可·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Para yetmiyor. Depodan birkaç ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：芮可·空田播种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} boş, yazık. 「{button}」 ile 「{name}」 ek.',
        // 用途：芮可·作物未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tohumu yok. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca ek.',
        // 用途：芮可·作物生长中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor, dokunma. Süre sonunda depoya girer.',
        // 用途：芮可·作物已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada. Girdiler hazırsa başlar, hasat depoya girer.',
        // 用途：芮可·田地升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye tarla lazım. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：芮可·有田可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Tarlayı yükselt, daha çok biç. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
    },
    livestock: {
      female: {
        // 用途：畜牧管理员米绒·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir ağıl ekleyelim! 「{purchase}」 ve 「Satın Al」 ile bir minik seç!',
        // 用途：米绒·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir ağıl daha, bir sürü minik daha! 「{purchase}」 ve 「Satın Al」!',
        // 用途：米绒·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Eyvah, biraz Altın eksik! Depoda birkaç ürün 「Sat」, sonra 「{purchase}」!',
        // 用途：米绒·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye az kaldı! Depoda birkaç ürün 「Sat」 ve 「Toplu Yönetim」e dön!',
        // 用途：米绒·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} bomboş! 「{button}」 ile 「{name}」 getir!',
        // 用途：米绒·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 mi yetiştireceksin? Araştırma sayfasında 「Bir Kez Araştır」, çıkar onu!',
        // 用途：米绒·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 afiyetle yiyor! Süre dolunca ürün depoya girer!',
        // 用途：米绒·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 hazır! Girdiler gelince üretim başlar, ürün depoya girer!',
        // 用途：米绒·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye ağıl gerek! 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」!',
        // 用途：米绒·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ağıllar yükseltilebilir! 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」!',
      },
      male: {
        // 用途：畜牧管理员塔珀·购买养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Önce hayvanlara bir yer açalım. 「{purchase}」, uygunsa 「Satın Al」.',
        // 用途：塔珀·再建养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir ağıl daha yapalım, ferah olsun. 「{purchase}」, uygunsa 「Satın Al」.',
        // 用途：塔珀·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para biraz eksik. Depodan birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：塔珀·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye biraz para eksik. Depodan birkaç ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：塔珀·空栏安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} boş. 「{name}」 yetiştirelim mi? 「{button}」 ile seç.',
        // 用途：塔珀·品种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca yetiştir.',
        // 用途：塔珀·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 yetişiyor, acele yok. Süre dolunca ürün depoya girer.',
        // 用途：塔珀·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada. Girdiler tamamlanınca başlar, ürün depoya girer.',
        // 用途：塔珀·养殖场升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye ağıl lazım. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：塔珀·有养殖场可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Ağıllar daha çok verebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
    },
    fish: {
      female: {
        // 用途：渔场管理员缇澜·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Havuzu al, balıklar bende! 「{purchase}」, sonra 「Satın Al」!',
        // 用途：缇澜·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir havuz daha, ona da bakarım! 「{purchase}」 ve 「Satın Al」!',
        // 用途：缇澜·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para mı eksik? Depoda bir parti 「Sat」 ve dönüp 「{purchase}」!',
        // 用途：缇澜·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para mı eksik? Depoda bir parti 「Sat」 ve 「Toplu Yönetim」e dön!',
        // 用途：缇澜·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{name}」! 「{button}」 ile seç!',
        // 用途：缇澜·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca ben bakarım!',
        // 用途：缇澜·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor! Bu parti bende. Süre sonunda depoya girer.',
        // 用途：缇澜·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada! Girdiler hazırsa başlar, ürün depoya girer.',
        // 用途：缇澜·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye havuz gerek! 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」!',
        // 用途：缇澜·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Havuzlar yükseliyor! 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」!',
      },
      male: {
        // 用途：渔场管理员泊恩·购买鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Havuz yoksa balık nerede yaşasın? 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：泊恩·再建鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir havuz biraz dar. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：泊恩·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Cüzdan havuzdan sığ. Depodan birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：泊恩·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Cüzdan yükseltmeye yetmiyor. Depodan ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：泊恩·空塘安排养殖｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} bomboş. 「{name}」 koyalım, 「{button}」 yeter.',
        // 用途：泊恩·鱼种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 oltaya gelmez, kilitli. Araştırma sayfasında 「Bir Kez Araştır」, şansını dene.',
        // 用途：泊恩·养殖中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 büyüyor, acele ettirme. Süre sonunda depoya girer.',
        // 用途：泊恩·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada. Girdiler gelince başlar, ürünü bizim avlamamız gerekmez.',
        // 用途：泊恩·鱼塘升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye havuz gerek. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：泊恩·有鱼塘可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Havuzlar yükseltilebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
    },
    mine: {
      female: {
        // 用途：矿洞管理员诺珥·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: '…Önce maden al. 「{purchase}」, 「Satın Al」.',
        // 用途：诺珥·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: '…Bir maden daha aç. 「{purchase}」, 「Satın Al」.',
        // 用途：诺珥·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para eksik. …Depodan ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：诺珥·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para eksik. …Depodan ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：诺珥·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot}. 「{button}」 ile 「{name}」 seç.',
        // 用途：诺珥·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」… kilitli. Araştırma, 「Bir Kez Araştır」.',
        // 用途：诺珥·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 çıkarılıyor. Süre dolunca depoya girer.',
        // 用途：诺珥·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada. Girdiler hazırsa başlar, ürün depoya girer.',
        // 用途：诺珥·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye maden gerek. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：诺珥·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Madenler yükseltilebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
      male: {
        // 用途：矿洞管理员赛穆·购买矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Önce maden gerek. 「{purchase}」, tutarı kontrol et ve 「Satın Al」.',
        // 用途：赛穆·再开矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buyMore: 'Bir maden daha aç. 「{purchase}」, tutarı kontrol et ve 「Satın Al」.',
        // 用途：赛穆·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın yetmiyor. Depodan birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：赛穆·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Altın yetmiyor. Depodan birkaç ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：赛穆·空矿洞安排开采｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} kullanılsın. 「{button}」 ile 「{name}」 seç.',
        // 用途：赛穆·矿种未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kazılamaz. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca madene dön.',
        // 用途：赛穆·开采中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 çıkarılıyor, elleme. Süre dolunca ürün depoya girer.',
        // 用途：赛穆·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçildi. Girdiler hazırsa başlar, ürün depoya girer.',
        // 用途：赛穆·矿洞升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye maden gerek. 「Toplu Yönetim」de seç, 「Yükselt」, fiyata bak ve 「Yükselt」.',
        // 用途：赛穆·有矿洞可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Yükseltince daha çok cevher çıkar. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, fiyat uygunsa 「Yükselt」.',
      },
    },
    processing: {
      female: {
        // 用途：料坊管理员芮塔·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Tezgâh eksik. 「{purchase}」, 「Satın Al」, işe koyul.',
        // 用途：芮塔·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para eksik. Depodan bir parti 「Sat」, sonra 「{purchase}」.',
        // 用途：芮塔·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para eksik. Depodan bir parti 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：芮塔·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} için 「{name}」. 「{button}」 ile seç.',
        // 用途：芮塔·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 kilitli. Araştırma sayfasında 「Bir Kez Araştır」.',
        // 用途：芮塔·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 yapılıyor. Sürenin sonunda depoya girer.',
        // 用途：芮塔·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada. Malzeme gelince başlar, ürün depoya girer.',
        // 用途：芮塔·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik, 「{name}」 bekliyor. 「Kaynakları Gör」 ile tamamla.',
        // 用途：芮塔·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik. Üretimi başlatmak için 「Kaynakları Gör」.',
        // 用途：芮塔·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş. 「Tarif Seç」 ile bir tarif belirle.',
        // 用途：芮塔·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye {place} gerek. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：芮塔·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} yükseltilebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
      male: {
        // 用途：料坊管理员柯斐·增设料坊位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir parti daha için ek tezgâh gerek. 「{purchase}」, fiyat uygunsa 「Satın Al」.',
        // 用途：柯斐·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Tezgâha az kaldı. Depoda birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：柯斐·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye az kaldı. Depoda birkaç ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：柯斐·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Önce {slot} için 「{name}」 yapalım. 「{button}」 ile listeden seç.',
        // 用途：柯斐·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifi kilitli. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca geri dön.',
        // 用途：柯斐·加工中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 hazırlanıyor. Bu parti süre dolunca depoya girer.',
        // 用途：柯斐·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçildi. Malzeme tamamlanınca başlar, ürün depoya girer.',
        // 用途：柯斐·工位缺料（指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamlayınca 「{name}」 yapılır.',
        // 用途：柯斐·工位缺料（页面情境提示，未指定配方）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missingUnnamed: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile malzemeyi tamamlayınca parti başlar.',
        // 用途：柯斐·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} ne yapsın? 「Tarif Seç」, sonra malzemeyi hazırla.',
        // 用途：柯斐·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: 'Görev için {target}. seviye {place} gerek. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：柯斐·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} daha çok ürün verebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      },
    },
    refining: {
      female: {
        // 用途：工房管理员塞菈·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir atölye tezgâhı daha. 「{purchase}」, tutarı kontrol et ve 「Satın Al」.',
        // 用途：塞菈·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Altın yetmiyor. Depodan birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：塞菈·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye Altın yetmiyor. Depodan birkaç ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：塞菈·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '{slot} temiz. 「{name}」 yapalım, 「{button}」 ile seç.',
        // 用途：塞菈·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifi yok. Araştırma sayfasında 「Bir Kez Araştır」.',
        // 用途：塞菈·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 yapılıyor, elleme. Süre dolunca ürün depoya girer.',
        // 用途：塞菈·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 sırada. Girdiler gelince başlar, ürün depoya girer.',
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik. Üretimi başlatmak için 「Kaynakları Gör」.',
        // 用途：塞菈·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş. Ne yapacağını 「Tarif Seç」 ile belirle.',
        // 用途：塞菈·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye {place} gerek. 「Toplu Yönetim」de seç, 「Yükselt」, fiyata bak ve 「Yükselt」.',
        // 用途：塞菈·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: '{place} daha çok ürün verebilir. 「Toplu Yönetim」, 「Tümünü Seç」, 「Yükselt」, fiyata bak ve 「Yükselt」.',
      },
      male: {
        // 用途：工房管理员诺铎·增设工房位｜上限：多行，单段建议全角 33 以内（管理员气泡）
        buy: 'Bir parti daha için tezgâh ekle. 「{purchase}」, fiyata bak ve 「Satın Al」.',
        // 用途：诺铎·购置金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        funds: 'Para eksikse depodan birkaç ürün 「Sat」, sonra 「{purchase}」.',
        // 用途：诺铎·升级金币不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeFunds: 'Yükseltmeye para eksikse depodan ürün 「Sat」, sonra 「Toplu Yönetim」.',
        // 用途：诺铎·空工位选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '「{name}」 yapmayı göstereyim. {slot} için 「{button}」 ile listeden seç.',
        // 用途：诺铎·配方未研发｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '「{name}」 tarifi kilitli. Araştırma sayfasında 「Bir Kez Araştır」, çıkınca üret.',
        // 用途：诺铎·制作中｜上限：多行，单段建议全角 33 以内（管理员气泡）
        running: '「{name}」 daha pişmedi, bekle. Süre sonunda ürün depoya girer.',
        // 用途：诺铎·已排产｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: '「{name}」 seçildi. Malzeme hazır olunca başlar, ürün depoya girer.',
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '{slot} için 「{item}」 eksik. 「Kaynakları Gör」 ile tamamlayınca üretim başlar.',
        // 用途：诺铎·工位未选配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: '{slot} boş. Ne öğrenmek istersin? 「Tarif Seç」 ile belirle.',
        // 用途：诺铎·工位升级任务｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgrade: '{target}. seviye {place} gerek. 「Toplu Yönetim」de seç, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
        // 用途：诺铎·有工位可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
        upgradeReady: 'Aynı ustalıkla daha çok ürün. 「Toplu Yönetim」de {place} için 「Tümünü Seç」, 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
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
      here: 'Burada birkaç kez 「Bir Kez Araştır」, şansla {what} açılabilir.',
      // 用途：女管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: 'Birkaç kez 「Bir Kez Araştır」, şansla {what} açılabilir.',
      // 用途：女管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Araştırma sayfasında birkaç kez araştır, şansla {what} açılabilir.',
      // 用途：女管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Araştırma Puanı yetmiyor, önce sipariş teslim et.',
    },
    male: {
      // 用途：男管理员·在研究页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      here: 'Birkaç kez 「Bir Kez Araştır」, bir ihtimal {what} açılabilir.',
      // 用途：男管理员·任务页引导（已带「前往」前缀）的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      go: '「Bir Kez Araştır」 birkaç kez, bir ihtimal {what} açılabilir.',
      // 用途：男管理员·在生产页时的研究操作分句｜上限：单句建议全角 24 以内（管理员气泡）
      away: 'Araştırma sayfasında birkaç kez araştır, bir ihtimal {what} açılabilir.',
      // 用途：男管理员·普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      lack: 'Araştırma Puanı yetersiz, sipariş teslim et.',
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
      orderPlan: "Kabul edilen sipariş kartında 「Üretimi Planla」, ardından 「Planı Onayla」 düğmesine basın.",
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
      orderPlan: "Kabul ettiğin siparişte 「Üretimi Planla」 ve 「Planı Onayla」 düğmelerine dokun. Hatlar mal hazırlayacak.",
      // 用途：女管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "Siparişler bölümünde 「Meydan Okuma」 çıkınca kabul et. Mallar hazırken 「Teslim Et」 düğmesine dokun.",
      // 用途：女管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Sefer için 10 çeşit ham madde veya ara ürün üretmelisin. Şu an {count} çeşit var.",
      // 用途：女管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Sefer」 altında 「Otomatik yükle」, rota seçip 「Yola çık」. Dönüşte 「Ödülleri al」 düğmesine dokun.",
      // 用途：女管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Ticaret henüz açılmadı. 「Satın Al」 altında 「Ticaret Koşulları」 bölümündeki iki şartı da sağla.",
      // 用途：女管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "「Satın Al」 içinde bir ürün seçip 「Alışı Onayla」 ya da 「Sat」 içinde 「Satışı Onayla」 düğmesine dokun.",
      // 用途：女管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Üretime devam et. Bu tur toplam üretim değeri {value} olunca depoda 「Piyasa」 açılır.",
      // 用途：女管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Depoda 「Piyasa」 bölümünü aç. 「Yükselen」 içinden stokta olanı sat.",
      // 用途：女管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "「Yöneticiler」 içinde birini seçip 「Hediye Ver」 düğmesine dokun. Hediyeyi seçip 「Hediye Ver」 düğmesine dokun.",
      // 用途：女管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık geldi! 「Yöneticiler」 bölümünde profili açıp 「Karşılığı Al」 düğmesine dokun.",
      // 用途：女管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Hediye verdiğin kişi ertesi gün karşılık getirir. Bugün bir hediye ver.",
      // 用途：女管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "100 Zaman Kapsülün yok. Karşılıklardan, balonlu sandıklardan ve bazı görevlerden toplayabilirsin.",
      // 用途：女管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Üretim sürerken tesis sayfasının altında 「Hızlandır」 düğmesine dokun. Miktarı seçip tekrar 「Hızlandır」.",
      // 用途：女管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada bazen balonlu sandıklar süzülür. Görünce dokunup al.",
      // 用途：女管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: 'Şimdilik tarifini öğrenelim, ekmek sonra. 「Araştırma」 sekmesinde 「Bir Kez Araştır」, 「Paketli Köy Ekmeği」 açılır.',
      // 用途：女管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Bir sipariş seçip 「Kabul Et」, stok hazırsa 「Teslim Et」.',
      // 用途：女管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Önce bir ürün üretelim. Mamul depoya girince siparişlere bak.',
      // 用途：女管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sıradaki sipariş {minutes} dakika sonra. Şimdilik başka işlere bakalım.',
      // 用途：女管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Sıradaki sipariş {minutes} dakika sonra. {next}',
      // 用途：女管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Sıradaki sipariş {minutes} dakika sonra. Şimdilik 「{place}」 sayfasına git. {next}',
      // 用途：女管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Stok tamam. Siparişi açıp 「Teslim Et」.',
      // 用途：女管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Sipariş alındı. {left} adet {item} eksik, tamamlanınca 「Teslim Et」.',
      // 用途：女管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 için az kaldı.',
      // 用途：女管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Depoda 「Sat」 ve 「Satışı Onayla」. Ya da kabul ettiğin siparişi tamamlayıp teslim et.',
      // 用途：女管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Önce şeker kamışı açılsın. 「Araştırma」 sekmesinde 「Bir Kez Araştır」 yeter.',
      // 用途：女管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Şimdilik yalnız buğday ekilir. Araştırma sayfasında 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlada 「Ekin Değiştir」 ile seç.',
      // 用途：女管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'İşlemeye malzeme ayır. Bir ürün ayrıntısını aç, 「Saklanan Stok」 için sıfırdan büyük miktar gir ve 「Kaydet」.',
      // 用途：女管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Üç ürün tarifi gerek. 「Araştırma」 sekmesinde birkaç kez 「Bir Kez Araştır」; yeni ürün tarifi çıkınca sayılır.',
      // 用途：女管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Bir ürün tarifi daha aç.',
      // 用途：女管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Kataloğa yirmi tür ekle. Araştırma sayfasında 「Bir Kez Araştır」; çıkan yeni ürünler kataloğa girer.',
      // 用途：女管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: '{branch} türü henüz yok.',
      // 用途：女管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: '{branch} işleme tarifi henüz yok.',
      // 用途：女管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Birden çok kaynaklı ürün tarifi henüz yok.',
      // 用途：女管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Henüz {what} yok, 「{purchase}」 şimdilik olmaz.',
      // 用途：女管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Devir için üretime devam. Değer yetince 「Çiftliği Sat」ta gelir ve sıfırlananlara bakıp 「Satışı Onayla」.',
      // 用途：女管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Üretim değeri yeterli, devir mümkün. Gelir ve sıfırlananlara bak, 「Çiftliği Sat」 ve 「Satışı Onayla」.',
      // 用途：女管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Devir için başlangıç görevleri bitmeli. Önce 「Görevler」de ana görevleri bitirelim.',
      // 用途：女管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Bir iyileştirme yapalım. 「İyileştirmeler」de seviyesi dolmamış olanı seç, İleri Araştırma Puanı yetince 「Yükselt」.',
      // 用途：女管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: 'Sırada 「Vardiya Süresi」 var. 「İyileştirmeler」de seç, İleri Araştırma Puanı yetince 「Yükselt」.',
      // 用途：女管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'İleri Araştırma Puanı için 「Çiftliği Sat」. Puanla 「İyileştirmeler」den birini seçip 「Yükselt」.',
      // 用途：女管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'İleri Araştırma Puanı için 「Çiftliği Sat」. 「İyileştirmeler」de 「Vardiya Süresi」ni seç, 「Yükselt」.',
    },
    male: {
      // 用途：男管理员·支线 orderPlan 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      orderPlan: "Hatları ayırmak için kabul ettiğin siparişte 「Üretimi Planla」, sonra 「Planı Onayla」.",
      // 用途：男管理员·支线 firstChallenge 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstChallenge: "「Meydan Okuma」 çıkınca al. Mal tamamsa 「Teslim Et」 düğmesine bas.",
      // 用途：男管理员·支线 expeditionLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      expeditionLocked: "Sefer için 10 çeşit ham madde veya ara ürün gerek. Şimdilik {count} çeşit.",
      // 用途：男管理员·支线 firstExpedition 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstExpedition: "「Sefer」 içinde 「Otomatik yükle」, yolunu seç ve 「Yola çık」. Dönüşte 「Ödülleri al」.",
      // 用途：男管理员·支线 merchantLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantLocked: "Ticaret kapalı. 「Satın Al」 altında 「Ticaret Koşulları」 bölümüne bak. İkisi de gerekli.",
      // 用途：男管理员·支线 merchantTrade 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      merchantTrade: "Tüccarla iş yap. 「Alışı Onayla」 veya 「Satışı Onayla」 yeterli.",
      // 用途：男管理员·支线 marketLocked 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketLocked: "Depoda 「Piyasa」 için bu tur {value} üretim değerine ulaş. Üretmeye devam et.",
      // 用途：男管理员·支线 marketSale 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      marketSale: "Depoda 「Piyasa」 ve 「Yükselen」 bölümüne bak. Stoktakilerden birini sat.",
      // 用途：男管理员·支线 firstGift 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstGift: "「Yöneticiler」 içinde birini seç, 「Hediye Ver」 düğmesine bas. Eşyayı seçip tekrar 「Hediye Ver」.",
      // 用途：男管理员·支线 returnReady 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnReady: "Karşılık hazır. 「Yöneticiler」 içinde profili aç ve 「Karşılığı Al」 düğmesine bas.",
      // 用途：男管理员·支线 returnWait 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      returnWait: "Bugün hediye ver, yarın karşılığını al.",
      // 用途：男管理员·支线 capsuleLack 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      capsuleLack: "100 kapsüle ulaşmadın. Karşılık ve balonlu sandıklardan biriktir.",
      // 用途：男管理员·支线 firstCapsule 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstCapsule: "Hat çalışırken alttaki 「Hızlandır」 düğmesine bas. Miktarı seç ve yine 「Hızlandır」.",
      // 用途：男管理员·支线 firstSurprise 横幅与前往指导（管理员气泡）｜上限：多行，单段全角 33／半角 60
      firstSurprise: "Haritada balonlu sandık görürsen dokun, senin olsun.",
      // 用途：男管理员通用·解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      breadRecipe: '「Paketli Köy Ekmeği」 tarifi açılacak, üretim sonra. 「Araştırma」 sekmesinde 「Bir Kez Araştır」.',
      // 用途：男管理员通用·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstOrder: 'Bir siparişi 「Kabul Et」, adedi not al. Stok yeterliyse 「Teslim Et」.',
      // 用途：男管理员通用·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderProduction: 'Önce bir parti mamul üret ve depola, sonra siparişlere bak.',
      // 用途：男管理员通用·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaiting: 'Sıradaki siparişe {minutes} dakika var. O gelince kabul et.',
      // 用途：男管理员通用·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingNext: 'Sıradaki siparişe {minutes} dakika var. {next}',
      // 用途：男管理员通用·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderWaitingGo: 'Sıradaki siparişe {minutes} dakika var. Önce 「{place}」 sayfasına git. {next}',
      // 用途：男管理员通用·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderReady: 'Bir sipariş hazır. 「Teslim Et」.',
      // 用途：男管理员通用·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
      orderStock: 'Aldığın siparişe {left} adet {item} eksik. Tamamlanınca 「Teslim Et」.',
      // 用途：男管理员通用·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
      breadLack: '「{name}」 şimdilik açılamaz.',
      // 用途：男管理员通用·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSale: 'Bir adet sat. Depoda 「Satışı Onayla」 ya da Siparişlerde 「Teslim Et」.',
      // 用途：男管理员通用·解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSeed: 'Hedef 「Şeker Kamışı」. 「Araştırma」 sekmesinde 「Bir Kez Araştır」.',
      // 用途：男管理员通用·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstSwitch: 'Şimdilik yalnız buğday var. Araştırma sayfasında 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlaya dönüp 「Ekin Değiştir」 ile seç.',
      // 用途：男管理员通用·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
      reserveStock: 'Kaydedilen stok sıfırdan büyük olmalı. Herhangi bir ürün ayrıntısında 「Saklanan Stok」a miktarı gir ve 「Kaydet」.',
      // 用途：男管理员通用·解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
      recipeTrio: 'Üç ürün tarifi açmak gerek, üretim sayılmaz. 「Araştırma」 sekmesinde 「Bir Kez Araştır」; yalnız yeni ürün tarifi sayılır.',
      // 用途：男管理员通用·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      recipeNext: 'Daha fazla ürün tarifi aç.',
      // 用途：男管理员通用·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex20: 'Kataloğa yirmi açık ürün gerek. Araştırma sayfasında 「Bir Kez Araştır」; çıkan yeni ürünler sayılır.',
      // 用途：男管理员通用·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      collectLocked: '{branch} türleri kilitli.',
      // 用途：男管理员通用·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      processingLocked: '{branch} işleme tarifi eksik.',
      // 用途：男管理员通用·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
      mixedLocked: 'Birden çok kaynaklı ürün tarifleri kilitli.',
      // 用途：男管理员通用·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
      purchaseLocked: 'Daha {what} yok, 「{purchase}」 olmaz.',
      // 用途：男管理员通用·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmGate: 'Devir için üretim değeri eksik. Üret, sonra 「Çiftliği Sat」ta gelir ve sıfırlananlara bakıp 「Satışı Onayla」.',
      // 用途：男管理员通用·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarm: 'Üretim değeri yeterli. Gelir ve sıfırlananlara bak, 「Çiftliği Sat」 ve 「Satışı Onayla」.',
      // 用途：男管理员通用·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
      newFarmLocked: 'Başlangıç görevleri bitince devir açılır. Önce 「Görevler」de ana görevleri tamamla.',
      // 用途：男管理员通用·首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTech: 'Bir iyileştirmeyi bir seviye yükselt. 「İyileştirmeler」de seviyesi dolmamış olanı seç, İleri Araştırma Puanı yetince 「Yükselt」.',
      // 用途：男管理员通用·升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTech: '「Vardiya Süresi」ni yükselt. 「İyileştirmeler」de seç, İleri Araştırma Puanı yetince 「Yükselt」.',
      // 用途：男管理员通用·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      firstTechPoints: 'İleri Araştırma Puanı kaynağı 「Çiftliği Sat」. Puan gelince 「İyileştirmeler」den birini seç, 「Yükselt」.',
      // 用途：男管理员通用·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
      delegationTechPoints: 'İleri Araştırma Puanı kaynağı 「Çiftliği Sat」. 「İyileştirmeler」de 「Vardiya Süresi」ni seç, 「Yükselt」.',
    },
    roles: {
      research: {
        female: {
          // 用途：研发管理员芙缇·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Ekmek tarifi nasıl acaba, merak etmiyor musun? 「Bir Kez Araştır」, 「Paketli Köy Ekmeği」 açılsın!',
          // 用途：芙缇·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Sırada şeker kamışı var! 「Bir Kez Araştır」, hemen açılır.',
          // 用途：芙缇·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Üç tarif açarsak daha çok şey yaparız! Birkaç kez 「Bir Kez Araştır」; yeni ürün tarifi çıkınca sayılır.',
          // 用途：芙缇·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'İyileştirince nasıl olur acaba? 「İyileştirmeler」de seviyesi dolmamış olanı seç, İleri Araştırma Puanı yetince 「Yükselt」!',
          // 用途：芙缇·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: 'Gözetim daha uzun sürebilir mi? 「İyileştirmeler」de 「Vardiya Süresi」ni seç, İleri Araştırma Puanı yetince 「Yükselt」.',
          // 用途：芙缇·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '「{name}」 daha açılamıyor. Ne eksik acaba?',
          // 用途：芙缇·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Bir ürün tarifi daha açalım!',
          // 用途：芙缇·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '{branch} türleri araştırmada saklı!',
          // 用途：芙缇·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '{branch} işleme tariflerini merak etmiyor musun?',
          // 用途：芙缇·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Farklı kaynakları birleştirince ne çıkar acaba?',
          // 用途：芙缇·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Hiç {what} yokken 「{purchase}」 olur mu hiç!',
          // 用途：芙缇·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'İleri Araştırma Puanı nereden mi gelir? 「Çiftliği Sat」! Puanla 「İyileştirmeler」de 「Yükselt」.',
          // 用途：芙缇·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'Gözetim uzasın mı? 「Çiftliği Sat」 ile İleri Araştırma Puanı al! 「Vardiya Süresi」ni seç, 「Yükselt」.',
          // 用途：芙缇·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Bu açıldı bile! 「{place}」 sayfasına dön, üretime al ve ne olacak gör!',
          // 用途：芙缇·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Tür açıldı! 「{place}」 sayfasına dön, 「{purchase}」 ve hemen işe koyul!',
        },
        male: {
          // 用途：研发管理员伊珞·研究页解锁乡村面包配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          breadRecipe: 'Bu adım tarif için, ekmek sonra. 「Bir Kez Araştır」, 「Paketli Köy Ekmeği」 açılır.',
          // 用途：伊珞·研究页解锁甘蔗｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSeed: 'Hedef 「Şeker Kamışı」. 「Bir Kez Araştır」 ile açılır.',
          // 用途：伊珞·研究页解锁3种商品配方｜上限：多行，单段建议全角 33 以内（管理员气泡）
          recipeTrio: 'Açılan ürün tarifleri sayılır, üçe kadar. 「Bir Kez Araştır」; yalnız yeni ürün tarifi sayılır.',
          // 用途：伊珞·研究页首次经营改良｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTech: 'İleri Araştırma Puanı gerek. 「İyileştirmeler」de seviyesi dolmamış olanı seç, puan yetince 「Yükselt」.',
          // 用途：伊珞·研究页升级代管时长｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTech: '「İyileştirmeler」de 「Vardiya Süresi」ni seç. …İleri Araştırma Puanı yetince 「Yükselt」.',
          // 用途：伊珞·面包配方暂不能解锁，之后接普通研发点不足分句｜上限：单句建议全角 20 以内（管理员气泡）
          breadLack: '「{name}」 şu an açılamıyor.',
          // 用途：伊珞·商品配方未达标，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          recipeNext: 'Henüz üç ürün tarifi yok.',
          // 用途：伊珞·分支品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '{branch} türleri araştırmayla açılır.',
          // 用途：伊珞·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          processingLocked: '{branch} işleme tarifi henüz eksik.',
          // 用途：伊珞·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          mixedLocked: 'Farklı kaynaklı ürün tarifi henüz yok.',
          // 用途：伊珞·该类无已解锁品种、不能购置，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Henüz {what} yok, 「{purchase}」 şimdilik mümkün değil.',
          // 用途：伊珞·首次经营改良高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstTechPoints: 'İleri Araştırma Puanı için 「Çiftliği Sat」. Puan gelince 「İyileştirmeler」de 「Yükselt」.',
          // 用途：伊珞·代管时长高级研发点不足｜上限：多行，单段建议全角 33 以内（管理员气泡）
          delegationTechPoints: 'İleri Araştırma Puanı 「Çiftliği Sat」 ile gelir. 「İyileştirmeler」de 「Vardiya Süresi」ni seç, 「Yükselt」.',
          // 用途：伊珞·该任务目标已解锁，{place} 为生产页｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDone: 'Bu açıldı. 「{place}」 sayfasına dön ve üretime al.',
          // 用途：伊珞·购置任务所需品种已解锁，{place} 为设施页，{purchase} 为购置按钮名｜上限：多行，单段建议全角 33 以内（管理员气泡）
          researchDonePurchase: 'Tür açıldı. 「{place}」 sayfasına dön ve 「{purchase}」.',
        },
      },
      warehouse: {
        female: {
          // 用途：仓库管理员薇珀·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Burada miktarı seç ve 「Satışı Onayla」. Aldığın siparişi tamamlayıp 「Teslim Et」 de olur.',
          // 用途：薇珀·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'Bir ürün ayrıntısında 「Saklanan Stok」a sıfırdan büyük bir miktar gir, 「Kaydet」. Ne kadar kalacağı sana bağlı.',
          // 用途：薇珀·任务卡送来赚金币，{place} 为回去的页面，{button} 为要按的按钮｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Para eksikse birkaç ürün 「Sat」. Yeterince olunca 「{place}」 sayfasına dönüp 「{button}」.',
          // 用途：薇珀·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Hesabı kontrol ettim, Altın yeterli. 「{place}」 sayfasına dönüp 「{button}」.',
        },
        male: {
          // 用途：仓库管理员米昂·首次出售｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSale: 'Şey… Depoda 「Sat」, miktarı seç ve 「Satışı Onayla」. Sipariş hazırsa 「Teslim Et」 de olur.',
          // 用途：米昂·设置留存数量｜上限：多行，单段建议全角 33 以内（管理员气泡）
          reserveStock: 'İşleme için ayıralım… Bir ürün ayrıntısında 「Saklanan Stok」a sıfırdan büyük miktar gir ve 「Kaydet」.',
          // 用途：米昂·任务卡送来赚金币｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earn: 'Şey… Biraz Altın lazım. Birkaç ürün 「Sat」, sonra 「{place}」 sayfasına dönüp 「{button}」.',
          // 用途：米昂·金币已够｜上限：多行，单段建议全角 33 以内（管理员气泡）
          earnDone: 'Altın… yeterli artık. 「{place}」 sayfasına dönüp 「{button}」.',
        },
      },
      estate: {
        female: {
          // 用途：庄园管理员瑟菈·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Katalogda yirmi tür aç, açılan her tür sayılır. Araştırma sayfasında 「Bir Kez Araştır」; çıkan yeni ürünler kataloğa girer.',
          // 用途：瑟菈·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Devir için biraz daha üret. Değer yetince 「Çiftliği Sat」ta gelir ve sıfırlananlara bak, 「Satışı Onayla」.',
          // 用途：瑟菈·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Devir yapılabilir. Beklenen gelire ve sıfırlananlara bak, 「Çiftliği Sat」 ve 「Satışı Onayla」.',
          // 用途：瑟菈·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Başlangıç görevleri bitmeden devir olmaz. Önce 「Görevler」de ana görevleri bitir.',
        },
        male: {
          // 用途：庄园管理员斐洛·图鉴20种｜上限：多行，单段建议全角 33 以内（管理员气泡）
          codex20: 'Katalogda kaç tür kaldı? Araştırma sayfasında 「Bir Kez Araştır」; çıkan yeni ürünler sayılır. Toplam yirmi tür gerek.',
          // 用途：斐洛·出售庄园产值未达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmGate: 'Şimdiden devir mi? Biraz daha üret. Değer yetince 「Çiftliği Sat」ta gelire bak, 「Satışı Onayla」.',
          // 用途：斐洛·出售庄园产值已达标｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarm: 'Sonraki turda planın ne? Gelir ve sıfırlananlara bak. Kararın kesinleşince 「Çiftliği Sat」 ve 「Satışı Onayla」.',
          // 用途：斐洛·主线未完成不能出售庄园｜上限：多行，单段建议全角 33 以内（管理员气泡）
          newFarmLocked: 'Şimdiden devir mi? Önce 「Görevler」de başlangıç görevlerini bitir, sonra konuşalım.',
        },
      },
      orders: {
        female: {
          // 用途：订单管理员茜梨·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Bana bakacağına siparişe bak. İstersen 「Kabul Et」, stok hazırsa 「Teslim Et」.',
          // 用途：茜梨·出单计时未启动｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderProduction: 'Tezgâh önünde beklemekle ürün çıkmaz. Bir parti üretip depoya al, sonra gel.',
          // 用途：茜梨·等待下一单（无后续任务）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaiting: 'Sıradaki sipariş {minutes} dakika sonra. …Ayakta yorulmadın mı? Biraz otur.',
          // 用途：茜梨·等待下一单并接下一项任务引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingNext: 'Sıradaki sipariş {minutes} dakika sonra. Boş durma. {next}',
          // 用途：茜梨·等待下一单，先说前往页面再接引导｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderWaitingGo: 'Sıradaki sipariş {minutes} dakika sonra. Boş durma, 「{place}」 sayfasına git. {next}',
          // 用途：茜梨·已接订单缺货｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderStock: 'Siparişini kaydettim. {left} adet {item} eksik. Yine yanlış sayma.',
          // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
          orderReady: 'Saydım, hepsi tamam. Ne duruyorsun? 「Teslim Et」.',
        },
        male: {
          // 用途：订单管理员奥林·首张订单待接受｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstOrder: 'Adede bak, uygun gelirse 「Kabul Et」. Stok tamamlanınca 「Teslim Et」.',
        },
      },
      field: {
        female: {
          // 用途：农田管理员莉芙·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Başka ekin mi istersin? Şimdilik buğday var. Araştırma sayfasında 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlada 「Ekin Değiştir」 ile seç.',
        },
        male: {
          // 用途：农田管理员芮可·首次换种（尚无其他作物）｜上限：多行，单段建议全角 33 以内（管理员气泡）
          firstSwitch: 'Başka tohum yok. Araştırma sayfasında 「Bir Kez Araştır」 ile 「Şeker Kamışı」nı aç, tarlada 「Ekin Değiştir」 ile seç.',
        },
      },
      livestock: {
        female: {
          // 用途：米绒·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Önce yetiştirecek bir tür aç!',
          // 用途：米绒·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Bakacak minik yok, ağıl biraz beklesin!',
        },
        male: {
          // 用途：塔珀·畜牧品种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Tür henüz araştırılmadı.',
          // 用途：塔珀·无牲畜品种、不能购买养殖场，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Yetiştirecek tür yok, ağıla acele yok.',
        },
      },
      fish: {
        female: {
          // 用途：缇澜·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Önce balık türü aç, gerisi bende!',
          // 用途：缇澜·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Balık türü yok, havuz biraz beklesin!',
        },
        male: {
          // 用途：泊恩·鱼种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Balık türü yoksa beklemekle balık gelmez.',
          // 用途：泊恩·无鱼种、不能购买鱼塘，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Balık türü yoksa havuzda ancak su beslersin.',
        },
      },
      mine: {
        female: {
          // 用途：诺珥·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: '…Önce cevher türünü aç.',
          // 用途：诺珥·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: '…Cevher türü yok. Maden, henüz alınamaz.',
        },
        male: {
          // 用途：赛穆·矿种未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
          collectLocked: 'Önce cevheri araştır, sonra çıkar.',
          // 用途：赛穆·无矿种、不能购买矿洞，之后接研发引导分句｜上限：单句建议全角 18 以内（管理员气泡）
          purchaseLocked: 'Cevher türü yok, maden şimdilik alınamaz.',
        },
      },
      processing: {
        // 用途：芮塔·分支加工配方未解锁，{branch} 为来源分类，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { processingLocked: '{branch} işleme tarifi eksik.' },
        // 用途：柯斐·分支加工配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { processingLocked: 'Önce {branch} işleme tarifini öğren.' },
      },
      refining: {
        // 用途：塞菈·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        female: { mixedLocked: 'Farklı kaynaklı mamul için önce tarif gerek.' },
        // 用途：诺铎·多来源商品配方未解锁，之后接研发引导分句｜上限：单句建议全角 16 以内（管理员气泡）
        male: { mixedLocked: 'Farklı kaynaklı ürünlere tarifle başla.' },
      },
    },
  },
  // 任务页引导前缀：{place} 为任务所在页面，{text} 为引导正文。
  destination: {
    // 用途：机器人·任务页引导开头说明操作位置｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    robot: 'İşlem yeri 「{place}」. {text}',
    // 用途：女管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    female: 'Önce 「{place}」 sayfasına git. {text}',
    // 用途：男管理员·任务页引导开头说明去处｜上限：前缀全角 8 以内；整段多行，单段建议全角 33 以内（管理员气泡）
    male: 'Bu iş 「{place}」 sayfasında. {text}',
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
      female: 'Bu tezgâhlar hedef seviyede. Diğer türde 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      // 用途：维诺（及未专设台词的男管理员）·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Bu tezgâhlar tamam. Diğer türde 「Yükselt」, fiyata bak ve 「Yükselt」.',
    },
    processing: {
      // 用途：芮塔·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'İşleme tezgâhları tamam. Diğer türde 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
      // 用途：柯斐·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'İşleme tezgâhları tamam. Diğer türde 「Yükselt」, fiyata bak, 「Yükselt」.',
    },
    refining: {
      // 用途：塞菈·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: 'Atölye tezgâhları tamam. Diğer türde 「Yükselt」, fiyata bak ve 「Yükselt」.',
      // 用途：诺铎·另一类工位升级提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: 'Atölye tezgâhları tamam. Diğer türde 「Yükselt」, sonra açılan pencerede 「Yükselt」.',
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
      quality: 'Araştırmaya Araştırma Puanı yetiyor. Ne çıkacak acaba? 「Bir Kez Araştır」!',
      // 用途：芙缇·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Bekleyemezsen 「Tümünü Araştır」.',
      // 用途：芙缇·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「İyileştirmeler」de 「{name}」 bir seviye daha çıkabilir! Etkiye bak, istersen 「Yükselt」!',
    },
    male: {
      // 用途：伊珞·研究页签可研究｜上限：单句建议全角 22 以内（管理员气泡）
      quality: 'Bir araştırmaya Araştırma Puanı yetiyor. 「Bir Kez Araştır」.',
      // 用途：伊珞·研究页签可研究多次时追加的分句｜上限：单句建议全角 14 以内（管理员气泡）
      qualityAll: 'Hepsine 「Tümünü Araştır」.',
      // 用途：伊珞·经营改良可升级｜上限：多行，单段建议全角 33 以内（管理员气泡）
      tech: '「İyileştirmeler」de 「{name}」 hazır. Etki ve fiyatı incele, 「Yükselt」.',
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
      achievements: "Tüm emeğini burada görürsün. Sıradaki hedefin de hemen belli olur.",
      // 用途：瑟菈·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Yakınlık ve Bugünkü Dilek burada. Hediye verebilir, yönetici değiştirebilirsin. Her birini zamanla tanırsın.',
      // 用途：瑟菈·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Üretim Durumu, Stok Değeri ve Toplam Gelir burada. Nereye el atman gerektiği belli olur.',
      // 用途：瑟菈·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Önceki çiftlik satışlarının Zamanı ve Üretim Değeri burada.',
      // 用途：瑟菈·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Ürünün Malzemeleri, Kaynağı ve Kullanımı burada. Kilitli olanın Araştırma Koşullarına da bakabilirsin.',
      // 用途：瑟菈·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Devirden önce beklenen İleri Araştırma Puanı ile Yeni Tur Ayarlarına bak. Karar verince sat.',
      // 用途：瑟菈·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ses ve Kayıt burada. İstediğin gibi ayarla.',
    },
    male: {
      // 用途：男管理员·成就页介绍（管理员气泡）｜上限：多行，单段全角 33／半角 60
      achievements: "İşte başarıların. Ne kaldı? Birini seç, ona odaklan.",
      // 用途：斐洛·角色管理页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      managers: 'Önce kimi tanımak istersin? Yakınlık, Bugünkü Dilek, hediye ve yönetici değiştirme burada.',
      // 用途：斐洛·统计页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      statistics: 'Üretim Durumu, Stok Değeri ve Toplam Gelir burada. Sence neresi biraz daha ilgi istiyor?',
      // 用途：斐洛·出售庄园历史页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      saleHistory: 'Eski hesaplara mı bakacağız? Burada her satışın Zamanı ve Üretim Değeri var.',
      // 用途：斐洛·图鉴页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      codex: 'Ne yapmak istediğine buradan bak. Malzemeler, Kaynak ve Kullanım burada. Kilitli ürünün Araştırma Koşullarını açabilirsin.',
      // 用途：斐洛·出售庄园页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      farmSale: 'Yeni tur için planın var mı? İleri Araştırma Puanı ve Yeni Tur Ayarlarına bakıp konuşalım.',
      // 用途：斐洛·设置页介绍｜上限：多行，单段建议全角 33 以内（管理员气泡）
      settings: 'Ses buradan ayarlanır. Kayıt içe veya dışa aktarmak için de buraya gel.',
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
      female: '{slot} boş. 「{button}」 ile bir ekin seç, büyümesini izle.',
      // 用途：芮可·空田提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş, toprak boş kalmasın. 「{button}」 ile tohum ek.',
    },
    livestock: {
      // 用途：米绒·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} boş! 「{button}」 ile bir minik seç!',
      // 用途：塔珀·空栏提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş, daha çok hayvan alır. 「{button}」 ile bir tür seç.',
    },
    fish: {
      // 用途：缇澜·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot} boş, orası da bende! 「{button}」 ile balık seç.',
      // 用途：泊恩·空塘提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} hazır, balıklar ortada yok. 「{button}」 ile bir tür seç.',
    },
    mine: {
      // 用途：诺珥·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: '{slot}… boş. 「{button}」 ile cevher seç.',
      // 用途：赛穆·空矿洞提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: '{slot} boş. Kazıya başlamak için 「{button}」 ile cevher seç.',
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
      female: { next: 'Sırada 「{name}」 var. Onu bitirince sonrakine geç.' },
      // 用途：维诺·下一项任务提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { next: 'Sırada 「{name}」 var. Başlamadan koşullara bak.' },
    },
    estate: {
      // 用途：瑟菈·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { farmSale: 'Devir için 「Çiftliği Sat」ta İleri Araştırma Puanı tahminine bak. Yeni turu planlayıp karar ver.' },
      // 用途：斐洛·出售庄园提示｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { farmSale: 'Yeni tur mu? 「Çiftliği Sat」ta İleri Araştırma Puanı tahminine bak. Karar vermeden beni çağır.' },
    },
    livestock: {
      female: {
        // 用途：米绒·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Boş ağıl var! 「Yetiştirmeye Başla」 ile bir minik seç!',
        // 用途：米绒·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce bir ağıl ekle! 「Ağıl Al」 ve 「Satın Al」 ile yetiştirmeye başla!',
        // 用途：米绒·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Bakacak minik yok! Araştırma sayfasında birkaç kez araştır, şansla hayvan türü açılabilir!',
      },
      male: {
        // 用途：塔珀·有空栏｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bu ağıl boş, daha yer var. 「Yetiştirmeye Başla」 ile uygun bir hayvan seç.',
        // 用途：塔珀·尚无养殖场｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Hayvanlara yer lazım. 「Ağıl Al」, fiyat uygunsa 「Satın Al」.',
        // 用途：塔珀·尚无养殖场且无牲畜品种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Yetiştirecek tür yok. Araştırma sayfasında birkaç kez araştır, bir ihtimal hayvan türü açılabilir.',
      },
    },
    field: {
      female: {
        // 用途：莉芙·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bu tarla boş. 「Tohum Ek」 ile bir ekin seç, büyümesini izle.',
        // 用途：莉芙·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Önce bir tarla al. 「Tarla Al」, fiyata bak ve 「Satın Al」.',
      },
      male: {
        // 用途：芮可·有空田｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Toprağı boş bırakma. 「Tohum Ek」 ile seç. Tohum toprağa düşmeden hasat olmaz.',
        // 用途：芮可·尚无田地｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Tarla yok, tohumu nereye atacaksın? 「Tarla Al」, fiyata bak ve 「Satın Al」.',
      },
    },
    mine: {
      female: {
        // 用途：诺珥·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: '…Maden boş. 「Kazıya Başla」 ile cevher seç.',
        // 用途：诺珥·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: '…Önce maden al. 「Maden Al」, 「Satın Al」.',
        // 用途：诺珥·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: '…Cevher türü yok. Araştırma sayfası, birkaç kez araştır. Açılabilir.',
      },
      male: {
        // 用途：赛穆·有空矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Maden hazır, cevher seçilmedi. 「Kazıya Başla」 ile listeden seç.',
        // 用途：赛穆·尚无矿洞｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Kazıdan önce maden al. 「Maden Al」, fiyata bak ve 「Satın Al」.',
        // 用途：赛穆·尚无矿洞且无矿种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Cevher türü yok, maden şimdilik alınamaz. Araştırma sayfasında birkaç kez araştır, cevher türü açılabilir.',
      },
    },
    fish: {
      female: {
        // 用途：缇澜·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Bu havuz bende! 「Yetiştirmeye Başla」 ile balık seç.',
        // 用途：缇澜·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Balık için havuz lazım! 「Balık Havuzu Al」 ve 「Satın Al」!',
        // 用途：缇澜·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Balık türü yok! Araştırma sayfasında birkaç kez araştır, şansla balık türü açılabilir, sonra bana bırak!',
      },
      male: {
        // 用途：泊恩·有空塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        empty: 'Havuz hazır, balıklar henüz yok. 「Yetiştirmeye Başla」 ile bir tür seç.',
        // 用途：泊恩·尚无鱼塘｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Havuz yoksa balık da yok. 「Balık Havuzu Al」, fiyat uygunsa 「Satın Al」.',
        // 用途：泊恩·尚无鱼塘且无鱼种｜上限：多行，单段建议全角 33 以内（管理员气泡）
        locked: 'Balık türü yoksa havuzda ancak su beslersin. Araştırma sayfasında birkaç kez araştır, balık türü açılabilir.',
      },
    },
    processing: {
      female: {
        // 用途：芮塔·工位缺料，{name} 为材料名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik. 「Kaynakları Gör」 ile tamamlayınca üretim başlar.',
        // 用途：芮塔·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Tezgâh boş. 「Tarif Seç」 ile ne yapılacağını belirle.',
      },
      male: {
        // 用途：柯斐·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Bu partiye 「{name}」 eksik. 「Kaynakları Gör」 ile tamamlanınca üretim başlar.',
        // 用途：柯斐·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Önce 「Tarif Seç」 ile bir tarif belirle. Sonra ona göre yapalım.',
      },
    },
    refining: {
      female: {
        // 用途：塞菈·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: '「{name}」 eksik. 「Kaynakları Gör」 ile tamamlanınca üretim başlar.',
        // 用途：塞菈·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Atölye tezgâhı boş. 「Tarif Seç」 ile ürünü belirle, sonra malzemeyi hazırla.',
      },
      male: {
        // 用途：诺铎·工位缺料｜上限：多行，单段建议全角 33 以内（管理员气泡）
        missing: 'Tarife 「{name}」 eksik. 「Kaynakları Gör」 ile tamamlayınca üretim başlar.',
        // 用途：诺铎·工位闲置｜上限：多行，单段建议全角 33 以内（管理员气泡）
        idle: 'Ne öğrenmek istersin? 「Tarif Seç」, o tariften başlayalım.',
      },
    },
    warehouse: {
      female: {
        // 用途：薇珀·物品今日售价下跌，{name} 为物品名｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: '「{name}」 bugün düştü. 「Sat」 ile adet ve tutara bak.',
        // 用途：薇珀·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 bugün yükseldi. 「Sat」 ile ne kadar satacağına karar ver.',
      },
      male: {
        // 用途：米昂·物品今日售价下跌｜上限：多行，单段建议全角 33 以内（管理员气泡）
        down: 'Şey… 「{name}」 bugün daha ucuz. Satacaksan 「Sat」 ile adet ve tutara bak.',
        // 用途：米昂·物品今日售价上涨｜上限：多行，单段建议全角 33 以内（管理员气泡）
        up: '「{name}」 bugün pahalandı… Az önce baktım. İstersen 「Sat」.',
      },
    },
    research: {
      // 用途：芙缇·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: { ready: 'Araştırma Puanı yetti! 「Araştırma」 sekmesinde 「Bir Kez Araştır」, belki yeni tarif çıkar!' },
      // 用途：伊珞·配方图谱页签上提示普通研发点够研究｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: { ready: 'Araştırmaya Araştırma Puanı yetiyor. 「Araştırma」 sekmesinde 「Bir Kez Araştır」.' },
    },
    merchant: {
      // 用途：赛琳·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      female: {
        closed: "Daha alışveriş yapamayız. 「Ticaret Koşulları」ndaki eksikleri tamamla, sonra gel pazarlık edelim!",
        // 用途：赛琳·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Kervan daha hazır değil. 「Sefer koşulları」ndaki eksikleri tamamla, sonra yola çıkalım!",
      },
      // 用途：洛缇·买卖未开放（买入／卖出页签）｜上限：多行，单段建议全角 33 以内（管理员气泡）
      male: {
        closed: "Ticaret daha açılmadı. Aşağıda 「Ticaret Koşulları」na bak. Tamamlayıp gel.",
        // 用途：洛缇·远征页签未开放（指向「远征条件」卡）｜上限：多行，单段建议全角 33 以内（管理员气泡）
        expedition: "Kervan hazır değil. Aşağıda 「Sefer koşulları」na bak. Tamamlayıp gel.",
      },
    },
    orders: {
      female: {
        // 用途：茜梨·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Siparişini saydım, tek eksik yok. Ne duruyorsun? 「Teslim Et」.',
        // 用途：茜梨·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Yeni sipariş burada. Adede bak, istiyorsan 「Kabul Et」. Bana bakıp durma.',
        // 用途：茜梨·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Şu an sipariş yok. Tezgâhta dikilme, yeni sipariş gelince buraya konur.',
      },
      male: {
        // 用途：奥林·有可交付订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        ready: 'Sipariş hazır. Sözünü tutmak için 「Teslim Et」.',
        // 用途：奥林·有待接受订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        pending: 'Bir sipariş yanıt bekliyor. Adet ve ödüle baktıysan 「Kabul Et」.',
        // 用途：奥林·无订单｜上限：多行，单段建议全角 33 以内（管理员气泡）
        none: 'Şimdilik sipariş yok. Yeni siparişler burada görünür.',
      },
    },
  },
};

// 研究分类：研究页（研究、配方图谱、经营改良三个页签）、配方详情与经营改良详情弹窗、研究结果弹窗、查找节点弹窗，
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Sv. {level}',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'İleri Araştırma Puanı',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Araştırma Puanı',
    // 用途：配方详情与经营改良详情的前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Ön Koşullar',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Eksik',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Yükselt',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Yükseltiliyor…',
  },
  reason: {
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Önce gerekli teknolojileri yükselt',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'İleri Araştırma Puanı yetersiz',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Araştırma Puanı yetersiz',
    // 用途：研究按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Henüz açılmış ürün yok',
  },
  time: {
    // 用途：配方详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: '{s} sn',
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: '{m} dk',
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: '{m} dk {s} sn',
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）；研究页品质网格上方品类页签（四等分约 70px）｜上限：全角 4／半角 7
    all: 'Tümü',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Ham Madde',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Ara Ürün',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Mamul',
  },
  status: {
    // 用途：配方图谱节点状态（树卡片 10.5px，卡内宽约 92px）；研究结果弹窗新配方行值｜上限：全角 8／半角 15
    done: 'Açıldı',
  },
  recipe: {
    // 用途：配方详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Açılanlar',
    // 用途：配方详情行标签「品质」，位于「解锁」行下（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    quality: 'Kalite',
    // 用途：配方详情「品质」行的值，该品项当前品质等级（值列约 82px，17px 字，右对齐）｜上限：全角 4／半角 8（含 {level} 展开）
    qualityLevel: 'Sv. {level}',
    // 用途：配方详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Temel Döngü',
    // 用途：配方详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Temel Süre',
    // 用途：配方详情查看直接前置与后续配方的按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Önceki ve Sonraki Tarifler',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Kaynağı Gör',
  },
  quality: {
    fixedUnlockHelp: {
      // 用途：研究页解锁概率旁「？」由研发管理员（女）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Sırayı gördün mü? Her araştırmada sıradaki başlangıç türü ya da tarifi açılıyor! Hepsi bitince iş şansa kalıyor.',
      // 用途：研究页解锁概率旁「？」由研发管理员（男）在头顶气泡讲解（气泡文字区 268px，15px 字）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Başlangıçta tür ve tariflerin sırası belli. Her seferinde bildiklerini atlayıp sıradakini açarsın. Sonrası kesin değil.',
    },
    // 用途：研究结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Araştırma Sonucu',
    // 用途：研究结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Araştırma',
    // 用途：研究次数值｜上限：全角 8／半角 15
    times: '{count} kez',
    // 用途：研究结果弹窗品质提升栏小标题（17px，宽约 270px）｜上限：全角 15／半角 28
    gainsHeading: 'Kalite Artışı',
    // 用途：研究结果弹窗新配方栏小标题，排在品质提升栏之前（17px，宽约 270px）｜上限：全角 15／半角 28
    unlockedHeading: 'Yeni tarif kazandın!',
    // 用途：研究结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} seviye',
    // 用途：研究页签「解锁新配方概率」行标签，值为百分数（行标签 15px，宽约 180px）｜上限：全角 12／半角 21
    unlockChance: 'Yeni tarif olasılığı',
    // 用途：研究一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Bir Kez Araştır',
    // 用途：全部研究按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Tümünü Araştır ({count})',
    // 用途：已解锁品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Açılmış Ürünlerin Kalitesi',
    // 用途：研究页品质网格格子第二行（约 11px，320 宽两列，格内宽约 138px，单行超宽缩字号）｜上限：全角 12／半角 22
    level: 'Kalite Sv. {level}',
    // 用途：研究页品质网格筛选无结果（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Filtreye uyan ürün yok',
  },
  tech: {
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockL: 'Bir hayvan aç',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockF: 'Bir balık aç',
    // 用途：经营改良详情品种前置条件（约 170px，15px 字）｜上限：全角 11／半角 20
    unlockM: 'Bir maden türü aç',
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Sv. {level} · En yüksek',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Görülebilir',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Kilitli',
    // 用途：经营改良详情弹窗底部等级表表头「等级」列（13px 字，列宽约 60px）｜上限：全角 4／半角 8
    tableLevel: 'Seviye',
    // 用途：等级表表头「消耗」列，列内为高级研发点图标与费用（13px 字，列宽约 90px）｜上限：全角 4／半角 8
    tableCost: 'Maliyet',
    // 用途：等级表表头「效果」列，列内为该级累计效果数值（13px 字，列宽约 120px）｜上限：全角 4／半角 8
    tableEffect: 'Etki',
    // 用途：等级表效果列的倍率写法，{value} 为已格式化倍率数值（如 1.50）｜上限：全角 4／半角 8（不含参数）
    multiplierShort: '×{value}',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} Sv. {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: 'Açıldı · {name}',
    // 用途：研发树经营改良节点状态，点数不足（10.5px，卡内宽约 92px）｜上限：全角 8／半角 15
    statusShort: 'Sv. {level} · Puan eksik',
    // 用途：同上，已满级｜上限：全角 8／半角 15
    statusMaxed: 'Sv. {level} · En yüksek',
    // 用途：同上，条件未满足｜上限：全角 8／半角 15
    statusLocked: 'Sv. {level} · Koşul eksik',
    // 用途：同上，可升级｜上限：全角 8／半角 15
    statusReady: 'Sv. {level} · Yükseltilebilir',
  },
  // 用途：经营改良效果名（详情弹窗效果行标签，15px，宽约 270px 堆叠排列）｜上限：全角 18／半角 32
  techEffects: {
    // 用途：配方笔记，研究解锁新配方的概率｜上限：全角 18／半角 32
    recipeDiscount: 'Araştırmada yeni tarif çıkma olasılığı',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Üretimden gelen İleri Araştırma Puanı çarpanı',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorSpeed: 'İşlemehane üretim hızı bonusu',
    // 用途：经营改良详情生产速率加成（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refinerySpeed: 'Atölye üretim hızı bonusu',
    // 用途：代管｜上限：全角 18／半角 32
    delegation: 'Çevrimdışı üretim sınırı',
    // 用途：普通研发点倍率｜上限：全角 18／半角 32
    basicResearchRate: 'Sipariş Araştırma Puanı çarpanı',
    // 用途：农业购置｜上限：全角 18／半角 32
    cropBuy: 'Tarla alış indirimi',
    // 用途：农业升级｜上限：全角 18／半角 32
    cropUpgrade: 'Tarla yükseltme indirimi',
    // 用途：农业产量｜上限：全角 18／半角 32
    cropYield: 'Tarla parti verimi artışı',
    // 用途：农业加工｜上限：全角 18／半角 32
    cropProcessing: 'Tarım ara ürünü işleme hızı',
    // 用途：农业周期｜上限：全角 18／半角 32
    cropCycle: 'Tarla üretim hızı',
    // 用途：农业精制｜上限：全角 18／半角 32
    cropRefining: 'Tarımsal mamul üretim hızı',
    // 用途：畜牧购置｜上限：全角 18／半角 32
    livestockBuy: 'Ağıl alış indirimi',
    // 用途：畜牧升级｜上限：全角 18／半角 32
    livestockUpgrade: 'Ağıl yükseltme indirimi',
    // 用途：畜牧产量｜上限：全角 18／半角 32
    livestockYield: 'Ağıl parti verimi artışı',
    // 用途：畜牧加工｜上限：全角 18／半角 32
    livestockProcessing: 'Hayvansal ara ürün işleme hızı',
    // 用途：畜牧周期｜上限：全角 18／半角 32
    livestockCycle: 'Ağıl üretim hızı',
    // 用途：畜牧精制｜上限：全角 18／半角 32
    livestockRefining: 'Hayvansal mamul üretim hızı',
    // 用途：水产购置｜上限：全角 18／半角 32
    fishBuy: 'Balık havuzu alış indirimi',
    // 用途：水产升级｜上限：全角 18／半角 32
    fishUpgrade: 'Balık havuzu yükseltme indirimi',
    // 用途：水产产量｜上限：全角 18／半角 32
    fishYield: 'Balık havuzu parti verimi artışı',
    // 用途：水产加工｜上限：全角 18／半角 32
    fishProcessing: 'Su ürünü işleme hızı',
    // 用途：水产周期｜上限：全角 18／半角 32
    fishCycle: 'Balık yetiştirme hızı',
    // 用途：水产精制｜上限：全角 18／半角 32
    fishRefining: 'Su ürünü mamulü üretim hızı',
    // 用途：矿业购置｜上限：全角 18／半角 32
    miningBuy: 'Maden alış indirimi',
    // 用途：矿业升级｜上限：全角 18／半角 32
    miningUpgrade: 'Maden yükseltme indirimi',
    // 用途：矿业产量｜上限：全角 18／半角 32
    miningYield: 'Maden parti verimi artışı',
    // 用途：矿业加工｜上限：全角 18／半角 32
    miningProcessing: 'Maden ara ürünü işleme hızı',
    // 用途：矿业周期｜上限：全角 18／半角 32
    miningCycle: 'Maden çıkarma hızı',
    // 用途：矿业精制｜上限：全角 18／半角 32
    miningRefining: 'Madencilik mamulü üretim hızı',
    // 用途：市场预测｜上限：全角 18／半角 32
    marketForecast: 'Yarının İlk Piyasası',
    // 用途：市场操纵｜上限：全角 18／半角 32
    marketManipulation: 'Günlük piyasa yenileme hakkı',
    // 用途：市场推广｜上限：全角 18／半角 32
    marketPromotion: "Yükselen ürün oranı",
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Yeni piyasa tavan fiyat çarpanı',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Tüccarın günlük tezgâh yenileme hakkı',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Tüccar fiyatının depo fiyatına oranı',
    // 用途：商路拓展详情效果行标签，右侧值为并存订单张数｜上限：全角 18／半角 32
    orderExpansion: 'Kota +12/seviye · Açık sipariş sınırı',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Günlük sipariş değiştirme hakkı',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Yüksek bedelli ve meydan okuma sipariş çarpanı',
    // 用途：商业溢价｜上限：全角 18／半角 32
    commerceMarkup: 'Dükkan satış fiyatına ek çarpan',
    // 用途：营销筹划｜上限：全角 18／半角 32
    commerceMarketingDiscount: 'Dükkan pazarlama yükseltme platin indirimi',
    // 用途：仓储统筹｜上限：全角 18／半角 32
    commerceStorageDiscount: 'Dükkan stok yükseltme platin indirimi',
  },
  finder: {
    // 用途：查找节点弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    title: 'Öğe Bul',
    // 用途：查找结果为空（15px，宽约 270px）｜上限：每行全角 18／半角 32，最多 2 行
    empty: 'Filtreye uyan öğe yok',
  },
  tree: {
    // 用途：研发树工具条查找按钮（15px，按钮宽约 100px）｜上限：全角 6／半角 12
    find: 'Öğe Bul',
    // 用途：经营改良树工具条「只看可升级」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggleTech: 'Hazır',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Yalnız yükseltilebilir öğeler',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Yeşil tamam · Altın yükseltilebilir · {count} öğe',
    // 用途：配方图谱缩到色块时的图例，图谱只含已解锁配方，count 为节点数｜上限：全角 22／半角 41
    markerRecipe: 'Açık tarifler · {count} öğe',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Kahve ön koşul · Yeşil sonraki',
    // 用途：配方图谱图例｜上限：全角 22／半角 41
    legend: 'Ön koşul üstte · Kahve ön koşul · Yeşil sonraki',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'Yükseltilebilir öğe yok',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'Araştırma öğesi yok',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Şu anda yükseltilebilir öğe yok',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Burası henüz boş',
  },
};

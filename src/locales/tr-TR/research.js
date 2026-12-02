// 研究分类：研究页（品种配方、品质、经营改良三个页签）、研发详情与经营改良详情弹窗、查找节点弹窗，
// 以及研发树画布（research-tree）的图例、工具条与空状态。
// 上限按 320 逻辑像素竖屏估算：页面内容宽约 290px，弹窗内容宽约 270px；按钮文字区按列数扣除内边距。
export default {
  common: {
    // 用途：等级显示（徽章、行值）｜上限：全角 6／半角 11
    level: 'Sv. {level}',
    // 用途：金币余额表行名（15px，宽约 120px）｜上限：全角 8／半角 14
    coin: 'Altın',
    // 用途：高级研发点余额栏与余额表行名（15px，宽约 150px）｜上限：全角 10／半角 18
    advancedPoints: 'İleri Araştırma Puanı',
    // 用途：普通研发点余额栏（15px，宽约 150px）｜上限：全角 10／半角 18
    basicPoints: 'Araştırma Puanı',
    // 用途：前置条件小标题（22px，宽约 270px）｜上限：全角 12／半角 22
    prerequisites: 'Ön Koşullar',
    // 用途：前置条件行值「未达成」（15px，宽约 100px）｜上限：全角 6／半角 12
    unmet: 'Eksik',
    // 用途：经营改良确认按钮（单列整宽约 270px，15px 字）｜上限：全角 17／半角 31
    confirmUpgrade: 'Yükselt',
    // 用途：升级提交中的按钮文字｜上限：全角 17／半角 31
    upgrading: 'Yükseltiliyor…',
  },
  reason: {
    // 用途：金币不足的禁用原因提示（浮动提示 17px，宽约 260px）｜上限：全角 15／半角 27
    coinsShort: 'Altın yetersiz',
    // 用途：金币差额的禁用原因提示，amount 为缩写数字｜上限：全角 15／半角 27
    coinsMissing: '{amount} altın eksik',
    // 用途：研发按钮禁用原因｜上限：全角 15／半角 27
    researchLocked: 'Önce gerekli araştırmaları yap',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    techLocked: 'Önce gerekli teknolojileri yükselt',
    // 用途：经营改良升级按钮禁用原因｜上限：全角 15／半角 27
    advancedPointsShort: 'İleri Araştırma Puanı yetersiz',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    basicPointsShort: 'Araştırma Puanı yetersiz',
    // 用途：品质抽取按钮禁用原因｜上限：全角 15／半角 27
    nothingResearched: 'Henüz hiçbir tür araştırılmadı',
  },
  time: {
    // 用途：研发详情「基础周期／基础耗时」值，秒（15px，宽约 150px）｜上限：全角 10／半角 18
    seconds: '{s} sn',
    // 用途：同上，整分钟｜上限：全角 10／半角 18
    minutes: '{m} dk',
    // 用途：同上，分钟与秒｜上限：全角 10／半角 18
    minutesSeconds: '{m} dk {s} sn',
  },
  // 筛选值的显示名；内部筛选值不变
  kind: {
    // 用途：查找节点弹窗品类筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Tümü',
    // 用途：同上，原料｜上限：全角 4／半角 7
    raw: 'Ham Madde',
    // 用途：同上，中间产物｜上限：全角 4／半角 7
    intermediate: 'Ara Ürün',
    // 用途：同上，商品｜上限：全角 4／半角 7
    product: 'Mamul',
  },
  cropUse: {
    // 用途：查找节点弹窗作物用途筛选页签（15px，四列约 60px）｜上限：全角 4／半角 7
    all: 'Tüm Kullanımlar',
    // 用途：同上，纺织与染料｜上限：全角 4／半角 7
    textile: 'Tekstil ve Boya',
    // 用途：同上，药草｜上限：全角 4／半角 7
    herb: 'Şifalı Otlar',
    // 用途：同上，酿造｜上限：全角 4／半角 7
    brew: 'Mayalama',
  },
  statusFilter: {
    // 用途：查找节点弹窗研发状态筛选页签（15px，三列约 85px）｜上限：全角 5／半角 10
    all: 'Tüm Durumlar',
    // 用途：同上，已研发｜上限：全角 5／半角 10
    done: 'Araştırıldı',
    // 用途：同上，可研发｜上限：全角 5／半角 10
    ready: 'Araştırılabilir',
  },
  status: {
    // 用途：研发节点状态（树卡片 10.5px，卡内宽约 92px；详情徽章 15px）｜上限：全角 8／半角 15
    done: 'Araştırıldı',
    // 用途：同上，可研发｜上限：全角 8／半角 15
    ready: 'Araştırılabilir',
    // 用途：同上，金币不足｜上限：全角 8／半角 15
    poor: 'Altın Yetersiz',
    // 用途：同上，前置未完成｜上限：全角 8／半角 15
    locked: 'Ön Koşul Eksik',
    // 用途：研发前置行值「未研发」（15px，宽约 100px）｜上限：全角 6／半角 12
    notDone: 'Araştırılmadı',
  },
  recipe: {
    // 用途：研发详情行标签「解锁」（标签列 15px，宽约 100px）｜上限：全角 6／半角 12
    unlocks: 'Açılanlar',
    // 用途：研发详情行标签「单价」｜上限：全角 6／半角 12
    unitPrice: 'Birim Fiyatı',
    // 用途：研发详情行标签「每批总价」｜上限：全角 6／半角 12
    batchTotal: 'Parti Değeri',
    // 用途：研发详情行标签，原料的周期｜上限：全角 6／半角 12
    baseCycle: 'Temel Döngü',
    // 用途：研发详情行标签，加工品的耗时｜上限：全角 6／半角 12
    baseDuration: 'Temel Süre',
    // 用途：查看科技树按钮（整宽约 270px，15px 字）｜上限：全角 17／半角 31
    viewTree: 'Teknoloji Ağacı',
    // 用途：查看来源按钮（整宽约 270px）｜上限：全角 17／半角 31
    viewSource: 'Kaynağı Gör',
    // 用途：研发按钮（整宽约 270px）｜上限：全角 17／半角 31
    research: 'Araştır',
  },
  quality: {
    // 用途：品质抽取结果弹窗标题（18px，宽约 220px）｜上限：全角 12／半角 22
    resultTitle: 'Kalite Çekilişi',
    // 用途：抽取结果行标签（15px，宽约 130px）｜上限：全角 8／半角 15
    drawn: 'Çekiliş tamamlandı',
    // 用途：抽取次数值｜上限：全角 8／半角 15
    times: '{count} kez',
    // 用途：抽取结果每行品质提升值（15px，宽约 100px）｜上限：全角 6／半角 12
    gain: '+{gain} seviye',
    // 用途：品质页说明，各订单普通研发点与每抽消耗（13px，宽约 290px）｜上限：每行全角 22／半角 40，最多 4 行
    note: 'Sipariş tesliminde Araştırma Puanı kazanırsın. Normal {normal}, yüksek bedelli {high}, meydan okuma {challenge}. Her çekiliş {cost} puanla rastgele bir araştırılmış ürünün kalitesini artırır.',
    // 用途：抽取一次按钮（两列大按钮约 135px，15px 字）｜上限：全角 8／半角 15
    drawOne: 'Bir Kez Çek',
    // 用途：全部抽取按钮，count 为次数｜上限：全角 8／半角 15
    drawAll: 'Tümünü Çek ({count})',
    // 用途：已研发品项品质小标题（22px，宽约 290px）｜上限：全角 13／半角 23
    heading: 'Araştırılmış Ürünlerin Kalitesi',
    // 用途：品质列表行状态（13px，宽约 100px）｜上限：全角 7／半角 14
    level: 'Kalite Sv. {level}',
  },
  tech: {
    // 用途：经营改良满级徽章（15px，宽约 270px）｜上限：全角 16／半角 29
    maxed: 'Sv. {level} · En yüksek',
    // 用途：经营改良效果值，市场预测已解锁（15px，宽约 130px）｜上限：全角 8／半角 15
    viewable: 'Görülebilir',
    // 用途：经营改良效果值，市场预测未解锁｜上限：全角 8／半角 15
    locked: 'Kilitli',
    // 用途：前置经营改良等级要求，name 为经营改良名（15px，宽约 170px）｜上限：全角 11／半角 20
    prerequisite: '{name} Sv. {level}',
    // 用途：前置品项要求，name 为品种名｜上限：全角 11／半角 20
    researched: 'Araştırıldı · {name}',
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
    // 用途：商品配方研发减免｜上限：全角 18／半角 32
    recipeDiscount: 'Mamul tariflerinin araştırma indirimi',
    // 用途：鉴定｜上限：全角 18／半角 32
    appraisal: 'Üretimden gelen İleri Araştırma Puanı çarpanı',
    // 用途：工坊提速｜上限：全角 18／半角 32
    workshopSpeed: 'İşlemehane ve atölye hız artışı',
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
    // 用途：农业研发｜上限：全角 18／半角 32
    cropResearch: 'Ekin ve tarım tarifleri araştırma indirimi',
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
    // 用途：畜牧研发｜上限：全角 18／半角 32
    livestockResearch: 'Hayvan türü ve tarif araştırma indirimi',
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
    // 用途：水产研发｜上限：全角 18／半角 32
    fishResearch: 'Balık türü ve tarif araştırma indirimi',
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
    // 用途：矿业研发｜上限：全角 18／半角 32
    miningResearch: 'Cevher türü ve tarif araştırma indirimi',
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
    marketPromotion: 'Dalgalanmada fiyat artışı olasılığı',
    // 用途：溢价销售｜上限：全角 18／半角 32
    premiumSales: 'Yeni piyasa tavan fiyat çarpanı',
    // 用途：商路调度｜上限：全角 18／半角 32
    merchantRestock: 'Tüccarın günlük tezgâh yenileme hakkı',
    // 用途：采购议价｜上限：全角 18／半角 32
    merchantBargaining: 'Tüccar fiyatının depo fiyatına oranı',
    // 用途：商路拓展｜上限：全角 18／半角 32
    orderExpansion: 'Günlük yeni ve açık yüksek bedelli sipariş sınırı',
    // 用途：客户协商｜上限：全角 18／半角 32
    orderNegotiation: 'Günlük sipariş değiştirme hakkı',
    // 用途：订单溢价｜上限：全角 18／半角 32
    orderPremium: 'Yüksek bedelli ve meydan okuma sipariş çarpanı',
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
    // 用途：研发树工具条「只看可研发」开关（15px，开关宽约 82px，含勾选框）｜上限：全角 4／半角 7
    readyToggle: 'Araştırılabilir',
    // 用途：研发树图例，仅显示可升级（12px，宽约 274px）｜上限：全角 22／半角 41
    readyOnlyTech: 'Yalnız yükseltilebilir öğeler',
    // 用途：研发树图例，仅显示可研发｜上限：全角 22／半角 41
    readyOnlyRecipe: 'Yalnız araştırılabilir öğeler',
    // 用途：研发树缩到色块时的图例（经营改良），count 为节点数｜上限：全角 22／半角 41
    markerTech: 'Yeşil tamam · Altın yükseltilebilir · {count} öğe',
    // 用途：研发树缩到色块时的图例（品种配方）｜上限：全角 22／半角 41
    markerRecipe: 'Yeşil tamam · Altın araştırılabilir · {count} öğe',
    // 用途：经营改良树图例｜上限：全角 22／半角 41
    legendGrouped: 'Kahve ön koşul · Yeşil sonraki',
    // 用途：品种配方树图例｜上限：全角 22／半角 41
    legend: 'Ön koşul üstte · Kahve ön koşul · Yeşil sonraki',
    // 用途：研发树空状态，只看可升级（16px，宽约 274px）｜上限：全角 17／半角 31
    emptyReadyTech: 'Yükseltilebilir öğe yok',
    // 用途：研发树空状态，只看可研发｜上限：全角 17／半角 31
    emptyReadyRecipe: 'Araştırılabilir öğe yok',
    // 用途：研发树空状态｜上限：全角 17／半角 31
    empty: 'Araştırma öğesi yok',
    // 用途：缩放按钮禁用原因，只看可升级且为空（17px 浮动提示，宽约 260px）｜上限：全角 15／半角 27
    noneReadyTech: 'Şu anda yükseltilebilir öğe yok',
    // 用途：缩放按钮禁用原因，只看可研发且为空｜上限：全角 15／半角 27
    noneReadyRecipe: 'Şu anda araştırılabilir öğe yok',
    // 用途：缩放按钮禁用原因，树为空｜上限：全角 15／半角 27
    nothing: 'Burası henüz boş',
  },
};

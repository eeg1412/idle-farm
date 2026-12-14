// 逻辑层（src/game）条目的显示文字：任务标题与条件（objective，键为任务 ID）、
// 永久经营改良名称（tech，键为改良 key）、改良效果标签（techEffect）与单位（techUnit，键为
// techOffer().effect 的 effectKey／unit）、来源与任务分支分类名称（source）。
// 由 src/i18n/game-text.js 读取；逻辑层只保存 ID 与内部值，不读取本文件。
// 上限按 320 逻辑像素竖屏计算：任务卡片文字区约 180px（页宽 304 − 卡片内边距 20 − 配图 88 − 间距 16），
// 标题 22px、条件 15px；大地图任务气泡宽 128px、12px 字，扣除边距与前缀「任务 · 」后约 72px；
// 改良节点卡宽 110px（文字区 102px）、14px 字、2 行。
// 参数：{target} 为已格式化的目标数；{count} 为研究次数。
export default {
  objective: {
    firstHarvest: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'İlk Hasat',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} adet buğdayı depoya koy',
    },
    firstFlour: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Un Öğüt',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} adet Buğday Unu işle ve depola',
    },
    breadRecipe: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Köy Ekmeği Aç',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Paketli Köy Ekmeği tarifini aç',
    },
    firstBread: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Köy Ekmeği Pişir',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} adet Paketli Köy Ekmeği üret ve depola',
    },
    firstOrder: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'İlk Siparişi Tamamla',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} sipariş teslim et',
    },
    firstSale: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'İlk Satış',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Depodan veya siparişle en az {target} adet gönder',
    },
    firstPlot: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Tarlaları Genişlet',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda en az {target} ek tarla al',
    },
    firstUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Tarla Yükselt',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir tarlayı {target}. seviyeye yükselt',
    },
    firstSeed: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Şeker Kamışı Aç',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Şeker kamışı tohumunu aç',
    },
    firstSwitch: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Yeni Ekin Dik',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir tarlaya buğday dışında bir ekin ek',
    },
    reserveStock: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Stok Sakla',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir ürün için sıfırdan fazla stok sakla',
    },
    addProcessor: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'İşleme Tezgâhı Ekle',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} işleme tezgâhın olsun',
    },
    addRefinery: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Atölye Tezgâhı Ekle',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} atölye tezgâhın olsun',
    },
    stationUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Tezgâh Yükselt',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir işleme veya atölye tezgâhını {target}. seviyeye yükselt',
    },
    recipeTrio: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Tarifleri Çoğalt',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} mamul tarifi aç',
    },
    fieldLevel10: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: '10. Seviye Tarla',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir tarlayı {target}. seviyeye yükselt',
    },
    codex20: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Katalog Kaydı',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} katalog ürünü aç',
    },
    livestockIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İlk Ağılı Kur',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda en az {target} ağıl al',
    },
    collectLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İlk Hayvansal Ürün',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} hayvansal ürün üret ve depola',
    },
    buildLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İkinci Ağılı Kur',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda en az {target} ağıl al',
    },
    livestockUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Ağıl Yükselt',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir ağılı {target}. seviyeye yükselt',
    },
    firstLivestockProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Hayvansal Ürün İşle',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} hayvansal ara ürün işle ve depola',
    },
    fishIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İlk Balık Havuzunu Kur',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda en az {target} balık havuzu al',
    },
    collectFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İlk Balık',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} balık yetiştir ve depola',
    },
    buildFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İkinci Balık Havuzunu Kur',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda en az {target} balık havuzu al',
    },
    fishUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Balık Havuzu Yükselt',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir balık havuzunu {target}. seviyeye yükselt',
    },
    firstFishProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Su Ürünü İşle',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} balıkçılık ara ürünü işle ve depola',
    },
    miningIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İlk Madeni Kur',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda en az {target} maden al',
    },
    collectMining: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İlk Maden Ürünü',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} maden ürünü çıkar ve depola',
    },
    buildMine: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'İkinci Madeni Kur',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda en az {target} maden al',
    },
    miningUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Maden Yükselt',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir madeni {target}. seviyeye yükselt',
    },
    firstMiningProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Maden Ürünü İşle',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} maden ara ürünü işle ve depola',
    },
    firstMixedProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Karma Mamul Üret',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} karma mamul üret ve depola',
    },
    newFarm: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Çiftlik Devri',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Çiftliği toplamda en az {target} kez sat',
    },
    firstTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Kalıcı Teknoloji',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Kalıcı teknolojilerin toplam seviyesi {target} olsun',
    },
    delegationTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Vardiya Süresi',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: '「Vardiya Süresi」 teknolojisini {target}. seviyeye yükselt',
    },
    moreFields: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Daha Çok Tarla',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} ek tarla sahibi ol',
    },
    farmIncome: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Satış Geliri',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplam satış gelirin {target} altına ulaşsın',
    },
    recipeCollection: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Atölye Tarifleri',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} mamul tarifi aç',
    },
    qualityCollection: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} Araştırma',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda {target} araştırma yap',
    },
    milleCrepe: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tropik Krep Pastası',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bu mamulden en az {target} adet üret ve depola',
    },
    qualityMaster: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} Araştırma',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda {target} araştırma yap',
    },
    threeSectorGift: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Şisolu Balık ve Et Sulu Milföy',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bu mamulden en az {target} adet üret ve depola',
    },
    collection100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Katalogda 100 Ürün',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} katalog ürünü aç',
    },
    collection200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Katalogda 200 Ürün',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} katalog ürünü aç',
    },
    collection300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Katalogda 300 Ürün',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} katalog ürünü aç',
    },
    collection400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Katalogda 400 Ürün',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} katalog ürünü aç',
    },
    collectionTier: {
      // 用途：任务页任务卡片标题，500 种起的图鉴档位共用，{target} 为档位数｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Katalogda {target} Ürün',
      // 用途：任务页任务卡片条件说明，500 种起的图鉴档位共用｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'En az {target} katalog ürünü aç',
    },
    quality25: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} Araştırma',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda {target} araştırma yap',
    },
    quality50: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} Araştırma',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda {target} araştırma yap',
    },
    quality200: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} Araştırma',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda {target} araştırma yap',
    },
    quality400: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} Araştırma',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Toplamda {target} araştırma yap',
    },
    facilityLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '50. Seviye Tesis',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir tarla, ağıl, balık havuzu veya madeni {target}. seviyeye yükselt',
    },
    facilityLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '100. Seviye Tesis',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir tarla, ağıl, balık havuzu veya madeni {target}. seviyeye yükselt',
    },
    facilityLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '200. Seviye Tesis',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir tarla, ağıl, balık havuzu veya madeni {target}. seviyeye yükselt',
    },
    facilityLevel400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '400. Seviye Tesis',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir tarla, ağıl, balık havuzu veya madeni {target}. seviyeye yükselt',
    },
    stationLevel10: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '10. Seviye Tezgâh',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir işleme veya atölye tezgâhını {target}. seviyeye yükselt',
    },
    stationLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '50. Seviye Tezgâh',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir işleme veya atölye tezgâhını {target}. seviyeye yükselt',
    },
    stationLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '100. Seviye Tezgâh',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir işleme veya atölye tezgâhını {target}. seviyeye yükselt',
    },
    stationLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '200. Seviye Tezgâh',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bir işleme veya atölye tezgâhını {target}. seviyeye yükselt',
    },
    techLevel25: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '25 Teknoloji Seviyesi',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Kalıcı teknolojilerin toplam seviyesi {target} olsun',
    },
    techLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '100 Teknoloji Seviyesi',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Kalıcı teknolojilerin toplam seviyesi {target} olsun',
    },
    techLevel300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '300 Teknoloji Seviyesi',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Kalıcı teknolojilerin toplam seviyesi {target} olsun',
    },
    techLevel600: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '600 Teknoloji Seviyesi',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Kalıcı teknolojilerin toplam seviyesi {target} olsun',
    },
    techLevel900: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '900 Teknoloji Seviyesi',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Kalıcı teknolojilerin toplam seviyesi {target} olsun',
    },
    techLevel1200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tüm Teknolojiler',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Kalıcı teknolojilerin toplam seviyesi {target} olsun',
    },
    runs5: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Beş Çiftlik Devri',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Çiftliği toplamda en az {target} kez sat',
    },
    runs20: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Yirmi Çiftlik Devri',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Çiftliği toplamda en az {target} kez sat',
    },
    runs50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Elli Çiftlik Devri',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Çiftliği toplamda en az {target} kez sat',
    },
    runs100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Yüz Çiftlik Devri',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Çiftliği toplamda en az {target} kez sat',
    },
    livestockTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Sığır Çiftliği',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Etlik sarı sığır türünü aç',
    },
    fishTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Mersin Balığı Havuzu',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Mersin balığı türünü aç',
    },
    miningTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Değerli Taş Madeni',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Ham ametisti aç',
    },
    miningProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Bakır Tepside Levrek',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Bu mamulden en az {target} adet üret ve depola',
    },
  },
  tech: {
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    cropLines: 'Tarla genişletme',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    livestockLines: 'Ağıl genişletme',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    fishLines: 'Balık havuzu genişletme',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    miningLines: 'Maden genişletme',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorLines: 'İşlemehane genişletme',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refineryLines: 'Atölye genişletme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    recipeDiscount: 'Tarif Notları',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropBuy: 'Tarla Pazarlığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropUpgrade: 'Tarla Islahı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropYield: 'Bereketli Hasat',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropProcessing: 'Hızlı Tarım İşleme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropCycle: 'Hızlı Ekin Yetiştirme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropRefining: 'Tarım Üretim Ustalığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    appraisal: 'İşletme Değerleme',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorSpeed: 'Hızlı İşlemehane',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refinerySpeed: 'Hızlı Atölye',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    delegation: 'Vardiya Süresi',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockBuy: 'Ağıl Pazarlığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockUpgrade: 'Ağıl Islahı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockYield: 'Sürü Yetiştirme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockProcessing: 'Hızlı Hayvansal İşleme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockCycle: 'Hızlı Hayvan Yetiştirme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockRefining: 'Hayvansal Üretim Ustalığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishBuy: 'Havuz Pazarlığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishUpgrade: 'Havuz Islahı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishYield: 'Balık Sürüsü',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishProcessing: 'Hızlı Balık İşleme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishCycle: 'Hızlı Balık Yetiştirme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishRefining: 'Balık Üretim Ustalığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningBuy: 'Maden Pazarlığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningUpgrade: 'Maden Islahı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningYield: 'Maden Verimi',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningProcessing: 'Hızlı Cevher İşleme',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningCycle: 'Hızlı Maden Çıkarma',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningRefining: 'Maden Üretim Ustalığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    basicResearchRate: 'Araştırma Puanı Çarpanı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketForecast: 'Piyasa Tahmini',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketManipulation: 'Piyasa Kontrolü',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketPromotion: 'Piyasa Tanıtımı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    premiumSales: 'Primli Satış',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantRestock: 'Tüccar Tedariki',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantBargaining: 'Alım Pazarlığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderExpansion: 'Ticaret Ağı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderNegotiation: 'Müşteri Pazarlığı',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderPremium: 'Sipariş Primi',
  },
  techEffect: {
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    cropLines: 'Kalıcı ek tarla',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    livestockLines: 'Kalıcı ek ağıl',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    fishLines: 'Kalıcı ek balık havuzu',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    miningLines: 'Kalıcı ek maden',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorLines: 'Kalıcı ek işleme tezgâhı',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refineryLines: 'Kalıcı ek atölye tezgâhı',
    // 用途：改良详情弹窗效果行标签，研究解锁新配方的概率（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    unlockChance: 'Yeni tarif açma olasılığı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    yield: 'Verim Artışı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    appraisalRate: 'Değerleme Çarpanı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    speed: 'Üretim Hızı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    basicResearchRate: 'Araştırma Puanı Çarpanı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketResets: 'Günlük Yenileme',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketForecast: 'Yarının İlk Piyasası',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    risingShare: "Yükselen ürün oranı",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    maxPriceRate: 'Tavan Fiyat Çarpanı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantRestocks: 'Günlük Tezgâh Yenileme',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantPriceRate: 'Tüccar Fiyat Çarpanı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderCapacity: 'Günlük ve Açık Sipariş Sınırı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderReplacements: 'Günlük Değiştirme Hakkı',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderRewardRate: 'Yeni Sipariş Ödeme Çarpanı',
    // 用途：改良详情弹窗效果行标签（无效果定义的改良默认值）｜上限：每行全角 12／半角 21，最多 2 行
    costDiscount: 'Maliyet İndirimi',
    // 用途：改良详情弹窗效果行标签（代管时长）｜上限：每行全角 12／半角 21，最多 2 行
    offlineLimit: 'Çevrimdışı Üretim Sınırı',
  },
  techUnit: {
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    plot: 'adet',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    site: 'adet',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    pond: 'adet',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    mine: 'adet',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    station: 'adet',
    // 用途：改良详情弹窗效果数值后缀（紧接数值）｜上限：全角 2／半角 4
    percent: '%',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    multiplier: 'kat',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    times: 'kez',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    orders: 'sipariş',
    // 用途：代管时长效果单位（研究页按时长格式显示，本词条为单位名）｜上限：全角 2／半角 4
    minutes: 'dk',
  },
  source: {
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    processor: 'İşlemehane',
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    refinery: 'Atölye',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    crop: 'Tarım',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    livestock: 'Hayvancılık',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    fish: 'Balıkçılık',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    mining: 'Madencilik',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    general: 'Genel',
    // 用途：仓库、图鉴来源筛选页签「全部」（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    all: 'Tümü',
    // 用途：任务分支分类名称（复合商品）｜上限：全角 3／半角 6
    mixed: 'Karma',
    // 用途：任务分支分类名称（经营）｜上限：全角 3／半角 6
    management: 'Yönetim',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    market: 'Piyasa',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    merchant: 'Gezgin Tüccar',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    orders: 'Siparişler',
  },
};

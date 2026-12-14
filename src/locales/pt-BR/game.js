// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。逻辑层（src/game）条目的显示文字：任务标题与条件（objective，键为任务 ID）、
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
      title: 'Primeira colheita',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Armazene pelo menos {target} un. de trigo',
    },
    firstFlour: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Moer farinha',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Processe e armazene pelo menos {target} un. de farinha',
    },
    breadRecipe: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Desbloquear pão',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie a receita de pão rústico em pacote',
    },
    firstBread: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Assar pão rústico',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Fabrique e armazene pelo menos {target} un. de pão rústico em pacote',
    },
    firstOrder: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Primeiro pedido',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Entregue pelo menos {target} pedido(s)',
    },
    firstSale: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Primeira venda',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Venda ou entregue pelo menos {target} un. pelo armazém ou por pedidos',
    },
    firstPlot: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Expandir a lavoura',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Compre pelo menos {target} terreno(s) adicional(is) ao todo',
    },
    firstUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Melhorar terreno',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um terreno ao nível {target}',
    },
    firstSeed: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Desbloquear cana',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie sementes de cana-de-açúcar',
    },
    firstSwitch: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Trocar de cultura',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Plante uma cultura diferente de trigo em qualquer terreno',
    },
    reserveStock: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Estoque mínimo',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Defina um estoque mínimo maior que 0 para qualquer item',
    },
    addProcessor: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Novo posto de processamento',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Tenha pelo menos {target} postos de processamento',
    },
    addRefinery: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Novo posto de fabricação',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Tenha pelo menos {target} postos de fabricação',
    },
    stationUpgrade: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Melhorar posto',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um posto de processamento ou fabricação ao nível {target}',
    },
    recipeTrio: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Ampliar receitas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} receitas de produtos',
    },
    fieldLevel10: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Terreno no nível dez',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um terreno ao nível {target}',
    },
    codex20: {
      // 用途：任务页任务卡片标题、大地图任务气泡「任务 · 名称」｜上限：全角 6／半角 10
      title: 'Itens no catálogo',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} itens do catálogo',
    },
    livestockIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Primeiro criatório',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Compre pelo menos {target} criatório(s) ao todo',
    },
    collectLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Primeiro item da criação',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Produza e armazene pelo menos {target} un. da criação',
    },
    buildLivestock: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Segundo criatório',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Compre pelo menos {target} criatório(s) ao todo',
    },
    livestockUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Melhorar criatório',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um criatório ao nível {target}',
    },
    firstLivestockProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Processar insumos pecuários',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Processe e armazene pelo menos {target} intermediário(s) pecuário(s)',
    },
    fishIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Primeiro viveiro',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Compre pelo menos {target} viveiro(s) ao todo',
    },
    collectFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Primeiro peixe no armazém',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Crie e armazene pelo menos {target} peixe(s)',
    },
    buildFish: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Segundo viveiro',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Compre pelo menos {target} viveiro(s) ao todo',
    },
    fishUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Melhorar viveiro',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um viveiro ao nível {target}',
    },
    firstFishProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Processar pescado',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Processe e armazene pelo menos {target} intermediário(s) de pescado',
    },
    miningIntro: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Primeira mina',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Compre pelo menos {target} mina(s) ao todo',
    },
    collectMining: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Primeiro minério no armazém',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Extraia e armazene pelo menos {target} un. de minério',
    },
    buildMine: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Segunda mina',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Compre pelo menos {target} mina(s) ao todo',
    },
    miningUpgrade: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Melhorar mina',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve uma mina ao nível {target}',
    },
    firstMiningProcessing: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Processar minério',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Processe e armazene pelo menos {target} intermediário(s) mineral(is)',
    },
    firstMixedProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Fabricar produto combinado',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Fabrique e armazene pelo menos {target} produto(s) combinado(s)',
    },
    newFarm: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Venda da fazenda',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Venda a fazenda pelo menos {target} vez(es) ao todo',
    },
    firstTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tecnologia permanente',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} níveis somados de tecnologias permanentes',
    },
    delegationTech: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Gestão offline',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve a tecnologia permanente 「Gestão offline」 ao nível {target}',
    },
    moreFields: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Expansão da lavoura',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Tenha pelo menos {target} terreno(s) adicional(is)',
    },
    farmIncome: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Receita de vendas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} moedas em vendas totais',
    },
    recipeCollection: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Receitas de fabricação',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} receitas de produtos',
    },
    qualityCollection: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} pesquisas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Faça {target} pesquisas ao todo',
    },
    milleCrepe: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Caixa-presente de bolo de crepes com frutas tropicais',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Fabrique e armazene pelo menos {target} un. deste produto',
    },
    qualityMaster: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} pesquisas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Faça {target} pesquisas ao todo',
    },
    threeSectorGift: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Caixa-presente de mil-folhas de shiso, dois peixes e molho bovino',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Fabrique e armazene pelo menos {target} un. deste produto',
    },
    collection100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Cem itens no catálogo',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} itens do catálogo',
    },
    collection200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Duzentos itens no catálogo',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} itens do catálogo',
    },
    collection300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Trezentos itens no catálogo',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} itens do catálogo',
    },
    collection400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Quatrocentos itens no catálogo',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} itens do catálogo',
    },
    collectionTier: {
      // 用途：任务页任务卡片标题，500 种起的图鉴档位共用，{target} 为档位数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{target} itens no catálogo',
      // 用途：任务页任务卡片条件说明，500 种起的图鉴档位共用｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie pelo menos {target} itens do catálogo',
    },
    quality25: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} pesquisas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Faça {target} pesquisas ao todo',
    },
    quality50: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} pesquisas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Faça {target} pesquisas ao todo',
    },
    quality200: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} pesquisas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Faça {target} pesquisas ao todo',
    },
    quality400: {
      // 用途：任务页任务卡片标题，{count} 为研究次数｜上限：每行全角 8／半角 14，最多 2 行
      title: '{count} pesquisas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Faça {target} pesquisas ao todo',
    },
    facilityLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Instalação no nível 50',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um terreno, criatório, viveiro ou mina ao nível {target}',
    },
    facilityLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Instalação no nível 100',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um terreno, criatório, viveiro ou mina ao nível {target}',
    },
    facilityLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Instalação no nível 200',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um terreno, criatório, viveiro ou mina ao nível {target}',
    },
    facilityLevel400: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Instalação no nível 400',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um terreno, criatório, viveiro ou mina ao nível {target}',
    },
    stationLevel10: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Posto no nível 10',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um posto de processamento ou fabricação ao nível {target}',
    },
    stationLevel50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Posto no nível 50',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um posto de processamento ou fabricação ao nível {target}',
    },
    stationLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Posto no nível 100',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um posto de processamento ou fabricação ao nível {target}',
    },
    stationLevel200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Posto no nível 200',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Eleve um posto de processamento ou fabricação ao nível {target}',
    },
    techLevel25: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '25 níveis de tecnologia',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} níveis somados de tecnologias permanentes',
    },
    techLevel100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '100 níveis de tecnologia',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} níveis somados de tecnologias permanentes',
    },
    techLevel300: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '300 níveis de tecnologia',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} níveis somados de tecnologias permanentes',
    },
    techLevel600: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '600 níveis de tecnologia',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} níveis somados de tecnologias permanentes',
    },
    techLevel900: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: '900 níveis de tecnologia',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} níveis somados de tecnologias permanentes',
    },
    techLevel1200: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Tecnologias no máximo',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Alcance {target} níveis somados de tecnologias permanentes',
    },
    runs5: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Cinco vendas da fazenda',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Venda a fazenda pelo menos {target} vez(es) ao todo',
    },
    runs20: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Vinte vendas da fazenda',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Venda a fazenda pelo menos {target} vez(es) ao todo',
    },
    runs50: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Cinquenta vendas da fazenda',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Venda a fazenda pelo menos {target} vez(es) ao todo',
    },
    runs100: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Cem vendas da fazenda',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Venda a fazenda pelo menos {target} vez(es) ao todo',
    },
    livestockTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Fazenda de gado de corte',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie o gado amarelo de corte',
    },
    fishTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Viveiro de esturjão',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie o esturjão',
    },
    miningTop: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Mina de gemas',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Desbloqueie a ametista bruta',
    },
    miningProduct: {
      // 用途：任务页任务卡片标题｜上限：每行全角 8／半角 14，最多 2 行
      title: 'Fatias de robalo em bandeja lacrada de cobre estanhado',
      // 用途：任务页任务卡片条件说明｜上限：多行，每行全角 12／半角 21，容器随内容增高
      condition: 'Fabrique e armazene pelo menos {target} un. deste produto',
    },
  },
  tech: {
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    cropLines: 'Mais terrenos',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    livestockLines: 'Mais criatórios',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    fishLines: 'Mais viveiros',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    miningLines: 'Mais minas',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorLines: 'Ampliar processamento',
    // 用途：经营改良节点名与详情标题（约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refineryLines: 'Ampliar fabricação',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    recipeDiscount: 'Caderno de receitas',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropBuy: 'Negociação de terrenos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropUpgrade: 'Reforma de terrenos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropYield: 'Cultivo produtivo',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropProcessing: 'Processamento agrícola ágil',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropCycle: 'Ciclos agrícolas mais curtos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    cropRefining: 'Especialização em produtos agrícolas',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    appraisal: 'Avaliação da fazenda',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    processorSpeed: 'Processamento rápido',
    // 用途：经营改良节点卡、查找、详情标题和管理员帮助（节点约 105px，15px 字）｜上限：每行全角 7／半角 12，最多 2 行
    refinerySpeed: 'Fabricação rápida',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    delegation: 'Gestão offline',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockBuy: 'Negociação de criatórios',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockUpgrade: 'Reforma de criatórios',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockYield: 'Criação de rebanhos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockProcessing: 'Processamento pecuário ágil',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockCycle: 'Ciclos pecuários mais curtos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    livestockRefining: 'Especialização em produtos pecuários',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishBuy: 'Negociação de viveiros',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishUpgrade: 'Reforma de viveiros',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishYield: 'Criação de cardumes',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishProcessing: 'Processamento de pescado ágil',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishCycle: 'Ciclos de criação de peixes mais curtos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    fishRefining: 'Especialização em produtos de pescado',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningBuy: 'Negociação de minas',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningUpgrade: 'Reforma de minas',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningYield: 'Extração produtiva',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningProcessing: 'Processamento mineral ágil',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningCycle: 'Ciclos de extração mais curtos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    miningRefining: 'Especialização em produtos minerais',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    basicResearchRate: 'Pontos de pesquisa básicos',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketForecast: 'Previsão de mercado',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketManipulation: 'Manipulação de mercado',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    marketPromotion: 'Promoção de mercado',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    premiumSales: 'Venda com ágio',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantRestock: 'Rotas do mercador',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    merchantBargaining: 'Negociação de compras',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderExpansion: 'Expansão comercial',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderNegotiation: 'Negociação com clientes',
    // 用途：研究页经营改良节点卡名称、改良详情弹窗标题、管理员帮助台词｜上限：每行全角 7／半角 13，最多 2 行
    orderPremium: 'Ágio dos pedidos',
  },
  techEffect: {
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    cropLines: 'Terrenos extras permanentes',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    livestockLines: 'Criatórios extras permanentes',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    fishLines: 'Viveiros extras permanentes',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    miningLines: 'Minas extras permanentes',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    processorLines: 'Postos de processamento extras permanentes',
    // 用途：经营改良详情永久新增产线标签（约 180px，15px 字）｜上限：每行全角 12／半角 21，最多 2 行
    refineryLines: 'Postos de fabricação extras permanentes',
    // 用途：改良详情弹窗效果行标签，研究解锁新配方的概率（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    unlockChance: 'Chance de nova receita na pesquisa',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    yield: 'Aumento da produção',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    appraisalRate: 'Multiplicador de avaliação',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    speed: 'Aumento de velocidade',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    basicResearchRate: 'Multiplicador de pontos de pesquisa básicos',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketResets: 'Redefinições diárias',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    marketForecast: 'Primeira cotação de amanhã',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    risingShare: "Parcela de itens em alta",
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    maxPriceRate: 'Multiplicador máximo de venda',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantRestocks: 'Renovações manuais por dia',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    merchantPriceRate: 'Multiplicador do preço do mercador',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderCapacity: 'Limite diário e simultâneo',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderReplacements: 'Trocas por dia',
    // 用途：改良详情弹窗效果行标签（研究页对未单列说明的改良使用）｜上限：每行全角 12／半角 21，最多 2 行
    orderRewardRate: 'Multiplicador do pagamento de novos pedidos',
    // 用途：改良详情弹窗效果行标签（无效果定义的改良默认值）｜上限：每行全角 12／半角 21，最多 2 行
    costDiscount: 'Redução no custo',
    // 用途：改良详情弹窗效果行标签（代管时长）｜上限：每行全角 12／半角 21，最多 2 行
    offlineLimit: 'Limite de produção offline',
  },
  techUnit: {
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    plot: 'un.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    site: 'un.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    pond: 'un.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    mine: 'un.',
    // 用途：经营改良详情和等级表新增数量单位（约 36px，15px 字）｜上限：全角 2／半角 4
    station: 'un.',
    // 用途：改良详情弹窗效果数值后缀（紧接数值）｜上限：全角 2／半角 4
    percent: '%',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    multiplier: '×',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    times: 'vez(es)',
    // 用途：改良详情弹窗效果数值后缀（数值后空一格）｜上限：全角 2／半角 4
    orders: 'pedidos',
    // 用途：代管时长效果单位（研究页按时长格式显示，本词条为单位名）｜上限：全角 2／半角 4
    minutes: 'min',
  },
  source: {
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    processor: 'Processamento',
    // 用途：经营改良研究树分组标题（约 256px，16px 字）与查找筛选（约 56px，15px 字）｜上限：标题全角 16／半角 29，页签全角 3／半角 6
    refinery: 'Fabricação',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    crop: 'Agricultura',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    livestock: 'Pecuária',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    fish: 'Pescado',
    // 用途：仓库、图鉴来源筛选页签与研究页分组名称（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    mining: 'Mineração',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    general: 'Geral',
    // 用途：仓库、图鉴来源筛选页签「全部」（5 格页签，每格约 56px，15px 字）｜上限：全角 3／半角 6
    all: 'Tudo',
    // 用途：任务分支分类名称（复合商品）｜上限：全角 3／半角 6
    mixed: 'Combinado',
    // 用途：任务分支分类名称（经营）｜上限：全角 3／半角 6
    management: 'Gestão',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    market: 'Mercado',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    merchant: 'Mercador',
    // 用途：研究页经营改良分组名称｜上限：全角 3／半角 6
    orders: 'Pedidos',
  },
};

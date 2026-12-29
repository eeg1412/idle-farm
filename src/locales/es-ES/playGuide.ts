// 玩法引导（src/view/play-guide-text.ts）的全部文字：询问按钮、「不再提示」确认窗、课名、
// 各课询问句与引导句、地图段与页面段亮圈旁的小气泡台词。式样见 docs/tasks/2026-12-17-guided-play.md §9、§15.3。
// 讲解者为课的引导岗位的当班角色：游戏时钟 06:00–22:00 为该岗位当前外观的管理员（female／male 两版），
// 22:00–06:00 为夜班代工机器人，机器人只有 robot 一套，男女外观共用。
// talk：询问句、引导句显示在讲解者头顶气泡：320 逻辑像素竖屏下气泡文字区 268px，15px 字，每行全角 17／半角 32，最多 4 行；
// 每句上限全角 24。「」括起的词显示为红色强调。
// tips：小气泡显示在亮圈旁：14px 字，最大宽 240 逻辑像素（含左侧头像），最多 2 行；固定部分上限全角 12，
// 代入名称后不超过 2 行（每行容纳字数取决于头像宽与内边距，由 src/view/onboarding-overlay.ts 实现，待确认）。
// 占位符：{action} 安排按钮文字、{item} 品项名、{buy} 购买按钮文字、{building} 建筑名（沿用导航页名）、
// {place} 胶囊加速类别名（沿用 production.capsuleCategory）、{lesson} 课名（lessonNames）。
export default {
  ask: {
    // 用途：询问气泡台词下方左键，同意教学（两键并排，高 44、间距 8，每键宽 =（气泡宽 − 28）÷ 2；320 竖屏下每键约 130px，文字区约 122px，15px 字 compactLabel，单行，超宽等比缩小）｜上限：全角 8／半角 14（按 122 ÷ 15、122 ÷ 8.25 推算，未验证）
    teach: 'Enséñame',
    // 用途：询问气泡台词下方右键，拒绝教学并打开「不再提示」确认窗（尺寸同左键）｜上限：全角 8／半角 14（推算依据同左键，未验证）
    skip: 'No, gracias',
  },
  decline: {
    // 用途：「不再提示」居中确认窗标题（src/view/center-confirm.ts，卡宽 288px，标题区 256px，20px 字，单行）｜上限：全角 12／半角 23
    title: 'No volver a preguntar',
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，最多 4 行
    body: 'La guía de 「{lesson}」 no volverá a aparecer. ¿Seguro que quieres omitirla?',
    // 左键「取消」沿用 common.cancel，不在本分类重复收录
    // 用途：「不再提示」确认窗右键，写入不再提示（按钮宽 122px，文字区 106px，16px 字，最多 2 行）｜上限：全角 6／半角 12
    confirm: 'No preguntar',
  },
  // 课名，键为课 ID；代入确认窗正文 {lesson}
  lessonNames: {
    // 用途：课 field 课名｜上限：全角 6／半角 12
    field: 'Agricultura',
    // 用途：课 processing 课名｜上限：全角 6／半角 12
    processing: 'Procesado',
    // 用途：课 research 课名｜上限：全角 6／半角 12
    research: 'Investigación',
    // 用途：课 refining 课名｜上限：全角 6／半角 12
    refining: 'Fabricación',
    // 用途：课 orders 课名｜上限：全角 6／半角 12
    orders: 'Pedidos',
    // 用途：课 upgrade 课名｜上限：全角 6／半角 12
    upgrade: 'Mejorar',
    // 用途：课 livestock 课名｜上限：全角 6／半角 12
    livestock: 'Ganadería',
    // 用途：课 fish 课名｜上限：全角 6／半角 12
    fish: 'Acuicultura',
    // 用途：课 mine 课名｜上限：全角 6／半角 12
    mine: 'Minería',
    // 用途：课 capsule 课名｜上限：全角 6／半角 12
    capsule: 'Cápsulas espaciotemporales',
    // 用途：课 expedition 课名｜上限：全角 6／半角 12
    expedition: 'Expedición',
    // 用途：课 merchantTrade 课名｜上限：全角 6／半角 12
    merchantTrade: 'Comercio',
    // 用途：课 market 课名｜上限：全角 6／半角 12
    market: 'Precios',
    // 用途：课 tech 课名｜上限：全角 6／半角 12
    tech: 'Mejoras',
    // 用途：课 sellFarm 课名｜上限：全角 6／半角 12
    sellFarm: 'Vender finca',
    // 用途：课 commerce 课名｜上限：全角 6／半角 12
    commerce: 'Comercio',
    // 用途：课 house 课名｜上限：全角 6／半角 12
    house: 'Casas',
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Ese campo está libre. ¿Sembramos algo?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Ven a Campos. Elegiremos semillas con calma.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: '¡Qué pena de campo vacío! ¿Te ayudo a sembrar?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Ven a Campos, a ver qué sembramos.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Campo libre. ¿Cargar guía de siembra?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Campos. Sigue la guía.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: '¡Puesto libre y material! ¿Empezamos?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: '¡Ven a Procesado y manos a la obra!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Hay material. ¿Hacemos un lote juntos?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'Ven a Procesado, vamos paso a paso.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Procesado listo. ¿Cargar guía de inicio?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Procesado. Sigue la guía.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: '¡100 puntos básicos! ¿Investigamos?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: '¡Ven a 「Investigación」! ¿Qué aprenderemos?' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Tus puntos dan para una vez. ¿Te cuento?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Ven a 「Investigación」. Veamos el resultado.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 puntos básicos de investigación. ¿Cargar guía?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Investigación. Sigue la guía.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Ya hay material. ¿Aprendemos a fabricar?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Ven a Fabricación, pero con las manos limpias.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'Tenemos material. ¿Te enseño el oficio?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'En Fabricación te enseño a elegir receta.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Fabricación lista. ¿Cargar guía inicial?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Fabricación. Sigue la guía.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: '¡Oye, hay un pedido! ¿Te enseño a aceptarlo?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: '¡No te pierdas! Pedidos queda por aquí.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Hay un pedido. ¿Lo aceptamos juntos?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Veamos en Pedidos qué pide el cliente.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Nuevo pedido. ¿Cargar guía de aceptación?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Destino: Pedidos. Sigue la guía.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: 'Lo conté dos veces. ¿Vamos a entregar?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: '¡A Pedidos! No hagamos esperar al cliente.' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Ya está el pedido. ¿Vamos a entregarlo?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Ve a Pedidos y repasemos antes de entregar.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Pedido listo. ¿Cargar guía de entrega?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Destino: Pedidos. Sigue la guía.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Ya hay monedas. ¿Mejoramos un campo?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'En Campos te enseñaré cuál podemos mejorar.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Mejorar da más cosecha. ¿Te enseño cómo?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Vamos a Campos. ¿Nos saldrá a cuenta?' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Monedas suficientes. ¿Guía de mejora de campos?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Campos. Sigue la guía.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: '¡Podemos criar! ¿Elegimos un animalito?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: '¡Ven a Ganadería! ¡Démosle un hogar!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'Ya podemos criar. ¿Elegimos una raza?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Sin prisas, ven conmigo a Ganadería.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ganadería disponible. ¿Cargar guía de cría?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Ganadería. Sigue la guía.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: '¡Ya podemos criar peces! ¿Te echo una mano?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: '¡Vamos allá, sígueme a Estanques!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: '¿Te animas a cuidar tu propio estanque?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'En Estanques te cuento mis trucos.' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Acuicultura disponible. ¿Guía de cría?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Estanques. Sigue la guía.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '…Podemos abrir una mina. ¿Te acompaño?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: '…Ven conmigo a Minas, yo te guío.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: '¿Te enseño a elegir qué mineral extraer?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Ven a Minas. Veamos primero la galería.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Minería disponible. ¿Guía de extracción?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Minas. Sigue la guía.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: '¿Probamos a acelerar con las cápsulas?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Veamos qué se puede acelerar en {place}.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Tienes cápsulas para un uso. ¿Te explico?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Veamos cómo acelerar las líneas de {place}.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 cápsulas espaciotemporales. ¿Ver guía?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Destino: {place}. Sigue la guía.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: '¡Hay carga para el mercado! ¿Partimos?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: '¡Vente a mi puesto, cargamos y en marcha!' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: '¿Mandamos la carga a cambio de monedas?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Vamos al puesto. Allí cargamos el carro.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Mercado de las afueras listo. ¿Ver guía?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Destino: Mercader. Sigue la guía.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: '¡Volvió la caravana! ¿Vamos a cobrar?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: '¡Ven a mi puesto a cobrar! Ha valido la pena.' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: 'Volvió la caravana. ¿Contamos lo ganado?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Ven a mi puesto y contamos las monedas.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Caravana de vuelta. ¿Cargar guía de cobro?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Destino: Mercader. Sigue la guía.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: '¡Busco justo lo que tienes! ¿Hay trato?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: '¡Ven a mi puesto! Te diré cuánto pago.' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Tienes justo lo que busco. ¿Me vendes algo?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Veamos precio y cantidad en mi puesto.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Hay existencias solicitadas. ¿Guía de venta?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Mercader. Sigue la guía.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: '¡Tienes género al alza! ¿Lo vendemos?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'Ven al Almacén. Te señalo qué ha subido.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'Esto… Algo ha subido. ¿Te ayudo a vender?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Ven al Almacén… Recuerdo dónde está.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Precios al alza. ¿Cargar guía de precios?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Almacén. Sigue la guía.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: '¡Hay puntos avanzados! ¿Probamos Mejoras?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: '¡A 「Investigación」! Veamos 「Mejoras」.' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Hay puntos para mejorar. ¿Vemos el efecto?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Ven a 「Investigación」 a ver 「Mejoras」.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Puntos avanzados de investigación. ¿Guía de mejoras?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Investigación. Sigue la guía.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: '¿Vemos los puntos avanzados por vender?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Ven a 「Gestión」 a ver la oferta, por favor.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: '¡Vender da puntos avanzados! ¿Lo miramos?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: '¡A 「Gestión」! Planeemos la próxima finca.' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '¿Ver puntos avanzados de investigación por vender la finca?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Gestión. Sigue la guía.' },
    },
    commerceBuild: {
      // 用途：商业课建店询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: '¡Tilín, tilín! Ya podemos abrir el 「Mercado primario」, ¿lo montamos?',
        // 用途：商业课建店引导句（蜜可）｜上限：全角 24
        lead: '¡Ven conmigo a 「Comercio」 y abrimos el 「Mercado primario」!' },
      // 用途：商业课建店询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: 'Ya podemos abrir tienda. ¿Te guío para crear el 「Mercado primario」?',
        // 用途：商业课建店引导句（克洛）｜上限：全角 24
        lead: 'Ven a 「Comercio」 y levantamos primero el 「Mercado primario」.' },
      // 用途：商业课建店询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Construcción de tienda lista. ¿Cargar guía?',
        // 用途：商业课建店引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Comercio. Sigue la guía.' },
    },
    commerceRestock: {
      // 用途：商业课补货询问句（商业女管理员蜜可）｜上限：全角 24
      female: { ask: '¡Las baldas están vacías! ¿Te enseño a reponer?',
        // 用途：商业课补货引导句（蜜可）｜上限：全角 24
        lead: '¡Sígueme a 「Comercio」 y llenamos la tienda!' },
      // 用途：商业课补货询问句（商业男管理员克洛）｜上限：全角 24
      male: { ask: 'Tu tienda está vacía. ¿Vemos cómo reponer?',
        // 用途：商业课补货引导句（克洛）｜上限：全角 24
        lead: 'Vamos a 「Comercio」 para gestionar el stock.' },
      // 用途：商业课补货询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Tienda construida detectada. ¿Guía de reposición?',
        // 用途：商业课补货引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Comercio. Sigue la guía.' },
    },
    houseBuy: {
      // 用途：房屋课购屋阶段询问句（建造女管理员妮娅）｜上限：全角 24
      female: { ask: 'Bah, ¿quieres levantar tu primera casa? ¿Trazo mi círculo mágico?',
        // 用途：房屋课购屋阶段引导句（妮娅）｜上限：全角 24
        lead: '¡Abre 「Construir」, ve a 「Casas」 y elige 「Mini casa」!' },
      // 用途：房屋课购屋阶段询问句（建造男管理员赫曼）｜上限：全角 24
      male: { ask: 'Ya toca tener un hogar propio. ¿Te ayudo a elegir tu primera casa?',
        // 用途：房屋课购屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Abramos 「Construir」 y miremos 「Mini casa」 en 「Casas」.' },
      // 用途：房屋课购屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Primera casa disponible. ¿Cargar guía de compra?',
        // 用途：房屋课购屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Construir. Sigue la guía.' },
    },
    houseEnter: {
      // 用途：房屋课进屋阶段询问句（妮娅）｜上限：全角 24
      female: { ask: '¡Tu casa ya está en pie! ¿Entramos a desplegar el círculo interior?',
        // 用途：房屋课进屋阶段引导句（妮娅）｜上限：全角 24
        lead: '¡Toca 「Mini casa」 en el mapa y pulsa 「Entrar」!' },
      // 用途：房屋课进屋阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'La casa quedó muy firme. ¿Entramos a decorarla con calma?',
        // 用途：房屋课进屋阶段引导句（赫曼）｜上限：全角 24
        lead: 'Toca 「Mini casa」 en el mapa y pulsa 「Entrar」.' },
      // 用途：房屋课进屋阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Casa colocada. ¿Cargar guía para entrar?',
        // 用途：房屋课进屋阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Toca Mini casa y pulsa Entrar.' },
    },
    houseInterior: {
      // 用途：房屋课室内装修阶段询问句（妮娅）｜上限：全角 24
      female: { ask: '¡Ya estamos dentro! No es que me importe, ¿te guío para decorar?',
        // 用途：房屋课室内装修阶段引导句（妮娅）｜上限：全角 24
        lead: '¡Pulsa 「Decorar」 y verás cómo luce este espacio!' },
      // 用途：房屋课室内装修阶段询问句（赫曼）｜上限：全角 24
      male: { ask: 'Qué espacio tan acogedor. ¿Decoramos y amueblamos juntos?',
        // 用途：房屋课室内装修阶段引导句（赫曼）｜上限：全角 24
        lead: 'Abre 「Decorar」 y vamos paso a paso, sin prisas.' },
      // 用途：房屋课室内装修阶段询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Interior abierto. ¿Cargar guía de decoración?',
        // 用途：房屋课室内装修阶段引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Decorar. Sigue la guía.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre este campo.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Pulsa 「{action}」 aquí.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa primero a 「Todos」.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Sembremos 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Pulsa 「Cambiar」.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」 aquí.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: '¿Aquí? Pulsa 「Colocar」.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Dale a 「Mejorar」.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Eso es, 「Confirmar」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Sembraste 「{item}」! La cosecha irá al almacén en {time}.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: '¡Bien! Elegiste 「{item}」. Falta sembrar.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: '¡Campo listo! ¿Sembramos algo?',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡El campo mejoró! Cosecharás más.',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre esta parcela.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vuelve a 「Todos」.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Siembra 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '¿Te va? 「Cambiar」.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Pulsa 「Elegir zona」.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Aquí mismo, 「Colocar」.',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¿Renta? 「Confirmar」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Bien! La cosecha de 「{item}」 irá al almacén en {time}.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Buena semilla. A esperar la siembra.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: '¡Buen campo! No lo dejes sin sembrar.',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Buena inversión! Cosecharás más.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡A {building} y al lío!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre este puesto.',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '¡Dale a 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vuelve a 「Todos」.',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '¡Elige 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Pulsa 「Cambiar」.',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Dale a 「{buy}」.',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: '¡Ahora 「Elegir zona」!',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: 'Aquí, pulsa 「Colocar」.',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Dale a 「Mejorar」.',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡「Confirmar」 y al lío!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Va! 「{item}」 acaba en {time}. Con material sigo.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: '¡Receta lista! Con material arrancamos.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: '¡Puesto listo! ¡Dale faena!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Bien! Más producción desde el próximo lote.',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre este puesto.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Ahora dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Mira primero en 「Todos」.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Elige 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '¿Lo tienes? 「Cambiar」.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Venga, pulsa 「{buy}」.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Muy bien, 「Colocar」.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Aquí, pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Por último, 「Confirmar」.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien, 「{item}」 sale en {time}. Con material seguimos.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Receta lista. Con material arrancamos.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Puesto listo. Elige receta con calma.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien. Desde el próximo lote rendirá más.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pasa a {building}.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre este puesto.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Pulsa 「{action}」 aquí.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vuelve a 「Todos」.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Elige 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '¿Lo cambias? 「Cambiar」.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Pulsa 「Elegir zona」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Elige y pulsa 「Colocar」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Mira qué vale 「Mejorar」.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Pulsa 「Confirmar」.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Bien. 「{item}」 acaba en {time}. Con material sigue.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Receta lista. Con material arrancará.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Puesto listo. Elige receta y reúne material.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien. Desde el próximo lote harás más.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Ábrelo y fíjate bien.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Venga, 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Ve a 「Todos」.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Hagamos 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '¿Lo tienes? 「Cambiar」.',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Dale a 「{buy}」.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Aquí mismo, 「Colocar」.',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡Revisa y 「Confirmar」!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Bien! 「{item}」 acaba en {time}. Con material sigue.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Receta lista. Con material, a trabajar.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: '¡Buen puesto! Elige receta y practica.',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Bien! El próximo lote usará y dará más.',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Entra en {building}, corre!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: '¡Abre la granja!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '¡Dale a 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vuelve a 「Todos」.',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '¡Criemos 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Pulsa 「Cambiar」.',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Primero pulsa 「{buy}」.',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: '¡Ahora 「Elegir zona」!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: 'Pulsa 「Colocar」.',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: '¡Dale a 「Mejorar」!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡Dale a 「Confirmar」!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Ya criamos 「{item}」! En {time} habrá producción.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: '¡Buena elección! Yo cuidaré del animal.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: '¡Granja lista! ¡A elegir animalitos!',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Bien! La granja dará más por lote.',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building} sin prisa.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre esta granja.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Solo dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa a 「Todos」.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Criemos 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Si quieres, 「Cambiar」.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Elige y pulsa 「Colocar」.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Dale a 「Mejorar」.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¿Te va? 「Confirmar」.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ya criamos 「{item}」. En {time} saldrá el lote.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Raza elegida. Yo me encargo de cuidarla.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Buena granja. Ahora elige qué criar.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien, la granja dará más por lote.',
      },
    },
    fish: {
      female: {
        // 用途：地图段鱼塘建筑旁小气泡（缇澜），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building}, vamos!',
        // 用途：鱼塘页点开空鱼塘一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        open: '¡Abre este estanque ya!',
        // 用途：安排按钮一环（缇澜），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '¡「{action}」, al agua!',
        // 用途：选择弹窗「全部」筛选一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        filterAll: '¡Vuelve a 「Todos」!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '¡Que sea 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Dale a 「Cambiar」.',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Primero pulsa 「{buy}」.',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: '¡Aquí! Pulsa 「Colocar」.',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: '¡Dale a 「Mejorar」!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡Pulsa 「Confirmar」!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Bien! 「{item}」 al agua. En {time} recojo la red.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: '¡Especie lista! ¡Yo me encargo!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: '¡Estanque listo! ¡A por los peces!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Bien! El estanque dará más peces por red.',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building} y sígueme!',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre este estanque.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Venga, dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa a 「Todos」.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Criemos 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Piénsalo y 「Cambiar」.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Dale a 「Elegir zona」.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Elige y 「Colocar」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¿Te va? 「Confirmar」.',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Ya criamos 「{item}」! En {time} saco la red.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Buena elección. Yo cuido los peces.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: '¡Estanque listo! Faltan los inquilinos.',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Buen estanque! Más peces por red.',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '…Entra en {building}.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre esta mina.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Solo pulsa 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vuelve a 「Todos」.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '…Elige 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Pulsa 「Cambiar」.',
        // 用途：购买矿洞按钮一环（诺珥），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        place: '…Dale a 「Colocar」.',
        // 用途：「升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        upgrade: '…Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Mmm, dale a 「Confirmar」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（诺珥），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '…Bien. 「{item}」 llegará al almacén en {time}.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Mineral elegido. Esperemos al inicio.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: '…Mina lista. Elige el mineral.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Mina mejorada. Dará más mineral por lote.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building} y sígueme.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre la mina.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Pulsa 「{action}」 aquí.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa primero a 「Todos」.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Elige bien. Pulsa 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Fíjate bien y 「Cambiar」.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Elige y pulsa 「Colocar」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Mira qué vale 「Mejorar」.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Revisa. 「Confirmar」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ya extraemos 「{item}」. Irá al almacén en {time}.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Mineral elegido. Preparemos la extracción.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Mina lista. Elige mineral antes de bajar.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Mina mejorada. Saldrá más mineral por lote.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building} y sígueme!',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: '¡Abre este pedido ya!',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '¡Pulsa 「Entregar ya」!',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: '¡Dale a 「Entregar」!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: '¡Vamos, pulsa 「Aceptar」!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: '¡Pedido aceptado! Entrégalo al tener todo.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: '¡Buena entrega! Ya tienes el pago.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Abre este pedido.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Pulsa 「Entregar ya」.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Ahora, pulsa 「Entregar」.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: 'Pulsa 「Aceptar」.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Pedido aceptado. Vuelve con la mercancía.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: 'Pedido entregado. Ya tienes el pago.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Dale abajo a 「Acelerar」.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Elige y usa 「Acelerar」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: '¡Bien! Avanzó toda la categoría.',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Vamos primero a {building}.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Pulsa 「Acelerar」 abajo.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Revisa. Usa 「Acelerar」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: 'Listo. Avanzaron las líneas de ese tipo.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building} y vente!',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: '¡Abre 「Expedición」!',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: '「Mercado de las afueras」',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: 'Pulsa 「Carga automática」.',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: '¡Todo cargado, 「Partir」!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: '¡「Confirmar」 y en ruta!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: '¡「Cobrar recompensas」!',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Pasa a 「Vender」.',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: 'Desliza y elige cuánto.',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Pulsa 「Elegir cantidad」.',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '¡Mira el precio y pulsa!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: '¡Partió la caravana! Cobra cuando vuelva en {time}.',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: '¡Ya cobraste! ¿A que valió la pena?',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: '¡Trato hecho! Tu mercancía por mis monedas.',
      },
      male: {
        // 用途：地图段行脚商建筑旁小气泡（洛缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building}, aquí estoy.',
        // 用途：行脚商「远征」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: 'Pasa a 「Expedición」.',
        // 用途：「近郊集市」路线一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        route: '「Mercado de las afueras」',
        // 用途：「一键装货」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '「Carga automática」',
        // 用途：「出发」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        start: 'Todo listo: 「Partir」.',
        // 用途：出发确认弹窗确认按钮一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        startConfirm: '「Confirmar」 y salimos.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Cobrar recompensas」',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Pasa a 「Vender」.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Desliza y elige.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Pulsa 「Elegir cantidad」.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '¿Te va el precio? Pulsa.',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: 'Salió la caravana. En {time} vuelve. Ven a cobrar.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: 'Pago recibido. A ver, cuenta lo ganado.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: '¡Trato hecho! Ya pagué. Cuenta las monedas.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Echa un ojo a 「Precios」.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: '¿Ya lo viste? Ciérralo.',
        // 用途：行情弹窗「涨价」页签一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Pasa a 「Suben」.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（薇珀），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Dale a 「{item}」 y mira.',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Cambia a 「Todos」.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: '¡Ese! Dale a 「Vender」.',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Arrastra y elige cuánto.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '¡「Confirmar venta」!',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Abre 「Detalles」 primero.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Pulsa 「Stock mínimo」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: '¡Buena venta! Monedas al bolsillo.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: '¡Aquí es! Pon la cifra y pulsa 「Guardar」.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building}, por favor.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: 'Mira primero 「Precios」.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Cuando acabes, ciérralo.',
        // 用途：行情弹窗「涨价」页签一环（米昂）｜上限：固定部分全角 12，最多 2 行
        tabRising: 'Abre la pestaña 「Suben」.',
        // 用途：行情弹窗今日涨价板目标物品卡片一环（米昂），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
        marketItem: 'Pulsa 「{item}」, por favor.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Bueno… pasa a 「Todos」.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Es este, pulsa 「Vender」.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Desliza y elige cuánto.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: 'Solo 「Confirmar venta」.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'Abre 「Detalles」.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Pulsa 「Stock mínimo」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: 'Ya lo has vendido… Tienes las monedas.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: 'Es aquí. Pon más de 0 y pulsa 「Guardar」.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building}, corre!',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: '¡Pasa a 「Investigación」!',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: '¡「Investigar una vez」!',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: '¡Pasa a 「Mejoras」!',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Marca 「Mejora」.',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: '¡「Tiempo de gestión」!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '¡Prueba 「Confirmar」!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: '¡Más gestión y 15 puntos avanzados de premio!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: '¡Ya hay resultados! Con puntos, repetimos.',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, a ver.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Pasa a 「Investigación」.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: '「Investigar una vez」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Pasa a 「Mejoras」.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Marca 「Mejora」.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: '「Tiempo de gestión」.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: 'Revisa. 「Confirmar」.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Más gestión y 15 puntos avanzados de premio.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Anoté el resultado. Con puntos, seguimos.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, por favor.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Abre 「Vender finca」.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Aquí está la oferta. Mírala y decide.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Entra en {building}, vamos!',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: '¡Mira 「Vender finca」!',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: '¡Hay oferta! Mira qué conservas y decide.',
      },
    },
    commerce: {
      female: {
        // 用途：地图段商业楼建筑旁小气泡（蜜可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Entra en {building}!',
        // 用途：商业页未建商店「前往建造」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: '¡Pulsa 「Ir a construir」!',
        // 用途：地图摆放商店「确认放置」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commercePlace: '¡Genial, dale a 「Colocar」!',
        // 用途：商店放置成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: '¡Tienda lista! Ahora llénala de género ¡y a ganar monedas!',
        // 用途：商业页已建商店「查看商店」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: '¡Dale a 「Ver tienda」!',
        // 用途：单店详情「一键补货」一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: '¡Pulsa 「Reponer ya」!',
        // 用途：商店补货成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: '¡Qué bien! Relájate y espera las monedas: ¡la tienda vende sola lo más caro cada minuto!',
        // 用途：单店详情库存或营销升级一环（蜜可）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: '¡Sube 「Ampliar stock」 o 「Marketing」!',
        // 用途：商店升级成功后的收尾句（蜜可）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: '¡Qué mejora! Más espacio o ventas mucho más rápidas.',
      },
      male: {
        // 用途：地图段商业楼建筑旁小气泡（克洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}.',
        // 用途：商业页未建商店「前往建造」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceBuild: 'Pulsa 「Ir a construir」.',
        // 用途：地图摆放商店「确认放置」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commercePlace: 'Confirma con 「Colocar」.',
        // 用途：商店放置成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceBuild: 'La tienda ya está construida. Ahora toca abrirla y reponer.',
        // 用途：商业页已建商店「查看商店」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceOpen: 'Pulsa 「Ver tienda」.',
        // 用途：单店详情「一键补货」一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceRestock: 'Usa 「Reponer ya」.',
        // 用途：商店补货成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceRestock: 'Buen trabajo. Solo toca esperar: la tienda vende sola lo más caro cada minuto y suma ingresos.',
        // 用途：单店详情库存或营销升级一环（克洛）｜上限：固定部分全角 12，最多 2 行
        commerceUpgrade: 'Mejora 「Ampliar stock」 o 「Marketing」.',
        // 用途：商店升级成功后的收尾句（克洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneCommerceUpgrade: 'Mejora lista. Tu capacidad o ritmo de venta ha subido.',
      },
    },
    construction: {
      female: {
        // 用途：大地图「建造」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openBuild: '¡Abre 「Construir」!',
        // 用途：建造弹窗「房屋」页签一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tabHouse: '¡Ve a 「Casas」!',
        // 用途：建造弹窗「独栋单间」卡片一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        pickCabin: '¡Elige 「Mini casa」!',
        // 用途：地图摆放房屋「确认放置」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        placeCabin: '¡Buen sitio! 「Colocar」.',
        // 用途：大地图点击已摆放房屋一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapCabin: '¡Toca 「Mini casa」!',
        // 用途：屋顶气泡「进入」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        enterCabin: '¡Pulsa 「Entrar」!',
        // 用途：室内「装修」按钮一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        openDecorate: '¡Abre 「Decorar」!',
        // 用途：室内装修分类页签一环（妮娅），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: '¡Pasa a 「{tab}」!',
        // 用途：室内地板／墙面／门材质选择一环（妮娅），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: '¡Elige 「{item}」!',
        // 用途：室内点击目标房间预览材质一环（妮娅），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: '¡Toca en 「{room}」!',
        // 用途：室内点击内门预览门样式一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        tapDoor: '¡Toca la puerta interior!',
        // 用途：室内材质与内门「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: '¡Genial! 「Confirmar」.',
        // 用途：室内选择家具卡片一环（妮娅），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: '¡Toma 「{item}」!',
        // 用途：室内家具「旋转」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: '¡Usa 「Girar」!',
        // 用途：室内家具「确认」一环（妮娅）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: '¡Clavado! 「Confirmar」.',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: '¡Hmph, ni un centímetro fuera de sitio! Ya tienes 2.200 monedas de platino para reformar: ¡toca 「Mini casa」 y entra!',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: '¡Qué estreno! Esas 2.200 monedas de platino alcanzan justo para acabados y muebles básicos. ¡Empecemos cambiando suelos, paredes y puerta!',
        // 用途：硬装完成短赞，转场布置卫浴间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: '¡Oye, qué buena vista con los materiales! Ahora vamos a montar 「Baño y WC」 primero.',
        // 用途：卫浴完成短赞，转场布置单间（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '¡「Baño y WC」 quedó reluciente! Toca amueblar 「Sala única」 como se merece.',
        // 用途：结课夸奖第 1 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: '¡Alucinante! Qué armonía de colores, qué bien repartidas las zonas, qué muebles y qué luz cálida… ¡tienes un gusto de primera!',
        // 用途：结课夸奖第 2 句（妮娅）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: '¡Enhorabuena por las 1.000 monedas de platino de premio! Cuando quieras, ajusta luces y muebles o compra villas más grandes.',
      },
      male: {
        // 用途：大地图「建造」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openBuild: 'Pulsa 「Construir」.',
        // 用途：建造弹窗「房屋」页签一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tabHouse: 'Abre 「Casas」.',
        // 用途：建造弹窗「独栋单间」卡片一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        pickCabin: 'Elige 「Mini casa」.',
        // 用途：地图摆放房屋「确认放置」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        placeCabin: 'Buen sitio: 「Colocar」.',
        // 用途：大地图点击已摆放房屋一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapCabin: 'Toca 「Mini casa」.',
        // 用途：屋顶气泡「进入」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        enterCabin: 'Pulsa 「Entrar」.',
        // 用途：室内「装修」按钮一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        openDecorate: 'Abre 「Decorar」.',
        // 用途：室内装修分类页签一环（赫曼），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
        tabDecor: 'Ve a 「{tab}」.',
        // 用途：室内地板／墙面／门材质选择一环（赫曼），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
        pickSurface: 'Elige 「{item}」.',
        // 用途：室内点击目标房间预览材质一环（赫曼），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
        tapRoom: 'Toca en 「{room}」.',
        // 用途：室内点击内门预览门样式一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        tapDoor: 'Toca la puerta interior.',
        // 用途：室内材质与内门「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmSurface: '¿Te gusta? 「Confirmar」.',
        // 用途：室内选择家具卡片一环（赫曼），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
        pickFurniture: 'Escoge 「{item}」.',
        // 用途：室内家具「旋转」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        rotateFurniture: 'Usa 「Girar」 para orientar.',
        // 用途：室内家具「确认」一环（赫曼）｜上限：固定部分全角 12，最多 2 行
        confirmFurniture: 'Queda bien: 「Confirmar」.',
        // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterEnter: 'La casa quedó muy bien asentada. Te han llegado 2.200 monedas de platino para reformar; entremos a verla por dentro.',
        // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWelcome: 'Qué bonito hogar nuevo. Con 2.200 monedas de platino tendrás justo para acabados y muebles básicos. Empecemos por suelos, paredes y puerta.',
        // 用途：硬装完成短赞，转场布置卫浴间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterWashroom: 'Los acabados combinan de maravilla. Vamos ahora a equipar 「Baño y WC」 con calma.',
        // 用途：卫浴完成短赞，转场布置单间（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        chapterStudio: '「Baño y WC」 ha quedado muy coqueto. Pasemos a amueblar 「Sala única」.',
        // 用途：结课夸奖第 1 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse1: 'Qué casa tan cálida te ha quedado. Los colores, las zonas, los muebles y esa luz suave muestran un gusto exquisito.',
        // 用途：结课夸奖第 2 句（赫曼）｜上限：每行全角 17／半角 32，最多 4 行
        doneHouse2: 'Enhorabuena por tus 1.000 monedas de platino. Siempre podrás cambiar luces y muebles a tu aire o añadir villas más grandes.',
      },
    },
    // 夜班机器人一套，全部岗位共用；merchant 与 warehouse 的 amount 同键同文
    robot: {
      // 用途：地图段目标建筑旁小气泡（夜班机器人），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
      building: 'Pulsa {building}.',
      // 用途：生产页点开产线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      open: 'Abre la línea.',
      // 用途：安排按钮一环（夜班机器人），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      assign: 'Pulsa 「{action}」.',
      // 用途：目标品项一环（夜班机器人），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
      choice: 'Elige 「{item}」.',
      // 用途：改动排产确认窗「改吧」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmPlan: 'Revisa y pulsa 「Cambiar」.',
      // 用途：购买产线按钮一环（夜班机器人），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
      buy: 'Pulsa 「{buy}」.',
      // 用途：「选择位置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pick: 'Pulsa 「Elegir zona」.',
      // 用途：「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      place: 'Pulsa 「Colocar」.',
      // 用途：产线「升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      upgrade: 'Pulsa 「Mejorar」.',
      // 用途：产线升级「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmUpgrade: 'Pulsa 「Confirmar」.',
      // 用途：目标订单卡（打开订单详情）一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openOrder: 'Abre el pedido.',
      // 用途：订单卡「立即交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliverNow: 'Pulsa 「Entregar ya」.',
      // 用途：订单卡「交付」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      deliver: 'Pulsa 「Entregar」.',
      // 用途：订单卡「接受」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accept: 'Pulsa 「Aceptar」.',
      // 用途：生产页页脚「加速」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      accelerate: 'Pulsa 「Acelerar」.',
      // 用途：加速弹窗「加速」确认一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmAccelerate: 'Pulsa 「Acelerar」.',
      // 用途：行脚商「远征」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabExpedition: 'Pulsa 「Expedición」.',
      // 用途：「近郊集市」路线一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      route: '「Mercado de las afueras」',
      // 用途：「一键装货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      autoLoad: '「Carga automática」',
      // 用途：「出发」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      start: 'Pulsa 「Partir」.',
      // 用途：出发确认弹窗确认按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      startConfirm: 'Confirma la salida.',
      // 用途：「领取奖励」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      claim: '「Cobrar recompensas」',
      // 用途：行脚商「卖出」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabSell: 'Pulsa 「Vender」.',
      // 用途：行脚商卖出与仓库出售的数量进度条一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      amount: 'Arrastra para elegir.',
      // 用途：行脚商求购品「选择数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      chooseAmount: '「Elegir cantidad」',
      // 用途：「确认卖出」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSell: '「Confirmar venta」',
      // 用途：仓库「市场行情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      market: 'Pulsa 「Precios」.',
      // 用途：行情弹窗关闭按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      closeMarket: 'Cierra la lista.',
      // 用途：行情弹窗「涨价」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabRising: 'Pulsa 「Suben」.',
      // 用途：行情弹窗今日涨价板目标物品卡片一环（夜班机器人），{item} 为物品名｜上限：固定部分全角 12，代入后最多 2 行
      marketItem: 'Pulsa 「{item}」.',
      // 用途：仓库「全部」筛选一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterAll: 'Pulsa 「Todos」.',
      // 用途：目标物品「出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sell: 'Pulsa 「Vender」.',
      // 用途：「确认出售」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSale: '「Confirmar venta」',
      // 用途：仓库物品「详情」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      detail: 'Pulsa 「Detalles」.',
      // 用途：物品详情「留存数量」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      reserve: 'Pulsa 「Stock mínimo」.',
      // 用途：研究页「研究」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabResearch: 'Pulsa 「Investigación」.',
      // 用途：研究页「研究一次」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      drawOne: 'Pulsa 「Investigar una vez」.',
      // 用途：研究页「经营改良」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabTech: 'Pulsa 「Mejoras」.',
      // 用途：研究树工具栏「可升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      filterReady: 'Marca 「Mejora」.',
      // 用途：「代管时长」节点一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      node: '「Tiempo de gestión」',
      // 用途：经营改良确认窗「确认升级」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmTech: 'Pulsa 「Confirmar」.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: 'Pulsa 「Vender finca」.',
      // 用途：商业页未建商店「前往建造」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceBuild: 'Pulsa 「Ir a construir」.',
      // 用途：地图摆放商店「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commercePlace: 'Pulsa 「Colocar」.',
      // 用途：商业页已建商店「查看商店」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceOpen: 'Pulsa 「Ver tienda」.',
      // 用途：单店详情「一键补货」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceRestock: 'Pulsa 「Reponer ya」.',
      // 用途：单店详情库存或营销升级一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      commerceUpgrade: 'Pulsa 「Mejorar」.',
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Selección de 「{item}」. Almacén en {time} aprox.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'Plan registrado. Lote sin iniciar.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Línea construida. Siguiente: producir.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Mejora aplicada. Mayor producción futura.',
      // 用途：订单「接受」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccept: 'Pedido aceptado. Reunir y entregar.',
      // 用途：订单「立即交付」或「交付」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDeliver: 'Entrega completada. Recompensa abonada.',
      // 用途：胶囊加速弹窗「加速」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAccelerate: 'Aceleración completada. Línea avanzada.',
      // 用途：远征出发确认成功后的收尾句（夜班机器人），{time} 商队剩余时间｜上限：固定部分全角 22，最多 4 行
      doneStart: 'Caravana en ruta. Regreso en {time}.',
      // 用途：远征「领取奖励」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneClaim: 'Recompensas cobradas.',
      // 用途：行脚商「确认卖出」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSell: 'Venta completada.',
      // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSale: 'Venta completada. Monedas ingresadas.',
      // 用途：点开「留存数量」后在留存面板上方说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneReserve: 'Introduce más de 0 y pulsa 「Guardar」.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Gestión ampliada. Tarea con 15 puntos avanzados.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Resultado registrado.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Oferta visible. Revisa antes de vender.',
      // 用途：商店放置成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceBuild: 'Tienda construida. Siguiente: abrir y reponer.',
      // 用途：商店补货成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceRestock: 'Reposición completada. Sin más acciones. Venta automática de lo más caro cada minuto; espera ingresos.',
      // 用途：商店升级成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneCommerceUpgrade: 'Tienda mejorada. Capacidad o ritmo aumentado.',
      // 用途：大地图「建造」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openBuild: 'Pulsa 「Construir」.',
      // 用途：建造弹窗「房屋」页签一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tabHouse: 'Pulsa 「Casas」.',
      // 用途：建造弹窗「独栋单间」卡片一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      pickCabin: 'Elige 「Mini casa」.',
      // 用途：地图摆放房屋「确认放置」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      placeCabin: 'Pulsa 「Colocar」.',
      // 用途：大地图点击已摆放房屋一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapCabin: 'Toca 「Mini casa」.',
      // 用途：屋顶气泡「进入」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      enterCabin: 'Pulsa 「Entrar」.',
      // 用途：室内「装修」按钮一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      openDecorate: 'Pulsa 「Decorar」.',
      // 用途：室内装修分类页签一环（夜班机器人），{tab} 为页签名｜上限：固定部分全角 12，代入后最多 2 行
      tabDecor: 'Abre 「{tab}」.',
      // 用途：室内地板／墙面／门材质选择一环（夜班机器人），{item} 为材质名｜上限：固定部分全角 12，代入后最多 2 行
      pickSurface: 'Elige 「{item}」.',
      // 用途：室内点击目标房间预览材质一环（夜班机器人），{room} 为房名｜上限：固定部分全角 12，代入后最多 2 行
      tapRoom: 'Toca en 「{room}」.',
      // 用途：室内点击内门预览门样式一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      tapDoor: 'Toca la puerta interior.',
      // 用途：室内材质与内门「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmSurface: 'Pulsa 「Confirmar」.',
      // 用途：室内选择家具卡片一环（夜班机器人），{item} 为家具名｜上限：固定部分全角 12，代入后最多 2 行
      pickFurniture: 'Elige 「{item}」.',
      // 用途：室内家具「旋转」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      rotateFurniture: 'Pulsa 「Girar」.',
      // 用途：室内家具「确认」一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      confirmFurniture: 'Pulsa 「Confirmar」.',
      // 用途：购屋放好后告知 2,200 铂金币装修金到账并引导进屋（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterEnter: 'Casa colocada. 2.200 monedas de platino abonadas para reforma. Toca 「Mini casa」 y pulsa 「Entrar」.',
      // 用途：首次进屋欢迎，说明 2,200 铂金币正好配齐硬装与刚需家具，先换内饰（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWelcome: 'Interior abierto. 2.200 monedas de platino cubren acabados y muebles básicos. Comienza por suelos, paredes y puerta.',
      // 用途：硬装完成短赞，转场布置卫浴间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterWashroom: 'Acabados completados. Siguiente paso: amueblar 「Baño y WC」.',
      // 用途：卫浴完成短赞，转场布置单间（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      chapterStudio: '「Baño y WC」 completado. Siguiente paso: amueblar 「Sala única」.',
      // 用途：结课夸奖第 1 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse1: 'Decoración completada. Paleta, zonas, muebles e iluminación cálida en parámetros óptimos.',
      // 用途：结课夸奖第 2 句（夜班机器人）｜上限：每行全角 17／半角 32，最多 4 行
      doneHouse2: 'Recompensa de 1.000 monedas de platino abonada. Modifica luces y muebles o añade villas mayores cuando desees.',
    },
  },
};

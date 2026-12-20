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
    // 用途：「不再提示」确认窗正文，{lesson} 为课名（正文区 256px，16px 字，居中多行）｜上限：每行全角 16／半角 29，单段全角 32 以内
    body: '¿Omitir siempre la guía de 「{lesson}」?',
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
  },
  // 询问句（ask，以问句结尾）与引导句（lead，说去哪里），键为 talkKey；均显示在讲解者头顶气泡
  talk: {
    field: {
      // 用途：农业课询问句（农田女管理员莉芙）｜上限：全角 24；每行全角 17／半角 32，最多 4 行
      female: { ask: 'Mira, ese campo está libre. ¿Sembramos juntos la primera?',
        // 用途：农业课引导句（莉芙）｜上限：全角 24
        lead: 'Ven a Campos, vamos despacito.' },
      // 用途：农业课询问句（农田男管理员芮可）｜上限：全角 24
      male: { ask: '¡Qué desperdicio de tierra vacía! ¿Te enseño a sembrar?',
        // 用途：农业课引导句（芮可）｜上限：全角 24
        lead: 'Venga, acompáñame a Campos.' },
      // 用途：农业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Campo libre. ¿Cargar guía de siembra?',
        // 用途：农业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Campos. Sigue la guía.' },
    },
    processing: {
      // 用途：料坊课询问句（料坊女管理员芮塔）｜上限：全角 24
      female: { ask: '¡Sitio y material listos! ¿Te enseño a arrancarlo ya?',
        // 用途：料坊课引导句（芮塔）｜上限：全角 24
        lead: '¡Venga, sin dormirse, a Procesado!' },
      // 用途：料坊课询问句（料坊男管理员柯斐）｜上限：全角 24
      male: { ask: 'Ya tienes el material listo. ¿Abrimos el puesto juntos?',
        // 用途：料坊课引导句（柯斐）｜上限：全角 24
        lead: 'Ven a Procesado, vamos paso a paso.' },
      // 用途：料坊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Procesado listo. ¿Cargar guía de inicio?',
        // 用途：料坊课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Procesado. Sigue la guía.' },
    },
    research: {
      // 用途：研究课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: '¡Anda, ya tienes 100 puntos! ¿Probamos a investigar?',
        // 用途：研究课引导句（芙缇）｜上限：全角 24
        lead: '¡Ven a Investigación, a ver qué sale!' },
      // 用途：研究课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Mmm, te da para una tirada. ¿Quieres ver cómo va esto?',
        // 用途：研究课引导句（伊珞）｜上限：全角 24
        lead: 'Pásate por Investigación y te lo cuento.' },
      // 用途：研究课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 puntos básicos de investigación. ¿Cargar guía?',
        // 用途：研究课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Investigación. Sigue la guía.' },
    },
    refining: {
      // 用途：工房课询问句（工房女管理员塞菈）｜上限：全角 24
      female: { ask: 'Ya hay material para fabricar. ¿Pasamos a ver cómo se hace?',
        // 用途：工房课引导句（塞菈）｜上限：全角 24
        lead: 'Ven a Fabricación, pero con las manos limpias.' },
      // 用途：工房课询问句（工房男管理员诺铎）｜上限：全角 24
      male: { ask: 'El género está listo. ¿Te apetece aprender buen oficio?',
        // 用途：工房课引导句（诺铎）｜上限：全角 24
        lead: 'Vente a Fabricación, hoy te enseño trucos de verdad.' },
      // 用途：工房课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Fabricación lista. ¿Cargar guía inicial?',
        // 用途：工房课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Fabricación. Sigue la guía.' },
    },
    ordersAccept: {
      // 用途：订单课询问句，目标为「接受」（订单女管理员茜梨）｜上限：全角 24
      female: { ask: '¡Oye, ha llegado un pedido! ¿Te echo un cable o qué?',
        // 用途：订单课引导句，目标为「接受」（茜梨）｜上限：全角 24
        lead: '¡Pff! Pues sígueme, que Pedidos está aquí.' },
      // 用途：订单课询问句，目标为「接受」（订单男管理员奥林）｜上限：全角 24
      male: { ask: 'Ha entrado un pedido nuevo. ¿Lo aceptamos juntos?',
        // 用途：订单课引导句，目标为「接受」（奥林）｜上限：全角 24
        lead: 'Sin prisas, acompáñame a Pedidos.' },
      // 用途：订单课询问句，目标为「接受」（夜班机器人）｜上限：全角 24
      robot: { ask: 'Nuevo pedido. ¿Cargar guía de aceptación?',
        // 用途：订单课引导句，目标为「接受」（夜班机器人）｜上限：全角 24
        lead: 'Destino: Pedidos. Sigue la guía.' },
    },
    ordersDeliver: {
      // 用途：订单课询问句，目标为「立即交付」或「交付」（茜梨）｜上限：全角 24
      female: { ask: '¡Oye, ese pedido ya está listo! ¿Vamos a entregarlo?',
        // 用途：订单课引导句，目标为交付（茜梨）｜上限：全角 24
        lead: '¡Venga, espabila, que Pedidos es por aquí!' },
      // 用途：订单课询问句，目标为「立即交付」或「交付」（奥林）｜上限：全角 24
      male: { ask: 'Ya tienes todo para un pedido. ¿Te acompaño a entregarlo?',
        // 用途：订单课引导句，目标为交付（奥林）｜上限：全角 24
        lead: 'Vamos a Pedidos, lo entregamos con calma.' },
      // 用途：订单课询问句，目标为交付（夜班机器人）｜上限：全角 24
      robot: { ask: 'Pedido listo. ¿Cargar guía de entrega?',
        // 用途：订单课引导句，目标为交付（夜班机器人）｜上限：全角 24
        lead: 'Destino: Pedidos. Sigue la guía.' },
    },
    upgrade: {
      // 用途：升级课询问句（莉芙）｜上限：全角 24
      female: { ask: 'Ya tenemos monedas de sobra. ¿Mejoramos el campo?',
        // 用途：升级课引导句（莉芙）｜上限：全角 24
        lead: 'Ven a Campos, empezamos por este.' },
      // 用途：升级课询问句（芮可）｜上限：全角 24
      male: { ask: 'Ahora que hay fondo, toca mejorar la tierra. ¿Vamos?',
        // 用途：升级课引导句（芮可）｜上限：全角 24
        lead: 'Vente a Campos, que esto merece la pena.' },
      // 用途：升级课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Monedas suficientes. ¿Guía de mejora de campos?',
        // 用途：升级课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Campos. Sigue la guía.' },
    },
    livestock: {
      // 用途：畜牧课询问句（畜牧女管理员米绒）｜上限：全角 24
      female: { ask: '¡Anda, ya podemos tener animalitos! ¿Empezamos juntos?',
        // 用途：畜牧课引导句（米绒）｜上限：全角 24
        lead: '¡Jeje, corre, vente a Ganadería!' },
      // 用途：畜牧课询问句（畜牧男管理员塔珀）｜上限：全角 24
      male: { ask: 'Mira, ya se puede criar ganado. ¿Preparo el primer lote?',
        // 用途：畜牧课引导句（塔珀）｜上限：全角 24
        lead: 'Tranquilo, ven conmigo a Ganadería.' },
      // 用途：畜牧课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Ganadería disponible. ¿Cargar guía de cría?',
        // 用途：畜牧课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Ganadería. Sigue la guía.' },
    },
    fish: {
      // 用途：渔业课询问句（渔场女管理员缇澜）｜上限：全角 24
      female: { ask: '¡Eh, ya podemos criar peces! ¿Estrenamos el estanque?',
        // 用途：渔业课引导句（缇澜）｜上限：全角 24
        lead: '¡Vamos allá, sígueme a Estanques!' },
      // 用途：渔业课询问句（渔场男管理员泊恩）｜上限：全角 24
      male: { ask: '¡Oye, los alevines tienen ganas de agua! ¿Los soltamos?',
        // 用途：渔业课引导句（泊恩）｜上限：全角 24
        lead: 'Venga, en Estanques te cuento.' },
      // 用途：渔业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Acuicultura disponible. ¿Guía de cría?',
        // 用途：渔业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Estanques. Sigue la guía.' },
    },
    mine: {
      // 用途：矿业课询问句（矿洞女管理员诺珥）｜上限：全角 24
      female: { ask: '…Mmm, ya podemos abrir una mina. ¿Vamos a verla?',
        // 用途：矿业课引导句（诺珥）｜上限：全角 24
        lead: '…Ven conmigo a Minas, yo te guío.' },
      // 用途：矿业课询问句（矿洞男管理员赛穆）｜上限：全角 24
      male: { ask: 'Ya está todo para minar. ¿Hacemos la primera con calma?',
        // 用途：矿业课引导句（赛穆）｜上限：全角 24
        lead: 'Ven a Minas, paso a paso iremos seguros.' },
      // 用途：矿业课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Minería disponible. ¿Guía de extracción?',
        // 用途：矿业课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Minas. Sigue la guía.' },
    },
    capsule: {
      // 用途：时空胶囊课询问句（任务女管理员露斐）｜上限：全角 24
      female: { ask: 'Ya tienes cápsulas espaciotemporales. ¿Las probamos?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（露斐）｜上限：固定部分全角 24 减类别名
        lead: 'Venga, pasemos primero por {place}.' },
      // 用途：时空胶囊课询问句（任务男管理员维诺）｜上限：全角 24
      male: { ask: 'Con esas cápsulas puedes acelerar. ¿Vemos cómo van?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（维诺）｜上限：固定部分全角 24 减类别名
        lead: 'Vamos a {place} y lo vemos con calma.' },
      // 用途：时空胶囊课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '100 cápsulas espaciotemporales. ¿Ver guía?',
        // 用途：时空胶囊课引导句，{place} 为胶囊加速类别名（夜班机器人）｜上限：固定部分全角 24 减类别名
        lead: 'Destino: {place}. Sigue la guía.' },
    },
    expeditionStart: {
      // 用途：远征课询问句，目标为出发（行脚商女管理员赛琳）｜上限：全角 24
      female: { ask: '¡Eh, ya hay carga para el Mercado de las afueras! ¿Salimos?',
        // 用途：远征课引导句，目标为出发（赛琳）｜上限：全角 24
        lead: '¡Vente a mi puesto, cargamos y en marcha!' },
      // 用途：远征课询问句，目标为出发（行脚商男管理员洛缇）｜上限：全角 24
      male: { ask: 'Oye, la carga parada no da monedas. ¿Mandamos un carro?',
        // 用途：远征课引导句，目标为出发（洛缇）｜上限：全角 24
        lead: 'Sin prisa, vente y cargamos el carro.' },
      // 用途：远征课询问句，目标为出发（夜班机器人）｜上限：全角 24
      robot: { ask: 'Mercado de las afueras listo. ¿Ver guía?',
        // 用途：远征课引导句，目标为出发（夜班机器人）｜上限：全角 24
        lead: 'Destino: Mercader. Sigue la guía.' },
    },
    expeditionClaim: {
      // 用途：远征课询问句，目标为领取（赛琳）｜上限：全角 24
      female: { ask: '¡Ja, volvió la caravana cargadita! ¿Vamos a cobrar?',
        // 用途：远征课引导句，目标为领取（赛琳）｜上限：全角 24
        lead: '¡Vente aquí a cobrar lo tuyo!' },
      // 用途：远征课询问句，目标为领取（洛缇）｜上限：全角 24
      male: { ask: '¡Hombre, volvió la caravana entera! ¿Pasamos a cobrar?',
        // 用途：远征课引导句，目标为领取（洛缇）｜上限：全角 24
        lead: 'Venga, vente a contar monedas.' },
      // 用途：远征课询问句，目标为领取（夜班机器人）｜上限：全角 24
      robot: { ask: 'Caravana de vuelta. ¿Cargar guía de cobro?',
        // 用途：远征课引导句，目标为领取（夜班机器人）｜上限：全角 24
        lead: 'Destino: Mercader. Sigue la guía.' },
    },
    merchantTrade: {
      // 用途：行脚商买卖课询问句（赛琳）｜上限：全角 24
      female: { ask: '¡Eh, justo busco género de tu almacén! ¿Hacemos trato?',
        // 用途：行脚商买卖课引导句（赛琳）｜上限：全角 24
        lead: '¡Vente aquí, que pago bien y sin rodeos!' },
      // 用途：行脚商买卖课询问句（洛缇）｜上限：全角 24
      male: { ask: 'Oye, tienes justo lo que busco. ¿Probamos a comerciar?',
        // 用途：行脚商买卖课引导句（洛缇）｜上限：全角 24
        lead: 'Pásate un rato y hablamos de precio.' },
      // 用途：行脚商买卖课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Hay existencias solicitadas. ¿Guía de venta?',
        // 用途：行脚商买卖课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Mercader. Sigue la guía.' },
    },
    market: {
      // 用途：市场行情课询问句（仓库女管理员薇珀）｜上限：全角 24
      female: { ask: 'Vaya, hoy suben varios precios. ¿Aprovechamos para vender?',
        // 用途：市场行情课引导句（薇珀）｜上限：全角 24
        lead: 'Ven al Almacén, que te digo cuáles.' },
      // 用途：市场行情课询问句（仓库男管理员米昂）｜上限：全角 24
      male: { ask: 'Esto… hoy ha subido algún precio. ¿Te ayudo a venderlo?',
        // 用途：市场行情课引导句（米昂）｜上限：全角 24
        lead: 'Bueno… acompáñame al Almacén, por favor.' },
      // 用途：市场行情课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Precios al alza. ¿Cargar guía de precios?',
        // 用途：市场行情课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Almacén. Sigue la guía.' },
    },
    tech: {
      // 用途：经营改良课询问句（研发女管理员芙缇）｜上限：全角 24
      female: { ask: '¡Anda, ya tienes puntos avanzados! ¿Probamos Mejoras?',
        // 用途：经营改良课引导句（芙缇）｜上限：全角 24
        lead: '¡Corre a Investigación, qué ganas de verlo!' },
      // 用途：经营改良课询问句（研发男管理员伊珞）｜上限：全角 24
      male: { ask: 'Je, ya te da para una mejora. ¿Quieres que te la explique?',
        // 用途：经营改良课引导句（伊珞）｜上限：全角 24
        lead: 'Ven a Investigación y lo vemos paso a paso.' },
      // 用途：经营改良课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: 'Puntos avanzados de investigación. ¿Guía de mejoras?',
        // 用途：经营改良课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Investigación. Sigue la guía.' },
    },
    sellFarm: {
      // 用途：出售庄园课询问句（庄园女管理员瑟菈）｜上限：全角 24
      female: { ask: 'Ya podrías traspasar la finca por puntos. ¿Lo miramos?',
        // 用途：出售庄园课引导句（瑟菈）｜上限：全角 24
        lead: 'Acompáñame a Gestión, sin prisas.' },
      // 用途：出售庄园课询问句（庄园男管理员斐洛）｜上限：全角 24
      male: { ask: '¡Eh, ya te dan puntos por la finca! ¿Vemos la oferta?',
        // 用途：出售庄园课引导句（斐洛）｜上限：全角 24
        lead: '¡Venga, a Gestión, y lo comentamos!' },
      // 用途：出售庄园课询问句（夜班机器人）｜上限：全角 24
      robot: { ask: '¿Ver puntos avanzados de investigación por vender la finca?',
        // 用途：出售庄园课引导句（夜班机器人）｜上限：全角 24
        lead: 'Destino: Gestión. Sigue la guía.' },
    },
  },
  // 小气泡台词，键为岗位 ID → female／male → tipKey；robot 为夜班机器人一套，含全部 tipKey。
  // building 为地图段目标建筑亮圈旁台词，其余为页面段各环亮圈旁台词。
  // 上限（全部叶子相同）：固定部分全角 12，代入名称后最多 2 行（小气泡 14px 字，最大宽 240 逻辑像素含头像）。
  tips: {
    field: {
      female: {
        // 用途：地图段田地建筑旁小气泡（莉芙），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, anda.',
        // 用途：田地页点开空产线一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre este campo, a ver.',
        // 用途：产线详情安排按钮一环（莉芙），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Pulsa 「{action}」 aquí.',
        // 用途：选择弹窗「全部」筛选一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa primero a 「Todos」.',
        // 用途：选择网格中目标品项一环（莉芙），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Sembremos 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Tranqui, dale a 「Cambiar」.',
        // 用途：购买产线按钮一环（莉芙），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」 aquí.',
        // 用途：购买确认窗「选择位置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：地图摆放面板「确认放置」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        place: 'Aquí queda bien: 「Colocar」.',
        // 用途：产线详情「升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Dale a 「Mejorar」.',
        // 用途：升级确认窗「确认升级」一环（莉芙）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Eso es, 「Confirmar」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（莉芙），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Qué bien! En {time} recoges 「{item}」 y entra solo al Almacén.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（莉芙），{item} 品项名｜上限：固定部分全角 22，最多 4 行
        doneAssignWait: 'Ya queda 「{item}」 listo; en cuanto haya material, arranca solo.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneBuy: '¡Qué campo tan majo! Ahora a sembrar algo rico.',
        // 用途：田地产线「确认升级」成功后的收尾句（莉芙）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Mejorado! A partir de ahora dará algo más en cada cosecha.',
      },
      male: {
        // 用途：地图段田地建筑旁小气泡（芮可），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Venga, entra en {building}.',
        // 用途：田地页点开空产线一环（芮可）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre esta parcela.',
        // 用途：安排按钮一环（芮可），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（芮可）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vuelve a 「Todos」, anda.',
        // 用途：目标品项一环（芮可），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Pon 「{item}」, venga.',
        // 用途：改动排产确认窗「改吧」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Sin miedo, 「Cambiar」.',
        // 用途：购买产线按钮一环（芮可），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        pick: 'Dale a 「Elegir zona」.',
        // 用途：「确认放置」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        place: 'Aquí mismo, 「Colocar」.',
        // 用途：「升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（芮可）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Venga, 「Confirmar」.',
        // 用途：田地安排生产成功且目标产线已开批的收尾句（芮可），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Así se siembra! 「{item}」 sale en {time} y va directo al Almacén.',
        // 用途：田地安排生产成功但目标产线未开批（材料不足等待）的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Ya queda puesto; en cuanto llegue el material, arranca solo.',
        // 用途：单独购买田地任务「确认放置」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneBuy: '¡Campo listo! Que no se quede vacío, ¡a sembrarlo ya!',
        // 用途：田地产线「确认升级」成功后的收尾句（芮可）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Monedas bien gastadas! Vas a notar el salto en cada cosecha.',
      },
    },
    processing: {
      female: {
        // 用途：地图段料坊建筑旁小气泡（芮塔），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Entra a {building}, rápido!',
        // 用途：料坊页点开空工位一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        open: '¡Abre este puesto ya!',
        // 用途：安排按钮一环（芮塔），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '¡Dale a 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        filterAll: '¡Pasa a 「Todos」, venga!',
        // 用途：目标配方一环（芮塔），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '¡Elige 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '¡「Cambiar」, sin dudar!',
        // 用途：购买工位按钮一环（芮塔），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '¡Dale a 「{buy}」!',
        // 用途：「选择位置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        pick: '¡Ahora 「Elegir zona」!',
        // 用途：「确认放置」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        place: '¡Eso es, 「Colocar」!',
        // 用途：「升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        upgrade: '¡Dale a 「Mejorar」!',
        // 用途：「确认升级」一环（芮塔）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡「Confirmar」 y al lío!',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（芮塔），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Qué arte! 「{item}」 sale en {time}; mientras haya género, sigue.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneAssignWait: '¡Asignado! En cuanto llegue el material, se pone a tope.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneBuy: '¡Puesto nuevo colocado! ¡No lo dejes parado, dale faena!',
        // 用途：料坊工位「确认升级」成功后的收尾句（芮塔）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Qué rapidez! Ahora cada lote va a rendir bastante más.',
      },
      male: {
        // 用途：地图段料坊建筑旁小气泡（柯斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, mira.',
        // 用途：料坊页点开空工位一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre primero este puesto.',
        // 用途：安排按钮一环（柯斐），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Ahora dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Mira primero en 「Todos」.',
        // 用途：目标配方一环（柯斐），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Elige 「{item}」 y ya.',
        // 用途：改动排产确认窗「改吧」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Pulsa 「Cambiar」, sin problema.',
        // 用途：购买工位按钮一环（柯斐），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Venga, pulsa 「{buy}」.',
        // 用途：「选择位置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora dale a 「Elegir zona」.',
        // 用途：「确认放置」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        place: 'Muy bien, 「Colocar」.',
        // 用途：「升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Aquí, pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（柯斐）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Por último, 「Confirmar」.',
        // 用途：料坊安排生产成功且目标工位已开批的收尾句（柯斐），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Muy bien! 「{item}」 estará en {time} y seguirá si hay material.',
        // 用途：料坊安排生产成功但目标工位未开批（材料不足等待）的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Receta lista; cuando reúna el material, arrancará solo.',
        // 用途：单独购买料坊工位任务「确认放置」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneBuy: 'Ya está instalado el puesto. Ahora elige una receta con calma.',
        // 用途：料坊工位「确认升级」成功后的收尾句（柯斐）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Estupendo! Ya verás cómo cada lote rinde un poco más.',
      },
    },
    refining: {
      female: {
        // 用途：地图段工房建筑旁小气泡（塞菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pasa a {building}, venga.',
        // 用途：工房页点开空工位一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre primero este puesto.',
        // 用途：安排按钮一环（塞菈），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Pulsa 「{action}」 aquí.',
        // 用途：选择弹窗「全部」筛选一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Cambia primero a 「Todos」.',
        // 用途：目标配方一环（塞菈），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Elige 「{item}」, vale.',
        // 用途：改动排产确认窗「改吧」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Solo pulsa 「Cambiar」.',
        // 用途：购买工位按钮一环（塞菈），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora dale a 「Elegir zona」.',
        // 用途：「确认放置」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        place: 'Bien limpio: 「Colocar」.',
        // 用途：「升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Aquí, 「Mejorar」.',
        // 用途：「确认升级」一环（塞菈）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Dale a 「Confirmar」 y listo.',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（塞菈），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Ni tan mal: 「{item}」 sale en {time} y seguirá si hay material.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Receta lista; en cuanto llegue el material, arranca sola.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneBuy: 'Puesto nuevo e impecable. Venga, elige una receta.',
        // 用途：工房工位「确认升级」成功后的收尾句（塞菈）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Qué bien ha quedado! Ahora sacarás más en cada lote.',
      },
      male: {
        // 用途：地图段工房建筑旁小气泡（诺铎），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, anda.',
        // 用途：工房页点开空工位一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        open: 'Ábrelo y fíjate bien.',
        // 用途：安排按钮一环（诺铎），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Venga, 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa a 「Todos」 para ver bien.',
        // 用途：目标配方一环（诺铎），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Haz 「{item}」, venga.',
        // 用途：改动排产确认窗「改吧」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Dale a 「Cambiar」, sin rodeos.',
        // 用途：购买工位按钮一环（诺铎），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Dale a 「{buy}」.',
        // 用途：「选择位置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        place: 'Aquí mismo, 「Colocar」.',
        // 用途：「升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（诺铎）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡「Confirmar」, vas cogiendo oficio!',
        // 用途：工房安排生产成功且目标工位已开批的收尾句（诺铎），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Eso ya es otra cosa! 「{item}」 en {time}; con material, no para.',
        // 用途：工房安排生产成功但目标工位未开批（材料不足等待）的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Receta fijada; en cuanto haya género, arranca al instante.',
        // 用途：单独购买工房工位任务「确认放置」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneBuy: '¡Puesto listo! Un buen oficio necesita banco, ¡a producir!',
        // 用途：工房工位「确认升级」成功后的收尾句（诺铎）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Ja, así se mejora! Con buen puesto salen buenas piezas.',
      },
    },
    livestock: {
      female: {
        // 用途：地图段畜牧建筑旁小气泡（米绒），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Entra en {building}, corre!',
        // 用途：畜牧页点开空养殖场一环（米绒）｜上限：固定部分全角 12，最多 2 行
        open: '¡Ábrelo, mira, mira!',
        // 用途：安排按钮一环（米绒），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: '¡Dale a 「{action}」!',
        // 用途：选择弹窗「全部」筛选一环（米绒）｜上限：固定部分全角 12，最多 2 行
        filterAll: '¡Pasa primero a 「Todos」!',
        // 用途：目标牲畜一环（米绒），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '¡Elige 「{item}」, anda!',
        // 用途：改动排产确认窗「改吧」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '¡Solo dale a 「Cambiar」!',
        // 用途：购买养殖场按钮一环（米绒），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '¡Dale a 「{buy}」!',
        // 用途：「选择位置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        pick: '¡Ahora 「Elegir zona」!',
        // 用途：「确认放置」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        place: '¡Aquí mismo, 「Colocar」!',
        // 用途：「升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        upgrade: '¡Dale a 「Mejorar」!',
        // 用途：「确认升级」一环（米绒）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡「Confirmar」, qué bien!',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（米绒），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Anda, qué ilusión! ¡En {time} ya tendremos 「{item}」!',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneAssignWait: '¡Jeje, ya está! En cuanto llegue todo, se ponen en marcha.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneBuy: '¡Granja nueva, qué chula! ¡Trae ya a los animalitos!',
        // 用途：养殖场「确认升级」成功后的收尾句（米绒）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Qué bien! ¡Ahora están más anchos y nos darán más!',
      },
      male: {
        // 用途：地图段畜牧建筑旁小气泡（塔珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building}, tranquilo.',
        // 用途：畜牧页点开空养殖场一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre y echa un vistazo.',
        // 用途：安排按钮一环（塔珀），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Solo dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa a 「Todos」 y listo.',
        // 用途：目标牲畜一环（塔珀），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Criemos 「{item}」, anda.',
        // 用途：改动排产确认窗「改吧」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Dale a 「Cambiar」 y ya.',
        // 用途：购买养殖场按钮一环（塔珀），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」 y listo.',
        // 用途：「选择位置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        place: 'Qué buen sitio: 「Colocar」.',
        // 用途：「升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Dale a 「Mejorar」.',
        // 用途：「确认升级」一环（塔珀）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar」, sin prisas.',
        // 用途：畜牧安排养殖成功且目标养殖场已开批的收尾句（塔珀），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Pues listo, hombre. 「{item}」 sale en {time}, sin agobios.',
        // 用途：畜牧安排养殖成功但目标养殖场未开批（材料不足等待）的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Ya queda puesto; cuando llegue todo arrancará solo, tranquilo.',
        // 用途：单独购买养殖场任务「确认放置」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneBuy: 'Qué granja tan apañada. Venga, elige qué animal criar.',
        // 用途：养殖场「确认升级」成功后的收尾句（塔珀）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Así da gusto. Más espacio para ellos y algo más de producción.',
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
        filterAll: '¡Vuelve a 「Todos」, venga!',
        // 用途：目标鱼种一环（缇澜），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '¡Que sea 「{item}」!',
        // 用途：改动排产确认窗「改吧」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: '¡「Cambiar」, vamos allá!',
        // 用途：购买鱼塘按钮一环（缇澜），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: '¡Dale a 「{buy}」!',
        // 用途：「选择位置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        pick: '¡Ahora 「Elegir zona」!',
        // 用途：「确认放置」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        place: '¡Qué sitio, 「Colocar」!',
        // 用途：「升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        upgrade: '¡Dale a 「Mejorar」!',
        // 用途：「确认升级」一环（缇澜）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '¡「Confirmar」, toma ya!',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（缇澜），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Al agua! ¡「{item}」 listo en {time}, a ver quién gana!',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneAssignWait: '¡En cola! ¡En cuanto llegue todo, arrancamos sin perder ripio!',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneBuy: '¡Estanque listo! ¡No lo dejes vacío, suelta alevines ya!',
        // 用途：鱼塘「确认升级」成功后的收尾句（缇澜）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Ja, mejorado! ¡A este estanque no le hace sombra nadie!',
      },
      male: {
        // 用途：地图段鱼塘建筑旁小气泡（泊恩），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building}, ¡a bordo!',
        // 用途：鱼塘页点开空鱼塘一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        open: 'Abre a ver cómo anda el agua.',
        // 用途：安排按钮一环（泊恩），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Venga, dale a 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa primero a 「Todos」.',
        // 用途：目标鱼种一环（泊恩），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Suelta 「{item}」, venga.',
        // 用途：改动排产确认窗「改吧」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Dale a 「Cambiar」, sin problema.',
        // 用途：购买鱼塘按钮一环（泊恩），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Venga, pulsa 「{buy}」.',
        // 用途：「选择位置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        pick: 'Dale a 「Elegir zona」.',
        // 用途：「确认放置」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        place: 'Buena pinta: 「Colocar」.',
        // 用途：「升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（泊恩）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: '「Confirmar」, y a navegar.',
        // 用途：渔业安排养殖成功且目标鱼塘已开批的收尾句（泊恩），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: '¡Al agua! 「{item}」 en {time}, y no te relamas antes de tiempo.',
        // 用途：渔业安排养殖成功但目标鱼塘未开批（材料不足等待）的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Ya queda listo; en cuanto llegue todo, arranca. Tómate un respiro.',
        // 用途：单独购买鱼塘任务「确认放置」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneBuy: 'Estanque listo, solo faltan los inquilinos. ¡Échale alevines!',
        // 用途：鱼塘「确认升级」成功后的收尾句（泊恩）｜上限：全角 22，最多 4 行
        doneUpgrade: '¡Mejorado! Con un estanque así, hasta los peces sacan pecho.',
      },
    },
    mine: {
      female: {
        // 用途：地图段矿洞建筑旁小气泡（诺珥），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '…Entra en {building}, anda.',
        // 用途：矿洞页点开空矿洞一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        open: '…Abre aquí, a ver.',
        // 用途：安排按钮一环（诺珥），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Solo pulsa 「{action}」.',
        // 用途：选择弹窗「全部」筛选一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Vuelve a 「Todos」, mejor.',
        // 用途：目标矿种一环（诺珥），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: '…Elige 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（诺珥）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Mmm, dale a 「Cambiar」.',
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
        doneAssign: '…Mmm, ya ha arrancado. En {time} saldrá 「{item}」.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneAssignWait: '…Ya está listo. En cuanto llegue todo, se pondrá en marcha.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneBuy: '…Ya tenemos mina nueva. Ahora podemos elegir qué extraer.',
        // 用途：矿洞「确认升级」成功后的收尾句（诺珥）｜上限：全角 22，最多 4 行
        doneUpgrade: '…Ya está mejorada. Qué bien, ahora rendirá bastante más.',
      },
      male: {
        // 用途：地图段矿洞建筑旁小气泡（赛穆），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, venga.',
        // 用途：矿洞页点开空矿洞一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        open: 'Ábrela primero para ver.',
        // 用途：安排按钮一环（赛穆），{action} 为该按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        assign: 'Pulsa 「{action}」 aquí.',
        // 用途：选择弹窗「全部」筛选一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Pasa primero a 「Todos」.',
        // 用途：目标矿种一环（赛穆），{item} 为品项名｜上限：固定部分全角 12，代入后最多 2 行
        choice: 'Vamos con 「{item}」.',
        // 用途：改动排产确认窗「改吧」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmPlan: 'Fíjate bien y 「Cambiar」.',
        // 用途：购买矿洞按钮一环（赛穆），{buy} 为购买按钮文字｜上限：固定部分全角 12，代入后最多 2 行
        buy: 'Pulsa 「{buy}」.',
        // 用途：「选择位置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        pick: 'Ahora, 「Elegir zona」.',
        // 用途：「确认放置」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        place: 'Todo seguro: 「Colocar」.',
        // 用途：「升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        upgrade: 'Pulsa 「Mejorar」.',
        // 用途：「确认升级」一环（赛穆）｜上限：固定部分全角 12，最多 2 行
        confirmUpgrade: 'Bien, dale a 「Confirmar」.',
        // 用途：矿业安排开采成功且目标矿洞已开批的收尾句（赛穆），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneAssign: 'Listo, marcha segura. 「{item}」 en {time} y directo al Almacén.',
        // 用途：矿业安排开采成功但目标矿洞未开批（材料不足等待）的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneAssignWait: 'Ya queda preparado; en cuanto esté todo, arranca solo. Tranqui.',
        // 用途：单独购买矿洞任务「确认放置」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneBuy: 'Mina firme; ya revisé luces y vías. Puedes ponerla a extraer.',
        // 用途：矿洞「确认升级」成功后的收尾句（赛穆）｜上限：全角 22，最多 4 行
        doneUpgrade: 'Bien hecho, ha quedado sólida. Cada lote sacará un buen plus.',
      },
    },
    orders: {
      female: {
        // 用途：地图段订单中心建筑旁小气泡（茜梨），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building}, espabila!',
        // 用途：目标订单卡（打开订单详情）一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        openOrder: '¡Abre este pedido ya!',
        // 用途：订单卡「立即交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliverNow: '¡Hay stock, 「Entregar ya」!',
        // 用途：订单卡「交付」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        deliver: '¡Todo listo, 「Entregar」!',
        // 用途：订单卡「接受」一环（茜梨）｜上限：固定部分全角 12，最多 2 行
        accept: '¡Dale a 「Aceptar」, no te quedes ahí!',
        // 用途：订单「接受」成功后的收尾句（茜梨）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: '¡Aceptado! Cuando lo reúnas ven a entregarlo, ¡no me hagas esperar!',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（茜梨）｜上限：全角 22，最多 4 行
        doneDeliver: '¡Entregado! ¡Pff! Ni tan mal esta vez… Toma tu recompensa.',
      },
      male: {
        // 用途：地图段订单中心建筑旁小气泡（奥林），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building}, tranquilo.',
        // 用途：目标订单卡（打开订单详情）一环（奥林）｜上限：固定部分全角 12，最多 2 行
        openOrder: 'Abre primero este pedido.',
        // 用途：订单卡「立即交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliverNow: 'Ya hay stock: 「Entregar ya」.',
        // 用途：订单卡「交付」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        deliver: 'Todo reunido: 「Entregar」.',
        // 用途：订单卡「接受」一环（奥林）｜上限：固定部分全角 12，最多 2 行
        accept: 'Dale a 「Aceptar」, sin prisa.',
        // 用途：订单「接受」成功后的收尾句（奥林）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccept: 'Aceptado, tú tranquilo. Cuando lo tengas, aquí te lo guardo.',
        // 用途：订单「立即交付」或「交付」成功后的收尾句（奥林）｜上限：全角 22，最多 4 行
        doneDeliver: '¡Entregado! Qué gusto cumplir lo prometido. Ya tienes el pago.',
      },
    },
    tasks: {
      female: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（露斐），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, anda.',
        // 用途：生产页页脚「加速」一环（露斐）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Dale abajo a 「Acelerar」.',
        // 用途：加速弹窗「加速」确认一环（露斐）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Pulsa 「Acelerar」 y listo.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（露斐）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: '¡Qué soltura! Ya ves qué buen tirón le hemos pegado al progreso.',
      },
      male: {
        // 用途：时空胶囊课地图段目标生产建筑旁小气泡（维诺），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Vamos primero a {building}.',
        // 用途：生产页页脚「加速」一环（维诺）｜上限：固定部分全角 12，最多 2 行
        accelerate: 'Pulsa 「Acelerar」 abajo.',
        // 用途：加速弹窗「加速」确认一环（维诺）｜上限：固定部分全角 12，最多 2 行
        confirmAccelerate: 'Bien, pulsa 「Acelerar」.',
        // 用途：胶囊加速弹窗「加速」成功后的收尾句（维诺）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneAccelerate: '¡Muy ágil! Con eso has adelantado un buen tramo de producción.',
      },
    },
    merchant: {
      female: {
        // 用途：地图段行脚商建筑旁小气泡（赛琳），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building} y vente!',
        // 用途：行脚商「远征」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabExpedition: '¡Abre 「Expedición」!',
        // 用途：「近郊集市」路线一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        route: '¡「Mercado de las afueras」!',
        // 用途：「一键装货」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        autoLoad: '¡「Carga automática」!',
        // 用途：「出发」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        start: '¡Todo cargado, 「Partir」!',
        // 用途：出发确认弹窗确认按钮一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        startConfirm: '¡Confirma y en marcha!',
        // 用途：「领取奖励」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        claim: '¡「Cobrar recompensas」!',
        // 用途：行脚商「卖出」页签一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        tabSell: '¡Pasa a 「Vender」!',
        // 用途：卖出数量进度条一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        amount: '¡Arrastra y elige cuánto!',
        // 用途：求购品「选择数量」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Dale a 「Elegir cantidad」.',
        // 用途：「确认卖出」一环（赛琳）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '¡「Confirmar venta」, ya!',
        // 用途：远征出发确认成功后的收尾句（赛琳），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: '¡En camino! Vuelvo en {time} clavados con cada moneda.',
        // 用途：远征「领取奖励」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneClaim: '¡Ja, cobrado! ¡Así da gusto mandar una caravana!',
        // 用途：行脚商「确认卖出」成功后的收尾句（赛琳）｜上限：全角 22，最多 4 行
        doneSell: '¡Trato hecho! Precio limpio y justo; ¡vuelve cuando tengas más!',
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
        startConfirm: 'Confirma y salimos ya.',
        // 用途：「领取奖励」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        claim: '「Cobrar recompensas」',
        // 用途：行脚商「卖出」页签一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        tabSell: 'Pasa a 「Vender」, anda.',
        // 用途：卖出数量进度条一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        amount: 'Desliza y elige sin prisa.',
        // 用途：求购品「选择数量」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        chooseAmount: 'Pulsa 「Elegir cantidad」.',
        // 用途：「确认卖出」一环（洛缇）｜上限：固定部分全角 12，最多 2 行
        confirmSell: '「Confirmar venta」, trato.',
        // 用途：远征出发确认成功后的收尾句（洛缇），{time} 商队剩余时间｜上限：固定部分全角 22，每行全角 17／半角 32，最多 4 行
        doneStart: '¡Carro en marcha! En {time} estoy de vuelta, sin escaquearme.',
        // 用途：远征「领取奖励」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneClaim: '¡Todo cobrado! Cuéntalo bien; si falta una moneda, la pongo yo.',
        // 用途：行脚商「确认卖出」成功后的收尾句（洛缇）｜上限：全角 22，最多 4 行
        doneSell: '¡Ja, trato cerrado! Da gusto negociar contigo, hasta otra.',
      },
    },
    warehouse: {
      female: {
        // 用途：地图段仓库建筑旁小气泡（薇珀），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, anda.',
        // 用途：仓库「市场行情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        market: 'Echa un ojo a 「Precios」.',
        // 用途：行情弹窗关闭按钮一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        closeMarket: '¿Ya lo viste? Ciérralo.',
        // 用途：仓库「全部」筛选一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Cambia a 「Todos」.',
        // 用途：目标物品「出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        sell: '¡Ese! Dale a 「Vender」.',
        // 用途：出售弹窗数量进度条一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        amount: 'Elige cuántos vendes.',
        // 用途：「确认出售」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        confirmSale: '¡「Confirmar venta」, clic!',
        // 用途：仓库物品「详情」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        detail: 'Abre 「Detalles」 primero.',
        // 用途：物品详情「留存数量」一环（薇珀）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Aquí pones 「Stock mínimo」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（薇珀）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: '¡Buena venta! Cuenta anotada y monedas en tu bolsillo.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（薇珀）｜上限：全角 22，最多 4 行
        doneReserve: '¡Exacto! Pon aquí cuántos guardas y no se venderán por error.',
      },
      male: {
        // 用途：地图段仓库建筑旁小气泡（米昂），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Pulsa {building}, por favor.',
        // 用途：仓库「市场行情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        market: 'Mira primero 「Precios」.',
        // 用途：行情弹窗关闭按钮一环（米昂）｜上限：固定部分全角 12，最多 2 行
        closeMarket: 'Cuando acabes, ciérralo.',
        // 用途：仓库「全部」筛选一环（米昂）｜上限：固定部分全角 12，最多 2 行
        filterAll: 'Bueno… pasa a 「Todos」.',
        // 用途：目标物品「出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        sell: 'Es este, pulsa 「Vender」.',
        // 用途：出售弹窗数量进度条一环（米昂）｜上限：固定部分全角 12，最多 2 行
        amount: 'Aquí eliges cuántos.',
        // 用途：「确认出售」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        confirmSale: 'Solo 「Confirmar venta」.',
        // 用途：仓库物品「详情」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        detail: 'Abre 「Detalles」, por favor.',
        // 用途：物品详情「留存数量」一环（米昂）｜上限：固定部分全角 12，最多 2 行
        reserve: 'Aquí va 「Stock mínimo」.',
        // 用途：仓库「确认出售」（含行情出售）成功后的收尾句（米昂）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSale: '¡Listo! Ya han entrado todas las monedas, puedes estar tranquilo.',
        // 用途：点开「留存数量」后在留存面板上方说的收尾句（米昂）｜上限：全角 22，最多 4 行
        doneReserve: '¡Justo ahí! Pon la cantidad y esa parte quedará apartada.',
      },
    },
    research: {
      female: {
        // 用途：地图段研发楼建筑旁小气泡（芙缇），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Pulsa {building}, corre!',
        // 用途：研究页「研究」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabResearch: '¡Pasa a 「Investigación」!',
        // 用途：研究页「研究一次」按钮一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        drawOne: '¡Dale a 「Investigar una vez」!',
        // 用途：研究页「经营改良」页签一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        tabTech: '¡Pasa a 「Mejoras」!',
        // 用途：研究树工具栏「可升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        filterReady: '¡Marca 「Mejora」, qué cómodo!',
        // 用途：「代管时长」节点一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        node: '¡Prueba 「Tiempo de gestión」!',
        // 用途：经营改良确认窗「确认升级」一环（芙缇）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '¡Pulsa 「Confirmar」 y la tarea te devuelve los puntos!',
        // 用途：经营改良「确认升级」成功后的收尾句（芙缇）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: '¡Anda, mejora activa! ¡Qué ganas de ver qué tal funciona!',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（芙缇）｜上限：全角 22，最多 4 行
        doneDraw: '¡Qué pasada! ¡Cuando reúnas más puntos repetimos!',
      },
      male: {
        // 用途：地图段研发楼建筑旁小气泡（伊珞），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, a ver.',
        // 用途：研究页「研究」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabResearch: 'Pasa a 「Investigación」.',
        // 用途：研究页「研究一次」按钮一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        drawOne: 'Mmm, 「Investigar una vez」.',
        // 用途：研究页「经营改良」页签一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        tabTech: 'Pasa a 「Mejoras」.',
        // 用途：研究树工具栏「可升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        filterReady: 'Filtra marcando 「Mejora」.',
        // 用途：「代管时长」节点一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        node: 'Mira 「Tiempo de gestión」.',
        // 用途：经营改良确认窗「确认升级」一环（伊珞）｜上限：固定部分全角 12，最多 2 行
        confirmTech: '「Confirmar」, la tarea lo devuelve.',
        // 用途：经营改良「确认升级」成功后的收尾句（伊珞）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneTech: 'Je, ya está activa. Ahora a ver qué nos dicen los datos.',
        // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（伊珞）｜上限：全角 22，最多 4 行
        doneDraw: 'Mmm, anotado queda. En cuanto tengas puntos, seguimos.',
      },
    },
    estate: {
      female: {
        // 用途：地图段经营楼建筑旁小气泡（瑟菈），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: 'Entra en {building}, por favor.',
        // 用途：经营页「出售庄园」入口一环（瑟菈）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Abre 「Vender finca」 y mira.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（瑟菈）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: 'Aquí tienes todo lo que te darían. Piénsalo con calma.',
      },
      male: {
        // 用途：地图段经营楼建筑旁小气泡（斐洛），{building} 为建筑名｜上限：固定部分全角 12，代入后最多 2 行
        building: '¡Entra en {building}, vamos!',
        // 用途：经营页「出售庄园」入口一环（斐洛）｜上限：固定部分全角 12，最多 2 行
        sellFarmEntry: 'Echa un ojo a 「Vender finca」.',
        // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（斐洛）｜上限：全角 22，每行全角 17／半角 32，最多 4 行
        doneSellFarmEntry: '¡Mira qué oferta! Pero antes de vender, consúltamelo, ¿eh?',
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
      confirmPlan: 'Pulsa 「Cambiar」.',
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
      confirmTech: '「Confirmar」: la tarea reembolsa.',
      // 用途：经营页「出售庄园」入口一环（夜班机器人）｜上限：固定部分全角 12，最多 2 行
      sellFarmEntry: 'Pulsa 「Vender finca」.',
      // 用途：安排生产成功且目标产线已开批的收尾句（夜班机器人），{item} 品项名、{time} 该批剩余时间｜上限：固定部分全角 22，最多 4 行
      doneAssign: 'Producción: 「{item}」 en {time}. Destino: Almacén.',
      // 用途：安排生产成功但目标产线未开批（材料不足等待）的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneAssignWait: 'En cola. Inicio automático con material.',
      // 用途：单独购买任务「确认放置」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneBuy: 'Línea construida. Siguiente: producir.',
      // 用途：产线「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneUpgrade: 'Mejora completada. Producción aumentada.',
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
      doneReserve: 'Introduce la cantidad a guardar.',
      // 用途：经营改良「确认升级」成功后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneTech: 'Mejora aplicada.',
      // 用途：「研究一次」成功且抽取结果弹窗关闭后的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneDraw: 'Resultado registrado.',
      // 用途：点开「出售庄园」入口后在出售庄园页上说的收尾句（夜班机器人）｜上限：全角 22，最多 4 行
      doneSellFarmEntry: 'Oferta mostrada. Revisar y decidir.',
    },
  },
};

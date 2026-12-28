// Español de España para todas las variantes de español (es).
export default {
  profileWelcome: {
    // 用途：首次打开庄园资料设定弹窗顶层叠放的欢迎语，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      '¡Te doy la bienvenida a Idle Manor! Soy Lufei, la responsable de tareas. ¡Vamos a cuidar de esta finca!',
      'Antes de empezar, pon tus nombres y elige tu aspecto en el 「Perfil de la finca」 que tienes delante.',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Te doy la bienvenida a Idle Manor. Soy Vino, el responsable de tareas. Podemos decidir juntos por dónde empezar.',
      'Antes de comenzar, completa los nombres y el aspecto en el 「Perfil de la finca」 que tienes delante.',
    ],
  },
  // 新庄园开场的继承询问，只在支持云存档的版本出现，接在 profileWelcome 第一句（代工机为 robotProfileWelcome.greeting）之后。
  // robot 为夜班代工机播报。「同步码」与 cloudSave.code.title 用词一致。
  inherit: {
    // 用途：询问气泡台词下方左键，作为新玩家继续开场（两键并排，每键文字区约 122px，15px 字，单行，超宽等比缩小）｜上限：全角 8／半角 14
    newPlayer: 'Primera vez',
    // 用途：询问气泡台词下方右键，打开同步码输入框（尺寸同左键）｜上限：全角 8／半角 14
    inherit: 'Traer partida',
    ask: {
      // 用途：询问玩家是否已有庄园（女声，头顶气泡，下方有两个按钮，「」内与两个按钮逐字一致）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¿Es tu primera vez aquí? ¡Pues elige 「Primera vez」! Si ya tienes una finca, dale a 「Traer partida」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Si es la primera vez que vienes, elige 「Primera vez」. Si ya tienes una finca, elige 「Traer partida」.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Consulta: ¿existe una finca previa? Sí: 「Traer partida」. No: 「Primera vez」.',
    },
    done: {
      // 用途：继承存档成功、新庄园显示后，确认已经继承（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Qué alegría verte de vuelta! Tu finca ha llegado perfecta, con todo lo que guardaste en la nube.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Me alegra verte de vuelta. Tu partida ya está aquí, y he comprobado que no falta nada de lo guardado en la nube.',
      // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
      robot: 'Transferencia completada. Partida de la nube cargada. Saludos de nuevo.',
    },
    failed: {
      notFound: {
        // 用途：同步码没有对应的云存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Vaya, no encuentro ninguna finca con ese código de nube. ¿Lo repasas por si se ha colado algún error?',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'No he encontrado ninguna finca con este código de nube. ¿Puedes revisarlo? Quizá haya algún carácter mal copiado.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Finca no encontrada. Verifica el código de nube.',
      },
      network: {
        // 用途：断网、超时或请求失败，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'No consigo conectarme, así que aún no puedo traer tu finca. Mira tu conexión, ¡y probamos otra vez!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'No hay conexión y todavía no puedo traer tu finca. Revisa la red y lo intentamos de nuevo.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Error de conexión. Revisa la red y vuelve a intentarlo.',
      },
      outdated: {
        // 用途：本机游戏版本低于云端存档，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Tu finca se guardó con una versión más nueva y aquí seguimos con la antigua. ¡Recarga la página y la traemos!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'Tu finca se guardó en una versión más reciente del juego que esta. Recarga la página, por favor, y lo intentamos de nuevo.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Versión del juego obsoleta. Recarga la página y vuelve a intentarlo.',
      },
      unavailable: {
        // 用途：云端停用、繁忙或存档无法读取，说完再次显示两个按钮（女声，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
        female: 'Ahora mismo la nube no puede darnos tu finca. Sin prisas, ¡en un ratito probamos otra vez!',
        // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
        male: 'De momento, la nube no puede recuperar tu finca. Lo intentamos de nuevo dentro de un rato.',
        // 用途：同上（代工机）｜上限：每行全角 17／半角 32，最多 4 行
        robot: 'Lectura de la finca en la nube temporalmente no disponible. Vuelve a intentarlo más tarde.',
      },
    },
  },
  robotProfileWelcome: {
    greeting: {
      // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Robot nocturno Espiga en línea. Acceso a Idle Manor concedido.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Robot nocturno Compás en línea. Acceso a Idle Manor concedido.',
    },
    // 用途：夜班代工机首次打开庄园资料弹窗的欢迎语第二句，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Se requiere registrar el 「Perfil de la finca」 antes de iniciar. Define primero los nombres y el aspecto.',
    ],
  },
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      '¡Genial, ya quedó guardado el Perfil de la finca! ¡Pues manos a la obra!',
      'Primero cultivamos trigo, lo molemos y hacemos pan. ¡Con las ventas y los pedidos podremos comprar campos y mejorarlos!',
      'Lo he puesto todo en el tablón. ¿Ves el cartel de 「Tareas」? ¡Vamos a echar un vistazo!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'El Perfil de la finca ya está registrado. Entremos en materia y pongamos la finca en marcha.',
      'Sembramos trigo, lo molemos en Procesado y hacemos pan en Fabricación. Ventas y pedidos pagan las mejoras y ampliaciones.',
      'He ordenado las tareas. Vamos a ver el tablón de 「Tareas」.',
    ],
  },
  robotIntro: {
    greeting: {
      // 用途：代工机开场白第一句（外观为女性时，头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Robot Espiga en línea. Iniciando la guía del turno nocturno.',
      // 用途：同上（外观为男性时）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Robot Compás en línea. Iniciando la guía del turno nocturno.',
    },
    // 用途：代工机开场白第二句起，接在 greeting 之后（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    lines: [
      'Proceso cargado. Cultiva, procesa, fabrica y vende o entrega pedidos. Usa los ingresos para ampliar y mejorar.',
      'Tablón de 「Tareas」 localizado. Acude allí para leer la primera tarea.',
    ],
  },
  // 用途：夜班代工机完成庄园资料录入后的承接开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
  robotPostProfile: [
    'Perfil de la finca archivado. Proceso cargado: cultiva, procesa, fabrica y vende o entrega pedidos para ampliar y mejorar.',
    'Tablón de 「Tareas」 localizado. Acude allí para leer la primera tarea.',
  ],
  taskPage: {
    // 用途：首次进入任务页的介绍，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      '¡Mira, aquí tienes la lista de tareas! Haz las iniciales por orden y sin prisas, que cada una trae su recompensa.',
      'Para ir al campo, pulsa 「Ir a Campos」 en la tarjeta. Si tienes dudas, pregúntame con 「？」.',
      '¡Venga, al lío con la primera!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Esta es la lista de tareas. He ordenado las iniciales. Recibirás una recompensa por cada una que completes.',
      'En la primera tarjeta, pulsa 「Ir a Campos」 para ir allí. Si algún paso no queda claro, pregúntame con 「？」.',
      'Sigamos la lista. Empecemos por la primera tarea.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Acepta y mira 「Plan de pedido」. ¿Te va? Pulsa 「Confirmar」.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Acepta, revisa 「Plan de pedido」 y pulsa 「Confirmar」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: '¡Si entregas un 「Desafío」, te llevas puntos básicos de investigación y monedas de platino!',
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: 'Si entregas un 「Desafío」, además del pago recibes puntos básicos de investigación y monedas de platino.',
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Elige ruta y carga! Al volver, pulsa 「Cobrar recompensas」.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Elige ruta y carga. Al volver, pulsa 「Cobrar recompensas」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Compra o vende algo en el puesto del Mercader!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Basta con comprar o vender algo en el puesto del Mercader.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Mira en Almacén qué ha subido y véndelo para ganar más!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "En Almacén, abre 「Precios」 y vende algo de 「Suben」.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¿A quién le regalas? ¡Cumple su deseo y gana más afinidad!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mira su deseo. Si aciertas, ganarás más afinidad.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Mira al día siguiente si hay regalo! Si al regalar ganas 300 de afinidad con esa persona ese día, quizá te dé cápsulas.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Al día siguiente, mira si hay regalo. Si con esa persona ganaste 300 de afinidad el día del regalo, quizá incluya cápsulas.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Usa cápsulas en 「Acelerar」! Avanza toda la categoría.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Usa cápsulas en 「Acelerar」 para adelantar toda una categoría.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Toca las cajas que llegan en globo al Mapa! Llevan regalos.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "En el Mapa, toca las cajas en globo para recoger tu regalo.",
    },
    firstShopBuild: {
      // 用途：支线任务 firstShopBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Abre 「Comercio」, pulsa 「Ir a construir」 en una tienda ¡y colócala en el mapa!",
      // 用途：支线任务 firstShopBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "En 「Comercio」, pulsa 「Ir a construir」 en una tienda y elige su lugar en el mapa.",
    },
    firstShopRestock: {
      // 用途：支线任务 firstShopRestock「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Pulsa 「Ver tienda」 en 「Comercio」 y dale a 「Reponer ya」 para llenar las baldas.",
      // 用途：支线任务 firstShopRestock「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Abre una tienda con 「Ver tienda」 en 「Comercio」 y pulsa 「Reponer ya」.",
    },
    firstShopSale: {
      // 用途：支线任务 firstShopSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Las tiendas con stock venden solas! Pon parkings o posadas para acelerar las ventas.",
      // 用途：支线任务 firstShopSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Con stock, las tiendas venden automáticamente. Parkings, posadas y tiendas de campaña suben el ritmo.",
    },
    firstShopUpgrade: {
      // 用途：支线任务 firstShopUpgrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Usa monedas de platino en tu tienda para subir 「Ampliar stock」 o 「Marketing」.",
      // 用途：支线任务 firstShopUpgrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "En una tienda, usa monedas de platino para mejorar 「Ampliar stock」 o 「Marketing」.",
    },
    firstHouseBuild: {
      // 用途：支线任务 firstHouseBuild「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Abre 「Construir」, ve a 「Casas」 y coloca una 「Mini casa」 en el mapa!",
      // 用途：支线任务 firstHouseBuild「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "En 「Construir」, abre 「Casas」 para comprar y colocar una 「Mini casa」 en el mapa.",
    },
    firstHouseSurface: {
      // 用途：支线任务 firstHouseSurface「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Entra en casa, abre 「Decorar」 y renueva 「Suelos」, 「Paredes」 y 「Puertas」!",
      // 用途：支线任务 firstHouseSurface「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Entra en casa, abre 「Decorar」 y aplica nuevos 「Suelos」, 「Paredes」 y 「Puertas」.",
    },
    firstHouseFurnish: {
      // 用途：支线任务 firstHouseFurnish「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡En 「Decorar」, coloca los 8 muebles esenciales para que la casa quede de lujo!",
      // 用途：支线任务 firstHouseFurnish「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Abre 「Decorar」 y coloca los 8 muebles esenciales dentro de la casa.",
    },
    firstHouseComplete: {
      // 用途：支线任务 firstHouseComplete「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Completa las 3 tareas del hogar y llévate 1.000 monedas de platino!",
      // 用途：支线任务 firstHouseComplete「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Completa las 3 tareas del hogar para recibir 1.000 monedas de platino.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Vamos a sembrar trigo. Al madurar irá solo al almacén. ¡Ya tendremos para hacer harina!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Empecemos por sembrar trigo. Al madurar y entrar en el almacén, la tarea quedará hecha.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ya tenemos trigo. ¡Vamos a molerlo en Procesado! Nos hará falta harina para el pan.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige la receta de harina en Procesado. Allí molerán el trigo para hacer pan en Fabricación.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Tenemos harina, pero falta la receta! En 「Investigación」 pulsa 「Investigar una vez」 para aprender a hacer pan rústico.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primero, la receta. Con 100 puntos básicos de investigación, pulsa 「Investigar una vez」 y desbloquearás el pan rústico.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡A hornear! Elige la receta de Bolsa de pan rústico en Fabricación. Cuando llegue al almacén, podremos venderlo.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige Bolsa de pan rústico en Fabricación. Cuando el pan esté hecho y entre en el almacén, podremos entregar pedidos.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mira cantidad y pago antes de aceptar. Con la mercancía lista pulsa 「Entregar」 o, si aún no has aceptado, 「Entregar ya」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Revisa cantidad y pago. Con todo listo pulsa 「Entregar」 si aceptaste el pedido o 「Entregar ya」 si aún no lo has aceptado.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pulsa 「Vender」 en Almacén. ¡Entregar pedidos también cuenta! Con las monedas puedes comprar más campos y mejorarlos.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vender un artículo en Almacén o entregar un pedido cuenta como envío. Con las monedas podremos ampliar la finca.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Vamos a comprar otro campo! En Procesado nos hará falta mucho grano.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compremos otro campo. Podremos cultivar más y tener más materias primas para Procesado.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡También puedes recoger más sin comprar otro campo! Sube uno al nivel 2 y verás cómo rinde más cada cosecha.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige un campo y súbelo al nivel 2. A partir de ahí, cada cosecha de ese campo rendirá más.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¿Quieres plantar caña de azúcar? Tras aprender a hacer pan rústico, prueba otra vez en 「Investigación」 y tendrás las semillas.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tras el pan rústico vienen las semillas de caña de azúcar. Pulsa otra vez 「Investigar una vez」 para desbloquearlas.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Probemos algo que no sea trigo! En un campo libre pulsa 「Sembrar」. Si quieres sustituir el trigo, pulsa 「Cambiar cultivo」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige otro cultivo, por ejemplo caña de azúcar. Pulsa 「Sembrar」 en un campo libre o 「Cambiar cultivo」 si hay trigo.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¿Quieres evitar que se muela todo el trigo? Abre sus detalles, fija el 「Stock mínimo」 y pulsa 「Guardar」.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Los talleres solo usan lo que supera el 「Stock mínimo」. Si reservas unas unidades de trigo, no se molerá todo.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cada puesto de procesado hace un lote a la vez. ¡Con otro puesto y material suficiente haremos dos a la vez!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada puesto de procesado trabaja un lote a la vez. Con otro puesto y material suficiente, puedes hacer dos a la vez.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Añade otro puesto de fabricación! Así podremos hacer dos productos a la vez, sin esperas.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Añade otro puesto de fabricación. Si hay material suficiente, ambos podrán trabajar a la vez.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Sube un puesto de procesado o de fabricación al nivel 2! El próximo lote dará más, así que prepara más material.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sube un puesto de procesado o de fabricación al nivel 2. Desde el próximo lote, producirá más y usará más material.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡En Fabricación podemos hacer mucho más! Sigamos investigando hasta tener tres recetas de producto.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Necesitamos tres recetas de producto. Investiga varias veces. Cada producto nuevo que desbloquees cuenta.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Sube un campo al nivel diez! Con cada cosecha tendrás más material para los talleres.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Prueba a subir un campo al nivel diez. La cosecha pega un buen salto y alivia la demanda de los talleres.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¿Ampliamos el catálogo? En 「Investigación」, cada artículo nuevo que desbloquees se añade a la lista. ¡A por veinte!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'El catálogo recoge los artículos desbloqueados. Si aún no hay veinte, probemos unas veces más en 「Investigación」.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¿Te apetece criar animalitos? ¡Vamos a comprar una granja!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Para criar ganado, compremos una granja. Así tendremos huevos para Procesado.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En la granja, pulsa 「Empezar cría」 y elige una raza. ¡Cuando llegue el primer lote al almacén, habrás terminado la tarea!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige una raza en la granja. La tarea se completa cuando el primer lote de la granja llegue al almacén.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Compremos otra granja! Así podremos criar dos especies por separado.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada granja solo admite una especie a la vez. Compra otra para criar dos a la vez.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Con las granjas pasa como con los campos: más nivel, más por lote. ¡Prueba a subir una al cinco!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Igual que los campos, las granjas rinden más por lote al mejorarlas. Pongamos como meta el nivel cinco.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Vamos a Procesado con lo que da la granja! Por ejemplo, con huevos podemos hacer huevo entero líquido.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige una receta ganadera en Procesado y prepara un lote. Por ejemplo, puedes hacer huevo entero líquido con huevos.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡En el agua también hay buena cosecha! Compremos un estanque y elijamos una especie de pez.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compremos un estanque. En cuanto elijas la especie, podrás empezar la cría.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pulsa 「Empezar cría」 en el estanque y elige especie. ¡Los peces irán solos al almacén cuando crezcan!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige una especie para el estanque. La tarea se completa al entrar el primer lote de peces en el almacén.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Añade otro estanque! Podremos criar dos lotes a la vez, incluso de especies distintas.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compra otro estanque para criar dos lotes a la vez. Puedes elegir una especie distinta en cada uno.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cuanto más nivel tenga el estanque, más sacas en cada lote. ¡Vamos a subir uno al cinco!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mejorar un estanque también aumenta la producción por lote. Subamos uno al nivel cinco.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Además de vender pescado, ¡podemos llevarlo a Procesado! Con carpín, por ejemplo, haremos pasta de carpín.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige una receta acuícola en Procesado. Puedes hacer pasta de carpín con el carpín, por ejemplo.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Vamos a comprar una mina! Así podremos extraer el mineral que haga falta en Procesado.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compremos una mina. En cuanto elijas un mineral, podrás programar la extracción.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pulsa 「Extraer」 en la mina y elige un mineral. ¡Solo falta que la primera carga llegue al almacén!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige el mineral que vas a extraer. Al llegar el primer lote al almacén, habrás completado la tarea.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Añade otra mina y podremos extraer dos lotes a la vez!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Compra otra mina. Así podrás extraer un mineral distinto en cada una al mismo tiempo.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡A más nivel en la mina, más mineral por lote! Venga, súbela al cinco.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cuanto más nivel tenga la mina, más mineral rinde cada lote. Probemos a subirla al nivel cinco.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡También se puede llevar mineral a Procesado! Elige una receta minera y probemos con un lote.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige una receta minera en Procesado. Basta con preparar un lote de material procesado.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Hagamos un producto mixto en Fabricación! Usa materiales de dos o más sectores y espera a que llegue al almacén.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Busca en Fabricación una receta con materiales de al menos dos sectores. Haz un producto mixto y espera a que llegue al almacén.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Tras la serie inicial puedes 「Vender finca」. La tarea pide además valor producido acumulado. ¡Mira qué conservarás!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Tras la serie inicial puedes 「Vender finca」. La tarea mide fincas vendidas y valor producido total. Mira qué se reinicia.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Gasta puntos avanzados de investigación en una mejora permanente! Al vender la finca la conservarás.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Las mejoras con puntos avanzados de investigación se conservan entre ciclos. Sube una para empezar.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Aunque no estés, la finca sigue rodando. ¡Sube Tiempo de gestión y te la cuidamos mucho más rato!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cuando te desconectas, seguimos produciendo según Tiempo de gestión. Si lo mejoras, cubriremos más horas.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Falta una raza! Prueba varias veces en 「Investigación」. Cuando desbloquees una, podremos comprar una granja.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Antes de comprar la granja hace falta una raza. Prueba varias veces en 「Investigación」 para intentar desbloquearla.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Prueba en 「Investigación」! Al desbloquear una especie de pez podremos comprar un estanque.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Empieza por 「Investigación」. Al desbloquear una especie de pez, podremos comprar un estanque.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Prueba varias veces en 「Investigación」! En cuanto desbloquees un mineral podremos comprar una mina.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Aún no podemos comprar una mina. Nos falta desbloquear un mineral. Probemos en 「Investigación」.',
    },
  },
};

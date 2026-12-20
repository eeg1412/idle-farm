// Español de España para todas las variantes de español (es).
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      '¡Qué bien verte! Soy Lufei, la responsable de tareas. ¡Vamos a dejar la finca estupenda!',
      'Sembremos trigo, molamos harina y hagamos pan. ¡Con las ventas y los pedidos podremos comprar campos y mejorarlos!',
      'Lo he puesto todo en el tablón. ¿Ves el cartel de 「Tareas」? ¡Vamos a echar un vistazo!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Te doy la bienvenida a la finca. Soy Vino, el responsable de tareas. Podemos decidir juntos por dónde empezar.',
      'Cultivamos trigo, lo molemos en Procesado y horneamos pan en Fabricación. Ventas y pedidos nos dan monedas para ampliar y mejorar.',
      'He ordenado las tareas. Ve primero al tablón con el cartel de 「Tareas」, por favor.',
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
      'Por ejemplo, en la tarjeta tienes 「Ir a Campos」. Si dudas de algún paso, puedes preguntarme con 「？」.',
      'Pues nada, empecemos por la primera.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Tras aceptar, mira las líneas en 「Plan de pedido」.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Al aceptar, revisa 「Plan de pedido」 y pulsa 「Confirmar」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡El primer 「Desafío」 por producto da cápsulas al entregarlo!",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "El primer 「Desafío」 de cada producto da pago y cápsulas.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Elige ruta, carga y al volver pulsa 「Cobrar recompensas」!",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Elige ruta, carga y al volver pulsa 「Cobrar recompensas」.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Compra o vende algo en el puesto del Mercader!",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Basta con comprar o vender algo en el puesto del Mercader.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Los precios del Almacén cambian a diario; ¡vende lo que esté subiendo y te sacas un buen pico!",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "En Almacén, vende algo de 「Suben」 en 「Precios」.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Si regalas lo que desean, ganas más afinidad!",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mira el deseo antes de regalar. Así ganarás afinidad.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Recoge el regalo al día siguiente! Si esa persona ganó 300 de afinidad el día del regalo, quizá incluya cápsulas.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Recoge al día siguiente de regalar. Si esa persona ganó 300 de afinidad el día del regalo, quizá te dé cápsulas.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "¡Usa cápsulas en 「Acelerar」! Avanza toda la categoría.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Elige un tipo activo y usa cápsulas en 「Acelerar」.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "A veces flotan cajas en globo por el Mapa; ¡tócalas, que siempre llevan algún regalito!",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "De vez en cuando pasan cajas en globo por el Mapa. Si las tocas, te llevas un detalle.",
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
      male: 'Ahora necesitamos harina. Elige su receta en Procesado para moler el trigo.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Tenemos harina, pero falta la receta! En 「Investigación」 pulsa 「Investigar una vez」 para aprender a hacer pan rústico.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primero aprendamos la receta. Con 100 puntos básicos de investigación, pulsa 「Investigar una vez」 para desbloquear el pan rústico.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡A hornear! Elige la receta de Bolsa de pan rústico en Fabricación. Cuando llegue al almacén, podremos venderlo.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige Bolsa de pan rústico en Fabricación. Cuando el pan esté hecho y entre en el almacén, podremos entregar pedidos.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mira la cantidad y el pago. Con todo listo, pulsa 「Entregar」 o, si aún no has aceptado, ¡「Entregar ya」!',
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
      female: 'Cuantos más campos, más cosecha. Luego todo pide materiales, así que mejor ir añadiendo uno ya.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Con otro campo sube la producción de materia prima. Cada vez hará falta más, conviene adelantarse.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Si mejoras un campo te da bastante más por lote! Sale muy a cuenta ir alternando con comprar terreno.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Al subir de nivel un campo, cada cosecha rinde más. Combinarlo con nuevos terrenos funciona muy bien.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¿Quieres cultivar caña de azúcar? ¡Ve a 「Investigación」! Tras aprender a hacer pan rústico, podrás desbloquearla.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Vamos a desbloquear otro cultivo. Tras aprender a hacer pan rústico, pulsa 「Investigar una vez」 para obtener caña de azúcar.',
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
      female: 'Un puesto de procesado solo lleva un lote a la vez. ¡Añade otro y ya verás qué ritmo coges!',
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
      female: 'Con varias recetas ya no haces siempre lo mismo. ¡Ve investigando cuando puedas hasta reunir tres!',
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
      female: '¡No todo es labrar, también podemos criar animales! Construye una granja para abrir la ganadería.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La ganadería nos abre una línea nueva de materias primas. Levantemos primero una granja.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Pulsa 「Empezar cría」 en la granja. ¡Al entrar el primer lote en el almacén, tarea hecha!',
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
      male: 'Elige una receta ganadera en Procesado. Por ejemplo, puedes hacer huevo entero líquido con huevos.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡En el agua también hay buena cosecha! Compra un estanque y estrenamos la acuicultura.',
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
      female: '¡Hagamos un lote de pesca en Procesado! Por ejemplo, con carpín podemos hacer pasta de carpín.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige una receta acuícola en Procesado. Puedes hacer pasta de carpín con el carpín, por ejemplo.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Eh, que bajo tierra también hay tesoros! Abre una mina y ya tenemos el sector minero en marcha.',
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
      female: '¡Ya hay mineral en el almacén! Elige una receta minera en Procesado y probemos con un lote.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Elige una receta minera en Procesado. Basta con preparar un lote de material procesado.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Pásate por Fabricación y prepara un producto mixto que combine al menos dos sectores!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fabrica y almacena un producto mixto en Fabricación; fíjate en que use materiales de al menos dos sectores.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Mira el valor producido en la tarea. Al acabar la serie inicial podrás 「Vender finca」. ¡Revisa antes qué conservarás!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Revisa valor producido y ventas. Al acabar la serie inicial podrás 「Vender finca」. Antes mira qué ganarás y qué se reinicia.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Las mejoras permanentes merecen muchísimo la pena, porque se quedan incluso al vender! Prueba a subir una.',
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
      female: '¡Sin peces no hay estanque! Prueba varias veces en 「Investigación」, a ver qué especie desbloqueas.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Empieza por 「Investigación」. Al desbloquear una especie de pez, podremos comprar un estanque.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Prueba varias veces en 「Investigación」! En cuanto desbloquees un mineral podremos comprar una mina.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Para comprar la mina necesitamos un mineral. Prueba varias veces en 「Investigación」 para intentar desbloquearlo.',
    },
  },
};

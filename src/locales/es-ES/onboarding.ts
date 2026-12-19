// Español de España para todas las variantes de español (es).
export default {
  intro: {
    // 用途：新庄园开场白，逐句点按推进（头顶气泡）｜上限：每句每行全角 17／半角 32，最多 4 行
    female: [
      '¡Te doy la bienvenida a la finca! Soy Lufei y me encargo de las tareas. ¡Encantada de conocerte!',
      'Aquí cultivamos, procesamos y fabricamos productos. Con las ventas y los pedidos ganamos monedas para ampliar y mejorar la finca.',
      'He puesto tus encargos en el tablón con el cartel de 「Tareas」. ¡Ve a echar un vistazo!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Te doy la bienvenida. Soy Vino, responsable de las tareas de la finca.',
      'El proceso es cultivar, procesar y fabricar productos. Después, vende o entrega pedidos para financiar las ampliaciones y mejoras.',
      'Encontrarás los encargos en el tablón con el cartel de 「Tareas」. Consúltalo primero.',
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
      '¡Aquí tienes la lista de tareas! Las iniciales van por orden y cada una tiene su recompensa.',
      'Toca un botón como 「Ir a Campos」 para ir allí. Si no sabes qué hacer, toca 「？」 y pregúntame.',
      '¡Empecemos por la primera!',
    ],
    // 用途：同上（男声）｜上限：每句每行全角 17／半角 32，最多 4 行
    male: [
      'Esta es la lista de tareas. Completa las iniciales por orden y recibirás una recompensa por cada una.',
      'Los botones como 「Ir a Campos」 te llevan al lugar indicado. Para consultar dudas, toca 「？」.',
      'Empieza por la primera tarea.',
    ],
  },
  // 各任务卡「？」讲解，键为任务 ID；均显示在头顶气泡｜上限：每行全角 17／半角 32，最多 4 行
  tasks: {
    orderPlan: {
      // 用途：支线任务 orderPlan「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Puedes dedicar líneas a un pedido. Acéptalo y pulsa 「Plan de pedido」 en su ficha.",
      // 用途：支线任务 orderPlan「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Reserva líneas para un pedido. Acéptalo y pulsa 「Plan de pedido」.",
    },
    firstChallenge: {
      // 用途：支线任务 firstChallenge「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Los desafíos piden productos que aún no has hecho. Pagan bien y la primera vez dan cápsulas espaciotemporales.",
      // 用途：支线任务 firstChallenge「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Un producto nuevo, una gran recompensa. Tu primer éxito en el desafío también da cápsulas espaciotemporales.",
    },
    firstExpedition: {
      // 用途：支线任务 firstExpedition「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Las expediciones llevan existencias lejos y vuelven con monedas y puntos de investigación.",
      // 用途：支线任务 firstExpedition「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Carga mercancía para venderla lejos. Traerás monedas y puntos de investigación.",
    },
    merchantTrade: {
      // 用途：支线任务 merchantTrade「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "El Mercader vende rarezas y compra tus artículos. Prueba a comerciar cuando abra.",
      // 用途：支线任务 merchantTrade「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "El Mercader compra y vende. Cumple los requisitos y haz un trato.",
    },
    marketSale: {
      // 用途：支线任务 marketSale「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Los precios del Almacén cambian a diario. Los artículos al alza dan más beneficios.",
      // 用途：支线任务 marketSale「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Cada día sube algún precio. Vende esos artículos para ganar más.",
    },
    firstGift: {
      // 用途：支线任务 firstGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Los regalos aumentan la afinidad. Cuanto mayor sea, más ayuda recibirás.",
      // 用途：支线任务 firstGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Da regalos para subir la afinidad. A más afinidad, más ayuda.",
    },
    firstReturnGift: {
      // 用途：支线任务 firstReturnGift「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Recibirás un regalo al día siguiente. Gana 300 de afinidad el día del regalo para recibir cápsulas espaciotemporales.",
      // 用途：支线任务 firstReturnGift「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Mañana te devolverán el regalo. Suma hoy 300 de afinidad y recibirás también cápsulas espaciotemporales.",
    },
    firstCapsule: {
      // 用途：支线任务 firstCapsule「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "Las cápsulas espaciotemporales aceleran todas las instalaciones de un tipo. Los artículos van al Almacén como siempre.",
      // 用途：支线任务 firstCapsule「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Con cápsulas aceleras todo un tipo de instalación. El producto llega al Almacén igual.",
    },
    firstSurprise: {
      // 用途：支线任务 firstSurprise「？」讲解（女管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      female: "A veces pasan globos por el Mapa con cajas llenas de regalitos.",
      // 用途：支线任务 firstSurprise「？」讲解（男管理员，头顶气泡）｜上限：单段全角 33／半角 60，每行全角 17／半角 32，最多 4 行
      male: "Por el Mapa pasan cajas en globo. Llevan algún detalle dentro.",
    },
    firstHarvest: {
      // 用途：任务 firstHarvest 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Todo empieza en el campo. Cosecha un lote de trigo y así tendremos material para procesar.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Primera tarea: cosecha un lote de trigo. Servirá de materia prima para el procesado.',
    },
    firstFlour: {
      // 用途：任务 firstFlour 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'El trigo vale más convertido en harina. Es lo primero que haremos en Procesado.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Muele el trigo para obtener harina. Es el primer paso de Procesado y añade valor a la materia prima.',
    },
    breadRecipe: {
      // 用途：任务 breadRecipe 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'La harina da para más. Investiga una vez con puntos básicos de investigación, aprenderás la receta de la bolsa de pan rústico y luego podremos hornear.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'El siguiente paso es fabricar. Investiga una vez con puntos básicos de investigación para desbloquear la receta de la bolsa de pan rústico.',
    },
    firstBread: {
      // 用途：任务 firstBread 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En Fabricación, la harina se convierte en pan y podrás venderlo a buen precio. ¡Luego ya conocerás todo el proceso!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Usa la harina para fabricar una bolsa de pan rústico en Fabricación. Así completarás todo el proceso.',
    },
    firstOrder: {
      // 用途：任务 firstOrder 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Los pedidos ya vienen con cantidad y recompensa. Elige uno que te encaje y entrega todas las unidades.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La cantidad y la recompensa se fijan al generar el pedido. Cuando lo aceptes, entrega todas las unidades.',
    },
    firstSale: {
      // 用途：任务 firstSale 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Vende lo que has hecho y ganarás monedas! Con ellas podrás ampliar y mejorar la finca.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La venta de artículos da monedas para financiar las ampliaciones y las mejoras.',
    },
    firstPlot: {
      // 用途：任务 firstPlot 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Un campo más, una cosecha más. Cada vez necesitarás más materiales, así que conviene prepararse.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Añade un campo para aumentar la producción. Los siguientes pasos requerirán más materiales.',
    },
    firstUpgrade: {
      // 用途：任务 firstUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Mejora un campo y recogerás más en cada lote! Además de comprar terrenos, esta opción sale a cuenta.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mejorar un campo aumenta su producción por lote. Puedes combinarlo con la compra de campos.',
    },
    firstSeed: {
      // 用途：任务 firstSeed 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Con trigo solo podemos hacer unas cuantas cosas. Investiga otra vez para desbloquear la caña de azúcar y tendrás una materia prima nueva.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Hasta ahora solo podías cultivar trigo. Investiga otra vez para desbloquear la caña de azúcar y ampliar la variedad.',
    },
    firstSwitch: {
      // 用途：任务 firstSwitch 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ya tienes la caña de azúcar. ¡Siémbrala en un campo y podrás fabricar más productos!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La caña de azúcar está desbloqueada. Siémbrala para disponer de más materia prima y fabricar más productos.',
    },
    reserveStock: {
      // 用途：任务 reserveStock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Fija un stock mínimo para guardar existencias. Por ejemplo, si dejas algo de trigo, ¡los talleres no lo convertirán todo en harina!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Procesado y Fabricación respetan el stock mínimo al arrancar automáticamente. Si fijas uno para el trigo, parte quedará sin moler.',
    },
    addProcessor: {
      // 用途：任务 addProcessor 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cada puesto de procesado hace un lote a la vez. Añade otro y podrás hacer los dos a la vez.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Un puesto de procesado admite un lote simultáneo. Con dos podrás procesar en paralelo.',
    },
    addRefinery: {
      // 用途：任务 addRefinery 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Con Fabricación pasa igual. Añade un puesto para hacer dos productos a la vez y vender más.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada puesto de fabricación admite un lote. Con dos podrás fabricar dos productos a la vez.',
    },
    stationUpgrade: {
      // 用途：任务 stationUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Al mejorar un puesto, fabrica más y gasta más materiales. ¡Se nota en el próximo lote!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La mejora del puesto aumenta la producción y el consumo de materiales desde el próximo lote.',
    },
    recipeTrio: {
      // 用途：任务 recipeTrio 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Con más recetas no tendrás que fabricar siempre lo mismo! Investiga unas cuantas veces hasta conseguir tres.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Consigue con la investigación tres recetas de productos en total. Tendrás más opciones al organizar la producción.',
    },
    fieldLevel10: {
      // 用途：任务 fieldLevel10 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡A nivel diez, un campo da mucha más cosecha! Así los talleres tendrán materia prima de sobra.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Sube un campo al nivel diez para aumentar su producción por lote y abastecer los talleres.',
    },
    codex20: {
      // 用途：任务 codex20 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En el Catálogo salen los artículos que has desbloqueado. ¡Con veinte ya tendrás mucho donde elegir!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'El Catálogo cuenta los artículos desbloqueados. Consigue veinte para ampliar tu selección.',
    },
    livestockIntro: {
      // 用途：任务 livestockIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Además de cultivar, puedes criar animales. Construye una granja para empezar con la ganadería.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La ganadería aporta otra fuente de materias primas. Empieza con una granja.',
    },
    collectLivestock: {
      // 用途：任务 collectLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ya tienes una granja. ¡Espera a que su primera producción llegue al almacén!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La tarea se completa al almacenar la primera unidad producida en la granja.',
    },
    buildLivestock: {
      // 用途：任务 buildLivestock 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En una granja solo puedes criar una especie. Con otra tendrás más variedad.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Cada granja admite una especie a la vez. Añade otra para aumentar la capacidad y la variedad.',
    },
    livestockUpgrade: {
      // 用途：任务 livestockUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Las granjas funcionan como los campos: a mayor nivel, más producción. Prueba a subir una al nivel cinco.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mejora una granja al nivel cinco. Cada nivel aumenta la producción por lote.',
    },
    firstLivestockProcessing: {
      // 用途：任务 firstLivestockProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Lo que crías vale más si lo procesas! Haz un lote en Procesado.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Procesa una unidad de materia prima ganadera en Procesado para añadirle valor.',
    },
    fishIntro: {
      // 用途：任务 fishIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡También puedes cosechar en el agua! Compra un estanque para empezar con la acuicultura.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La acuicultura es otra fuente de materias primas. Construye el primer estanque.',
    },
    collectFish: {
      // 用途：任务 collectFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ya tienes un estanque. ¡Ahora a esperar a que el primer pez llegue al almacén!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La tarea se completa al almacenar el primer pez criado en el estanque.',
    },
    buildFish: {
      // 用途：任务 buildFish 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Con otro estanque puedes criar más peces y tener más variedad!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Añade un segundo estanque para aumentar la capacidad y la variedad.',
    },
    fishUpgrade: {
      // 用途：任务 fishUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En los estanques también sacas más por lote al mejorar. ¡Prueba a subir uno al nivel cinco!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mejora un estanque al nivel cinco. Cada nivel aumenta la producción por lote.',
    },
    firstFishProcessing: {
      // 用途：任务 firstFishProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'En Procesado puedes hacer algo más valioso con el pescado. Prueba con una unidad.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Procesa una unidad de materia prima acuícola en Procesado para añadirle valor.',
    },
    miningIntro: {
      // 用途：任务 miningIntro 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡También hay tesoros bajo tierra! Construye una mina para empezar a extraer minerales.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La minería es la cuarta fuente de materias primas. Construye la primera mina.',
    },
    collectMining: {
      // 用途：任务 collectMining 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Ya tienes mina. ¡Espera a que salga la primera vagoneta y llegue al almacén!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La tarea se completa al almacenar la primera unidad de mineral extraído.',
    },
    buildMine: {
      // 用途：任务 buildMine 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: '¡Abre otra mina y tendrás más mineral y más variedad!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Añade una segunda mina para aumentar la capacidad y la variedad.',
    },
    miningUpgrade: {
      // 用途：任务 miningUpgrade 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cuanto más nivel tenga la mina, más sacarás por lote. ¡Prueba con el nivel cinco!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Mejora una mina al nivel cinco. Cada nivel aumenta la producción por lote.',
    },
    firstMiningProcessing: {
      // 用途：任务 firstMiningProcessing 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Procesa una unidad de mineral para poder usarla al fabricar otros productos.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Procesa una unidad de materia prima minera en Procesado para abastecer la fabricación.',
    },
    firstMixedProduct: {
      // 用途：任务 firstMixedProduct 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Fabrica y almacena un producto mixto en Fabricación. Su receta usa materiales de al menos dos sectores.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Fabrica y almacena cualquier producto mixto en Fabricación. La receta combina materiales de al menos dos sectores.',
    },
    newFarm: {
      // 用途：任务 newFarm 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cuando hayas producido lo suficiente, podrás vender la finca a cambio de puntos avanzados de investigación. ¡Así arrancarás con ventaja!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Al alcanzar el valor de producción requerido, puedes vender la finca y obtener puntos avanzados de investigación para mejoras permanentes.',
    },
    firstTech: {
      // 用途：任务 firstTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Cambia puntos avanzados de investigación por mejoras que conservarás tras vender la finca. ¡Prueba a subir una!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Usa puntos avanzados de investigación para subir un nivel de una mejora permanente. Se conserva tras vender la finca.',
    },
    delegationTech: {
      // 用途：任务 delegationTech 讲解（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'La finca sigue en marcha cuando te vas. Mejora Tiempo de gestión y seguirá produciendo durante más tiempo.',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'La producción sin conexión se calcula según Tiempo de gestión. Mejora este límite para que cuente un periodo más largo.',
    },
  },
  // 畜牧／水产／矿业支线任务（livestockIntro、buildLivestock、collectLivestock 及鱼塘、矿洞同类任务）的「？」讲解，
  // 点击时该类尚无已解锁品种时替代 tasks 中的讲解；键为设施种类 L 养殖场／F 鱼塘／M 矿洞。
  varietyLocked: {
    L: {
      // 用途：畜牧支线任务讲解，尚无牲畜品种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Para comprar una granja necesitas una raza que criar. Investiga unas cuantas veces y puede que desbloquees una. ¡Luego, a criar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Las razas de ganado se desbloquean investigando; antes no se puede comprar una granja. Investiga varias veces para tener opciones.',
    },
    F: {
      // 用途：水产支线任务讲解，尚无鱼种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Para comprar un estanque necesitas peces que criar. Investiga unas cuantas veces y puede que desbloquees alguno. ¡Luego, a criar!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Los peces se desbloquean investigando; antes no se puede comprar un estanque. Investiga varias veces para tener opciones.',
    },
    M: {
      // 用途：矿业支线任务讲解，尚无矿种（女声）｜上限：每行全角 17／半角 32，最多 4 行
      female: 'Para comprar una mina necesitas un mineral que extraer. Investiga unas cuantas veces y puede que desbloquees uno. ¡Luego, a extraer!',
      // 用途：同上（男声）｜上限：每行全角 17／半角 32，最多 4 行
      male: 'Los minerales se desbloquean investigando; antes no se puede comprar una mina. Investiga varias veces para tener opciones.',
    },
  },
};

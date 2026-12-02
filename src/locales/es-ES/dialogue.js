// Español de España para todas las variantes de español (es).
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Guía cargada. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Lista de tareas cargada. Completa las tareas iniciales por orden para recibir las recompensas.',
      'Pulsa botones como 「Ir a Campos」 para ir al lugar indicado. Pulsa 「？」 para consultar la tarea actual.',
      'Instrucción inicial lista. Empieza la primera tarea.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Regalo sellado. Confirma la recepción.', 'Paquete pendiente detectado. Puedes recogerlo.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Robot Espiga en línea. Cambio de turno completado.',
        'Inspección terminada. Historial del puesto cargado.',
        'Turno nocturno en marcha. A la espera de instrucciones.',
        'Recepción de sonido normal. Operaciones disponibles.',
        'Diario de trabajo sincronizado. Se puede iniciar el turno.',
        'Registros del puesto recibidos. Selecciona una tarea.',
        'Número del saco correcto. Guía en espera.',
        'Te doy la bienvenida de nuevo. Registro nocturno disponible.',
        'Calibración auditiva completa. Da una orden.',
        'Terminal nocturno activo. Espiga está de guardia.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Regalo recibido. Incorporado al archivo privado. Gracias.',
        'Destinatario confirmado. Compartimento privado abierto.',
        'El módulo emocional registra alegría. Gracias por el regalo.',
        'Artículo guardado. Lo examinaré después del turno.',
        'Regalo registrado. Le he hecho sitio.',
        'Regalo comprobado. He anotado tu nombre.',
        'Regalo recibido. Espiga añade una entrada al registro emocional.',
        'Estado del compartimento privado actualizado. Gracias por tu regalo.',
        'Lectura táctil completa. Detalle recibido.',
        'Guardado. Marcado como regalo.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Coincidencia con un deseo. Almacenamiento privado prioritario.',
        'Comprobación completa. Es el artículo que esperaba. Gracias.',
        'Archivo de deseos actualizado. Guardaré una entrada independiente para este regalo.',
        'Coincidencia completa. Deseo cumplido.',
        'Deseo de hoy recibido. Gracias por cumplirlo.',
        'Búsqueda concluida. Has encontrado el artículo correcto.',
        'Registro completado. Deseo marcado como motivo de alegría.',
        'La muestra coincide con el registro. Alegría sostenida.',
        'Archivo privado actualizado. Conservaré también la hora de la entrega.',
        'Indicador en modo celebración. Gracias.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'El módulo ha empaquetado tu regalo. Recógelo.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recepción confirmada. Registro actualizado.',
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Regalo comprobado. Pendiente de recogida.', 'Paquete listo. Confirma la recepción.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Compás en línea. Terminal sincronizado.',
        'Inspección nocturna terminada. Diagnóstico correcto.',
        'Relevo confirmado. Selecciona una operación.',
        'Historial del turno anterior leído. Terminal en espera.',
        'Canal de control conectado. Da una orden.',
        'Placa de diagnóstico calibrada. Datos del puesto cargados.',
        'Turnos actualizados. Compás está de guardia.',
        'Autodiagnóstico completo. Canal de interacción abierto.',
        'Visita detectada. Panel listo.',
        'Relevo nocturno completado. En espera de solicitudes.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Artículo registrado como regalo privado. Gracias.',
        'Recepción confirmada. Resultado del diagnóstico: …alegría.',
        'Embalaje comprobado. Regalo añadido al archivo personal.',
        'Regalo escaneado. Traslado al bolsillo privado de la bolsa de herramientas.',
        'Origen confirmado. Gracias por el detalle.',
        'Guardado con mis herramientas. Registrado como regalo personal.',
        'Entrada imprevista detectada. Regalo confirmado. Gracias.',
        'Medición completa. Regalo guardado.',
        'Regalo recibido. Registro marcado como permanente.',
        'Recepción confirmada. Gracias por reservarle uno a Compás.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Coincidencia con la lista de deseos. Marcado para conservación prioritaria.',
        'Deseo verificado. Gracias por identificarlo con precisión.',
        'Coincidencia total. Una grata desviación de mis previsiones.',
        'El artículo coincide con el archivo de deseos. Registro destacado.',
        'Artículo esperado recibido. Búsqueda finalizada.',
        'Este artículo figura en mi lista de deseos. Coincidencia confirmada. Gracias.',
        'Coincidencia completa. El módulo emocional solicita reiterar las gracias.',
        'Coincidencia confirmada. Compartimento privado despejado.',
        'Artículo guardado. Permíteme conservar el envoltorio.',
        'Deseo satisfecho. Añadido al registro permanente.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Regalo empaquetado. Recogida disponible.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recepción confirmada. Registro archivado.',
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Eh, espera un momento. Tu regalo está el primero en la lista de hoy.',
        'El regalo está debajo de los encargos. Ven a por él.',
        'Hoy te toca a ti recibir algo. Ven un momento.',
        'Cuando termines con eso, pásate por aquí.',
        'Ya tengo tu regalo envuelto. Solo falta que lo recojas.',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! Acabo de ordenar los encargos. Si tienes otro, le hago hueco.',
        'Despacio, que parece que traes tres cosas que contarme.',
        'Bebe un poco de agua. Venga, ¿qué es lo más urgente?',
        'Esta mañana coincidían dos encargos. Me ha costado un buen rato resolverlo.',
        'Ayer hiciste primero lo que tocaba después, ¿verdad? Es una corazonada.',
        'No toques ese montón de papeles. Si se desordena, me ocupa la mañana.',
        'Hoy hace viento. Dos papeles salieron volando y me tocó cruzar medio patio.',
        '¿Has cambiado de idea? Dime y lo reorganizo.',
        'Mira mi letra. Cuando escribo deprisa, ni yo la entiendo.',
        '¿Has terminado? Aunque te quede algo, siéntate un ratito.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Anda, pensaba que era otro encargo.',
        'Espera a que deje el boli… Vale, dámelo.',
        'Todavía tienes cosas por hacer y aun así te acuerdas de mí.',
        'Lo guardo y lo abro esta noche con calma. No te rías.',
        'Gracias. Esta va arriba del todo en la lista de hoy.',
        'Mmm… ¿Qué te iba a decir? Bueno, gracias.',
        '¡Por fin tengo algo en la mesa que no es trabajo!',
        '¿Lo has elegido tú? Es muy bonito. Déjalo aquí, sin tapar los encargos.',
        'Vaya, te me has adelantado. Yo también pensaba regalarte algo.',
        'Ya lo tengo. No te quedes de pie. Siéntate.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… lo que te dije la otra vez? ¿De verdad lo has buscado?',
        'Espera, no digas nada todavía. Déjame verlo.',
        'Lo tenía al final de la lista para comprarlo cuando tuviera un rato…',
        '¡Ay, me has descuadrado todo el día!',
        '¿Cómo lo sabías? ¡Lo mencioné de pasada una sola vez!',
        'Vale, hoy ya no organizo nada más. Me quedo mirando esto.',
        'Me tiemblan un poco las manos… No me mires.',
        'Llevaba tanto tiempo intentando hacerle hueco y tú ya lo has resuelto.',
        'Tengo que ponerlo a buen recaudo. ¿Aquí? No, mejor aquí.',
        'Después de esto, me toca ponerte el primero en mi lista.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Ven a por él cuando termines.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo tienes? Pues tacho esto de la lista.',
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'El regalo está en el tercer cajón. Ven a recogerlo y lo anoto.',
        'Un asunto personal: hoy puedes recoger tu regalo.',
        'Aquí tienes el regalo. Confírmame que eres quien debe recibirlo.',
        'He apuntado tu regalo en la lista de hoy. Ven a por él.',
        'Tu regalo seguía como pendiente en el libro de cuentas. Pásate a recoger el tuyo.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hola. ¿Vienes por un encargo o… pasabas por aquí?',
        'Un momento, que termine esta línea. …Ya, dime.',
        'Cuando has dicho «mañana», ¿te referías a primera hora o a cualquier hora?',
        'Se ha corrido la tinta en esta página. Tendré que copiarla otra vez.',
        'Revisé la entrada de ayer tres veces. Era un error al escribir. Mío.',
        'Cuando digas «eso», señala a qué te refieres.',
        'Siéntate. Cuando no estoy con las cuentas, soy menos serio.',
        'Este boli se está quedando sin tinta. ¿Tienes uno?',
        'He llegado un cuarto de hora antes y todavía me quedan cuentas por revisar.',
        'Ya he actualizado lo que cambiaste la última vez.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es… para mí? Un momento. Primero cierro el libro.',
        'Gracias. ¿Anoto la fecha? …No hace falta. Es la costumbre.',
        'Recibido. …Quiero decir, gracias.',
        'Está muy bien envuelto. Me gusta que las cosas vayan bien envueltas.',
        'Esto queda fuera de las cuentas de la finca. Me lo guardo yo.',
        'Mmm. No suelo recibir regalos. Igual lo estoy cogiendo mal.',
        'Gracias. Recordaré de qué día es esta página.',
        'Creía que venías a cambiar un encargo. Me alegro de que no sea eso.',
        'Déjalo aquí… Bueno, será mejor que me lo quede en la mano.',
        'Muchas gracias. Has venido a propósito. Esta te la debo.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es justo el que te dije. El diseño y el color. Todo.',
        '¿Te has acordado… hasta de los detalles?',
        'Espera. Tengo que comprobarlo. Es de verdad.',
        'Lo apunté al dorso del cuaderno y luego lo taché.',
        'No suelo dejar las frases a medias… Gracias. Gracias.',
        'Te has acordado mejor que yo. Me da un poco de vergüenza.',
        'Pensaba comprarlo el mes que viene. Habrá que cambiar de plan.',
        '…¿Dónde he puesto el boli? Bueno, da igual.',
        'No encuentro la palabra exacta. Haz como si te hubiera dado las gracias muchas veces.',
        'Voy a doblar la esquina de esta página.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. Puedes recogerlo.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entrega completada. …Gracias por aceptarlo.',
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera un momento. He preparado un regalo y quería dártelo en persona.',
        'Tengo tu regalo en el armario de los planos. Voy a buscarlo.',
        'Hoy me toca corresponderte. Pásate cuando puedas.',
        'El regalo que me diste sigue en mi mesa. Esta vez me toca a mí.',
        'Cuando tengas un rato, ven a sentarte y llévate tu regalo.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pasa. Fuera pega el sol. Ponte un momento a la sombra.',
        'Las llaves se han enredado otra vez… Dame un momento.',
        'La persona que acaba de llegar trabaja bien. Es de pocas palabras.',
        '¿Quién ha dejado los planos abiertos por esta página? Así me ahorro buscarla.',
        '¿Has comido? En la cocina queda sopa.',
        'A uno del equipo le duele la espalda. Le he dicho que se vaya a descansar.',
        'Siéntate, quédate a gusto. Acabo de preparar té.',
        'La puerta del este se atasca. Luego llamaré a alguien para que la arregle.',
        'Hoy tienes buena cara. ¿Te ha pasado algo bueno?',
        'Por cierto, ¿te gusta más el sol o la lluvia? A mí, la lluvia.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? …Gracias. Déjame cogerlo.',
        'Eres muy amable. Me gusta mucho.',
        'Suelo preparar cosas para los demás. Ahora no sé ni cómo cogerlo.',
        'Lo has envuelto con tanto cuidado que me da pena abrirlo.',
        'Gracias. Lo pondré en la mesa para verlo con solo levantar la vista.',
        'Vaya, mira. Hasta se me han caído las llaves.',
        'Cuando vuelva, voy a contarle al equipo lo de este regalo.',
        'Qué bonito. Tienes mejor ojo que yo.',
        'Gracias por acordarte. Fuera hace calor. Tómate un té antes de irte.',
        'Me lo quedo. La próxima vez ven sin traer nada. Con verte me basta.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… lo que mencioné el otro día? Pensaba que nadie había oído.',
        'Perdona. Me he quedado sin palabras.',
        'Lo busqué en varias tiendas. ¿Dónde lo encontraste?',
        'Espera. Quiero sentarme y mirarlo con calma.',
        '¿Cómo te voy a dar las gracias? …No te rías.',
        'Es tal como lo imaginaba. Mejor aún, en realidad.',
        'Pensaba buscarlo algún año, cuando tuviera tiempo.',
        'Esto va en el armario con llave.',
        'Hasta te acuerdas de mis deseos. Me da un poco de vergüenza.',
        'Hoy es… un buen día. Gracias.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo preparado. Ven a por él.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aquí lo tienes. Sujétalo bien por el camino.',
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Eh, he tardado tres días en elegir tu regalo. Míralo bien antes de irte.',
        'Deja el mapa un momento. Mira esto. Es tu regalo.',
        'Ven, ven, tengo aquí tu regalo. ¿A que no adivinas qué es?',
        'Siempre me regalas tú cosas. Tengo una reputación que mantener. Toma, para ti.',
        'Tu regalo está listo. Quiero estar cuando lo abras.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ey, ya estás aquí! Justo a tiempo. Ayúdame con esta ruta.',
        'Adivina cuánto mide la ladera norte. La he medido esta mañana. A que no aciertas.',
        '¿Qué piensas hacer con ese terreno? Cuenta, que me apetece darte ideas.',
        'Ayer estuve un buen rato hablando con los de la finca vecina. Saqué buenas ideas.',
        'El viento ha vuelto a enrollar el plano. Sujétame una esquina.',
        '¿En qué andas? Hace días que no te pasas por aquí.',
        'Tengo una idea. Escúchala antes de negar con la cabeza.',
        'Me he dejado las piernas y aún no he terminado de medir la ladera oeste.',
        'Te queda bien esa ropa. ¿Dónde la compraste?',
        'Venga, no te limites a asentir. ¿Qué te parece de verdad?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Para mí? Lo voy a abrir delante de ti.',
        'Luego no dices nada, pero bien que te acuerdas de mí.',
        '¡Gracias! Hoy se lo voy a contar a todo el que vea.',
        'Buena elección. Mucho mejor que la tienda de la otra vez.',
        'Ja, iba a enseñarte un plano. Te me has adelantado.',
        'Sí que tienes buen ojo. Ya decía que nos íbamos a llevar bien.',
        '¿Para mí? Pues lo acepto con mucho gusto.',
        'Esto me viene de perlas. Justo me faltaba un… sí, justo esto.',
        'Gracias. La próxima vez te invito a tomar algo.',
        'Espera, que necesito sitio. Tengo la mesa llena de planos.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala! ¿Cómo lo sabías? ¡Solo te lo conté una vez!',
        '¡Es eso! Llevaba siglos queriéndolo. ¡Qué crack!',
        'Espera, espera, déjame ver… ¡Sí, es ese!',
        '¡Jo! Todo lo que pensaba decir se me ha borrado de golpe.',
        'Ahora te debo una grande. Acuérdate, ¿eh?',
        'Iba a buscarlo el mes que viene. Te me has adelantado.',
        '¿Me estabas escuchando? Pensé que te entraba por un oído y te salía por el otro.',
        'No te muevas. Quiero recordar este momento. …Ya está. ¡Gracias!',
        'Hoy se lo voy a enseñar a todo el mundo. No me frenes.',
        'Esta ronda es tuya. Venga, ¿qué terreno quieres que mire?',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ya elegí tu regalo. Ven a ver qué ojo tengo.',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Qué tal? Buena elección, ¿verdad?',
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Espera, espera! ¡Aún no te he dado tu regalo!',
        '¡Corre, corre! ¡He escondido tu regalo detrás del forraje!',
        '¡El corderito está vigilando tu regalo! ¡Ven a por él!',
        '¡Ahora me toca a mí! No digas nada. ¡Cógelo!',
        '¡Está listo! No puedo cogerlo con una mano. ¡Ven a por él!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¡Mira, hoy el corderito se ha puesto de pie él solo!',
        'Chist… Este se acaba de dormir. Habla bajito.',
        '¡Me he levantado a las cuatro! ¡Los peques no paraban de pedir comida!',
        'Tienes briznas de hierba encima, ja, ja. ¿Vienes del campo?',
        '¡Tócalo! Suavecito, eso es. Baja la mano por el lomo.',
        'Hoy han llegado dos más. ¿Me ayudas a ponerles nombre?',
        '¡Ay, mi delantal! Me lo acabo de cambiar y ya me han mordido una esquina.',
        '¿Qué te gusta más, los corderitos o los terneros? ¡No vale decir que los dos!',
        'Te ha balado. ¡Te está saludando!',
        '¡Ayer se escapó un pollito y me dejó agotada de tanto correr!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿¡Es para mí!? ¡Hala! ¿Puedo abrirlo ahora? ¿Ya?',
        '¡Gracias! ¡Mira, corderito! ¡Me han hecho un regalo!',
        'Je, je, ¡estoy tan contenta! ¿Se nota?',
        'Un momento, que baje al corderito… No se quiere bajar. ¡Ponlo entre mis brazos!',
        '¡Hala, qué bonito! ¿Dónde lo has comprado?',
        'Hoy estaba un poco mustia. ¡Ya se me ha pasado!',
        '¡Gracias, gracias! Cuando crezca el corderito, ¡te lo enseñaré antes que a nadie!',
        'Ay, y yo sin nada preparado para ti…',
        '¡Lo pongo en la mesilla! ¡No, al lado del redil!',
        '¡Ya lo tengo! ¡Menudo día tan bueno!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ah! ¡Es ese! ¡Es ese, ¿verdad?!',
        '¿C-cómo lo encontraste? ¡Llevaba muchísimo tiempo buscándolo!',
        'Me voy a poner a llorar… No puedo, que me mira el corderito.',
        '¿Te has acordado con lo que te dije una vez? ¡Eres un sol!',
        '¡Un momento, que tengo que dar un salto! Ya está. ¡Gracias!',
        '¡Mira, corderito! ¡Se ha cumplido mi deseo!',
        '¿Te puedo dar un abrazo? Si no, ¡abrazo al corderito!',
        '¡Madre mía, madre mía! ¡Esta noche no voy a pegar ojo!',
        'Pensaba que tendría que ahorrar un montón para comprarlo…',
        '¡Es lo mejor que me han regalado en todo el año!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo aquí! ¡Ven a por él!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¿Te gusta? ¿Te gusta?',
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está colgado en el cobertizo. Recógelo cuando te pille de paso.',
        'Te he guardado un regalo. Sin prisa, cuando puedas.',
        'Eh, ¿aún no has cogido tu regalo? Lo tengo aquí.',
        'Todavía uso lo que me diste. Ahora me toca a mí. Ven a por lo tuyo.',
        'El regalo está listo. Cuando vengas, llámame a gritos.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Vaya, ya estás aquí. Siéntate donde quieras. La paja está blandita.',
        'Viejo Rubio se ha zampado dos comederos. Ja, ja, qué apetito tiene.',
        '¿Me sujetas la puerta? La bisagra se ha vuelto a aflojar.',
        'Con este calor, el ganado está tumbado. Yo haría lo mismo.',
        '¿Has comido? Tengo patatas asadas. Te doy una.',
        'He trenzado yo esta rienda. ¿A que es suave? Toca.',
        'Acabo de cepillarlo. Está tan a gusto que no para de gruñir.',
        'Sin prisa. Cuéntamelo con calma. Te escucho.',
        'Anoche llovió. Me levanté tres veces a mirar el cobertizo. Ni una gotera.',
        'Mira a ese, siempre arrimado al extremo. Es un cabezota.',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ja, ja, ¿también me has traído algo? No hacía falta.',
        'Deja que me limpie las manos. Huelen a forraje.',
        'Qué buen regalo. Gracias, gracias.',
        'Nunca sé qué decir con los regalos. El caso es que me alegro.',
        'Mira, hasta la vaca se acerca a curiosear. Ja, ja.',
        'Lo colgaré en el cobertizo. Así lo veo todos los días.',
        'Ay, con lo poco que hago yo, solo doy de comer al ganado.',
        'Vale, me lo quedo. La próxima vez te esperan todas las patatas asadas que quieras.',
        'Esto sí que es práctico. Me gusta.',
        'Gracias. No te quedes de pie. Siéntate un rato antes de irte.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ja, ja, ja! ¡Esto sí que es bueno!',
        'Anda, ¿cómo sabías que quería esto?',
        'Lo dije de pasada y tú te lo tomaste en serio.',
        'Mira, tengo una sonrisa que no me cabe en la cara.',
        'Caray, yo pensaba buscarlo en el mercado después de la cosecha.',
        'Esta noche le pondré un puñado más al ganado. Que se alegren ellos también.',
        'Con los amigos como tú da gusto.',
        'Tengo que enseñárselo a Viejo Rubio. Seguro que se alegra.',
        'Soy torpe hablando, pero… ¡qué maravilla!',
        'Has cumplido ese capricho que tenía. Gracias de verdad.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Recógelo si te pilla de paso.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Ve con cuidado.',
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Te he dejado tu regalo en el cobertizo junto al campo.',
        'Tu regalo está listo. Cuando vengas, mira también los brotes.',
        'Esta vez te regalo yo. ¿Esperamos a que llegues para abrirlo?',
        'Tengo tu regalo aquí. Ven cuando quieras.',
        'Me ha costado elegirlo. Ven a verlo.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya estás aquí. Cuidado con los pies, que aquí acaban de salir brotes.',
        'Mira esta hoja. Ayer estaba enrollada y hoy se ha abierto.',
        'El rocío de esta mañana aún no se ha secado. Se te van a mojar los zapatos.',
        'El tercer surco está más bajo. Me pregunto si será cosa de la tierra.',
        'Estas plantas amarillean un poco… Tú cuéntame. Luego las miro.',
        'Hoy hace buen sol. Los brotes se han puesto bien rectos.',
        'Agáchate. Desde aquí se ven las raíces nuevas.',
        'Parece que anoche hubo bichos. Han dejado mordisquitos en el borde de la hoja.',
        'Han salido cuarenta y dos. Solo faltan tres.',
        'El viento mueve el trigo en olas. ¿Lo oyes?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Espera, que tengo las manos llenas de tierra.',
        'Gracias. Hacía mucho que no me regalaban nada.',
        'Lo veré bien cuando vuelva. Ahora me da miedo mancharlo.',
        'Es precioso. Del mismo color que las flores recién abiertas.',
        'Gracias. Y los brotes van bien. Dos alegrías hoy.',
        '¿También tardaste mucho en elegirlo?',
        'Ya lo tengo. Lo pondré en el alféizar para verlo a diario.',
        'Ah… No sé qué decir. Gracias.',
        'Pensaba que hoy iba a ser otro día de mirar brotes.',
        'Me alegra que te hayas acordado de venir a verme.',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…Es eso. Lo he reconocido enseguida.',
        'Solo te lo mencioné una vez, junto al surco.',
        'Espera, déjame mirarlo bien… Sí que es.',
        'Lo quería desde hacía tanto que ya ni me atrevía a pensarlo.',
        'Yo… no sé qué decir. Se me humedecen los ojos.',
        'Te acordabas. De verdad que te acordabas.',
        'Lo miraré a diario, como a los brotes.',
        'Gracias. Es el mejor día de toda la temporada.',
        'Pensaba buscarlo después de la cosecha.',
        'Lo tengo entre las manos y el corazón me va un poco deprisa.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te he dejado el regalo en el cobertizo. Acuérdate de cogerlo.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Míralo con calma cuando llegues.',
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tengo tu regalo. Es sencillo y práctico.',
        'Tengo un regalo para ti. Ven a por él antes de que se estropee.',
        'Tu regalo está junto a la cesta de semillas. Si pasas por allí, llévatelo.',
        'Yo también te regalo algo. Toma.',
        'Está listo. Ven a por ello.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya has llegado. Ojo con las semillas. No las pises.',
        'Se ha vuelto a aflojar el mango de la azada. Con una cuerda aguantará.',
        'Esta mañana se me cayó un puñado de semillas al surco. Me pasé un rato recogiéndolas.',
        '¿Comprar otra cesta? No. Remiendo la vieja y dura tres años.',
        'El puño de esa camisa necesita unas puntadas.',
        'Estas semillas las guardé el año pasado. Mejores que las de la tienda.',
        'Ajá. Si tienes algo que contar, cuenta. Si no, siéntate un rato.',
        'No tires ese trapo. Sirve para limpiar la azada.',
        'Va a llover. Tengo que guardar las semillas.',
        'No tires el pan al vapor que ha sobrado. Dámelo para las gallinas.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¿Para qué gastarte el dinero? …Vale, lo cojo.',
        'Ajá. Gracias.',
        'Esto es resistente. Durará años.',
        'Lo voy a usar. Aquí no va a coger polvo.',
        'No tires el papel. Me sirve para envolver semillas.',
        '¿Has gastado de más? …Que no se repita.',
        'Está bien. Me lo guardo.',
        'Gracias. No se me dan bien los cumplidos.',
        'Ajá. Mejor de lo que hubiera comprado yo.',
        'Ponlo en la cesta de semillas. Está seca.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Esto… lo miré varias veces y nunca me decidí a comprarlo.',
        '¿Cómo lo sabías? Apenas lo dije entre dientes.',
        'Ajá. …Ajá. Bien. Gracias.',
        'Pensaba ahorrar hasta el año que viene.',
        '¿Cuánto te habrá costado? …Da igual.',
        'Tienes mejor memoria que yo.',
        'Voy a envolverlo en un trapo. Que no se golpee.',
        'Je… Esta vez sí que me alegro.',
        'Ya no tengo que darle más vueltas. Gracias.',
        'Lo usaré toda la vida.',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Ven a por él.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. No lo pierdas.',
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Regalo. Para ti.',
        'Ven. Tengo algo.',
        'El regalo, bajo la lámpara.',
        '…Llévatelo.',
        'Te esperaba. Tu regalo.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Ajá.',
        'La lámpara está encendida.',
        'Acabo de mirar dentro.',
        '…Has venido.',
        'Hoy se oye agua.',
        'El casco. Átalo bien.',
        '…Suenan las piedras.',
        'Siéntate.',
        '…Mecha cambiada.',
        'Tienes polvo en la cara.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…¿Para mí?',
        '…Ajá. Gracias.',
        'Me lo guardo.',
        '…Bien.',
        'Déjalo junto a la lámpara.',
        '…Es bonito.',
        'Gracias. …De verdad.',
        '…Yo me lo guardo.',
        'Ajá. Me gusta.',
        '…La próxima vez te enseño los cristales.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡…!',
        'Esto. …Es esto.',
        '…Te acordabas.',
        'Llevaba tiempo queriéndolo.',
        '…Déjame mirarlo un rato.',
        '…Gracias. Gracias.',
        'Lo miraré a la luz.',
        '…Me gusta. Mucho.',
        'Yo… no sé qué decir.',
        '…Hoy no se me olvida.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Tu regalo. Ven a por él.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Ajá. Sujétalo bien.',
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está en el segundo estante de herramientas. Recógelo cuando bajes.',
        'Tengo un regalo para ti. Búscame al salir de la mina.',
        'El regalo está listo. Ven a por él antes de que acabe el turno.',
        'Yo también tengo un regalo. Ven y te lo doy en persona.',
        'El regalo está en el cuarto de las lámparas. La puerta está abierta.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya has bajado? Ponte bien el casco primero.',
        'En la galería tres se filtraba agua. La he cerrado. No vayas por allí.',
        'La lámpara está recién llena. Durará todo el día.',
        'La herramienta que devolviste estaba en su sitio. Bien hecho.',
        'El séptimo tramo de vía estaba suelto. Acabo de apretarlo.',
        'En la entrada hace viento. Pasa y hablamos.',
        'Hoy hemos sacado dos vagonetas más que ayer. Bien.',
        'Ya terminé de revisar. Voy a descansar. Siéntate tú también.',
        '¿Estás durmiendo bien? Tienes ojeras.',
        'El cristal del farol tiene una grieta. Habrá que cambiarlo esta tarde.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Gracias. Primero cuelgo la lámpara.',
        'Recibido. Está muy bien hecho.',
        'Gracias. Lo dejaré en el cuarto de las lámparas para que no se golpee abajo.',
        'No me lo esperaba. …Gracias.',
        'Esto me vendrá bien. Muchas gracias.',
        'No tenías por qué gastar. Me gusta mucho.',
        'Gracias. Lo miraré con calma cuando acabe el turno.',
        'Ajá. Buena elección. Tienes ojo.',
        'Me lo quedo. La próxima vez que bajes, te acompaño un trecho.',
        'Gracias. Pocas veces se acuerdan de mí.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… lo que mencioné. Te acordabas.',
        'Llevaba dos meses buscándolo. Gracias.',
        'Un momento. Necesito un poco de tiempo. …Ya está.',
        'Pocas veces me alegro así. Hoy es una excepción.',
        'Es como me lo imaginaba. Y bien hecho.',
        '¿Has ido a buscarlo para mí? Tengo que darte las gracias como se merece.',
        '…Pensaba que nadie se acordaría.',
        'Lo primero que haré al acabar el turno será mirarlo.',
        'Voy a volver a mirarlo bajo la lámpara. …Sí, es.',
        'La verdad es que me entran ganas de sonreír.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en el cuarto de las lámparas. Recógelo antes de acabar el turno.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya es tuyo. Sujétalo bien.',
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh! ¡Aquí está tu regalo! ¡Mejor que el que me diste!',
        'Ya he elegido tu regalo. ¡Ven a por él y no digas que no te gusta!',
        '¡Esta vez regalo yo primero! ¡A ver si la próxima me ganas!',
        '¡Quieto ahí! ¡Aún no has cogido el regalo!',
        '¡El regalo está junto al vivero! ¡Date prisa o se lo lleva una gaviota!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Hoy he recogido seis redes. ¿Cuántas más que ayer?',
        '¡Eh! ¿A ver quién reconoce antes este pez?',
        '¡Voy yo! Esa red pesa demasiado para ti.',
        'Ayer me ganó el viejo del este. ¡Hoy he ganado yo!',
        'Hay oleaje. Agárrate bien, que si te caes me voy a reír.',
        'Mira mis manos, llenas de marcas de cuerda. ¡Ja, ja, son mis medallas!',
        '¡Justo a tiempo! ¡Tira de esta cuerda conmigo!',
        'Hoy los peces vienen gordos. Ya verás.',
        'Esta mañana he nadado dos idas y vueltas. ¿Tú podrías?',
        '¿Quién ha amarrado mal el barco? …Ah, yo. Ja, ja.',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Así da gusto! ¡Acepto!',
        '¡Ja, ja! ¡Se te da bien elegir regalos!',
        '¡Gracias! Esta ronda te la llevas tú.',
        '¡Menudo regalo! Voy a presumir un poco de él.',
        'Oye, si me regalas algo así de repente, no sé ni qué decir.',
        '¡Ya está! La próxima te regalo algo mejor.',
        'Vale, tienes buen ojo. Lo admito.',
        '¡Gracias! Tengo las manos mojadas. Mételo en mi bolsillo.',
        'Me va a dar vergüenza… ¡Que no, ja, ja!',
        '¡Bien, bien! ¡Me gusta!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es ese! ¿¡Cómo lo has encontrado!?',
        '¡Ja, ja, ja! He perdido. ¡Lo has encontrado antes que yo!',
        'Espera, que tengo que gritarlo. ¡Qué maravilla!',
        '¡Lo he buscado toda la temporada! ¡Sí que sabes!',
        '¡Me rindo! ¡Me ganas haciendo regalos!',
        '¡N-no estoy llorando! ¡Es la brisa del mar!',
        '¿Te acordabas? ¿De aquello que pedí a voces?',
        '¡Bien! ¡Hoy invito yo! ¡Y no se discute!',
        '¡Lo voy a colgar en la proa para que lo vea todo el muelle!',
        '¡Gracias! …Esta vez sí que me he quedado sin palabras.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo! ¡Ven a por él!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Sujétalo bien! ¡Y si te gusta, dilo alto!',
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tengo tu regalo. Como tardes más, se lo doy a los peces.',
        'Ven a por tu regalo, que ni con el remo puedo cargarlo.',
        'Tu regalo está en la cabina. Tranquilo, sigue seco.',
        'No te escondas, que el regalo es para ti. No muerde.',
        'Eh, tu regalo está tomando el sol conmigo.',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya has llegado. Hoy los peces están más vagos que yo.',
        'He apostado con la tripulación a que vendrías. He ganado.',
        '¡Cuidado con el remo! …¿No te ha dado? Bien.',
        'Hace tanto viento que casi me manda a tierra. Ja, ja.',
        'Mira ese barco. Han tardado tres días en remendar la vela. Bonita, ¿eh?',
        'Te voy a contar un chiste… Bueno, ya te lo conté ayer.',
        '¡Han picado! …Ah, son algas.',
        '¿Ya te sale ese nudo? Pon las manos aquí y repetimos.',
        'Esta mañana me han guardado medio pan en el barco. Buena gente.',
        'Te has puesto moreno, ¿eh? Ya tenemos el mismo color.',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Anda, ¿para mí? Hoy me he levantado con buen pie.',
        'Gracias, gracias. No sé qué hacer cuando me tratan tan bien.',
        'Dejo el remo y lo cojo con las dos manos. Para que se vea que va en serio.',
        'Nada mal. Mejor que la bota rota que pesqué la otra vez.',
        'Gracias. Esta vez no hay chiste. …En serio.',
        'Lo voy a guardar en la cabina para verlo todos los días.',
        '¡Eh, tripulación! ¡Mirad qué me han regalado!',
        '¡Ja, ja! Pensaba que me ibas a pedir dinero.',
        'Vale, me lo quedo. Gracias.',
        'Ya te debo una sopa de pescado. Apúntalo.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿En serio? ¿Es eso? ¿De dónde lo has sacado?',
        'Vaya, ahora sí que no sé qué decir.',
        'A mí… normalmente no me faltan palabras…',
        'Lo he mencionado tantas veces que la tripulación ya estaba harta.',
        '¡Rápido, déjame ver! …¡Es de verdad!',
        '¡Hoy invito a sopa de pescado! ¡Para todo el muelle!',
        'Vas a hacer que llore. Y con el viento que hace en la costa…',
        'Lo colgaré en la proa como amuleto.',
        'Vale, ahora en serio: gracias.',
        'Mira, de la risa casi se me cae el remo.',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en la cabina. Acuérdate de recogerlo.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Sujétalo bien, que no se caiga al agua!',
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo! ¡Está en la mesa de trabajo! ¡Llévatelo!',
        'Ven a por el regalo, que tengo otro lote que vigilar.',
        'Tu regalo está listo y a dos pasos. Ven a por él.',
        'He tomado las medidas de tu regalo. Encaja justo.',
        '¡Eh, tu regalo! No me hagas perseguirte para dártelo.',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Deja que mida esta pieza… Vale, dime.',
        'La máquina dos se ha vuelto a atascar. La he desmontado y montado una y otra vez.',
        'Espera, la medida está mal. Faltan dos divisiones.',
        'Ajá, deprisa, que tengo tres cosas a medias.',
        '¿Quién ha cogido mi calibre? ¡Que lo devuelva!',
        'Mira este diente, está desgastado. Hay que cambiarlo.',
        'Ja, casi me pillo la mano. Por los pelos.',
        '¿Comer? Aún no. Cuando termine.',
        'Fíjate, esta tuerca está floja.',
        'Justo a tiempo. Sujétame esta tabla.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Vale, gracias!',
        'Tengo las manos manchadas de aceite. Déjalo ahí, luego lo cojo.',
        'Nada mal. Es bastante práctico.',
        '¡Gracias! Lo voy a abrir ahora mismo.',
        'Mmm, bonito. Está bien. Gracias.',
        '¿Cómo sabías que me faltaba esto?',
        'Gracias. Cuando vuelvas, te enseño a ajustar engranajes.',
        'Vale, me lo guardo. No te quedes ahí. Échame una mano.',
        'Ja, encima me traes algo. No hacía falta.',
        'Lo guardo en la caja de herramientas. Ahí estará seguro.',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es esto! Lo medí y es de esta medida exacta.',
        '¿Cómo lo sabías? ¡Lo dije una vez!',
        'Espera, me limpio las manos… ¡Ya, dámelo!',
        '¡Hala, qué bien! ¡Llevaba un montón de tiempo queriéndolo!',
        'Me equivoqué, pensaba que no me estabas escuchando.',
        '¡Vale, paramos el trabajo cinco minutos!',
        '¡Gracias, gracias! ¡Me has ahorrado un viaje!',
        '¡Ya no sé ni dónde poner las manos! ¡Ja, ja!',
        'Vale, eres de lo que no hay. Lo admito.',
        '¡Lo voy a usar esta misma noche!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tu regalo está listo! ¡Ven a por él!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo tienes? Bien. ¡Siguiente!',
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya he hecho tu regalo. Ven a por él cuando puedas.',
        'Te he dejado un regalo en la mesa de trabajo.',
        'Tu regalo está listo. Ven con calma, sin prisa.',
        'Cuando pases, llévate también tu regalo.',
        'Tengo algo que quiero regalarte. Te espero.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya has llegado. Siéntate mientras doy este último golpe.',
        'Mira la junta. Con un par de golpes más se cierra.',
        'Aquí conviene ir despacio. Mira con calma.',
        'La madera de hoy está húmeda. Déjala secar antes de usarla.',
        'Si quieres aprender, empieza por coger el mazo. Relaja la mano.',
        'Mmm, esta pieza ha salido mal. No pasa nada. Repetimos.',
        'He afilado la cuchilla esta mañana. Ahora va mucho mejor.',
        'Escucha ese sonido apagado. Todavía no encaja.',
        'Hice esta espiga tres veces. La tercera quedó bien.',
        'Si te cansas, descansa un rato. Tengo té.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Gracias. Primero dejo el mazo.',
        'Qué buen trabajo. ¿Está hecho a mano?',
        'Gracias. Lo voy a usar a menudo.',
        'Tienes buen criterio al elegir. Me gusta.',
        'Un momento, que me sacuda el serrín de las manos.',
        'Gracias. …Recibo pocos regalos. No se me da bien esto de hablar.',
        'Lo pongo al lado del banco. Así lo veo al levantar la vista.',
        'Ajá. Es un buen regalo. Gracias.',
        '¿Has venido solo para esto? Vaya detalle. Siéntate un rato.',
        'Me lo quedo. La próxima vez te haré algo.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… lo que te conté. Te acordabas.',
        'Llevaba tiempo queriéndolo. …Gracias.',
        'Espera, déjame mirarlo bien.',
        'Está muy bien hecho. Se ve enseguida.',
        'Pensaba que tendría que ahorrar para comprármelo.',
        '…No sé muy bien qué decir.',
        'Dejemos el trabajo por un rato.',
        '¿Cómo lo has encontrado? Te habrá costado.',
        'Lo voy a guardar siempre.',
        'Me alegro más que cuando me sale bien una pieza.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en el banco. Ven a por él.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Cuidado con los golpes.',
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'El regalo está envuelto y limpio. Puedes cogerlo.',
        'Tengo un regalo para ti. Límpiate las manos antes de cogerlo.',
        'Lo tienes arriba, en la estantería. Está limpio.',
        'Tengo tu regalo preparado. Ven a por él.',
        'Tu regalo está cubierto. Cuando vengas, destápalo.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Quédate ahí. No te acerques al horno.',
        'Acabo de limpiarlo. Mira cómo brilla.',
        'El material de hoy viene muy limpio. No pasa a menudo.',
        'Tienes polvo en la manga. …No te lo sacudas aquí.',
        'Se me han empañado las gafas otra vez. Un momento.',
        'La mezcla de esta mañana ha quedado turbia. La he tirado.',
        'Ajá. ¿Necesitas algo?',
        '¿Te has lavado las manos? Entonces acércate y mira.',
        'Fíjate en el color. Qué transparente. Estoy satisfecha.',
        'Toca cambiar el trapo. Este ya no vuelve a quedar blanco.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? …Qué limpio está el envoltorio. Gracias.',
        'Ajá. Me gusta.',
        'Gracias. Lo guardo en el armario, a salvo del polvo.',
        'Espera, me quito los guantes.',
        '¿Lo has elegido tú? Bastante bien.',
        'Gracias. No se me ocurre mucho más.',
        'Bonito color. Muy puro.',
        'Acércamelo para que lo vea. …Ajá, ni un defecto.',
        '…Ajá. Me gusta mucho.',
        'Gracias. La próxima vez te enseño cómo sale del horno.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… lo que siempre he querido.',
        'No tiene ni un defecto. ¿Cómo lo has encontrado?',
        'T-tengo que limpiarme las manos primero.',
        'Voy a ponerlo en el estante más limpio.',
        '¿Te acordabas de que lo dije?',
        'Míralo al trasluz. Es transparente, como me imaginaba.',
        'Las gafas… Bah, voy a mirarlo sin ellas.',
        '¿He sonreído? …Puede ser.',
        'Esto no lo va a tocar nadie.',
        'Gracias. Hoy no enciendo el horno.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te he dejado el regalo preparado. Ven a por él.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Que no se manche de polvo.',
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está listo. Lo he elegido yo, así que no falla.',
        'Ven a por tu regalo. He comprobado la calidad en persona.',
        'Tu regalo está junto al filtro. Ven a por él.',
        'Tu regalo. Llévatelo. Es de los buenos.',
        'También tengo uno para ti. Ven.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya has llegado? Justo a tiempo para ver cómo ajusto el fuego.',
        'Mira el filtrado. ¿Es transparente? Dime qué ves.',
        'Esta jarra ha salido mejor que la de ayer. ¿Lo notas?',
        'Otro agujero en el guante. Habrá que remendarlo.',
        'Ayer un novato me dijo que era cuestión de suerte. Bah.',
        '¿Quieres aprender? Manos quietas y mira cómo lo hago tres veces.',
        'Como te pases un poco con el fuego, cambia todo el sabor.',
        'Llevo medio mes con esta jarra y aún no doy con el punto.',
        'Ya he entendido lo que me preguntaste la otra vez.',
        'Acércate. Desde aquí se ve bien el color.',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Mmm, no está nada mal.',
        'Gracias. Me lo quedo.',
        'Has mejorado el ojo, ja, ja.',
        'Deja que me quite los guantes. …Ya, dámelo.',
        'Está muy bien. Luego miraré bien los detalles.',
        'Gracias. Esto me va a venir bien.',
        'Ajá, buena elección. Está bien hecho.',
        '¿Lo has traído para mí? Vale, me acordaré.',
        'No lo has cogido al azar. Se nota.',
        'Gracias. La próxima vez te enseño algo nuevo.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es… ¡eso mismo!',
        '¡Bien! ¡Esta vez has dado con el auténtico!',
        'Lo busqué en varios sitios. ¿De dónde lo has sacado?',
        '¡Ja, ja! ¡Bien, bien! ¡Gracias!',
        'Déjame ver… Ajá, de buena calidad.',
        '¿Te acordabas de lo que dije? Qué detalle.',
        'Hoy estoy contento. Te enseño otro truco.',
        'Hasta me he olvidado del filtro. Primero quiero ver esto.',
        'Esto lo voy a dejar en herencia.',
        'Gracias. …No se me da bien hablar. Eso es todo.',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo listo. Ven a por él.',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Es de los buenos.',
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Eh, tu regalo! Estantería tres, segundo estante. No cojas otro.',
        'Te tengo guardado el regalo. Llevo contando los días para que vengas.',
        'Tengo tu regalo. Ven a por él y firma aquí. Es broma.',
        'He separado tu regalo para que no se mezcle con las existencias.',
        'Ven a por tu regalo, que al final te cobro el almacenaje.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Anda, ya estás aquí. ¿Buscas existencias o me buscabas a mí?',
        'Clic. Caja cuarenta y siete. Vale, dime.',
        'Hoy han llegado dos carros. Llevo toda la mañana contando.',
        'Alguien dijo que faltaban tres cajas. Resulta que había apuntado mal la cifra.',
        '¿Qué tienes en la mano? ¿Está registrado?',
        'Se ha vuelto a atascar el contador. Le falta aceite.',
        '¿Cuántas cajas hay hoy en el almacén? Si aciertas, te invito a un té.',
        'Ja, con esa cara seguro que vienes a pedirme algo.',
        'No te apoyes en esas. Acabo de apilarlas. Si caen, te toca recogerlas.',
        '¿Mucho lío? Lo normal. Dime, ¿qué pasa?',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Anda, gracias.',
        'Esto… no va en las cuentas, ¿no? Vale, me lo guardo.',
        'Vaya, tú sí que sabes quedar bien.',
        '¡Gracias! A ver, una unidad. Vale, no falta nada.',
        'Nada mal. Tienes ojo.',
        '¿Un regalo así de repente? A ver si quieres pedirme un favor.',
        'Recibido, gracias. Va a mi cajón.',
        '¿Lo has elegido tú? Mejor que si lo hubiera elegido yo.',
        'Gracias. La próxima vez que busques algo, te cuelo.',
        'Bien. Esto me gusta.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Espera, ¿es… lo que te dije?',
        '¿Cómo lo sabías? ¡No se lo conté con detalle a nadie!',
        '¡Ja! Muy bien, esto sí que no lo tenía calculado.',
        'Se me ha olvidado hasta pulsar el contador…',
        '¡Llevaba mucho tiempo buscándolo! ¡Puse patas arriba todo el almacén!',
        '¡Gracias, gracias! ¡Hoy me da para contar otro carro!',
        'Vale, te anoto el favor en las cuentas. En las importantes.',
        'Normalmente hablo deprisa. Ahora no me sale nada.',
        'Con ese ojo, podrías venir a elegir mercancía conmigo.',
        'Lo voy a poner en el estante que más se vea. Así lo miro a diario.',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. Ven a por él.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¡Salida registrada!',
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Bueno… tu regalo. Lo tengo yo.',
        'Te he preparado un regalo… para cuando tengas un rato.',
        'Tu regalo está en la tercera fila del este. Yo… te llevo.',
        'Mmm, bueno, hay un regalo… Es para ti.',
        'T-tu regalo está listo. Ven a por él.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah… Hola. ¿V-vienes a buscar algo?',
        'Bueno… Alguien ha movido cosas en la quinta fila. Ya las he puesto en su sitio.',
        'Mmm… Las cajas de hoy están todas en su sitio.',
        '¿Qué buscas? …Sé dónde está.',
        'B-buenos días.',
        'Esta caja acaba de llegar… Todavía no sé dónde ponerla.',
        'Yo… no estaba distraído. Estaba contando.',
        'No tienes que bajar la voz. Y-yo te oigo.',
        'Han movido unas cajas en el lado oeste… Nadie me ha avisado.',
        'Hoy… hace buen día, ¿verdad?',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿P-para mí? …Gracias.',
        'Ah… Yo… no sé qué decir.',
        'Mmm… Gracias.',
        'Lo voy a… guardar en mi estante.',
        'Esto… es precioso.',
        'Gracias… N-no suelo recibir regalos.',
        '¿P-puedo abrirlo ahora?',
        'Mmm. Lo… lo voy a guardar bien.',
        '¿Lo has elegido… para mí?',
        'G-gracias. ¿Me he puesto rojo?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… es lo que quería?',
        '¿T-te acordabas? Solo lo dije una vez…',
        'Yo… yo… ¡Gracias, muchas gracias!',
        'Ah… Me tiemblan las manos.',
        'Siempre lo he querido, p-pero no me atrevía a pedirlo…',
        'Lo pondré en el estante del fondo, para que no lo encuentre nadie.',
        'Yo… creo que voy a llorar. N-no es de tristeza.',
        '¿Cómo lo has sabido? …No… no me salen las palabras.',
        'Gracias… Es lo m-mejor… lo mejor de este año.',
        '¿P-puedo abrazarlo? …Me refiero al regalo.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'T-tu regalo lo tengo aquí…',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿L-lo tienes? Ah, bien.',
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo está listo! ¿A que no adivinas qué es?',
        '¡Ven a por tu regalo! Quiero ver tu cara al abrirlo.',
        'Está en el tercer estante. Cuidado con los frascos de al lado.',
        'He apuntado tu regalo en el cuaderno: pendiente de recoger.',
        '¡Aquí está tu regalo! ¡Dime si te gusta cuando lo abras!',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¡Mira, este frasco ha cambiado de color!',
        '¿Por qué salen las lombrices cuando llueve? Llevo toda la mañana dándole vueltas.',
        'Espera, que lo anote… Ya está. Dime.',
        '¡El tercer ensayo ha fallado otra vez y el fallo es interesantísimo!',
        '¿A qué hueles? ¿Es algún cultivo nuevo?',
        'Chist, no muevas ese frasco. Está decantando.',
        'Anoche soñé que hacía un experimento. Lo apunté en cuanto me desperté.',
        '¿A ti te parece azul o morado?',
        'Ya he llenado el cuaderno otra vez. Tengo que buscar otro.',
        '¿Has visto algo raro últimamente? ¡Cuéntamelo!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¿Qué es, qué es?',
        '¡Hala! ¿Sabes cómo está hecho?',
        '¡Gracias! ¿Lo puedo anotar? ¡Solo una línea!',
        '¡Qué bonito! ¿Cómo habrán conseguido este color?',
        '¿Cómo se te ha ocurrido regalarme esto?',
        '¡Gracias! Lo voy a poner junto al cuaderno.',
        'Primero lo huelo… Mmm, qué bien huele. ¡Gracias!',
        'Espera, que haga sitio. Tengo la mesa llena de frascos.',
        '¡Ay, qué alegría! ¿Volverás otro día?',
        '¡Gracias! Lo llevo a la ventana a ver qué aspecto tiene al sol.',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ah! ¡Es eso! ¿Dónde lo has encontrado?',
        '¡Lo dibujé en el cuaderno! ¡Mira esta página!',
        'Espera, que me calme… ¡No puedo!',
        '¿Cómo sabías que lo quería? ¿Te lo dije?',
        '¡Qué alegría! ¡Tengo que apuntarlo ahora mismo!',
        '¡Lo voy a poner en el centro de la mesa de ensayos!',
        'Llevaba un montón de tiempo buscándolo. ¡Un montón!',
        '¡Gracias! ¡Hoy dejo todos los experimentos!',
        'El corazón me va deprisa… ¿Anoto esto en el cuaderno?',
        '¿Me has leído las notas? …¿No? ¡Entonces sí que tienes ojo!',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo! ¡Ven a por él!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ya lo tienes? ¡Dime si te gusta!',
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¿Eh? Ah, el regalo. Está al lado del cuaderno. Cógelo.',
        'Tu regalo está listo. …¿No me he equivocado de día?',
        'Tengo un regalo para ti. He comprobado que es el tuyo.',
        'El regalo… ¿Dónde estaba? Ah, aquí. Ven a por él.',
        'Te he preparado un regalo. Puedes recogerlo.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mmm… Ah, ya estás aquí. Perdona, estaba pensando.',
        '¿Dices que es casualidad? ¿Por qué da lo mismo la tercera vez?',
        'Ah, un momento. Esta cifra no cuadra.',
        'Bajo la lupa se bifurcan los nervios de esta hoja. Mira.',
        'Revisé y descarté la conclusión de ayer. Menos mal.',
        '¿Eh? ¿Qué has dicho? …Ah, me he vuelto a distraer.',
        'Llevo tres días pensando en este problema y aún no lo entiendo.',
        '¿Tienes pruebas? …¿No? Pues investiga un poco más.',
        'Me queda la última página del cuaderno y la mitad de las preguntas.',
        'Siéntate. …Quiero decir, hay una silla ahí.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Eh? ¿Para mí? …Gracias.',
        'Ah, casi no me doy cuenta. Gracias.',
        'Esto… Déjame verlo. Mmm, nada mal.',
        'Gracias. Primero dejo el cuaderno.',
        '¿Por qué has pensado regalarme esto? …Da igual. Gracias.',
        'Está hecho con mucho detalle. Voy a coger la lupa.',
        'Gracias. Perdona, estaba pensando en otra cosa.',
        'Recibido. …Ah, me alegro un poco.',
        'Esto me va a servir. Gracias.',
        '¿Te acuerdas de mí? …Quiero decir, gracias por acordarte.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Es… lo que mencioné?',
        'Espera, que lo compruebe. …Sí, es ese.',
        'Je, je… Perdona, me he reído.',
        'Pensaba buscarlo al terminar la investigación.',
        '¿Cómo lo sabías? Solo lo apunté en el cuaderno.',
        'Necesito… un rato para ordenar mis ideas.',
        'Llevaba mucho tiempo esperando esto. Gracias.',
        'Dejemos por ahora la pregunta de hoy.',
        'No sé cómo darte las gracias. …De verdad que no.',
        'Mmm… Gracias. Lo guardaré siempre.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está al lado del cuaderno. Ven a por él.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Lo tienes? …Ah, bien.',
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Eh, que te pasas. Ese regalo lleva tu nombre.',
        'Llevo un buen rato guardándote el paquete del cordel azul. Ven a por él.',
        '¿Tienes las manos libres? Es tu regalo. No lo suelto hasta que lo sujetes bien.',
        'Me acuerdo del color que dijiste que te gustaba. Abre el regalo y verás.',
        'Aquí está tu regalo. Cuando lo recojas, voy a atender a los clientes.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Te he reconocido por los pasos. Siempre rozas dos veces el umbral al pasar.',
        'Dame la mano. Ya te enseñé este nudo, ¿no? …Venga, te lo enseño otra vez.',
        'La etiqueta azul va hacia fuera para que la vea quien lo lleve. Toma, ya he girado la tuya.',
        'La silla está libre. Siéntate, que solo de verte ahí de pie me duelen las piernas.',
        'Escribiste con una letra diminuta la otra vez. Menos mal que conozco tu letra.',
        '¡Mira cómo traes las suelas! Sécalas en el trapo de la puerta. No quiero que te caigas aquí.',
        'No te vayas aún, que la esquina pincha. La doblo hacia dentro… Listo, toma.',
        'No he leído la carta. El sello se estaba abriendo y solo lo apreté un poco.',
        'He probado el nudo que me enseñaste. Queda bien firme… Solo lo voy a decir una vez.',
        '¿Ya has vuelto? El té estaba muy caliente. Te lo he servido para que se enfríe.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Destinataria: Quili? …Ah, yo. Lo he leído por costumbre. Gracias.',
        'Me lo has puesto delante tan de repente que creía que era mercancía. Espera, que lo coja bien.',
        'Si lo dejo en el mostrador, lo toquetea todo el mundo. Ni hablar. Dámelo.',
        'Vale, vale, ya lo tengo. No corras. Aún me queda darte las gracias.',
        '¿Has dado todo ese rodeo para traérmelo? Pasa a beber agua antes de irte.',
        'Mmm, no tienes mal ojo. …Está muy bien, de hecho. Me lo llevaré a casa.',
        'Eh, ¿quién dice que no me gusta? Acabo de limpiar la mesa. Antes de ponerlo, que se seque.',
        '¿Lo has elegido tú? Con razón tiene otra pinta que lo del estante. Me gusta.',
        '¿Qué tiene de malo guardarlo en el cajón? Ahí pongo mis cosas personales.',
        'Ya tengo el regalo. ¿De qué te ríes? …Vale, a mí también me hace ilusión.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es eso! …¿He gritado tanto? Es que llevo días buscándolo.',
        'Lo mencioné una vez desde el mostrador. ¿Te acuerdas hasta de lo que dije entre dientes?',
        '¡Dámelo, no lo levantes tanto! Aquí delante tienes a quien lo quería.',
        'Ese hueco en el cajón era para esto. Vale, lo has adivinado. Llevaba tiempo esperándolo.',
        'Pensaba darte las gracias con calma. Mira, tengo hasta la etiqueta al revés.',
        'No preguntes si me gusta. Mírame, ¿no se me nota la sonrisa?',
        '¿Cómo lo has encontrado? ¿Qué tal el camino? …Acércate, quiero oírlo desde el principio.',
        'Ya puedo guardar la lista de deseos. Pondré tu nombre en el reverso.',
        'No lo cambio por nada. Lo has elegido para mí. ¿Qué más hay que decir?',
        'Sí, es lo que más quería. Gracias. …Eso sí que te lo digo otra vez.',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te he guardado ese paquete. Llévatelo, que si no seguiré pendiente.',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'He dejado fuera el cabo del cordel. Tiras y se abre. …Si te gusta, dímelo luego.',
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Pásate antes de irte. Te prometí un regalo y ya lo tengo.',
        'El regalo está sellado. Tu nombre figura como destinatario.',
        'Tu regalo está bajo el mostrador. Ven y te lo doy en mano.',
        'Recibí tu regalo la última vez. Me he acordado de corresponderte.',
        'Tu regalo está listo. Ven cuando te venga bien. Aquí estaré.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya estás aquí. Siéntate, te he guardado la silla.',
        'Habla con calma. Aún no cierro la carpeta.',
        'Esta mañana una señora habló media hora para pedir solo una bolsa de sal.',
        'Esta tarde va a llover. Voy a tensar otra vez la lona.',
        'Este pedido se ha mojado. Tengo que repasar los datos con el cliente.',
        'El envío de ayer llegó a tiempo. Me he quedado tranquilo.',
        'Ajá, dime. Te escucho.',
        'Un niño preguntó por su paquete. Aún no había llegado. Esperé un rato con él.',
        'Hoy hablas poco. ¿Te has cansado?',
        'Se ha acabado el lacre. Esta tarde tengo que reponerlo.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? …Gracias. Primero dejo la carpeta.',
        'Pensaba que venías a hacer un pedido. Gracias.',
        'Mmm, me lo quedo.',
        'Gracias. Lo pondré en el alféizar cuando llegue a casa.',
        'Lo has envuelto con cuidado. Yo también lo abriré con cuidado.',
        'Has hecho un viaje para venir. Siéntate un rato antes de irte.',
        'Gracias. …Seguramente sonreiré todo el camino a casa.',
        'Está muy bien. Gracias.',
        '¿Lo has elegido tú? …Me gusta mucho.',
        'Gracias. Recordaré que me lo regalaste tú.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Esto… ¿Cómo has…?',
        '¿Qué… qué iba a decir?',
        'Es eso. …Llevaba mucho tiempo esperándolo.',
        'Perdona, ahora mismo… no me salen las palabras.',
        'Solo lo mencioné una vez. Te has acordado.',
        'De pequeño hubo algo que no llegó. Esta vez… sí.',
        'Gracias. Yo… gracias.',
        'Deja que lo mire un rato. Solo un instante.',
        'Tengo que sentarme. …Siéntate tú también.',
        'Hoy me tomaré más tiempo con los pedidos.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'El regalo está sellado. Ven a por él.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya lo tienes. …Bien.',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo! ¡Cógelo, que es gratis!',
        'Eh, te he guardado un regalo. No te cortes.',
        'Tu regalo está arriba del expositor. Lo de ese estante no se vende.',
        '¡Ven, ven, tu regalo! Esta vez pongo yo el dinero, ja, ja.',
        'Te he traído tu regalo del norte. ¡Rápido, cógelo!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¿Qué buscas hoy? Te digo el precio de primeras.',
        '¿Esto? Te lo dejo a precio de coste. Que quede entre tú y yo.',
        'Alguien ha intentado colarme cobre por plata. Ja, ¿qué se cree, que no veo?',
        'Llevo tres días de camino. Tengo las suelas gastadas.',
        'Con esa mirada, algo te habrá gustado. ¡Cuéntame!',
        'Ha llovido mucho en el norte este año. Bastantes cosas han subido de precio.',
        '¿Vas a regatear? Vale, dime cuánto ofreces.',
        'Siéntate un rato. Me venía bien descansar los pies.',
        'Toca esta tela. Es de la buena. No te engaño.',
        '¡He abierto temprano y ya he cerrado tres tratos!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Ja, ¿tengo que darte cambio?',
        '¡Gracias! Vas de frente. Eso me gusta.',
        '¡Menudo regalo! Esto no va al expositor.',
        'Anda, es mejor que lo que tengo a la venta.',
        '¡Me lo quedo! La próxima vez te redondeo el precio a la baja.',
        '¡Gracias! Justo me faltaba esto. ¿Cómo lo sabías?',
        'Ja, ja, un regalo de repente. Tendré que ver si es auténtico.',
        'Vale, me lo quedo. No se vende.',
        'Gracias. Ha merecido la pena el viaje.',
        'Tienes buen ojo. Cuando puedas, ayúdame a elegir mercancía.',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Hala! ¡Era esto! ¿Dónde lo has encontrado?',
        '¡He pasado por tres pueblos y no lo encontré!',
        '¡Caray! ¡Encuentras mejores cosas que yo y eso que me dedico a esto!',
        'Espera, déjame ver… ¡Es auténtico! ¡De verdad!',
        '¡Esto no lo vendo por nada del mundo, paguen lo que paguen!',
        '¡Ja, ja, ja! ¡Cierro el puesto por hoy!',
        'E-esta vez sí que me has dejado de piedra.',
        '¿Te acordabas de aquello que dije? ¡Casi se me había olvidado!',
        'Vale, con gente como tú da gusto hacer amistad.',
        '¡Gracias! Tengo que guardarlo bien para que no se estropee por el camino.',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo tu regalo! ¡Ven a por él!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Sujétalo bien! Tranquilo, es gratis.',
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He pesado tu regalo. Va bien servido. Ven a por él.',
        'Tengo un regalo para ti. Gratis y sin regateo.',
        'Tu regalo está en la caja. Le he puesto la balanza encima.',
        'Ven a por tu regalo, que si pasa mucho tiempo me va a dar pena dártelo.',
        'El regalo está listo. Llévatelo cuando pases por aquí.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya estás aquí. Acabo de limpiar la balanza. Mira cómo brilla.',
        'Buen tiempo. Las ventas… van tirando. Ja.',
        '¿Alguna vez te has pesado? …Es broma.',
        'Me pilló la lluvia por el camino. Me refugié bajo un árbol con la balanza.',
        '¿Te interesa esto? Sin prisa, míralo bien primero.',
        'Siéntate. Tengo té, aunque está frío.',
        'Ayer me quisieron colocar una pesa falsa en un trueque. Mandé al tipo a paseo.',
        'Llevo diez años con esta balanza. Es más precisa que yo.',
        '¿Qué quieres saber? Te cuento lo que sepa.',
        'Ja, otra vez por aquí. ¿Me echabas de menos a mí o a mi mercancía?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Habrá que pesarlo… Es broma. Gracias.',
        'Buen regalo. Gracias.',
        'Anda, no suelen regalarme nada. Hasta la balanza se ha quedado parada.',
        'Gracias. Al fondo de la caja. No se vende.',
        'Bien elegido. Tienes ojo para el comercio.',
        'Me lo quedo. La próxima vez te tendré el té caliente.',
        'Gracias. …Esta vez va en serio.',
        'Así voy a deberte un favor. De acuerdo, queda apuntado.',
        'Nada mal. El peso justo.',
        'Gracias. Lo guardaré y me lo llevaré de viaje.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ja… Esto, ¿de dónde lo has sacado?',
        'Llevaba años buscándolo. Lo encontraste a la primera.',
        'Normalmente tengo labia. Hoy no me sale nada.',
        'Voy a pesarlo… Mejor no. Me da pena soltarlo.',
        'Gracias. …Necesito un momento.',
        'Pensaba buscarlo en mi próximo viaje al sur.',
        '¿Te acordabas de lo que dije de pasada?',
        'Bien, bien. Hoy te invito a vino.',
        'Lo voy a colgar junto a la balanza para verlo todos los días.',
        'Vale, esta vez has ganado. No me queda nada que decir.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está en la caja. Ven a por él.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Sujétalo bien. Pesa lo suyo.',
    },
  },
};

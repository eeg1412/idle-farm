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
      returnPrompts: ['Regalo listo. Recógelo.', 'Regalo pendiente. Recogida habilitada.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Robot Espiga en línea. Puesto atendido.',
        'Datos del puesto cargados. Espiga en espera.',
        'Turno nocturno en marcha. A la espera de instrucciones.',
        'Canal de interacción operativo. Indica una acción.',
        'Turno nocturno activo. Asignación de tareas disponible.',
        'Registros del puesto recibidos. Selecciona una tarea.',
        'Puesto confirmado. Módulo de guía en espera.',
        'Espiga responde. Indica en qué necesitas ayuda.',
        'Entrada habilitada. Emite una orden.',
        'Terminal nocturno activo. Espiga está de guardia.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Regalo recibido. Incorporado al archivo privado. Gracias.',
        'Destinatario confirmado. Espiga ha recibido el regalo.',
        'El módulo emocional registra alegría. Gracias por el regalo.',
        'Artículo recibido. Gracias por el detalle.',
        'Regalo registrado. Respuesta emocional de alegría.',
        'Regalo verificado. Gracias.',
        'Regalo recibido. Espiga añade una entrada al registro emocional.',
        'Espiga confirma la recepción. Gracias por el regalo.',
        'Regalo identificado. Detalle recibido.',
        'Recepción completa. Regalo personal identificado.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Coincide con un deseo. Artículo esperado recibido.',
        'Comprobación completa. Es el artículo que esperaba. Gracias.',
        'Regalo cotejado. Coincide con un deseo de hoy. Gracias.',
        'Coincidencia confirmada. Un deseo cumplido.',
        'Deseo de hoy recibido. Gracias por cumplirlo.',
        'Búsqueda completada. Recibido un artículo de la lista.',
        'Coincidencia. El módulo emocional registra alegría.',
        'Regalo acorde con el deseo. Alegría sostenida.',
        'Artículo deseado recibido. Espiga registra alegría.',
        'Deseo coincidente. Alegría detectada. Gracias.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Regalo listo. Recógelo.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recepción confirmada. Registro actualizado.',
      // 用途：穗序在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Deseo de hoy anotado en archivo privado: {item}.',
        'Registro doméstico actualizado. Artículo deseado hoy: {item}.',
        'Espiga reserva una línea en su lista de deseos: {item}.',
        'El módulo emocional registra grata espera por este artículo: {item}.',
        'Deseo personal activo. Artículo esperado: {item}.',
      ],
      // 用途：合格房屋进入室内时，穗序迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Bienvenido a casa, titular.',
        'Casa lista. Bienvenido.',
        'Interior óptimo. Adelante.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Comida lista. Ven a comer.',
          'Servido. Aún está caliente.',
          'Comida servida, titular.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Té listo. Disfruta en paz.',
          'Bebida servida. Descansa.',
          'Té recién hecho, titular.',
        ],
      },
      // 用途：穗序在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'No hay lámparas en esta sala. La luz diurna basta; instala una antes del ocaso.',
          'Cero luminarias registradas. De día hay buena luz, pero conviene prever la noche.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Iluminación baja. Modo de baja luz activado; conviene encender una lámpara.',
          'Sin luces encendidas al anochecer. Óptica nocturna activada en la sala.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Lámpara encendida. Luz cálida estable; el módulo emocional registra calma.',
          'Iluminación nocturna suave y constante. El confort de la sala es óptimo.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Lluvia detectada tras la ventana. La humedad interior sigue agradable.',
          'Se oye llover desde dentro. El aislamiento y la sequedad son normales.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Impermeable sellado al 100 %. Continúa la ronda del patio bajo la lluvia.',
          'Protección contra la lluvia intacta. Espiga revisa el jardín bajo el agua.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Autocomprobación matinal lista. Luz suave de mañana en toda la casa.',
          'Mañana despejada confirmada. Espiga lista para los cuidados del hogar.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Cielo despejado y buena ventilación. Condiciones ideales para el cuidado.',
          'Luz diurna clara y estable. El módulo emocional registra un día grato.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Atardecer en curso. Preparando ronda vespertina y revisión de lámparas.',
          'Cielo despejado al ocaso. Espiga pasa con suavidad al turno de tarde.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Noche tranquila en el interior. Modo silencioso activo para cuidar el descanso.',
          'Guardia nocturna estable dentro de casa. Todas las lecturas están en calma.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Luciérnagas detectadas en el patio. Reduzco el ruido al andar para no asustarlas.',
          'Brillo de luciérnagas en el jardín. El módulo emocional registra dulce alegría.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Tareas domésticas en curso. Polvo y desorden retirados según horario.',
          'Limpieza verificada. Mantener cada rincón cuidado eleva el bienestar.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Cero muebles detectados. Hay eco, pero las rutas de barrido están 100 % libres.',
          'Sala vacía escaneada. Pese al eco, la eficiencia de limpieza es máxima.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Espiga no duerme, pero sin cama los invitados humanos no tienen dónde descansar.',
          'Camas registradas: cero. A mí me basta el reposo, pero las visitas se cansan.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'No hay inodoro. Espiga no lo necesita, pero las visitas pasarán un apuro.',
          'Falta sanitario. El registro doméstico señala una carencia urgente para humanos.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Espiga recarga energía sin más, pero sin cocina ni mesa no hay dónde comer.',
          'Cocina y mesa: cero. Los invitados humanos no se alimentan con batería.',
        ],
      },
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Regalo verificado. Pendiente de recogida.', 'Regalo listo. Confirma la recogida.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Compás en línea. Terminal sincronizado.',
        'Turno nocturno activo. Diagnóstico normal.',
        'Puesto confirmado. Indica una operación.',
        'Datos del puesto leídos. Terminal en espera.',
        'Canal de control conectado. Da una orden.',
        'Autodiagnóstico normal. Datos del puesto cargados.',
        'Modo nocturno activo. Compás de guardia.',
        'Autodiagnóstico completo. Canal de interacción abierto.',
        'Visita detectada. Panel listo.',
        'Terminal nocturno en línea. En espera de solicitudes.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Artículo recibido. Regalo personal confirmado. Gracias.',
        'Recepción confirmada. Resultado del diagnóstico: …alegría.',
        'Regalo recibido. Respuesta personal de alegría.',
        'Artículo identificado. Compás confirma recepción. Gracias.',
        'Origen confirmado. Gracias por el detalle.',
        'Regalo personal registrado. Gracias por el detalle.',
        'Entrada imprevista detectada. Regalo confirmado. Gracias.',
        'Verificación completada. Regalo recibido.',
        'Recepción completada. Gracias por el regalo.',
        'Recepción confirmada. Gracias por reservarle uno a Compás.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Coincidencia con un deseo. Gracias por el regalo.',
        'Deseo verificado. Gracias por identificarlo con precisión.',
        'Coincidencia total. Una grata desviación de mis previsiones.',
        'Artículo acorde con el deseo. Compás confirma recepción.',
        'Entrega esperada recibida. Comprobación completa.',
        'Este artículo figura en mi lista de deseos. Coincidencia confirmada. Gracias.',
        'Coincidencia completa. El módulo emocional solicita reiterar las gracias.',
        'Coincide con un deseo. Alegría detectada.',
        'Artículo deseado recibido. Coincidencia confirmada. Gracias.',
        'Un deseo cumplido. Compás expresa su gratitud.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Regalo listo. Interfaz de recogida en espera.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recepción confirmada. Registro archivado.',
      // 用途：衡尺在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Parámetro de deseo calibrado. Artículo objetivo hoy: {item}.',
        'Compartimento de riñonera reservado para este artículo: {item}.',
        'El diagnóstico de Compás registra un artículo deseado: {item}.',
        'Deseo diario fijado. Artículo esperado: {item}.',
        'Archivo personal a la espera del siguiente artículo: {item}.',
      ],
      // 用途：合格房屋进入室内时，衡尺迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Bienvenido, titular.',
        'Revisión normal. Adelante.',
        'Interior en orden. Pasa.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Comida en mesa. A comer.',
          'Temp. óptima. Pasa a comer.',
          'Servicio listo, titular.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Té preparado. Ven a tomar.',
          'Temp. ideal. Ven a reponer.',
          'Merienda lista, titular.',
        ],
      },
      // 用途：衡尺在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Escaneo: cero lámparas. Los lux diurnos bastan hoy; instala una antes de noche.',
          'Sin luminarias en esta sala. La luz de día sirve, pero faltará al anochecer.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Lectura de lux bajo mínimo. Sensores nocturnos activos; enciende una luz.',
          'Oscuridad interior confirmada. El diagnóstico recomienda iluminación activa.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Flujo luminoso estable. Lux óptimos y tono interior cálido verificado.',
          'Iluminación nocturna comprobada. Diagnóstico: grata desviación de confort.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Lluvia medida en el cristal. La humedad interior sigue dentro del margen.',
          'Precipitación exterior registrada. Techo y ventanas con vibración cero.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Sellado del impermeable al 100 %. Continúa la inspección bajo la lluvia.',
          'Engranajes estables con lluvia. Compás completa la patrulla del patio.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Autodiagnóstico matinal superado. Cielo despejado y lux en ascenso.',
          'Calibración del alba completa. Todos los sistemas domésticos en norma.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Día despejado confirmado. Ventilación y luz cumplen las especificaciones.',
          'Cero nubes detectadas. Visibilidad óptima para el diagnóstico de mediodía.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Ángulo de ocaso alcanzado. Lista de patrulla nocturna y luces preparada.',
          'Atardecer despejado. Compás calibra sensores para la guardia nocturna.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Turno nocturno interior. Motores en modo silencioso para evitar ruidos.',
          'Sin incidencias en el interior. Vigilancia silenciosa en rango nominal.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Bioluminiscencia en el patio: luciérnagas. Reduzco el ruido de motores.',
          'Vuelo de luciérnagas medido fuera. Vibración amortiguada para no alterarlas.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Rutina de limpieza en marcha. Índice de polvo descendiendo a cero.',
          'Mantenimiento doméstico verificado. Tolerancias de orden dentro de norma.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Muebles: cero. Gran eco acústico, pero pasillos de barrido 100 % despejados.',
          'Interior vacío medido. Reverberación alta, cero obstáculos al limpiar.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Cero camas detectadas. Compás no duerme, pero los humanos exigen descanso.',
          'Falta módulo de sueño. Nota técnica: los invitados no tienen dónde reposar.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Sin inodoro en registro. A Compás no le afecta, pero baja la habitabilidad.',
          'Unidad sanitaria ausente. El diagnóstico prevé incomodidad para las visitas.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Sin fogón ni mesa. Compás usa corriente; los humanos necesitan comida.',
          'Módulos de cocina: cero. Ningún invitado puede cenar por cable.',
        ],
      },
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Oye, no te vayas sin recoger tu regalo!',
        'Ya tengo tu regalo. ¿Empezamos por ahí?',
        '¡Hoy te toca recibir a ti! Ven a por tu regalo.',
        'Cuando acabes, acuérdate de pasar a por tu regalo.',
        'Tu regalo ya está listo. ¡Solo faltas tú!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hola! Si se te junta todo, veamos qué va primero.',
        'Despacio, que quieres contarme tres cosas a la vez.',
        'Bebe un poco de agua y dime qué corre más prisa.',
        'Si coinciden dos encargos, pregunto cuál puede esperar.',
        '¿A ti también te apetece empezar por lo último?',
        '¡No toques esos papeles! Tardaría horas en ordenarlos.',
        '¡Una vez fui tras dos hojas que se llevó el viento!',
        '¿Cambio de planes? Cuéntame y lo organizamos.',
        'Con las prisas, ¡ni yo entiendo mi letra!',
        '¿Sigues con mil cosas? Anda, siéntate un rato.',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Para mí? Creía que traías otro encargo.',
        'Dejo el boli… ¡Ya está! Me quedo con tu regalo.',
        '¡Me has hecho un hueco en tu agenda! Gracias.',
        '¡Me lo quedo! Otra alegría que apuntar hoy.',
        '¡Mil gracias! Esto va al principio de la lista.',
        '¿Qué te iba a decir…? ¡Da igual, mil gracias!',
        '¡Una sorpresa! Si a mí solo me llegan encargos.',
        '¿Lo has elegido tú? ¡Pues gracias de corazón!',
        '¡Te me has adelantado! Ya pensaba qué regalarte.',
        '¡Me lo quedo encantada! Siéntate un rato tú también.',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Justo lo que quería! ¿Lo has buscado para mí?',
        'Espera, espera… ¡Deja que lo vea bien!',
        'Lo tenía al final de la lista, para cuando pudiera…',
        '¡Qué ilusión! Ya ni sé qué tenía previsto para hoy.',
        '¡Hasta te acordaste de mi deseo! Mil gracias.',
        '¡Ay, con la ilusión casi se me olvida darte las gracias!',
        'Hasta me tiemblan las manos… ¡No me mires tanto!',
        'Ya pensaba cuándo ir a buscarlo y mira, ¡me lo traes!',
        'Lo apuntaré para reírme al leerlo de vieja.',
        '¡Te debo una! Devolverte el favor será lo primero.',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te reservo tu regalo. Ven a por él cuando acabes.',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Regalo entregado! Ya puedo tacharlo de mi lista.',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a que me dé el aire, ¡de tanto revisar listas ya veo borroso!',
        '¡Qué fácil sería contar corderos si hicieran cola!',
        'Me gusta ver el trajín. Así sé cuándo hay más lío.',
        'Pondría un banco junto al camino para descansar al acabar.',
        '¿Crees que quienes hacemos los horarios llegamos tarde?',
        'No leas listas al andar. ¡Así me choqué con un árbol!',
        'Que quede entre tú y yo… Llevo dos encargos más en el bolsillo.',
        'Un paseo me despeja y luego organizo mejor el trabajo.',
        '¿A que no adivinas qué puse lo primero hoy? Je, je, ¡no te lo digo!',
        'Con dar una vuelta al patio ya sé quién va liado y quién está libre.',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Envolví los encargos en tres capas de papel encerado. ¡Ni una gota!',
        'Con la lluvia el patio queda en calma y puedo ordenar mis listas.',
        'Rodear charcos lleva su tiempo. Dejemos algo de margen.',
        'Con lluvia doy más tiempo para llegar. ¡Que nadie se caiga!',
        'Con este repiqueteo parece que me meten prisa con los encargos.',
        'Si no llevas paraguas, ponte a cubierto. No hay prisa.',
        'No para de llover. ¿Qué pondré mañana en cabeza de la lista?',
        'Me gotea la visera y tengo que escribir de lado, ¡qué lata!',
        'Tendré toallas a mano por si llegan encargos bajo la lluvia.',
        'Espera a que escampe, que si se mojan las notas no se leen.',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Siempre saco tiempo para pedir un deseo! Hoy me tienta… {item}.',
        '¿Adivinas qué apunté al final de la lista? {item}.',
        'Mi lista de deseos: {item}. ¡Qué ganas de ponerme con las demás!',
        'Me haría ilusión recibir {item}. ¡No es un encargo!',
        '¡Me toca pedir un deseo! A ver… Me gustaría recibir {item}.',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tengo tu regalo listo. Pásate cuando puedas.',
        'Oye, una cosilla personal: hoy ya puedes recoger tu regalo.',
        'Hoy puedes venir a por tu regalo cuando quieras.',
        'Tengo en la agenda darte tu regalo hoy. ¿Tienes un minuto?',
        'Gracias por tu regalo. Acepta el mío, por favor.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hola. ¿Vienes por un encargo o pasabas por aquí?',
        'Un momento, termino esta línea… Ya está, dime.',
        'Si quedamos para mañana, siempre pregunto a qué hora.',
        'Se ha corrido la tinta. Mejor lo paso a limpio.',
        'Revisé tres veces lo de ayer. Era una errata mía…',
        'Cuando dices «eso», ¿me lo puedes señalar?',
        'Siéntate. Fuera del trabajo no soy tan serio.',
        'Se me acaba la tinta… ¿Te sobra un boli?',
        'Al final de cada lista pongo aún más cuidado.',
        'Repaso los cambios para que todo cuadre.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Es para mí? Un momento, que cierre el libro.',
        'Gracias. ¿Anoto la fecha? Vaya manía la mía…',
        'Recibido… Perdona, quería decir muchas gracias.',
        'Gracias. Quiero anotar tu detalle con fecha y todo.',
        'Esto va en mi diario, no en las cuentas de la finca.',
        '¿Me ves muy formal? En realidad estoy encantado.',
        'Gracias. Aunque no lo anote, recordaré este día.',
        'Creí que venías a cambiar un encargo. ¡Qué sorpresa!',
        'Ya lo tengo. Gracias por elegirlo para mí.',
        'Gracias por venir. No olvidaré el detalle.',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Lo he repasado de memoria. ¡Es justo lo que quería!',
        '¿Tú… recuerdas tan bien lo que deseaba?',
        'Un momento, que lo vea bien… Sí, es lo que deseaba.',
        'Lo apunté detrás del bloc y lo taché por vergüenza.',
        'Pocas veces me faltan las palabras… Gracias de corazón.',
        'Qué apuro… Has recordado mi deseo al detalle.',
        'Ya puedo tacharlo de mi lista de la compra.',
        '¿Y mi boli? Con la emoción, ya ni sé dónde lo dejé.',
        'Me faltan las palabras… Por dentro no paro de darte las gracias.',
        'Doblaré la esquina de esta página como recuerdo.',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ya tengo tu regalo. Pasa a recogerlo cuando puedas.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Me tranquiliza saber que mi regalo ya está en tus manos.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Anoto el tiempo, hasta cuántas veces cambia al día.',
        'Antes de salir cerré el libro de cuentas. Hay que desconectar.',
        '¿Cuánto se tarda en rodear la finca? Quiero cronometrarlo.',
        'Me da gusto ver los surcos, cuanto más rectos, mejor.',
        '¿Anoto también los pasos del paseo? Mmm… eso me lo salto.',
        'Al pasear aprovecho para repasar mentalmente el día.',
        '¿También sales a despejarte? Qué bien, ¿vamos un tramo juntos?',
        'Tengo la manía de contar las cajas si están bien apiladas.',
        'Busco una piedra lisa para sentarme y apoyar el bloc.',
        'Temía haber olvidado un encargo… Menos mal que ya lo apunté.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Por si cala, me he abrochado el chubasquero hasta el último botón.',
        'Bajo el chubasquero, el libro va contra el pecho, a salvo del agua.',
        'Con la humedad se corre la tinta. Hoy escribiré a lápiz.',
        'Con la lluvia se resbala. Es más seguro rodear los charcos.',
        '¿A qué hora empezó a llover? Quisiera anotarlo también.',
        'Si la lluvia emborrona la letra, ni yo podré copiarla.',
        'Con el ruido de la lluvia siempre confirmo dos veces la hora.',
        'Prefiero el chubasquero al paraguas. Me deja las manos libres.',
        'El reflejo tiembla en los charcos. Siempre me paro a mirarlo.',
        'Aunque llueva, quiero dar mi vuelta al patio como de costumbre.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Un favor personal… Me haría ilusión algo de mi lista: {item}.',
        '¿Lees la letra pequeña al dorso del bloc? Puse {item}.',
        'Dejemos el trabajo un momento. He pensado en pedir {item}.',
        'Si te viene bien, ¿podrías buscar {item}?',
        '¿Se lee bien mi lista de deseos? Apunté esto: {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera, por favor. Quisiera darte tu regalo en mano.',
        'Te he preparado un regalo. Acéptalo, por favor.',
        'Hoy me toca regalarte algo. Pasa cuando tengas un rato.',
        'No he olvidado tu detalle. Ahora me toca a mí.',
        'Ven a tomar un té y de paso te llevas tu regalo.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pasa, por favor. Si te pesan los pies, descansa.',
        'Ay, otra vez se me han enredado las llaves… Un momento.',
        'El chico nuevo es algo tímido, pero trabaja muy bien.',
        'Con una cinta en el álbum enseguida doy con la página.',
        '¿Has comido? Aún hay sopa caliente en la cocina.',
        'Si alguien se siente mal, le pido que descanse.',
        'Siéntate, por favor. Acabo de preparar té.',
        'Cuesta abrir la puerta del este. Haré que la arreglen.',
        '¡Qué buena cara traes! ¿Te ha pasado algo bonito?',
        '¿Prefieres el sol o la lluvia? Yo adoro la lluvia.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Gracias. Deja que lo coja con las dos manos.',
        '¡Qué detalle tan bonito! Me gusta muchísimo.',
        'Siempre hago yo los regalos. Ahora hasta me da apuro.',
        'Ya me alegra el cariño con que me lo has elegido.',
        'Muchas gracias. Siempre recordaré este detalle.',
        '¡Ay, de la alegría casi se me caen las llaves!',
        '¡Qué detalle! Hablaré maravillas de ti al equipo.',
        'Me encanta tu regalo. ¡Qué buen gusto tienes!',
        'Gracias por pensar en mí. ¿Un té antes de irte?',
        'Lo acepto, pero otro día basta con venir a charlar.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ay… Justo lo que deseaba. Gracias por tomarte la molestia.',
        'Perdona, ¡con la alegría se me olvidaba darte las gracias!',
        '¡Qué ilusión que te hayas tomado tantas molestias por mí!',
        'Un momento, por favor. Quiero sentarme a verlo bien.',
        '¿Cómo te lo agradezco? Ay… Me has visto sonrojarme.',
        'Tal como lo imaginé… O mejor aún, ahora que lo veo.',
        'Y yo que pensaba elegirlo al acabar la faena…',
        'Lo anotaré en mi diario para revivir esta alegría.',
        'Me da apuro… Hasta recuerdas mis pequeños deseos.',
        '¡Qué día tan bonito! Muchas gracias de corazón.',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo listo desde hace rato, pásate cuando puedas.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya te he dado mi regalo. Llévalo con cuidado, ¿sí?',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Doy una vuelta a ver cómo va todo y si hace falta ayuda.',
        'Con flores en mi mesa, ¡qué bien olería al mirar el álbum!',
        'Me oyen venir de lejos por el tintineo de las llaves.',
        'Cuando hay mucho trabajo, les recuerdo a todos que beban agua.',
        'Descansa si lo necesitas. Cuídate como cuidas de los demás.',
        'En el álbum, el patio aún es tal y como era cuando llegaste.',
        'Me da tanta paz oír a todos charlar y reír…',
        'Vamos despacio. Cada rincón de la finca merece una mirada.',
        'La puerta del almacén chirría. Ya he anotado echarle aceite.',
        'Un día que haga bueno, ¿sacamos la mesa y comemos en el patio?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'De niña ya me encantaba la lluvia. Solo oírla me relaja.',
        'Mi viejo impermeable cala por los puños, pero aún aguanta.',
        'Si alguien se moja, lo primero es darle ropa seca.',
        'La lluvia en el tejado del almacén suena mejor que la música.',
        'Resbalan las losas. Agárrate… Ay, mejor te sujeto yo.',
        'Quien trabaje fuera con esta lluvia debe mirar dónde pisa.',
        'Si llueve, hago caldo de jengibre para quien llegue con frío.',
        'La lluvia oscurece la finca. Parece un dibujo a tinta del álbum.',
        'Con un cubo bajo el alero tendría agua para las flores.',
        'No te mojes más, busca un buen alero donde cobijarte.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Reúno las hojas para abonar el campo. Todo se aprovecha.',
          'Con el patio bien barrido, da gusto salir cada mañana.',
          'Barro desde el borde hacia dentro para dejar paso.',
          'Esta escoba nueva barre de maravilla. ¡Qué suave va!',
          'Un pasito atrás, por favor, que te mancho los zapatos.',
          'Un patio bien barrido cada día dice mucho de quien lo cuida.',
          'Al coger la escoba recuerdo mis primeros días en la finca.',
          'Todos se ofrecen a barrer, pero a mí me relaja hacerlo.',
          'Con el camino limpio da gusto venir de visita.',
          'Cuando acabe este tramo, ¿entramos a tomar un té?',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Me da un poco de apuro… Me gustaría algo de esta lista: {item}.',
        'Si tienes tiempo, ¿podrías buscarme {item}?',
        'He anotado mis deseos en el álbum. Mira… {item}.',
        'Suelo pensar en los demás. Hoy pido para mí… {item}.',
        'Algo de mi lista me haría muy feliz: {item}.',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Oye, acuérdate de recoger tu regalo hoy!',
        '¡No te vayas! Mira qué regalo te he preparado.',
        '¡Ven! ¿A que no adivinas qué regalo he elegido para ti?',
        '¡Me sabe mal solo recibir! Acepta mi regalo, anda.',
        '¡Tu regalo está listo! Ven, que quiero saber si te gusta.',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ey! Si abrimos un camino, ¿adónde lo llevarías?',
        'Midiendo a pasos, ¿cuánto crees que fallo en cien?',
        '¿Qué harías con un terreno libre? ¡Tengo ideas!',
        '¡Qué de cosas me contaron ayer los vecinos!',
        '¡Ay, se enrolla el plano! Sujétame esa esquina.',
        '¿En qué andas últimamente? ¡Ponme al día!',
        '¡Tengo una idea genial! Óyela antes de decir que no.',
        '¡Un trazo en el plano y acabé sin piernas de medirlo!',
        '¡Justo a tiempo! ¿Me sentaría bien un cambio de ropa?',
        '¿Y si curvamos el camino para disfrutar de las vistas?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿De verdad es para mí? ¡Pues me lo quedo!',
        '¡Te acuerdas de mí y encima me das una sorpresa!',
        '¡Gracias! Hoy le cuento a todo el mundo tu detalle.',
        '¡Qué acierto! En serio, hay que aplaudir ese buen ojo.',
        'Iba a enseñarte un plano y te adelantas con un regalo.',
        '¡Qué ojo! Ya decía yo que nos entendemos a la primera.',
        '¿Has venido a propósito? ¡Lo acepto encantado!',
        '¡Qué regalazo! Se te da bien elegir, ¿eh?',
        '¡Gracias! La próxima ronda la pago yo y punto.',
        '¡Hasta me he olvidado del plano! Gracias.',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Te acordaste de mi deseo! Eso sí que es amistad.',
        '¡Llevaba siglos deseándolo! ¡Qué rapidez!',
        'A ver de cerca… ¡Sí, justo lo que quería!',
        '¡Menuda sorpresa! Ya ni sé qué iba a decirte.',
        '¡Te debo una buena! Apúntamela, ¿eh?',
        'Iba a elegirlo en un rato libre y te me has adelantado.',
        '¡Lo has encontrado! Ya tengo de qué presumir.',
        'Un segundo, quiero recordar esto… ¡Mil gracias!',
        '¡Hoy voy a presumir de lo bien que me conoces!',
        'En regalos ganas tú. ¡Pero midiendo terrenos mando yo!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tengo tu regalo. ¡Ven a ver qué ojo tengo!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Qué te parece mi regalo? ¿A que he elegido bien?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Tú también de paseo! Justo se me ha ocurrido algo.',
        '¿Campos en fila o en círculo? ¡Yo voto en fila!',
        'En serio, ¿qué tal un toldo a la entrada de la mina?',
        'Si le pidiera ideas a un cordero, ¡pediría más pasto!',
        'Medí el patio otra vez y hoy me salen tres pasos de más.',
        '¿Has visto nubes con forma de mapa? ¡Casi dibujo una!',
        '¡Charlemos! Las mejores ideas salen dando un paseo.',
        'Junto al almacén dejaría paso para dos carros de frente.',
        'Con bancos junto al camino, ¿saldría más gente a pasear?',
        'A ver, ¿desde dónde dibujarías la finca entera?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Salgo con lluvia para ver si desaguan bien las zanjas!',
        'Creo que esta talla me va grande. ¡Parezco una vela!',
        '¡Casi piso un charco! No te apures, el plano está a salvo.',
        '¡Qué rabia! No puedo medir nada y se me mojan los planos.',
        '¡Con lluvia se ve dónde poner grava para evitar charcos!',
        '¿Qué suena más, mi voz o la lluvia? ¡Dime la verdad!',
        '¡Día de lluvia, té y una buena charla sobre la finca!',
        '¿Serviría un mapa de rutas para no mojarse los pies?',
        'Se me cae la capucha. ¿Me la colocas un segundo?',
        'Cuando escampe, el patio parecerá un plano recién trazado.',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          '¡Barrer tiene su ciencia! A favor del viento cuesta la mitad.',
          'Si alguna losa sobresale, ¡barriendo la veo seguro!',
          '¡Se me ha ocurrido un planazo barriendo! ¿Te cuento?',
          '¡Recién barrido y ya me da pena que pisen el camino!',
          'Las hojas me dicen por dónde sopla el viento. ¡Útil al dibujar!',
          '¡Con el suelo barrido se ven mejor las marcas al medir!',
          '¿Me ayudas? ¡A ver quién barre más rápido y mejor!',
          'Barrer el patio cansa más que dibujar un mapa entero.',
          'Si las hojas se juntan en un rincón, ¡ahí no da el viento!',
          'Deja que acabe este tramo y te enseño el plano de anoche.',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'En serio te lo digo, ¡hoy no me quito de la cabeza {item}!',
        '¿A que no aciertas lo que quiero? ¡{item}!',
        'Aconséjame tú. ¿Qué tal si apunto {item}?',
        '¡Pensando en {item} casi pierdo la cuenta de los pasos!',
        '¡Oído al dato! Hoy he pensado en pedir {item}.',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Espera, no te vayas sin tu regalo!',
        '¡Ven, ven! ¡Me muero de ganas de darte tu regalo!',
        '¡Mi corderito y yo te esperamos con tu regalo!',
        '¡Hoy regalo yo! No me digas que no, ¡anda!',
        '¡Yo cojo al corderito y tú el regalo! Je, je.',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hola! ¡Mira qué bueno es el corderito en mis brazos!',
        'Háblale bajito al corderito, que no se asuste.',
        '¡Je, je! Sé cuándo bala porque tiene hambre.',
        '¿Dónde crees que se me pega la hierba? ¡En el pelo!',
        'Acaricia al corderito por el lomo… ¡Así, muy suave!',
        '¿Cómo llamarías a dos corderitos idénticos?',
        '¡Mi delantal! Al corderito le encanta morder las puntas.',
        '¿Corderitos o terneros? ¡No vale decir los dos!',
        '¡Si te bala el corderito, es que te saluda!',
        '¡Una vez di mil vueltas tras un pollito y se me escapó!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Voy a presumir delante del corderito!',
        '¡Mil gracias! ¡Mira, corderito, un regalo!',
        'Je, je… ¡No puedo disimular la sonrisa!',
        '¡Un regalo y el corderito! ¡Ojalá tuviera cuatro manos!',
        '¡Qué sorpresa! ¿Cómo se te ocurrió regalarme esto?',
        'Estaba algo chafada, ¡pero me has animado un montón!',
        '¡Gracias! En cuanto engorde el corderito, te lo enseño.',
        '¡Ay, con la emoción casi se me olvida darte las gracias!',
        '¡Se lo voy a contar a mi corderito una y otra vez!',
        '¡Me lo quedo! ¡Qué día tan redondo!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Aaah! ¡Es justo lo que yo quería!',
        '¿Cómo lo elegiste? ¡Cuéntame, que quiero aprender!',
        '¡Ay, que voy a llorar y me está mirando el corderito!',
        '¿Te acordaste hasta de mi deseo? ¡Eres un sol!',
        '¡Deja que dé un par de saltitos! Ya… ¡Mil gracias!',
        '¡Mira, corderito! ¡Se me ha cumplido el deseo!',
        '¿Un abrazo? Si te da corte, ¡abrazo al corderito!',
        '¡Madre mía! ¡Me voy a reír hasta en sueños!',
        '¡Creía que tendría que esperar muchísimo! ¡Gracias!',
        '¡Es el mejor regalo del año, sin duda!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tengo un regalo para ti! ¿Vienes a por él?',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Dime, dime! ¿Te gusta el regalo que te he dado?',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡He llevado en brazos a corderitos que se cansan en dos pasos!',
        'A las nubes redondas les dibujaría cuernos de cordero.',
        'Todas mis ovejitas tienen nombre. ¿Te los cuento? ¡Son muchos!',
        '¿Cómo pedirán comida los pececitos? ¡No irán a balar!',
        'Mi corderito elegiría el camino con la hierba más tierna.',
        '¡Qué cosquillas me hace el corderito al lamerme la mano!',
        '¡Me encanta el olor a hierba! ¡Me entran ganas de revolcarme!',
        '¡Qué mono estaría mi corderito con un trébol en la oreja!',
        '¿Se asustará el corderito con el traqueteo de la vagoneta?',
        '¿Vienes a ver los corderitos? ¡Te enseño a cepillarlos!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve! ¡Qué ganas de oír la lluvia abrazada al corderito!',
        '¿Me reconocerá mi corderito con el impermeable?',
        '¡He pisado un charco! ¡Cómo salpica! ¡Voy a por otro!',
        'Si truena, ¡abrazaré al corderito para que no se asuste!',
        '¡Qué gracioso suena el repiqueteo de la lluvia en la capucha!',
        '¿Sin impermeable? ¡Ponte a cubierto, que te empapas!',
        '¡La lana mojada pesa un montón! Le buscaré refugio al corderito.',
        '¿Notas cómo cambia el olor de la hierba cuando llueve?',
        '¿Querrán salir del cobertizo los corderitos a saltar charcos?',
        '¿Saldrá el arcoíris? ¡Sacaré al corderito en brazos a verlo!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer, a comer! ¡Despacio y sin empujar!',
          '¡Comed despacio, que voy a echar más!',
          '¡A ver esa carita al acabar! Que no se te llene de hierba.',
          '¡Al peque no le dejan sitio! Echaré otro puñado al lado.',
          '¡Hay que repartir bien o se lo zampan todo los más grandes!',
          '¿Echas un puñado? ¡Abre la mano así y suéltalo suavecito!',
          '¡Qué calma da oírles masticar! Me pasaría el día escuchando.',
          '¡Al acabar balan para dar las gracias! ¡Hablo ovejuno!',
          '¡Comed bien, peques, que así creceréis fuertes!',
          'Si me queda pienso en la mano, me la lamen. ¡Qué cosquillas!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Hoy me muero de ganas de que me regalen {item}!',
        '¡Hasta mi corderito se sabe mi lista de deseos! Mira: {item}.',
        '¡Con algo de mi lista doy tres vueltas de alegría! Mira… {item}.',
        '¡Voy a pedir un deseo! A ver, a ver… ¡{item}!',
        'Je, je, te cuento un secretito: hoy estoy deseando tener {item}.',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Te guardo un regalo. Pásate hoy si te pilla de camino.',
        'Tengo tu regalo listo. Acuérdate de venir hoy.',
        'Oye, ¿no has recogido tu regalo? Aquí sigue.',
        'Gracias por tu detalle. Me toca a mí, ven a por el tuyo.',
        'Ya tengo tu regalo. Cuando vengas, dame una voz.',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! Siéntate, que la paja está blandita.',
        'Ver cómo vacían el comedero me abre el apetito.',
        '¿Me sujetas la puerta? Se ha aflojado la bisagra.',
        'Si aprieta el sol, el ganado busca la sombra. Y yo.',
        '¿Has comido? Coge una patata asada, aún está caliente.',
        'Trencé yo esta rienda. Toca, ¿a que es suave?',
        '¿Oyes cómo gruñen de gusto al cepillarles el lomo?',
        'Sin prisas. Cuéntame lo que quieras, que hay tiempo.',
        'Si llueve de noche me levanto a mirar si hay goteras.',
        'Hay ovejas que prefieren su rincón. Qué tercas son…',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Me has traído algo? ¡Pero si hay confianza!',
        'Gracias. Se me da mejor echar pienso que recibir regalos.',
        '¡Esto sí que es cosa buena! Gracias por el detalle.',
        'No soy de discursos, pero por dentro estoy encantado.',
        'Si me pongo a tararear, ¡hasta la vaca querrá saber por qué!',
        'Qué gusto que se acuerden de uno. Gracias de veras.',
        'Anda, si yo solo cuido al ganado… ¿Tanto gasto por mí?',
        'Me lo quedo. A la próxima te hinchas a patatas asadas.',
        '¡Qué buen regalo! Me gusta de verdad.',
        'Muchas gracias. Arrima un taburete y descansa.',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ja, ja! Esto sí que es un regalo a mi medida.',
        '¡Anda! ¡Has encontrado justo lo que buscaba!',
        '¡Si hasta te has acordado de mi pequeño capricho!',
        'Mira qué sonrisa me has sacado. ¡Hoy tengo suerte!',
        'Y yo pensando cuándo ir al mercado. ¡Viaje que me ahorro!',
        '¡La próxima vez que vaya a darles de comer iré cantando!',
        '¡Una amistad como la tuya vale su peso en oro!',
        '¡Estoy más feliz que una vaca con hierba tierna!',
        'No se me dan las palabras, pero qué a gusto me dejas.',
        'Me has quitado una espinita. Gracias de corazón.',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te guardo tu regalo aquí. Pasa hoy cuando puedas.',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Llevas bien el regalo? Sin prisa, mira dónde pisas.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Me gusta pasear sin prisa al sol. ¿Y a ti?',
        'Doy la vuelta al patio al paso del ganado, con calma.',
        '¡Qué bien viven las ovejas! Comen, beben y a tumbarse.',
        'Trenzando una rienda a la sombra se me pasa medio día.',
        'Sin prisas. Vamos despacio y charlamos un rato.',
        'Con un canto redondo sujeto la cuerda al trenzar y no resbala.',
        'Corto hierba tierna. Tampoco al ganado le van los tallos duros.',
        'El olor a heno invita a echar una cabezada junto al pajar.',
        'El ganado alza las orejas al oír la vagoneta. Luego se acostumbra.',
        '¿Te pesan las piernas? Vamos a descansar un poco.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Ya llueve. Hay que dejar un sitio seco para el ganado.',
        'Me tira un poco el impermeable, pero el año pasado me sirvió.',
        'Algo bueno tiene la lluvia. Empapa la tierra y crece el pasto.',
        'Repasé las tejas hace un par de días. Así no entra agua.',
        '¿Tú también paseas con lluvia? Ja, ja, pensamos igual.',
        'Ve despacio. El barro resbala y caerse tiene poca gracia.',
        'El soniquete de la lluvia me da sueño… Luego echo una siesta.',
        'Cuando llueve, procuro que el ganado duerma sobre paja seca.',
        'Al volver al cobertizo te aso una patata para entrar en calor.',
        'Ver los círculos que hacen las gotas en los charcos me da paz.',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'A comer, sin atragantarse, que hay forraje de sobra.',
          'Echo este puñado más allá, para los que comen aparte.',
          'Qué tranquilidad me da oír al ganado masticar la hierba.',
          'A la hora de comer me fijo bien, por si alguno come menos.',
          'Hay glotones que con la panza llena aún piden otro bocado.',
          '¿Echas un puñado? Sin prisa, suelta la muñeca y lánzalo suave.',
          '¡Ja, ja! De verlos comer con tantas ganas me entra hambre.',
          'Sin empujar, que hay para todos.',
          'Con un buen descanso tras la comida se queda el ganado en la gloria.',
          'Si hace viento, echo el pienso a favor o me entra en los ojos.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pensaba yo… Qué gusto si hoy me cae algo de la lista: {item}.',
        'Si hoy te pilla de paso, mira a ver si ves {item}.',
        'Hablando de {item}… Solo pensarlo ya me alegra.',
        '¡Ja, ja! Trenzaba una rienda y pensaba en {item}.',
        '¿Hablamos de deseos? A mí me haría ilusión recibir {item}.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Te he preparado un regalo. Recuerda pasar hoy.',
        'Tu regalo está listo. ¿Charlamos de flores al recogerlo?',
        'Me toca regalarte algo. Ven a ver si te gusta.',
        'Te guardo tu regalo aquí. Pásate hoy si puedes.',
        'Me tomé mi tiempo para elegirlo. Ven a ver tu regalo.',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hola. Ojo al andar, es fácil pisar los brotes.',
        'Qué bonito ver abrirse las hojitas de un día para otro.',
        'Si aún hay rocío, es fácil mojarse los zapatos.',
        'Si una hilera se rezaga, toco la tierra por si está seca.',
        'Si amarillean las puntas, me fijo bien para ver por qué.',
        'Me gusta ver los brotes tan erguidos al sol.',
        '¿Has visto germinar una semilla? Asoma una raíz blanca.',
        'Si veo mellas en las hojas, busco bichitos.',
        'Cuento los brotes dos veces para que no se me escape ninguno.',
        '¿Te gusta el susurro del viento entre el trigo?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Espera, tengo las manos llenas de tierra.',
        'Gracias… Me encantan estas sorpresas.',
        'Lo veré luego con las manos limpias para no mancharlo.',
        'Tu regalo es como descubrir una flor recién abierta.',
        'Qué bien que te acuerdes de mí con tanto lío. Gracias.',
        'Has acertado de pleno. ¿Te llevó tiempo elegirlo?',
        'Lo acepto. Esta alegría me va a durar mucho tiempo.',
        'Ay… Tanta alegría me deja sin palabras. Gracias.',
        'Esperaba un día como otro cualquiera y mira qué sorpresa.',
        'Me alegra tanto que saques un ratito para verme…',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es eso… Lo he reconocido enseguida. ¡Qué alegría!',
        'Hasta has querido cumplir ese pequeño deseo mío…',
        'Deja que lo vea de cerca… ¡Es justo lo que deseaba!',
        'Solo de imaginar que lo recibía ya sonreía a escondidas.',
        'No sé cómo darte las gracias… Se me saltan las lágrimas.',
        'Qué calorcito se siente al cumplirse un deseo…',
        '¡Qué alegría! Como cuando por fin brota una semilla.',
        'Gracias. Hoy será mi día más feliz de la temporada.',
        'Y yo que pensaba ir a buscarlo al acabar el trabajo…',
        'Me gusta tanto que hasta me late más deprisa el corazón.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. Acuérdate de venir hoy.',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Qué bien que hayas aceptado mi regalo. Ojalá te guste.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Junto al campo siempre me paro a ver si hay brotes nuevos.',
        '¿Notas cómo el viento suena distinto en espigas y hojas?',
        'Al andar me fijo en los tonos de la tierra. ¡Cuántos hay!',
        'Se me posó una mariquita en la manga y me dio pena espantarla.',
        'Con una nube fina, la luz parece un velo sobre las hojas.',
        'Me pasaría horas mirando el musgo. De cerca parece un bosque.',
        'Vamos despacio. Quizá haya florecillas junto al camino.',
        'Miro el envés de las hojas por si hay huevos de insectos.',
        'Me preguntaba… Si tuvieras terreno libre, ¿qué plantarías?',
        '¿También te gusta pasear despacio por el patio? Da tanta paz…',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve… Si cala la tierra, los brotes podrán beber a gusto.',
        'Se me cae la capucha sobre los ojos. Apenas veo el campo.',
        'Escucha… La lluvia suena distinta en las hojas y en la tierra.',
        'Me inquietan las zonas bajas. Se pueden encharcar las raíces.',
        'Tras una buena lluvia siempre espero ver asomar nuevos brotes.',
        'Ay… El barro me caló los zapatos, pero la tierra lo agradece.',
        'Con lluvia a veces salen las lombrices. Cuidado al pisar.',
        'Con una lluvia suave, el agua va calando hasta las raíces.',
        'Me encanta ese verde brillante de las hojas recién lavadas.',
        'Con lluvia el campo huele un poco a tierra recién labrada.',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Riego despacio al pie de la planta sin mojar las hojas tiernas.',
          'Inclino la regadera un poco para que el agua vaya calando.',
          'Antes de regar toco la tierra. Donde se seca antes, vigilo más.',
          'Me gusta ver las hojas mustias levantarse después del riego.',
          '¿Cuánto cunde una regadera? Depende de lo seca que esté la tierra.',
          '¿Oyes? Parece que la regadera charla con los brotes.',
          'Para oír cómo se filtra el agua hay que agacharse.',
          '¿Hojas mustias? Toco la tierra y solo riego más si está seca.',
          '¿Pruebas? Baja la boquilla para que no se doblen los brotes.',
          'Me gusta ver cómo se oscurece la tierra al absorber el agua.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoy me haría ilusión algo de esta lista… {item}.',
        'Lo pensé un buen rato junto al surco. Sí, quiero {item}.',
        'Espero {item} como quien espera ver abrirse una flor.',
        'No te rías… Llevo días pensando en {item}.',
        'Los brotes esperan la lluvia. Y yo… {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está listo. Acuérdate de venir hoy.',
        'Te he guardado un regalo. No te olvides hoy, ¿eh?',
        'Si hoy pasas, coge tu regalo. Así ahorras un viaje.',
        '¿Cómo voy a recibir sin dar nada? ¡Toma tu regalo!',
        'Tu regalo lleva rato listo. Ven cuando puedas.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ojo al pisar! Sería una pena estropear los brotes.',
        'Se aflojó la azada. Con dos vueltas de cuerda aún tira.',
        'Se me cayeron semillas a la zanja. ¡Y lo que tardé en recogerlas!',
        '¿Cesta nueva? ¡Qué gasto! La vieja remendada dura tres años.',
        'En cuanto se me descose el puño lo coso, o va a más.',
        'Guardé estas semillas el año pasado. ¡Qué fuertes!',
        'Siéntate. ¿Vienes por algo o echamos un rato de charla?',
        '¿Tirar trapos? Lavados sirven para limpiar la azada.',
        'Guardo las semillas dentro. Así no corro si llueve.',
        '¡Ni una miga tiro, con lo que cuesta cultivar el grano!',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¿No habrás gastado mucho? Me lo quedo.',
        '¡Anda, si te acuerdas de mí! Muchas gracias.',
        'Cuido lo que tengo, y tu regalo con más razón.',
        'Con lo que te ha costado elegirlo, ¿cómo voy a malgastarlo?',
        '¡Si no desperdicio ni una semilla, menos tu regalo!',
        '¿Para qué te molestas? Eso digo, pero me alegra.',
        '¡Qué buen regalo! Me lo quedo.',
        'No soy de halagos, pero te agradezco el detalle.',
        '¡Qué ojo tienes! Ni yo en el mercado elijo tan bien.',
        'Lo acepto. Cuando quieras semillas, te las elijo yo.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Lo vi en el mercado y no me animé a soltar el dinero.',
        '¡Anda, justo lo que quería! Mereció la pena esperar.',
        '¡Qué bueno! Mil gracias, no lo olvido.',
        '¡Yo aún haciendo cuentas y vas tú y me lo traes!',
        '¿No habrás gastado de más? Me sabría mal.',
        'Yo pendiente de ahorrar y tú de mi deseo…',
        'Llevaba días sin atreverme a comprarlo. ¡Gracias!',
        'Je, je… Hoy me has dado una alegría de verdad.',
        'Por fin me quito esa espinita. Gracias de veras.',
        '¡No pienso desperdiciar un regalo tan de mi gusto!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te guardo el regalo aquí. Pásate cuando puedas.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Llevas mi regalo! Que no se te pierda por el camino.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Al andar miro al suelo. ¿Y si se ha caído alguna semilla?',
        'Uso los ladrillos enteros de apoyo y los rotos para el camino.',
        'Aprovecho hasta el estiércol de oveja. ¡Es un abono de lujo!',
        'Las hierbas del estanque también sirven de abono. ¡Qué ahorro!',
        'Con sol y una brisa da gusto poner semillas a secar.',
        '¡No tires la cuerda corta! Viene de perlas para atar la valla.',
        '¿Tirar las piedras a la zanja? ¡Si sirven para tapar baches!',
        'Voy pensando… ¿En qué rincón cabría otro surco?',
        'Me ato los cordones enseguida, que comprar otros cuesta dinero.',
        'Cuando hace sol, seco las semillas en una estera vieja.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Qué bien viene la lluvia! Hoy riega el cielo y yo descanso.',
        'Me cosí el impermeable con un saco. Feo, pero no cala.',
        'Con lluvia guardo las semillas dentro. Que no cojan humedad.',
        'Los cubos bajo el alero nos ahorran agua del pozo para mañana.',
        'Si la lluvia me impide labrar, reparo las azadas viejas.',
        'Si cala bien, me ahorro acarrear agua para regar.',
        'Ojo con el barro, que lavar zapatos gasta agua.',
        '¡Que no se atasque la acequia! Qué pena inundar los brotes.',
        'Si no llevas impermeable, cúbrete con una lona. No te empapes.',
        'Tras la lluvia labro cuando la tierra ya no se pega a la azada.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'El agua va a la raíz. Aquí no se malgasta ni una gota.',
          'Aunque el agua del pozo sea gratis, hay que ahorrarla.',
          'Si la tierra se oscurece, paro. No voy a gastar el agua en un sitio.',
          'Mido el agua al regar. Si me paso, se pudren las raíces.',
          'Con cera de abeja tapé la fuga. ¡Regadera como nueva!',
          'Un paso atrás, que salpico y luego toca lavar los zapatos.',
          'Ya que estoy, riego la fila del borde y me ahorro un viaje.',
          '¡Con esos brotes tan fuertes vale la pena madrugar para regar!',
          '¡Ay, unas gotas en el camino! Qué pena desperdiciar agua.',
          'Cuando vacíe esta regadera nos sentamos a respirar.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Si te digo la verdad, llevo tiempo pensando en {item}.',
        'No dejo de pensar en {item}… Pero me duele gastar.',
        'Si hoy te pilla de camino, ¿me buscas {item}?',
        'Le doy mil vueltas y sigo queriendo {item}.',
        '¿Me darías algo que te sobre de esta lista? {item}.',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '…Te he guardado un regalo. Ven a por él.',
        'Tengo un regalo para ti. ¿Te acercas?',
        'Ya tengo tu regalo. Acuérdate de recogerlo hoy.',
        '…Te he preparado un regalo. Quédatelo.',
        'Te esperaba. Aún no te he dado tu regalo.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '…Mmm, ya has venido.',
        '…Antes de entrar, miro si luce la lámpara.',
        'Me quedo tranquila al revisar la galería.',
        '…Me alegra verte.',
        'A veces se oye el agua en la roca, muy bajito.',
        'Ajústate la correa del casco al entrar.',
        'En silencio, hasta las piedras parecen susurrar.',
        'Si necesitas descansar, siéntate. No hay prisa.',
        '…Con la mecha nueva, la lámpara alumbra más.',
        'Si te cae polvo de la mina… usa mi pañuelo.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '…¿Es para mí? Muchas gracias, de verdad.',
        '…Mmm, gracias. Me gusta muchísimo.',
        'Me quedo con el regalo. Gracias.',
        'Te has acordado de mí… Qué bien.',
        '…No olvidaré tu detalle.',
        '…Me gusta mucho lo que has elegido.',
        'Gracias… quiero decir, me hace mucha ilusión.',
        'No te preocupes. Cuidaré de tu regalo.',
        'Me alegra el corazón. Gracias.',
        'Gracias… Otro día te enseño los cristales de la mina.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '…De verdad lo has encontrado.',
        'Es esto… Lo que tanto quería.',
        '…Te acordaste de mi deseo. Gracias.',
        'Llevaba tanto tiempo deseándolo… qué feliz estoy.',
        '…Deja que lo mire un poco más. Me encanta.',
        'Gracias… Me gusta mucho tu regalo.',
        'A ver otra vez… Sí, es lo que quería.',
        'Me gusta más de lo que imaginaba.',
        'Estoy tan contenta que no sé bien qué decir… gracias.',
        '…Esta alegría de hoy me va a durar muchísimo tiempo.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '…Ya tengo tu regalo. Ven a por él.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '…Has aceptado mi regalo. Temía que no te gustase.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '…Me gusta el calorcito del sol.',
        'Me gusta sentir en la cara el aire de fuera.',
        '…Si la vagoneta va firme, me quedo tranquila.',
        'Las olas de lejos me recuerdan al eco en la mina.',
        'Qué monos los corderos cuando ladean la cabeza.',
        '…Un paseo sin prisas despeja mucho.',
        'Al salir a la luz, siempre entrecierro los ojos.',
        'Me gusta ver mecerse las nubes en el agua.',
        '¿De paseo también? …Vamos un rato sin prisa.',
        '…La hierba es más blanda que la piedra. Da gusto pisarla.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '…Ha empezado a llover. Lo oigo muy bien.',
        'La visera del chubasquero no para de soltar gotitas.',
        'Llueve. Me preocupa que se encharque la entrada de la mina.',
        '…Qué bien suena la lluvia. Quiero escucharla un rato.',
        'Cuidado, las losas mojadas resbalan.',
        'Ya le puse la funda a mi lámpara, así no le entra ni una gota.',
        '…Me relaja ver bajar el agua por la cuesta.',
        '…Si no llevas impermeable, ponte a cubierto.',
        '…Con lluvia, sécate las suelas antes de entrar.',
        'Uy… He pisado un charco. Qué fresca está el agua.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '…Hoy me gustaría recibir {item}.',
        'Por cierto, últimamente ando con ganas de {item}.',
        'Con algo de esta lista sería feliz… {item}.',
        '…Lo pensé a la luz del farol. Sigo queriendo {item}.',
        '…Si tienes tiempo, ¿me buscas {item}?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está listo. Acuérdate de venir hoy.',
        'Tengo un regalo para ti. Ven cuando puedas.',
        'Ya está todo preparado. Pasa hoy a por tu regalo.',
        'Hoy me toca a mí. Quiero darte tu regalo en mano.',
        'Te recuerdo que aún no has recogido tu regalo.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Si entras en la galería, ajústate bien el casco.',
        'Si se filtra agua, cierro y reviso. Nada de pasar.',
        'Reviso el aceite antes de que falle la luz.',
        'Deja las herramientas en su sitio para el relevo.',
        'Si una junta del raíl se afloja, paramos y la reparamos.',
        'Si sopla fuerte a la entrada, no te quedes al frío.',
        'Solo al pesar la carga sabrás cuánto mineral hay.',
        'Tras la ronda también descanso. Si lo necesitas, siéntate.',
        '¿Duermes bien? Si te vence el sueño, descansa.',
        'Si el cristal del farol se agrieta, hay que cambiarlo.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Gracias. Un momento, que cuelgue el farol.',
        'Me lo quedo. Sabes elegir regalos, me gusta mucho.',
        'Gracias. Con esta alegría hasta camino con más brío.',
        'No esperaba que te acordaras de mí… Gracias.',
        'Acepto el regalo. Qué detalle por tu parte.',
        'Me gusta mucho, pero otra vez no gastes tanto.',
        'Gracias por el regalo. Pocas sorpresas me llevo así.',
        'Has dado en el clavo. Tienes buen ojo.',
        'Lo acepto. La próxima vez que bajes, te acompaño.',
        'Gracias. Aquí abajo se agradece que piensen en uno.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es justo lo que quería. Gracias por el detalle.',
        'Era justo lo que esperaba. Hoy me quedo muy a gusto.',
        'Déjame respirar hondo… Qué alegría me has dado.',
        'No sonrío a todas horas, pero hoy haré una excepción.',
        'Qué bien. Es tal y como lo había imaginado.',
        '¿Lo elegiste para mí? Te lo agradezco de veras.',
        '…Hasta te acordaste de mi deseo. Gracias.',
        'Seguro que sonreiré al recordarlo en mi próxima ronda.',
        'Siempre lo miro dos veces… Sí, es lo que quería.',
        'Te confieso que no puedo dejar de sonreír.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. Pasa hoy a recogerlo.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya tienes tu regalo. Sujétalo bien.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Si hace sol al salir, deja que la vista se adapte antes de andar.',
        'Primero compruebo que la vagoneta se haya parado. Luego, la carga.',
        'Mira también al suelo. En el patio hay baches.',
        'Me gusta la brisa del mar. No es como el aire de la galería.',
        'Me fijo en todas las juntas, hasta en las de las vallas.',
        'Del trabajo de fuera sé poco, pero da gusto ver tanto empeño.',
        'En la mina y en el almacén hay que dejar los pasillos libres.',
        'Por mucha luz que haya fuera, reviso el farol antes de entrar.',
        '¿También de paseo? Bien, pero no entres en la mina.',
        'La tierra no es como la piedra de la galería. Pisa firme.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Si llueve, reviso yo mismo el desagüe de la entrada.',
        'El impermeable de la mina aguanta el peor chaparrón.',
        'Los raíles mojados resbalan. Reviso cada junta.',
        'No te acerques a la mina. La lluvia suelta piedras.',
        'Ya cubrí el farol. Así no lo apagan ni el viento ni la lluvia.',
        'Abajo la lluvia se oye apagada. Aquí se oye clarísima.',
        'Rodea los charcos. No sabes si esconden un bache.',
        'Cuando escampe, revisaré que no quede agua a la entrada.',
        'Ajústate el cuello del impermeable para que no te entre agua.',
        'Con lluvia prefiero hacer la ronda en pareja. Nos cuidamos.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoy me gustaría algo de esta lista: {item}. Sin prisa.',
        'Por cierto, últimamente busco {item}.',
        'Algo de mi lista me alegraría el día: {item}.',
        'En cada rato libre pienso en {item}. Ya tengo ganas.',
        'Hasta al revisar el farol pienso en {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Ven a por tu regalo! ¡Seguro que supera al tuyo!',
        '¡Ya elegí tu regalo! ¡Ni se te ocurra decir que no mola!',
        '¡Me toca regalar! A ver si esta vez te gano.',
        '¡Alto ahí! ¡Que aún no has recogido tu regalo!',
        '¡Ven a por tu regalo! ¡Ni a las gaviotas les grito tanto!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ey! ¿Cuántas redes crees que he sacado de un tirón?',
        '¿A que reconozco antes que tú al pez por la cola?',
        '¡Yo recojo la red! ¡Cuanto más pesa, más tiro!',
        '¡Si pierdo pescando contra el viejo del este, pido revancha!',
        '¡Pisa firme! Si caes al mar, pierdes por bien que nades.',
        '¡Tirar de redes da fuerza! ¿Echamos un pulso?',
        '¿Quién me ayuda a levar el ancla? ¿Te atreves?',
        '¡Engordo peces igual de bien en estanques y jaulas marinas!',
        '¿Nadamos dos veces ida y vuelta? ¡Una no me basta!',
        '¡Un barco mal amarrado lo veo a la primera!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Solo para mí? ¡Así da gusto! ¡Me lo quedo!',
        '¡Ja, ja! ¿Quién diría que eliges tan bien? ¡Lo has clavado!',
        '¡Gracias! ¡Esta ronda la ganas tú, la próxima remonto!',
        '¡Qué bueno! ¡Voy a hablarles de ti a las chicas del muelle!',
        '¡Con este regalo sorpresa me dejas sin palabras!',
        '¡Me encanta! ¡En la próxima ronda de regalos iré a por todas!',
        'Lo admito, ¡tienes un ojo tremendo! Me quito el sombrero.',
        '¡Gracias! ¡Ni recoger redes da tanto gusto, ja, ja!',
        '¡Casi me sacas los colores! Ja, ja, es broma.',
        '¡Qué bueno! Me encanta, ¡menudo acierto!',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Justo lo que quería! ¿Dónde lo has encontrado?',
        '¡Ja, ja! Admito mi derrota. ¡Lo encontraste antes!',
        '¡Qué pasada! ¿Me habrán oído al otro lado del mar?',
        '¡Apenas me dio tiempo a desearlo! ¡Qué rapidez!',
        'Me rindo. ¡En esto de regalar me das mil vueltas!',
        '¡Se me saltan las lágrimas y no es la brisa marina!',
        '¡Te acordaste de mi deseo! Te lo digo bien alto… ¡Gracias!',
        '¡La próxima comida del muelle la pago yo y punto!',
        '¡Que se entere todo el muelle de tu arte para regalar!',
        '¡Mil gracias! Jo, esta vez me has dejado sin palabras.',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tu regalo está aquí esperándote, ven pitando a por él!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡El regalo es tuyo! Si te mola, ¡grítalo bien alto!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Hasta andando quiero competir! ¿Quién rodea antes la finca?',
        '¡Cómo me anima ver llegar las olas a la orilla una tras otra!',
        '¡Una gaviota quiso robarme la torta! ¡La espanté con mirarla!',
        'Al pez más grande lo llamaría Jefazo. ¡Qué imponente!',
        '¿Me ganaría un cordero a la carrera? ¡Ni con sus cuatro patas!',
        '¡En cuanto esté el mar en calma me doy una buena nadada!',
        '¿Piensas mejor paseando? ¡Yo tengo más ideas si aprieto el paso!',
        '¡Acepto una carrera contra la vagoneta hasta con un cesto de peces!',
        '¡Nadie tiene más voz que yo en la finca! ¿Quién se atreve?',
        '¡Huelo la sal de la brisa y ya quiero ponerme al timón!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Hasta el impermeable me lo pongo y abrocho en un suspiro!',
        '¡Con los temporales que he pasado en alta mar, esto no me asusta!',
        '¡Una vuelta bajo la lluvia! Gana quien menos barro se lleve.',
        '¡Hasta con lluvia distingo qué salpicaduras son de peces!',
        '¡Oye cómo suena la lluvia en el mar! Parece que aplaude.',
        '¡Con lluvia reviso yo las amarras! Ni un nudo flojo.',
        '¡Salgo al mar, pero a mojarme no compito con los peces!',
        'Si no puedo zarpar, ¡reto a alguien a hacer nudos! No paro.',
        '¿Competimos a gritos con lluvia? ¡Yo tapo hasta el chaparrón!',
        'Cuando escampe, ¿quién recoge más conchas? ¡Voy a por todas!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer! ¡Nadad deprisa, a ver quién pilla el primer bocado!',
          '¡La medalla de oro se la lleva quien coma primero! ¡Ja, ja!',
          '¡Mira qué lanzamiento! ¿A que nadie echa el pienso más lejos?',
          '¡Sin prisas, que guardo ración para los de atrás!',
          '¡Los peces comiendo arman más jaleo que el mercado del muelle!',
          '¿Echas un puñado? ¡A ver a quién se le acercan más peces!',
          '¡Comed y creced, que quiero presumir de estanque!',
          '¡Ni empapándome la cara a coletazos vais a conseguir más!',
          'No echo todo el pienso. ¡Guardo un puñado para los tímidos!',
          '¡Cómo se lanzan los peces a por la comida! ¡Como yo al competir!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          '¡Hasta que no se hunda el corcho no tiro de la caña!',
          '¡Pescando no me gana nadie! ¿Quién saca antes un pez?',
          'Chis… ¡Bajito, que igual se acerca un pez enorme al anzuelo!',
          '¡Aunque la brisa tuerza el sedal, yo sujeto bien la caña!',
          '¡Qué larga es la espera! ¡Vamos, pececito, pica ya!',
          '¿Quién pesca antes uno grande? ¡Quien pierda paga la comida!',
          '¡Bah! Si fallo ahora, ¡a la próxima me desquito!',
          '¡Si saco uno grande, sujeta el cubo! ¡No te quedes mirando!',
          '¡Hasta elegí el cebo con mimo! ¡Hoy me toca ganar por goleada!',
          '¿Los peces tienen más paciencia que yo? ¡Ya veremos quién gana!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Le he echado el ojo a {item}! ¡A ver quién encuentra algo antes!',
        '¿Quién encuentra antes {item}? ¡Qué ganas!',
        '¡Ni pidiendo deseos me quedo atrás! Mira mi lista: {item}.',
        '¡Recibir {item} sería mejor que sacar una red llena!',
        '¡Solo pienso en {item}! ¡Hasta me olvido de competir!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Ven a por tu regalo! ¡Ni al pescar me impaciento tanto!',
        '¡Ven a por tu regalo! Casi se lo cuento a la tripulación.',
        'No olvidé tu regalo. ¡Tú no olvides venir hoy!',
        'Este regalo es para ti. ¡No muerde!',
        '¡Recoge tu regalo antes de que se haga viejo lobo de mar!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Quién gana holgazaneando, los peces o yo?',
        'Apostaría a que venías. ¿Ves? ¡Ya he ganado!',
        '¡Si mi remo hablara, pediría descanso! Ja, ja.',
        'Remé un buen rato contra el viento y… ¡seguía en la orilla!',
        'Mis compañeros remiendan velas de lujo. ¡Mis calcetines no!',
        'Te cuento un chiste nuevo… ¿Por qué me suena hasta a mí?',
        '¡Qué alegría cuando tiró el sedal! Hasta que vi las algas.',
        '¿Te enseño un nudo? Si se atasca, me ayudas a desatarlo.',
        'Siempre compartimos la torta. ¡Yo me pido la mitad grande!',
        '¿Dónde me tuesto más? ¡En el dorso de las manos, de remar!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Y sin echar la red ya tengo pesca!',
        '¡Gracias! Me tratas tan bien que hasta me corto.',
        'Apoyo el remo y lo cojo con ambas manos, como merece.',
        '¡Mejor que la bota vieja que pesqué la semana pasada!',
        'Muchas gracias. Ahora sí, sin bromas… De verdad.',
        '¡Me lo quedo! Al recordarlo hasta remaré más ligero.',
        '¡Voy a presumir de regalo ante toda la tripulación!',
        '¡Ja, ja! Creí que venías a pedirme el remo y traes un regalo.',
        'Me lo quedo encantado. Gracias de verdad.',
        'Te debo otra sopa de pescado. Ven cuando quieras.',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Lo has encontrado de verdad? ¿Dónde lo conseguiste?',
        '¡Madre mía! Con esta jugada me dejas mudo.',
        'Con la labia que tengo y ahora se me traba la lengua…',
        '¡He dado tanto la lata que ya lo sabe toda la tripulación!',
        '¡Déjame ver! ¡Madre mía, justo lo que quería!',
        '¡Invito a sopa de pescado! ¡Para todo el muelle!',
        '¿Quieres hacerme llorar? Ya no puedo culpar a la brisa.',
        '¡Me llevo esta suerte al mar, a ver si pesco uno grande!',
        'Ya sin bromas, te lo agradezco de todo corazón.',
        '¡Con esta alegría seguro que remaría en círculos!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. Recuerda venir hoy.',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Mi regalo llegó a buen puerto! Ya respiro tranquilo.',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡A pasear! De tanto remar, ya me protestan las piernas.',
        'El cordero pone la misma cara que mis compañeros ante mis chistes.',
        '¡El mar en calma parece una torta recién hecha! ¡Qué hambre!',
        '¡Ojalá mis chistes tuvieran tanto eco como la vagoneta!',
        '¡Qué firme se pisa en el patio comparado con la cubierta!',
        '¡Los peces me miran como si les debiera dinero!',
        'Tengo un chiste nuevo… En cuanto sepa cómo acaba, te lo cuento.',
        'Si me despisto, acabo en el mar. ¡Más fiable que una brújula!',
        'Me gusta remendar redes al sol… Hasta que vienen a despertarme.',
        '¿Separar a dos gaviotas peleonas? ¡Me da miedo perder!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Los peces en el agua y yo bajo la lluvia… ¿Nadamos juntos?',
        'Me prestaron este impermeable. No te acerques, huele a salazón.',
        'Si no podemos zarpar, seguro que la tripulación juega a las cartas.',
        '¡Uy, una gotera en la capucha! ¡Justo en el cuello!',
        '¡La lluvia en cubierta suena a puñados de judías!',
        '¡Rodeo los charcos, que ya piso bastante agua en el mar!',
        'Con lluvia reviso las amarras. ¡Que el barco no se vaya de paseo!',
        'Si nadie se ríe de mis chistes, ¡diré que la lluvia tapó las risas!',
        '¿Sin paraguas? ¡En este impermeable no cabemos los dos!',
        'Cuando escampe, vamos a por conchas. Sé dónde hay más.',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          '¡A comer! ¡En fila, sin colarse por ser más grandes!',
          'Dejad pasar a los de atrás. ¡Aquí no hay que sacar entrada!',
          'Si reparto bien el pienso, ¡parece que el agua hierve!',
          '¡Los peces abren la boca como la tripulación al oír la campana!',
          'Despacio, ¡que no puedo tirarme a daros palmaditas en la espalda!',
          'He probado el pienso nuevo… ¡Es broma! ¿Cómo voy a probarlo?',
          'Echo otro puñado al rincón de los tímidos. ¡Que coman todos!',
          'Creced bien y acordaos de quién os daba de comer.',
          '¿Les echas tú? No bajes mucho la mano, que con las prisas pican.',
          'Llamo a los peces a comer y ¿quién me oye? ¡Toda la tripulación!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          '¿Se mueve el corcho? Igual es una ola tomándome el pelo.',
          'Dicen que pescar es paciencia. ¡Yo lo hago por la cena!',
          'Si la brisa se lleva mi gorro, ¡lo pesco con esta caña!',
          'El otro día pesqué una bota vieja. Hoy le busco pareja.',
          'Chis, los peces tienen buen oído. Mejor hablar bajito.',
          'Al lanzar el sedal, ¿quién pierde antes la paciencia? ¡Yo!',
          '¿Me acompañas? Aleja las botas, ¡mi anzuelo las adora!',
          'Me dieron esta caña. Si hoy no pican, será culpa suya.',
          'Mientras espero a que piquen, ¿te cuento un chiste?',
          'Si hoy pesco uno grande, ¡la mitad de la sopa es para ti!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Hasta en sueños grito {item}! Je, y no es broma.',
        '¡Si me regalan {item}, hasta hago filigranas con el remo!',
        '¡Mi tripulación ya se sabe mi lista de deseos de memoria! {item}.',
        '¡Tengo más ganas de recibir {item} que de pescar un pez enorme!',
        'Por una vez sin bromas… ¡Qué ganas de recibir {item}!',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Oye! ¡Te guardo un regalo, ven a por él!',
        '¡Tengo tu regalo! Ven antes de que me líe con la faena.',
        '¡Lleva rato listo! Llévate tu regalo de paso.',
        '¡Toma! Elijo regalos con el mismo cuidado que mido.',
        '¡Ven a por tu regalo! ¡Que no tenga que ir detrás de ti!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya estás aquí? Acabo de medir esto y me cuentas.',
        '¿Se atasca? ¡Para! Busca el fallo antes de desmontar.',
        '¿Falla por dos rayitas? ¡A repetir la medida!',
        '¿Algo urgente? ¡Al grano, te escucho!',
        'Presto el calibre a quien sea. ¡Pero que vuelva a su sitio!',
        'Si se gasta un engranaje, ¡lo cambio sin perder tiempo!',
        '¡Dedos lejos del engranaje! Parece lento, pero pilla rápido.',
        '¡Hasta se me olvida comer, pero medir nunca!',
        '¡Una sola tuerca floja te estropea el trabajo!',
        '¡Justo a tiempo! Échame una mano con esta tabla.',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Es para mí? ¡Pues oye, mil gracias!',
        '¡Menos mal que me limpié el aceite de las manos! Gracias.',
        '¡Buena elección! Va mucho conmigo.',
        '¡Gracias, gracias! ¡Me lo quedo sin más vueltas!',
        'Por mucha prisa que tenga, ¡primero darte las gracias!',
        '¡Al elegir regalos tienes más tino que yo con la regla!',
        '¡Gracias! Otro día te enseño a ajustar engranajes.',
        '¡Me lo quedo! ¡Venga, échame una mano!',
        '¿Y encima me traes un regalo? ¡Si no hacía falta!',
        '¡Esto da más alegría que arreglar una máquina!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Eso, eso! ¡Justo lo que quería, ni más ni menos!',
        '¡Pensaba en ello y vas y me lo traes! ¡Qué rapidez!',
        '¡Lo que quería, justo al limpiarme las manos! ¡Gracias!',
        '¡Qué maravilla! ¡Qué ganas tenía de recibirlo!',
        '¡Te has tomado mi deseo en serio! ¡Eso es amistad!',
        '¡Qué alegría me has dado! Gracias.',
        '¡Mil gracias! ¡Vaya viaje que me acabas de ahorrar!',
        '¡De la alegría ni sé dónde meter las manos!',
        '¿Hasta esto has encontrado? ¡Me rindo!',
        '¡Si me preguntan qué es una sorpresa, contaré lo de hoy!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo lleva rato listo, ¡venga, pásate a por él!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Ya te he dado tu regalo! Vuelvo a la faena.',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Ni estirando las piernas dejo de buscar faena!',
        '¡Mido el ancho del camino a pasos! ¿Quieres probar?',
        'Si una rueda de la vagoneta va torcida, ¡lo sé por el ruido!',
        '¡Veo un marco torcido y me entran ganas de enderezarlo!',
        '¡A ver quién anda más! ¡Hasta de paseo cunde ir deprisa!',
        'Me pican las manos si no toco herramientas. ¿Será manía?',
        '¡Si entra material nuevo al almacén, yo lo reviso la primera!',
        'Casi se me vuela el plano junto al mar. ¡Ahora uso pinzas!',
        '¿Va recto ese lindero? ¡Tanta regla y ahora quiero medirlo todo!',
        '¡Vamos, hablamos de camino! ¿Para qué pararse?',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve! Cierro las ventanas de Procesado para proteger la madera.',
        '¡Qué mangas tan largas! Dos vueltas y aún me estorban.',
        '¿Charcos? Primero miro si hay atasco y luego mido la zanja.',
        'Llevo el plano bajo el impermeable. ¡Como se moje, me da algo!',
        'La lluvia retrasa todo. ¡Siempre miro el cielo antes de salir!',
        '¡Rodea los charcos! A saber hasta dónde te cubren.',
        '¿Cuándo escampará? ¡Ojalá se pudiera medir con la regla!',
        '¡La lluvia no tapa mi voz! ¿Me oyes bien?',
        '¡Se me han calado los zapatos! Me cambio y a seguir.',
        '¡La lluvia oxida las máquinas! Otra mano de aceite, ¡apuntado!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Al grano! Hoy me encantaría recibir {item}.',
        'Apunté mis deseos detrás del plano. ¡Mira! {item}.',
        '¡{item}! ¡Esta vez lo tengo clarísimo!',
        '¡Tengo un minuto para pedir un deseo! A ver… {item}.',
        '¡No dejo de pensar en {item}!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tengo tu regalo listo. Pasa hoy cuando puedas.',
        'Te guardo un regalo. Ven a ver si te gusta.',
        'Tu regalo ya está listo. Ven con calma cuando puedas.',
        'Si pasas hoy, acuérdate de llevarte tu regalo.',
        'Quiero darte un regalo en mano. Aquí te espero.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Ya has llegado? Siéntate mientras doy el último golpe.',
        'Si queda una rendija al unir la madera, la ajusto poco a poco.',
        'Las espigas llevan tiempo. Talla y prueba hasta que ajusten.',
        'Si la madera se humedece, la dejo secar antes de usarla.',
        'Empecemos sin prisas. Coge el mazo con la mano suelta.',
        'Si algo sale mal, veamos dónde y volvamos a intentarlo.',
        'Con la cuchilla del cepillo afilada hace falta menos fuerza.',
        'Al golpear la madera, si cambia el sonido, paro.',
        'Una espiga me llevó tres intentos hasta dejarla a mi gusto.',
        'Si necesitas descansar, acabo de preparar té.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Un regalo? Dejo el mazo y me siento contigo.',
        '¿Te llevó tiempo elegir este regalo? Gracias.',
        'Gracias de veras. Me reconforta que pienses en mí.',
        'Siempre aciertas al elegir. Me encanta.',
        'Gracias. Todavía tengo las manos llenas de serrín.',
        'Gracias… Soy más hábil con el mazo que con las palabras.',
        'Cuanto más pienso en tu detalle, más ilusión me hace.',
        'Muchas gracias. Me parece un regalo estupendo.',
        '¿Viniste solo a traerlo? Siéntate a descansar.',
        'Lo acepto. Otro día hagamos algo a mano juntos.',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Me has traído lo que tanto deseaba!',
        'Qué ganas tenía… No sé cómo agradecértelo.',
        'Quédate un poco, anda. Quiero verlo con calma.',
        'Qué alegría, como cuando por fin encaja una espiga.',
        'Iba a elegirlo en un rato libre… Qué sorpresa.',
        'Vaya… De la ilusión me he quedado sin palabras.',
        'Me dan ganas de tararear al ritmo del mazo.',
        '¿Cómo lo elegiste? Cuando puedas, cuéntamelo con calma.',
        'Siempre recordaré tu detalle. Gracias de veras.',
        'Ni acabar un buen trabajo me alegra tanto.',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. Pasa hoy si puedes.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ahora que llevas mi regalo, vuelve a casa sin prisa.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Un paseo ayuda. A veces cambiar de sitio aclara las ideas.',
        'Para dejar huecos iguales en una valla hace falta paciencia.',
        'Siempre he querido ver cómo montan las ruedas de las vagonetas.',
        'Con la brisa marina la madera se humedece enseguida. Ojo con eso.',
        'Vamos sin prisas, anda, que el patio no se va a mover de aquí.',
        'Al ver una rama recta pienso si daría un buen mango de mazo.',
        'Me gusta andar como trabajo, paso a paso y con firmeza.',
        'Si chirría un gozne, prueba dos gotas de aceite antes de cambiarlo.',
        'Al pasear cuento mis pasos para mis adentros. Así me sereno.',
        '¿Elegirán las ovejas la madera de veta recta para mordisquear?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve… ¿Estará bien cubierta la madera de Procesado?',
        'El impermeable se amolda con el uso, como un mazo nuevo.',
        'Escucha la lluvia. Suena distinta en la madera y en la piedra.',
        'Cuando llueve, palpo la madera antes de cepillarla por si está húmeda.',
        'Despacio. Si hay musgo en las losas, con lluvia resbalan más.',
        'El curso de la lluvia te indica por dónde baja el terreno.',
        'Con lluvia apetece sentarse y contar una historia sin prisas.',
        'Se me mojó el bajo del impermeable. Ya lo secaré junto al fuego.',
        '¿Tienes frío? Cuando quieras, pásate a entrar en calor.',
        'La madera húmeda se hincha. Mejor encolarla cuando se seque.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoy me haría ilusión algo de esta lista: {item}.',
        '{item}… Pensaba en la ilusión que me haría recibir un regalo así.',
        'Entre golpe y golpe solo pienso en {item}.',
        'Sin prisas. Si hoy tienes un rato, ¿me buscas {item}?',
        'Mi deseo es sencillo… Me haría muy feliz recibir {item}.',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está listo. Me limpio las manos y te lo doy.',
        'Tengo un regalo para ti. Límpiate las manos antes.',
        'Te he reservado un regalo. Acuérdate de venir hoy.',
        'Ya tengo tu regalo. ¿Cuándo te viene bien pasar?',
        'Ni limpiando me olvidé de tu regalo. Ven a recogerlo.',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Hablemos aquí. Cerca del horno se te pegará el polvo.',
        'Por fin reluce la encimera. Se ve hasta tu reflejo.',
        'Al elegir material prefiero el más limpio, sin impurezas.',
        'Si tienes polvo en la manga, sacúdelo fuera, por favor.',
        'Otra vez las gafas empañadas. Las limpio en un segundo.',
        'Si el líquido sale turbio, reviso la tela del filtro.',
        'Mmm, ¿vienes por algo en concreto? Dime, te escucho.',
        '¿Te lavaste las manos? Si están limpias, acércate.',
        'Me gusta ver el filtrado al trasluz. Cuanto más claro, mejor.',
        'Este trapo ya no queda blanco. Toca cambiarlo.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Gracias. Me acabo de limpiar las manos.',
        'Vaya, me gusta muchísimo. Gracias.',
        'Gracias por pensar en mí mientras estoy con la limpieza.',
        'Me acabo de quitar los guantes y ya me das un regalo. Gracias.',
        '¿Lo has elegido para mí? Tienes muy buen gusto.',
        'Gracias. No soy de florituras, pero me hace ilusión.',
        'Me siento como cuando por fin me brillan las gafas.',
        'No puedo ponerle pegas a tu gusto para los regalos.',
        'Mmm… Suelo ser exigente, pero este regalo me encanta.',
        'Gracias. Cuando saque otro lote del horno, ven a verlo.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Pero… ¡si es justo lo que deseaba!',
        'Justo lo que quería. ¿Dónde lo has encontrado?',
        '¡Recién limpias las manos y ya llega el regalo que esperaba!',
        'Anotaré esta alegría hoy, con mi mejor letra.',
        '¿Te has tomado en serio hasta ese deseo mío? Gracias.',
        'Tal como esperaba. Esta vez no tengo nada que objetar.',
        'Me limpio las gafas y vuelvo a mirar… ¡Sí, es eso!',
        '¿He sonreído? …Bueno, quizá no pude evitarlo.',
        'Quisiera que supieras cuánto me alegra… ¿Se me nota?',
        'Gracias. Hacía tiempo que no me alegraba tanto.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. Acuérdate de recogerlo hoy.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Tardé en elegirlo, pero por fin te di mi regalo en mano.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Por limpio que esté todo en Fabricación, necesito tomar el aire.',
        'Cuando barro el patio, no dejo ni una hoja en los rincones.',
        'Si la vagoneta levanta polvo, será mejor no seguirla.',
        'Después de la brisa marina, quito el salitre de las gafas.',
        'Qué monos los corderos, pero qué fácil se les pega el barro.',
        'Me gusta ver el fondo del estanque. Me da tanta calma…',
        'Si se te pega barro en las suelas, límpialas antes de entrar.',
        'Cuando hace sol, tiendo los trapos limpios en fila. Da gusto.',
        'Salgo un momento a despejarme. Luego ordenaré Fabricación.',
        'Ojalá las losas del camino pudieran brillar como espejos.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'La lluvia limpia el aire de polvo. Así da gusto respirar.',
        'Repasé el impermeable nuevo anoche por dentro y por fuera.',
        'Ya se me ha manchado el bajo de barro. Al volver lo limpio.',
        'La humedad deja cercos. Tendré que repasar el horno.',
        'No pises charcos, por favor. Detesto las manchas de barro.',
        'No lavaría nada con agua de lluvia. Puede tener polvo.',
        'Tengo las gafas llenas de gotas y vaho. Apenas veo dónde piso.',
        'Mmm… Ese sonido tranquilo de la lluvia no me desagrada.',
        'Otra vez barro. Tendré que poner un felpudo en Fabricación.',
        'Cuando escampe, el patio quedará reluciente. Qué ganas…',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoy me gustaría algo de mi lista: {item}.',
        'Pasé a limpio mi lista de deseos. Mira, {item}.',
        'Me llevó tiempo elegir, pero ya sé lo que quiero: {item}.',
        'Hasta al limpiar el horno pienso en {item}.',
        '¿Podrías avisarme si ves algo de esto? {item}.',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo ya está listo. Lo elegí yo. ¡No falla!',
        'Elijo regalos con tanto mimo como el material. ¿Lo ves?',
        'No olvidé tu regalo. Acuérdate de venir hoy.',
        'Aquí tienes tu regalo. ¡Es de ley, ya verás!',
        '¡Yo también te preparé un regalo! Ven a por él.',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Quieres ver cómo ajusto el fuego? ¡Abre bien los ojos!',
        '¿Hacia dónde mirarías para ver si el filtrado está claro?',
        'Con el mismo material logro dos calidades variando el fuego.',
        'Otro agujero en los guantes. Luego toca remendar.',
        'Ayer uno dijo que mi oficio es suerte… ¡Qué sabrá!',
        '¿Quieres aprender? Fíjate en cómo lo hago tres veces.',
        'Un cambio mínimo de fuego y el sabor es otro.',
        'Llevo quince días con la mezcla. Aún le falta el punto.',
        '¡Tras días pensándolo, ya lo tengo! ¿Quieres saber cómo?',
        'Para ver la calidad hay que buscar el ángulo. ¡Te enseño!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Mmm, ¡pues tiene una pinta estupenda!',
        '¡Gracias! Sin rodeos, me lo quedo encantado.',
        '¡Ja, ja! Muy bien. Tienes buen ojo.',
        'Me quito los guantes… ¡Hecho! Lo acepto, gracias.',
        '¡Regalar es todo un arte y tú lo dominas!',
        'Gracias por poner tanto cuidado al elegir.',
        'Buena elección. ¡Y no regalo cumplidos!',
        '¿Lo trajiste a propósito? No olvidaré el detalle.',
        'Has elegido con cuidado. Lo veo a la primera.',
        '¡Gracias! Otro día te enseño mis mejores trucos.',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Caramba! ¡Justo lo que quería!',
        '¡Buen trabajo! ¡Diste con lo que deseaba!',
        '¡Yo aún pensándolo y tú ya lo traes! ¡Qué ojo!',
        '¡Ja, ja, qué maravilla, así da gusto! ¡Muchísimas gracias!',
        'A ver… ¡Elección de primera, justo a mi gusto!',
        'Recuerdas mi deseo al detalle. ¡Eso es tener ojo!',
        '¡Hoy me tienes contento! Te enseño un truco más.',
        '¡Ja, ja! A mis aprendices les hablaré de tu buen ojo.',
        '¡Gracias! Cuesta hallar maña y más aún quien te entienda.',
        'Al grano. Es justo lo que quería. ¡Gracias!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo lleva rato listo. ¡Ven a por él!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ahora que tienes mi regalo, ¿a que es de primera?',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Estiro las piernas. Si el filtro necesita reposo, yo también.',
        'Fíjate en el mar. ¿Ves cómo cambia el color con la profundidad?',
        '¡De lejos ya distingo la calidad del mineral casi sin fallar!',
        'Al ver agua clara me dan ganas de filtrarla. ¿Qué quedará?',
        '¡También se entrena fuera! Cierra los ojos. ¿Cuántos olores notas?',
        'En Fabricación hay que saber tratar cada cosecha como merece.',
        '¿Quieres buen ojo? Acostúmbrate a mirar bien por donde vayas.',
        '¡Para apreciar el color del filtrado, busca buena luz!',
        'Con los guantes se me ponen los dedos blancos. Les doy un respiro.',
        'Dicen que no salgo del filtro… ¡También sé pasear!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'El agua de lluvia parece clara, pero lleva impurezas. No la bebas.',
        'Yo elegí la tela del impermeable. ¡Ni gota pasa!',
        'Con esta humedad hay que vigilar el fuego el doble.',
        'El barro se posa y el agua de arriba se aclara. ¡Decantación!',
        'Oír la lluvia me calma cuando le doy vueltas al oficio.',
        'La lluvia no suena igual en la tapa de la jarra que en el fondo.',
        '¡Sécate las manos! Mojados, los guantes cuestan de quitar.',
        'Con lluvia, pisa firme antes de avanzar. ¡Como en el oficio!',
        'El aire con lluvia huele a tela de filtro recién lavada.',
        'Recojamos agua de lluvia. Al escampar te enseñaré las impurezas.',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Yo hoy pediría {item}!',
        'Mi lista de deseos: {item}. ¡Me fío de tu buen ojo!',
        'Mientras aclara el filtrado, solo pienso en {item}.',
        '¡Qué gusto sería recibir {item} hoy!',
        '¡Bah, también tengo caprichos! Hoy he pensado en {item}.',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Oye! Te guardo un regalo. ¡Fíjate bien en quién te lo da!',
        'Te guardo un regalo. Sé bien la fecha, ¡te toca hoy!',
        'Ven a por tu regalo y firma aquí… ¡Es broma!',
        '¡Tu regalo va aparte! No lo he contado como mercancía.',
        '¡Te sigo guardando el regalo! No olvides pasar hoy.',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¿Vienes a por género o a buscarme a mí?',
        '¡Clic! ¿Lo oyes? ¡Mi contador te saludó antes que yo!',
        '¡Si llegan dos carros a la vez, quiero dos manos más!',
        '¿Faltan tres cajas? ¡Quien dio el aviso se lió al contar!',
        'Si no cuadran las cuentas, pregunto quién tocó la carga.',
        'El contador va duro otra vez. Le pondré aceite.',
        '¿Cuántos clics hago al día? ¡Si aciertas, te invito a té!',
        '¿Necesitas ayuda? ¡Sin rodeos, dime!',
        '¡Nada de apoyarse en las cajas! Si caen, ¿quién las apila?',
        '¿Mucho lío? Si tienes un rato, charlamos.',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Oye, qué detalle, mil gracias!',
        '¿Para mí? ¡Pues no va en las cuentas del almacén!',
        '¡Anda, si se te da de maravilla elegir regalos!',
        '¡Gracias! Clic… ¡Otra alegría en la cuenta de hoy!',
        '¡Anda, qué buena pinta tiene! Se nota que tienes buen ojo.',
        '¿Un regalo por sorpresa? A ver… ¿Vas a pedirme un favor?',
        '¡Recibido! Gracias, de este detalle no me olvido.',
        '¿Lo elegiste tú? ¡Me gusta más que si lo eligiera yo!',
        '¡Gracias! Si buscas algo, ven a mí. ¡Ahorrarás pasos!',
        '¡De lleno en el corazón! Me encanta.',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Un segundo… ¡Si está en mi lista de deseos!',
        '¿Recuerdas mi deseo? ¡Casi me ganas en memoria!',
        '¡Me quito el sombrero! Esta sí que no me la esperaba.',
        '¡Si hasta se me olvidó darle al contador!',
        '¡Con las ganas que tenía! ¡Por fin!',
        '¡Mil gracias! Con esta alegría cuento otro carro entero.',
        '¡Apunto este favor en la primera página de mis cuentas!',
        'Con la labia que tengo, ¡y me quedo muda de la alegría!',
        '¡Con ese ojo, vente a elegir género conmigo!',
        '¡Lo apunto arriba del todo para verlo al abrir el libro!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Te guardo un regalo! Venga, pasa a por él.',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Clic! Te llevas mi regalo y a mí me cuadran las cuentas.',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Clic… ¿Qué cuento? ¡Hasta los pasos que doy!',
        'Hasta de paseo llevo el contador. ¡Sin un clic no sé qué hacer!',
        '¡Si cuento viajes de vagoneta, hasta distingo llenas y vacías!',
        'Me fijo en los cultivos. ¡Así en el almacén ya nos conocemos!',
        '¿Cuánto tardas en dar cien pasos? ¿Probamos? ¡Yo cuento!',
        'Si los peces no paran, ¿cómo evitas contar dos veces al mismo?',
        '¡Hasta tomando el sol me asaltan las cifras! Y yo sin querer…',
        '¡Contar gente a bordo cuesta más que contar cajas! Se mueven.',
        '¡Si apilan mal las cajas a la entrada, lo pillo al vuelo!',
        'De paseo recuerdo una cuenta. ¡La cabeza corre más que los pies!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve! Voy a revisar si hay goteras en el almacén.',
        'Guardo el contador en el bolsillo. ¡Si se moja, adiós clic!',
        '¡Clic! ¡Si contara charcos, el contador no descansaría!',
        '¿Mi pesadilla con lluvia? ¡Albaranes con la tinta corrida!',
        '¡Dejad libre la puerta! Si no, ¿quién viene a sujetarme el paraguas?',
        '¿Contar cajas? Sí. ¿Gotas de lluvia? ¡Ahí me rindo!',
        'Elevar las cajas cuesta, pero ahorra pérdidas. ¡Compensa!',
        '¡Con este impermeable enorme y algo de viento parezco una caja!',
        '¡El sonido de la lluvia me despeja y hago las cuentas volando!',
        'Cuando escampe, ¿me ayudas con unas cajas? ¡Me apunto el favor!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Clic! Ya he anotado lo que me haría ilusión: {item}.',
        'Mi lista de deseos: {item}. ¿Tienes algo de eso por ahí?',
        '¡Ya hice mis cuentas! Hoy me apetece algo de esto: {item}.',
        '¡He apuntado {item} en mi lista de deseos, no en tu cuenta!',
        '¡No te rías! Lo pensé tres veces y aún quiero {item}.',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Esto… Tu regalo sigue aquí a buen recaudo.',
        'Te he preparado un detalle. Pasa cuando puedas.',
        'Esto… Te guardo un regalo aparte. ¿Vienes hoy?',
        'Bueno, verás… tengo un regalo para ti, ojalá te guste.',
        'Ya tengo tu regalo listo. Puedes recogerlo hoy.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah, hola… ¿vienes a buscar alguna cosa en el almacén?',
        'Si una caja se tuerce en la fila, tengo que enderezarla.',
        'Me da paz contar y ver cada caja en su sitio.',
        '¿Qué buscas? Dime el nombre, sé dónde va cada cosa.',
        'Hola… ¿Trabajamos con calma hoy también?',
        'Con cada caja nueva pienso dónde quedará más estable.',
        'Perdona… Tenía la cabeza baja, contando cajas en silencio.',
        'Hablo un poco bajito… ¿Me oyes bien?',
        '¿Me avisas antes de mover cajas? Anoto dónde van.',
        '¿Qué tiempo te gusta? A mí, sol con un poco de brisa.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Ay! ¿De verdad es para mí? Muchísimas gracias, qué detalle.',
        'Uy… Qué sorpresa. No sé cómo agradecértelo.',
        'Mmm, lo cuidaré con cariño. Gracias de verdad.',
        'Voy a anotarlo en mi cuadernito. Gracias.',
        'Tu regalo me ha dado un calorcito por dentro…',
        'Gracias… Me cuesta decirlo, pero estoy muy contento.',
        'Perdona que pregunte… ¿Cómo se te ocurrió regalarme esto?',
        'Ya lo tengo… Me acordaré mucho de tu detalle.',
        '¿Lo elegiste para mí? Qué detalle tan bonito.',
        'Gracias… Ay, ¿me he puesto rojo? Qué vergüenza.',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Ay, justo lo que tanto deseaba!',
        'Hasta recuerdas mi deseo al detalle… Qué bien.',
        'Gracias. De la alegría hasta me arden las manos.',
        'Ay, perdona… Al emocionarme me tiemblan las manos.',
        'Lo deseaba tanto y ahora me da un poco de apuro…',
        'Anotaré la fecha en la primera página para acordarme de ti.',
        'Se me saltan las lágrimas… Pero es de alegría, ¿eh?',
        'Aquí está el regalo que esperaba… No sé qué decir.',
        'Gracias. Para mí es el mejor regalo del año.',
        'Esto… ¿Puedo darte las gracias otra vez? Una es poco.',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Esto… Te guardo tu regalo. Ven cuando puedas.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aceptaste mi regalo… Temía haber hablado muy bajito.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Qué casualidad encontrarte por aquí…',
        'Si las cajas quedan alineadas, me vuelvo a mirarlas de lejos.',
        'Si se acerca un cordero, ¿puedo acariciarlo? ¿No embestirá?',
        'El patio es enorme al lado del almacén. Aún me cuesta habituarme.',
        'La vagoneta no suena como el carrito que uso para las cajas.',
        'El mar no se acaba… Me agobia un poco no poder contar las olas.',
        '¿También de paseo? Si no te importa ir despacio, ¿te acompaño?',
        'Hasta recuerdo dónde va cada piedra del camino… Qué apuro.',
        'Cuando calienta el sol me gusta parar bajo un árbol.',
        'Con calma y un poco de brisa pasaría horas junto al agua.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve… Qué alivio tener las cajas apiladas bajo techo.',
        'Me queda grande el impermeable y se me caen las mangas.',
        'Con la lluvia y lo bajito que hablo, ¿me oyes bien?',
        'Si llueve, prefiero alejar las cajas de la puerta.',
        'Esquivo los charcos. Me da corte que chirríen los zapatos.',
        'Con lluvia, si hay poca gente, me gusta salir a pasear.',
        '¿Sin impermeable? No te mojes mucho… ¿Te traigo uno?',
        'Vi un goteo en el alero del almacén. Ya lo he apuntado.',
        'Las gotas en el impermeable suenan como toques suaves en la puerta.',
        '¿Buscamos un alero donde esperar a que escampe?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Esto… Hoy había pensado en pedir {item}.',
        'La verdad… Llevo tiempo deseando recibir {item}.',
        'He apuntado mis deseos. Mira… {item}.',
        'Si te viene bien, ¿me buscas algo de la lista? {item}.',
        'Te leo mi lista de deseos bajito… {item}.',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tu regalo está listo! ¿Adivinas qué he elegido?',
        '¡Ven a por tu regalo! ¡Quiero verte la cara al recibirlo!',
        '¡Hasta tomando notas pienso que aún no tienes mi regalo!',
        '¡He marcado la fecha! Hoy puedes recoger mi regalo.',
        '¡Aquí tienes tu regalo! Dime si te gusta, ¿eh?',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¡Mira, ese frasco ha cambiado de color!',
        '¿Por qué salen las lombrices tras la lluvia? ¡Qué intriga!',
        'Deja que anote esto… ¡Ya! ¿Qué pasa?',
        '¡Hasta si falla el experimento quiero saber qué cambió!',
        '¿Huelen igual las cosechas? ¿Cuántas distingues a ciegas?',
        '¡Chis! No toques el frasco. El polvo está bajando.',
        'Anoche soñé un experimento. ¡Al despertar lo apunté!',
        'Échame una mano. ¿Lo ves más azul o morado?',
        '¡Ay, ya llené otro cuaderno! Tendré que buscar uno nuevo.',
        '¿Algo curioso en el patio últimamente? ¡Cuéntamelo!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda! ¿Para mí? ¿Cómo se te ocurrió hacerme un regalo?',
        'Con tu regalo me late el corazón a mil. ¿Cuento los latidos?',
        '¡Mil gracias! ¿Lo dibujo en mis notas? ¡En pequeñito!',
        'Una pregunta… ¿En qué te fijas al elegir un regalo?',
        '¿Por qué se te ocurrió darme esto? ¡Qué sorpresa!',
        '¡Gracias! ¡Esto va al principio de mis notas!',
        'A ver de cerca… ¡Hala! ¿Dónde lo encontraste?',
        'Ay, ¿qué iba a preguntarte? ¡De la emoción se me fue!',
        '¡Qué ilusión! ¿Volverás a verme pronto?',
        '¡Gracias! ¿Me bastará una regla para medir tanta alegría?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es eso! ¿De dónde lo sacaste?',
        '¡Lo dibujé mil veces! Mira, justo en esta página.',
        'Respiro hondo para calmarme… ¡Qué va, imposible!',
        '¿Hasta mi deseo recuerdas? ¡Qué memoria tienes!',
        '¡Genial! Anotaré todo antes de que se me olvide.',
        '¡Dibujaré una estrella en esta página para encontrarla!',
        '¡Ni imaginándolo mil veces pensé que me alegraría tanto!',
        '¡Gracias! ¡Deseo cumplido! ¿Y por qué tengo más preguntas?',
        '¡Cómo late mi corazón! ¿Anoto también esta emoción?',
        '¡Cuéntame! ¿Cuánto pasó entre encontrarlo y dármelo?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Tu regalo está listo! ¡Ven a recogerlo!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Ya tienes tu regalo! ¿Era lo que te imaginabas?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Mira! ¿Has visto hormigas llevar cosas más grandes que ellas?',
        '¿Esos círculos en el agua son burbujas de peces o cosa del viento?',
        '¡Qué hojas tan curiosas recogí! Las prensaré en mi cuaderno.',
        'Si todos los corderos pastan hacia un lado, ¿huele mejor esa hierba?',
        '¡Quiero ver dentro del mineral! ¿Y si esconde algo nuevo?',
        'A veces el mar es azul, otras verde. ¿Y si cambiamos de ángulo?',
        '¡Desde otro ángulo casi no reconocí la misma flor! ¡Qué pasada!',
        '¿Has medido tu sombra? ¿A qué hora es más corta?',
        'Cierra los ojos y escucha. ¿Cuántos sonidos distingues?',
        'Si se te posa un bicho en el hombro, ¿te quedas así para que lo vea?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Llueve! ¿Cuántas lombrices saldrán a tomar el aire?',
        '¿Has visto las gotas caer en un charco? ¡Qué círculos tan bonitos!',
        '¡Llevo el cuaderno bajo el impermeable y quiero tomar notas ya!',
        '¿Por qué huele así la tierra al llover? ¡A apuntarlo!',
        '¿Por qué son tan redondas las gotas en las hojas? ¡Qué curioso!',
        '¡Qué calor con el impermeable! Pero si no, adiós cuaderno.',
        '¿Adónde irán los caracoles con la casa a cuestas al llover?',
        'Llené un frasquito de lluvia. ¡Luego miraré qué lleva!',
        'Si truena, contaré los segundos desde el relámpago. ¿Pruebas?',
        '¿Saldrá el arcoíris? ¡Quiero medirlo de punta a punta!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Qué curiosidad! ¿Tienes algo de esto? {item}.',
        '¡Ya dibujé {item}! ¡Qué ilusión me haría un regalo así!',
        '¡Qué ganas de recibir algo de mi lista! Mira: {item}.',
        '¿Adivinas qué puse en mi lista? Je, je… ¡{item}!',
        '¡Ya sé qué pedir! ¡Me haría mucha ilusión recibir {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¿Eh? Ah, mis notas dicen que te falta recoger el regalo.',
        'Tu regalo está listo… Sí, es hoy cuando puedes recogerlo.',
        'Tengo un regalo para ti. He comprobado que es el tuyo.',
        '¿Dónde anoté lo del regalo? Ah, sí… ¡Recógelo hoy!',
        'Te preparé un regalo. Cuando pases, acuérdate de él.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Mmm… Perdona, ¿ya estás aquí? Le daba vueltas a algo.',
        '¿Tres resultados iguales por azar? Tendré que repetirlo.',
        'Je, un momento… Estas cifras me chirrían.',
        'Mira la hoja con la lupa. ¿Ves cómo se ramifican los nervios?',
        'Refuté mi hipótesis de ayer. Menos mal que insistí.',
        '¿Eh? Perdona, al pensar me distraigo con facilidad.',
        'Llevo tres días sin resolver un asunto curioso.',
        'Siempre que leo me pregunto si hay pruebas.',
        'Llené el cuaderno y aún me queda un mar de dudas.',
        'Siéntate… Digo, hay una silla libre. No te quedes de pie.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Eh? ¿De verdad es para mí? Vaya, muchísimas gracias.',
        '¡Por estar leyendo casi ni veo tu regalo! Gracias.',
        'A ver, de cerca… Mmm, está muy bien.',
        'Gracias. Ah… Todavía tengo el cuaderno en la mano.',
        '¿Cómo se te ocurrió? Ya estoy indagando otra vez…',
        'Gracias. Siempre quiero verlo todo con lupa.',
        'Gracias. Perdona el despiste, andaba en mis cosas.',
        'Me lo quedo encantado… En serio, me hace mucha ilusión.',
        'Anotaré tu detalle, que solo apunto experimentos.',
        '¿De verdad pensaste en mí? Quiero decir… Gracias.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Anda, justo lo que tenía en mente!',
        'Miremos dos veces… Je, sin duda, ¡es eso!',
        'Vaya… De la alegría se me ha escapado una carcajada.',
        'Iba a buscarlo al terminar esta investigación.',
        'Curioso. Tanto desearlo y aún me sorprende recibirlo.',
        'Qué sorpresa… Un momento, que ordene mis ideas.',
        '¡Con las ganas que tenía! Te lo agradezco de veras.',
        'Con tanta alegría hasta he olvidado lo que investigaba.',
        'Estoy tan contento que ni sé qué decir… ¡Mil gracias!',
        'Mmm, gracias de corazón. Lo cuidaré como merece.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'No olvidé tu regalo. Pasa hoy cuando puedas.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya puedo tachar «darte tu regalo» de mis notas.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mmm… Hasta de paseo suelo darle vueltas a algo.',
        'Si una oveja descansa siempre en el mismo sitio, ¿es casualidad?',
        'Escucha el ritmo de las olas… Je, ya estoy contando sin querer.',
        '¿A qué velocidad van las nubes? Me falta una referencia.',
        '¿Cuánto más suena la vagoneta llena? A oído es difícil saberlo.',
        '¿Cuántos grados varía el estanque en un día? Quiero medirlo.',
        'Pensando se acorta el camino. ¿Voy más rápido o no me fijo?',
        '¿Hojas opuestas o alternas? Lo miraré bien antes de anotarlo.',
        'Un paseo agiliza la mente. Al menos a mí me ha funcionado.',
        'Tú a la izquierda y yo a la derecha… Je, por costumbre.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Anda, llueve… Estaba tan ensimismado que ni me enteré.',
        'Me avisaron y me puse el impermeable. Je, menos mal.',
        'Unas gotas suenan secas y otras huecas. ¿A qué se deberá?',
        'El cuaderno va guardado. Tendré que memorizarlo todo.',
        '¿Se deduce el desnivel del suelo por la forma de los charcos?',
        '¿Me dirá el grosor de las nubes cuánto durará la lluvia?',
        'Una gota y se empaña la lupa. Difícil ver detalles así.',
        'De tanto mirar los charcos al llover, una vez pisé uno.',
        'La lluvia ayuda a concentrarse. A mí, al menos, me funciona.',
        'Al escampar quiero ver qué asoma de la tierra húmeda.',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tras pensarlo mucho, me gustaría algo de esta lista: {item}.',
        'Mmm… Hasta al salir pensaba en {item}.',
        'He anotado en el cuaderno lo que me gustaría recibir: {item}.',
        'Hay algo que me intriga. Ando buscando {item}.',
        'Últimamente no dejo de pensar en {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Oye, acuérdate de tu regalo! ¡Te lo reservé a ti!',
        '¡Te guardo tu regalo! ¿Vienes ya a por él?',
        '¡No suelto tu regalo hasta que lo tengas bien sujeto!',
        '¡No elegí tu regalo al azar! Ven a ver si te gusta.',
        'Coge tu regalo, anda. Luego atiendo a los clientes.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Te reconocí por tus pasos! Bah, solo tengo buen oído.',
        '¿Aprendemos nudos? Dame la mano. Una vuelta, despacio.',
        '¡La etiqueta hacia fuera! ¿Tengo que explicarte por qué?',
        '¡Siéntate ahí! ¡Me duelen las piernas de verte de pie!',
        '¡Tan pequeño no se lee! Escribe en grande, que sobra papel.',
        'Sécate las suelas con ese trapo. ¡No quiero levantarte!',
        'Dobla la esquina si pincha. ¡Trae, que te vas a cortar!',
        '¡Solo aprieto el sobre para cerrarlo! ¿Quién lee cartas?',
        'Si se afloja mi nudo, ¡búscame! Bah, no se aflojará.',
        'No bebas aún, que el té quema. Te lo dejo enfriar.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Destinataria… Quili? ¡Qué raro recibir regalos! Gracias.',
        '¡Vaya regalo! Creí que venías a hacer un envío. Gracias.',
        '¡Ni hablar de anotarlo en las cuentas! ¡Es para mí!',
        'Vale, vale, lo acepto. ¡Espera, aún no te di las gracias!',
        '¿Me has traído un regalo? ¡Pasa a beber agua antes de irte!',
        'Tu gusto no está mal… ¡Vale, está muy bien! Me lo quedo.',
        'Tardé por si llevaba lacre en las manos. ¡Sí que me gusta!',
        '¿Lo has elegido tú? Entonces… Gracias. En serio.',
        '¿Y qué si apunto la fecha? ¡Podré alegrarme por un regalo!',
        '¡Ya lo tengo! No sonreía… Vale, me alegra un poco.',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es eso! ¿He gritado mucho? ¡Es que me alegra!',
        '¿Recuerdas mi lista de deseos? Bah, buena memoria…',
        '¡Justo lo que quería! ¿Me lancé? Bueno, un poquito.',
        '¿Que cuánto lo esperaba? No mucho… ¡Vale, un montón!',
        'Quería agradecerlo con calma y ¡apenas me sale la voz!',
        '¿Que si me gusta? ¡Mírame la sonrisa!',
        '¿Cómo lo elegiste? ¡Anda, siéntate y cuéntamelo!',
        '¿Tu nombre al dorso? ¡Para saber a quién darle las gracias!',
        '¡No lo cambio por nada! Me lo has traído tú.',
        'Sí, justo lo que quería. Gracias… ¡Y lo repetiría!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Ven a por tu regalo, que no dejo de pensar en él!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya te he dado el regalo. ¡Dime si te gusta, anda!',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¿Y qué si salgo a pasear? ¡Sigo pensando en cómo hacer nudos!',
        'Veo un nudo torcido y lo rehago. ¡Estas manos van por libre!',
        'Si la lona no cubre bien, tiro de ella. ¡La carga no puede mojarse!',
        'Abróchate el cuello, que la brisa lo levanta. ¡Yo no te lo arreglo!',
        'Si quieres pasear conmigo, dilo… ¡Vale, iré más despacio!',
        'Si llega olor a flores al mostrador, ¡diré que me regalaron flores!',
        'Si hay donde sentarse, paramos. ¡No he dicho que esté cansada!',
        '¡No te esperaba! Salí a pasear y coincidimos, ¿vale?',
        '¿Y qué si llevo un caramelo? Por si alguien no ha comido.',
        '¡Una etiqueta torcida me molesta hasta desde la otra acera!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Si llueve, compruebo la lona antes que nada. ¡Ya me ocupo yo!',
        '¿Llevo torcida la capucha? ¡Podías haberlo dicho antes!',
        '¿Sin impermeable? ¡A cubierto, que luego me toca buscar toallas!',
        'Si la lluvia retrasa un envío, aviso. ¡Nada de hacer esperar!',
        '¡Rodea los charcos! Si se te mojan los zapatos, te avisé.',
        'Oír la lluvia golpear los paquetes me hace un nudo en el estómago.',
        '¡Llevo doble nudo! Si llevas impermeable, átalo bien.',
        'Suena bien la lluvia… ¡No he dicho que quiera quedarme!',
        'Si se te mojan los zapatos, ¡cámbiatelos! No quiero que te resfríes.',
        'Al escampar, un té en el mostrador… ¡Solo porque pilla de paso!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Qué va, yo no pienso en {item}! …Bueno, vale, un poquito sí.',
        'Apunté {item} en mi lista… ¡Ni se te ocurra leerlo en voz alta!',
        '¿{item}? ¡Si solo lo pienso de vez en cuando!',
        'Si me regalaran algo de esto… ¡Vale, me alegraría! {item}.',
        '¡Lo digo una sola vez! Hoy he pedido {item}.',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Antes de irte, ven a por tu regalo. Ya está listo.',
        'En mi carpeta dejé una nota para acordarme de tu regalo.',
        'Tu regalo está listo. Me gustaría dártelo en mano.',
        'Desde que recibí tu regalo quería tener un detalle contigo.',
        'Tu regalo está listo. Pasa hoy cuando puedas. Te espero.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hola! Siéntate. Esa silla siempre la reservo para ti.',
        'Sin prisa, te escucho. Aún no cierro la carpeta.',
        'Una señora charló media hora y solo pidió una bolsa de sal.',
        'Repaso la lona por si cambia el tiempo en el camino.',
        'Si se corre la tinta, prefiero repasarlo con el cliente.',
        'Me quedo tranquilo cuando llega el pedido a tiempo.',
        '¿Algo que quieras encargarme? Sin prisa, te escucho.',
        'Una vez esperé un buen rato un paquete junto a un niño.',
        '¿Mucho ajetreo? Si quieres descansar, me siento contigo.',
        'Guardo lacre de sobra por si algún cliente lleva prisa.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Gracias. Deja que apoye la carpeta.',
        'Creía que venías a hacer un pedido… Qué alegría, gracias.',
        'Lo acepto encantado. Gracias de verdad.',
        'Gracias. Lo recordaré como recuerdo cada encargo.',
        'Elegir lleva su tiempo. ¿Me cuentas cómo lo hiciste?',
        'Qué detalle venir a traerlo. Descansa antes de irte.',
        'Gracias… Sonreiré cuando lo recuerde por el camino.',
        'Me encanta. Gracias por acordarte de mí con tanto cariño.',
        'Lo elegiste tú, ¿verdad? Se nota. Me gusta mucho.',
        'Gracias de corazón. Siempre recordaré que me lo diste tú.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Cómo has dado justo con esto? Qué sorpresa tan bonita.',
        'Qué alegría… Se me ha olvidado lo que iba a decir.',
        'Sí, es eso… Con las ganas que tenía de recibirlo.',
        'Perdona… Me has emocionado tanto que me faltan las palabras.',
        'No esperaba que te tomaras mi deseo tan en serio.',
        'De niño esperé algo que nunca llegó. Esta vez… sí.',
        'Iba a decirte mil cosas y solo me sale una… Gracias.',
        '¿Puedo mirarlo un rato más? Me hace tanta ilusión…',
        'Necesito sentarme un momento… ¿Te sientas conmigo?',
        'Suelo escuchar deseos. Hoy se cumplió el mío… Gracias.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Ya está listo tu regalo. Pasa hoy cuando puedas.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Te he dado mi regalo en mano, tal como te prometí.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hasta de paseo pienso en mi carpeta de pedidos. Es la costumbre.',
        'No hay prisa por llegar. Cuéntame lo que quieras, con calma.',
        'Al oír las ruedas pienso si también las oye quien espera su envío.',
        'Si veo acercarse un barco, pienso en quién lo espera en tierra.',
        'Si me bala un cordero, espero hasta el final. ¿Y si quiere decir algo?',
        'Para repartir, miro antes el estado del camino que la distancia.',
        'Hasta con sol llevo la lona para los envíos, por si acaso.',
        '¿Mucho lío? Por mucho que tengas que hacer, recuerda descansar.',
        'Con cada envío espero oír que era justo lo que querían.',
        'En un sitio tranquilo ordeno mejor lo que quiero decir.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve, pero revisé dos veces la lona antes de salir.',
        'Si llevas impermeable, abróchate el cuello para que no entre agua.',
        'Si la lluvia retrasa una entrega, siempre aviso al cliente.',
        'No corras, que las losas resbalan con la lluvia. Te acompaño.',
        'Los carros salpican los charcos. Mejor apartémonos un poco.',
        'Si con la lluvia se me escapa algo, ¿me lo repites, por favor?',
        '¿Cuánto durará la lluvia? Si quieres contarme algo, tengo tiempo.',
        'Cuando llueve, repaso el lacre de las cartas por si entra agua.',
        '¿Zapatos mojados? Tengo un paño seco detrás del mostrador.',
        'Qué bien sienta oír la lluvia y charlar contigo sin prisas.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Te cuento mi deseo… Me haría ilusión recibir {item}.',
        'Si hoy tienes un rato, ¿podrías buscarme {item}?',
        'Llevo varios días deseando conseguir {item}.',
        'También hay cosas que me gustaría recibir… {item}.',
        'Recibir {item} hoy me alegraría el día.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Los astros te eligen! Ven a por tu regalo.',
        'Una estrella en mi mapa me recuerda tu regalo. ¿La ves?',
        'Tu regalo está listo. ¡Alarga la mano y se romperá el sello!',
        '¡Por fin! Estaba custodiando tu regalo.',
        '¡Juro por mi varita estelar que este regalo es solo tuyo!',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Justo a tiempo! ¡Mi varita estelar ha despertado!',
        '¿Un mazo? ¿Tú has visto un mazo que lance hechizos?',
        '¿Dónde quieres ver las estrellas? Ahí abro un tragaluz.',
        'Este círculo mágico… ejem, es mi plano de cimientos.',
        'A esa viga le falta media pulgada. ¿Te presto el metro?',
        '¿Dices que he estado genial? …¿Puedes repetirlo?',
        'Mis cálculos lo revelan… Al alero le falta un pie.',
        'Oye, la madera habla. Dice que este clavo está flojo.',
        'Si libero el poder de mi ojo… ¡Eh, deja mi parche!',
        '¿Ya sabes qué construir? Yo ya tengo el conjuro.',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡En nombre de los astros, acepto tu regalo!',
        '¿Un regalo para mí? ¡Se me ha olvidado el conjuro!',
        'Me encanta tu regalo. Acércate un poco… Gracias.',
        '¡Declaro que tu regalo es el mayor tesoro de hoy!',
        '¡Ni los astros previeron tu regalo! ¡Gracias!',
        'He soltado la varita para recibir tu regalo a dos manos.',
        'Ya me cansaba de dibujar. ¡Tu regalo llega justo a tiempo!',
        'Voy a ponerle nombre a tu regalo. ¿Qué tal Lucero?',
        '¿Tanto se me nota la sonrisa? Es que me encanta.',
        'Gracias. Marcaré este día con una estrella en el calendario.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Justo lo que pedí! ¡Mi magia funciona! ¡Gracias!',
        'Solo se lo dije a una estrella fugaz. ¿Cómo lo sabías?',
        '¡Lo has encontrado! ¿Puedo sonreír un rato a escondidas?',
        'Iba a darte las gracias muy seria… ¡Qué alegría!',
        '¡Has cumplido mi deseo! ¿Tú también haces magia?',
        '¡Diez bocetos fallidos y tú me traes el original!',
        '¡Justo lo que quería! ¡Eres mi mano derecha desde hoy!',
        'Tanto esperar… ¡Por fin lo veo! Gracias.',
        '¡Adivinaste mi deseo! ¿Ni el parche oculta mis secretos?',
        '¡El tesoro que tanto deseaba! Pellízcame, anda.',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo está listo. ¡Ven a romper el sello estelar!',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya tienes mi regalo. ¡Por los astros, no me he sonrojado!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya tengo tu regalo. Ven a verlo cuando quieras.',
        'Esperando darte tu regalo, até tres veces el lazo del conejo.',
        '¿Tienes un momento? Quiero darte tu regalo en mano.',
        'Ven a por tu regalo. Me llevó un buen rato elegirlo.',
        '¡Mi conejito y yo te esperamos con tu regalo! ¡Mira sus orejas!',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Hola! Dejo la viga para no darte un golpe.',
        'A ver, ¿lleva torcido el lazo mi conejito?',
        'Quiero hacer un arco para mis rosales de flores rosadas.',
        'Mira cómo se riza esta viruta. ¡Parece una rosa!',
        'Yo puedo con la viga. ¿Le proteges las orejitas al conejo?',
        '¿Te subirías conmigo a un columpio doble en el jardín?',
        '¿Qué tono de rosa te gusta? A mí, el de la flor de melocotón.',
        'Con unos recortes le hice una mecedora al conejito.',
        'Toca el pasamanos. Lo dejé suave como un pétalo.',
        '¿Quedaría cursi tallar dos corazones en el banco?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Gracias! Tu regalo llegó justo al sacudirme el serrín.',
        '¿Para mí? Creía que querías que te echara una mano.',
        '¿Lo has elegido para mí? Me arden las mejillas.',
        '¡Me encanta! Ven, conejito, mira tú también.',
        'Dejé las manos libres para recibir tu regalo. ¡Gracias!',
        '¡Gracias por pensar en mí! Hoy trabajo con más ganas.',
        'Me diste tu regalo y no supe ni dónde poner las manos.',
        'Al recibir tu regalo miré si aún tenía serrín en las manos.',
        'Me quedé sonriendo como un tonto. ¡Gracias por el regalo!',
        '¡Qué buen gusto! Tu regalo me enamoró nada más verlo.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Es justo eso! Anoche soñé que me lo regalabas.',
        'Te acordaste de lo que quería… ¡Qué ilusión!',
        '¡Por fin! ¿Oyes mi corazón? ¡Suena más que el martillo!',
        '¡Se ha cumplido mi deseo! ¿Te puedo dar un abrazo?',
        'Se lo susurré al conejito… ¿Tú también oíste mi deseo?',
        '¡Lo que más quería! Me voy a sentar un segundo.',
        '¡Lo deseaba tanto! Se me saltan las lágrimas de alegría.',
        '¡Justo lo que quería! Gracias… Me sudan las manos.',
        '¿Cómo lo encontraste? Cuéntamelo desde el principio.',
        'Voy a anotar la fecha. Hoy has hecho realidad mi sueño.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Elegí tu regalo con más mimo que una cinta rosa. ¡Ven!',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Darte mi regalo me puso más nervioso que izar una viga!',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Aquí tienes tu regalo! Ni un céntimo, palabra.',
        '¡Te guardo un regalo! Ven a por él y déjate de cumplidos.',
        '¡Tu regalo no tiene precio! Ven a recogerlo.',
        '¡Ven a por tu regalo! ¡En confianza sobran los cumplidos!',
        'Te traje un regalo del norte. ¡Ven a verlo!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! ¿De dónde quieres historias? ¡Conozco mundo!',
        '¡En el comercio, las cosas claras! Pregunta sin miedo.',
        '¡Quisieron colarme cobre por plata! ¡Como si no se notara!',
        '¡Tres días de camino y las suelas hechas polvo!',
        '¿Charlamos? ¿Una historia de buen género o de falsificaciones?',
        '¡En el norte encuentro un buen puesto de té a ciegas!',
        '¿Cuál es el precio más disparatado que has oído?',
        '¡Siéntate a charlar un rato, que así descanso yo también!',
        'No basta mirar el color. ¡Palpo la tela y no me engañan!',
        '¡Me alegra un trato, pero aún más encontrar buena compañía!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¡Ja, ja! ¿Esta vez no hay que dar cambio?',
        '¡Mil gracias! Así da gusto, con gente franca y generosa.',
        '¡Qué joya! ¡Ni loca la pongo en venta!',
        '¡Hasta una veterana como yo admira tu buen ojo! ¡Gracias!',
        '¡Lo acepto sin rodeos! ¡Este favor no se me olvida!',
        '¡Gracias! Justo a mi gusto. ¡Qué puntería!',
        '¡Reviso todo el género y tu cariño sí que es auténtico!',
        '¡Me lo quedo! ¡Ni por todo el oro del mundo lo vendo!',
        '¡Gracias! Solo por esto mereció la pena el viaje.',
        '¡Qué ojo para elegir! ¿Comparamos técnicas un día?',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Justo lo que esperaba! ¿Dónde lo has encontrado?',
        '¡Con todo lo que he viajado, tu regalo es el que más me gusta!',
        '¡Das con mejores tesoros que yo, que recorro medio mundo!',
        '¡Lo reconocí enseguida! Es el tesoro que esperaba.',
        '¡No vendo esta maravilla por todo el oro del mundo!',
        '¡Ja, ja! ¡Ni cerrar un gran trato me alegra tanto!',
        '¡Tantos años de ruta y vas tú y me dejas de piedra!',
        '¡Ni en el libro de cuentas se anota tan bien un deseo!',
        '¡Desde hoy tienes una amiga para siempre! Palabra de Celin.',
        '¡Mil gracias! ¡Me reiré por el camino al recordarlo!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Te guardo tu regalo! Venga, pasa a por él.',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¿Ves? ¡El regalo es tuyo y no te cobro ni un duro!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡De paseo charlo con la gente y me entero de los precios!',
        '¡Me gusta ver en la finca cómo se hace el buen género!',
        '¡La lana hay que mirarla bien! No juzgo de lejos.',
        'Cada vez que atraca un barco quiero ser la primera en ver qué trae.',
        '¡Con los minerales aprendí a la fuerza! Primero ver, luego negociar.',
        '¡Si buscas algo bueno, dímelo sin rodeos!',
        '¡Tantos años en ruta y aún me encanta lo acogedora que es la finca!',
        '¿Que quieren tirarme el precio por los suelos? ¡Ni hablar!',
        'Si vuelvo por el este, ¡miraré qué telas están de moda!',
        '¡El género se mira con buena luz! Así se ve la calidad.',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Si llueve en ruta, ¡lo primero es ajustar bien la lona!',
        '¿Charlamos bajo la lluvia? ¡Tengo mil historias del camino!',
        'Cambié este impermeable en el sur. ¡No cala ni una gota!',
        '¡Con lluvia prefiero dar un rodeo a atascarme en el barro!',
        '¿Sin impermeable? ¡Busca techo! Mojarse retrasa el viaje.',
        '¡Ojo al revisar el género! Si está mojado, engaña el aspecto.',
        '¡Ojo con los charcos! Con los pies mojados no llegarás muy lejos.',
        '¡Pararte a escucharme bajo la lluvia sí que es amistad!',
        'En tantos años, creo que he andado más con lluvia que con sol.',
        '¡Al escampar te contaré cómo hice de una lona un techo en ruta!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          '¡Traigo historias de norte a sur! ¿Cuál quieres oír?',
          '¡Quien pase, que salude! ¿Qué tal mi voz?',
          '¡Eh, tú! ¡Sí, tú! ¡Ven a echar un vistazo!',
          '¡Yo, Celin, lo pregono en todas partes! ¡Precios claros!',
          'Pregonar tiene su arte. ¡Buena voz y ojos bien abiertos!',
          '¡Con este gesto se reconoce a Celin desde media calle!',
          '¿Me ayudas a pregonar? ¡A ver quién tiene mejor voz!',
          '¿Curiosidades del norte o del sur? ¡Ven a charlar!',
          '¡Aunque me duela el brazo, saludo! ¿Y si pasa alguien que conozco?',
          '¡Pasen, no se lo pierdan! ¡Vengan a charlar un rato!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hablemos claro. ¡Hoy me haría ilusión recibir {item}!',
        'Ya por el camino iba pensando en {item}.',
        '¡No escondo mi lista de deseos! Mira, {item}.',
        '¿Tienes algo de esta lista? Ando buscando {item}.',
        '¡Por lejos que vaya, siempre pienso en {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'El regalo lleva rato listo. Pasa hoy a recogerlo.',
        'Te guardo un regalo. Gratis y sin regateos.',
        'Ven a por tu regalo. ¡Para eso no hace falta balanza!',
        'No olvides tu regalo, que hoy mi memoria trabaja para ti.',
        'Tu regalo está listo. Si hoy pasas por aquí, llévatelo.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Ya estás aquí! Pulí la balanza. ¿A que reluce el latón?',
        '¿Que si me cansa la ruta? Preguntemos a la balanza.',
        '¿Has probado a pesarte en una balanza? Es broma…',
        'Una vez huí de la lluvia con mi balanza y tomé tres teteras.',
        'Sin prisas. Mira bien antes de decidir.',
        'Siéntate a descansar. Tengo té, aunque ya estará frío.',
        'Ayer me ofrecieron una pesa trucada. Les señalé la puerta.',
        'Diez años con esta balanza y aún es más exacta que yo.',
        'Pregunta sin reparos. Lo que sepa, te lo diré tal cual.',
        'Dime la verdad, ¿me echabas de menos a mí o a mi balanza?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Habrá que pesarlo… Es broma, mil gracias.',
        'Mmm, qué buen regalo. Muchas gracias.',
        '¡Hasta mi balanza se ha quedado de piedra con tu regalo!',
        'Gracias. Lo acepto y no lo vendo por ningún precio.',
        'Qué buen ojo. El comercio se te daría de maravilla.',
        'Lo acepto encantado. La próxima vez tendrás té caliente.',
        'Muchas gracias… Esta vez va en serio, sin bromas.',
        '¿Quieres que te deba un favor? Encantado de debértelo.',
        'Tu detalle pesa demasiado para mi balanza. ¡Gracias!',
        'Gracias. Recordarlo me hará compañía en las rutas largas.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… Justo lo que deseaba. ¿Dónde lo encontraste?',
        'Aún hacía mis cálculos y tú ya cumpliste mi deseo.',
        'Con la labia que tengo y hoy me dejas sin palabras…',
        '¡Si se pesara esta alegría, mi balanza no aguantaría!',
        'Gracias… Un segundo, que asimile esta alegría.',
        'Y yo que pensaba dar una vuelta. ¡Me ahorras la caminata!',
        'Je, hasta recuerdas mi deseo. Qué alegría me das.',
        '¡Muy bien! La próxima copa la pago yo, sin discusión.',
        'Mi balanza lleva diez años oyéndome. Hoy le hablaré bien de ti.',
        'En eso de buscar tesoros ganaste tú. Me quito el sombrero.',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te guardo un regalo. Ven hoy cuando puedas.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ahora que tienes mi regalo, ¿a que mi aprecio pesa lo suyo?',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salgo a estirar las piernas. De paso, la balanza se pasea.',
        '¿Creerá un cordero que mi balanza sirve para afilar cuernos?',
        '¿Cuánto lleva una vagoneta? A ojo me acerco bastante.',
        'Tras sentir la brisa del mar, limpio el salitre de la balanza.',
        'Pasear por el patio sienta mejor que cualquier día de ruta.',
        '¡Si estás aquí! Quería contarte algo… Vaya, se me ha ido.',
        'Me fijo en si la cosecha es uniforme. Así calculo mejor el peso.',
        'Con carga se pisa distinto. ¿Lo escuchamos la próxima vez?',
        'Me gusta el sol. Hasta calienta el latón de la balanza al tacto.',
        'Despacio, por estos viejos huesos… Es broma, ¡no soy viejo!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Tres capas de tela protegen mi balanza. ¡Va más abrigada que yo!',
        'Mi impermeable tiene años y dos remiendos, pero aún aguanta.',
        'Si llueve en ruta, paro a oír la lluvia con mi balanza.',
        '¿Cuánto pesará esta lluvia? Je, mi balanza no da para tanto.',
        'Despacio, que resbala. Yo me levanto, ¿pero y la balanza?',
        'Con lluvia apetece té y charla. ¿Me haces compañía?',
        'Me gusta el cielo en los charcos. Lástima no poder venderlo.',
        'Si llueve, calculo la ruta. También cuestan las suelas.',
        '¿Buscamos un alero? Con sitio para dos y una balanza basta.',
        'Al escampar miraremos el camino. Hasta con prisa, ojo al suelo.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          '¡Ven a saludar! El viaje puede esperar un momento.',
          'Mi balanza no miente. Si dudas, prueba a pesar tú.',
          'Acércate sin miedo, que mirar sigue siendo gratis.',
          '¿Has oído mi saludo? Venga, devuélvemelo con la mano.',
          'Atraer clientes es como pulir la balanza. Hace falta paciencia.',
          '¿Conoces la historia de una balanza viajera? ¡Ven a escuchar!',
          'Me suena tu cara… Je, es broma. Siéntate a charlar.',
          'Con un saludo, hasta quien llega de nuevas ya es de casa.',
          'Precio justo y peso exacto. Llevo diez años diciéndolo con orgullo.',
          'Con tanto saludar, quizá haga nuevas amistades.',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Entre tú y yo, va en serio… Qué ganas de recibir {item}.',
        'Ya le conté mi deseo a la balanza. Ahora te toca… {item}.',
        'Llevo todo el viaje pensando en mi lista de deseos… {item}.',
        'En los tratos regateo. En los deseos, voy al grano… {item}.',
        '¿Adivinas qué he pedido esta vez? ¡{item}!',
      ],
    },
  },
  commerce: {
    female: {
      // 用途：蜜可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Tilín, tilín! Ya envolví tu regalo de vuelta, ¡ven a buscarlo!',
        '¡Tardé un montón en elegir tu regalo! Deja las cuentas y ábrelo.',
        'Tu regalo de vuelta está junto al mostrador, ¡te lo guardo yo!',
        '¡Oye! Te preparé un detalle de vuelta, ¡cógelo bien!',
        'Ya le puse el lazo a tu regalo. ¡Si tardas, tocará la campanilla!',
      ],
      // 用途：蜜可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Tilín, tilín! ¡Al fin llegas! Hoy la calle bulle de visitas.',
        '¡Oye, no soy una niña! ¡Soy la directora comercial, no te confundas!',
        'Recorrí tres calles tocando la campanilla. ¡Lo bueno se vende caro!',
        '¿Ves esta campanilla de latón? ¡La agito y todos se giran!',
        '¿Quién colgó el cartel tan alto? ¡De puntillas también pongo precios!',
        'Calculé el margen de hoy. ¡Pon lo más buscado y volará!',
        '¡No me toques la cabeza! Ser ágil por la calle no es ser pequeña.',
        '¡Qué buena energía traes hoy! ¡Vamos a llenar todas las tiendas!',
        '¡Un turista elogió la tienda y di dos vueltas a la plaza!',
        'Qué pena guardar tesoros en el almacén. ¡Dámelos y los vendo bien!',
      ],
      // 用途：蜜可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¡Anda, un regalo para mí! ¡Me encanta, muchísimas gracias!',
        '¡Qué detalle tan bonito! Este no va a la balda, ¡me lo guardo!',
        '¡Jeje, gracias por el detalle! Hoy atraeré el doble de clientes.',
        '¡Menudo ojo tienes! Ni la directora comercial le saca pegas.',
        '¡Gracias por acordarte! Luego haré dos rondas extra por la calle.',
        '¡Uy, qué sorpresa! ¡Casi pierdo el ritmo con mi campanilla!',
        '¡Me encanta! Lo pondré en el lugar más visible de mi mesa.',
        '¡Gracias! Con lo detallista que eres, ni de puntillas me enfado.',
        '¡Qué bonito! ¡Pensaba que me ibas a dar otra lista de precios!',
        'Me guardo este detalle en el corazón. ¡Gracias por cuidarme siempre!',
      ],
      // 用途：蜜可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Madre mía, es justo lo que quería hoy! ¡Eres increíble!',
        '¡Adivinaste mi deseo! ¡Me entran ganas de dar tres saltos!',
        '¡Llevaba toda la ronda hablando de esto! ¡Mil gracias!',
        '¡Es el regalo que soñaba! Declaro hoy mi día más feliz.',
        'Te acordaste hasta de mi pequeño deseo… ¡casi lloro de alegría!',
        '¡Genial! ¡No quiero ni soltarlo! Gracias por mimarme así.',
        '¡Oye cómo suena mi campanilla de alegría! ¡Lo esperaba tanto!',
        'Pensaba buscarlo al cerrar, ¡y me lo traes directamente!',
        '¡Gracias! ¡Esto me alegra más que agotar toda la calle a la vez!',
        '¡Nadie me conoce como tú! Guardaré este tesoro con cariño.',
      ],
      // 用途：蜜可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '¡Ya preparé tu regalo de vuelta! Ven a abrirlo pronto.',
      // 用途：蜜可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Regalo entregado! ¡Seguro que te gusta lo que elegí!',
      // 用途：大地图点击蜜可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '¡Acabo de recorrer la calle y las visitas no se despegan del escaparate!',
        '¡Tilín, tilín! Estoy probando en qué esquina se oye más mi campanilla.',
        'Un turista preguntó por mis padres… ¡le enseñé de puntillas mi placa!',
        'Construye más parkings y posadas. ¡Con más visitas, las baldas vuelan!',
        '¡Me encanta correr por la calle al sol, con todos los rótulos brillando!',
        'Pasé frente a la pastelería y ese aroma casi me da hambre antes que a nadie.',
        '¡Mira cuánta gente! Si sacamos artículos caros, se agotarán al instante.',
        'Tendré pasos cortos, ¡pero soy la más rápida en recorrer toda la finca!',
        'Al pasar junto al parterre pensé en colgar banderines en la tienda nueva.',
        'Las buenas ventas se ganan a pie. ¡Ven a ver el paso de los turistas!',
      ],
      // 用途：大地图点击蜜可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Esta lluvia no frena mi ronda! Con impermeable, ¡la campanilla sigue sonando!',
        'Cuando llueve los turistas entran a refugiarse: ¡ocasión de oro para vender!',
        'No te rías del largo del impermeable, ¡lo elegí antisalpicaduras a propósito!',
        'Ya revisé todos los toldos: ¡los estantes y las cajas siguen bien secos!',
        'Con la lluvia hace fresco. ¡Di dos vueltas corriendo y ni sudé!',
        '¡Cuidado con los charcos! Si te mojas los pies, descansamos bajo el alero.',
        'La lluvia en el toldo suena igual que monedas cayendo en la caja.',
        'Limpié mi campanilla con hule. ¡Ni hablar de que se oxide con la lluvia!',
        '¿Ves? Con lluvia la gente mira con más calma y compra todavía más.',
        'Cuando escampe, ¡vamos a contar cuántas monedas ganaron hoy las tiendas!',
      ],
      // 用途：大地图点按有心愿的蜜可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Hoy tengo unas ganas locas de recibir {item}!',
        '¡Tilín, tilín! Estoy deseando ver {item} por aquí.',
        'Si tienes {item} por ahí, ¡me harías la directora más feliz!',
        '¡Llevo toda la ronda pensando en {item}!',
        '¡El deseo número uno de esta directora hoy es {item}!',
      ],
    },
    male: {
      // 用途：克洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'He calculado tu regalo de vuelta. Está a la derecha del escritorio.',
        'Te he preparado un detalle de vuelta. Pasa a recogerlo cuando puedas.',
        'Elegí este regalo según tus gustos. Puedes recogerlo en cualquier momento.',
        'Dejé tu regalo bien cerrado en el mostrador. No olvides recogerlo.',
        'La cortesía también exige puntualidad. Tu regalo de vuelta está listo.',
      ],
      // 用途：克洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Llegas justo a tiempo. Acabo de anotar la curva de visitas.',
        'Lo más caro acaba de agotarse… Exacto, dentro de mi modelo de precios.',
        'Mi reloj marca poco para el próximo cierre. Revisemos el stock.',
        'Mercado más margen comercial: cada unidad deja un beneficio notable.',
        'Tabulé la rotación de las ocho tiendas. Puedes revisarla cuando quieras.',
        'El flujo y la capacidad deben cuadrar. Un estante vacío cuesta dinero.',
        'Dicen que calculo demasiado, pero fijar bien los precios da fruto.',
        'Acabo de limpiar mis gafas y comprobar cada etiqueta del escaparate.',
        'Priorizar lo escaso en tienda rinde bastante más que vender en almacén.',
        '¿Ajustamos la reposición? Puedo priorizar hoy los artículos al alza.',
      ],
      // 用途：克洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Gracias por el regalo. Este gesto no se mide en cifras y lo valoro.',
        'Has elegido con muy buen criterio. Gracias por la molestia.',
        'Guardaré este regalo con cuidado. Muchas gracias.',
        'Tu detalle me ha tomado por sorpresa y me alegra de verdad.',
        'Gracias. Suelo llevar cuentas ajenas, y hoy te debo un favor.',
        'Lo acepto encantado. Con tanto trabajo, se agradece que te acuerdes.',
        'Excelente calidad; se nota que lo elegiste con esmero. Gracias.',
        'Gracias. Lo guardaré en el cajón junto a mi reloj de bolsillo.',
        'Un regalo muy oportuno. Lo acepto sin rodeos, muchas gracias.',
        'Tomo nota de este detalle. Afinaré aún más la próxima tabla de precios.',
      ],
      // 用途：克洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es justo lo que buscaba hoy. Tu ojo supera a mis gráficas.',
        'Solo lo mencioné de pasada y lo recordaste… Muchas gracias.',
        'Reconozco que me has sorprendido. Acepto este deseo con gusto.',
        'Siempre das en el clavo con mis preferencias. Gracias por el detalle.',
        'Apenas cerré mi reloj y ya lo trajiste. Hoy hay buena fortuna.',
        'Este regalo tiene mucho valor; me costará igualarlo en mi vuelta.',
        'Gracias. Recibir justo lo deseado me arranca incluso una sonrisa.',
        'Me has ahorrado recorrer medio pueblo. Me encanta, muchas gracias.',
        'Entre tantas probabilidades, recibir tu regalo es lo que más calma da.',
        'Es justo lo que esperaba. Le reservaré una línea propia en mi libro.',
      ],
      // 用途：克洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo de vuelta está listo. Recógelo cuando te venga bien.',
      // 用途：克洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entrega completada. Espero que este regalo te resulte útil.',
      // 用途：大地图点击克洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Mido la densidad de visitas por manzana. Parkings y posadas impulsan mucho.',
        'Cronometré el paso: un visitante tarda doce segundos del cruce al escaparate.',
        'Ese lote caro se agotó al salir. Mi modelo de margen no falla.',
        'Buen sol para revisar la trastienda y calcular los ciclos de reposición.',
        'Cada tienda de campaña aporta poco, pero juntas elevan mucho el flujo total.',
        'Por la tarde recorro la calle. Observar en persona vale más que un informe.',
        'Cada tienda nueva refuerza de forma constante la liquidez de toda la finca.',
        'Al subir el marketing, el efecto multiplicador del flujo resulta notable.',
        'El tránsito de esta manzana fluye bien; la gente se detiene más que ayer.',
        'Ya cerré este muestreo de datos. ¿Quieres oír mis propuestas de mejora?',
      ],
      // 用途：大地图点击克洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'La lluvia empaña las gafas, pero prefiero comprobar cada tienda en persona.',
        'La lluvia frena el paso en la calle y los clientes pasan más rato dentro.',
        'Guardé el reloj en el bolsillo interior; la humedad altera la precisión.',
        'Sin paraguas, resguárdate bajo el alero. Las cuentas pueden esperar.',
        'Lluvia constante, pero todos los toldos y trastiendas aguantan bien secos.',
        'Con menos gente en la calle, aproveché para repasar los registros de flujo.',
        'La lluvia suena tranquila; ayuda a ordenar la escala de precios semanal.',
        'Comparé días de sol y lluvia: sin roturas de stock, los ingresos aguantan.',
        'El suelo resbala un poco. Ten cuidado al recorrer la zona comercial.',
        'Cuando escampe llegará un pico de visitas. Conviene reponer antes.',
      ],
      // 用途：大地图点按有心愿的克洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mi deseo de hoy es {item}.',
        'Si te sobra algo de stock, me gustaría recibir {item}.',
        'He anotado en mi lista personal: {item}.',
        'Si hoy apareciera {item}, quedaría muy satisfecho.',
        'No te lo oculto: hoy espero recibir {item}.',
      ],
    },
  },
  entertainment: {
    female: {
      // 用途：罗莎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Te guardé tu regalo de vuelta, solo con tu nombre encima.',
        'Llevo todo el día abrazando tu regalo. Ven a buscarlo.',
        'Tengo tu regalo aquí. No se lo enseñé a nadie más.',
        'Solo pensaba en ti al elegirlo. Ven a recogerlo, anda.',
        'Llevo rato esperando a que recojas tu regalo. ¿No te olvidarás?',
      ],
      // 用途：罗莎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Por fin llegas. Contaba los pasos en la puerta esperándote.',
        'Hoy viniste a verme primero a mí, ¿verdad? Lo apunto.',
        'Te guardé el mejor sitio. Si preguntan, digo que está ocupado.',
        'En este cuaderno de actos, cada página lleva tu nombre.',
        'Juega una partida más conmigo. Solo una, la última, anda.',
        'Nadie quiere irse de aquí. Qué alegría… tú tampoco te vayas.',
        '¿Estabas en otro sitio? No pasa nada, lo bueno es que volviste.',
        'Recuerdo qué silla prefieres y cuántas veces sonreíste ayer.',
        'Encendí las luces y templé el té; solo falta que te sientes.',
        '¿Qué hay fuera que valga la pena? Aquí lo tienes todo; quédate.',
      ],
      // 用途：罗莎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Lo guardaré en el cajón que solo conozco yo.',
        'Gracias. Pensabas en mí mientras elegías esto, ¿a que sí?',
        'Me encanta. Esta noche lo miraré y te alabaré cien veces.',
        'No dejo que nadie toque ninguna cosa que me regalas.',
        'Rodeé hoy en mi cuaderno y dibujé al lado la estrella mayor.',
        'Si me tratas tan bien, menos ganas tendré de dejarte marchar.',
        'Gracias. Guardaré también el papel, lleva el nudo que hiciste.',
        'Cada vez que me regalas algo me arden las mejillas. No te rías.',
        'Me lo quedo. De ahora en adelante, enséñame tus regalos antes.',
        'Volviste a acordarte de mí. Abrazaré este detalle siempre.',
      ],
      // 用途：罗莎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¿Cómo sabías que lo quería? Seguro que no me quitas ojo.',
        'Al pedir el deseo dije tu nombre en silencio. ¡Y funcionó!',
        'Solo lo pensé un instante y ya lo trajiste. Qué conexión.',
        'Qué feliz me haces… ¿me dejas dar dos vueltas abrazándolo?',
        'Lo estuve deseando todo el día, y además me lo entregas tú.',
        'En toda la finca solo tú me entiendes. A nadie más se lo digo.',
        'Lo pondré en el mostrador para mirarlo y recordarte a diario.',
        '¿Guardaste mi deseo en tu corazón? Pues ahí me quedo a vivir.',
        '¡Gracias! Hoy cambio todos los actos para celebrar tu visita.',
        'Me late el corazón a mil. Quédate un poco a mirarlo conmigo.',
      ],
      // 用途：罗莎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Le até un lazo a tu regalo de vuelta. ¿Vienes a recogerlo tú?',
      // 用途：罗莎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Ya es tuyo! Cada vez que lo veas, acuérdate de mí, ¿eh?',
      // 用途：大地图点击罗莎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Salí a tomar el aire y, de paso, a ver qué sitios has visitado hoy.',
        'Esos clientes jugaron hasta olvidar la cena. Les serví más té y ni se mueven.',
        'Mira, los turistas entran a mi salón. Cuando cruzan la puerta, no quieren salir.',
        'Organicé actos hasta el mes que viene y cada día te reservé un sitio.',
        'El viento lleva mi cinta hacia ti. Mira, hasta ella quiere seguirte.',
        'Un cliente dijo que volvía a casa mañana, así que le di una invitación nueva.',
        'Llevo un buen rato aquí en la esquina para fingir que nos cruzamos por azar.',
        'Camina un poquito más despacio, quiero ir a tu lado unos pasos más.',
        'Aprendí un truco nuevo al barajar y quiero enseñártelo primero a ti.',
        'Queda un hueco libre en mi cuaderno. Ven a jugar esta noche y lo lleno.',
      ],
      // 用途：大地图点击罗莎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Qué bien que llueva: los clientes se quedan dentro y nadie tiene prisa por irse.',
        '¿Sin paraguas? Acércate un poco más, te presto medio impermeable.',
        'Envolví el cuaderno en tres capas de hule; lleva tu nombre y no puede mojarse.',
        'Con esta lluvia, ven a sentarte a mi salón. Si escampa, tampoco hace falta irse.',
        'Acabo de dibujar una estrella en el vaho del cristal, y a ti justo al lado.',
        '¿Se te mojaron los zapatos? Ya te tengo una toalla seca preparada dentro.',
        'Me gusta oír la lluvia. Si la escuchas a mi lado, todavía me gusta más.',
        'Salí bajo la lluvia a recibir a tres clientes; dicen que jugarán hasta la noche.',
        'El suelo resbala, agárrate a mi manga al caminar. Prometo no soltarte.',
        'Me quedo contigo hasta que escampe. Pensándolo así, ojalá llueva un rato más.',
      ],
      // 用途：大地图点按有心愿的罗莎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tengo tantas ganas de recibir {item}… sobre todo de tus manos.',
        '¿Me regalas {item}? Solo quiero aceptarlo si viene de ti.',
        'Escribí {item} por toda una página de mi cuaderno, ¿lo viste?',
        'Si me traes {item}, el asiento junto al mío será solo para ti.',
        'Cuando cierro los ojos solo pienso en {item}… y también en ti.',
      ],
    },
    male: {
      // 用途：卢西有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ya envolví tu regalo de vuelta. ¿Adivinas qué lleva dentro?',
        'Te guardé un detalle de vuelta. Pasa a recogerlo cuando gustes.',
        'Tu regalo sigue aquí. Si tardas más, te cobraré almacenaje.',
        'Calculé que vendrías a esta hora. Por favor, toma tu regalo.',
        'Mi regalo de vuelta lleva rato listo. Solo extiende la mano.',
      ],
      // 用途：卢西问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Te doy la bienvenida. Viniste por el camino izquierdo, ¿no?',
        'Toma asiento. El té está justo a tu gusto; no preguntes cómo.',
        'Nunca hago trampas. Solo recuerdo los tics al coger cada carta.',
        'Ese cliente dice «la última y me voy». Lleva siete seguidas.',
        'Cuando frunces el ceño suele ser buena mano. Te aviso antes.',
        'Soy la persona más honesta. Mira, no llevo nada en la manga.',
        'Dicen que mi sonrisa es sospechosa. Qué injusto, nací así.',
        'Barajé tres veces, todo legal. ¿Te apetece volver a cortar?',
        'Si juego con clientes, gano la mitad. Hay que medir el pulso.',
        'Mis guantes son blancos… ¿de qué color crees que es mi mente?',
      ],
      // 用途：卢西收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Gracias. Tenía tres frases corteses listas y sobran todas.',
        '¿No temes que parezca un soborno? Me dejo convencer con gusto.',
        'Muchas gracias. Apunto este favor; de los intereses me ocupo.',
        'Esa jugada no la vi venir. Ganas tú, y acepto el regalo.',
        'Muy amable. Me quitaré los guantes antes de abrirlo bien.',
        'Me gusta mucho. No se lo digas a los clientes o me sobornarán.',
        'Gracias. Por una vez hablaré sin rodeos: me alegra de verdad.',
        'Tienes buen ojo para los regalos… y para elegirme encargado.',
        'Lo acepto. En nuestra próxima partida te cedo una jugada.',
        'Me va como anillo al dedo. Se nota que me observas bastante.',
      ],
      // 用途：卢西收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Tan bien que oculté mi deseo y lo viste igual. Muchas gracias.',
        'Justo esto. Parece que ya conocías mi carta oculta de antes.',
        'Ayer solo lo miré un segundo más y lo recordaste. Qué nivel.',
        'Gracias. Esta sonrisa sí es sincera; puedes fijarte bien.',
        'Tracé todo un plan para conseguirlo y me ahorras tres pasos.',
        'Debo devolverte el favor. Descuida, esta vez será de corazón.',
        'Nunca muestro lo que quiero en la cara. ¿Cómo lo adivinaste?',
        'Con esa carta sobre la mesa me rindo. Da gusto perder así.',
        'Llevaba tiempo deseándolo. Hoy jugaré algo distraído, me temo.',
        'Gracias. Eres la primera persona que me deja sin réplica.',
      ],
      // 用途：卢西回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo de vuelta está listo. Ven a descubrir mi carta.',
      // 用途：卢西资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya es tuyo. Me muero por ver tu cara cuando lo desenvuelvas.',
      // 用途：大地图点击卢西时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Doy un paseo y miro qué cliente jurará hoy que juega su última partida.',
        'Esos dos discuten quién empieza. En un momento vendrán juntos a preguntarme.',
        'Hablé del tiempo tres frases con un turista y ya decidió entrar a sentarse.',
        'Cuantos más parkings, más visitas vienen. ¿De quién es el mérito? Tuyo.',
        'Es la tercera vez que vienes por esta calle. No llevo la cuenta, solo memoria.',
        'Un cliente elogió lo natural que me dejé ganar. Vaya, se dio cuenta.',
        'Tengo una moneda en el bolsillo. Cara o cruz: si aciertas, invito yo al té.',
        'Hace buena brisa para volar cometas… y para invitar clientes a pasar.',
        'Alguien quiso aprender a leer cartas. Le enseñé la mitad y me guardé el resto.',
        'Todos en la finca tienen un punto débil. El tuyo, por supuesto, lo guardo.',
      ],
      // 用途：大地图点击卢西时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Con lluvia, los clientes no tienen excusa para irse. Yo solo sirvo té caliente.',
        'Te has mojado. Sécate primero, por favor; ya te ganaré después.',
        'Ya me olía esta lluvia. Mira, hasta traje un impermeable de repuesto.',
        'Guardé los guantes en el bolsillo interior. Con barro, ¿quién me creería limpio?',
        'La lluvia tapa los suspiros. Quien pierde una mano suele agradecérselo.',
        'Hay charcos; camina a mi izquierda, por favor. La losa derecha baila.',
        'Apostaron a que escampaba ya y aposté a que seguía. Parece que gané.',
        'Los días de lluvia cedo un poco más al tablero: importa retener al público.',
        'El impermeable tapa mi frac; hoy hasta debo de parecer alguien inocente.',
        'Cuando escampe, los clientes dirán que se quedan un rato más. ¿Te apuestas algo?',
      ],
      // 用途：大地图点按有心愿的卢西时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Qué apuro admitirlo, pero hoy me gustaría recibir {item}.',
        'Si me traes {item}, te cuento un truco para ganar a las cartas.',
        'No suelo decir mis deseos en voz alta… pero hoy es {item}.',
        'Hagamos una apuesta: apuesto a que me regalarás {item}.',
        'Mi carta oculta de hoy es {item}, y solo te la enseño a ti.',
      ],
    },
  },
  house: {
    female: {
      // 用途：琪珂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '¡Je, je, escondí tu regalo de vuelta! Ven y te digo dónde.',
        '¡Aquí está tu regalo de vuelta! ¿Mano izquierda o derecha?',
        'Cerré la caja con llave… si me llamas por mi nombre, te la doy.',
        '¡No abrí tu regalo a escondidas! Solo lo agité un poquito.',
        '¡Si tardas más, meto una rana de papel dentro de la caja!',
      ],
      // 用途：琪珂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '¡Al fin! En este llavero hay una llave falsa, ¿cuál crees?',
        '¡Je, je, me escondí tras la puerta y ni me viste llegar!',
        'En una casa mira primero la luz y luego el aire. Va gratis.',
        '¿Tu llave perdida? Yo no fui… mira tu bolsillo izquierdo.',
        '¡Con las casas nunca fallo! Con las bromas, bueno, a veces.',
        'Golpea la pared: si suena seca, es firme. En esto no miento.',
        '¿Te gusta mi colmillo? Cuanto más dulce sonría, ¡más ojo!',
        '¿Qué casa buscas? Dímelo, prometo hacer solo una bromita.',
        '¡El maullido de antes fui yo! ¡Y te agachaste a buscarlo!',
        'Pongo nombre a cada llave. Esta de aquí se llama Gruñona.',
      ],
      // 用途：琪珂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? ¿No saldrá un muñeco con muelle al abrirlo, eh?',
        '¡Anda, un regalo de verdad! ¡Yo esperaba llevarme un susto!',
        '¡Gracias! A cambio, hoy solo te gasto una broma y ni una más.',
        '¡Me encanta! ¡Oye, no me mires así, que no me he sonrojado!',
        'Si me tratas así, me va a dar corte esconderte los zapatos.',
        '¡Je, je, lo cerraré bajo llave y me la colgaré del cuello!',
        '¡Gracias! Te debo una, puedes mandarme lo que quieras… un rato.',
        'No usé ni un solo regalo tuyo para montar trampas, palabra.',
        '¡Me lo quedo! Qué gracia hacía tu cara tan seria al dármelo.',
        '¡Ajá, tú también sabes atacar por sorpresa! ¡Eso me gusta!',
      ],
      // 用途：琪珂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '¡Eh! ¿Cómo lo sabías? ¿Has espiado mi cuadernito secreto?',
        '¡Era justo esto! Lo quería hace mil… ¡hoy te libras de bromas!',
        '¡Hala, esta vez el susto me lo llevo yo! ¡Pero de alegría!',
        'Iba a fingir que me daba igual, pero quería justo esto.',
        '¡Lo adivinaste! Toma, hoy te presto mi llave de la suerte.',
        '¡Gracias! Lo digo en serio, esta frase no tiene trampa.',
        '¡Dormiré abrazándolo! Hoy no abro la puerta a nadie.',
        '¡Ganas tú! Esta diablilla se rinde… ¡pero solo hoy, eh!',
        '¡Si tuviera cola, ahora mismo no pararía de moverla!',
        '¡Genial! Ahora mismo te devuelvo todo lo que te escondí.',
      ],
      // 用途：琪珂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Te preparé tu regalo de vuelta. ¡Descuida, no lleva trampa!',
      // 用途：琪珂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '¡Ya es tuyo! Ábrelo despacito, yo miro desde aquí lejos.',
      // 用途：大地图点击琪珂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Busco el próximo solar. Pisa aquí: suelo firme, llano y con buen sol.',
        'Chist, escondí un caramelo tras ese pilar. A ver quién lo halla antes.',
        'Mira esa ventana: al atardecer el sol cae justo en la silla. La elegí yo.',
        'Acabo de llamar a una puerta y salir corriendo… ¡Es broma, solo lo pensé!',
        'Quédate un momento en el portal: si no quieres irte, es buena casa.',
        '¡Caminas sin hacer ruido para asustarme! ¡Oye, ese es mi truco!',
        'Reconozco cada llave solo por su tintineo. ¿Me pones a prueba?',
        'Tienes una hoja en la cabeza… ¡Ja, y te la tocas de verdad! ¡Je, je!',
        'Ese alero sale justo lo necesario: ni lloviendo se mojan las flores.',
        'Seguí a un gato media calle; elige mejores rincones que nadie.',
      ],
      // 用途：大地图点击琪珂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '¡Nada como la lluvia para revisar casas! Veo cualquier gotera al instante.',
        '¡No pises ese charco! …¡Ja, si apenas cubre la suela!',
        'Llevo una rana en el bolsillo del impermeable. ¡Es broma, son llaves!',
        '¿Oyes el goteo? El alero desagua genial; esta casa tiene mi visto bueno.',
        'Dibujé una mueca en tu ventana, pero la borró la lluvia. Qué rabia.',
        '¡Métete bajo el alero! Prometo no sacudirte agua encima.',
        'Con lluvia las llaves se oxidan, así que las llevo bien guardadas.',
        'En un día lluvioso, una luz cálida arregla la casa al momento. Pruébalo.',
        'Dos huellas tuyas salieron torcidas. El suelo resbala, ve con cuidado.',
        '¡Cuando escampe, vamos a ver desde qué portal se ve el arcoíris!',
      ],
      // 用途：大地图点按有心愿的琪珂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '¡Quiero {item}! Si no me lo traes, te sigo todo el día.',
        '¿Adivinas qué quiero hoy? ¡Bah, es {item}!',
        '¿Tienes {item}? ¡Te lo cambio por un secretito!',
        '¡Quien me regale {item} hoy se libra de mis bromas!',
        'Esta vez no miento: quiero {item} de verdad.',
      ],
    },
    male: {
      // 用途：诺恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Tu regalo está listo. Descuida, no dejé envolverlo a lo loco.',
        'Aquí está tu regalo. Te ahorré el registro; ven a recogerlo.',
        'Tu regalo lleva rato esperando. Un poco más y coge polvo.',
        'Te preparé un regalo normal. En esta finca, eso es un milagro.',
        'Recoge tu regalo cuando puedas. Lo dejé a la vista en la mesa.',
      ],
      // 用途：诺恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ya llegas. Aviso: no me preguntes por bañeras en el salón.',
        'Pusieron la cama frente a la puerta. Bebí agua y seguí.',
        'Las llaves están por número. Al menos aquí reina el orden.',
        'Seis lámparas de pie en una sala… ¿piensa cultivar verduras?',
        '¿Corbata torcida? Esa reforma me dejó apoyado en la pared.',
        'Dime qué casa quieres ver y te llevo directo, sin rodeos.',
        'Puso la silla mirando a la pared para estar en paz. En fin.',
        'Pregunta lo que quieras de casas. O locuras; ya me acostumbré.',
        'No es que critique mucho, es que me lo ponen demasiado fácil.',
        'Entregué una llave y ni preguntó si cabían ovejas. Qué logro.',
      ],
      // 用途：诺恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '¿Para mí? Y sin lazo gigante… perdón, quería decir gracias.',
        'Gracias. Es práctico y sin pegas; eso se ve poquísimo.',
        'Lo acepto. Por fin pasa algo con sentido común hoy.',
        'Se nota que lo elegiste pensando bien. Muchas gracias.',
        'Gracias. Lo dejaré a la vista para mirarlo cuando me agobie.',
        'No hacía falta molestarse… aunque admito que me gusta mucho.',
        'Recibido. No sé hacer cumplidos, pero le daré muy buen uso.',
        'Temía que trajeras otro plano imposible. Muchas gracias.',
        'Gracias. Tienes criterio firme; una preocupación menos.',
        'Me lo apunto. Si surge algún lío, ven directo a verme.',
      ],
      // 用途：诺恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Es justo esto… espera, ¿lo llevo escrito en la frente?',
        'Te acordaste. Reconozco que esta vez no tengo ninguna pega.',
        'Gracias, lo busqué mucho tiempo. Hoy me ahorro las quejas.',
        'Lo dije de pasada y te lo tomaste en serio… de verdad.',
        'Es justo lo que quería. Todo sale tan bien que hasta choca.',
        'Gracias. Hoy aguanto incluso una bañera en mitad del salón.',
        'Estoy muy contento. Mi cara siempre es así, créeme.',
        'Llevaba mucho queriendo esto. Gracias, lo digo de verdad.',
        'Das mucha más confianza que esos dueños. Me encanta el regalo.',
        'Iba a comprarlo yo. Me ahorras el viaje y me alegras el día.',
      ],
      // 用途：诺恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Tu regalo de vuelta está listo. Ven cuando quieras, aquí sigo.',
      // 用途：诺恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Ya es tuyo. Si algo no te convence al usarlo, avísame.',
      // 用途：大地图点击诺恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Reviso los números. Una casa lo colgó al revés y dice que es arte.',
        'Puso una fila de macetas bloqueando su propia puerta. ¿Le aviso?',
        'Si falta una llave no duermo. Por suerte, hoy están todas.',
        'Mira esa casa: buena orientación y acceso limpio. Raro, no tengo queja.',
        'Un turista preguntó si vendía tejados. Lo mandé a ver tiendas de campaña.',
        'Salí a despejarme. Si miro otra vez ese papel pintado, necesitaré gafas de sol.',
        'Ese gato lleva diez minutos a mis pies. Más callado que casi todo el mundo.',
        'Una casa basta con que sea cómoda, sin copiar palacios. Salvo que tengas uno.',
        'Preguntan si llevo la mano en el bolsillo por pose. No, es que está calentito.',
        '¿Qué casa vas a ver? Si me pilla de paso, te abro la puerta.',
      ],
      // 用途：大地图点击诺恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Llueve y alguien puso una alfombra fuera. Prefiero ni acercarme a mirar.',
        'Revisé los aleros y el desagüe va perfecto. Al fin una buena noticia hoy.',
        '¿Cerraste las ventanas? Si no, llevo llaves y me acerco un momento.',
        'Este impermeable no lo elegí yo. Por favor, ahórrate comentarios.',
        'El suelo resbala, mira dónde pisas. No quiero anotar una caída en el libro.',
        'Alguien sacó el sofá a lavarlo con la lluvia. Intenté pararlo, de verdad.',
        'Si se moja la corbata se arruga, así que va al bolsillo. Haz que no la viste.',
        'Con lluvia conviene quedarse dentro. Curioso que estemos los dos fuera.',
        'Engrasé todas las cerraduras; no se atascan ni con lluvia, descuida.',
        'Cuando escampe, volveré a pedir que metan esa alfombra dentro.',
      ],
      // 用途：大地图点按有心愿的诺恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoy quiero {item}. Un deseo bastante normal, ¿verdad?',
        'Si te sobra algo de {item}, lo acepto encantado.',
        'Hablando claro, hoy me hace falta {item}.',
        'Nada de adornos raros, por favor: con {item} me basta.',
        'Después de pensarlo bien, sigo queriendo {item}.',
      ],
    },
  },
};

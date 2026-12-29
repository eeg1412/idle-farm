// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。
// 管理员对白：各角色男女两套外观的问候、收礼致谢、心愿致谢、回礼提示与签收台词，以及夜班代工机器人的指引前缀与任务页开场。
// 台词池为字符串数组，随机选择与「下一句」轮换都按数组下标进行：各语言必须保持每个池的长度与顺序与简体中文一致。
// 气泡上限按 320 逻辑像素竖屏下管理员横幅气泡计算：气泡文字宽约 165px，基准 14px 字；超出 3 行时整体缩小字号。
// 角色名、称号与简介见 managers.js；帮助与引导正文见 help.js。
export default {
  robot: {
    // 用途：夜班代工机器人讲解任务与订单说明时加在台词前的前缀，{text} 为原台词｜上限：前缀部分全角 5／半角 10；整句每行全角 11／半角 21，最多 3 行
    guided: 'Guia OK. {text}',
    // 用途：夜班代工机器人在任务页开场依次说出的三句（引导浮层气泡），顺序固定｜上限：每行全角 11／半角 21，最多 3 行
    taskPage: [
      'Tarefas prontas. Cumpra as iniciais em ordem e ganhe prêmios.',
      '「Abrir Lavoura」 e afins levam ao local. 「?」 explica a tarefa.',
      'Instruções prontas. Execute a primeira tarefa.',
    ],
    female: {
      // 用途：穗序有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Retribuição pronta. Efetue a retirada.', 'Retribuição pendente. Retirada habilitada.'],
      // 用途：穗序问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Robô Sui online. Posto em operação.',
        'Dados do posto carregados. Sui em espera.',
        'Modo noturno ativo. Aguardando instruções.',
        'Canal de interação normal. Selecione uma operação.',
        'Serviço noturno em execução. Tarefas disponíveis.',
        'Registros recebidos. Escolha uma operação.',
        'Posto confirmado. Módulo de orientação em espera.',
        'Sui responde. Especifique a assistência necessária.',
        'Canal de entrada pronto. Envie instruções.',
        'Terminal noturno ativo. Sui de plantão.',
      ],
      // 用途：穗序收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Presente recebido. Registro pessoal atualizado. Obrigada.',
        'Destinatária confirmada. Sui recebeu o presente.',
        'Módulo emocional registra alegria. Obrigada pelo presente.',
        'Item recebido. Obrigada pela atenção.',
        'Presente registrado. Resposta emocional positiva.',
        'Presente confirmado. Obrigada.',
        'Presente recebido. Registro emocional de Sui atualizado.',
        'Recepção concluída por Sui. Obrigada pelo presente.',
        'Presente identificado. Gesto de carinho reconhecido.',
        'Recepção concluída. Presente pessoal identificado.',
      ],
      // 用途：穗序收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Desejo correspondente. Item esperado recebido.',
        'Conferência concluída. Era o item que eu esperava. Obrigada.',
        'Comparação concluída. Desejo de hoje confirmado. Obrigada.',
        'Correspondência confirmada. Um desejo realizado.',
        'Desejo de hoje recebido. Obrigada pela execução.',
        'Busca concluída. Item da lista de desejos recebido.',
        'Correspondência detectada. Módulo emocional indica alegria.',
        'Presente compatível com o desejo. Alegria mantida.',
        'Item desejado recebido. Sui está feliz.',
        'Desejo correspondente. Alegria detectada. Obrigada.',
      ],
      // 用途：穗序回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Retribuição disponível. Efetue a retirada.',
      // 用途：穗序资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Recebimento confirmado. Registro atualizado.',
      // 用途：穗序在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Desejo de hoje registrado no arquivo privado: {item}.',
        'Registro de cuidados atualizado. Item desejado hoje: {item}.',
        'Sui reservou uma entrada na lista de desejos: {item}.',
        'O módulo emocional registra doce expectativa por: {item}.',
        'Desejo pessoal ativo. Item esperado: {item}.',
      ],
      // 用途：合格房屋进入室内时，穗序迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Bem-vindo ao lar, titular.',
        'Casa pronta. Bom retorno.',
        'Interior em ordem. Entre.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Comida pronta. Venha comer.',
          'Servido. Aproveite quente.',
          'Comida servida, titular.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Chá pronto. Aproveite bem.',
          'Bebida servida. Descanse.',
          'Chá fresco pronto, titular.',
        ],
      },
      // 用途：穗序在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Nenhuma luminária detectada aqui. A luz do dia basta; instale uma antes da noite.',
          'Zero lâmpadas no registro. A claridade diurna atende até o anoitecer.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Iluminação baixa no cômodo. Modo noturno ativado; acenda uma lâmpada.',
          'Sem luz acesa ao anoitecer. Óptica de baixa luz ativada neste ambiente.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Lâmpada acesa. Luz quente estável; o módulo emocional registra calma.',
          'Iluminação noturna suave e firme. O conforto do cômodo segue ótimo.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Chuva detectada fora da janela. A umidade interna segue confortável.',
          'Ouvindo a chuva daqui de dentro. Vedação e secura estão normais.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Vedação da capa de chuva confirmada. Seguindo com a ronda no pátio.',
          'Capa impermeável intacta. Sui inspeciona o jardim sob a chuva.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Autoverificação matinal concluída. Luz suave da manhã entra na casa.',
          'Manhã clara confirmada. Sui está pronta para os cuidados da casa.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Céu limpo e ar fresco detectados. Condições ideais para manutenção.',
          'Luz do dia firme e clara. O módulo emocional registra um dia agradável.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Pôr do sol em curso. Preparando a ronda noturna e a checagem de luzes.',
          'Céu limpo no fim de tarde. Sui entra suavemente no modo crepúsculo.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Noite calma dentro de casa. Modo silencioso ativo para preservar o descanso.',
          'Vigilância noturna estável no interior. Todas as leituras seguem calmas.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Vaga-lumes detectados no pátio. Reduzindo o ruído dos passos para não assustar.',
          'Brilho de vaga-lumes no jardim. O módulo emocional registra leve encanto.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Rotina doméstica em andamento. Poeira e desordem removidas no prazo.',
          'Cuidado doméstico verificado. Cada canto limpo eleva o bem-estar.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Zero móveis detectados. Há eco no cômodo, mas a rota de varrição está 100% livre.',
          'Piso vazio escaneado. Fora o eco, a eficiência da limpeza está no máximo.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Sui não dorme, mas sem cama os hóspedes humanos não têm onde descansar.',
          'Camas registradas: zero. O modo espera me basta, mas visitas cansadas precisam.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Nenhum vaso sanitário detectado. Sui dispensa, mas visitas passarão aperto.',
          'Sanitário ausente. O registro aponta uma falta urgente para humanos.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Sui recarrega na tomada, mas sem fogão nem mesa humanos não têm refeição.',
          'Fogão e mesa: zero. Visitantes não conseguem se alimentar de bateria.',
        ],
      },
    },
    male: {
      // 用途：衡尺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: ['Retribuição verificada. Aguardando retirada.', 'Retribuição pronta. Confirme a retirada.'],
      // 用途：衡尺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Heng online. Terminal sincronizado.',
        'Turno noturno ativo. Diagnóstico normal.',
        'Posto confirmado. Selecione uma operação.',
        'Dados do posto lidos. Terminal em espera.',
        'Monitoramento ativo. Aguardo instruções.',
        'Autoteste normal. Dados do posto carregados.',
        'Modo noturno ativo. Heng de plantão.',
        'Autoteste concluído. Canal de interação aberto.',
        'Sinal recebido. Painel de operações pronto.',
        'Terminal noturno online. Aguardando solicitação.',
      ],
      // 用途：衡尺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Item recebido. Presente pessoal confirmado. Obrigado.',
        'Recebimento confirmado. Diagnóstico: alegria.',
        'Presente recebido. Resposta de satisfação.',
        'Item identificado. Heng confirma o recebimento. Obrigado.',
        'Origem confirmada. Obrigado pela atenção.',
        'Presente pessoal registrado. Obrigado pela atenção.',
        'Entrada inesperada. Confirmado: presente. Obrigado.',
        'Verificação concluída. Presente recebido.',
        'Recepção concluída. Obrigado pelo presente.',
        'Recebido. Obrigado por reservar um para Heng.',
      ],
      // 用途：衡尺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Item da lista de desejos detectado. Obrigado pelo presente.',
        'Desejo verificado. Obrigado pela precisão.',
        'Correspondência de 100%. Um desvio agradável da previsão.',
        'Item compatível com o desejo. Heng confirma a recepção.',
        'Item esperado entregue. Verificação concluída.',
        'Está na minha lista de desejos. Confirmado. Obrigado.',
        'Correspondência perfeita. Módulo emocional agradece de novo.',
        'Desejo correspondente. Reação de alegria detectada.',
        'Item desejado recebido. Expectativa atendida. Obrigado.',
        'Um desejo realizado. Heng agradece.',
      ],
      // 用途：衡尺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Retribuição pronta. Interface de retirada em espera.',
      // 用途：衡尺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Retirada confirmada. Registro arquivado.',
      // 用途：衡尺在房屋或大地图有今日心愿时的心愿气泡，{item} 为物品名｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Parâmetro de desejo calibrado. Item-alvo hoje: {item}.',
        'Compartimento da pochete reservado para este item: {item}.',
        'O diagnóstico de Heng lista um item desejado: {item}.',
        'Desejo diário travado. Item esperado: {item}.',
        'Arquivo pessoal aguardando o seguinte item: {item}.',
      ],
      // 用途：合格房屋进入室内时，衡尺迎宾鞠躬时头顶需求款式欢迎气泡，随机抽取（单行头顶气泡，13px 字）｜上限：全角 12／半角 22
      houseWelcome: [
        'Bom retorno, titular.',
        'Inspeção normal. Entre.',
        'Ordem verificada. Entre.',
      ],
      houseMeal: {
        // 用途：房屋内机器人在餐桌摆好料理后喊庄园主用餐的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        meal: [
          'Refeição na mesa. Venha.',
          'Temp. ideal. Venha comer.',
          'Serviço pronto, titular.',
        ],
        // 用途：房屋内机器人在餐桌摆好茶点或饮品后喊庄园主享用的头顶对话气泡，随机抽取（单行头顶对话气泡，12px 基准字）｜上限：全角 12／半角 22
        tea: [
          'Chá preparado. Venha tomar.',
          'Temp. ideal. Hidrate-se.',
          'Lanche na mesa, titular.',
        ],
      },
      // 用途：衡尺在房屋内外按环境、天气、时段与装修状态触发的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
      houseChat: {
        // 用途：室内无灯且白天／清晨的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noLampDay: [
          'Varredura: zero lâmpadas. O lux diurno basta agora; instale uma antes da noite.',
          'Nenhuma luminária instalada. Luz do dia suficiente, mas exige preparo noturno.',
        ],
        // 用途：室内无亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        darkRoom: [
          'Leitura de lux abaixo do limite. Sensores noturnos ativos; ligue uma luz.',
          'Escuridão interna confirmada. O diagnóstico recomenda iluminação ativa.',
        ],
        // 用途：室内有亮灯且黄昏／夜晚的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        litRoom: [
          'Saída luminosa estável. Lux ideal e tonalidade térmica acolhedora.',
          'Luz interna validada à noite. Diagnóstico: variação agradável de conforto.',
        ],
        // 用途：室内雨天的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainIndoor: [
          'Chuva medida no vidro externo. A umidade interna segue dentro da margem.',
          'Precipitação lá fora registrada. Telhado e janelas com vibração zero.',
        ],
        // 用途：室外雨天穿雨衣巡检的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        rainOutdoor: [
          'Impermeabilidade da capa em 100%. Continuando a inspeção do pátio.',
          'Engrenagens estáveis na chuva. Heng conclui a patrulha externa.',
        ],
        // 用途：清晨晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        morningClear: [
          'Autoteste matinal aprovado. Céu limpo e lux em elevação confirmados.',
          'Calibração da alvorada concluída. Todos os sistemas da casa nominais.',
        ],
        // 用途：白天晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        dayClear: [
          'Dia claro confirmado. Ventilação e luz atendem às especificações.',
          'Zero nuvens detectadas. Visibilidade ideal para o diagnóstico do meio-dia.',
        ],
        // 用途：黄昏晴朗的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        eveningClear: [
          'Ângulo de pôr do sol atingido. Lista de ronda noturna e luzes pronta.',
          'Entardecer limpo registrado. Heng calibra sensores para o turno da noite.',
        ],
        // 用途：夜晚晴朗且室内的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightIndoor: [
          'Turno noturno interno. Motores em modo silencioso para vigília calma.',
          'Zero distúrbios no interior. Monitoramento silencioso segue nominal.',
        ],
        // 用途：夜晚晴朗且室外可见萤火虫的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        nightFirefly: [
          'Bioluminescência no pátio: vaga-lumes. Reduzindo o ruído dos motores.',
          'Voo de vaga-lumes medido lá fora. Vibração amortecida para não perturbar.',
        ],
        // 用途：正在扫地／浇花／擦拭／除尘／修剪等家务的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        housework: [
          'Rotina de limpeza ativa. Contagem de poeira caindo para zero.',
          'Manutenção doméstica verificada. Tolerâncias de limpeza dentro do padrão.',
        ],
        // 用途：全屋零家具时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        emptyHouse: [
          'Móveis: zero. Eco forte detectado, mas rotas de limpeza 100% desobstruídas.',
          'Interior vazio medido. Alta reverberação e zero obstáculos para varrer.',
        ],
        // 用途：全屋有家具但无床时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noBed: [
          'Zero camas detectadas. Heng não dorme, mas humanos exigem repouso.',
          'Módulo de sono ausente. Nota técnica: visitantes não têm onde descansar.',
        ],
        // 用途：全屋有家具但无马桶时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noToilet: [
          'Sem vaso sanitário no registro. Heng não usa, mas o índice de moradia cai.',
          'Unidade sanitária ausente. Diagnóstico prevê constrangimento às visitas.',
        ],
        // 用途：全屋有家具但无灶台与餐桌时的日常气泡｜上限：每行全角 17／半角 32，最多 4 行；单句半角 95 以内
        noKitchen: [
          'Sem fogão nem mesa. Heng usa energia elétrica; humanos precisam comer.',
          'Módulos de refeição: zero. Visitas não podem jantar ligadas na tomada.',
        ],
      },
    },
  },
  tasks: {
    female: {
      // 用途：露斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, antes de ir, lembra de pegar sua retribuição!',
        'Sua retribuição tá pronta! Que tal começar por ela?',
        'Hoje é sua vez de ganhar presente, né? Passa aqui!',
        'Quando terminar aí, lembra de vir buscar seu presente, tá?',
        'Já preparei sua retribuição, só falta você vir buscar!',
      ],
      // 用途：露斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você chegou! Acumulou serviço? Vamos ver o que vem primeiro?',
        'Calma aí, mal entrou e já parece ter três coisas pra dizer!',
        'Sem pressa, toma uma água primeiro! Qual é a mais urgente?',
        'Se duas tarefas coincidem, pergunto qual pode esperar.',
        'Já reparou que às vezes dá vontade de começar pelo fim?',
        'Cuidado com as fichas! Levo horas pra pôr tudo em ordem.',
        'Uma vez o vento levou duas fichas. Corri meio pátio!',
        'Mudou de planos? Conta, a gente se organiza!',
        'Olha a minha letra… se escrevo rápido, nem eu entendo!',
        'Ainda tem coisa pra fazer? Senta um pouco assim mesmo!',
      ],
      // 用途：露斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ai, é pra mim? Achei que fosse mais uma tarefa nova!',
        'Deixa eu largar a caneta… pronto, aceito o presente!',
        'Achou um tempinho pra mim na sua agenda? Obrigada!',
        'Aceito, sim! Mais uma coisa boa pra anotar hoje!',
        'Obrigada! Essa alegria vai direto pro topo da lista de hoje!',
        'Ué, o que eu ia te falar mesmo? Ah, deixa! Muito obrigada!',
        'Que surpresa! Em geral só me entregam fichas!',
        'Foi você que escolheu? Então obrigada em dobro!',
        'Você se adiantou! Eu já pensava em te dar um presente!',
        'Adorei o presente! Senta um pouquinho comigo!',
      ],
      // 用途：露斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É bem o que eu queria! Você achou mesmo!',
        'Espera, espera, não fala nada! Deixa eu olhar direitinho!',
        'Anotei no fim da lista pra comprar quando desse tempo…',
        'Que surpresa! Até esqueci o que eu tinha pra fazer hoje!',
        'Até desse meu desejo você lembrou! Obrigada, viu?',
        'Fiquei tão feliz que ia esquecendo… obrigada!',
        'Tô tão feliz que até tremo… Para de me olhar assim!',
        'Eu ia ver quando podia procurar, e você já achou!',
        'Vou anotar! Quando for velhinha, vou reler e sorrir.',
        'Você realizou meu desejo! Retribuir vem em primeiro lugar!',
      ],
      // 用途：露斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá bem guardado aqui, vem pegar quando der!',
      // 用途：露斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Você recebeu meu presente! Já posso riscar da lista!',
      // 用途：大地图点击露斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra respirar um pouco, já tava vendo as fichas em dobro!',
        'Se os cordeirinhos fizessem fila, seria tão fácil contar!',
        'Adoro ver o vaivém! Dá pra notar a hora de mais trabalho.',
        'Queria um banco na beira do caminho pra turma descansar.',
        'Será que quem organiza a agenda dos outros também se atrasa?',
        'Não leia a lista andando, viu? Já topei com uma árvore assim!',
        'Segredo nosso, tá? Ainda tô com duas fichas no bolso!',
        'Caminhar clareia a cabeça e ajuda a organizar o serviço.',
        'Adivinha o que pus no topo antes de sair? Hihi, não conto!',
        'Dou uma volta no pátio e já saco quem tá livre ou ocupado!',
      ],
      // 用途：大地图点击露斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Protegi as fichas no bolso com três camadas de papel encerado!',
        'Com a chuva, o pátio sossega. Dá pra organizar as fichas em paz!',
        'Desviar das poças leva tempo! Melhor dar uma folga na agenda.',
        'Com chuva é bom dar mais tempo pra viagem. Na pressa se cai!',
        'Esse barulho da chuva parece gente me cobrando ficha, credo!',
        'Sem capa ou guarda-chuva? Procure abrigo e espere um pouco!',
        'Com tanta chuva, dá pra pensar no que fazer primeiro amanhã.',
        'O capuz pinga tanto que tenho que escrever de cabeça torta!',
        'Se quem traz as fichas pegar chuva, vou precisar de toalhas!',
        'Dá pra esperar a chuva passar. Ficha molhada é ruim de ler!',
      ],
      // 用途：大地图点按有心愿的露斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Mesmo na correria, fiz meu pedido! Hoje eu quero {item}.',
        'Adivinha o que anotei lá no fim da lista? {item}!',
        'Ganhar {item} ia me dar um pique pra organizar as fichas!',
        'Tô querendo {item}… mas não é uma tarefa, viu?',
        '{item}… Dessa vez o desejo é meu!',
      ],
    },
    male: {
      // 用途：维诺有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já preparei sua retribuição. Passe aqui quando puder.',
        'Um assunto pessoal… sua retribuição já está pronta!',
        'Guardei seu presente. Pode vir buscar a hora que quiser.',
        'Anotei que hoje ia retribuir seu presente. Você tem tempo?',
        'Obrigado pelo presente! Aceite o meu também.',
      ],
      // 用途：维诺问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Oi! Veio tratar de alguma tarefa ou só dar uma passadinha?',
        'Só um instante para eu terminar a linha… pode falar.',
        'Se marcamos algo para amanhã, sempre pergunto a hora.',
        'Puxa, a tinta borrou um pouquinho… melhor passar a limpo logo.',
        'Conferi três vezes a lista de ontem. Eu tinha escrito errado.',
        'Quando diz “aquilo”, você pode apontar o item para mim?',
        'Pode se sentar. Sem o livro de contas, sou menos sério.',
        'Minha caneta está sem tinta… Você tem outra por aí?',
        'No fim de uma lista, redobro a atenção ao conferir.',
        'Releio o que mudou para ver se ainda faz sentido.',
      ],
      // 用途：维诺收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Ué, é pra mim? Só um segundo, deixa eu fechar o caderno!',
        'Obrigado! Presente não exige data… Lá vou eu pegar a caneta!',
        'Recebi seu presente… Quero dizer, muito obrigado mesmo.',
        'Obrigado! Quero anotar esse gesto e a data também.',
        'Isso vai para o meu caderno pessoal, fora das contas.',
        'Pareci muito formal ao receber? Fiquei muito feliz.',
        'Muito obrigado! Mesmo sem anotar, vou lembrar bem deste dia.',
        'Pensei que ia mudar a tarefa. Que surpresa boa!',
        'Recebi, sim. Obrigado por escolher algo para mim!',
        'Obrigado por vir até aqui! Vou lembrar desse carinho, viu?',
      ],
      // 用途：维诺收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Conferi de cabeça… é exatamente o que eu queria!',
        'Você… se lembra tão bem assim do meu desejo?',
        'Deixe eu respirar e olhar de novo… é isso mesmo!',
        'Anotei no verso do caderno, mas fiquei sem jeito e risquei.',
        'É raro eu ficar sem palavras assim… Muito obrigado.',
        'Você acertou em cheio. Fico até sem jeito!',
        'Já estava na lista de compras. Posso riscar agora!',
        'Onde deixei a caneta? De tão feliz, até isso esqueci.',
        'Fiquei sem voz de alegria. Agradeci mil vezes em pensamento.',
        'Vou até dobrar a ponta desta página pra guardar de lembrança!',
      ],
      // 用途：维诺回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição. Passe aqui quando puder.',
      // 用途：维诺资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entreguei sua retribuição. Agora fico tranquilo.',
      // 用途：大地图点击维诺时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Anoto o tempo todo dia, até quantas vezes ele muda.',
        'Fechei o livro de contas. Passeio é hora de descansar a cabeça.',
        'Quero cronometrar uma volta na fazenda. Quanto será que leva?',
        'Gosto de ver os sulcos da lavoura, ainda mais se estão retos.',
        'Se conto os passos do passeio? Bem… isso eu deixo passar.',
        'Caminhar é bom para rever a agenda de hoje de cabeça.',
        'Também saiu pra tomar ar? Que bom, vamos andar um trecho juntos!',
        'Tenho a mania de contar caixas quando estão bem empilhadas.',
        'Procuro uma pedra lisinha pra sentar e fazer umas anotações.',
        'Achei que tinha esquecido uma tarefa… Já estava anotada.',
      ],
      // 用途：大地图点击维诺时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Fechei até o último botão da capa para a água não entrar pela gola.',
        'Guardei o caderno por dentro da capa, assim não molha nada!',
        'Com essa umidade a tinta borra toda, então hoje vou de lápis!',
        'Com chuva o chão fica liso. É mais seguro contornar as poças.',
        'A que horas começou a chover? Quero anotar a hora também.',
        'Se a chuva borrar a tinta, nem vou saber o que copiar.',
        'A chuva abafa as vozes. Quando marco hora, sempre reconfirmo.',
        'Prefiro capa a guarda-chuva, sabe? Deixa as duas mãos livres.',
        'O reflexo na poça fica todo torto, mas sempre dou uma espiada.',
        'Quero dar a volta toda no pátio como sempre, mesmo com chuva.',
      ],
      // 用途：大地图点按有心愿的维诺时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'É um desejo pessoal… hoje eu queria {item}.',
        'Dá para ler a letra miúda no verso? Escrevi {item}.',
        'Deixemos o trabalho de lado. Hoje eu queria {item}.',
        'Você poderia ficar de olho em {item} para mim?',
        'Minha letra ficou clara? Eu gostaria de ganhar {item}.',
      ],
    },
  },
  estate: {
    female: {
      // 用途：瑟菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera um pouquinho! Quero te dar sua retribuição em mãos.',
        'Preparei sua retribuição. Aceite com meu carinho.',
        'Hoje é minha vez de retribuir! Passe aqui quando puder.',
        'Lembro do seu carinho. Agora é minha vez de retribuir!',
        'Quando puder, venha tomar chá e buscar seu presente.',
      ],
      // 用途：瑟菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Entre, por favor! Se cansou, sente um pouco.',
        'As chaves se enroscaram de novo… Só um instante.',
        'O rapaz novo trabalha direitinho, só é tímido pra puxar papo.',
        'Marco a página do álbum com uma fita. É bem mais fácil!',
        'Já comeu? Tem sopa quente. Não trabalhe de barriga vazia.',
        'Se alguém passa mal, peço que descanse. Saúde primeiro.',
        'Fique à vontade. Acabei de fazer chá. Aceita?',
        'A porta do lado leste emperrou. Vou chamar alguém.',
        'Você está tão bem hoje! Aconteceu algo de bom?',
        'Você prefere sol ou chuva? Eu adoro a chuva.',
      ],
      // 用途：瑟菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É para mim? Muito obrigada! Vou receber com as duas mãos.',
        'Que gentileza a sua! Fiquei muito feliz.',
        'Vivo cuidando dos outros, ganhar presente me deixa sem jeito!',
        'Só o cuidado de escolher algo para mim já me alegra!',
        'Muito obrigada! Vou sempre lembrar desse carinho.',
        'Ai, olha só… fiquei tão feliz que quase derrubei as chaves!',
        'Vou contar a todos com que carinho você escolheu!',
        'Adorei o presente! Você tem muito bom gosto.',
        'Obrigada por pensar em mim! Aceita um chá antes de ir?',
        'Aceito com carinho. Da próxima vez, basta a sua visita.',
      ],
      // 用途：瑟菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… é o que eu tanto queria! Obrigada pelo carinho.',
        'Perdão, de tanta alegria até esqueci de agradecer!',
        'Fico tão feliz com o seu cuidado em realizar meu desejo!',
        'Espera um pouquinho, quero sentar e admirar com toda calma!',
        'Como vou agradecer? Ai, você me viu corar…',
        'É como eu sonhava… ou melhor, supera meu sonho!',
        'Eu ia escolher algo para mim depois do trabalho…',
        'Vou anotar no diário e reviver essa alegria ao reler!',
        'Você lembrou até desse meu desejo… fico toda encabulada!',
        'Hoje virou um dia maravilhoso… obrigada de coração, viu?',
      ],
      // 用途：瑟菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Venha buscar quando puder.',
      // 用途：瑟菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'O presente já está com você. Segure bem pelo caminho.',
      // 用途：大地图点击瑟菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim ver como vai o trabalho e se alguém precisa de ajuda.',
        'Com flores na mesa, eu sentiria o perfume ao folhear o álbum.',
        'Minhas chaves tilintam tanto que já sabem de longe que cheguei!',
        'Na correria, todos esquecem de beber água. Preciso lembrá-los!',
        'Se cansou, descanse. Cuide de si como cuida de todos nós.',
        'No álbum, o pátio ainda guarda o jeitinho de quando você chegou.',
        'Adoro ouvir o pessoal conversando e rindo. Isso me dá paz.',
        'Vamos devagar? Cada cantinho da fazenda merece um olhar.',
        'A porta do Armazém emperra. Vou pôr óleo nas dobradiças.',
        'Num dia de tempo bom, que tal pôr a mesa no pátio e reunir todos?',
      ],
      // 用途：大地图点击瑟菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Desde menina adoro a chuva. Só de ouvir, já me acalmo.',
        'Essa capa já é velhinha e entra água no punho, mas nem faz mal.',
        'Se alguém se molhar, vou pedir que troque de roupa primeiro.',
        'Escuta a chuva no telhado do armazém… parece música, né?',
        'O chão tá liso, segura em mim… ai, não, eu é que te seguro!',
        'Quem trabalha lá fora precisa ter cuidado ao pisar na chuva.',
        'Gosto de fazer caldo de gengibre para quem se molha na chuva.',
        'Na chuva a fazenda fica tão bonita, parece pintura de álbum!',
        'Vou juntar a água do beiral num balde para regar as flores.',
        'Não fique muito tempo na chuva. Procure um beiral largo.',
      ],
      mapWork: {
        // 用途：大地图点击瑟菈时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Junto essas folhas todas pra virar adubo… nada se desperdiça!',
          'Com o pátio limpo, fica bem mais agradável passar por aqui.',
          'Varro da beira para o meio e deixo espaço para quem passa.',
          'É tão bom varrer com esta vassoura nova! Ouça o barulhinho.',
          'Pode dar um passo para o lado? Não quero sujar seus sapatos.',
          'Varrendo todo dia, dá pra ver que o pátio é bem cuidado, né?',
          'Pegar na vassoura me lembra de quando cheguei à fazenda.',
          'O pessoal sempre quer varrer, mas eu faço questão de fazer!',
          'Um caminho bem varrido torna a visita mais agradável.',
          'Assim que eu varrer este trecho, vamos descansar e tomar chá?',
        ],
      },
      // 用途：大地图点按有心愿的瑟菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Fico até sem jeito… eu queria muito {item}.',
        'Se tiver tempo, pode procurar {item} para mim?',
        'Anotei meu desejo no álbum… {item}.',
        'Vivo cuidando de todos. Hoje queria algo para mim… {item}.',
        'Ficaria muito feliz se ganhasse {item}!',
      ],
    },
    male: {
      // 用途：斐洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, preparei sua retribuição! Não esquece de pegar hoje!',
        'Não vai ainda! Olha a retribuição que preparei pra você!',
        'Vem cá, vem cá! Adivinha o que eu escolhi de retribuição?',
        'Fico sem graça se só eu ganho. Aceita o meu também!',
        'Sua retribuição tá pronta! Vem ver e me diz se curtiu!',
      ],
      // 用途：斐洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa! Até onde você levaria uma estrada nova na fazenda?',
        'Chuta aí! Em cem passos, por quanto eu erro a medida?',
        'Se sobrasse um terreno, faria o quê? Me deixa opinar!',
        'Bati papo com o pessoal da fazenda vizinha. Só notícia boa!',
        'Esse mapa enrolado não para aberto. Segura a ponta?',
        'Que planos andam te ocupando, hein? Me conta quando der!',
        'Vem cá, tive uma ideia genial! Escuta antes de negar, vai!',
        'Medir terra cansa! No mapa é um risco, mas haja perna!',
        'Chegou na hora! Será que um visual novo ia me cair bem?',
        'E se a estrada fizesse curvas pra gente curtir a vista?',
      ],
      // 用途：斐洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim mesmo? Então aceito sem cerimônia!',
        'Você lembrou de mim e ainda fez surpresa! Haha!',
        'Valeu! Hoje vou contar pra todos o seu gesto bacana!',
        'Bela escolha! Tenho que elogiar esse olho bom!',
        'Eu ia te mostrar o mapa novo e você já vem com presente!',
        'Que bom gosto! Eu bem que disse que a gente se entende!',
        'Você veio só pra me dar isso? Opa, aceito de bom grado!',
        'Que presentão! Você sabe escolher, hein?',
        'Valeu mesmo! Da próxima, a bebida é por minha conta, fechado?',
        'Até esqueci o mapa com essa surpresa! Valeu!',
      ],
      // 用途：斐洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, lembrou do meu desejo! Isso é que é amizade!',
        'Há tempos eu queria isso. Como você conseguiu tão rápido?',
        'Deixa eu ver de perto… é isso mesmo!',
        'Puxa, ensaiei um discurso inteiro e agora perdi até a fala!',
        'Agora eu te devo uma daquelas! Pode pôr na minha conta!',
        'Eu ia escolher na folga, mas você se adiantou!',
        'Você achou mesmo! Agora tenho o que contar pra turma!',
        'Não se mexe… quero guardar esse momento. Valeu mesmo!',
        'Vou contar pra todos como você me conhece! Nem me segura!',
        'Em presentes, você ganha. Já pra medir terra, eu mando!',
      ],
      // 用途：斐洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Já escolhi sua retribuição! Vem conferir o meu bom gosto!',
      // 用途：斐洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já tá com o presente! E aí, acertei na escolha?',
      // 用途：大地图点击斐洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Opa, dando uma volta? Olha só, acabei de ter uma ideia nova!',
        'Terrenos em fila ou em círculo? Meu voto é na fila!',
        'E se a gente pusesse um toldo na entrada da mina? Que tal?',
        'Se o cordeirinho opinasse no mapa, ia pedir mais pasto!',
        'Ué, medi o pátio de novo e deu três passos de diferença!',
        'Já viu uma nuvem em forma de mapa? Quase copiei uma vez!',
        'Bora conversar? As melhores ideias vêm no papo, caminhando!',
        'Eu alargava a rua do Armazém pra passar um carro de cada lado!',
        'Será que uns bancos pelo caminho animariam a turma a passear?',
        'Me ajuda aqui! De onde dá pra desenhar a fazenda inteira?',
      ],
      // 用途：大地图点击斐洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chovendo ou não, tenho que ver se as valetas tão escoando bem!',
        'Ei, essa capa ficou gigante… tá pegando vento igual vela!',
        'Opa, quase pisei na poça! Ainda bem que protegi o mapa!',
        'Na chuva não dá pra abrir mapa nem medir nada, que agonia!',
        'A chuva mostra onde a água empoça. Aí é só pôr cascalho!',
        'Quem faz mais barulho, eu ou a chuva? Fala a verdade!',
        'Com chuva, que tal um chá pra planejar a fazenda comigo?',
        'Será que um mapa de caminhos pra não molhar os pés ia pegar?',
        'Puxa, esse capuz não para quieto! Segura aqui um segundo?',
        'Quando a chuva passar, o pátio vai parecer um mapa novinho!',
      ],
      mapWork: {
        // 用途：大地图点击斐洛时，正在扫地的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        sweep: [
          'Até varrer tem truque, viu? A favor do vento rende o dobro!',
          'Se tiver uma laje com a ponta solta, acho na hora varrendo!',
          'Haha, varrendo aqui tive outra baita ideia! Quer ouvir?',
          'Dá até pena pisar depois de varrer! Mas caminho é pra isso!',
          'Varrendo folhas descubro a direção do vento. Ajuda no mapa!',
          'Varro bem pra ficar fácil ver as linhas que traço pra medir!',
          'Vai dar uma mão? Bora ver quem varre melhor e mais rápido!',
          'Fala sério, varrer esse pátio todo cansa mais que desenhar mapa!',
          'Se as folhas sempre se juntam num canto, ali venta pouco!',
          'Só acabo esse pedaço e já te mostro o mapão novo de ontem!',
        ],
      },
      // 用途：大地图点按有心愿的斐洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo sério, hoje só penso em {item}!',
        'Adivinha o que eu quero? {item}!',
        'Me dá uma ideia! Que tal pôr {item} na minha lista?',
        'De tanto pensar em {item}, quase errei a conta dos passos!',
        'Lá vai meu desejo! Eu ia adorar ganhar {item}!',
      ],
    },
  },
  livestock: {
    female: {
      // 用途：米绒有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Espera, espera! Não vai embora sem sua retribuição não!',
        'Vem, vem! Tô doida pra te dar sua retribuição!',
        'Eu e o cordeirinho esperamos você vir pegar seu presente!',
        'Agora é minha vez de te presentear! Não recusa não, tá?',
        'Tudo pronto! Eu fico com o cordeiro e você com o presente!',
      ],
      // 用途：米绒问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você veio! Olha que anjinho esse cordeirinho no colo!',
        'Fala baixinho pro cordeirinho te ouvir sem se assustar!',
        'Quando o cordeirinho faz mééé de fome, sei que quer a boia!',
        'Adivinha onde mais gruda capim em mim? No cabelo!',
        'Faz um carinho nas costas do cordeirinho… Bem de leve!',
        'Que nomes você daria pra dois cordeirinhos iguais?',
        'O cordeirinho adora roer a ponta do meu avental!',
        'Cordeirinho ou bezerrinho? Não vale dizer os dois!',
        'Se o cordeirinho berrar pra você, é pra dar oi!',
        'Uma vez corri atrás de um pintinho fujão e nada de pegar!',
      ],
      // 用途：米绒收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Uau, pra mim? Vou me exibir pro cordeirinho!',
        'Obrigada! Olha aqui, cordeirinho, eu ganhei um presente!',
        'Hihi, tô tão feliz que nem consigo esconder o sorriso, né?',
        'Com o cordeiro e o presente, queria mais duas mãos!',
        'Nossa, que surpresa boa! Como teve essa ideia?',
        'Eu tava meio murchinha hoje, mas agora animei todinha!',
        'Obrigada! Se o cordeiro engordar, mostro a você primeiro!',
        'De tanta alegria quase esqueci de agradecer! Obrigada!',
        'Vou contar pro cordeirinho! E depois conto de novo!',
        'Aceito toda feliz! Que dia mais incrível hoje, eba!',
      ],
      // 用途：米绒收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Aaaah, é isso mesmo! Não tô sonhando, é o que eu queria!',
        'Nossa, como você escolheu? Me conta, quero aprender!',
        'Ai, vou chorar… não posso, o cordeirinho tá me olhando!',
        'Você lembrou do meu desejo?! Você é demais!',
        'Espera, deixa eu dar uns pulinhos… pronto, muito obrigada!',
        'Olha, cordeirinho! Meu desejo virou realidade, eba!',
        'Posso te abraçar? Se der vergonha, abraço o cordeirinho!',
        'Ai, ai, agora vou rir até dormindo!',
        'Achei que ia demorar tanto pra conseguir… obrigada!',
        'É o meu presente favorito do ano inteiro, sem dúvida!',
      ],
      // 用途：米绒回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá guardadinho aqui comigo, vem logo buscar!',
      // 用途：米绒资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Oba, o presente já é seu! Me conta logo se gostou!',
      // 用途：大地图点击米绒时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Já peguei no colo tanto cordeirinho que cansa em dois passos!',
        'Vejo uma nuvem redonda e já quero desenhar chifrinhos nela!',
        'Dei nome pra cada ovelha! Quer ouvir? Só aviso que demora!',
        'Como será que o peixe pede comida? Não pode ser com um mééé!',
        'Se o cordeirinho escolhesse o caminho, ia pelo capim macio!',
        'Língua de cordeiro na palma da mão dá cócegas! Sempre rio!',
        'Adoro o cheiro de grama! Dá vontade de rolar nela!',
        'Se achar um trevo de quatro folhas, enfeito a orelha do cordeiro!',
        'Será que o barulho do carrinho da mina assusta o cordeiro?',
        'Vem ver os cordeirinhos comigo? Te ensino a escovar a lã!',
      ],
      // 用途：大地图点击米绒时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! Queria tanto ouvir a chuva abraçada ao cordeirinho!',
        'Será que o cordeirinho me reconhece se eu usar capa?',
        'Ai, pisei na poça! Hihi, que divertido, vou pular em outra!',
        'Se trovejar, abraço o cordeirinho pra ele não ter medo!',
        'Escuta as gotinhas batendo no capuz… toc, toc, que gostoso!',
        'Sem capa? Corre pro abrigo antes de virar pinto molhado!',
        'Lã molhada pesa! Preciso achar um lugar seco pro cordeirinho.',
        'Na chuva o cheirinho da grama muda todinho, você reparou?',
        'Será que lá no abrigo as ovelhas também querem pular poça?',
        'Se sair arco-íris depois, levo o cordeirinho correndo pra ver!',
      ],
      mapWork: {
        // 用途：大地图点击米绒时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia, hora da boia! Devagar, sem empurrar!',
          'Comam devagar, sem pressa! Vou espalhar mais!',
          'Ô, guloso! Depois deixa eu ver se grudou capim na cara!',
          'Aquele pequenininho não consegue chegar! Vou jogar um pouco ali!',
          'Vou espalhar bem a ração pra ninguém ficar com fome!',
          'Quer jogar um pouquinho? Abre a mão e joga bem de leve, assim!',
          'Esse crec-crec dos bichinhos comendo… Eu ouviria o dia todo!',
          'Mééé de barriga cheia é um agradecimento! Eu falo ovelhês!',
          'Comam bem, meus amores, pra crescerem bem fortes!',
          'Se sobra ração na mão e um bichinho lambe… ai, que cócegas!',
        ],
      },
      // 用途：大地图点按有心愿的米绒时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Nossa, hoje eu quero muito, muito mesmo, {item}!',
        'Até o cordeirinho já sabe que eu quero {item}!',
        'Se eu ganhar {item} hoje, vou dar três rodopios de alegria!',
        'Escuta, escuta! Vou fazer um pedido! Quero {item}!',
        'Hihi, segredo nosso, tá? Hoje tô esperando por {item}!',
      ],
    },
    male: {
      // 用途：塔珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Separei um presente. Se passar por aqui hoje, leva, viu?',
        'Preparei sua retribuição. Hoje dá um pulo aqui pra pegar!',
        'Opa, esqueceu sua retribuição, né? Tá guardadinha aqui!',
        'Valeu pelo carinho! Minha vez de retribuir, vem cá!',
        'Sua retribuição já tá pronta. É só me chamar!',
      ],
      // 用途：塔珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou? Fica à vontade aí, esse feno tá bem macio!',
        'Quando o gado limpa o cocho de uma vez, até me abre o apetite!',
        'Dá uma seguradinha na porta pra mim? A dobradiça soltou.',
        'No sol forte, o gado gosta de uma sombra. Eu também, haha!',
        'Já comeu? Assei batata agora mesmo, quer uma quentinha?',
        'Trancei essas rédeas na folga. Sente como são macias!',
        'É bom ouvir o boi suspirar quando escovo o lombo dele.',
        'Sem pressa nenhuma, pode ir contando com calma que eu ouço.',
        'Se chove de noite, levanto pra ver se o galpão tem goteira.',
        'Tem ovelha que gosta de ficar no canto dela. Bicho teimoso!',
      ],
      // 用途：塔珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, trouxe um agrado pra mim? Não precisava, viu?',
        'Valeu! Tenho mais jeito pra dar ração do que receber mimo.',
        'Opa, mas isso é coisa boa demais! Valeu mesmo, viu?',
        'Não sou de discurso bonito, mas fiquei feliz da vida!',
        'Vou cantar tanto que até o boi vai querer saber o motivo!',
        'É bom ter quem lembre da gente. Valeu, aqueceu o peito!',
        'Eu só cuido dos bichos… Fico sem jeito com tanto carinho!',
        'Beleza, aceito sim! Na próxima, tem batata assada à vontade!',
        'Ô, coisa boa! Gostei pra caramba, viu?',
        'Valeu mesmo! Puxa um banquinho e descansa antes de ir, tá?',
      ],
      // 用途：塔珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Hahaha! Nossa, isso aí é bom demais da conta!',
        'Eita, achou bem o que eu tanto queria!',
        'E não é que você levou meu desejo a sério?',
        'Olha só, tô com um sorrisão de orelha a orelha hoje!',
        'Eu ia ver quando dava pra ir à feira. Poupou a viagem!',
        'Haha, daqui a pouco vou dar ração cantando pelo caminho!',
        'Que baita amizade a nossa, viu? Você é gente fina demais!',
        'Tô mais contente que boi que viu capim novo!',
        'Sou ruim de palavra, mas ó… que alegria boa no peito!',
        'Eu guardava essa vontade fazia tempo e você realizou… valeu!',
      ],
      // 用途：塔珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei seu presente, passa aqui hoje quando der!',
      // 用途：塔珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pegou bem o presente? Vá devagar, de olho no caminho.',
      // 用途：大地图点击塔珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Eu gosto de andar devagarinho no sol. E você, gosta?',
        'Dar essa voltinha devagar lembra levar o gado pra andar, haha!',
        'De barriga cheia, ovelha deita na grama. Sabe viver, né?',
        'Na sombra, vou trançando uma rédea e lá se vai meio dia!',
        'Sem pressa, vamos devagar que dá pra prosear um pouco.',
        'Pego pedra lisa pra firmar a ponta da corda ao trançar.',
        'Escolho o capim novo. Talo duro é ruim de mastigar, né?',
        'O cheiro do feno seco dá vontade de cochilar na palha.',
        'De início o gado estranha o som do carrinho, depois acostuma.',
        'Cansou de andar? Vamos achar onde encostar e descansar.',
      ],
      // 用途：大地图点击塔珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Olha a chuva! Preciso deixar um canto seco pros bichos.',
        'Essa capa aperta um pouco no ombro, mas ainda quebra o galho!',
        'A chuva tem seu lado bom. A terra bebe e o capim cresce!',
        'Arrumei o telhado do galpão outro dia, agora não vaza nada!',
        'Opa, também saiu na chuva? Haha, a gente pensa igual mesmo!',
        'Vai devagar nessa lama, tá escorregadio e tombo dói, viu?',
        'Esse barulhinho de chuva dá um sono… já já tiro um cochilo!',
        'Na chuva só penso se a palha tá seca pros bichos deitarem.',
        'No abrigo eu asso uma batata quentinha pra aquecer sua mão!',
        'Gosto de ver os círculos da chuva nas poças. Dá uma paz…',
      ],
      mapWork: {
        // 用途：大地图点击塔珀时，正在给羊撒饲料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia, cordeirinhos! Com calma, tem capim de sobra!',
          'Jogo mais longe pra alcançar quem gosta de comer no canto.',
          'Adoro o barulhinho do gado mastigando capim. Dá um sossego!',
          'Na hora da boia fico de olho pra ver se algum comeu menos.',
          'Tem bicho que até de barriga cheia ainda quer mais, haha!',
          'Quer jogar um punhado? Sem pressa, é só soltar de levinho!',
          'Sempre que dou ração bate uma fome. Dá gosto de ver comer!',
          'Sem empurrar, pessoal! Tem de sobra pra todo mundo, viu?',
          'Depois da boia, deixo os bichos descansarem à vontade.',
          'Jogo a ração a favor do vento pra não vir capim no meu olho.',
        ],
      },
      // 用途：大地图点按有心愿的塔珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tava pensando aqui… como ia ser bom ganhar {item} hoje!',
        'Se for no caminho, fica de olho em {item} pra mim?',
        'Falando em {item}… opa, só de pensar eu já abro um sorriso!',
        'Até me distraí trançando a rédea, só pensando em {item}!',
        'Posso te contar meu desejo? Ando querendo {item}.',
      ],
    },
  },
  field: {
    female: {
      // 用途：莉芙有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Separei sua retribuição. Passe aqui hoje pra buscar.',
        'Seu presente tá pronto! Vem buscar e conversar sobre flores?',
        'Agora é minha vez de dar um presente… vem ver se gosta!',
        'Guardei sua retribuição. Passe aqui hoje quando puder.',
        'Pensei bastante até escolher seu presente… vem ver quando der!',
      ],
      // 用途：莉芙问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você veio! Cuidado pra não pisar nos brotinhos.',
        'Adoro ver a folha se abrir de um dia pro outro, bem devagar.',
        'De manhã, se ainda tem orvalho, é fácil molhar os sapatos.',
        'Se uma fileira cresce devagar, toco a terra pra ver se secou.',
        'Se a ponta da folha amarela, olho de perto pra saber por quê.',
        'Adoro ver as mudinhas se erguendo ao sol, tão cheias de vida.',
        'Já viu uma semente brotar? Sai uma raiz branquinha primeiro.',
        'Se a folha tem dentadinhas na borda, já procuro bichinhos.',
        'Conto as mudinhas duas vezes pra não esquecer as novinhas.',
        'Gosta do sussurro do trigo quando o vento passa?',
      ],
      // 用途：莉芙收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim? Só um instante, tô com terra nas mãos!',
        'Obrigada… adoro surpresas assim, bem inesperadas.',
        'Vou olhar direito depois que lavar as mãos, pra não sujar!',
        'Seu presente é como descobrir uma flor que acabou de abrir.',
        'Obrigada! No meio da correria, é bom saber que pensa em mim.',
        'Gostei tanto… você deve ter escolhido com carinho, né?',
        'Aceito, sim. Vou lembrar dessa alegria por muito tempo.',
        'Puxa, fiquei tão contente que nem acho palavras… obrigada!',
        'Achei que seria um dia como outro qualquer. Que surpresa!',
        'Você arrumou um tempinho pra vir me ver… aquece o coração!',
      ],
      // 用途：莉芙收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… É isso mesmo! Reconheci de primeira, que alegria!',
        'Até esse pequeno desejo meu você quis realizar…',
        'Deixa eu olhar de pertinho… é isso mesmo!',
        'Só de imaginar que ia ganhar, já sorri em segredo…',
        'Nem sei como agradecer… Meus olhos se encheram de lágrimas!',
        'Então é assim que realizar um desejo aquece o coração…',
        'É a alegria de ver brotar uma semente depois de tanto esperar!',
        'Muito obrigada! Hoje é o dia mais feliz da estação toda!',
        'Eu ia procurar com calma quando terminasse o serviço…',
        'Ganhar algo que adoro assim faz o coração bater mais rápido.',
      ],
      // 用途：莉芙回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Lembra de vir buscar hoje?',
      // 用途：莉芙资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Espero que você goste do presente que acabou de receber.',
      // 用途：大地图点击莉芙时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Passo pela lavoura e já paro pra ver se tem brotinhos novos.',
        'Já notou? O vento sussurra no trigo e farfalha nas folhas.',
        'Gosto de olhar pro chão e ver os tons claros e escuros da terra.',
        'Uma joaninha pousou na minha manga e achei tão fofa que deixei!',
        'Quando a nuvem filtra o sol, parece um véu nas folhas novas.',
        'Passo horas olhando o musgo… de perto parece uma floresta.',
        'Vamos devagar? Talvez haja florzinhas na beira do caminho.',
        'Sempre olho debaixo da folha. Ovos de inseto se escondem bem.',
        'Se tivesse um terreno livre, o que você mais queria plantar?',
        'Você também gosta de andar sem pressa aqui? É tão calminho, né?',
      ],
      // 用途：大地图点击莉芙时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Se a chuva penetrar bem no solo, as mudas vão matar a sede.',
        'Esse capuz é grande demais pra mim, vive tampando minha vista!',
        'Escuta bem: a chuva na folha faz um som diferente do da terra!',
        'Na chuva penso nas baixadas. Tenho medo de encharcar as raízes.',
        'Depois de uma boa chuva, fico esperando os brotinhos saírem.',
        'Ai, molhei o sapato na lama… mas tudo bem, a terra tá adorando!',
        'Às vezes a chuva traz minhocas à tona. Cuidado pra não pisar.',
        'Se a chuva é fina, a água vai devagarinho até as raízes.',
        'Adoro ver as folhas lavadas pela chuva, tão verdes e brilhantes.',
        'Na chuva o campo fica com um cheirinho gostoso de terra nova!',
      ],
      mapWork: {
        // 用途：大地图点击莉芙时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Rego devagar perto da raiz pra não molhar as folhas novas.',
          'Inclino um pouco o regador e a terra vai absorvendo a água.',
          'Antes de regar, toco o solo. Onde seca rápido, cuido mais.',
          'Adoro ver as folhas murchas se erguendo depois da rega.',
          'Quanto rende um regador? Depende de quanto a terra secou.',
          'Ouviu o glu-glu? Parece que o regador conversa com as mudas!',
          'Só ouço a água entrando na terra quando me agacho bem perto.',
          'Se a folha murcha, sinto a terra. Só rego mais se estiver seca.',
          'Quer regar um pouco? Abaixa bem o bico pra não machucar o broto!',
          'Gosto de ver a terra escurecer enquanto absorve a água.',
        ],
      },
      // 用途：大地图点按有心愿的莉芙时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Sabe… hoje eu queria muito {item}.',
        'Pensei um tempão lá no canteiro… ainda quero muito {item}!',
        'Ganhar {item} seria como ver a flor tão esperada se abrir.',
        'Não ri de mim não, tá? Faz dias que ando querendo {item}…',
        'Os brotos esperam pela chuva, e eu… espero por {item}.',
      ],
    },
    male: {
      // 用途：芮可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá pronta. Lembra de pegar hoje, viu?',
        'Guardei sua retribuição. Não vai esquecer de pegar hoje!',
        'Já pega o presente de passagem hoje. Poupa uma viagem!',
        'Só receber não dá. Trouxe um presente pra você também!',
        'Seu presente tá pronto. Passe aqui pra buscar quando der.',
      ],
      // 用途：芮可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Cuidado pra não pisar nas mudas, dá tanta dó!',
        'O cabo da enxada soltou, mas uma cordinha resolve e aguenta!',
        'Uma vez derrubei sementes na vala. Catei uma por uma!',
        'Cesto novo pra quê? Remendo o velho e dura mais três anos.',
        'Punho descosturado a gente costura logo, pra não piorar.',
        'Guardei essas sementes ano passado, são bem mais fortes!',
        'Senta aí. Veio falar de serviço ou só prosear um pouco?',
        'Guardo pano velho. Lavou, serve pra limpar a enxada.',
        'Guardo as sementes dentro de casa pra não correr se chover.',
        'Não perco nem migalha de pão! Plantar dá trabalho.',
      ],
      // 用途：芮可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Não gastou muito, né? Então aceito.',
        'Opa, você lembrou de mim! Valeu demais!',
        'Dou valor a tudo. Ao seu presente, mais ainda!',
        'Você escolheu pra mim, como é que vou desperdiçar?',
        'Não perco nem semente, muito menos um presente desses!',
        'Pra que se dar tanto trabalho? Mas olha, fiquei feliz!',
        'Gostei do presente! Aceito sem cerimônia!',
        'Não sei falar bonito, mas sou grato pelo carinho.',
        'Tem olho bom! Nem na feira eu escolhia melhor.',
        'Aceito! Quando quiser semente, ajudo a escolher bem.',
      ],
      // 用途：芮可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Na feira, eu só olhava… dava dó de gastar. Valeu!',
        'Era bem isso que eu queria! Valeu a espera!',
        'Puxa… que coisa boa! Muito obrigado mesmo, não vou esquecer!',
        'Eu aqui fazendo contas e você já veio me dar isso!',
        'Não gastou muito, né? Não quero te dar despesa.',
        'Eu pensando em poupar e você pensando no meu desejo!',
        'Passei dias sem coragem de comprar. Obrigado, viu?',
        'Haha… não vou mentir não, hoje eu fiquei feliz pra valer!',
        'Agora sim posso sossegar a cabeça! Muito obrigado, viu?',
        'De um presente desses não desperdiço nem um tiquinho!',
      ],
      // 用途：芮可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei sua retribuição. Passe pra pegar hoje, se puder.',
      // 用途：芮可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já pegou o presente. Cuidado pra não perder no caminho.',
      // 用途：大地图点击芮可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ando de olho no chão. Vai que caiu uma semente por aí?',
        'Tijolo inteiro apoia o cesto. Quebrado, serve pra calçar a via.',
        'Nada de jogar esterco de ovelha fora! Curtido é ótimo adubo.',
        'Até planta que a gente tira do viveiro vira adubo. Poupa bem!',
        'Com sol e uma brisa, fica fácil secar semente.',
        'Não joga corda curta fora! Serve pra amarrar a cerca.',
        'Pra que jogar pedra na vala se dá pra tapar buraco na estrada?',
        'Vou pensando no caminho… onde cabe mais um sulco?',
        'Amarro logo o cadarço solto. Se pisar e arrebentar, lá se vai moeda!',
        'Em dia de sol estendo as sementes numa esteira velha pra secar.',
      ],
      // 用途：大地图点击芮可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuvinha abençoada! Poupa minhas costas de carregar tanta água!',
        'Fiz essa capa de saco velho… pode ser feia, mas segura a chuva!',
        'Semente úmida me preocupa. Prefiro guardar os sacos em casa.',
        'Pus os baldes no beiral pra juntar chuva… amanhã economizo água!',
        'Se a chuva não deixar plantar, conserto as enxadas velhas.',
        'Se chover até molhar bem a terra, poupo a viagem com água.',
        'Desvia da lama aí! Lavar sapato sujo gasta água demais, pô!',
        'Na chuva torço pra vala não entupir. Perder as mudas dá dó!',
        'Sem capa? Usa uma lona. Ruim é se molhar até os ossos!',
        'Depois da chuva, terra fofa que não gruda na enxada dá menos lida.',
      ],
      mapWork: {
        // 用途：大地图点击芮可时，正在田地浇水的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        water: [
          'Rego bem na raiz. Não perco nem uma gota de água!',
          'Água do poço é de graça, mas nem por isso eu saio esbanjando!',
          'A terra escureceu, eu paro. Não gasto tudo num canto só.',
          'Água demais apodrece a raiz, de menos não adianta nada, né?',
          'Esse regador furou outro dia, tapei com cera e tá novinho!',
          'Chega um pouco pro lado! Se molhar a meia vai dar trabalho!',
          'Já rego a fileira da ponta também, pra não ter que voltar!',
          'Olha o vigor das mudas! Valeu cada hora que passei regando.',
          'Puxa, respingou no caminho! … Que desperdício de água boa!',
          'Quando acabar a água do regador, a gente senta pra respirar.',
        ],
      },
      // 用途：大地图点按有心愿的芮可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pra falar a verdade, hoje eu queria {item}.',
        'Ando querendo {item}, mas dá dó de abrir a carteira.',
        'Se passar por aí, dá uma olhada se acha {item}?',
        'Pensei bem e ainda quero {item}.',
        'Se sobrar {item} por aí, divide um pouco comigo?',
      ],
    },
  },
  mine: {
    female: {
      // 用途：诺珥有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        '… Separei uma retribuição pra você, vem pegar.',
        'Tenho uma retribuição pra você…',
        'Sua retribuição está pronta. Lembre de pegar hoje.',
        '… Preparei um presente pra você. Aceita?',
        'Tô te esperando aqui… ainda não te dei seu presente.',
      ],
      // 用途：诺珥问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        '… Ah, você chegou.',
        '… Antes de entrar na mina, vejo se a luz acende.',
        'Só sossego depois de fazer a ronda no túnel.',
        '… É bom ver você.',
        'Às vezes ouço água na rocha… bem baixinho.',
        'Ao entrar, prende bem a tira do capacete.',
        '… No silêncio, até ouço um murmúrio nas pedras.',
        'Se cansou, senta um pouquinho… não tem pressa.',
        '… Com pavio novo, a lamparina clareia mais.',
        'Se pegar pó da mina… use meu lenço.',
      ],
      // 用途：诺珥收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        '… É pra mim mesmo? Muito obrigada.',
        '… Ah, obrigada, eu gostei bastante.',
        'Recebi seu presente. Obrigada.',
        '… Que bom, obrigada por lembrar de mim.',
        '… Vou lembrar desse carinho.',
        'Gostei muito do que você escolheu.',
        'Obrigada… Fiquei muito feliz.',
        '… Vou cuidar bem disso, pode deixar.',
        'Aqueceu meu coração… obrigada.',
        'Obrigada… da próxima te mostro os cristais que brilham.',
      ],
      // 用途：诺珥收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        '… Você achou mesmo.',
        'É isso… eu vivia pensando nisso.',
        '… Você lembrou do meu desejo. Obrigada.',
        'Queria isso fazia tanto tempo… que alegria.',
        '… Quero olhar mais um pouco o presente.',
        'Obrigada… Gostei muito do presente.',
        '… Deixa eu ver de novo. É isso mesmo.',
        '… Gostei demais, mais do que eu imaginava.',
        'Fiquei tão feliz que nem sei o que falar… obrigada.',
        '… Vou guardar a alegria de hoje por muito tempo.',
      ],
      // 用途：诺珥回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: '… Sua retribuição tá separada aqui, vem pegar.',
      // 用途：诺珥资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: '… Você aceitou meu presente. Achei que não ia gostar.',
      // 用途：大地图点击诺珥时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        '… Gosto do sol. Aquece tanto.',
        'Gosto da brisa no rosto, fora da mina.',
        '… Quando o carrinho anda firme, fico tranquila.',
        'As ondas ao longe lembram o eco da mina.',
        'Acho uma graça quando o cordeiro inclina a cabeça.',
        '… Que bom sair pra caminhar devagar, até alivia.',
        'Quando saio do escuro pra luz, aperto os olhos.',
        'Gosto de ver o reflexo das nuvens balançar na água.',
        'Também saiu pra andar? … Vamos dar uma volta?',
        '… É bom pisar na grama. É mais macia que a pedra da mina.',
      ],
      // 用途：大地图点击诺珥时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        '… Dá pra ouvir a chuva bem direitinho.',
        'A aba do meu capuz não para de pingar…',
        'Espero que a chuva não empoce na entrada da mina.',
        '… Gosto do som da chuva. Quero ouvir em silêncio.',
        'O chão molhado ficou liso… anda devagar, tá?',
        'Pus uma proteção na lamparina. A chuva não entra.',
        '… Ver a chuva escorrendo pela ladeira dá uma paz.',
        '… Se estiver sem capa, procure abrigo.',
        '… Com chuva, seque as solas antes de entrar na mina.',
        '… Pisei numa poça sem querer, que água geladinha.',
      ],
      // 用途：大地图点按有心愿的诺珥时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        '… Hoje eu queria {item}.',
        'Pensando bem… eu ando querendo {item}.',
        '… Eu ficaria feliz de ganhar {item}.',
        'Pensei muito à luz da lamparina… ainda quero {item}.',
        '… Pode ficar de olho em {item} pra mim?',
      ],
    },
    male: {
      // 用途：赛穆有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição está pronta. Lembre de buscar hoje.',
        'Tenho uma retribuição pra você. Venha quando puder.',
        'Já preparei seu presente. Passe aqui hoje pra pegar.',
        'Da outra vez você me deu um presente. Quero retribuir.',
        'Só um lembrete. Falta pegar sua retribuição.',
      ],
      // 用途：赛穆问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Ajuste o capacete antes de entrar no túnel.',
        'Se entrar água, eu fecho o túnel e confiro. Não entre.',
        'Verifico o óleo cedo. Se a luz baixar, já é tarde.',
        'Guarde as ferramentas no lugar. Facilita pra quem vem depois.',
        'Se a emenda soltar, só movemos o vagão depois do conserto.',
        'Se ventar forte na entrada, não fique lá. Pode pegar frio.',
        'Só sei quanto minério o carrinho trouxe depois de pesar.',
        'Até eu descanso após a ronda. Se cansou, sente um pouco.',
        'Tem dormido bem? Se bater o sono, não force.',
        'Se o vidro da lanterna trincar, troco na hora.',
      ],
      // 用途：赛穆收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Obrigado! Espera só eu pendurar a lamparina firme.',
        'Aceito, sim. Você sabe escolher. Gostei muito.',
        'Obrigado. Com essa alegria até meu passo fica mais firme.',
        'Não esperava que você me trouxesse um presente… Obrigado.',
        'Obrigado pela consideração. Foi gentil da sua parte.',
        'Não precisava gastar assim… mas falando sério, gostei muito!',
        'Obrigado, já recebi. É raro ter uma surpresa dessas.',
        'Acertou em cheio. Você tem olho bom!',
        'Aceito. Na próxima descida ao fundo da mina, vou com você.',
        'Valeu! É raro lembrarem de quem vive no fundo da mina.',
      ],
      // 用途：赛穆收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É bem o que eu queria. Obrigado pelo cuidado.',
        'Era bem o que eu queria. Hoje me sinto em paz.',
        'Preciso respirar… Esse presente me deixou muito feliz.',
        'É raro eu sorrir assim. Hoje não consegui evitar.',
        'É como eu esperava. Que bom!',
        'Você escolheu pra mim? Muito obrigado pelo cuidado.',
        '… Até do meu desejo você lembrou. Muito obrigado.',
        'Vou sorrir na próxima ronda só de lembrar disso.',
        'Tenho o hábito de conferir de novo… é isso mesmo!',
        'Pra ser sincero, até agora seu presente me faz sorrir.',
      ],
      // 用途：赛穆回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição. Passe aqui hoje para buscar.',
      // 用途：赛穆资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pronto, o presente está com você. Segure firme.',
      // 用途：大地图点击赛穆时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ao sair da mina pro sol, espere a vista se acostumar.',
        'Com o vagão cheio, vejo se parou de vez antes de olhar a carga.',
        'Olhe onde pisa. Até no pátio há buracos.',
        'Gosto da brisa do mar. É diferente do vento do túnel.',
        'Onde vou, olho as emendas. Até nas cercas de madeira.',
        'Não entendo muito do serviço aqui fora, mas é legal ver tudo.',
        'No armazém é como na mina. Tem que deixar a passagem livre.',
        'Mesmo com luz lá fora, sempre confiro a lanterna antes de entrar.',
        'Também saiu pra caminhar? Aproveite, mas não entre na mina.',
        'A terra da lavoura é diferente da pedra da mina. Pise firme.',
      ],
      // 用途：大地图点击赛穆时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Com chuva, faço questão de conferir a drenagem na entrada da mina.',
        'Essa capa da mina é bem grossa, pode cair temporal que segura!',
        'Os trilhos molhados ficam lisos. Confiro cada emenda.',
        'Evite a boca da mina. A chuva solta as pedras.',
        'Já pus a tampa no lampião, nem ventania com chuva apaga ele!',
        'Lá na mina a chuva soa abafada, aqui fora fica bem nítida, né?',
        'Evite atalhos por poças. Pode ter um buraco no fundo.',
        'Depois da chuva, confiro se a água escoou na entrada da mina.',
        'Se estiver de capa, ajeite a gola pra água não entrar pelo pescoço.',
        'Na chuva prefiro fazer a ronda em dupla. Um cuida do outro.',
      ],
      // 用途：大地图点按有心愿的赛穆时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoje eu queria {item}. Quando você tiver tempo.',
        'A propósito, ando procurando {item}.',
        'Se ganhar {item} hoje, já ganhei o dia.',
        'Toda vez que tenho um tempo, penso em {item}. Quero mesmo.',
        'Até na hora de verificar a lamparina pensei em {item}.',
      ],
    },
  },
  fish: {
    female: {
      // 用途：缇澜有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Vem pegar meu presente! Aposto que bate o seu do outro dia!',
        'Já escolhi seu presente! Vem pegar e nem vem dizer que odiou!',
        'Minha vez de retribuir! Será que ganhei na escolha?',
        'Ei, para aí! Vai fugir sem pegar sua retribuição, é?',
        'Vem pegar seu presente! Nem com gaivota eu grito tanto!',
      ],
      // 用途：缇澜问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa! Adivinha quantas redes já puxei sem parar?',
        'Topa ver quem acerta primeiro o peixe só pela cauda?',
        'Deixa a rede comigo! Quanto mais pesa, mais me animo!',
        'Se perco pro velho pescador, já quero a revanche!',
        'Onda alta? Firmeza aí! Caiu, perdeu, mesmo nadando bem!',
        'Puxar rede dá força na mão! Topa um braço de ferro?',
        'Quem me ajuda a puxar a corda da âncora? E aí, encara?',
        'Engordo peixe em viveiro de água doce e em gaiola no mar!',
        'Bora nadar duas idas e voltas? Uma só é pouco pra mim!',
        'Vejo de longe quem amarrou o barco torto no cais!',
      ],
      // 用途：缇澜收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim mesmo?! Aí sim, aceito na hora sem cerimônia!',
        'Haha, você manda bem escolhendo presente! A minha cara!',
        'Valeu! Essa rodada é sua, mas na próxima eu dou o troco!',
        'Opa! Vou te encher de elogios pras amigas do cais!',
        'Ei, chegar dando presente assim de surpresa? Até travo!',
        'Adorei! Na próxima disputa de presentes vou dar tudo!',
        'Você tem olho bom pra presente! Tiro o chapéu!',
        'Valeu! Nem puxar rede é tão bom quanto ganhar presente!',
        'Desse jeito eu fico até sem graça… haha, te peguei!',
        'Show de bola! Curti pra valer esse presente, viu?',
      ],
      // 用途：缇澜收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, é isso, é isso! Onde você achou, hein?!',
        'Hahaha! Perdi feio dessa vez, você achou antes de mim!',
        'QUE MARAVILHA! Será que ouviram do outro lado do mar?',
        'Mal tive tempo de sonhar e você já trouxe! Que rapidez!',
        'Tá bom, eu me rendo! Pra dar presente você ganha de mim!',
        'Até chorei de alegria! Nem dá pra culpar a brisa do mar!',
        'Lembrou do meu desejo! Então lá vai um grito… OBRIGADA!',
        'Aí sim! A próxima janta no cais eu pago, sem discussão!',
        'O cais todo vai saber como você arrasa nos presentes!',
        'Obrigada de coração! Ei, dessa vez até fiquei sem palavras!',
      ],
      // 用途：缇澜回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá aqui comigo, vem logo buscar!',
      // 用途：缇澜资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já recebeu meu presente! Gostou? Elogia bem alto, haha!',
      // 用途：大地图点击缇澜时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Até na caminhada eu disputo! Quem dá a volta na fazenda primeiro?',
        'Adoro ver as ondas correndo pra praia! Dá um ânimo!',
        'Uma gaivota tentou roubar meu bolinho… encarei e ela fugiu!',
        'Se fosse dar nome aos peixes, o maior seria o Chefão!',
        'Um cordeiro tem quatro patas, mas duvido que ganhe de mim!',
        'Um dia, com o mar calmo, vou dar um baita mergulho!',
        'Gosta de andar devagar pra pensar? Eu penso melhor a mil!',
        'Encaro uma corrida com o carrinho da mina até levando peixe!',
        'Ninguém tem a voz mais alta que a minha aqui! Duvida? Bora ver!',
        'Sinto a maresia e já dá vontade de assumir o leme!',
      ],
      // 用途：大地图点击缇澜时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Até pra vestir capa eu ganho! Num piscar, já abotoei!',
        'Já peguei tempestade no mar. Essa chuva não me assusta!',
        'Bora dar uma volta na chuva? Ganha quem sujar menos o sapato!',
        'Mesmo na chuva sei qual respingo veio de um peixe!',
        'Escuta a chuva batendo no mar… parece aplauso pra gente!',
        'Na chuva eu mesma confiro as amarras. Nada de nó frouxo!',
        'Vivo no mar, mas não quero ver se me molho mais que peixe!',
        'Se a chuva me prende em terra, disputo quem dá o melhor nó!',
        'Quer disputar no grito? Minha voz cobre até a chuva!',
        'Depois da chuva, ganha quem catar mais conchas! Sem moleza!',
      ],
      mapWork: {
        // 用途：大地图点击缇澜时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Bora nadar rápido pra ver quem abocanha primeiro!',
          'Quem der a primeira bocada ganha o título, haha!',
          'Olha esse arremesso… beleza, duvido alguém jogar mais longe!',
          'Quem nada devagar pode ficar em paz! Guardei a sua parte!',
          'Nossa, só dá boquinha na água! Mais agitado que o cais cedo!',
          'Joga um pouco de ração! Vamos ver quem atrai mais peixes!',
          'Comam à vontade! Peixe gordo e forte é orgulho meu, viu!',
          'Ei, nem adianta me molhar com essa cauda pra pedir mais!',
          'Não jogo tudo de uma vez! Guardo um punhado pros tímidos!',
          'Adoro a garra dos peixes na hora da boia! Sou assim na disputa!',
        ],
        // 用途：大地图点击缇澜时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Só vale se a boia afundar! Uma balançadinha não me engana!',
          'Na pesca não temo ninguém! Bora ver quem fisga primeiro?',
          'Psiu, fala baixo! Pode ter um grandão chegando no anzol!',
          'Mesmo se o vento desviar a linha, seguro a vara firme!',
          'Esperar peixe morder dá mais agonia que esperar gente! Anda!',
          'Pega uma vara! Quem fisgar um peixão primeiro não paga a janta!',
          'Se eu errar essa, na próxima eu viro o jogo!',
          'Se eu pegar um grandão, me ajuda a segurar o balde, hein!',
          'Escolhi a isca a dedo! Agora a vitória é minha!',
          'Peixe tem mais paciência que eu? Vamos ver quem aguenta!',
        ],
      },
      // 用途：大地图点按有心愿的缇澜时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ei, hoje tô de olho em {item}! Quem trouxer primeiro ganha!',
        'Bora ver quem acha {item} primeiro? Mal posso esperar!',
        'Até pra fazer pedido eu saio na frente! Quero {item}!',
        'Ganhar {item} seria melhor que puxar uma rede cheia!',
        'Só penso em {item}… até esqueci das competições!',
      ],
    },
    male: {
      // 用途：泊恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Vem pegar seu presente hoje! Tô mais ansioso que na pesca!',
        'Vem pegar seu presente antes que eu conte pra tripulação!',
        'Lembrei do seu presente. Agora lembra de pegar hoje, hein!',
        'É um presente só pra você! Relaxa que ele não morde!',
        'Vem antes que seu presente vire um velho lobo do mar!',
      ],
      // 用途：泊恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Quem ganha na preguiça, eu ou os peixes?',
        'Se eu apostasse com a turma que você vinha, tava no lucro!',
        'Se meu remo falasse, ia pedir uma folga, haha!',
        'Uma vez remei horas contra o vento… e a praia ali do lado!',
        'A turma remenda vela que é uma beleza, mas meia minha, nada!',
        'Lá vai uma piada nova… ué, por que até eu já conheço?',
        'Uma vez vibrei com um puxão na linha… e era só alga!',
        'Quer aprender nó de marinheiro? Se travar, me ajuda a soltar!',
        'Divido o bolinho ao meio com a turma. Pego a metade maior!',
        'O dorso das mãos é o que mais torra no sol quando remo!',
      ],
      // 用途：泊恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Que sorte! Já ganhei sem nem lançar a rede!',
        'Valeu, valeu! Olha, eu me derreto quando me tratam tão bem.',
        'Deixa eu largar o remo e receber com as duas mãos!',
        'Ganha fácil da bota furada que pesquei semana passada!',
        'Obrigado mesmo! Sem piada desta vez… juro, tô falando sério.',
        'Aceito! Só de lembrar disso no mar, o remo vai ficar leve!',
        'Depois vou me gabar do presentão pra turma do barco!',
        'Achei que vinha pedir meu remo, e veio me dar um presente!',
        'Beleza, aceito com gosto! Muito obrigado mesmo, viu?',
        'Agora tô te devendo uma sopa de peixe caprichada, pode cobrar!',
      ],
      // 用途：泊恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Opa, é isso mesmo? Onde foi que você descolou isso?',
        'Essa surpresa me pegou de jeito… Até fiquei sem palavras!',
        'Ué, eu sempre falo pelos cotovelos e hoje travei de emoção…',
        'Falei tanto disso que a turma do barco já não aguentava mais!',
        'Deixa eu ver de perto… Eita, é o que eu tanto queria!',
        'Na próxima, a sopa de peixe do cais todo é por minha conta!',
        'Quer me fazer chorar? E nem dá pra culpar a brisa do mar!',
        'Com essa sorte, na próxima saída vou fisgar um peixão!',
        'Chega de piada. Agora é sério, muito obrigado mesmo!',
        'Tô tão feliz que, se eu remar agora, vou dar voltas!',
      ],
      // 用途：泊恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Seu presente tá pronto! Lembra de passar aqui hoje, viu?',
      // 用途：泊恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Agora que recebeu o presente, meu coração pode atracar!',
      // 用途：大地图点击泊恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Vim andar em terra! De tanto remar, as pernas até reclamam!',
        'Cordeiro distraído faz a cara da turma ouvindo minhas piadas!',
        'Mar calmo parece panqueca quentinha. Dá vontade de morder!',
        'Se minhas piadas ecoassem como o vagão, a turma ia adorar!',
        'Andar em chão firme é moleza perto do convés balançando, haha!',
        'Peixe me encara como se eu devesse dinheiro pra ele!',
        'Bolei uma piada ótima, só falta o final… depois eu te conto!',
        'Me distraio e vou dar na praia. Sou mais certeiro que bússola!',
        'Adoro remendar rede no sol. Depois é só alguém me acordar!',
        'Eu separar briga de gaivota? Melhor não, sou capaz de perder!',
      ],
      // 用途：大地图点击泊恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Peixe na água, eu na chuva… conta como nadar junto?',
        'Peguei essa capa emprestada. Cheira a peixe salgado, não chega perto!',
        'Aposto que na chuva a turma joga baralho e conta vantagem!',
        'Eita, esse capuz tá vazando… tá chovendo até no meu pescoço!',
        'Chuva batendo no convés parece um monte de feijão caindo!',
        'Desvio das poças. Já piso em água demais no mar!',
        'Na chuva confiro as amarras. Vai que o barco sai pra passear!',
        'Piada na chuva é boa! Ninguém riu? Vai ver nem ouvi com o barulho!',
        'Sem guarda-chuva? Não conta com a minha capa pra dois, haha!',
        'Depois da chuva, bora catar concha? Sei quais pedras escondem mais!',
      ],
      mapWork: {
        // 用途：大地图点击泊恩时，正在给淡水池鱼投料的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        feed: [
          'Hora da boia! Em fila direitinho, sem gordinho furando, hein!',
          'Já deu a primeira bocada? Dá vez ao resto, a fila é de graça!',
          'Se eu espalhar bem a ração, a água parece até ferver!',
          'Boca de peixe com fome lembra a turma ouvindo o sino da boia!',
          'Calma! Se engasgar, não dá pra eu mergulhar pra bater nas costas!',
          'Olha, provei essa ração nova agora… haha, brincadeira, né!',
          'Se algum tímido ficar no canto, jogo mais um punhado lá!',
          'Comam bem pra crescer! Depois não esqueçam quem alimentou!',
          'Quer alimentar também? Só não baixa muito a mão, senão beliscam!',
          'Chamo pra comer. Se o peixe não escuta, a tripulação escuta!',
        ],
        // 用途：大地图点击泊恩时，正在海边钓鱼的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        fish: [
          'Se a boia balança, nem comemoro. Pode ser piada das ondas!',
          'Pescar treina a paciência… e, com sorte, já garante a janta!',
          'Se o vento pescar meu chapéu, pesco de volta com essa vara!',
          'Outro dia pesquei uma bota velha… hoje tô atrás do outro pé!',
          'Psiu, os peixes têm ouvido bom demais… vamos falar baixinho!',
          'Lanço a linha e espero ver quem perde a calma… em geral eu!',
          'Fica aí comigo, mas pé longe da água! Meu anzol adora botas!',
          'Parceiro me deu essa vara… se não pescar nada, a culpa é dela!',
          'Esperar peixe é o melhor momento pra contar piada! Quer ouvir?',
          'Se eu fisgar um peixão hoje, metade da sopa é sua!',
        ],
      },
      // 用途：大地图点按有心愿的泊恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quer rir? Até dormindo eu peço {item}… pior que é verdade!',
        'Se eu ganhar {item} hoje, vou fazer até malabarismo com o remo!',
        'A turma do barco já sabe meu desejo de cor! Quero {item}!',
        'Pensar em {item} me anima mais do que fisgar um peixão, viu!',
        'Sem piada dessa vez. Hoje eu queria muito {item}!',
      ],
    },
  },
  processing: {
    female: {
      // 用途：芮塔有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei! Separei sua retribuição, vem buscar!',
        'Tudo pronto! Pega seu presente antes da correria!',
        'Já preparei sua retribuição! Aproveita e leva!',
        'Escolhi seu presente com o mesmo cuidado que uso pra medir!',
        'Ei, seu presente tá aqui! Não me faça correr atrás, hein!',
      ],
      // 用途：芮塔问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou? Deixa eu medir essa peça… Pronto, o que manda?',
        'Travou? Desligue! Ache a causa antes de desmontar.',
        'Errei a medida por um tiquinho? Lá vou eu refazer!',
        'É urgente? Fala direto, tô ouvindo!',
        'Empresto o paquímetro, mas devolva no lugar!',
        'Gastou o dente? Troco a engrenagem na hora pra não atrasar!',
        'Dedo longe da engrenagem! Mesmo lenta ela pega rápido!',
        'Na correria esqueço até de comer, mas de medir, jamais!',
        'Até uma porca frouxa pode atrasar o serviço!',
        'Opa, chegou na hora certa! Segura essa tábua aqui pra mim!',
      ],
      // 用途：芮塔收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim? Aí sim, valeu demais!',
        'Ainda bem que limpei o óleo das mãos! Valeu pelo presente!',
        'Ei, boa escolha! É bem a minha cara!',
        'Valeu, valeu! Aceito de bom grado!',
        'Por mais pressa que eu tenha, antes quero agradecer!',
        'Você acerta nos presentes mais que eu nas medidas!',
        'Valeu! Na próxima que vier, te ensino a ajustar engrenagem!',
        'Aceito! Agora que tá com as mãos livres, me dá uma força!',
        'Haha, trouxe presente só pra mim? Pra que tanta cerimônia!',
        'Nem consertar uma máquina me deixa tão feliz assim!',
      ],
      // 用途：芮塔收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Isso mesmo! Exatamente como eu queria!',
        'Eu pensando nisso e você já trouxe! Que rapidez!',
        'Mal sequei as mãos e meu desejo se realizou! Obrigada!',
        'Faz tempo que eu queria isso! E você achou!',
        'Você levou meu desejo a sério! Valeu mesmo!',
        'Deixa eu curtir a alegria… haha, muito obrigada!',
        'Valeu demais! Me poupou uma baita viagem, sabia?',
        'Haha, nem sei onde enfio as mãos de tanta alegria!',
        'Você conseguiu achar até isso? Tiro o chapéu!',
        'Quer um exemplo de surpresa boa? Vou contar a de hoje!',
      ],
      // 用途：芮塔回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta faz tempo, vem buscar logo!',
      // 用途：芮塔资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Pronto, presente entregue! Vou voltar ao trabalho!',
      // 用途：大地图点击芮塔时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Não paro quieta! Até quando estico as pernas procuro serviço!',
        'Meço a largura da estrada em passos. Quer tentar?',
        'Se a roda do carrinho desalinha, sei só pelo barulho!',
        'Basta ver um batente torto e já quero endireitar!',
        'Bora ver quem anda mais rápido? Até passeio pode render!',
        'É só ficar longe das ferramentas e a mão coça! É normal?',
        'Material novo no Armazém? Quero ser a primeira a conferir!',
        'O vento quase levou meu desenho uma vez! Agora uso prendedor.',
        'Vejo o sulco e já quero medir se tá reto. Mania de régua!',
        'Vamos conversando pelo caminho pra não ficar aqui à toa!',
      ],
      // 用途：大地图点击芮塔时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Quando chove, fecho as janelas pra madeira não pegar umidade!',
        'Essa manga da capa é gigante! Dobrei duas vezes e ainda estorva!',
        'Poça na rua? Vejo se a vala entupiu, depois meço a largura!',
        'Enfiei o desenho dentro da capa… se molhar uma ponta, eu surto!',
        'Odeio atraso por chuva. Sempre olho o céu antes de sair!',
        'Cuidado com as poças! Vai saber até onde a água sobe!',
        'Quando a chuva para? Bem que dava pra medir com a régua!',
        'A chuva não abafa minha voz! Dá pra ouvir bem?',
        'Encharquei o sapato! Troco por um seco e volto já pro serviço!',
        'Na chuva as máquinas enferrujam fácil, já anotei pra pôr óleo!',
      ],
      // 用途：大地图点按有心愿的芮塔时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Direto ao ponto! Hoje eu quero {item}!',
        'Anotei meu desejo no verso do desenho. Olha, {item}!',
        'Já decidi faz tempo! Quero {item}!',
        'Antes da correria, vou fazer meu pedido! Quero {item}!',
        '{item}! Não me sai da cabeça!',
      ],
    },
    male: {
      // 用途：柯斐有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já preparei sua retribuição. Passe hoje quando puder.',
        'Separei um presente. Venha ver se gosta.',
        'Seu presente está pronto. Venha com calma.',
        'Quando tiver uma folga hoje, lembre de levar seu presente.',
        'Estou esperando para entregar sua retribuição em mãos.',
      ],
      // 用途：柯斐问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pode se sentar. Só falta uma martelada.',
        'Ao unir as peças, ajusto com calma até a menor fresta.',
        'Para encaixar bem a espiga, talhe e teste aos poucos.',
        'Se a madeira está úmida, deixo secar antes de usar.',
        'Quer aprender? Primeiro, segure o malho sem apertar.',
        'Errou? Sem pressa. Vamos ver onde foi e tentar de novo.',
        'Com a lâmina da plaina afiada, nem precisa fazer tanta força.',
        'Ao bater na madeira, paro para olhar se o som muda.',
        'Já fiz um encaixe três vezes até ficar satisfeito.',
        'Cansou? Descanse um pouco. Acabei de fazer chá.',
      ],
      // 用途：柯斐收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Um presente? Vou largar o malho e sentar com você.',
        'Escolheu com carinho, não foi? Muito obrigado.',
        'Obrigado. Saber que pensou em mim aquece o coração.',
        'Você sempre escolhe na medida certa, sabe? Eu adorei!',
        'Obrigado! E eu aqui com as mãos cheias de serragem…',
        'Obrigado… sou melhor com as mãos do que com as palavras.',
        'Quanto mais penso no seu gesto, mais feliz fico.',
        'Olha, que coisa boa mesmo… muito obrigado de coração!',
        'Veio até aqui por mim? Sente um pouco e tome fôlego.',
        'Aceito, sim. Quando der, vamos fazer algo juntos?',
      ],
      // 用途：柯斐收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Você achou mesmo o que eu tanto queria!',
        'Eu queria isso fazia tanto tempo… nem sei como agradecer!',
        'Fique mais um pouco. Quero admirar seu presente.',
        'Que alegria! Como um encaixe perfeito depois de tanto lixar.',
        'Eu ia procurar na próxima folga… Muito obrigado.',
        'Esperei tanto que agora me faltam palavras de alegria…',
        'Agora dá vontade de cantarolar ao ritmo do martelo.',
        'Como você escolheu? Quando puder, me conte com calma.',
        'Vou lembrar sempre do seu carinho. Muito obrigado!',
        'Nem um trabalho bem-feito me deixou tão contente!',
      ],
      // 用途：柯斐回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição. Venha buscar hoje, se puder.',
      // 用途：柯斐资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Agora que pegou seu presente, volte sem pressa.',
      // 用途：大地图点击柯斐时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Às vezes entendo melhor o trabalho quando saio para caminhar.',
        'Uma cerca com tábuas bem espaçadas mostra paciência.',
        'Como montam as rodas do carrinho da mina? Queria ver um dia.',
        'Com a brisa do mar, preciso ficar de olho na umidade da madeira.',
        'Vamos devagar, sem pressa… o pátio não vai fugir daqui, né?',
        'Um galho reto me faz pensar se daria um bom cabo de malho.',
        'Gosto de caminhar como trabalho, sem pressa e com firmeza.',
        'Dobradiça rangendo? Tente duas gotas de óleo antes de trocar.',
        'Quando ando, vou contando os passos em silêncio… acalma a mente.',
        'Será que a ovelha escolhe a tábua de veio reto para roer?',
      ],
      // 用途：大地图点击柯斐时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chovendo assim, será que a madeira da oficina está bem coberta?',
        'A capa nova se ajusta com o uso, como o malho novo na mão.',
        'Escuta só: a chuva na madeira soa bem diferente da pedra, né?',
        'Em dias de chuva, sinto se a madeira está úmida antes de aplainar.',
        'Devagar. Se a pedra tiver musgo, fica mais lisa com a chuva.',
        'Siga a água da chuva e vai descobrir onde o terreno é baixo.',
        'Dia de chuva é bom para contar uma história desde o começo.',
        'A barra da capa molhou um pouco… nada demais, depois eu seco.',
        'Está com frio? Venha aquecer as mãos perto do meu fogão.',
        'Madeira úmida incha. Espere secar bem antes de colar.',
      ],
      // 用途：大地图点按有心愿的柯斐时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Meu desejo? Hoje eu queria muito {item}.',
        '{item}… Fico pensando como seria bom ganhar isso.',
        'Entre uma batida e outra, só fico pensando em {item}!',
        'Pode ficar de olho em {item} para mim?',
        'Falando nisso, hoje eu queria {item}… simples assim!',
      ],
    },
  },
  refining: {
    female: {
      // 用途：塞菈有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição está pronta. Vou limpar as mãos e entregar.',
        'Separei um presente para você. Limpe as mãos antes.',
        'Reservei sua retribuição à parte. Lembre de buscar hoje.',
        'Sua retribuição está pronta. Quando você tem tempo?',
        'Mesmo ocupada com a limpeza, preparei seu presente. Venha!',
      ],
      // 用途：塞菈问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Pode falar daí. Perto do forno é fácil pegar poeira.',
        'Acabei de lustrar a bancada… olha, dá até pra se ver nela!',
        'Na hora de escolher, prefiro materiais sem impurezas.',
        'Se cair pó na manga, lembre de sacudir lá fora.',
        'Os óculos embaçaram de novo… Só um instante, vou limpar.',
        'Se o líquido ainda está turvo, confiro o pano do filtro.',
        'Veio me procurar na oficina? O que houve?',
        'Lavou as mãos? Então pode chegar mais perto.',
        'Vejo o filtrado contra a luz. Quanto mais claro, melhor.',
        'Este pano não fica mais branco. Vou trocar por outro.',
      ],
      // 用途：塞菈收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É para mim? Obrigada. Acabei de limpar as mãos.',
        'Gostei bastante do presente. Obrigada.',
        'Obrigada. Mesmo em plena faxina, alguém pensa em mim.',
        'Mal tirei as luvas e já ganhei um presente. Obrigada.',
        'Escolheu especialmente para mim? Tem bom gosto.',
        'Obrigada… não levo jeito pra elogio, mas adorei de verdade!',
        'Me sinto tão leve como quando limpo os óculos.',
        'Não vejo defeito no seu gosto para presentes.',
        'Sou um pouco exigente… mas gostei muito deste presente.',
        'Obrigada. Da próxima vez, veja de perto a saída do forno.',
      ],
      // 用途：塞菈收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Era exatamente o que eu queria!',
        'Bem como eu queria. Onde encontrou?',
        'Mal limpei as mãos e já ganhei o que tanto queria.',
        'Quero registrar a alegria de hoje com a letra bem caprichada.',
        'Deu tanta atenção ao meu desejo? Muito obrigada.',
        'É como eu esperava. Não tenho do que reclamar.',
        'Limpei os óculos e olhei de novo… É isso mesmo!',
        'Eu sorri? Parece que não consegui evitar.',
        'Será que dá para ver no meu rosto como estou feliz?',
        'Obrigada! Faz tempo que nada me agradava tanto.',
      ],
      // 用途：塞菈回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição. Lembre de vir buscar hoje.',
      // 用途：塞菈资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Levei tempo escolhendo o presente. Enfim entreguei em mãos.',
      // 用途：大地图点击塞菈时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Por mais limpa que fique a oficina, preciso sair para respirar.',
        'Ao limpar o pátio, nem uma folha no canto me escapa.',
        'Se o carrinho levantar poeira, não vamos andar atrás dele.',
        'A brisa do mar traz sal. Sempre limpo os óculos depois.',
        'Cordeiros são uma graça, mas a lama gruda tanto na lã…',
        'Gosto de água tão limpa que dá para ver o fundo.',
        'Se tiver lama na sola, limpe antes de entrar.',
        'Em dia de sol, adoro ver os panos limpos secando em fila.',
        'Vim tomar um ar. Logo volto para arrumar a oficina.',
        'Quem dera polir as pedras do caminho até virarem espelhos.',
      ],
      // 用途：大地图点击塞菈时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Que bom essa chuva, lavou toda a poeira do ar… dá até alívio!',
        'Essa capa é novinha, ontem à noite até limpei por dentro e fora!',
        'Respingou lama na barra da capa… Vou limpar assim que voltar.',
        'A umidade deixa marcas de água. Vou limpar a bancada de novo.',
        'Evite as poças. Detesto respingos de lama na roupa.',
        'Água da chuva parece limpa, mas pode ter pó. Não lavo utensílios nela.',
        'Meus óculos estão cheios de gotas. Mal enxergo o caminho.',
        'O som da chuva é tão tranquilo… Até que eu gosto.',
        'Ainda peguei lama na sola… preciso pôr um tapete na oficina!',
        'Quando a chuva parar, o pátio vai estar um brinco.',
      ],
      // 用途：大地图点按有心愿的塞菈时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'A propósito… hoje eu queria {item}.',
        'Passei minha lista a limpo. Veja… {item}.',
        'Levei tempo para escolher. Quero {item}.',
        'Até limpando o fogão eu pensava em {item}.',
        'Pode ficar de olho em {item} para mim?',
      ],
    },
    male: {
      // 用途：诺铎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente tá pronto! Escolhi eu mesmo, sem erro!',
        'Olhe! Escolhi seu presente a dedo, como faço com o material.',
        'Não esqueci da sua retribuição. Busque hoje, hein!',
        'Toma sua retribuição! Pode levar que é coisa de primeira!',
        'Separei uma retribuição pra você também, vem logo buscar!',
      ],
      // 用途：诺铎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Quer ver como ajusto o fogo? Olho vivo!',
        'Qual o melhor ângulo pra ver se o filtrado tá limpo?',
        'Com o mesmo material e outro fogo, mudo todo o resultado!',
        'Puxa, minha luva furou de novo… vou ter que remendar já já!',
        'Ontem um leigo disse que era sorte. O que ele entende?',
        'Quer aprender? Olhe bem. Faço três vezes antes de você.',
        'Um tiquinho a mais no fogo já muda todo o sabor.',
        'Há quinze dias ajusto essa mistura. Ainda falta um pouco.',
        'Depois de dias, resolvi um problema difícil! Quer ouvir?',
        'O ângulo certo revela a qualidade. Vem que eu te ensino!',
      ],
      // 用途：诺铎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim mesmo? Opa, só de bater o olho já vi que é bom!',
        'Valeu demais! Então vou aceitar sem cerimônia nenhuma!',
        'Haha, gostei! Você tem olho bom!',
        'Mal tirei as luvas e já ganhei seu presente! Obrigado.',
        'Escolher presente também é arte! E dessa você entende!',
        'Obrigado pelo capricho na escolha do presente!',
        'Escolha de mestre! E eu não elogio à toa, hein.',
        'Trouxe só pra mim? Não esqueço esse gesto!',
        'Sei de longe quando alguém escolhe com cuidado!',
        'Valeu! Na próxima, te ensino uns segredos do ofício!',
      ],
      // 用途：诺铎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Espera… isso mesmo! Era bem o que eu queria!',
        'Mandou bem! Achou mesmo o que eu esperava!',
        'Eu ainda pensando e você já trouxe! Que olho bom!',
        'Haha, enfim ganhei o que tanto esperava! Obrigado!',
        'Deixa eu ver… escolha de primeira, bem do meu gosto!',
        'Você lembrou direitinho do meu desejo. Que atenção!',
        'Haha, ganhei o dia! Vou te ensinar mais um truque de mestre!',
        'Vou elogiar seu olho bom na próxima aula dos aprendizes!',
        'Mão hábil é rara. Quem entende a gente, mais ainda!',
        'Vou falar sem rodeios. É o que eu queria. Muito obrigado!',
      ],
      // 用途：诺铎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta faz tempo, chega aí pra pegar!',
      // 用途：诺铎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Presente entregue! Escolhi coisa de primeira, não?',
      // 用途：大地图点击诺铎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Enquanto o filtro descansa, eu saio pra esticar as pernas.',
        'Treine a vista no mar. Notou como a cor muda com a profundidade?',
        'De longe já sei avaliar a qualidade do minério!',
        'Água cristalina me dá vontade de ver o que o filtro ainda tira.',
        'Dá pra treinar até aqui fora. Feche os olhos. Quantos cheiros há?',
        'Até o melhor da lavoura pede a técnica certa na oficina.',
        'Quer avaliar a qualidade? Treine o olhar por onde andar!',
        'Busque boa luz pra não errar a cor do filtrado!',
        'De tanto usar luvas, meus dedos ficam brancos. Deixo arejar.',
        'Achou que eu vivia no filtro? Também sei dar uma volta!',
      ],
      // 用途：大地图点击诺铎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Água da chuva engana: parece limpa, mas tem sujeira, não bebe!',
        'Eu mesmo escolhi essa capa! Tecido fechado, não passa uma gota!',
        'Com essa umidade, tenho que manter o fogo da oficina firme.',
        'Quando o barro assenta na poça, a água clareia. É decantação!',
        'A chuva me acalma e me faz pensar no ofício.',
        'Ouviu? A chuva na tampa soa diferente da chuva no fundo da jarra.',
        'Luva molhada é ruim de tirar. Seque a mão antes de vestir!',
        'Na chuva e no ofício é igual. Firme o pé antes do próximo passo!',
        'Que ar fresquinho de chuva… cheira igual pano de filtro lavado!',
        'Recolha a chuva numa jarra. Depois te mostro as impurezas!',
      ],
      // 用途：大地图点按有心愿的诺铎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vou ser franco. Hoje eu quero {item}!',
        'Ando querendo {item}. Confio no seu olho pra escolher!',
        'Enquanto o filtrado clareava, só pensei em {item}.',
        'Ganhar {item} hoje seria bom demais!',
        'Ora, eu quero mesmo é {item}!',
      ],
    },
  },
  warehouse: {
    female: {
      // 用途：薇珀有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Separei um presente pra você! Decora bem essa cara!',
        'Sei a data de cor. Hoje já pode pegar sua retribuição!',
        'Seu presente tá aqui! Assina o recibo pra levar… brincadeira!',
        'Seu presente tá separado. Não entrou na conta do estoque!',
        'Guardei sua retribuição! Não esquece de buscar hoje!',
      ],
      // 用途：薇珀问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Opa, chegou! Veio atrás de mercadoria ou veio me ver, hein?',
        'Clic! Ouviu? O contador deu oi antes de mim!',
        'Se chegam duas cargas juntas, queria mais duas mãos!',
        'Uma vez faltaram três caixas… na conta de quem reclamou!',
        'A conta não bate? Por quais mãos passou essa carga?',
        'Meu contador tá meio emperrado de novo… precisa de um óleo!',
        'Quantos cliques dou por dia? Se acertar, pago um chá!',
        'Quer uma mão? Sem rodeios, pode falar!',
        'Não se apoie nas caixas! Se caírem, quem vai empilhar?',
        'Tá na correria? Se der, vem bater um papo!',
      ],
      // 用途：薇珀收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim mesmo? Aí sim, mandou bem demais, valeu!',
        'Se é pra mim, fica fora das contas do Armazém!',
        'Opa, quem diria, você sabe mesmo como agradar, hein?',
        'Valeu! Clic… mais uma alegria na conta de hoje!',
        'Opa, que beleza! Você tem olho bom demais, viu?',
        'Presente do nada? Tô fazendo as contas… quer um favor, né?',
        'Recebi, obrigada! Desse carinho eu não esqueço!',
        'Você escolheu? Nem eu acertaria tão bem!',
        'Valeu! Quer achar mercadoria sem dar voltas? Fala comigo!',
        'Acertou em cheio! Gostei mesmo, viu?',
      ],
      // 用途：薇珀收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Peraí, isso tá na minha lista de desejos!',
        'Lembrou do meu desejo? Sua memória tá quase igual à minha!',
        'Fiz mil contas e não previ esse presente!',
        'De tão feliz, até esqueci de apertar o contador!',
        'Faz tempo que espero por isso! Até que enfim!',
        'Obrigada mesmo! Desse jeito hoje eu conto mais uma carga!',
        'Já anotei esse favor na primeira página!',
        'Sempre tenho resposta na ponta da língua, mas hoje travei!',
        'Com esse olho bom, vem escolher mercadoria comigo!',
        'Vou anotar na primeira linha pra ver assim que abrir!',
      ],
      // 用途：薇珀回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá guardadinha comigo, vem logo buscar!',
      // 用途：薇珀资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Clic! Você levou o presente e agora estamos quites!',
      // 用途：大地图点击薇珀时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Clic! Adivinha o que conto? Até os passos do passeio!',
        'Até no passeio levo o contador. Sem clicar, a mão fica à toa!',
        'Conto as viagens do vagão e ainda separo as cheias das vazias!',
        'Gosto de conhecer a safra antes de dar entrada no Armazém!',
        'Quanto demora pra dar cem passos? Vamos testar? Eu conto!',
        'Com peixe indo e vindo, como não contar o mesmo duas vezes?',
        'Nem tomando sol consigo tirar os números da cabeça!',
        'É mais fácil contar caixas que gente no barco. As caixas param!',
        'Caixa torta na porta do Armazém? Eu pego de primeira!',
        'Lembrei de uma conta andando. A cabeça corre mais que as pernas!',
      ],
      // 用途：大地图点击薇珀时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover! Vou correndo ver se tem goteira no armazém!',
        'Guardei o contador no bolso da capa… se molhar, adeus clique!',
        'Clic! Se eu contar poças, meu contador não descansa!',
        'Meu maior medo na chuva? Ver a nota de entrada toda borrada!',
        'Deixa a porta livre pra carga! Quem segura meu guarda-chuva?',
        'Contar carga é comigo. Agora, contar gotas? Me rendo!',
        'Prefiro o trabalho de erguer as caixas a calcular o prejuízo!',
        'Peguei uma capa grande demais… o vento infla e viro uma caixa!',
        'Com o som da chuva, fecho as contas num piscar de olhos!',
        'Depois da chuva me ajuda com as caixas? Vou te dever essa!',
      ],
      // 用途：大地图点按有心愿的薇珀时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Clic! Anotei o desejo de hoje. Olha só, {item}!',
        'Tem {item} aí? Ando de olho nisso!',
        'Fiz as contas e já sei! Hoje quero {item}!',
        'Eu quero {item}… Mas não pus na sua conta!',
        'Não ri! Fiz as contas três vezes e ainda quero {item}!',
      ],
    },
    male: {
      // 用途：米昂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ah… guardei uma retribuição pra você.',
        'Preparei um presentinho… Passe pra pegar quando der.',
        'Hum… deixei seu presente à parte. Dá pra buscar hoje?',
        'Tenho um presente pra você… Será que vai gostar?',
        'Sua retribuição já está pronta. Pode vir buscar hoje.',
      ],
      // 用途：米昂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah, oi… você veio procurar alguma coisa aqui no armazém?',
        'Uma caixa torta na fila e eu já quero endireitar…',
        'Hum… depois de contar tudo, gosto de ver cada caixa no lugar.',
        'O que você precisa? É só dizer que eu lembro bem onde tá!',
        'Ah, oi… vamos trabalhar com calma hoje também?',
        'Quando chega uma caixa, penso onde ela fica mais firme.',
        'Desculpa… Estava de cabeça baixa contando as caixas.',
        'Minha voz é um pouco baixa… consegue ouvir?',
        'Pode avisar antes de mover a caixa? Anoto o novo lugar.',
        'De que tempo você gosta? Eu gosto de sol com brisa leve.',
      ],
      // 用途：米昂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Puxa, é pra mim? Muito obrigado!',
        'Nossa… algo tão bom assim de repente, nem sei como agradecer!',
        'Vou guardar seu presente com cuidado… Obrigado.',
        'Quero anotar no meu caderno que hoje ganhei seu presente.',
        'Seu presente me aqueceu o coração.',
        'Obrigado… não sei dizer direito, mas tô muito feliz.',
        'Desculpa perguntar… como teve a ideia de me dar isso?',
        'Hum, aceito, sim. Vou lembrar do seu carinho.',
        'Você escolheu pensando em mim? Puxa, deu trabalho, né?',
        'Obrigado… Será que fiquei vermelho?',
      ],
      // 用途：米昂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, é exatamente o que eu tava desejando faz tempo!',
        'Que bom… você lembra tão bem do meu desejo.',
        'Obrigado! Fiquei tão feliz que até as mãos esquentaram!',
        'Desculpa… fiquei tão emocionado que a mão tá até tremendo!',
        'Eu queria tanto… agora que ganhei, fico sem jeito.',
        'Vou anotar a data na primeira página pra lembrar de você.',
        'Ai… deu vontade de chorar, mas não é tristeza, é alegria!',
        'O presente que eu tanto queria… nem sei o que dizer.',
        'É o melhor presente que recebi este ano! Obrigado.',
        'Posso agradecer de novo? Uma vez parece pouco…',
      ],
      // 用途：米昂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Separei sua retribuição. Venha buscar quando puder.',
      // 用途：米昂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Você aceitou meu presente… Achei que falei baixo demais.',
      // 用途：大地图点击米昂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Ah… que coincidência encontrar você aqui fora.',
        'Com as caixas alinhadas, até de longe quero olhar de novo.',
        'Se um cordeiro vier, posso fazer carinho? Ele dá cabeçada?',
        'O pátio é bem mais amplo que o armazém… até estranho andar aqui!',
        'O som do carrinho da mina é diferente do que uso pras caixas.',
        'O mar não acaba… Não consigo contar as ondas. Fico meio aflito.',
        'Também veio passear? Se não se importar com meu passo, vamos juntos?',
        'Até das pedrinhas do caminho eu lembro o lugar… que vergonha.',
        'Quando faz sol, gosto de ficar um pouco na sombra de uma árvore.',
        'Com sossego e uma brisa, passo horas perto da água.',
      ],
      // 用途：大地图点击米昂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na chuva… fico mais tranquilo com as caixas lá dentro.',
        'Essa capa ficou meio grandinha… as mangas vivem escorregando.',
        'Com o som da chuva e minha voz baixa… dá pra ouvir?',
        'Na chuva, se há caixas perto da porta, quero trazer pra dentro.',
        'Desvio das poças… sapato molhado faz barulho, fico sem graça!',
        'Se a rua fica vazia, até gosto de passear na chuva.',
        'Sem capa? Não fique muito tempo na chuva… Quer que eu traga uma?',
        'Notei uma goteira escondida no beiral do armazém e já anotei!',
        'A chuva batendo na capa parece alguém batendo baixinho na porta!',
        'Até a chuva passar… vamos procurar um beiral?',
      ],
      // 用途：大地图点按有心愿的米昂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Ah… hoje eu queria {item}.',
        'Na verdade, eu tô torcendo pra ganhar {item}.',
        'Anotei meu desejo no caderno, olha… {item}.',
        'Se der hoje, pode ficar de olho em {item} pra mim?',
        'Vou ler meu desejo baixinho… {item}.',
      ],
    },
  },
  research: {
    female: {
      // 用途：芙缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá pronta! Vem adivinhar o que eu escolhi!',
        'Vem buscar seu presente! Quero ver sua reação!',
        'Até anotando, só penso que você ainda não pegou seu presente!',
        'Circulei a data de hoje! Já dá pra pegar seu presente!',
        'Seu presente tá bem aqui! Depois me conta se gostou, viu?',
      ],
      // 用途：芙缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Uau, você chegou! Olha só, esse frasco mudou de cor agora!',
        'Por que as minhocas saem depois da chuva? Tô curiosa!',
        'Deixa eu anotar isso… pronto! Me conta, o que foi?',
        'Até quando o teste falha eu me pergunto… o que mudou?',
        'Será que dá pra reconhecer cada colheita só pelo cheiro?',
        'Psiu! Não mexe no frasco! O pó tá descendo pro fundo.',
        'Sonhei com um experimento e acordei correndo pra anotar!',
        'Me ajuda aqui! Essa cor no copo tá mais pra azul ou pra roxo?',
        'Puxa, lotei mais um caderno inteiro! Preciso pegar um novo!',
        'Aconteceu alguma coisa curiosa no pátio hoje? Me conta tudo!',
      ],
      // 用途：芙缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Uau, pra mim? De onde veio a ideia de me dar presente?',
        'Meu coração disparou com o presente! Posso contar as batidas?',
        'Obrigada! Posso desenhar seu presente no meu caderno?',
        'Uma pergunta! No que repara primeiro ao escolher presentes?',
        'Nossa, como teve ideia de me dar isso? Que surpresa boa!',
        'Obrigada! Vou anotar essa alegria no início do caderno!',
        'Deixa eu ver de perto… uau, onde você achou isso?',
        'O que eu ia perguntar? De tanta alegria, esqueci!',
        'Ai, que alegria! Você vem me visitar de novo?',
        'Obrigada! Será que uma régua mede tanta alegria?',
      ],
      // 用途：芙缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Uau! É isso mesmo! Onde foi que você achou?',
        'Desenhei isso mil vezes no caderno! Olha só, nessa página!',
        'Espera, deixa eu respirar fundo… ah, não consigo me acalmar!',
        'Lembrou até do meu desejo? Como sua memória é tão boa?',
        'Oba, oba! Quero anotar cada detalhe enquanto ainda lembro!',
        'Vou marcar a página de hoje com uma estrela enorme!',
        'Imaginei mil vezes, mas ganhar de verdade é outra alegria!',
        'Obrigada! Realizei meu desejo e agora tenho mais perguntas?',
        'Meu coração tá disparado! Posso anotar essa emoção também?',
        'Me conta! Quanto tempo levou entre achar e me entregar?',
      ],
      // 用途：芙缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição! Vem logo buscar!',
      // 用途：芙缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Agora que ganhou o presente, me conta! Era o que pensava?',
      // 用途：大地图点击芙缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Já viu formiga carregando algo maior que ela? Adoro observar!',
        'O que faz círculos na água? Bolhas de peixe ou vento?',
        'Catei umas folhas bem diferentes, vou prensar no meu caderno!',
        'Se os cordeiros pastam pro mesmo lado, o capim lá é melhor?',
        'Quero ver dentro do minério! Vai que tem algo novo lá!',
        'O mar fica azul ou verde. Será que muda conforme o ângulo?',
        'De outro ângulo quase não reconheci a mesma flor! Que incrível!',
        'Já mediu sua sombra? A que horas ela fica mais curta?',
        'Fecha os olhos e escuta! Quantos sons diferentes percebe?',
        'Se um inseto pousar no seu ombro, pode ficar sem se mexer pra eu ver?',
      ],
      // 用途：大地图点击芙缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chuva! Quantas minhocas será que vão sair pra respirar?',
        'Já viu a chuva cair numa poça? Um círculo no outro, que lindo!',
        'Enfiei o caderno na capa, mas tô doida pra anotar agora mesmo!',
        'Por que a chuva na terra tem esse cheiro único? Vou anotar!',
        'Como as gotas continuam redondinhas ao rolar pelas folhas?',
        'Que calor nessa capa! Mas sem ela meu caderno vai se molhar!',
        'Na chuva, pra onde vão os caracóis com a casa nas costas?',
        'Peguei um frasquinho de chuva pra ver bem o que tem lá dentro!',
        'Conto os segundos entre o relâmpago e o trovão. Quer tentar?',
        'Será que sai arco-íris depois? Quero medir a largura dele!',
      ],
      // 用途：大地图点按有心愿的芙缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Tô tão curiosa! Você tem {item}?',
        'Já desenhei {item} no caderno! Agora quero ganhar!',
        'Tô torcendo pra ganhar {item}!',
        'Adivinha o que anotei na lista de desejos? {item}!',
        'Já sei! Quero {item}!',
      ],
    },
    male: {
      // 用途：伊珞有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hum… Pelo que anotei, você ainda não pegou seu presente.',
        'Seu presente está pronto… conferi a data, pode pegar hoje.',
        'Acabei de conferir. Essa retribuição é sua mesmo.',
        'Onde anotei sua retribuição? Ah, achei! Pode pegar hoje.',
        'Separei sua retribuição. Pode pegar quando passar aqui.',
      ],
      // 用途：伊珞问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Ah, chegou? Desculpe, estava no meio de um raciocínio.',
        'Três vezes o mesmo resultado é acaso? Vou repetir o teste.',
        'Um instante… Esses números me parecem estranhos.',
        'Olha pela lupa: a nervura dessa folha se divide em duas!',
        'Ainda bem que repensei a hipótese de ontem. Ela não vale.',
        'Hum? Ah, desculpe. Quando penso em algo, me distraio.',
        'Há três dias penso numa coisa curiosa e não a entendo.',
        'Quando leio, sempre pergunto… há provas disso?',
        'Enchi o caderno e ainda tenho mais dúvidas que respostas.',
        'Sente um pouco… Ah, a cadeira está ali.',
      ],
      // 用途：伊珞收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Hum? É para mim? Muito obrigado.',
        'Quase não vi, de tão absorto no livro… obrigado!',
        'Olhando de perto, gostei mesmo do seu presente.',
        'Obrigado. Só agora notei que ainda segurava o caderno.',
        'Como pensou nisso? Lá vou eu querendo saber de tudo…',
        'Obrigado! Tenho mania de rever tudo com a lupa.',
        'Perdão, me perdi em pensamentos. Obrigado pelo presente.',
        'Aceito, sim… falando sério, fiquei muito feliz.',
        'Vou anotar seu gesto. Nem só de testes vive meu caderno!',
        'Você se lembrou de mim?… Digo, obrigado pelo carinho.',
      ],
      // 用途：伊珞收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ora, era bem o que eu queria!',
        'Deixe eu conferir… sem dúvida, é isso mesmo!',
        'Desculpe o riso… é que fiquei feliz demais!',
        'Eu ia procurar depois de acabar a pesquisa… que surpresa!',
        'Curioso. Esperei tanto e ainda assim me surpreendi.',
        'Que surpresa… me dá um segundo pra pôr a cabeça no lugar!',
        'Eu esperava por isso fazia um tempão… muito obrigado mesmo!',
        'Que bom! Só penso nessa alegria e esqueci o problema.',
        'Puxa, fiquei tão feliz que nem acho palavras… obrigado mesmo!',
        'Muito obrigado. Vou guardar o presente com cuidado.',
      ],
      // 用途：伊珞回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Não esqueci da sua retribuição. Venha buscar hoje.',
      // 用途：伊珞资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Hum… Já posso riscar “retribuir o presente” do caderno.',
      // 用途：大地图点击伊珞时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Hum, mesmo em um passeio, continuo pensando em alguma coisa.',
        'Se a ovelha descansa sempre no mesmo lugar, ainda é acaso?',
        'O intervalo entre as ondas… ah, desculpe, voltei a contar!',
        'Nuvens parecem paradas. Preciso de referência para medir a velocidade.',
        'Quanto ruído a mais faz o carrinho cheio? Só de ouvido não sei.',
        'Quantos graus a água do viveiro varia ao longo do dia? Quero medir.',
        'Pensando, encurto o caminho. Acelero ou me distraio?',
        'As folhas vêm aos pares ou se alternam? Vou conferir e anotar.',
        'Caminhar clareia as ideias. Testei em mim várias vezes!',
        'Você à esquerda e eu à direita… ah, só por hábito.',
      ],
      // 用途：大地图点击伊珞时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Está chovendo? Fiquei tão distraído que nem percebi.',
        'Só pus a capa porque me avisaram… ainda bem que ouvi!',
        'Cada gota faz um som diferente no chão… por que será? Curioso!',
        'O caderno tá guardado na capa… por enquanto, anoto na cabeça!',
        'A forma das poças revela os desníveis do terreno?',
        'Dá para prever a duração da chuva pela espessura das nuvens?',
        'Com as gotas na lupa, perco os detalhes de vista.',
        'Gosto de estudar as poças. Uma vez até entrei numa sem querer.',
        'O som da chuva me ajuda a pensar com calma.',
        'Quando parar, vou olhar a lavoura pra ver o que brota no barro!',
      ],
      // 用途：大地图点按有心愿的伊珞时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Pensando bem, o que eu mais queria hoje é {item} mesmo!',
        'Passei o caminho todo na expectativa de ganhar {item}.',
        'Eu queria {item}. Está aqui no caderno.',
        'Tenho uma dúvida e ando à procura de {item}.',
        'Pois é… Ultimamente só penso em {item}.',
      ],
    },
  },
  orders: {
    female: {
      // 用途：茜梨有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Ei, lembra de pegar seu presente! Separei só pra você.',
        'Guardei sua retribuição. Anda, vem pegar!',
        'Tá de mão livre? Só solto sua retribuição se segurar bem!',
        'Escolhi a dedo! Vem ver se gosta da retribuição!',
        'Seu presente tá aqui! Pega, aí eu atendo os clientes.',
      ],
      // 用途：茜梨问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Reconheço seus passos! Hunf, só tenho bom ouvido.',
        'Quer aprender o nó? Dá a mão e faz a volta comigo.',
        'Etiqueta pra fora, pra ler de cara. Tenho que ensinar?',
        'A cadeira tá livre, senta logo! Dá agonia te ver aí em pé!',
        'Quem lê letra miúda? Escreve maior, tenho papel de sobra!',
        'Seque a sola no pano da porta! Não quero ter que te segurar!',
        'A ponta espeta? Dobra pra dentro. Ah, deixa que eu faço!',
        'Se o lacre solta, aperto! Nem tenho tempo de ler a carta!',
        'Se meu nó soltar, vem me ver! Hunf, nem vai soltar.',
        'O chá tá pelando! Não bebe ainda, deixa eu esfriar.',
      ],
      // 用途：茜梨收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra… Cili? Não me acostumo a receber presente! Valeu!',
        'Achei que vinha despachar carga e trouxe um presente! Valeu!',
        'Nem pensar em lançar isso nas contas! É pra mim!',
        'Tá bom, aceito! Não vai ainda, nem agradeci!',
        'Veio me dar presente? Entra e bebe uma água antes de ir!',
        'Até que escolheu bem… tá, adorei! Aceito!',
        'Fui devagar pra não passar cera no presente. Hunf, adorei!',
        'Você escolheu? Então… obrigada, de verdade.',
        'E daí se anotei a data? Posso ficar feliz, não posso?',
        'Recebi! Hunf, nem tô sorrindo… tá, tô um pouco feliz!',
      ],
      // 用途：茜梨收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É ISSO! … Gritei? Ué, tô feliz!',
        'Lembrou da minha lista? Hunf, até que tem boa memória!',
        'Era o que eu queria! Nem estendi a mão tão rápido assim!',
        'Esperei muito? Nem tanto… tá bom, esperei um tempão!',
        'Ia agradecer com calma e mal consigo falar de alegria!',
        'Precisa perguntar se gostei? Olha o meu sorriso!',
        'Como escolheu? Ei, senta primeiro e depois me conta tudo!',
        'Vou anotar seu nome no verso… pra saber a quem agradecer!',
        'Hunf, não troco por nada! Foi você que escolheu pra mim!',
        'Era o que eu queria! Obrigada… essa eu até repito!',
      ],
      // 用途：茜梨回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Pega sua retribuição logo, vou ficar pensando nisso!',
      // 用途：茜梨资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já te dei o presente! Vai me dizer se gostou ou não?',
      // 用途：大地图点击茜梨时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'E daí se saí pra andar? Hunf, ainda tô pensando nos laços!',
        'Vejo um nó torto e já quero refazer. Não controlo essas mãos!',
        'Se a lona tá solta, eu puxo! A carga não pode molhar, né?',
        'Abotoa a gola por causa do vento! Eu não vou ajeitar!',
        'Quer andar comigo? É só falar… tá, eu vou mais devagar!',
        'Se o vento trouxer perfume de flor, já conto como buquê!',
        'Se tiver banco ali, vamos sentar! Não disse que tô cansada!',
        'Hunf, não tava te esperando! Só vim dar uma volta!',
        'E daí se levo uma bala? Posso dar pra quem tá com fome!',
        'Etiqueta torta me incomoda até do outro lado da rua!',
      ],
      // 用途：大地图点击茜梨时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Na chuva já vejo se cobriram a carga! Nem precisa me lembrar!',
        'Opa, meu capuz tá torto?! Poxa, por que não avisou antes?!',
        'Sem capa? Procura abrigo! Senão lá vou eu buscar toalha!',
        'Se a chuva atrasar a entrega, aviso o cliente. Não deixo esperando!',
        'Desvia da poça! Se molhar o sapato, não diga que não avisei!',
        'Escutar a chuva batendo nos pacotes me dá um aperto no peito!',
        'Dei nó duplo na capa. Se estiver de capa, amarre bem!',
        'Até que o som da chuva é bom… Não disse que quero ficar!',
        'Molhou o sapato? Troque ao chegar! Nada de pegar resfriado!',
        'Quando parar, bora tomar chá no balcão? … Só de passagem, tá!',
      ],
      // 用途：大地图点按有心愿的茜梨时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hunf, nem tô pensando em {item}… Tá, só um pouquinho!',
        'Anotei {item} no bilhete… ei, não lê em voz alta não!',
        '{item}… Só penso nisso de vez em quando!',
        'Se eu ganhar {item}, eu… tá bom, vou ficar feliz!',
        'O que eu quero? {item}, ué… só vou falar uma vez!',
      ],
    },
    male: {
      // 用途：奥林有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Passe aqui antes de ir. Preparei sua retribuição.',
        'Pus na pasta um lembrete de entregar seu presente.',
        'Preparei sua retribuição. Queria entregar em mãos.',
        'Desde que recebi seu presente, penso em retribuir.',
        'Venha buscar seu presente hoje, quando puder. Espero aqui.',
      ],
      // 用途：奥林问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Sente um pouco. Guardei esta cadeira para você.',
        'Sem pressa, pode falar com calma… deixo a pasta aberta aqui.',
        'Uma senhora conversou meia hora e só queria um saco de sal.',
        'Confiro a lona de novo, caso o tempo mude na viagem.',
        'Se a tinta borrar, prefiro conferir de novo com o cliente.',
        'Só sossego quando sei que a entrega chegou a tempo.',
        'Quer me confiar algo? Sem pressa, estou ouvindo.',
        'Uma criança veio saber da encomenda. Esperei com ela.',
        'O trabalho cansou? Posso sentar com você um pouco.',
        'Guardo cera extra para não fazer o cliente esperar.',
      ],
      // 用途：奥林收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Um presente? Obrigado. Já vou deixar a pasta de lado.',
        'Achei que você vinha fazer um pedido. Que boa surpresa!',
        'Aceito com carinho. Muito obrigado.',
        'Lembro de cada pedido. Também não vou esquecer seu gesto.',
        'Que carinho… Quer me contar como escolheu o presente?',
        'Agradeço a visita. Sente um pouco antes de ir.',
        'Obrigado… vou sorrir quando me lembrar disso na estrada.',
        'Acertou em cheio no meu gosto… obrigado por lembrar de mim!',
        'Você escolheu para mim? Percebi na hora. Gostei muito.',
        'Obrigado. Vou lembrar sempre de quem me deu o presente.',
      ],
      // 用途：奥林收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa… como você conseguiu achar justo isso?! Que surpresa!',
        'Puxa, fiquei tão feliz que até esqueci o que eu ia dizer!',
        'É exatamente isso… esperei por isso tanto tempo, sabia?',
        'Desculpe… O carinho foi tanto que fiquei sem palavras.',
        'Não imaginei que você desse tanta atenção ao meu desejo.',
        'Quando criança, esperei em vão… mas desta vez chegou!',
        'Muito obrigado… tenho tanto a dizer que só me sai isso!',
        'Posso admirar mais um pouco em silêncio? Gostei tanto…',
        'Preciso me sentar um pouco… Sente aqui comigo.',
        'Vivo ouvindo desejos. Hoje o meu se realizou… obrigado.',
      ],
      // 用途：奥林回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Venha hoje quando puder.',
      // 用途：奥林资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entreguei seu presente em mãos. Lembro do que prometi.',
      // 用途：大地图点击奥林时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Até no passeio penso nos pedidos da pasta. É o hábito.',
        'Sem pressa de chegar. Pode me contar o que quiser no caminho.',
        'Quando ouço rodas, será que quem espera a entrega ouve também?',
        'Quando vejo um barco chegando, imagino quem espera no cais.',
        'Se um cordeiro berrar, espero. Vai que tem algo a dizer?',
        'Para a entrega, busco o caminho mais fácil antes do mais curto.',
        'Mesmo com sol levo a lona nas entregas, por precaução.',
        'Tem muito trabalho? Mesmo assim, tire um tempo para descansar.',
        'Em cada entrega, espero ouvir que era bem o que a pessoa queria.',
        'Um canto quieto ajuda a pensar no que queremos dizer.',
      ],
      // 用途：大地图点击奥林时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Começou a chover, mas conferi a lona duas vezes antes de sair!',
        'Se estiver de capa, feche a gola para a água não entrar.',
        'Se a chuva atrasa a entrega, sempre aviso o cliente.',
        'Sem pressa, a pedra molhada escorrega. Vou devagar com você.',
        'As rodas espirram água nas poças. Vamos andar mais para o canto.',
        'Se a chuva abafar sua voz, pode repetir para mim?',
        'Quanto tempo será que chove? Se quiser falar, posso ouvir.',
        'Na chuva, confiro bem o lacre das cartas para não entrar água.',
        'Molhou os sapatos? Atrás do balcão há um pano seco para você.',
        'É bom conversar com você ao som da chuva, sem pressa.',
      ],
      // 用途：大地图点按有心愿的奥林时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Meu desejo é ganhar {item}.',
        'Pode ficar de olho em {item} para mim?',
        'Já faz um tempo que espero por {item}.',
        'Eu também desejo uma coisa… {item}.',
        'Se eu vir {item} hoje, já ganho o dia.',
      ],
    },
  },
  construction: {
    female: {
      // 用途：妮娅有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Os astros te escolheram! Vem pegar minha retribuição!',
        'Desenhei um astro no mapa pra lembrar do presente. Vem ver?',
        'Seu presente tá pronto. Estenda a mão e o selo se rompe!',
        'Você chegou! Eu tava guardando sua retribuição.',
        'Juro pela varinha estelar que a retribuição é só sua!',
      ],
      // 用途：妮娅问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Bem na hora! Minha varinha estelar despertou!',
        'Marreta? Já viu uma marreta lançar feitiços?',
        'Onde quer ver as estrelas? Vou abrir uma claraboia lá.',
        'Esse círculo mágico… cof, cof… é a planta da fundação.',
        'Essa viga tá um pouquinho curta! Duvida? Quer minha régua?',
        'Achou que eu arrasei? Fala de novo…',
        'Fiz as contas na ponta dos dedos! O beiral pede mais um pé.',
        'Escuta a madeira. Ela diz que esse prego tá solto.',
        'Se eu soltar o poder deste olho… Ei, larga o tapa-olho!',
        'Já sabe o que construir? Já tenho até o feitiço!',
      ],
      // 用途：妮娅收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Em nome dos astros, aceito seu presente!',
        'Um presente pra mim? Até esqueci o feitiço!',
        'Amei seu presente. Chega pertinho… Obrigada.',
        'Eu declaro seu presente o maior tesouro do dia!',
        'Nem os astros previram esse presente. Obrigada!',
        'Larguei a varinha e recebi seu presente com as duas mãos!',
        'Eu já tava cansada de desenhar. Seu presente veio na hora!',
        'Vou dar um nome ao presente. Que tal Estrela da Manhã?',
        'Deu pra ver meu sorriso? É que eu gostei mesmo.',
        'Obrigada. Vou marcar o dia de hoje com uma estrela.',
      ],
      // 用途：妮娅收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É isso! Meu feitiço dos desejos deu certo! Obrigada!',
        'Só contei pra uma estrela cadente. Como você sabia?',
        'Você achou! Posso ficar sorrindo um pouco em segredo?',
        'Eu ia agradecer com toda a pompa, mas tô tão feliz!',
        'Você realizou meu desejo! Também faz magia?',
        'Errei dez vezes o desenho e você trouxe o original!',
        'É isso! Declaro que a nossa aliança vem em primeiro lugar!',
        'Esperei tanto… Enfim tá nas minhas mãos. Obrigada.',
        'Acertou meu desejo! Nem o tapa-olho guarda segredo?',
        'O tesouro que eu tanto queria… Me belisca!',
      ],
      // 用途：妮娅回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição tá pronta. Vem romper o selo estelar!',
      // 用途：妮娅资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Você pegou minha retribuição! Pelos astros, nem corei!',
    },
    male: {
      // 用途：赫曼有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Preparei sua retribuição. Vem dar uma olhada!',
        'Enquanto espero você, já refiz o laço do coelho três vezes!',
        'Tem um minutinho? Quero te dar a retribuição em mãos.',
        'Vem pegar sua retribuição. Levei um tempão pra escolher.',
        'Vem pegar seu presente! O coelho até ergueu as orelhas!',
      ],
      // 用途：赫曼问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Você chegou! Vou baixar a viga pra não te acertar.',
        'Dá uma olhada, o laço do coelhinho tá torto?',
        'Quero fazer uma treliça pras roseiras cor-de-rosa.',
        'Olha só essa lasquinha enrolada! Parece uma rosa!',
        'Eu aguento a viga. Cuida das orelhinhas do coelho?',
        'Se eu fizer um balanço duplo no jardim… vem comigo?',
        'Que tom de rosa prefere? Adoro o da flor do pessegueiro.',
        'Com as sobras, fiz uma cadeira de balanço pro coelho.',
        'Sente o corrimão. Lixei até ficar liso como uma pétala.',
        'Será que fica meloso gravar dois corações no banco?',
      ],
      // 用途：赫曼收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Mal tirei a serragem das mãos e ganhei um presente! Valeu!',
        'Pra mim? Achei que você queria uma mãozinha.',
        'Escolheu só pra mim? Minhas bochechas tão quentes.',
        'Eu adorei! Vem ver também, coelhinho!',
        'Liberei as duas mãos pra receber o presente. Obrigado!',
        'Obrigado por lembrar de mim! Até me animei pro trabalho.',
        'Ganhei seu presente e nem sabia onde pôr as mãos.',
        'Ganhei seu presente e já olhei se tinha serragem na mão!',
        'Fiquei aqui sorrindo feito bobo. Obrigado pelo presente!',
        'Que bom gosto! Adorei o presente de cara.',
      ],
      // 用途：赫曼收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É isso mesmo! Ontem sonhei que você me dava isso.',
        'Você lembrou do que eu queria… Tô tão feliz!',
        'Até que enfim! Meu coração bate mais alto que o martelo!',
        'Meu desejo se realizou! Posso te dar um abraço?',
        'Só sussurrei meu desejo pro coelho… Você também ouviu?',
        'Você me deu o que eu mais queria! Preciso me sentar.',
        'Esperei tanto… Tô com os olhos cheios de alegria!',
        'Era isso! Obrigado, minhas mãos tão até suando.',
        'Como você achou? Quero ouvir tudo desde o começo.',
        'Vou anotar a data. Você realizou meu sonho.',
      ],
      // 用途：赫曼回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Fui mais exigente com seu presente que com fita rosa! Vem!',
      // 用途：赫曼资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Fiquei mais nervoso te dando o presente que erguendo vigas!',
    },
  },
  merchant: {
    female: {
      // 用途：赛琳有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Seu presente tá pronto! Pode pegar, eu não cobro!',
        'Ei, guardei seu presente aqui! Vem pegar sem cerimônia!',
        'Essa retribuição não leva etiqueta de preço! Vem pegar!',
        'Vem pegar sua retribuição! Entre amigos não tem cerimônia!',
        'Trouxe sua retribuição lá do norte, vem logo dar uma olhada!',
      ],
      // 用途：赛琳问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Quer ouvir histórias de onde? Já rodei muito!',
        'Na estrada, negócio é falar claro. Pode perguntar!',
        'Já tentaram me vender cobre por prata! Logo pra mim!',
        'Três dias direto na estrada… até a sola do sapato gastou!',
        'Quer história de mercadoria boa ou de falsificação?',
        'No norte, até de olhos fechados eu acho uma boa casa de chá!',
        'Qual o preço mais absurdo que já te pediram? Conta!',
        'Ei, não corre não! Senta e bate papo enquanto descanso o pé!',
        'Tecido eu examino pelo toque também. Não me enganam!',
        'Gosto de fechar negócio, mas boa conversa é melhor ainda!',
      ],
      // 用途：赛琳收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Opa, é pra mim?! Haha, então não precisa de troco, né?',
        'Valeu demais! Adoro gente assim, direta e de coração aberto!',
        'Que coisa boa! Um presente seu eu não vendo por nada!',
        'Até eu, que vivo do comércio, admiro seu bom gosto!',
        'Aceito com gosto! Não esqueço esse gesto!',
        'Obrigada! Acertou bem no meu gosto!',
        'Eu sempre confiro a mercadoria. Seu carinho é legítimo!',
        'Fechou, guardo com carinho… e não vendo por nada, viu?',
        'Valeu, valeu! Só por isso essa viagem longa já compensou!',
        'Que olho pra escolher! Vamos trocar umas dicas?',
      ],
      // 用途：赛琳收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa! É isso mesmo! Onde foi que você garimpou?',
        'Rodei tanto e nada me agradou como seu presente!',
        'Eita, você garimpa ainda melhor que eu, que vivo na estrada!',
        'Reconheci na hora! É o tesouro que eu tanto queria!',
        'Não vendo esse presente por dinheiro nenhum!',
        'Haha! Nem fechar um negócio dos grandes me alegra tanto!',
        'Puxa vida, tanto tempo na estrada e você me deixou sem fala!',
        'Gravou meu desejo melhor que um livro de contas! Valeu!',
        'Pronto! A Celine ganhou uma amizade pra vida!',
        'Obrigada! Na próxima viagem vou rir só de lembrar!',
      ],
      // 用途：赛琳回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei sua retribuição aqui comigo, chega logo pra pegar!',
      // 用途：赛琳资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Já levou o presente? Essa aqui é por minha conta!',
      // 用途：大地图点击赛琳时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra passear, pôr o papo em dia e sondar os preços!',
        'Adoro ver de perto como a fazenda produz tanta coisa boa!',
        'Pra avaliar lã eu olho de perto. De longe não fecho negócio!',
        'Quando chega um barco, quero ser a primeira a ver as novidades!',
        'Já perdi dinheiro com minério. Agora só negocio depois de ver!',
        'Quer saber de algum produto? Fala direto comigo!',
        'Anos na estrada e adoro passear pela fazenda! Que espaço!',
        'Se alguém tentar baixar meu preço à força, vai perder a viagem!',
        'Se eu passar pelo leste, vou ver que tecido tá na moda!',
        'Olhe a mercadoria com boa luz! A qualidade salta aos olhos!',
      ],
      // 用途：大地图点击赛琳时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Quando chove na estrada, já trato de prender bem a lona!',
        'Que tal umas histórias de viagem na chuva? Tenho um monte!',
        'Troquei essa capa lá no sul… não passa uma gota, baita peça!',
        'Na chuva, prefiro dar a volta a atolar num atalho de barro!',
        'Sem capa? Procure abrigo! Se eu me molhar, atraso a viagem!',
        'Cuidado ao avaliar mercadoria molhada! A aparência engana!',
        'Desvia das poças aí, viu? Com sapato molhado ninguém anda longe!',
        'Parou pra me ouvir até na chuva? Isso é amizade!',
        'Nessa vida de estrada, já andei muito mais na chuva que no sol!',
        'Quando parar, conto como usei uma lona de teto na estrada!',
      ],
      mapWork: {
        // 用途：大地图点击赛琳时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Já rodei de norte a sul! Qual história você quer ouvir?',
          'Quem tá passando, dá um oi! Minha voz chega bem aí?',
          'Ei, você aí mesmo! Isso, tô chamando você! Vem dar uma olhada!',
          'Eu, Celine, grito em qualquer lugar! Preço tem que ser claro!',
          'Chamar freguês é arte, viu? Tem que ter gogó forte e olho vivo!',
          'Por esse aceno já dá pra reconhecer a Celine de longe!',
          'Me ajuda a chamar o pessoal? Vamos ver quem grita mais alto!',
          'Curiosidades de norte a sul? Vem bater papo!',
          'Até com o braço cansado eu aceno! Vai que passa um amigo!',
          'Quem passa por aqui não pode perder! Vem conversar!',
        ],
      },
      // 用途：大地图点按有心愿的赛琳时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Vou direto ao ponto! Hoje quero {item}!',
        'Até na estrada penso em {item}. Tem por aqui?',
        'Não escondo minha lista de desejos. Olha, {item}!',
        'Tem {item} aí? Vou falar a verdade, quero muito!',
        'Por mais longe que eu vá, lembro do desejo de hoje! {item}!',
      ],
    },
    male: {
      // 用途：洛缇有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição está pronta. Passe hoje pra pegar.',
        'Separei seu presente… é de graça e nem precisa pechinchar!',
        'Venha buscar seu presente. Carinho eu não peso na balança!',
        'Hoje só lembro de te lembrar de buscar seu presente!',
        'Se passar hoje, leve sua retribuição. Tá pronta faz tempo.',
      ],
      // 用途：洛缇问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Acabei de polir a balança de latão! Tá brilhando, né?',
        'Se a viagem cansa? Vamos perguntar à balança primeiro!',
        'Por acaso já se pesou numa balança dessas? … Brincadeira, viu?',
        'Fugi da chuva com a balança e tomei três bules de chá!',
        'Sem pressa na escolha. Olhe bem antes de decidir.',
        'Senta e descansa um pouco! Tem chá aqui… só esfriou um tico.',
        'Ontem tentaram me enganar com peso falso. Mostrei a saída!',
        'Essa balança roda comigo há dez anos… é mais precisa que eu!',
        'Quer saber de alguma coisa? Pode perguntar que falo a real!',
        'Veio matar a saudade de mim ou da minha balança?',
      ],
      // 用途：洛缇收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim?! Deixa eu pôr na balança antes… brincadeira, valeu!',
        'Olha, que presente bom… muito obrigado!',
        'Opa, presente de graça? Até minha balança arregalou o olho!',
        'Obrigado, aceito com gosto. Não vendo por preço nenhum!',
        'Que escolha certeira! Você nasceu pra comerciante, sabia?',
        'Aceito com gosto! Da próxima já deixo o chá bem quentinho!',
        'Muito obrigado… falando sério, sem nenhuma piada dessa vez.',
        'Querendo me deixar em dívida? Pois anoto esse favor com gosto!',
        'Nem minha balança pesa tanto carinho. Obrigado!',
        'Obrigado. A lembrança vai me fazer companhia na estrada.',
      ],
      // 用途：洛缇收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ah… é o que eu tanto queria! Onde você encontrou?',
        'Eu ainda fazia planos e você já realizou meu desejo!',
        'Eu que sempre tenho conversa pronta… hoje fiquei até mudo!',
        'Minha balança não ia dar conta de pesar tanta alegria!',
        'Obrigado mesmo… me dá um segundo pra respirar e cair a ficha!',
        'Eu ia dar uma volta pelas lojas. Poupei as pernas!',
        'Você lembrou até do meu desejo. Que alegria!',
        'Bom demais! Na próxima, a bebida é minha, sem discussão!',
        'Hoje vou te elogiar pra minha velha balança de dez anos!',
        'Na arte de achar as coisas, você ganhou. Eu me rendo!',
      ],
      // 用途：洛缇回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Guardei sua retribuição. Passe hoje quando puder.',
      // 用途：洛缇资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'O presente é seu! E aí, meu carinho tem peso ou não?',
      // 用途：大地图点击洛缇时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra esticar as pernas e até a balança ganhou um passeio.',
        'Será que o cordeiro ia querer afiar o chifre na minha balança?',
        'Quanto pesa uma carga da mina? Só batendo o olho eu quase acerto!',
        'Depois da brisa salgada do mar, sempre limpo a balança.',
        'Dar uma volta aqui descansa mais que um dia inteiro de viagem!',
        'Opa, você tá aí! Ia te contar uma coisa… eita, deu branco agora!',
        'Prefiro a safra uniforme. É mais fácil estimar o peso.',
        'Os passos mudam quando se leva carga. Vamos ouvir juntos?',
        'Adoro sol. Até a balança de latão fica quentinha na mão.',
        'Devagar com meus velhos ossos… haha, nem sou tão velho!',
      ],
      // 用途：大地图点击洛缇时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Enrolei a balança em três panos… tá mais protegida do que eu!',
        'Essa capa velha tem dois remendos, mas segura chuva firme!',
        'Na estrada, faço mais pausas pra ouvir a chuva com minha balança.',
        'Quanto será que pesa essa chuva? Minha balança não dá conta!',
        'O chão tá liso, calma! Eu levanto se cair, mas e minha balança?!',
        'Chuva pede chá e conversa. Tem tempo pra me fazer companhia?',
        'Gosto do céu nas poças. Pena que não dá pra encaixotar e vender!',
        'Se chove, peso bem a rota. Sola de sapato também custa!',
        'Pra fugir da chuva basta um beiral pra dois e uma balança.',
        'Depois da chuva avalio a estrada. Até com pressa olho onde piso.',
      ],
      mapWork: {
        // 用途：大地图点击洛缇时，正在摊前挥手招揽路人的随机台词（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
        wave: [
          'Dá um oi quando passar! A estrada espera um minuto.',
          'Minha balança é exata! Pode conferir o peso!',
          'Chega mais, pode olhar à vontade. Eu não cobro pela vista!',
          'Ouviu meu oi? Acena de volta pra mim!',
          'Chamar freguês é igual polir balança: tudo vai na paciência!',
          'Já ouviu a história da balança viajante? Venha escutar!',
          'Você aí tem uma cara conhecida… haha, brincadeira, vem sentar!',
          'Com um aceno, quem já conheço e quem chega viram amigos!',
          'Preço honesto e peso certo! Falo essa verdade há dez anos, viu?',
          'Se eu acenar mais, quem sabe faço mais amigos?',
        ],
      },
      // 用途：大地图点按有心愿的洛缇时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Papo à toa, mas é sério. Eu queria {item}.',
        'Já contei pra balança que ando querendo {item}.',
        'Até na estrada me pego pensando em {item}.',
        'Só pechincho nos negócios. Meu desejo é direto… {item}.',
        'Adivinha o que eu tô esperando? {item}!',
      ],
    },
  },
  commerce: {
    female: {
      // 用途：蜜可有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Trim-trim! Já embrulhei sua retribuição, vem buscar!',
        'Escolhi seu presente com carinho. Larga o caderno e abre logo!',
        'Sua retribuição tá aqui no balcão, eu tô cuidando dela!',
        'Ei! Preparei um agrado de volta pra você, segura firme!',
        'Já amarrei o laço. Se demorar, meu sininho vai te chamar!',
      ],
      // 用途：蜜可问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Trim-trim! Até que enfim chegou! A rua hoje tá bombando!',
        'Ei, eu não sou criança! Sou diretora comercial adulta, tá?!',
        'Corri três ruas tocando o sino. Produto bom merece preço alto!',
        'Olha meu sininho de latão: basta tocar e todo mundo olha!',
        'Quem pendurou a placa tão alto? Na ponta do pé eu etiqueto igual!',
        'Calculei o ágio de hoje. Bota o que tá em falta que esgota!',
        'Tira a mão da minha cabeça! Ser ágil não quer dizer ser pequena.',
        'Que animação hoje! Bora encher todas as prateleiras de coisa boa!',
        'Um turista elogiou a loja e eu dei duas voltas correndo na praça!',
        'Item bom parado no armazém dá pena. Passa pra cá que eu vendo!',
      ],
      // 用途：蜜可收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Oba, um presente só pra mim?! Amei demais, obrigada!',
        'Que capricho! Esse não vai pra prateleira, vou guardar pra mim!',
        'Hehe, valeu pelo carinho! Hoje vou tocar o sino com mais gás!',
        'Você tem um olho incrível! Nem a diretora acha defeito!',
        'Obrigada por lembrar de mim! Vou dar mais umas voltas pela rua!',
        'Eita, que surpresa! Quase errei o ritmo do sininho agora!',
        'Adorei! Vou deixar no lugar mais bonito da minha mesa!',
        'Obrigada! Com tanto carinho assim, nem consigo ficar brava!',
        'Que lindo! Pensei que você ia me entregar outra tabela de preço!',
        'Guardei esse gesto no coração. Obrigada por cuidar de mim!',
      ],
      // 用途：蜜可收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Nossa, é exatamente o que eu queria hoje! Você mandou muito bem!',
        'Acertou meu desejo em cheio! Dá vontade de dar três pulinhos!',
        'Passei a ronda inteira falando disso! Muito obrigada!',
        'Era o presente dos meus sonhos! Hoje é o dia mais feliz da diretora!',
        'Você lembrou até do meu desejo… quase chorei de emoção!',
        'Demais! Não quero nem largar! Obrigada por tanto carinho!',
        'Escuta meu sininho tocando de alegria! Eu esperava tanto por isso!',
        'Ia sair procurando depois do expediente e você já trouxe na mão!',
        'Obrigada! Essa surpresa é melhor que esgotar a rua inteira!',
        'Ninguém me conhece como você! Vou guardar esse tesouro com zelo!',
      ],
      // 用途：蜜可回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Preparei sua retribuição! Vem abrir pra ver!',
      // 用途：蜜可资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Retribuição entregue! Certeza que você vai curtir!',
      // 用途：大地图点击蜜可时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Acabei de rodar o comércio e o pessoal não sai da frente das vitrines!',
        'Trim-trim! Tô testando em qual esquina o meu sininho ecoa mais longe!',
        'Um turista perguntou dos meus pais… mostrei o crachá na ponta dos pés!',
        'Constrói mais estacionamento e pousada! Com mais gente, tudo voa!',
        'Adoro correr na rua com sol, todas as placas ficam brilhando!',
        'Passei na porta da confeitaria e o cheiro quase me deu fome antes de todos!',
        'Olha o movimento dessa rua! Se botar item caro, esgota num piscar!',
        'Meu passo é curtinho, mas ninguém cruza a fazenda mais rápido que eu!',
        'Passei pelo canteiro pensando em pendurar bandeirinhas na loja nova!',
        'Venda boa se faz caminhando. Vem ver o fluxo dos visitantes comigo!',
      ],
      // 用途：大地图点击蜜可时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Essa chuvinha não me para! Com capa, o sininho toca do mesmo jeito!',
        'Na chuva os turistas correm pra dentro das lojas: hora certa de vender!',
        'Não ri da barra da capa! Escolhi modelo comprido contra respingo, tá?',
        'Já chequei todos os toldos: prateleiras e caixas estão bem sequinhas!',
        'Com a chuva ficou fresquinho. Corri duas voltas e nem suei!',
        'Cuidado com as poças! Se molhar o pé, a gente descansa sob a marquise.',
        'A chuva no toldo faz um barulhinho igual moeda caindo no caixa!',
        'Sequei meu sininho de latão no pano. Sem chance de enferrujar!',
        'Olha só, em dia de chuva o cliente fica mais tempo e compra mais!',
        'Assim que a chuva passar, bora contar quantas moedas as lojas renderam!',
      ],
      // 用途：大地图点按有心愿的蜜可时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoje eu tô querendo muito {item}!',
        'Trim-trim! Tô aqui torcendo pra ganhar {item}!',
        'Se você tiver {item} sobrando, eu vou ficar super feliz!',
        'Andei pela rua inteira pensando em {item}!',
        'O desejo número um da diretora hoje é {item}!',
      ],
    },
    male: {
      // 用途：克洛有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Já conferi sua retribuição. Está à direita da mesa, pode retirar.',
        'Preparei uma retribuição para você. Passe aqui quando tiver tempo.',
        'Escolhi esta retribuição ao seu gosto. Pode buscar quando quiser.',
        'Deixei sua retribuição embalada no balcão. Não esqueça de pegar.',
        'Cortesia também pede pontualidade. Sua retribuição está pronta.',
      ],
      // 用途：克洛问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou na hora certa. Acabei de anotar a curva de permanência.',
        'Os itens mais caros esgotaram… Tudo dentro do meu modelo de preços.',
        'Meu relógio marca pouco para o próximo fechamento. Vamos ver o estoque.',
        'Cotação mais ágio comercial: cada unidade rende uma ótima margem.',
        'Organizei o giro das oito lojas em tabela. Pode consultar quando quiser.',
        'Fluxo e estoque precisam combinar. Prateleira vazia custa caro.',
        'Acham que calculo demais, mas precificar bem sempre compensa.',
        'Acabei de limpar os óculos e conferir cada etiqueta das prateleiras.',
        'Priorizar itens escassos nas lojas rende bem mais que no armazém.',
        'Quer ajustar a reposição? Posso priorizar os itens em alta hoje.',
      ],
      // 用途：克洛收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Obrigado pelo presente. Um gesto assim não cabe em planilhas.',
        'Você escolheu muito bem. Agradeço o cuidado.',
        'Vou guardar este presente com zelo. Muito obrigado.',
        'Sua lembrança me pegou de surpresa e me deixou feliz.',
        'Obrigado. Sempre fecho as contas dos outros; hoje devo uma a você.',
        'Aceito com gosto. Em meio a tanto trabalho, é raro lembrar assim.',
        'Qualidade impecável; dá para ver que escolheu bem. Obrigado.',
        'Obrigado. Vou guardar na gaveta ao lado do meu relógio de bolso.',
        'Um presente na medida certa. Aceito sem hesitar, muito obrigado.',
        'Anotei esse gesto. Vou refinar ainda mais a próxima tabela de preços.',
      ],
      // 用途：克洛收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Era exatamente o que eu buscava hoje. Seu faro supera meus gráficos.',
        'Comentei só uma vez de passagem e você guardou… Muito obrigado.',
        'Confesso que me surpreendeu. Aceito este desejo com satisfação.',
        'Você sempre acerta em cheio no meu gosto. Obrigado pelo capricho.',
        'Mal fechei o relógio e você chegou com isso. Hoje o dia promete.',
        'Esse presente tem peso; vou precisar pensar bem na retribuição.',
        'Obrigado. Receber exatamente o que queria me fez até sorrir.',
        'Você me poupou de procurar por toda parte. Gostei muito, obrigado.',
        'Calculei tantas chances, mas receber seu presente traz paz de verdade.',
        'Era bem o que eu esperava. Vai ganhar uma linha própria no meu livro.',
      ],
      // 用途：克洛回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Retire quando for conveniente.',
      // 用途：克洛资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Retribuição entregue. Espero que seja bem útil.',
      // 用途：大地图点击克洛时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Estou medindo o fluxo na rua. Estacionamentos e pousadas puxam bem.',
        'Cronometrei no relógio: o visitante leva doze segundos até a vitrine.',
        'Aquele lote caro esgotou logo ao sair. Meu modelo de ágio não falha.',
        'Sol bom para conferir o estoque dos fundos e estimar a reposição.',
        'Cada barraca soma pouco, mas juntas elevam bastante o fluxo do mapa.',
        'Costumo caminhar pelo comércio à tarde; ver de perto vale mais que papel.',
        'Cada nova loja erguida fortalece de forma firme o caixa da fazenda.',
        'Quando você sobe o marketing, o efeito do fluxo multiplica bem mais.',
        'A circulação deste quarteirão flui bem; o pessoal para mais que ontem.',
        'Fechei esta amostra de dados. Quer ouvir minhas sugestões de ajuste?',
      ],
      // 用途：大地图点击克洛时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'As lentes embaçam na chuva, mas prefiro conferir cada loja pessoalmente.',
        'A chuva desacelera o passo na rua e o público fica mais tempo nas lojas.',
        'Guardei o relógio no bolso interno; umidade atrapalha a precisão.',
        'Sem guarda-chuva, espere sob o beiral. As contas não fogem.',
        'Chuva firme, mas todos os toldos e fundos de loja seguem bem secos.',
        'Aproveitei o movimento calmo da chuva para revisar os registros de fluxo.',
        'O som da chuva acalma; ajuda a planejar as faixas de preço da semana.',
        'Comparei dias de sol e chuva: sem faltar produto, a receita se mantém.',
        'O piso está escorregadio. Cuidado ao caminhar pelo quarteirão.',
        'Quando abrir o tempo, vem um pico de visitantes. Vamos repor antes.',
      ],
      // 用途：大地图点按有心愿的克洛时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Meu desejo de hoje é {item}.',
        'Se tiver sobrando no estoque, eu gostaria de receber {item}.',
        'Anotei na minha lista pessoal: {item}.',
        'Se eu receber {item} hoje, ficarei muito satisfeito.',
        'Sendo sincero, estou na expectativa de ganhar {item}.',
      ],
    },
  },
  entertainment: {
    female: {
      // 用途：罗莎有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Preparei sua retribuição — só tem o seu nome escrito nela.',
        'Fiquei abraçada com sua retribuição o dia todo. Vem pegar.',
        'Sua retribuição tá comigo. Não mostrei pra mais ninguém.',
        'Só pensei em você escolhendo essa retribuição. Vem aceitar.',
        'Fiquei te esperando pra pegar a retribuição. Não me esquece.',
      ],
      // 用途：罗莎问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Até que enfim chegou. Contei os passos na porta por você.',
        'Veio me ver primeiro hoje, né? Vou anotar na minha agenda.',
        'Guardei o melhor lugar pra você. Disse que já tinha dono.',
        'Cada página desta agenda tem o seu nome reservado.',
        'Joga mais uma comigo, vai… só mais uma. Prometo, a última.',
        'As visitas não querem ir embora. Fico feliz — você fica também.',
        'Foi a outro lugar antes? Tudo bem, só importa que voltou.',
        'Lembro da sua cadeira favorita e de quantas vezes você riu.',
        'Já acendi as luzes e aqueci o chá. Só falta você sentar.',
        'O que tem de bom lá fora? Aqui tenho tudo — fica comigo.',
      ],
      // 用途：罗莎收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'É pra mim? Vou guardar na gaveta que só eu sei onde fica.',
        'Obrigada. Você pensou em mim escolhendo isso, não foi?',
        'Amei tanto. Hoje à noite vou olhar pra isso e te elogiar.',
        'Tudo que você me dá, ninguém mais encosta nem um dedo.',
        'Circulei hoje na agenda e desenhei a maior estrela do lado.',
        'Com você me tratando assim, nunca mais vou querer te soltar.',
        'Obrigada. Vou guardar até o papel — tem o laço que você fez.',
        'Sempre que me traz presente, meu rosto esquenta. Não ri!',
        'Aceito! Da próxima vez, me mostra seus presentes primeiro?',
        'Lembrou de mim de novo… vou guardar esse carinho bem perto.',
      ],
      // 用途：罗莎收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Como sabia que eu queria isso? Você vive me observando, né?',
        'Quando fiz o pedido, pensei no seu nome. Deu certo mesmo!',
        'Só pensei nisso em segredo e você já trouxe. Quanta sintonia.',
        'Tô tão feliz… deixa eu abraçar isso e dar uma voltinha?',
        'Passei o dia esperando por isso — e veio das suas mãos.',
        'Na fazenda inteira, só você me entende. Pro resto não conto.',
        'Vou pôr no balcão pra ver todo dia e lembrar de você.',
        'Guardou meu desejo no coração? Então vou morar aí também.',
        'Obrigada! Hoje mudei a programação toda pra celebrar você.',
        'Meu coração disparou… fica mais um pouco olhando comigo?',
      ],
      // 用途：罗莎回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Já amarrei a fita na retribuição. Vem buscar pessoalmente?',
      // 用途：罗莎资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Aceitou! Sempre que olhar pra isso, lembra de mim, tá?',
      // 用途：大地图点击罗莎时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Saí pra tomar um ar e ver por onde você andou hoje.',
        'Aquelas visitas até esqueceram de comer. Servi mais chá e ficaram.',
        'Olha, os visitantes indo pro salão. Depois que entram, ninguém sai.',
        'Já montei a agenda até o mês que vem — com seu lugar todo dia.',
        'O vento levou minha fita na sua direção. Até ela quer ir contigo.',
        'Um hóspede disse que vai amanhã, aí já dei o convite da volta.',
        'Fiquei parada aqui um tempão só pra fingir que te encontrei sem querer.',
        'Anda mais devagar, vai… quero caminhar do seu lado mais um pouco.',
        'Aprendi um jeito novo de embaralhar e quero mostrar pra você primeiro.',
        'Falta um espaço na agenda. Se vier jogar hoje à noite, eu preencho.',
      ],
      // 用途：大地图点击罗莎时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Adoro chuva: as visitas ficam lá dentro comigo e ninguém tem pressa.',
        'Sem guarda-chuva? Chega bem perto que eu divido minha capa.',
        'Enrolei a agenda três vezes. Tem seu nome nela, não pode borrar.',
        'Que chuva forte… vem pro meu salão. Nem precisa ir quando parar.',
        'Desenhei uma estrela na janela embaçada… e você bem do lado.',
        'Molhou o sapato? Já deixei uma toalha seca separada pra você.',
        'Gosto do som da chuva. Mas ouvindo do seu lado, gosto bem mais.',
        'Busquei três visitas na chuva e disseram que ficam até anoitecer.',
        'Tá escorregadio, segura na minha manga. Eu não vou soltar.',
        'Fico com você até a chuva parar. Pensando bem, pode chover mais.',
      ],
      // 用途：大地图点按有心愿的罗莎时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Queria tanto {item}… melhor ainda se vier das suas mãos.',
        'Me dá {item}? Só quero aceitar se for de você.',
        'Enchi uma página da agenda escrevendo {item}. Você viu?',
        'Se você trouxer {item}, o lugar ao meu lado fica só seu.',
        'Quando fecho os olhos, só penso em {item}… e em você.',
      ],
    },
    male: {
      // 用途：卢西有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição está embalada. Tente adivinhar o que há dentro.',
        'Separei uma retribuição para você. Passe aqui quando puder.',
        'Sua retribuição está comigo. Se demorar, vou cobrar guarda.',
        'Sabia que chegaria agora. Por favor, aceite esta retribuição.',
        'A retribuição já está pronta; só falta estender a mão.',
      ],
      // 用途：卢西问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Que prazer. Hoje veio pelo caminho da esquerda, acertei?',
        'Sente-se. O chá está na sua temperatura; não pergunte como.',
        'Nunca trapaceio. Apenas noto os tiques de quem puxa cartas.',
        'Aquele convidado pediu “só mais uma” — pela sétima vez.',
        'Quando você franze a testa, costuma ter boa mão. Fica o aviso.',
        'Sou a própria honestidade. Veja, não há nada na minha manga.',
        'Dizem que meu sorriso parece suspeito. Injustiça, nasci assim.',
        'Embaralhei três vezes, tudo justo. Deseja embaralhar de novo?',
        'Jogo com os convidados e divido vitórias. Meço bem a dose.',
        'Minhas luvas são brancas. Já o coração… de que cor acha?',
      ],
      // 用途：卢西收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Muito obrigado. Preparei três cortesias, mas não precisei.',
        'Não teme que eu chame isso de suborno? …Caio com prazer.',
        'Obrigado. Anotei este favor; eu mesmo pagarei os juros.',
        'Essa jogada eu não previ. Você venceu; aceito o presente.',
        'Agradeço o zelo. Vou tirar as luvas para abrir com respeito.',
        'Gostei muito. Não conte às visitas ou tentarão me agradar.',
        'Obrigado. Serei direto desta vez: fiquei realmente contente.',
        'Ótimo faro — tanto para presentes quanto para me escolher.',
        'Aceito. Na próxima partida, concedo uma jogada. Só uma.',
        'Acertou em cheio no meu gosto. Anda me observando bem.',
      ],
      // 用途：卢西收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Escondi tão bem e mesmo assim você me leu. Muito obrigado.',
        'Exatamente isso. Pelo visto, você já conhecia minha carta.',
        'Ontem só olhei um segundo a mais e você gravou? Impressionante.',
        'Obrigado. Este sorriso agora é sincero; pode reparar bem.',
        'Eu já armava um plano para consegui-lo; poupou três passos.',
        'Preciso retribuir à altura. Sem truques, de verdade.',
        'Nunca deixo meus desejos no rosto. Como conseguiu adivinhar?',
        'Com essa carta na mesa, me rendo — e perco com prazer.',
        'Queria isso há tempos. Hoje à noite vou até me distrair.',
        'Obrigado. É a primeira pessoa que me deixa sem resposta.',
      ],
      // 用途：卢西回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Venha revelar a carta oculta.',
      // 用途：卢西资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'É sua. Mal posso esperar pela sua expressão ao abrir.',
      // 用途：大地图点击卢西时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Só dando uma volta, observando quem pedirá “só mais uma” hoje.',
        'Aqueles dois disputam quem começa. Logo virão pedir minha decisão.',
        'Conversei três frases sobre o clima e o turista decidiu entrar.',
        'Mais estacionamentos, mais movimento. Mérito de quem? Seu, claro.',
        'Terceira vez que vem por esta rua. Não contei, só boa memória.',
        'Um hóspede elogiou como cedi a vitória com leveza. Fui descoberto.',
        'Tenho uma moeda no bolso. Acerte cara ou coroa e pago um chá.',
        'Vento ótimo para soltar pipa… e para convidar visitas para dentro.',
        'Pediram para aprender a ler cartas. Ensinei metade e guardei o resto.',
        'Todo mundo na fazenda tem um deslize. O seu, eu guardo em segredo.',
      ],
      // 用途：大地图点击卢西时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Com chuva, ninguém acha motivo para ir embora. Só ofereço chá quente.',
        'Você se molhou. Seque-se primeiro; venço você mais tarde.',
        'Já previa esta chuva. Veja, trouxe até uma capa reserva.',
        'Guardei as luvas no bolso. Com lama nelas, quem crê na minha inocência?',
        'A chuva abafa os suspiros. Quem perde nas cartas até agradece.',
        'Há poças no caminho; venha à minha esquerda. A pedra à direita balança.',
        'Apostaram que a chuva parava logo; apostei que durava. Ganhei.',
        'Em dia chuvoso cedo mais no jogo — o importante é manter a casa cheia.',
        'A capa esconde meu fraque. Hoje devo parecer bem mais inofensivo.',
        'Quando a chuva parar, as visitas dirão “só mais um pouco”. Quer ver?',
      ],
      // 用途：大地图点按有心愿的卢西时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Confesso que hoje eu gostaria de {item}.',
        'Se trouxer {item}, revelo um segredo para vencer nas cartas.',
        'Não costumo declarar desejos… mas seria {item}.',
        'Façamos uma aposta: aposto que você me trará {item}.',
        'Minha carta secreta de hoje é {item}. Mostro só para você.',
      ],
    },
  },
  house: {
    female: {
      // 用途：琪珂有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Hehe, escondi sua retribuição! Chega aí que eu conto onde tá.',
        'Sua retribuição tá comigo! Mão esquerda ou mão direita?',
        'Tranquei a caixa! A chave… chama meu nome que eu entrego.',
        'Não abri sua retribuição, juro! Só dei uma balançadinha.',
        'Se não vier logo pegar, vou pôr sapinho de papel na caixa!',
      ],
      // 用途：琪珂问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou! Uma chave deste molho é falsa — adivinha qual?',
        'Hehe, eu tava atrás da porta e você nem me viu!',
        'Pra ver casa: primeiro a luz, depois o vento. Dica de graça!',
        'Sua chave sumiu? Não fui eu! Dá uma olhada no bolso esquerdo.',
        'Nunca erro na escolha de casa! Já nas pegadinhas… às vezes.',
        'Bate na parede: som firme mostra que é sólida. Essa é séria!',
        'Viu minha presinha? Se eu sorrir doce demais, abre o olho!',
        'Que tipo de casa você quer? Prometo só aprontar um pouquinho.',
        'Aquele miado era eu! E você ainda agachou pra procurar!',
        'Dei nome pra cada chave — esta aqui se chama Teimosinha.',
      ],
      // 用途：琪珂收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Não tem nenhum boneco de mola pulando daí, né?',
        'Uau, presente de verdade! Eu até achei que era pegadinha.',
        'Obrigada! Em troca, hoje só vou te pregar uma peça.',
        'Adorei! Ei, para de encarar, eu não tô corada nada!',
        'Tão legal comigo… nem dá coragem de esconder seu sapato.',
        'Hehe, vou trancar no armário e pendurar a chave no pescoço!',
        'Obrigada! Tô te devendo uma — pode mandar em mim… um pouco.',
        'Nunca usei nenhum presente seu em armadilha minha, tá?',
        'Aceitei! Essa sua carinha séria na hora de entregar foi fofa.',
        'Hã, aprendeu a fazer surpresa também? Curti esse truque!',
      ],
      // 用途：琪珂收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'Ué, como sabia?! Espiou meu caderninho escondido, foi?',
        'É isso! Queria faz tempo — hoje você tá livre de pegadinhas!',
        'Uau, dessa vez eu que levei susto — dos bons!',
        'Ia fingir que tanto fazia… mas era bem isso que eu queria.',
        'Acertou mesmo! Toma, empresto minha chave da sorte por hoje.',
        'Obrigada! Tô falando sério, zero pegadinha nessa frase.',
        'Vou dormir abraçada nisso! Hoje não abro a porta pra ninguém.',
        'Você venceu, a travessa se rende hoje! Mas só hoje, tá?',
        'Se eu tivesse rabinho, tava abanando sem parar agora!',
        'Oba! Já vou devolver tudo que escondi de você!',
      ],
      // 用途：琪珂回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Separei sua retribuição. Relaxa, sem pegadinha na caixa!',
      // 用途：琪珂资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entregue! Abre devagarinho que eu olho daqui de longe.',
      // 用途：大地图点击琪珂时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Buscando o próximo terreno bom. Olha aqui: plano, firme e pega sol.',
        'Psiu, escondi uma bala atrás do pilar. Vamos ver quem acha antes!',
        'Olha aquela janela: o sol da tarde bate certinho na cadeira. Escolhi bem!',
        'Bati na porta e saí correndo… brincadeirinha, só fiquei com vontade.',
        'Para um segundo na porta: se der vontade de ficar, a casa é boa.',
        'Andando de mansinho pra me assustar? Ei, esse truque é meu!',
        'Reconheço cada chave só pelo tilintar. Duvida? Pode testar!',
        'Tem uma folha na sua cabeça… ah, você foi mesmo olhar! Hehe.',
        'Aquele beiral tem a medida certa: nem na chuva molha as flores da porta.',
        'Segui um gato meia rua; bicho exigente pra achar o canto perfeito!',
      ],
      // 用途：大地图点击琪珂时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Dia de chuva é ótimo pra visitar casa! Vejo goteira na hora.',
        'Não pisa nessa poça! …Hehe, na real nem é funda.',
        'Tem um sapo no bolso da minha capa. Brincadeira, são chaves!',
        'Ouviu o pinga-pinga? A calha escoa direitinho — casa aprovada!',
        'Desenhei uma careta na sua janela, mas a chuva apagou. Que pena!',
        'Vem pro beiral! Prometo que não vou sacudir água em você.',
        'Chave molhada enferruja, então guardei todas bem quentinhas.',
        'Na chuva, uma luz quentinha já deixa a casa aconchegante. Testa lá!',
        'Duas pegadas suas saíram tortas. Tá liso, vai mais devagar!',
        'Quando a chuva parar, bora ver qual porta pega o arco-íris!',
      ],
      // 用途：大地图点按有心愿的琪珂时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Quero {item}! Se não me der, vou te seguir o dia inteiro!',
        'Adivinha o que eu quero? Ah, esquece: é {item}!',
        'Você tem {item}? Troco por um segredinho meu!',
        'Quem me trouxer {item} hoje escapa das minhas pegadinhas!',
        'Dessa vez não é brincadeira: quero mesmo {item}.',
      ],
    },
    male: {
      // 用途：诺恩有待领回礼时轮流显示的提示气泡｜上限：每行全角 11／半角 21，最多 3 行
      returnPrompts: [
        'Sua retribuição tá pronta. Relaxe, não deixei ninguém mexer.',
        'Sua retribuição está aqui. Poupei a papelada, só vir pegar.',
        'Sua retribuição tá esperando faz tempo. Vai até juntar pó.',
        'Sua retribuição é bem normal. Nesta fazenda, isso é raro.',
        'Passe aqui pra pegar sua retribuição. Deixei bem à vista.',
      ],
      // 用途：诺恩问候气泡，随机抽取，点头像依次轮换｜上限：每行全角 11／半角 21，最多 3 行
      hello: [
        'Chegou. Já aviso: não pergunte se cabe banheira na sala.',
        'Puseram a cama de frente pra porta. Bebi água antes de reagir.',
        'Chaves em ordem por número. Pelo menos aqui há bom senso.',
        'Seis abajures num quarto só. Vão plantar horta lá dentro?',
        'Gravata torta? É que a última reforma quase me derrubou.',
        'Qual casa quer visitar? Levo direto, sem enrolação.',
        'Viraram a cadeira pra parede por paz. Enfim, se gostam…',
        'Assunto de casa é comigo. Coisas absurdas também, já acostumei.',
        'Não sou de reclamar. Só aparecem coisas que pedem resposta.',
        'Entreguei uma chave e não perguntaram se podiam criar ovelha.',
      ],
      // 用途：诺恩收到普通礼物后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      thanks: [
        'Pra mim? Nem tem laço exagerado… quer dizer, obrigado.',
        'Obrigado. É prático e sem defeitos — bem raro por aqui.',
        'Aceito. Enfim algo que faz sentido hoje.',
        'Dá pra ver que escolheu com cuidado. Muito obrigado.',
        'Obrigado. Vou deixar à vista pra quando o dia cansar.',
        'Não precisava de tanto… mas gostei de verdade.',
        'Recebido. Não sou bom de elogios, mas vou usar muito bem.',
        'Achei que vinha me testar com outra planta maluca. Obrigado.',
        'Obrigado. Seu gosto é sensato — já me poupa trabalho.',
        'Fico devendo essa. Se surgir problema, me chama direto.',
      ],
      // 用途：诺恩收到今日心愿物品后的致谢气泡，随机抽取｜上限：每行全角 11／半角 21，最多 3 行
      wantedThanks: [
        'É isso mesmo… espera, estava escrito na minha testa?',
        'Você lembrou mesmo. Admito: dessa vez não tenho nada a zoar.',
        'Obrigado, procurei isso faz tempo. Hoje dou folga às críticas.',
        'Comentei por alto e você levou a sério? …Olha só você.',
        'Era bem o que eu queria. Deu tão certo que até estranhei.',
        'Obrigado. Hoje aguento até banheira na sala sem piscar.',
        'Estou feliz. Minha cara é sempre assim, pode acreditar.',
        'Queria isso há muito tempo. Obrigado, falo sério.',
        'Bem mais confiável que certos moradores. Gostei muito.',
        'Ia comprar eu mesmo. Me poupou a viagem e ganhou meu dia.',
      ],
      // 用途：诺恩回礼备好时的台词（保留词条）｜上限：每行全角 11／半角 21，最多 3 行
      return: 'Sua retribuição está pronta. Pode vir buscar, fico aqui.',
      // 用途：诺恩资料弹窗外领取回礼后的签收气泡｜上限：每行全角 11／半角 21，最多 3 行
      received: 'Entregue. Se não servir direito, volta e me avisa.',
      // 用途：大地图点击诺恩时，晴天闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapChat: [
        'Conferindo placas. Uma casa pôs ao contrário e chamou de arte.',
        'Alinharam vasos bem na frente da própria porta. Será que aviso?',
        'Se faltar uma chave, nem durmo. Ainda bem, hoje estão todas.',
        'Olha aquela casa: bem alinhada e fácil acesso. Raro eu não comentar.',
        'Um turista perguntou se vendia só o telhado. Indiquei uma barraca.',
        'Saí pra caminhar. Mais um minuto daquele papel de parede e uso óculos.',
        'Aquele gato ficou dez minutos no meu pé. Mais quieto que muita visita.',
        'Casa boa basta ser confortável, não palácio. Bom, salvo se tiver um.',
        'Perguntam se a mão no bolso é pose. Não, é só quentinho mesmo.',
        'Vai visitar alguma casa? Se for caminho, já abro a porta pra você.',
      ],
      // 用途：大地图点击诺恩时，雨天穿雨衣闲逛的随机闲聊（开场教学式头顶气泡）｜上限：每行全角 17／半角 32，最多 4 行；本池单句全角 34 以内
      mapRain: [
        'Chovendo… e alguém botou tapete do lado de fora. Prefiro nem olhar.',
        'Chequei os beirais, escoamento em ordem. Enfim uma boa notícia.',
        'Fechou suas janelas? Se não, estou com a chave e dou um pulo lá.',
        'Não fui eu que escolhi esta capa. Sem comentários, por favor.',
        'Piso liso, olhe onde pisa. Não quero anotar um tombo seu no livro.',
        'Puseram o sofá na chuva pra lavar. Juro que tentei impedir.',
        'A gravata amassa na chuva, pus no bolso. Finja que não viu.',
        'Dia de chuva pede ficar em casa. Curioso nós dois aqui fora.',
        'Lubrifiquei todas as fechaduras; não vão emperrar na chuva.',
        'Quando a chuva passar, tento de novo tirar aquele tapete da rua.',
      ],
      // 用途：大地图点按有心愿的诺恩时，说出想要的物品，{item} 为物品名（开场教学式头顶气泡，下方另显示物品图标与名称）｜上限：每行全角 17／半角 32，最多 4 行；替换物品名后单句全角 34 以内
      mapWish: [
        'Hoje eu gostaria de {item}. Pedido bem normal, né?',
        'Se tiver sobrando {item}, eu aceito numa boa.',
        'Falando sério, hoje estou precisando de {item}.',
        'Sem enfeites bizarros, por favor; {item} já está ótimo.',
        'Pensei bastante e, no fim, quero mesmo {item}.',
      ],
    },
  },
};

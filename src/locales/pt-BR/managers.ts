// 巴西葡萄牙语（覆盖全部葡萄牙语浏览器标签）。管理员页与资料：各角色的称号、男女两套外观的名字与简介，管理员横幅按钮、管理员资料弹窗、送礼、全员送礼与回礼结果弹窗的界面文字。
// 对白台词见 dialogue.js；帮助与引导正文见 help.js。
// 上限按 320 逻辑像素竖屏计算：弹窗内容宽约 280px；资料卡头像占 34%，右侧文字区宽约 170px。
export default {
  roles: {
    robot: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Robô do turno da noite',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Sui',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Unidade CS-01. Calibra a balança com os saquinhos de sementes do avental e recolhe os diários de trabalho toda noite. Registra os presentes num arquivo pessoal.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Heng',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Unidade CS-02. Usa um painel de diagnóstico para ouvir a vibração das engrenagens. Na troca de turno, registra cada anomalia. Guarda os presentes num bolso interno da pochete.',
      },
    },
    tasks: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão de tarefas',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Lufi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Todas as solicitações da fazenda passam por ela. Os papéis sobre a mesa seguem a ordem de chegada, e ela percebe na hora se alguém fura a fila.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Vino',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Nunca larga o livro-caixa. Anota quem fez cada solicitação e a que horas, com letra tão certinha que parece impressa.',
      },
    },
    estate: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão da fazenda',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Sera',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Cuida das chaves e das plantas da fazenda. É a primeira a notar quando alguém está cansado ou chateado.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Filo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Carrega os mapas de topografia por todo lado e adora abri-los para conversar. Se ninguém pedir sua opinião, ele vai lá dar mesmo assim.',
      },
    },
    livestock: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão da criação',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Mirong',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Está sempre com um cordeirinho no colo. Quando começa a falar, ninguém segura. Se um filhote espirra, ela corre para ver.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tapo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Costuma enrolar uma rédea macia na mão e fala sem pressa. Fica todo contente quando os bichos comem bem.',
      },
    },
    field: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão da lavoura',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Liv',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Passa horas agachada na beira do terreno olhando as mudas. É a primeira a perceber quando a beirada de uma folha se enrola.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rico',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Já remendou a cesta de sementes três vezes e continua usando. Se cair uma semente no chão, ele se abaixa para pegar.',
      },
    },
    mine: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão das minas',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nor',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Sempre leva a lanterna de mineração. Fala pouco, como o eco nas galerias. Antes do trabalho, percorre todos os túneis.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Saimu',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Leva um lampião e pisa em cada trecho do trilho antes de entrar. Fala pouco, mas termina cada frase.',
      },
    },
    fish: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão dos viveiros',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tilan',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'É a voz mais alta do cais e recolhe as redes mais rápido do que todo mundo. Se ganha, dá risada. Se perde, pede revanche.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Boen',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Carrega um remo no ombro e sempre tem uma piada nova. Se mexem com um companheiro de barco, ele é o primeiro a defendê-lo.',
      },
    },
    processing: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão do processamento',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rita',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Cabelo ruivo bem preso, punho fechado e desenho técnico enrolado na outra mão. Fala tão rápido quanto trabalha. Antes de tudo, pergunta se já tiraram as medidas.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Cofi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Prefere um malho curto de madeira. Dá uma batida e para para olhar. Se alguém perguntar como se faz, explica desde o começo.',
      },
    },
    refining: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão da fabricação',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Cela',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Traz os óculos de proteção na testa e um pano sempre à mão. Só acende o fogo quando a bancada do fogão está brilhando.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nordo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'De luvas grossas, acompanha cada gota que cai do filtro. Ensina de boa vontade, desde que você preste atenção.',
      },
    },
    warehouse: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão do armazém',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Viper',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'O contador de latão no cinto vive estalando. Se as contas embaralham, encontra a linha errada num relance.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Mion',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Sempre faz uma pausa antes de falar, baixinho, como quem tem medo de acordar as caixas. Acha qualquer pilha de olhos fechados.',
      },
    },
    research: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão da pesquisa',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Futi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Enche o caderno de anotações e mantém uma fileira inteira de frascos. Se vê algo novo, faz perguntas a tarde toda.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Ilo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Lupa numa mão, caderno na outra. Às vezes pensa tanto que esquece de responder. Quando alguém diz “deve ser”, ele testa de novo.',
      },
    },
    orders: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão de pedidos',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Cili',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Reconhece os clientes pelo passo, de trás do balcão. Reclama da feiura do seu nó, mas antes de entregar o pacote já o apertou discretamente.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Olin',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Espera o cliente terminar de falar para fechar a pasta de pedidos. Antes da saída da carroça, puxa pessoalmente as amarras da lona.',
      },
    },
    construction: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão de obras',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nia',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Usa a marreta estelar como varinha. Vê de cara a viga torta. Elogiou? Ela se esconde atrás da planta.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Hermann',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Leva vigas no ombro. Costurou o laço do coelho de pano. Sonha com um jardim de flores cor-de-rosa.',
      },
    },
    merchant: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Mercador ambulante',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Celine',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Percorre toda a região com uma prateleira às costas e dá o preço sem rodeios. Quem tenta passá-la para trás costuma ser desmascarado antes de terminar a frase.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Loti',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Carrega uma balancinha de latão na cintura e a lustra quando sobra tempo. Fala sem pressa e sempre resolve o negócio no meio da piada.',
      },
    },
    commerce: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão comercial',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Miko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Diretora comercial baixinha e elétrica que chama freguês tocando um sininho de latão. Confundiu com criança? Ela protesta na ponta dos pés.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kelo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Gestor comercial de óculos dourados e relógio de bolso. Parece sempre contido, mas ajeita os óculos orgulhoso quando os itens caros esgotam.',
      },
    },
    entertainment: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão de lazer',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rosa',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Sempre abraça a agenda estrelada, cheia do seu nome. Sorri doce vendo visitas ficarem — e quer manter você por perto.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Lúcio',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'De fraque e luvas brancas, serve o chá com toda cortesia e já sorri adivinhando as cartas antes de a visita se acomodar.',
      },
    },
    house: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gestão de casas',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kika',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Travessa de presinha à mostra que provoca com as chaves. Adora dar susto atrás da porta, mas só escolhe casa clara e arejada.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Noen',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Gravata alinhada e uma mão sempre no bolso. Não resiste a comentar decorações absurdas, mas nunca falha numa tarefa.',
      },
    },
  },
  units: {
    // 用途：金额显示，{value} 为已缩写的数字，如「1.2K 金币」｜上限：半角 6 加数字
    coins: '{value} moedas',
    // 用途：件数显示，{value} 为已缩写的数字，如「12 件」｜上限：半角 4 加数字
    pieces: '{value} un.',
    // 用途：好感点数显示，{value} 为数字或「当前 / 上限」｜上限：半角 4 加数字
    points: '{value} pts',
    // 用途：好感等级显示，{level} 为等级数字｜上限：半角 4 加数字
    level: 'Nív. {level}',
    // 用途：好感变化，{before}、{after}、{cap} 为点数｜上限：半角 10 加数字
    affinityChange: '{before} → {after} / {cap} pts',
  },
  banner: {
    // 用途：管理员横幅右侧图标按钮的名称（图标按钮 48px，名称用于朗读与提示）｜上限：全角 5／半角 10
    info: 'Perfil',
    // 用途：管理员横幅与角色管理卡的送礼图标按钮名称｜上限：全角 5／半角 10
    gift: 'Dar presente',
    // 用途：管理员横幅、资料弹窗与角色管理卡的切换外观按钮名称｜上限：全角 5／半角 10
    switch: 'Trocar personagem',
  },
  info: {
    // 用途：管理员资料弹窗标题｜上限：全角 12／半角 22
    title: 'Perfil',
    // 用途：资料弹窗与送礼弹窗中的好感等级行标签（行标签约 120px，15px 字）｜上限：全角 8／半角 14
    level: 'Nível de afinidade',
    // 用途：资料弹窗进度条下方的距下一级点数，{value} 为点数｜上限：全角 18／半角 33
    nextLevel: 'Faltam {value} pts',
    // 用途：资料弹窗、送礼弹窗、角色管理卡与全员送礼的今日好感行标签｜上限：全角 6／半角 11
    dailyAffinity: 'Afinidade de hoje',
    // 用途：资料弹窗中距今日好感上限所需礼物价值的行标签｜上限：全角 8／半角 14
    toDailyCap: 'Falta para o limite de hoje',
    // 用途：资料弹窗「今天涨满还需」的值，{amount} 为金额｜上限：全角 10／半角 18
    toDailyCapValue: 'Presente comum · {amount}',
    // 用途：资料弹窗回礼比例行标签｜上限：全角 8／半角 14
    returnRate: 'Proporção de retribuição',
    // 用途：资料弹窗中今日好感已满的说明（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    dailyFull: 'Você atingiu o limite de afinidade, mas ainda pode dar presentes.',
    // 用途：资料弹窗与送礼弹窗中提示需先生产才能继续提高好感（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    produceForAffinity: 'Produza mais itens para aumentar a afinidade.',
    // 用途：资料弹窗今日心愿小标题（17px 字）｜上限：全角 12／半角 22
    wants: 'Desejo de hoje',
    // 用途：今日心愿物品行右侧的好感倍率｜上限：全角 5／半角 9
    wantBonus: 'Afinidade ×2',
    // 用途：资料弹窗中回礼待领取但无合适物品的说明（14px 字）｜上限：全角 20／半角 36
    returnWaiting: 'Resgate a retribuição quando houver itens adequados.',
    // 用途：资料弹窗收回礼按钮｜上限：全角 5／半角 10
    receive: 'Resgatar',
  },
  passive: {
    // 用途：管理员资料「岗位专长」明细首行左列标签（detailRows 单行，卡内宽约 266px，16px 字，与专长名同行）｜上限：全角 4／半角 8
    label: 'Especialidade',
    // 用途：管理员资料「岗位专长」首行右列，好感满级时的专长名，{name} 为专长名（与标签同行，约 196px，16px 字）｜上限：全角 12／半角 22（含专长名）
    maxed: '{name} (máx.)',
    // 用途：管理员资料专长效果行右列，当前值到下一级值，{current}、{next} 为已格式化的效果值（16px 字）｜上限：两侧各半角 6，合计半角 15
    change: '{current} → {next}',
    roles: {
      field: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Colheita farta',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance +50% colheita',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      livestock: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Cuidado atento',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Velocidade pecuária',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      fish: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Pesca farta',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance pesca dobrada',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      mine: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Prospecção precisa',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Velocidade mineração',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      processing: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Economia de material',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance recuperar metade',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      refining: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Trabalho artesanal',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance +50% produção',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      warehouse: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Contatos no mercado',
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Vagas de cotação',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
      },
      merchant: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Cliente fiel',
        budget: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Orçamento',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Vagas na prateleira',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        wanted: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Pedidos em dobro',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}/30',
        },
        expedition: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Extras de expedição',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      orders: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Acordo de confiança',
        research: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Pesquisa de pedidos',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        decayFloor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Piso alto valor',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      research: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Notas de inspiração',
        unlock: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance de desbloqueio',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        double: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Qualidade dobrada',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      estate: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Reputação da fazenda',
        dailyCap: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Limite diário afinidade',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        startingCoins: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Moedas iniciais',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      tasks: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Planejamento eficiente',
        step: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'A cada 100 cápsulas',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} s',
        },
      },
      construction: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Obra econômica',
        line: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Comprar linhas',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value}%',
        },
        decor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Comprar enfeites',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value}%',
        },
      },
      commerce: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Preço certeiro',
        markup: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Bônus nas lojas',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的两位小数｜上限：半角 8（含数字）
          value: '+{value}×',
        },
      },
      entertainment: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Casa cheia',
        income: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Receita de lazer',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      house: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Toque de lar',
        capsules: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Teto de cápsulas',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      robot: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Turno de precisão',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Velocidade (22h–6h)',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
    },
  },
  returns: {
    // 用途：领取回礼后的结果弹窗标题｜上限：全角 12／半角 22
    title: 'Retribuição recebida',
    // 用途：回礼结果列表中时空胶囊行的名称｜上限：全角 10／半角 18
    capsule: 'Cápsulas do tempo',
  },
  gift: {
    // 用途：送礼弹窗标题｜上限：全角 12／半角 22
    title: 'Dar presente',
    // 用途：送礼数量弹窗标题，{item} 为物品名｜上限：全角 12／半角 22（含物品名）
    quantityTitle: 'Presentear · {item}',
    // 用途：送礼弹窗顶部共享礼物额度行标签｜上限：全角 10／半角 18
    remaining: 'Valor ainda disponível',
    // 用途：送礼与数量弹窗中好感进度说明，{progress}、{target} 为点数｜上限：全角 18／半角 33
    levelProgress: 'Próximo nível · {progress} / {target} pts',
    // 用途：送礼额度用完时的说明（14px 字）｜上限：全角 20／半角 36
    noAllowance: 'Venda itens no armazém para dar mais presentes.',
    // 用途：额度用完时从仓库管理员打开的按钮｜上限：全角 6／半角 12
    backToWarehouse: 'Voltar ao armazém',
    // 用途：额度用完时从其他管理员打开的按钮｜上限：全角 6／半角 12
    goWarehouse: 'Ir ao armazém',
    // 用途：送礼弹窗中没有库存时的空状态｜上限：全角 18／半角 33
    noStock: 'Nada em estoque para presentear.',
    // 用途：送礼弹窗筛选后无物品时的空状态｜上限：全角 18／半角 33
    noMatch: 'Nenhum item corresponde ao filtro.',
    // 用途：送礼弹窗分类筛选按钮（四个并排，每格约 66px，14px 字）｜上限：全角 4／半角 8
    types: { all: 'Tudo', raw: 'Matéria-prima', processed: 'Intermediário', product: 'Produto' },
    // 用途：礼物列表行状态，{pieces} 为件数｜上限：全角 10／半角 18
    available: 'Disponível · {pieces}',
    // 用途：礼物列表行状态后缀，物品为今日心愿时追加｜上限：全角 5／半角 9
    wishSuffix: ' · Desejo',
    // 用途：心愿标记文字（红色强调）；须与 wishSuffix 中的心愿字样一致｜上限：全角 4／半角 8
    wish: 'Desejo',
    // 用途：送礼弹窗中部分物品超出额度的说明｜上限：全角 20／半角 36
    overLimitSome: 'Os demais itens excedem o limite de presentes.',
    // 用途：送礼弹窗中全部物品超出额度的说明｜上限：全角 20／半角 36
    overLimitAll: 'Limite de presentes insuficiente.',
    // 用途：数量按钮不可用原因：今日额度已用完｜上限：全角 18／半角 33
    reasonDone: 'Você já deu todos os presentes de hoje',
    // 用途：数量按钮不可用原因：物品没有存货｜上限：全角 18／半角 33
    reasonNoStock: 'Esse presente está em falta',
    // 用途：数量按钮不可用原因：剩余额度不足一件｜上限：全角 18／半角 33
    reasonNoBudget: 'O saldo para presentes ficou abaixo do valor deste item',
    // 用途：确认送礼不可用原因：超出可送数量｜上限：全角 18／半角 33
    reasonTooMany: 'Essa quantidade passa do limite de hoje',
    // 用途：数量弹窗中今日心愿提示（14px 字）｜上限：全角 16／半角 30
    wantLine: 'Desejo de hoje · Afinidade ×2',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset25: '25%',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset50: '50%',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：全角 4／半角 5
    preset100: '100%',
    // 用途：数量弹窗明细行：礼物价值｜上限：全角 6／半角 11
    value: 'Valor do presente',
    // 用途：数量弹窗明细行：增加好感｜上限：全角 6／半角 11
    gain: 'Ganho de afinidade',
    // 用途：增加好感的值，{value} 为点数｜上限：半角 10
    gainValue: '+{value} pts',
    // 用途：增加好感值后缀，达到今日上限时追加（红色）｜上限：全角 8／半角 14
    atDailyCap: '(Limite de hoje atingido)',
    // 用途：数量弹窗明细行：明日回礼｜上限：全角 6／半角 11
    tomorrowReturn: 'Retribuição de amanhã',
    // 用途：报价无效时的最多可送件数说明，{pieces} 为件数｜上限：全角 20／半角 36
    maximum: 'Você pode dar até {pieces}.',
    // 用途：报价变化后的提示｜上限：全角 20／半角 36
    revised: 'O valor mudou. Confira antes de presentear.',
    // 用途：数量弹窗按钮：返回物品列表｜上限：全角 6／半角 12
    reselect: 'Trocar item',
    // 用途：数量弹窗按钮：报价变化时先核对｜上限：全角 6／半角 12
    check: 'Conferir valor',
    // 用途：数量弹窗与全员送礼的确认按钮｜上限：全角 6／半角 12
    confirm: 'Confirmar presente',
  },
  directory: {
    // 用途：角色管理卡中好感等级，{level} 为等级数字（15px 字，文字区约 160px）｜上限：全角 10／半角 18
    level: 'Afinidade nív. {level}',
    // 用途：角色管理卡资料按钮｜上限：全角 3／半角 6
    info: 'Perfil',
    // 用途：角色管理页底部全员收礼按钮（两个并排，每个约 140px）｜上限：全角 6／半角 12
    receiveAll: 'Resgatar tudo',
    // 用途：全员收礼不可用原因｜上限：全角 18／半角 33
    noReturns: 'Ainda não há retribuições',
    // 用途：角色管理页底部全员送礼按钮与全员送礼弹窗标题｜上限：全角 6／半角 12
    giftAll: 'Presentear todos',
    // 用途：全员送礼不可用原因：仓库没有可送物品｜上限：全角 18／半角 33
    nothingToGive: 'O armazém está sem itens para presentear',
  },
  giftAll: {
    // 用途：全员送礼弹窗顶部礼物总值行标签｜上限：全角 14／半角 26
    total: 'Valor dos presentes / Saldo para presentes',
    // 用途：全员送礼平均分配开关｜上限：全角 8／半角 14
    even: 'Distribuir por igual',
    // 用途：全员送礼模式筛选按钮（两个并排，每个约 135px）｜上限：全角 8／半角 15
    modes: { cap: 'Até o limite de afinidade', all: 'Usar todo o saldo para presentes' },
    // 用途：全员送礼计划因条件变化重算后的提示｜上限：全角 20／半角 36
    changed: 'As condições mudaram. Confirme de novo.',
    // 用途：全员送礼卡片副标题，{change} 为好感变化｜上限：全角 18／半角 33（含数字）
    dailyAffinity: 'Afinidade de hoje · {change}',
    // 用途：全员送礼卡片与单人弹窗中未安排礼物的说明，以及单人弹窗清空按钮｜上限：全角 6／半角 12
    skip: 'Pular',
    // 用途：全员送礼确认不可用原因｜上限：全角 18／半角 33
    pickFirst: 'Escolha um presente primeiro',
    // 用途：单人礼物弹窗中添加礼物小标题（17px 字）｜上限：全角 12／半角 22
    add: 'Adicionar presente',
    // 用途：单人礼物弹窗完成按钮｜上限：全角 6／半角 12
    done: 'Concluir',
  },
};

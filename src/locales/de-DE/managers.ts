// 标准德语（de-DE），适用于所有德语用户。
// 对白台词见 dialogue.js；帮助与引导正文见 help.js。
// 上限按 320 逻辑像素竖屏计算：弹窗内容宽约 280px；资料卡头像占 34%，右侧文字区宽约 170px。
export default {
  roles: {
    robot: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Roboter der Nachtschicht',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Suixu',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Arbeitsroboter CS-01. Mit dem Saatbeutel in der Schürze kalibriert sie die Waage. Abends übernimmt sie die Arbeitsprotokolle. Geschenke erfasst sie in ihrem Privatarchiv.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Hengchi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Arbeitsroboter CS-02. Mit dem Diagnosebrett hört er die Schwingungen der Zahnräder ab und meldet bei Schichtwechsel jede Abweichung. Seine Gürteltasche hat ein Extrafach für Geschenke.',
      },
    },
    tasks: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Aufgabenleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Lufi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Jeder Auftrag des Guts geht über ihren Tisch. Ihre Zettel liegen in der richtigen Reihenfolge. Wer sich vordrängelt, fällt ihr sofort auf.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Vino',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Er legt sein Buch nie aus der Hand. Zu jeder Aufgabe notiert er Adressat und Uhrzeit. Seine Schrift sieht aus wie gedruckt.',
      },
    },
    estate: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Gutsverwaltung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Serla',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Sie hat sämtliche Schlüssel und Pläne des Guts. Ist jemand müde oder verärgert, bemerkt sie es zuerst.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Filo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Er hat immer einen Lageplan dabei und breitet ihn bei jeder Gelegenheit aus. Wenn du ihn nicht um Rat fragst, kommt er von selbst.',
      },
    },
    livestock: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Stallleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Mirong',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Sie hat stets ein Lamm auf dem Arm und redet wie ein Wasserfall. Sobald ein Jungtier niest, eilt sie hin.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tapor',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Er dreht oft einen weichen Zügel in der Hand und spricht ganz bedächtig. Wenn die Tiere gut fressen, freut er sich mit ihnen.',
      },
    },
    field: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Feldleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Liv',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Sie hockt oft stundenlang am Feldrand und beobachtet die Keimlinge. Kein eingerolltes Blatt entgeht ihr.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Riko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Seinen Saatkorb hat er schon dreimal geflickt. Fällt ihm ein Korn herunter, hebt er es auf.',
      },
    },
    mine: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Bergwerksleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nor',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Sie legt ihre Grubenlampe nie ab und ist so wortkarg wie ein ferner Widerhall. Vor Schichtbeginn geht sie den Stollen ab.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Semu',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Mit seiner Laterne prüft er vor der Einfahrt jedes Schienenstück zu Fuß. Er spricht wenig, aber immer in ganzen Sätzen.',
      },
    },
    fish: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Fischzuchtleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Tilan',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Am Kai hört man sie am lautesten. Niemand holt ein Netz schneller ein. Gewinnt sie, lacht sie. Verliert sie, will sie eine Revanche.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Boen',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Ein Ruder über der Schulter und stets einen neuen Witz auf Lager. Wird ein Kamerad schikaniert, hält er als Erster zu ihm.',
      },
    },
    processing: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Verarbeitungsleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rita',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Roter Pferdeschwanz, eine Faust geballt, in der anderen Hand eine Planrolle. Sie redet so schnell, wie sie arbeitet, und fragt zuerst nach den Maßen.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kofi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Er nimmt am liebsten seinen kurzen Holzhammer und mustert das Ergebnis nach jedem Schlag. Fragst du nach dem Handwerk, erklärt er es von Anfang an.',
      },
    },
    refining: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Fertigungsleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Cela',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Schutzbrille auf der Stirn, Lappen in der Hand. Erst wenn man sich in der Herdplatte spiegeln kann, zündet sie den Ofen an.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nodor',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Mit dicken Handschuhen steht er am Filterkrug und beobachtet jeden Tropfen. Gern zeigt er dir sein Handwerk, wenn du genau hinsiehst.',
      },
    },
    warehouse: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Lagerleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Viper',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Der Messingzähler an ihrer Hüfte klickt unablässig. Bei einem Fehler in der Buchführung sieht sie gleich, in welcher Zeile er steckt.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Mion',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Er zögert vor dem Sprechen und redet so leise, als wolle er die Kisten nicht wecken. Jeden Stapel findet er mit geschlossenen Augen.',
      },
    },
    research: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Forschungsleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Futi',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Ihr Notizbuch ist randvoll, die Reagenzflaschen stehen in Reih und Glied. Entdeckt sie etwas Neues, fragt sie dir den ganzen Nachmittag Löcher in den Bauch.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Ilo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Lupe in der einen Hand, Notizbuch in der anderen. Beim Grübeln vergisst er zu antworten. Sagt jemand „vermutlich“, prüft er alles noch einmal.',
      },
    },
    orders: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Auftragsleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kiri',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Schon am Tresen erkennt sie Stammkunden am Schritt. Sie schimpft über deine Knoten und bindet sie heimlich fest, bevor sie dir das Paket reicht.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Orin',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Er wartet den letzten Satz der Kundschaft ab, bevor er die Auftragsmappe schließt. Vor der Abfahrt prüft er eigenhändig die Seile der Regenplane.',
      },
    },
    construction: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Bauleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Nia',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Ihr Hammer ist ihr Zauberstab. Sie sieht jeden schiefen Balken. Bei Lob taucht sie hinterm Plan ab.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Hermann',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Er schultert Balken, näht seinem Stoffhasen Schleifen und träumt von einem Garten voller rosa Blüten.',
      },
    },
    merchant: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Wanderhändler',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Selin',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Mit ihrem tragbaren Warenregal zieht sie durchs Land und nennt gleich den Preis. Wer sie austricksen will, kommt selten bis zum Satzende.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Loti',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'An der Hüfte trägt er eine kleine Messingwaage, die er in freien Minuten putzt. Er spricht bedächtig und kommt mitten im Scherz zur Sache.',
      },
    },
    commerce: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Handelsleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Miko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Klein von Wuchs, aber voller Energie: Als Handelsleiterin klingelt sie mit ihrer Messingglocke Kunden durch jede Gasse. Hält man sie für ein Kind, stellt sie sich empört auf die Zehenspitzen.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kelo',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Handelsverwalter mit Goldrandbrille und Taschenuhr. Nach außen stets streng und beherrscht, doch wenn teure Ware blitzschnell vergriffen ist, rückt er heimlich stolz die Brille zurecht.',
      },
    },
    entertainment: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Freizeitleitung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Rosa',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Trägt stets ihren Sternenkalender – jede Seite führt deinen Namen. Bleiben Gäste lang, lächelt sie süß und hält auch dich gern da.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Lucian',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'In Frack und weißen Handschuhen reicht er zuvorkommend Tee – und errät lächelnd das Blatt der Gäste, noch eh sie richtig sitzen.',
      },
    },
    house: {
      // 用途：资料卡与角色管理卡中名字下方的称号（14px 字，文字区约 170px）｜上限：全角 12／半角 22
      title: 'Hausverwaltung',
      female: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Kiko',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Frechdachs mit Schlüsselbund und kleinem Eckzahn. Sie lauert gern hinter Türen, doch bei Licht und Luft ihrer Häuser irrt sie nie.',
      },
      male: {
        // 用途：管理员名字，资料卡标题（19px 字，文字区约 170px）与全员送礼卡片标题｜上限：全角 8／半角 16
        name: 'Noen',
        // 用途：管理员资料弹窗中的简介（14px 字，文字区约 170px）｜上限：每行全角 12／半角 22，建议 5 行以内
        bio: 'Krawatte akkurat, eine Hand stets in der Tasche. Über verrückte Deko murrt er trocken, doch jeden Auftrag erledigt er makellos.',
      },
    },
  },
  units: {
    // 用途：金额显示，{value} 为已缩写的数字，如「1.2K 金币」｜上限：半角 6 加数字
    coins: '{value} Goldmünzen',
    // 用途：件数显示，{value} 为已缩写的数字，如「12 件」｜上限：半角 4 加数字
    pieces: '{value} Stk.',
    // 用途：好感点数显示，{value} 为数字或「当前 / 上限」｜上限：半角 4 加数字
    points: '{value} Punkte',
    // 用途：好感等级显示，{level} 为等级数字｜上限：半角 4 加数字
    level: 'Stufe {level}',
    // 用途：好感变化，{before}、{after}、{cap} 为点数｜上限：半角 10 加数字
    affinityChange: '{before} → {after} / {cap} Punkte',
  },
  banner: {
    // 用途：管理员横幅右侧图标按钮的名称（图标按钮 48px，名称用于朗读与提示）｜上限：全角 5／半角 10
    info: 'Profil',
    // 用途：管理员横幅与角色管理卡的送礼图标按钮名称｜上限：全角 5／半角 10
    gift: 'Schenken',
    // 用途：管理员横幅、资料弹窗与角色管理卡的切换外观按钮名称｜上限：全角 5／半角 10
    switch: 'Figur wechseln',
  },
  info: {
    // 用途：管理员资料弹窗标题｜上限：全角 12／半角 22
    title: 'Verwalterprofil',
    // 用途：资料弹窗与送礼弹窗中的好感等级行标签（行标签约 120px，15px 字）｜上限：全角 8／半角 14
    level: 'Sympathiestufe',
    // 用途：资料弹窗进度条下方的距下一级点数，{value} 为点数｜上限：全角 18／半角 33
    nextLevel: 'Noch {value} Punkte bis zur nächsten Stufe',
    // 用途：资料弹窗、送礼弹窗、角色管理卡与全员送礼的今日好感行标签｜上限：全角 6／半角 11
    dailyAffinity: 'Sympathie heute',
    // 用途：资料弹窗中距今日好感上限所需礼物价值的行标签｜上限：全角 8／半角 14
    toDailyCap: 'Bis zum Tageslimit fehlen',
    // 用途：资料弹窗「今天涨满还需」的值，{amount} 为金额｜上限：全角 10／半角 18
    toDailyCapValue: 'Normale Geschenke: {amount}',
    // 用途：资料弹窗回礼比例行标签｜上限：全角 8／半角 14
    returnRate: 'Gegengabenquote',
    // 用途：资料弹窗中今日好感已满的说明（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    dailyFull: 'Das Limit ist erreicht. Du kannst weiter schenken.',
    // 用途：资料弹窗与送礼弹窗中提示需先生产才能继续提高好感（14px 字，弹窗宽约 280px）｜上限：全角 20／半角 36
    produceForAffinity: 'Erzeuge mehr Artikel, um die Sympathie weiter zu steigern.',
    // 用途：资料弹窗今日心愿小标题（17px 字）｜上限：全角 12／半角 22
    wants: 'Tageswunsch',
    // 用途：今日心愿物品行右侧的好感倍率｜上限：全角 5／半角 9
    wantBonus: 'Sympathie ×2',
    // 用途：资料弹窗中回礼待领取但无合适物品的说明（14px 字）｜上限：全角 20／半角 36
    returnWaiting: 'Mit einem passenden Artikel kannst du die Gegengabe abholen.',
    // 用途：资料弹窗收回礼按钮｜上限：全角 5／半角 10
    receive: 'Gabe abholen',
  },
  passive: {
    // 用途：管理员资料「岗位专长」明细首行左列标签（detailRows 单行，卡内宽约 266px，16px 字，与专长名同行）｜上限：全角 4／半角 8
    label: 'Spezialität',
    // 用途：管理员资料「岗位专长」首行右列，好感满级时的专长名，{name} 为专长名（与标签同行，约 196px，16px 字）｜上限：全角 12／半角 22（含专长名）
    maxed: '{name} (max.)',
    // 用途：管理员资料专长效果行右列，当前值到下一级值，{current}、{next} 为已格式化的效果值（16px 字）｜上限：两侧各半角 6，合计半角 15
    change: '{current} → {next}',
    roles: {
      field: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Reiche Ernte',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance +50% Ernte',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      livestock: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Sorgsame Pflege',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Viehzuchttempo',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      fish: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Reicher Fang',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance Doppelfang',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      mine: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Feine Erzsuche',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Abbautempo',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      processing: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Material sparen',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Rückgabechance',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      refining: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Meisterarbeit',
        chance: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Chance +50% Ertrag',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      warehouse: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Gute Absatzwege',
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Marktpreisplätze',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
      },
      merchant: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Stammkundenbonus',
        budget: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Einkaufsetat',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        slots: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Regalplätze',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        wanted: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Doppelpreisgesuche',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}/30',
        },
        expedition: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Expeditionsbeute',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      orders: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Verlässlicher Handel',
        research: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Auftragsforschung',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        decayFloor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Großauftrag-Minimum',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      research: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Geistesblitz',
        unlock: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Freischaltchance',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
        double: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Doppelte Qualität',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value}%',
        },
      },
      estate: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Ruf des Anwesens',
        dailyCap: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Zuneigungslimit',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}',
        },
        startingCoins: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Startmünzen',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      tasks: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Effiziente Planung',
        step: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Pro 100 Kapseln',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '{value} Sek.',
        },
      },
      construction: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Sparsames Bauen',
        line: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Linienkaufpreis',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value}%',
        },
        decor: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Dekokaufpreis',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '-{value}%',
        },
      },
      commerce: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Preisgespür',
        markup: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Ladenpreisbonus',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的两位小数｜上限：半角 8（含数字）
          value: '+{value}×',
        },
      },
      entertainment: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Volles Haus',
        income: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Freizeitertrag',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      house: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Wohnlichkeit',
        capsules: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Kapsellimit',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
      robot: {
        // 用途：管理员资料「岗位专长」首行右列的专长名（与标签同行，16px 字）｜上限：全角 8／半角 15（满级另加「已满」后缀）
        name: 'Präzise Nachtschicht',
        rate: {
          // 用途：管理员资料专长效果行左列标签（detailRows 单行，卡内宽约 266px，16px 字，右列留约 115px）｜上限：全角 9／半角 16
          label: 'Nachttempo (22–6 Uhr)',
          // 用途：管理员资料专长效果行右列的效果值，{value} 为已按语言格式化的数字｜上限：半角 6（含数字）
          value: '+{value}%',
        },
      },
    },
  },
  returns: {
    // 用途：领取回礼后的结果弹窗标题｜上限：全角 12／半角 22
    title: 'Gegengabe erhalten',
    // 用途：回礼结果列表中时空胶囊行的名称｜上限：全角 10／半角 18
    capsule: 'Zeitkapseln',
  },
  gift: {
    // 用途：送礼弹窗标题｜上限：全角 12／半角 22
    title: 'Schenken',
    // 用途：送礼数量弹窗标题，{item} 为物品名｜上限：全角 12／半角 22（含物品名）
    quantityTitle: '{item} schenken',
    // 用途：送礼弹窗顶部共享礼物额度行标签｜上限：全角 10／半角 18
    remaining: 'Verbleibendes Geschenkbudget',
    // 用途：送礼与数量弹窗中好感进度说明，{progress}、{target} 为点数｜上限：全角 18／半角 33
    levelProgress: 'Nächste Stufe: {progress} / {target} Punkte',
    // 用途：送礼额度用完时的说明（14px 字）｜上限：全角 20／半角 36
    noAllowance: 'Verkaufe Artikel im Lager, um weiter zu schenken.',
    // 用途：额度用完时从仓库管理员打开的按钮｜上限：全角 6／半角 12
    backToWarehouse: 'Zurück zum Lager',
    // 用途：额度用完时从其他管理员打开的按钮｜上限：全角 6／半角 12
    goWarehouse: 'Zum Lager',
    // 用途：送礼弹窗中没有库存时的空状态｜上限：全角 18／半角 33
    noStock: 'Kein Vorrat zum Verschenken.',
    // 用途：送礼弹窗筛选后无物品时的空状态｜上限：全角 18／半角 33
    noMatch: 'Keine passenden Artikel.',
    // 用途：送礼弹窗分类筛选按钮（四个并排，每格约 66px，14px 字）｜上限：全角 4／半角 8
    types: { all: 'Alles', raw: 'Rohstoffe', processed: 'Verarbeitetes', product: 'Waren' },
    // 用途：礼物列表行状态，{pieces} 为件数｜上限：全角 10／半角 18
    available: 'Verfügbar: {pieces}',
    // 用途：礼物列表行状态后缀，物品为今日心愿时追加｜上限：全角 5／半角 9
    wishSuffix: ' · Wunsch',
    // 用途：心愿标记文字（红色强调）；须与 wishSuffix 中的心愿字样一致｜上限：全角 4／半角 8
    wish: 'Wunsch',
    // 用途：送礼弹窗中部分物品超出额度的说明｜上限：全角 20／半角 36
    overLimitSome: 'Die übrigen Artikel übersteigen dein Budget.',
    // 用途：送礼弹窗中全部物品超出额度的说明｜上限：全角 20／半角 36
    overLimitAll: 'Geschenkbudget reicht nicht.',
    // 用途：数量按钮不可用原因：今日额度已用完｜上限：全角 18／半角 33
    reasonDone: 'Heute hast du schon genug verschenkt.',
    // 用途：数量按钮不可用原因：物品没有存货｜上限：全角 18／半角 33
    reasonNoStock: 'Dieses Geschenk ist nicht auf Lager.',
    // 用途：数量按钮不可用原因：剩余额度不足一件｜上限：全角 18／半角 33
    reasonNoBudget: 'Dafür reicht dein Geschenkbudget nicht.',
    // 用途：确认送礼不可用原因：超出可送数量｜上限：全角 18／半角 33
    reasonTooMany: 'Das liegt über dem Tageslimit.',
    // 用途：数量弹窗中今日心愿提示（14px 字）｜上限：全角 16／半角 30
    wantLine: 'Tageswunsch · Sympathie ×2',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset25: '25%',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：半角 5
    preset50: '50%',
    // 用途：数量弹窗快捷比例按钮（三个并排）｜上限：全角 4／半角 5
    preset100: '100%',
    // 用途：数量弹窗明细行：礼物价值｜上限：全角 6／半角 11
    value: 'Geschenkwert',
    // 用途：数量弹窗明细行：增加好感｜上限：全角 6／半角 11
    gain: 'Sympathiegewinn',
    // 用途：增加好感的值，{value} 为点数｜上限：半角 10
    gainValue: '+{value} Punkte',
    // 用途：增加好感值后缀，达到今日上限时追加（红色）｜上限：全角 8／半角 14
    atDailyCap: '(Tageslimit erreicht)',
    // 用途：数量弹窗明细行：明日回礼｜上限：全角 6／半角 11
    tomorrowReturn: 'Gegengabe morgen',
    // 用途：报价无效时的最多可送件数说明，{pieces} 为件数｜上限：全角 20／半角 36
    maximum: 'Du kannst höchstens {pieces} verschenken.',
    // 用途：报价变化后的提示｜上限：全角 20／半角 36
    revised: 'Angebot aktualisiert. Prüfe es vor dem Schenken.',
    // 用途：数量弹窗按钮：返回物品列表｜上限：全角 6／半角 12
    reselect: 'Artikel neu wählen',
    // 用途：数量弹窗按钮：报价变化时先核对｜上限：全角 6／半角 12
    check: 'Angebot prüfen',
    // 用途：数量弹窗与全员送礼的确认按钮｜上限：全角 6／半角 12
    confirm: 'Schenken bestätigen',
  },
  directory: {
    // 用途：角色管理卡中好感等级，{level} 为等级数字（15px 字，文字区约 160px）｜上限：全角 10／半角 18
    level: 'Sympathie Stufe {level}',
    // 用途：角色管理卡资料按钮｜上限：全角 3／半角 6
    info: 'Profil',
    // 用途：角色管理页底部全员收礼按钮（两个并排，每个约 140px）｜上限：全角 6／半角 12
    receiveAll: 'Alle Gaben abholen',
    // 用途：全员收礼不可用原因｜上限：全角 18／半角 33
    noReturns: 'Noch keine Gegengaben',
    // 用途：角色管理页底部全员送礼按钮与全员送礼弹窗标题｜上限：全角 6／半角 12
    giftAll: 'Alle beschenken',
    // 用途：全员送礼不可用原因：仓库没有可送物品｜上限：全角 18／半角 33
    nothingToGive: 'Im Lager ist nichts zum Verschenken.',
  },
  giftAll: {
    // 用途：全员送礼弹窗顶部礼物总值行标签｜上限：全角 14／半角 26
    total: 'Geschenkwert / verbleibendes Budget',
    // 用途：全员送礼平均分配开关｜上限：全角 8／半角 14
    even: 'Gleichmäßig verteilen',
    // 用途：全员送礼模式筛选按钮（两个并排，每个约 135px）｜上限：全角 8／半角 15
    modes: { cap: 'Tageslimit füllen', all: 'Ganzes Budget verschenken' },
    // 用途：全员送礼计划因条件变化重算后的提示｜上限：全角 20／半角 36
    changed: 'Bedingungen geändert. Bestätige erneut.',
    // 用途：全员送礼卡片副标题，{change} 为好感变化｜上限：全角 18／半角 33（含数字）
    dailyAffinity: 'Sympathie heute: {change}',
    // 用途：全员送礼卡片与单人弹窗中未安排礼物的说明，以及单人弹窗清空按钮｜上限：全角 6／半角 12
    skip: 'Diesmal überspringen',
    // 用途：全员送礼确认不可用原因｜上限：全角 18／半角 33
    pickFirst: 'Wähle zuerst ein Geschenk.',
    // 用途：单人礼物弹窗中添加礼物小标题（17px 字）｜上限：全角 12／半角 22
    add: 'Geschenk hinzufügen',
    // 用途：单人礼物弹窗完成按钮｜上限：全角 6／半角 12
    done: 'Fertig',
  },
};

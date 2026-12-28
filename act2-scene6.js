// ==========================================
// АКТ II — СЦЕНА 6: ДЕСЯТЬ ЛЕТ СПУСТЯ И РОЖДЕНИЕ АРКТУРУСА
// Подключается после act2-scene5.js и дополняет ACT2_ASSETS и act2Lines
// ==========================================

const ACT2_SCENE6_BASE = 'https://raw.githubusercontent.com/artfix678/Act-II/7623741b5d40f00ee285b9181aff75b098459124/Scene%206%20webp/';

const ACT2_SCENE6_ASSETS = {
  // Чёрный фон для текстовых вставок
  'Scene6Black': 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221%22%20height%3D%221%22%3E%3Crect%20width%3D%221%22%20height%3D%221%22%20fill%3D%22%23000000%22%2F%3E%3C%2Fsvg%3E',

  // Фоны и CG Сцены 6 (WEBP)
  'Memories78': `${ACT2_SCENE6_BASE}Memories78.webp`,
  'Memories79': `${ACT2_SCENE6_BASE}Memories79.webp`,
  'Memories80': `${ACT2_SCENE6_BASE}Memories80.webp`,
  'Memories81': `${ACT2_SCENE6_BASE}Memories81.webp`,
  'Memories82': `${ACT2_SCENE6_BASE}Memories82.webp`,
  'Memories83': `${ACT2_SCENE6_BASE}Memories83.webp`,
  'Memories84': `${ACT2_SCENE6_BASE}Memories84.webp`,
  'Memories85': `${ACT2_SCENE6_BASE}Memories85.webp`,
  'Memories86': `${ACT2_SCENE6_BASE}Memories86.webp`,
  'Memories87': `${ACT2_SCENE6_BASE}Memories87.webp`,
  'Memories88': `${ACT2_SCENE6_BASE}Memories88.webp`,
  'Memories89': `${ACT2_SCENE6_BASE}Memories89.webp`,
  'Memories90': `${ACT2_SCENE6_BASE}Memories90.webp`,
  'Memories91': `${ACT2_SCENE6_BASE}Memories91.webp`,
  'Memories92': `${ACT2_SCENE6_BASE}Memories92.webp`,
  'Memories93': `${ACT2_SCENE6_BASE}Memories93.webp`,
  'Memories94': `${ACT2_SCENE6_BASE}Memories94.webp`,
  'Memories95': `${ACT2_SCENE6_BASE}Memories95.webp`,
  'Memories96': `${ACT2_SCENE6_BASE}Memories96.webp`,
  'Memories97': `${ACT2_SCENE6_BASE}Memories97.webp`,
  'Memories98': `${ACT2_SCENE6_BASE}Memories98.webp`,
  'Memories99': `${ACT2_SCENE6_BASE}Memories99.webp`,
  'Memories100': `${ACT2_SCENE6_BASE}Memories100.webp`,
  'Memories101': `${ACT2_SCENE6_BASE}Memories101.webp`,

  // Музыка и финальная катсцена Сцены 6
  'WhitherTroika': 'https://github.com/artfix678/Act-II/raw/51776fa10c6433cd47bfd22719ffc6cb7cb4eabf/Scene%206%20webp/WhitherTroika.mp3',
  'AcridaDeath': 'https://github.com/artfix678/Act-II/raw/7623741b5d40f00ee285b9181aff75b098459124/Scene%206%20webp/AcridaDeath.mp3',
  'MechTheme': 'https://github.com/artfix678/Act-II/raw/7623741b5d40f00ee285b9181aff75b098459124/Scene%206%20webp/Transformers%20Prime%20Unreleased%20Soundtrack%20M.E.C.H.mp3',
  'ArcturusPresent': 'https://github.com/artfix678/Act-II/raw/7623741b5d40f00ee285b9181aff75b098459124/Scene%206%20webp/ArcturusPresent.mp4'
};

if (typeof ACT2_ASSETS !== 'undefined') {
  Object.assign(ACT2_ASSETS, ACT2_SCENE6_ASSETS);
}

if (typeof act2Lines !== 'undefined' && Array.isArray(act2Lines)) {
  act2Lines.push(
    // --- Стык со Сценой 5: короткое затемнение ~1.5 сек ---
    {
      speaker: 'Автор',
      text: '',
      bg: 'Memories77',
      action: 'act2_scene4_blackout',
      delayMs: 1500,
      hideSprites: true
    },

    // --- Сцена 6: Десять лет спустя ---
    { speaker: 'Автор', text: 'Вспышка света переносит видение на десять лет вперёд. Арку двадцать пять. Из замкнутого подростка он вырос в расчётливого, холодного воина — одного из лучших в этих землях. Он больше не позволял никому смотреть на себя свысока.', bg: 'Memories78', music: 'WhitherTroika', hideSprites: true },
    { speaker: 'Автор', text: 'Но внутри по-прежнему пустовало место, где когда-то жило тепло её голоса. Он так ни разу и не признался ей, не сделал ни шага навстречу...', bg: 'Memories79', hideSprites: true },
    { speaker: 'Автор', text: 'Акрида была старше, она стала Королевой Снежного королевства, а он всё так же боялся навязаться со своей тенью и верил, что ей нет дела до таких, как он.', bg: 'Memories80', hideSprites: true },
    { speaker: 'Автор', text: 'В тот день он впервые пришёл в её столицу. Над белокаменными башнями звенели хрустальные колокольчики, и по всему городу разливалась нежная, волшебная мелодия, от которой замирало сердце.', bg: 'Memories81', hideSprites: true },
    { speaker: 'Автор', text: 'Арк смотрел на сияющие владения и чувствовал тихую, светлую гордость от одной мысли, что когда-то знал ту, кто создала это чудо.', bg: 'Memories82', hideSprites: true },
    { speaker: 'Голоса горожан', text: 'Здравствуйте, Ваше Величество! Благословенного дня, Ваше Величество!', bg: 'Memories83', hideSprites: true },
    {
      speaker: 'Автор',
      text: 'На ступенях дворца появилась Акрида. Для толпы она держалась величественно, сдержанно и неприступно — настоящая правительница, воплощение власти и ледяного спокойствия.',
      bg: 'Memories84',
      action: 'act2_bg_timer',
      bgSequence: [
        { bg: 'Memories85', delayMs: 2000 }
      ],
      hideSprites: true
    },
    { speaker: 'Автор', text: 'Но стоило её фиолетовым глазам скользнуть по площади, как взгляд остановился прямо на Арке.', bg: 'Memories86', hideSprites: true },
    { speaker: 'Автор', text: 'Арк замирает, на секунду теряя всю свою воинскую выдержку.', bg: 'Memories87', hideSprites: true },
    { speaker: 'Автор', text: 'Холодная маска королевы дрогнула.', bg: 'Memories88', hideSprites: true },
    { speaker: 'Автор', text: 'Акрида едва заметно, хитро улыбнулась, подмигнула ему — точно так же, как в тот вечер у костра, — и неспешно скрылась за высокими дверями замка, оставляя их приоткрытыми в молчаливом приглашении.', bg: 'Memories89', hideSprites: true },
    { speaker: 'Автор', text: 'Но Арк, как и десять лет назад, замер на месте. Старая робость перед ней оказалась сильнее любых побед — он так и не решился войти.', bg: 'Memories90', hideSprites: true },

    // --- Гибель Акриды ---
    { speaker: 'Автор', text: 'Он не знал, что видел её живой в последний раз.', bg: 'Scene6Black', music: 'AcridaDeath', musicFadePause: 700, hideSprites: true },
    { speaker: 'Автор', text: 'Спустя несколько недель до него дошла страшная весть: Королева Акрида мертва.', bg: 'Memories91', hideSprites: true },
    { speaker: 'Автор', text: 'Не от меча в открытом бою — её предали собственные советники, подсыпав в вечерний кубок редкий ледяной яд, от которого не существовало противоядия.', bg: 'Memories92', hideSprites: true },
    { speaker: 'Автор', text: 'Та, кто всю жизнь согревала других и берегла свой народ, погибла от рук тех, кому безгранично доверяла.', bg: 'Memories93', hideSprites: true },
    { speaker: 'Автор', text: 'Когда Арк добрался до столицы, над городом больше не звенели колокольчики. После гибели королевы её древняя магия угасла, и всё королевство застыло в мёртвом, безмолвном льду.', bg: 'Memories94', hideSprites: true },
    { speaker: 'Автор', text: 'В ту ночь холодный воин окончательно сломался…', bg: 'Memories95', hideSprites: true },
    { speaker: 'Автор', text: 'Он ушёл глубоко в чёрный лес…', bg: 'Memories96', hideSprites: true },
    { speaker: 'Автор', text: 'И впервые за долгие годы плакал навзрыд, ненавидя предателей, этот прогнивший мир и собственную трусость — ведь если бы он тогда не струсил на площади и вошёл в замок, он мог бы защитить её.', bg: 'Memories97', hideSprites: true },

    // --- Обсидиановый алтарь и рождение Арктуруса ---
    { speaker: 'Автор', text: 'В самой чаще, среди корней мёртвых деревьев, он наткнулся на древний обсидиановый алтарь — забытый Сосуд первородного Хаоса.', bg: 'Memories98', music: 'MechTheme', musicFadePause: 700, hideSprites: true },
    { speaker: 'Автор', text: 'Тьма почуяла его безграничную ярость и боль, предложив силу переписать саму реальность.', bg: 'Memories99', hideSprites: true },
    { speaker: 'Автор', text: 'Чёрная материя поглотила его плоть, перестроив само его естество: он перестал быть смертным, обретя тело из живой тьмы и силу падшего божества — Арктуруса.', bg: 'Memories100', hideSprites: true },
    { speaker: 'Автор', text: 'И с той минуты у него осталась лишь одна цель…', bg: 'Memories101', hideSprites: true },
    { speaker: 'Автор', text: 'Вскрыть границы миров и силой вернуть ту, кого этот мир не заслуживал…', bg: 'Scene6Black', hideSprites: true },

    // --- Финальная катсцена со звуком (задел под Сцену 7) ---
    { speaker: 'Автор', text: '', bg: 'Scene6Black', action: 'cutscene_arcturus', hideSprites: true }
  );
}
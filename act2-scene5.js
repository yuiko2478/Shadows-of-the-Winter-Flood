// ==========================================
// АКТ II — СЦЕНА 5: НОЧНАЯ ДИСКОТЕКА И РАЗГОВОР НА СКАМЬЕ
// Подключается после act2-scene4.js и дополняет ACT2_ASSETS и act2Lines
// ==========================================

const ACT2_SCENE5_BASE = 'https://raw.githubusercontent.com/artfix678/Act-II/d73003faa0fc8d0a7eae5831901de3d1f7e3ef59/Scene%205%20webp/';

const ACT2_SCENE5_ASSETS = {
  // Фоны и CG Сцены 5 (WEBP)
  'Memories47': `${ACT2_SCENE5_BASE}Memories47.webp`,
  'Memories48': `${ACT2_SCENE5_BASE}Memories48.webp`,
  'Memories49': `${ACT2_SCENE5_BASE}Memories49.webp`,
  'Memories50': `${ACT2_SCENE5_BASE}Memories50.webp`,
  'Memories52': `${ACT2_SCENE5_BASE}Memories52.webp`,
  'Memories53': `${ACT2_SCENE5_BASE}Memories53.webp`,
  'Memories54': `${ACT2_SCENE5_BASE}Memories54.webp`,
  'Memories55': `${ACT2_SCENE5_BASE}Memories55.webp`,
  'Memories56': `${ACT2_SCENE5_BASE}Memories56.webp`,
  'Memories57': `${ACT2_SCENE5_BASE}Memories57.webp`,
  'Memories58': `${ACT2_SCENE5_BASE}Memories58.webp`,
  'Memories59': `${ACT2_SCENE5_BASE}Memories59.webp`,
  'Memories60': `${ACT2_SCENE5_BASE}Memories60.webp`,
  'Memories61': `${ACT2_SCENE5_BASE}Memories61.webp`,
  'Memories62': `${ACT2_SCENE5_BASE}Memories62.webp`,
  'Memories63': `${ACT2_SCENE5_BASE}Memories63.webp`,
  'Memories64': `${ACT2_SCENE5_BASE}Memories64.webp`,
  'Memories65': `${ACT2_SCENE5_BASE}Memories65.webp`,
  'Memories66': `${ACT2_SCENE5_BASE}Memories66.webp`,
  'Memories67': `${ACT2_SCENE5_BASE}Memories67.webp`,
  'Memories68': `${ACT2_SCENE5_BASE}Memories68.webp`,
  'Memories69': `${ACT2_SCENE5_BASE}Memories69.webp`,
  'Memories70': `${ACT2_SCENE5_BASE}Memories70.webp`,
  'Memories71': `${ACT2_SCENE5_BASE}Memories71.webp`,
  'Memories72': `${ACT2_SCENE5_BASE}Memories72.webp`,
  'Memories73': `${ACT2_SCENE5_BASE}Memories73.webp`,
  'Memories74': `${ACT2_SCENE5_BASE}Memories74.webp`,
  'Memories75': `${ACT2_SCENE5_BASE}Memories75.webp`,
  'Memories76': `${ACT2_SCENE5_BASE}Memories76.webp`,
  'Memories77': `${ACT2_SCENE5_BASE}Memories77.webp`,

  // Музыка Сцены 5
  'AdOblivione': 'https://github.com/artfix678/Act-II/raw/a681a8da3461a4616a8f8b7c4c298ae2dd9b6819/Scene%205%20webp/Ad%20Oblivione.mp3'
};

if (typeof ACT2_ASSETS !== 'undefined') {
  Object.assign(ACT2_ASSETS, ACT2_SCENE5_ASSETS);
}

if (typeof act2Lines !== 'undefined' && Array.isArray(act2Lines)) {
  act2Lines.push(
    // --- Стык со Сценой 4: чёрный экран ~3 сек ---
    {
      speaker: 'Автор',
      text: '',
      bg: 'Memories46',
      action: 'act2_scene4_blackout',
      delayMs: 3000,
      hideSprites: true
    },

    // --- Сцена 5: Ночная дискотека и разговор Арка с Акридой ---
    { speaker: 'Автор', text: 'Снова вечер. В центре лагеря гремела ночная дискотека: мигали огни, со всех сторон доносились смех и громкая музыка, под которую ребята отрывались до потери голоса.', bg: 'Memories47', music: 'AdOblivione', hideSprites: true },
    { speaker: 'Автор', text: 'А Арк сидел в стороне на старой скамье, глядя в темноту. Мысль об Акриде так и не отпускала его весь день. Он сам не понимал, почему так зациклился на ней — на той, кто живёт в совершенно другом, недосягаемом для него мире.', bg: 'Memories48', hideSprites: true },
    { speaker: 'Голос сбоку', text: 'Бу!', bg: 'Memories49', hideSprites: true },
    { speaker: 'Автор', text: 'Вздрогнув как ошпаренный, он резко обернулся. Рядом, заложив руки за спину и задорно улыбаясь, стояла Акрида.', bg: 'Memories49', hideSprites: true },
    { speaker: 'Арк', text: 'Акрида?!.. Ты…', bg: 'Memories50', hideSprites: true },
    { speaker: 'Акрида', text: 'Ага! Ты уже потанцевал?', bg: 'Memories52', hideSprites: true },
    { speaker: 'Арк', text: 'Не люблю я дискотеки… Совсем.', bg: 'Memories53', hideSprites: true },
    { speaker: 'Акрида', text: 'А что? Музыка не та?', bg: 'Memories54', hideSprites: true },
    { speaker: 'Арк', text: 'Просто не нравится.', bg: 'Memories55', hideSprites: true },
    { speaker: 'Автор', text: 'Повисла тишина, нарушаемая лишь далёким гулом басов со стороны площади. Улыбка медленно сошла с лица Акриды. Она чуть наклонила голову вперёд, вглядываясь в него.', bg: 'Memories56', hideSprites: true },
    { speaker: 'Акрида', text: 'Арк?..', bg: 'Memories57', hideSprites: true },
    { speaker: 'Автор', text: 'Он снова отвернул взгляд в сторону, сжимая пальцами край скамьи.', bg: 'Memories58', hideSprites: true },
    { speaker: 'Акрида', text: 'Ты плохо себя чувствуешь?', bg: 'Memories59', hideSprites: true },
    { speaker: 'Автор', text: 'Арк молчал. Внутри всё сжималось от стыда за собственную слабость, но сдерживать это в себе больше не было сил.', bg: 'Memories60', hideSprites: true },
    { speaker: 'Акрида', text: 'Давай так: я никому и слова не скажу, а ты просто расскажешь, что у тебя на душе. Договорились?', bg: 'Memories61', hideSprites: true },
    { speaker: 'Автор', text: 'Секунда, другая… И плотину наконец прорвало.', bg: 'Memories62', hideSprites: true },
    { speaker: 'Автор', text: 'Акрида медленно присела рядом на край скамьи, подняв на него обеспокоенный, внимательный взгляд.', bg: 'Memories63', hideSprites: true },
    { speaker: 'Арк', text: 'Я… Я хочу уехать отсюда.', bg: 'Memories63', hideSprites: true },
    { speaker: 'Акрида', text: 'Уехать? Но почему?', bg: 'Memories63', hideSprites: true },
    { speaker: 'Арк', text: 'Я не могу больше смотреть на то, как остальные будто нарочно давят своим лёгким, открытым общением. Сколько можно терпеть и каждый день видеть, что мне здесь не место. Ни здесь, ни в жизни.', bg: 'Memories64', hideSprites: true },
    { speaker: 'Арк', text: 'Ни друзей, ничего нет… Какой толк вообще во всём этом? С чего вдруг я обязан учиться со всеми знакомиться и подстраиваться?', bg: 'Memories65', hideSprites: true },
    { speaker: 'Арк', text: 'Все вокруг так и показывают, какие они важные, как их все любят и уважают. Будто каждый из них хочет сказать мне в лицо: «Ты — никто в этом мире».', bg: 'Memories66', hideSprites: true },
    { speaker: 'Автор', text: 'Молчание затянулось. Вдалеке на дискотеке сменился трек, и до них донёсся радостный гул толпы, от которого слова Арка прозвучали ещё горче.', bg: 'Memories67', hideSprites: true },
    { speaker: 'Арк', text: '(Почти шёпотом, опустив голову) На что я вообще трачу своё время… Ради чего…', bg: 'Memories67', hideSprites: true },
    { speaker: 'Автор', text: 'Акрида не стала перебивать и не поспешила с дежурными утешениями. Она несколько секунд молча смотрела на него, а затем тихо заговорила:', bg: 'Memories67', hideSprites: true },
    { speaker: 'Акрида', text: 'Знаешь… я весь день замечала, как ты смотришь на остальных. И знаешь, в чём ты ошибаешься?', bg: 'Memories68', hideSprites: true },
    { speaker: 'Автор', text: 'Арк чуть повернул голову, с недоверием глядя на неё.', bg: 'Memories69', hideSprites: true },
    { speaker: 'Акрида', text: 'Тебе не нужно быть шумным, чтобы иметь право здесь находиться. И тебе не нужно нравиться сотне людей, чтобы что-то значить. Половина тех, кто сейчас кричит на дискотеке, завтра даже не вспомнит имён друг друга.', bg: 'Memories69', hideSprites: true },
    { speaker: 'Акрида', text: 'А я вот запомнила твоё. И пришла сюда не потому, что меня попросили вожатые, а потому что мне правда интересно с тобой говорить. Так что для меня ты точно не «никто», Арк.', bg: 'Memories70', hideSprites: true },
    { speaker: 'Автор', text: 'Она достала из кармана кофты маленький значок в виде серебряной снежинки — символ Хранителей Очага — и положила его на скамью прямо между ними.', bg: 'Memories71', hideSprites: true },
    { speaker: 'Акрида', text: 'Не уезжай. Попробуй остаться хотя бы ради одного человека, которому не всё равно. Идёт?', bg: 'Memories71', hideSprites: true },
    { speaker: 'Автор', text: 'Арк смотрел на блестящий значок в свете ночного фонаря, потом перевёл взгляд на её спокойные фиолетовые глаза. Впервые в жизни ему не захотелось сбежать.', bg: 'Memories72', hideSprites: true },
    { speaker: 'Арк', text: '…Идёт.', bg: 'Memories73', hideSprites: true },
    { speaker: 'Акрида', text: 'Отлично! Тогда пойдём потанцуем?', bg: 'Memories74', hideSprites: true },
    { speaker: 'Автор', text: 'Он смотрел на её лёгкую, светлую настойчивость, и на этот раз его взгляд задержался на ней дольше обычного — в груди впервые за долгое время стало тепло.', bg: 'Memories75', hideSprites: true },
    { speaker: 'Арк', text: 'Я… просто посмотрю.', bg: 'Memories76', hideSprites: true },
    { speaker: 'Автор', text: 'Акрида не стала давить на него. Она лишь понимающе кивнула и пошла рядом с ним в сторону огней дискотеки, шагая так, чтобы он не чувствовал себя лишним.', bg: 'Memories77', hideSprites: true }
  );
}
// ==========================================
// АКТ II — СЦЕНА 3: ВОСПОМИНАНИЯ АРКА И АКРИДЫ
// Подключается после act2.js и дополняет ACT2_ASSETS и act2Lines
// ==========================================

const ACT2_SCENE3_BASE = 'https://raw.githubusercontent.com/artfix678/Act-II/877f74fc74c6a717024ed2f30c14d2c6d8933901/Scene%203%20webp/';

const ACT2_SCENE3_ASSETS = {
  // Постер экрана загрузки воспоминаний
  'MemoriesLoading': 'https://raw.githubusercontent.com/artfix678/Act-II/1edf3fe96246ba723d3c42f6c067873e833a32f8/Scene%203%20webp/Poster.jpeg',

  // Фоны и CG Сцены 3 (WEBP)
  'AcridaDreamPresent': `${ACT2_SCENE3_BASE}AcridaDreamPresent.webp`,
  'ArkBulling': `${ACT2_SCENE3_BASE}ArkBulling.webp`,
  'Camp': `${ACT2_SCENE3_BASE}Camp.webp`,
  'Memories1': `${ACT2_SCENE3_BASE}Memories1.webp`,
  'Memories2': `${ACT2_SCENE3_BASE}Memories2.webp`,
  'Memories4': `${ACT2_SCENE3_BASE}Memories4.webp`,
  'Memories5': `${ACT2_SCENE3_BASE}Memories5.webp`,
  'Memories6': `${ACT2_SCENE3_BASE}Memories6.webp`,
  'Memories7': `${ACT2_SCENE3_BASE}Memories7.webp`,
  'Memories8': `${ACT2_SCENE3_BASE}Memories8.webp`,
  'Memories9': `${ACT2_SCENE3_BASE}Memories9.webp`,
  'Memories10': `${ACT2_SCENE3_BASE}Memories10.webp`,
  'Memories11': `${ACT2_SCENE3_BASE}Memories11.webp`,
  'Memories12': `${ACT2_SCENE3_BASE}Memories12.webp`,
  'Memories13': `${ACT2_SCENE3_BASE}Memories13.webp`,
  'Memories14': `${ACT2_SCENE3_BASE}Memories14.webp`,
  'Memories15': `${ACT2_SCENE3_BASE}Memories15.webp`,
  'Memories16': `${ACT2_SCENE3_BASE}Memories16.webp`,
  'Memories17': `${ACT2_SCENE3_BASE}Memories17.webp`,
  'Memories18': `${ACT2_SCENE3_BASE}Memories18.webp`,
  'Memories19': `${ACT2_SCENE3_BASE}Memories19.webp`,
  'Memories20': `${ACT2_SCENE3_BASE}Memories20.webp`,
  'Memories21': `${ACT2_SCENE3_BASE}Memories21.webp`,
  'Memories22': `${ACT2_SCENE3_BASE}Memories22.webp`,
  'Memories23': `${ACT2_SCENE3_BASE}Memories23.webp`,
  'Memories24': `${ACT2_SCENE3_BASE}Memories24.webp`,
  'Memories25': `${ACT2_SCENE3_BASE}Memories25.webp`,
  'Memories26': `${ACT2_SCENE3_BASE}Memories26.webp`,
  'Memories27': `${ACT2_SCENE3_BASE}Memories27.webp`,
  'Memories28': `${ACT2_SCENE3_BASE}Memories28.webp`,
  'Memories29': `${ACT2_SCENE3_BASE}Memories29.webp`,
  'Memories30': `${ACT2_SCENE3_BASE}Memories30.webp`,

  // Музыка Сцены 3
  'SnowBuriedTales': 'https://github.com/artfix678/Act-II/raw/877f74fc74c6a717024ed2f30c14d2c6d8933901/Scene%203%20webp/Snow-Buried%20Tales.mp3',
  'MoonlikeSmile': 'https://github.com/artfix678/Act-II/raw/877f74fc74c6a717024ed2f30c14d2c6d8933901/Scene%203%20webp/Moonlike%20Smile.mp3'
};

if (typeof ACT2_ASSETS !== 'undefined') {
  Object.assign(ACT2_ASSETS, ACT2_SCENE3_ASSETS);
}

if (typeof act2Lines !== 'undefined' && Array.isArray(act2Lines)) {
  act2Lines.push(
    // --- Оранжевая плашка с кнопкой «Продолжить» ---
    {
      speaker: 'Автор',
      text: '',
      bg: 'Camp',
      action: 'act2_scene3_warning',
      warningText: 'Внимание! В воспоминаниях был потерян единый стиль с игрой. Автор знает о данной проблеме и искренне извиняется о потери качественной картинки. Прости. Спасибо за понимание!',
      buttonText: 'Продолжить',
      hideSprites: true
    },

    // --- Воспоминания Арка и Акриды ---
    { speaker: 'Автор', text: 'Перед тобой — совсем другой мир. Тёплая летняя ночь, шум сосен и яркие огни молодёжного лагеря вдали.', bg: 'Camp', music: 'SnowBuriedTales', hideSprites: true },
    { speaker: 'Автор', text: 'На старом бревне у догорающего костра, втянув голову в плечи, сидит худощавый темноволосый парень.', bg: 'Memories1', hideSprites: true },
    { speaker: 'Автор', text: 'С детства Арк не умел находить общий язык с людьми. Любой шум, чужие взгляды и необходимость заговорить первым вызывали у него глухое оцепенение. Родители надеялись, что смена обстановки поможет, и отправили его в летний лагерь.', bg: 'Memories2', hideSprites: true },
    { speaker: 'Автор', text: 'Но здесь стало только тяжелее. В отряде собрались яркие, шумные и целеустремлённые ребята.', bg: 'ArkBulling', hideSprites: true },
    { speaker: 'Автор', text: 'Для Арка словно не осталось места: за столом для вечерних игр ему «случайно» не хватало стула, а за спиной то и дело раздавались тихие смешки.', bg: 'ArkBulling', hideSprites: true },
    { speaker: 'Автор', text: 'Вожатые пытались разговорить его, подсаживались рядом, но он лишь упрямо молчал, глядя в землю.', bg: 'Memories4', hideSprites: true },
    {
      speaker: 'Автор',
      text: 'С каждым днём одиночество сжимало грудь всё сильнее — пока однажды вечером в актовом зале он не увидел её.',
      bg: 'Memories2',
      action: 'act2_bg_timer',
      bgSequence: [
        { bg: 'Memories5', delayMs: 2000 }
      ],
      hideSprites: true
    },
    { speaker: 'Автор', text: 'Акрида. Девушка с белоснежными волосами и удивительными фиолетовыми глазами, за которой, казалось, тянулся весь лагерь. У неё был чистый, завораживающий голос, и она потрясающе играла на гитаре.', bg: 'AcridaDreamPresent', hideSprites: true },
    { speaker: 'Автор', text: 'Сначала Арка заворожила её внешность — в ней сочетались спокойная, почти холодная отстранённость и невероятное внутреннее тепло.', bg: 'Memories6', hideSprites: true },
    {
      speaker: 'Автор',
      text: 'Он видел, как она без всякой рисовки помогает младшим ребятам с поделками, смеётся, танцует у сцены — свободно, легко, без капли того стыда и страха, которые сковывали его самого.',
      bg: 'Memories7',
      action: 'act2_bg_timer',
      bgSequence: [
        { bg: 'Memories8', delayMs: 3000 },
        { bg: 'Memories9', delayMs: 3000 }
      ],
      hideSprites: true
    },
    { speaker: 'Автор', text: 'В тот вечер Арк снова сбежал от общего шума к дальнему кострищу. Он сидел неподвижно, глядя на пляшущие языки пламени и слушая тихий треск веток и ночной шорох леса.', bg: 'Memories10', hideSprites: true },
    { speaker: 'Голос сзади', text: 'Не боишься один тут сидеть? В темноте комары совсем злые.', bg: 'Memories10', hideSprites: true },
    { speaker: 'Автор', text: 'Арк вздрогнул и резко обернулся на голос.', bg: 'Memories11', hideSprites: true },
    { speaker: 'Автор', text: 'В нескольких шагах, освещённая тёплым светом костра, стояла Акрида.', bg: 'Memories12', music: 'MoonlikeSmile', musicFadePause: 700, hideSprites: true },
    { speaker: 'Арк', text: 'Ты?..', bg: 'Memories13', hideSprites: true },
    { speaker: 'Акрида', text: 'Привет-привет! Чего ты тут один прячешься? Там в отряде как раз гитару достали, все песни поют.', bg: 'Memories14', hideSprites: true },
    { speaker: 'Автор', text: 'Арк не мог вымолвить ни слова. Он смотрел в её фиолетовые глаза, на её нежное, чуть прохладное лицо и чувствовал, как сердце стучит где-то в горле. Акрида присела рядом.', bg: 'Memories15', hideSprites: true },
    { speaker: 'Арк', text: 'Просто… неважно. Забудь.', bg: 'Memories16', hideSprites: true },
    { speaker: 'Акрида', text: 'А?.. Почему сразу «забудь»?', bg: 'Memories17', hideSprites: true },
    { speaker: 'Автор', text: 'Повисла неловкая пауза. Арк снова уставился в огонь, надеясь, что она просто пожмёт плечами и уйдёт обратно к остальным.', bg: 'Memories18', hideSprites: true },
    { speaker: 'Арк', text: 'Зачем ты вообще подошла?', bg: 'Memories19', hideSprites: true },
    { speaker: 'Акрида', text: 'Шла в свой корпус и заметила тебя у костра. Подумала — вдруг что-то случилось или просто тоскливо стало.', bg: 'Memories20', hideSprites: true },
    { speaker: 'Автор', text: 'Он не мог поднять на неё взгляд. Ему было неловко и почти больно от этого простого внимания. Что это было с её стороны — настоящая забота или просто привычная жалость к изгою?', bg: 'Memories21', hideSprites: true },
    { speaker: 'Арк', text: 'Ничего не случилось…', bg: 'Memories22', hideSprites: true },
    { speaker: 'Автор', text: 'Акрида не ушла. Она чуть склонила голову набок и хитро прищурилась, разглядывая его покрасневшие уши.', bg: 'Memories23', hideSprites: true },
    { speaker: 'Акрида', text: 'Слушай, а почему ты так резко отвернулся, стоило мне подойти? Я что, такая страшная?', bg: 'Memories24', hideSprites: true },
    { speaker: 'Автор', text: 'Арк сильнее сжал губы и нахмурил брови, чувствуя, как лицо заливает предательский румянец.', bg: 'Memories25', hideSprites: true },
    { speaker: 'Акрида', text: 'Ха-ха! Ну ладно, не дуйся, я же шучу. Прости. Просто правда стало любопытно.', bg: 'Memories26', hideSprites: true },
    { speaker: 'Акрида', text: 'Раз хочешь побыть один — не буду мешать. Но завтра вечером у костра споём под гитару, ладно?', bg: 'Memories27', hideSprites: true },
    { speaker: 'Акрида', text: 'До завтра!', bg: 'Memories28', hideSprites: true },
    { speaker: 'Автор', text: 'Она легко развернулась и пошла по тропинке к огонькам корпусов. Арк медленно поднял голову, глядя вслед её удаляющемуся силуэту.', bg: 'Memories28', hideSprites: true },
    { speaker: 'Арк', text: 'До завтра?..', bg: 'Memories29', hideSprites: true },
    { speaker: 'Автор', text: 'Впервые за всё время в этом лагере холодный ком внутри него чуть отступил.', bg: 'Memories30', hideSprites: true }
  );
}
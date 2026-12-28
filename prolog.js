// ==========================================
// ОБЩИЕ АССЕТЫ, ОБЛОЖКА, ЗАГРУЗОЧНЫЕ ПОСТЕРЫ И ПРОЛОГ
// ==========================================

const ASSETS = {
  posterUrl: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/Gemini_Generated_Image_d3a4a63921ecbe72.webp',
  musicUrl: 'https://github.com/artfix678/Music/raw/refs/heads/main/Theme.mp3',
  cryoculusUrl: 'https://raw.githubusercontent.com/artfix678/Music/ef45f7ddee307ac408b36d0241d84d65c54ffd6b/%D0%9F%D1%80%D0%B5%D0%B4%D0%BC%D0%B5%D1%82_%D0%9A%D1%80%D0%B8%D0%BE%D0%BA%D1%83%D0%BB.png'
};

const LOADING_POSTERS = {
  prologue: 'https://raw.githubusercontent.com/artfix678/FilesKR/fc497d605acca2f6ffd26a934cba036ee303d1d0/poster_prologue%20(1).webp',
  act1: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/9e759fb8075de370384a5633521e9b4ec3869e80/Gemini_Generated_Image_e01713e3e590baf9.jpeg',
  act2: 'https://raw.githubusercontent.com/artfix678/Act-II/1cd899cf143d0a9fd13a3c398f26d7c5af0f94bb/Scene%201%20webp/Act%20II%20Loading%20Screne.webp',
  wardrobe: 'https://raw.githubusercontent.com/artfix678/FilesKR/fc497d605acca2f6ffd26a934cba036ee303d1d0/poster_wardrobe%20(1).webp'
};

const PRELUDE_ASSETS = {
  nightRoomBg: 'https://github.com/artfix678/Music/blob/main/1796496892686.jpg?raw=true',
  roomExamMusicUrl: 'https://github.com/artfix678/Music/raw/a1ca2f3fdb993ed310cb7bdfd30fec63f9c66994/Dawn%20Winery%20Theme.mp3',
  nightmareVideoUrl: 'https://raw.githubusercontent.com/artfix678/Music/359c8be30a6d277551f7573b23ff3eaa6f158045/Nightmare.mp4',
  nightmareVideoFallbackUrl: 'https://cdn.jsdelivr.net/gh/artfix678/Music@359c8be30a6d277551f7573b23ff3eaa6f158045/Nightmare.mp4',
  hallOfMirrorsBg: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/hall_of_mirrors%20(2).webp',
  bgmMirrors: 'https://github.com/artfix678/FilesKR/raw/refs/heads/main/bgm_mirrors.m4a',
  bgmFrequen: 'https://github.com/artfix678/FilesKR/raw/refs/heads/main/bgm_frequen.m4a',
  victor: {
    neutral: 'https://raw.githubusercontent.com/artfix678/FilesKR/fc497d605acca2f6ffd26a934cba036ee303d1d0/victor_neutral%20(1).webp',
    shocked: 'https://raw.githubusercontent.com/artfix678/FilesKR/fc497d605acca2f6ffd26a934cba036ee303d1d0/victor_shocked%20(2).webp',
    serious: 'https://raw.githubusercontent.com/artfix678/FilesKR/fc497d605acca2f6ffd26a934cba036ee303d1d0/victor_serious%20(1).webp',
    soft: 'https://raw.githubusercontent.com/artfix678/FilesKR/fc497d605acca2f6ffd26a934cba036ee303d1d0/victor_soft%20(1).webp'
  },
  outfits: {
    home: 'https://raw.githubusercontent.com/artfix678/FilesKR/fc497d605acca2f6ffd26a934cba036ee303d1d0/outfit_home%20(2).webp',
    casual: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/outfit_casual%20(2).webp',
    gothic: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/outfit_gothic%20(2).webp',
    aristocrat: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/outfit_aristocrat%20(2).webp',
    black_lace: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/outfit_black_lace%20(2).webp'
  },
  emotions: {
    neutral: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/marusya_neutral%20(4).webp',
    shocked: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/marusya_shocked%20(2).webp',
    serious: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/marusya_serious%20(2).webp',
    smile: 'https://raw.githubusercontent.com/artfix678/FilesKR/9495d82ecf4c8221fafb914db12e3833cba36b21/marusya_smile%20(2).webp'
  }
};

// Наряды базового гардероба (Пролог и Акт I)
const WARDROBE_OUTFITS = [
  { id: 'casual', label: 'Свитер и джинсы' },
  { id: 'gothic', label: 'Бархатное платье' },
  { id: 'aristocrat', label: 'Аристократичный образ' },
  { id: 'black_lace', label: 'Чёрное платье со шнуровкой' }
];

// Список всех глав игры
const ACTS = [
  { kicker: 'Пролог', name: 'Трещина Разлива', title: 'Трещина Разлива', available: true },
  { kicker: 'Акт I', name: 'Серебро и Пески', title: 'Серебро, Пески и Осколок Жизни', available: true },
  { kicker: 'Акт II', name: 'Шёпот Забытого Архива', title: 'Шёпот Забытого Архива', available: true },
  { kicker: 'Акт III', name: 'Пепел и Пламя', title: 'Пепел и Пламя', available: false },
  { kicker: 'Финал', name: 'Терра-Замок', title: 'Терра-Замок', available: false }
];

// ==========================================
// СЦЕНАРИЙ ПРОЛОГА: «ТРЕЩИНА РАЗЛИВА»
// ==========================================
const prologueLines = [
  { speaker: 'Автор', text: 'Поздний вечер. За окном давно стемнело, и только настольная лампа выхватывает из полумрака гору конспектов, сборников вариантов и исписанных черновиков.', bg: PRELUDE_ASSETS.nightRoomBg, music: PRELUDE_ASSETS.roomExamMusicUrl },
  { speaker: 'Автор', text: 'Часы на экране телефона перевалили за полночь. В висках глухо стучит от бесконечных правил, исключений и пробников к экзаменам.', bg: PRELUDE_ASSETS.nightRoomBg },
  { speaker: 'Маруся', text: 'И зачем я решила добить именно этот вариант по русскому на ночь глядя… Строчки уже просто плывут перед глазами.', bg: PRELUDE_ASSETS.nightRoomBg, marusya: { outfit: 'home', emotion: 'serious' } },
  { speaker: 'Автор', text: 'Рядом с тетрадью стоит кружка с давно остывшим чаем, а мягкая кровать в углу комнаты так и манит бросить всё до утра.', bg: PRELUDE_ASSETS.nightRoomBg },
  {
    speaker: 'Автор', text: '', bg: PRELUDE_ASSETS.nightRoomBg, action: 'choices',
    choices: [
      { text: 'Допить остывший чай и закрыть тетради', branch: 10, toast: null },
      { text: 'Уткнуться лицом в подушку прямо так', branch: 11, toast: null }
    ]
  },
  { speaker: 'Маруся', text: 'Ладно, на сегодня хватит. Завтра на свежую голову разберусь быстрее.', bg: PRELUDE_ASSETS.nightRoomBg, marusya: { outfit: 'home', emotion: 'neutral' }, branch: 10 },
  { speaker: 'Маруся', text: 'Пять минут… Просто закрою глаза на пять минут, и всё.', bg: PRELUDE_ASSETS.nightRoomBg, marusya: { outfit: 'home', emotion: 'neutral' }, branch: 11 },
  { speaker: 'Автор', text: 'Ты ложишься, укутываясь в одеяло. В комнате стоит тишина, нарушаемая лишь тихим гулом ночного города за окном.', bg: PRELUDE_ASSETS.nightRoomBg },
  { speaker: 'Автор', text: 'Стоит векам сомкнуться, как привычная усталость внезапно сменяется странным ледяным холодом — будто воздух вокруг загустел, а пространство под тобой провалилось в пустоту…', bg: PRELUDE_ASSETS.nightRoomBg },
  { speaker: 'Кошмар', text: '', bg: PRELUDE_ASSETS.nightRoomBg, action: 'video_nightmare' },
  { speaker: 'Автор', text: 'Ты судорожно вдыхаешь, распахивая глаза. Сердце колотится где-то в горле… но вместо знакомого потолка своей комнаты над тобой уходит ввысь тёмный готический свод.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, music: PRELUDE_ASSETS.bgmMirrors },
  { speaker: 'Маруся', text: 'Что… Где я? Это всё ещё сон?', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'shocked' } },
  { speaker: 'Автор', text: 'Вокруг тянется бесконечная галерея. Вместо стен здесь высятся огромные зеркала в тяжёлых серебряных рамах — и в каждом из них медленно расползается светящаяся фиолетовая трещина, будто само пространство вот-вот рухнет.', bg: PRELUDE_ASSETS.hallOfMirrorsBg },
  { speaker: 'Автор', text: 'Из тени между зеркалами бесшумно выходит высокий мужчина в безупречном тёмном костюме. В лунном свете его бледное лицо кажется высеченным из мрамора.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'neutral' },
  { speaker: 'Виктор', text: 'Тише. Дыши ровнее. Кошмар, который ты только что видела — не игра твоего уставшего разума. Это отголосок Разлива.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'neutral' },
  { speaker: 'Маруся', text: 'Виктор Ван Арт?!', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'shocked' } },
  { speaker: 'Виктор', text: 'А… Мы знакомы?..', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'shocked' },
  { speaker: 'Маруся', text: 'Князь вампиров! Я же буквально вчера читала историю «Рождённую Луной»!', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'smile' } },
  { speaker: 'Виктор', text: '«Читала»?.. Прости, но я не припомню, чтобы кто-то издавал мемуары о моей жизни. И уж тем более не понимаю, откуда смертная знает мой титул.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'shocked' },
  { speaker: 'Маруся', text: 'Ну… у нас в мире вы… как бы это сказать… очень популярный персонаж!', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'smile' } },
  { speaker: 'Виктор', text: 'Персонаж… Пожалуй, я предпочту не вдаваться в подробности того, что творится в твоём измерении. Сейчас у нас есть проблема куда серьёзнее.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Виктор', text: 'Древний Бог Хаоса пробудился. Его тени уже прорываются сквозь зеркала. Чтобы запечатать его душу, нам нужны три Осколка Первородной Силы — и только твоя Искра способна удержать их.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  {
    speaker: 'Автор', text: '', bg: PRELUDE_ASSETS.hallOfMirrorsBg, action: 'choices',
    choices: [
      { text: '«Бог Хаоса? Что за бред…»', branch: 0 },
      { text: '«Нет! Не может быть!»', branch: 1 },
      { text: '«Кто это такой?»', branch: 2 },
      { text: '«У меня тестик по русскому на завтра»', branch: 3 }
    ]
  },
  { speaker: 'Виктор', text: 'Понимаю, в это трудно поверить, но трещины на зеркалах говорят сами за себя.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious', branch: 0 },
  { speaker: 'Виктор', text: 'Отрицание не спасёт ни твой мир, ни наши. Нам придётся действовать.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious', branch: 1 },
  { speaker: 'Виктор', text: 'Тот, чьё пробуждение способно стереть границы всех измерений.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious', branch: 2 },
  { speaker: 'Виктор', text: 'Что?..', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'shocked', branch: 3 },
  { speaker: 'Виктор', text: 'Полагаю, экзамены придётся ненадолго отложить.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'soft', branch: 3 },
  { speaker: 'Виктор', text: 'Арктурус — неупокоенная душа останков дракона тьмы. Когда-то на одной планете жил мир, погребённый в хаосе. Этот мир не давал надежд на свободу и будущее. Каждое существо боролось за власть и своё существование, и Арктурус один из таких.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Виктор', text: 'Когда его планета была разрушена, его тело было запечатано Архонтами Космоса. Капсула стазиса долго странствовала среди звёзд и миров, и лишь на этой планете она упала, сломав запечатанный барьер. Выбравшись из капсулы, Арктурус сделал легендарный клич, который узнавали все воины того времени. Его голос способен оглушить и разорвать тела обычных людей, поскольку его душа состоит не только из физической… но и душевной оболочки.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Маруся', text: 'Как-то слишком запутанно… Что значит… оболочка?', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'shocked' } },
  { speaker: 'Виктор', text: 'Иначе говоря, Арктурус — Сосуд Зла. Этот сосуд поделён на две части, каждая из которых работает как единый механизм. И пока обе части целы — уничтожить его в одиночку невозможно.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'serious' },
  { speaker: 'Маруся', text: 'И мы прямо в таком виде пойдём спасать вселенную?', bg: PRELUDE_ASSETS.hallOfMirrorsBg, marusya: { outfit: 'home', emotion: 'neutral' } },
  { speaker: 'Виктор', text: 'В Зале Отражений твоё сознание способно придать тебе любой облик, в котором ты будешь чувствовать себя увереннее. Подойди к зеркалу.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'soft' },
  { speaker: 'Автор', text: '', bg: PRELUDE_ASSETS.hallOfMirrorsBg, action: 'wardrobe' },
  { speaker: 'Виктор', text: 'Превосходно. Теперь пора идти — первый Осколок скрыт в песках Забытой Пирамиды, и медлить больше нельзя.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, victor: 'soft' },
  { speaker: 'Автор', text: 'Зал Отражений затихает, открывая врата в новую главу. Твой путь начинается прямо сейчас.', bg: PRELUDE_ASSETS.hallOfMirrorsBg, action: 'end_part1' }
];
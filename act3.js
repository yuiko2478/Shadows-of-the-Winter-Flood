// ==========================================
// РЕЕСТР РЕСУРСОВ АКТА III: «КОРНИ ТИШИНЫ»
// ==========================================
const ACT3_IMG_BASE = 'https://raw.githubusercontent.com/artfix678/Act-III/5aa42f5194f20791262a62a00e6d27b2d054a418/Scene%201/';
const ACT3_AUDIO_BASE = 'https://github.com/artfix678/Act-III/raw/ecd68ed22091abf2fc352025689074c66fa4ef52/Scene%201/';

const ACT3_ASSETS = {
  // Экран загрузки Акта III
  'act3_loading': 'https://raw.githubusercontent.com/artfix678/Act-III/31683fb6480cd036c394ccbe04fab3914d66aeb2/ActII%20loading%20screen%202.webp',

  // Фоны Сцен 1–6
  'bg_sunlit_forest_glade': `${ACT3_IMG_BASE}bg_sunlit_forest_glade.webp`,
  'bg_sunlit_forest_path': `${ACT3_IMG_BASE}bg_sunlit_forest_path.webp`,
  'bg_tree_gate_day': `${ACT3_IMG_BASE}bg_tree_gate_day.webp`,
  'bg_tree_sanctum_day': `${ACT3_IMG_BASE}bg_tree_sanctum_day.webp`,
  'bg_ash_tree_sanctum': `${ACT3_IMG_BASE}bg_ash_tree_sanctum.webp`,
  'bg_tree_fireflies': `${ACT3_IMG_BASE}bg_tree_fireflies.webp`,
  'SpecialRoom': 'https://raw.githubusercontent.com/artfix678/Act-III/1881c11bbd8b006949c8cf0a6840a1a890fd0e1d/SpecialRoom%20(new).webp',
  'bg_portal_terralock': `${ACT3_IMG_BASE}bg_portal_terralock.webp`,

  // Ключевые CG и иконка Осколка Мудрости
  'cg_cain_resting': `${ACT3_IMG_BASE}cg_cain_resting.webp`,
  'cg_fern_corruption': `${ACT3_IMG_BASE}cg_fern_corruption.webp`,
  'ElianPresent': `${ACT3_IMG_BASE}ElianPresent.webp`,
  'cg_seed_valley': `${ACT3_IMG_BASE}cg_seed_valley.webp`,
  'cg_eliana_roots': `${ACT3_IMG_BASE}cg_eliana_roots.webp`,
  'cg_terrocul_three_shards': `${ACT3_IMG_BASE}cg_terrocul_three_shards.webp`,
  'oskolok_wisdom_icon': `${ACT3_IMG_BASE}oskolok_wisdom_icon.webp`,

  // Музыка Акта III
  'bgm_sunlit_silence': `${ACT3_AUDIO_BASE}bgm_sunlit_silence.mp3`,
  'bgm_cain_quiet': `${ACT3_AUDIO_BASE}bgm_cain_quiet.mp3`,
  'bgm_goddess_theme': `${ACT3_AUDIO_BASE}bgm_goddess_theme.mp3`,
  'bgm_tension_rise_act3': `${ACT3_AUDIO_BASE}bgm_tension_rise%20ActIII.mp3`,
  'bgm_mirror_hall_tense': 'https://github.com/artfix678/Act-III/raw/refs/heads/main/Scene%201/bgm_mirror_hall_tense.mp3',

  // Звуковые эффекты (SFX)
  'sfx_twig_snap': `${ACT3_AUDIO_BASE}sfx_twig_snap.mp3`,
  'sfx_forest_chime': `${ACT3_AUDIO_BASE}sfx_forest_chime.mp3`,
  'sfx_dome_crash': `${ACT3_AUDIO_BASE}sfx_dome_crash.mp3`,
  'sfx_arcturus_sword': `${ACT3_AUDIO_BASE}sfx_arcturus_sword.mp3`,
  'sfx_portal_storm': `${ACT3_AUDIO_BASE}sfx_portal_storm.mp3`,
  'sfx_fire': 'https://github.com/artfix678/Act-III/raw/efdc63c2f23eb7fe1b34f38bf7b313f1bb86543b/Fire.mp3'
};

// Спрайты Каина
const KAIN_SPRITES = {
  cold: `${ACT3_IMG_BASE}Kain_cold.webp`,
  neutral: `${ACT3_IMG_BASE}Kain_neutral.webp`,
  serious: `${ACT3_IMG_BASE}Kain_serious.webp`,
  smirk: `${ACT3_IMG_BASE}Kain_smirk.webp`,
  shocked: `${ACT3_IMG_BASE}Kain_shocked.webp`,
  angry: `${ACT3_IMG_BASE}Kain_angry.webp`,
  soft: `${ACT3_IMG_BASE}Kain_neutral.webp`
};

// Спрайты Элианы
const ELIANA_SPRITES = {
  soft: `${ACT3_IMG_BASE}Elian_soft.webp`,
  smile: `${ACT3_IMG_BASE}Elian_smile.webp`,
  serious: `${ACT3_IMG_BASE}Elian_angry.webp`,
  angry: `${ACT3_IMG_BASE}Elian_angry.webp`
};

// Спрайты Арктуруса
const ARCTURUS_SPRITES = {
  cold: `${ACT3_IMG_BASE}Arcturus_cold.webp`,
  angry: `${ACT3_IMG_BASE}Arcturus_angry.webp`
};

// Обновлённые спрайты Давида для Акта III
const DAVID_ACT3_SPRITES = {
  neutral: 'https://raw.githubusercontent.com/artfix678/Act-III/5aa42f5194f20791262a62a00e6d27b2d054a418/David_neutral.webp',
  serious: 'https://raw.githubusercontent.com/artfix678/Act-III/5aa42f5194f20791262a62a00e6d27b2d054a418/David_serious.webp',
  smile: 'https://raw.githubusercontent.com/artfix678/Act-III/5aa42f5194f20791262a62a00e6d27b2d054a418/David_smile.webp',
  cold: 'https://raw.githubusercontent.com/artfix678/Act-III/5aa42f5194f20791262a62a00e6d27b2d054a418/David_cold.webp',
  shocked: 'https://raw.githubusercontent.com/artfix678/Act-III/5aa42f5194f20791262a62a00e6d27b2d054a418/David_Shocked.webp',
  soft: 'https://raw.githubusercontent.com/artfix678/Act-III/5aa42f5194f20791262a62a00e6d27b2d054a418/David_smile.webp'
};

// Гардероб Акта III (лёгкие наряды для солнечного леса)
const ACT3_OUTFITS = {
  act3_1: 'https://raw.githubusercontent.com/artfix678/Act-III/7fc36158c13ed02ee15307f12e12f33339020030/Scene%201/MarusyaACTIII%5B1%5D.webp',
  act3_2: 'https://raw.githubusercontent.com/artfix678/Act-III/7fc36158c13ed02ee15307f12e12f33339020030/Scene%201/MarusyaACTIII%5B2%5D.webp',
  act3_3: 'https://raw.githubusercontent.com/artfix678/Act-III/7fc36158c13ed02ee15307f12e12f33339020030/Scene%201/MarusyaACTIII%5B3%5D.webp',
  act3_4: 'https://raw.githubusercontent.com/artfix678/Act-III/7fc36158c13ed02ee15307f12e12f33339020030/Scene%201/MarusyaACTIII%5B4%5D.webp'
};

const ACT3_WARDROBE_OUTFITS = [
  { id: 'act3_1', label: 'Лесной образ I' },
  { id: 'act3_2', label: 'Лесной образ II' },
  { id: 'act3_3', label: 'Лесной образ III' },
  { id: 'act3_4', label: 'Лесной образ IV' }
];

// ==========================================
// СЦЕНАРИЙ АКТА III: «КОРНИ ТИШИНЫ»
// ==========================================
const act3Lines = [
  // --- Сцена 1. Солнечная чаща и спящий страж ---
  { speaker: 'Автор', text: 'Портал за спиной схлопывается с мягким хлопком — и колючий мороз Криополиса мгновенно исчезает. Ты щуришься от неожиданного, тёплого золотого света, пробивающегося сквозь высокую листву.', bg: 'bg_sunlit_forest_glade', music: 'bgm_sunlit_silence', sfx: 'TeleporteSound', hideSprites: true },
  { speaker: 'Автор', text: 'Вокруг — нетронутая лесная чаща. Воздух пахнет нагретой хвоей, влажным мхом и дикой мятой. В узких столбах света лениво кружится золотая пыльца, а тишина здесь такая плотная и спокойная, будто весь шум остальных миров остался далеко за невидимым стеклом.', bg: 'bg_sunlit_forest_glade', hideSprites: true },
  { speaker: 'Автор', text: 'После ледяного дворца в летнем лесу сразу становится жарко — пора сменить наряд на что-то более лёгкое.', bg: 'bg_sunlit_forest_glade', hideSprites: true },
  { speaker: 'Автор', text: '', bg: 'bg_sunlit_forest_glade', action: 'wardrobe_act3', hideSprites: true },
  { speaker: 'Автор', text: 'Ты по привычке достаёшь рацию Виктора и нажимаешь кнопку вызова. Экран остаётся тёмным — даже треска помех нет. Только глубокий покой.', bg: 'bg_sunlit_forest_glade', hideSprites: true },
  { speaker: 'Маруся', text: 'Виктор?.. Приём.', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'soft' } },
  { speaker: 'Маруся', text: 'Тишина.', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'neutral' } },
  { speaker: 'Маруся', text: 'Но… хотя бы здесь наконец-то тепло.', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'smile' } },
  { speaker: 'Автор', text: 'Ты прячешь рацию в карман и осторожно идёшь по мягкой тропе из мха и папоротников. Ни монстров, ни теней Разлома — только ровные полосы солнца на земле и редкий шелест крон высоко над головой.', bg: 'bg_sunlit_forest_glade', hideSprites: true },
  { speaker: 'Автор', text: 'Вскоре ветви расступаются, открывая крошечную, спрятанную от чужих глаз поляну. И ты замираешь прямо на краю.', bg: 'bg_sunlit_forest_glade', hideSprites: true },
  { speaker: 'Автор', text: 'У корней старого дерева, привалившись спиной к согретой солнцем коре, сидит бледный светловолосый юноша. Его огромные белые крылья свободно раскинуты по зелёному мху — будто он просто греет их в солнечных лучах. Глаза юноши закрыты, на лице нет ни капли напряжения: ровное дыхание, спокойный изгиб губ.', bg: 'cg_cain_resting', hideSprites: true },
  { speaker: 'Автор', text: 'На секунду становится неловко — словно ты случайно заглянула в чужой сон.', bg: 'cg_cain_resting', hideSprites: true },
  {
    speaker: 'Автор', text: '', bg: 'cg_cain_resting', action: 'choices', hideSprites: true,
    choices: [
      { text: '«Замереть и на мгновение просто посмотреть»', branch: 1, toast: null },
      { text: '«Осторожно отступить назад — и случайно хрустнуть веткой»', branch: 2, toast: null },
      { text: '«Негромко позвать: "Извините… я не хотела мешать"»', branch: 3, toast: null }
    ]
  },
  { speaker: 'Автор', text: 'Ты стоишь неподвижно, боясь шумно выдохнуть. Солнечный блик медленно скользит по его ресницам и краю белого пера. Но спустя пару секунд воздух неуловимо вздрагивает — он всё равно чувствует чужой взгляд.', bg: 'cg_cain_resting', hideSprites: true, branch: 1 },
  { speaker: 'Автор', text: 'Ты делаешь шаг к кустам, но под каблуком сухо трещит ветка. В здешней тишине звук разлетается по поляне, словно выстрел.', bg: 'cg_cain_resting', sfx: 'sfx_twig_snap', hideSprites: true, branch: 2 },
  { speaker: 'Маруся', text: 'Извините… я не хотела будить.', bg: 'cg_cain_resting', hideSprites: true, branch: 3 },
  { speaker: 'Автор', text: 'Твой голос тихо скользит по траве — не пугая, но мгновенно возвращая его из дремоты.', bg: 'cg_cain_resting', hideSprites: true, branch: 3 },

  { speaker: 'Автор', text: 'Юноша медленно открывает глаза. Долю секунды в них ещё стоит тёплая, сонная умиротворённость — он кажется почти безмятежным, удивительно живым. Но стоит взгляду сфокусироваться на тебе, как покой исчезает, сменяясь холодной, хищной собранностью.', bg: 'bg_sunlit_forest_glade', kain: 'cold' },
  { speaker: 'Автор', text: 'Крылья одним плавным, тяжёлым движением складываются за спиной. Он не бросается в атаку — но воздух на поляне резко остывает.', bg: 'bg_sunlit_forest_glade', kain: 'cold' },
  { speaker: 'Каин', text: 'Давно стоишь? И как ты прошла за завесу?', bg: 'bg_sunlit_forest_glade', kain: 'cold' },
  { speaker: 'Маруся', text: 'Только что вышла из-за деревьев. Я не шпионка и воевать не пришла. Я… сама не ожидала, что за порталом окажется лето.', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'neutral' } },
  { speaker: 'Каин', text: 'На тебе запах Разлома и чужой стали. Смертная извне. Кто тебя направил? Архонты? Очередной умник, решивший, что меня снова можно призвать на поводок?', bg: 'bg_sunlit_forest_glade', kain: 'cold' },
  { speaker: 'Маруся', text: 'Какой ещё поводок? Нет, Каин! Меня зовут Маруся. Я ищу последний кристалл — Осколок Мудрости. И, если честно, сама толком не понимаю, в какой именно мир меня занесло.', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'shocked' } },
  { speaker: 'Автор', text: 'Глаза ангела слегка сужаются. Он изучает тебя цепким, усталым взглядом — без ярости, но и без тени жалости.', bg: 'bg_sunlit_forest_glade', kain: 'serious' },
  { speaker: 'Каин', text: 'Хочешь сказать, что мы знакомы?', bg: 'bg_sunlit_forest_glade', kain: 'serious' },
  { speaker: 'Маруся', text: 'Это долгая история…', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'neutral' } },
  { speaker: 'Каин', text: 'Если тебе нужен Осколок, разворачивайся и уходи, пока дорога назад ещё открыта. Я веками слушал гул артерий небес, приказы сверху и треск чужих судеб. Это единственное место, где никто не тянет меня за крылья и не требует отчёта.', bg: 'bg_sunlit_forest_glade', kain: 'serious' },
  { speaker: 'Каин', text: 'И я не позволю принести сюда вашу войну.', bg: 'bg_sunlit_forest_glade', kain: 'cold' },
  {
    speaker: 'Автор', text: '', bg: 'bg_sunlit_forest_glade', action: 'choices', kain: 'cold',
    choices: [
      { text: '«Я правда не хочу отнимать у тебя это место…»', branch: 10, toast: 'Каин оценил вашу прямоту ✦' },
      { text: '«Не разговаривай со мной как с врагом, пока не выслушаешь»', branch: 11, toast: 'Каин заинтригован вашим характером ✦' }
    ]
  },
  { speaker: 'Маруся', text: 'Если бы я могла просто остаться здесь и забыть про всё — поверь, я бы так и сделала. Но эта трещина уже накрывает оба мира. Я не приказ выполняю, я просто хочу выжить и спасти тех, кто мне дорог.', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'soft' }, branch: 10 },
  { speaker: 'Каин', text: 'Удивительно честная речь для пешки. Только желания тут ничего не меняют.', bg: 'bg_sunlit_forest_glade', kain: 'neutral', branch: 10 },
  { speaker: 'Маруся', text: 'Я сюда не на прогулку явилась и уж точно не нанималась к твоим Архонтам. Ты даже не спросил, что случилось снаружи — сразу встал в оборону.', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'serious' }, branch: 11 },
  { speaker: 'Каин', text: 'Острая на язык. Для гостьи, стоящей передо мной — смело.', bg: 'bg_sunlit_forest_glade', kain: 'smirk', branch: 11 },

  // --- Скверна на папоротнике ---
  { speaker: 'Автор', text: 'Едва ты замолкаешь, взгляд невольно цепляется за странное чёрное пятно у самого корня, прямо за ботинком Каина: несколько листьев папоротника почернели и скукожились, будто обожжённые лютым морозом. От жилки листа к стволу тянется тонкая фиолетовая нить.', bg: 'cg_fern_corruption', hideSprites: true },
  { speaker: 'Маруся', text: 'Подожди… Каин, глянь вниз. У тебя за спиной.', bg: 'cg_fern_corruption', hideSprites: true },
  { speaker: 'Автор', text: 'Каин резко оборачивается через плечо — и на его холодном лице впервые мелькает тень настоящей тревоги. Он садится на одно колено, не касаясь гнили, лишь напряжённо сжимая челюсть.', bg: 'cg_fern_corruption', hideSprites: true },
  { speaker: 'Каин', text: 'Скверна… Сюда она ещё не доходила.', bg: 'cg_fern_corruption', hideSprites: true },
  { speaker: 'Маруся', text: 'Отойди на секунду. Попробую.', bg: 'cg_fern_corruption', hideSprites: true },
  { speaker: 'Автор', text: 'Ты приседаешь рядом и осторожно касаешься почерневшего стебля кончиками пальцев. Из ладони струится мягкий серебристо-золотой свет — он не обжигает мох, лишь мягко впитывается в листья. Фиолетовая нить тает без дыма, и папоротник на глазах выпрямляется, снова наливаясь сочной зеленью.', bg: 'bg_sunlit_forest_glade', flash: 'gold', hideSprites: true },
  { speaker: 'Автор', text: 'По поляне пробегает лёгкий тёплый ветерок — словно весь лес тихо перевёл дух.', bg: 'bg_sunlit_forest_glade', hideSprites: true },
  { speaker: 'Каин', text: 'Не сожгла… Вытянула яд, не тронув корень.', bg: 'bg_sunlit_forest_glade', kain: 'shocked' },
  { speaker: 'Автор', text: 'В глубине леса раздаётся далёкий, едва слышный перезвон — словно капля упала на гладкую воду.', bg: 'bg_sunlit_forest_glade', sfx: 'sfx_forest_chime', kain: 'neutral' },
  { speaker: 'Автор', text: 'Каин настороженно поворачивает голову вглубь чащи, туда, где деревья смыкаются стеной. Секунду он молчит — затем тяжело выдыхает.', bg: 'bg_sunlit_forest_glade', kain: 'neutral' },
  { speaker: 'Каин', text: 'Она услышала твой свет. И сама открыла тропу.', bg: 'bg_sunlit_forest_glade', kain: 'neutral' },
  { speaker: 'Маруся', text: '«Она»?', bg: 'bg_sunlit_forest_glade', marusya: { outfit: 'act3_selected', emotion: 'soft' } },
  { speaker: 'Каин', text: 'Элиана. Пойдём. Но запомни одну вещь: если ты попытаешься забрать у неё Осколок силой — я не посмотрю ни на какую Искру.', bg: 'bg_sunlit_forest_glade', kain: 'cold' },

  // --- Сцена 2. Тропа к Древнему Древу ---
  { speaker: 'Автор', text: 'Вы идёте по узкой тропинке сквозь солнечную чащу. Каин шагает чуть впереди — лёгкий, бесшумный, будто тень на зелёном ковре. Его белые крылья почти не шевелятся, лишь изредка цепляют свисающие ветви.', bg: 'bg_sunlit_forest_path', music: 'bgm_cain_quiet', musicFadePause: 600, hideSprites: true },
  { speaker: 'Маруся', text: 'Слушай… а кто она вообще для тебя? Ты так за неё держишься, будто это твой последний рубеж.', bg: 'bg_sunlit_forest_path', marusya: { outfit: 'act3_selected', emotion: 'neutral' } },
  { speaker: 'Каин', text: 'Она единственная, кто никогда от меня ничего не требовал. Ни крови, ни верности, ни жертв. Когда я впервые упал сюда с порванными крыльями, она не спросила, на чьей я стороне. Просто не мешала молчать, пока я снова не смог дышать.', bg: 'bg_sunlit_forest_path', kain: 'neutral' },
  { speaker: 'Маруся', text: 'Понимаю… Тогда мне правда жаль, что сюда добралась вся эта история с Арктурусом.', bg: 'bg_sunlit_forest_path', marusya: { outfit: 'act3_selected', emotion: 'soft' } },
  { speaker: 'Каин', text: 'Знаешь, кто он?', bg: 'bg_sunlit_forest_path', kain: 'serious' },
  { speaker: 'Маруся', text: 'Да. Я видела хронику Акриды. Обычный парень, который всю жизнь боялся навязаться, а потом сломался, когда её убили. Только… из-за его боли теперь может рухнуть всё остальное.', bg: 'bg_sunlit_forest_path', marusya: { outfit: 'act3_selected', emotion: 'serious' } },
  { speaker: 'Каин', text: 'И тьма сожгла его воспоминания… Оставив только зло.', bg: 'bg_sunlit_forest_path', kain: 'serious' },
  { speaker: 'Автор', text: 'Каин ненадолго замолкает. В его светлых глазах на миг проскальзывает горькое, почти взрослое понимание.', bg: 'bg_sunlit_forest_path', kain: 'neutral' },
  { speaker: 'Каин', text: 'Люди и бессмертные слишком похожи. Когда теряешь единственное, что держало тебя на ногах, хочется сжечь всё вокруг. Разница лишь в том, кто вовремя остановится.', bg: 'bg_sunlit_forest_path', kain: 'neutral' },
  { speaker: 'Автор', text: 'Вскоре деревья расступаются, и у тебя перехватывает дыхание.', bg: 'bg_tree_gate_day', cameraTransition: 'zoom', hideSprites: true },
  { speaker: 'Автор', text: 'Прямо перед вами уходит в самое небо исполинское Древнее Древо. Его светлая, почти фарфоровая кора оплетена вьющимися белыми и золотыми цветами, а гигантская крона накрывает половину горизонта мягкой тенью. Над землёй плывут крошечные искры пыльцы.', bg: 'bg_tree_gate_day', hideSprites: true },
  { speaker: 'Автор', text: 'Подножие ствола опутано колючими лозами, но стоило вам подойти, как переплетённые корни с тихим шелестом разошлись в стороны, открывая высокую арку, полную тёплого изумрудного света.', bg: 'bg_tree_gate_day', hideSprites: true },
  { speaker: 'Каин', text: 'Дальше сама. Я буду рядом.', bg: 'bg_tree_gate_day', kain: 'neutral' },

  // --- Сцена 3. Элиана и цена Осколка Мудрости ---
  { speaker: 'Автор', text: 'Внутри Древа — огромный круглый зал, похожий на природный собор. Стены переплетены живыми корнями, с высокого потолка сквозь листву льются золотые лучи, а по центру тихо блестит крошечное прозрачное озеро, у берега которого цветут белые лилии.', bg: 'bg_tree_sanctum_day', music: 'bgm_goddess_theme', musicFadePause: 700, hideSprites: true },
  { speaker: 'Автор', text: 'На возвышении из сросшихся корней тебя встречает хрупкая девушка в лёгком светлом платье. В её длинные волосы вплетены живые цветы, а глаза цвета молодой листвы смотрят на тебя спокойно, тепло и бесконечно внимательно.', bg: 'ElianPresent', hideSprites: true },
  { speaker: 'Элиана', text: 'Здравствуй, гостья. Не бойся его — он охраняет не камень, а тишину, которую так долго искал.', bg: 'bg_tree_sanctum_day', eliana: 'soft' },
  { speaker: 'Маруся', text: 'Вы… Элиана? Богиня этого леса?', bg: 'bg_tree_sanctum_day', marusya: { outfit: 'act3_selected', emotion: 'soft' } },
  { speaker: 'Элиана', text: 'Я — его сердце. И хранительница Осколка Мудрости.', bg: 'bg_tree_sanctum_day', eliana: 'smile' },
  { speaker: 'Автор', text: 'Она медленно приподнимает ладони над грудью. В воздухе между ними, словно капля чистого звёздного света, парит вытянутый изумрудный осколок. Внутри него медленно вращаются тончайшие линии — похожие на карту созвездий или невидимые нити, связывающие разум и знания.', bg: 'bg_tree_sanctum_day', eliana: 'soft' },
  { speaker: 'Автор', text: 'Стоит задержать на кристалле взгляд, как тревога в голове стихает. Всё вдруг становится пугающе ясным — словно кто-то протёр запотевшее стекло между тобой и настоящей сутью вещей.', bg: 'bg_tree_sanctum_day', eliana: 'soft' },
  { speaker: 'Элиана', text: 'Но прежде чем ты шагнёшь к алтарю, ты должна услышать правду. Этот Осколок — главное связующее между моим телом и этим измерением. Пока он здесь, цветёт эта долина, сияет солнце… и сюда не долетает ни крик Разлома, ни гул небес.', bg: 'bg_tree_sanctum_day', eliana: 'serious' },
  { speaker: 'Каин', text: 'Элиана… хватит. Перестань говорить так, словно это уже решено. Я не позволю тебе растворить себя ради чужого мира.', bg: 'bg_tree_sanctum_day', kain: 'angry' },
  { speaker: 'Маруся', text: 'Подождите… Если я заберу его — ваше тело… и весь этот лес…', bg: 'bg_tree_sanctum_day', marusya: { outfit: 'act3_selected', emotion: 'shocked' } },
  { speaker: 'Элиана', text: 'Они потеряют опору. Свет погаснет, и тишина исчезнет.', bg: 'bg_tree_sanctum_day', eliana: 'soft' },
  { speaker: 'Элиана', text: 'Но ты сам видел чёрную нить у той поляны. Разлом уже нащупал наши корни. Если мы спрячемся и закроем глаза — мы просто умрём в тишине. Только тогда у остальных не останется даже шанса.', bg: 'bg_tree_sanctum_day', eliana: 'serious' },
  { speaker: 'Элиана', text: 'Осколок Мудрости нельзя отнять силой — он просто рассыплется в пыль. Докажи мне, Маруся… и докажи ему, что ты видишь цену того, что просишь. И что твои руки достойны нести эту тяжесть.', bg: 'bg_tree_sanctum_day', eliana: 'serious' },

  // --- Мини-игра «Корни Мудрости» ---
  { speaker: 'Автор', text: '', bg: 'bg_tree_sanctum_day', action: 'minigame_roots', hideSprites: true },

  { speaker: 'Автор', text: 'Чистый хрустальный перезвон колокольчика — нить света пронзает изумрудную призму. Линии внутри Осколка выстраиваются в живое соцветие, и связь между ним и грудью Элианы начинает тонко, болезненно рваться. Кристалл медленно плывёт вниз — прямо в твои ладони.', bg: 'bg_tree_sanctum_day', sfx: 'sfx_forest_chime', flash: 'gold', hideSprites: true },
  { speaker: 'Элиана', text: 'Ты прошла. Не потому, что не боишься… а потому, что смотришь правде в глаза.', bg: 'bg_tree_sanctum_day', eliana: 'soft' },
  { speaker: 'Автор', text: 'Ты бережно принимаешь прохладный Осколок Мудрости. По телу проходит волна ясной, звенящей тишины — а рядом с тобой замирает Каин. Он смотрит на мерцающую Элиану, и в его плечах впервые видно не холодную силу, а глухую, безоружную боль.', bg: 'bg_tree_sanctum_day', kain: 'serious' },
  {
    speaker: 'Автор', text: '', bg: 'bg_tree_sanctum_day', action: 'choices', kain: 'serious',
    choices: [
      { text: '«Мы сохраним этот мир. Я обещаю — ради тебя»', branch: 20, toast: 'Ваше обещание задело Каина глубоко ✨' },
      { text: '«Тебе больше не придётся беречь тишину в одиночку»', branch: 21, toast: 'Между вами и Каином вспыхнула тихая искра ✨' }
    ]
  },
  { speaker: 'Маруся', text: 'Послушай меня, Каин. Когда всё закончится, я не забуду, что вы отдали. Мы вернём сюда свет и сохраним этот лес. Ради тебя — чтобы у тебя снова было место, где можно просто дышать.', bg: 'bg_tree_sanctum_day', marusya: { outfit: 'act3_selected', emotion: 'serious' }, branch: 20 },
  { speaker: 'Каин', text: '…Ради меня? Смертные слишком легко бросаются клятвами.', bg: 'bg_tree_sanctum_day', kain: 'shocked', branch: 20 },
  { speaker: 'Маруся', text: 'А я свою выполню.', bg: 'bg_tree_sanctum_day', marusya: { outfit: 'act3_selected', emotion: 'soft' }, branch: 20 },
  { speaker: 'Маруся', text: 'Не смей думать, что я просто заберу камень и исчезну. Когда мы закроем Разлом, я сама помогу восстановить Древо. У тебя будет дом, Каин.', bg: 'bg_tree_sanctum_day', marusya: { outfit: 'act3_selected', emotion: 'soft' }, branch: 21 },
  { speaker: 'Каин', text: 'Смотри не передумай… Иначе я найду тебя даже через все артерии небес.', bg: 'bg_tree_sanctum_day', kain: 'soft', branch: 21 },

  { speaker: 'Автор', text: 'Элиана мягко улыбается и касается пальцами корня рядом с собой — из-под земли вырастает крошечный хрустальный бутон, внутри которого тлеет золотая искра.', bg: 'cg_seed_valley', hideSprites: true },
  { speaker: 'Элиана', text: 'Каин… иди сюда. Возьми. Это Семя Долины. Пока оно цело — и пока живы ваши слова — этот мир не умер.', bg: 'cg_seed_valley', hideSprites: true },
  { speaker: 'Автор', text: 'Каин подходит к ней, опускается на одно колено и принимает Семя так осторожно, будто держит саму её жизнь.', bg: 'cg_seed_valley', hideSprites: true },
  { speaker: 'Каин', text: 'Я сохраню его.', bg: 'cg_seed_valley', hideSprites: true },

  // --- Сцена 4. Прорыв Арктуруса, жертва Элианы и уход через разлом ---
  { speaker: 'Автор', text: 'В тот же миг купол над головой содрогается от чудовищного удара. Золотые лучи гаснут, будто кто-то захлопнул небо чёрной ладонью, а по фарфоровым корням стремительно ползут пылающие фиолетовые трещины.', bg: 'bg_ash_tree_sanctum', music: 'bgm_tension_rise_act3', sfx: 'sfx_dome_crash', sfxVolume: 0.4, flash: 'crimson', shake: true, hideSprites: true },
  { speaker: 'Автор', text: 'Из пролома в своде обрушивается тяжёлая волна пепла и холодной тьмы — и сквозь неё в центр зала неспешно шагает тёмный силуэт.', bg: 'bg_ash_tree_sanctum', hideSprites: true },
  { speaker: 'Автор', text: 'Все осколки собраны: Жизнь, Память и Мудрость.', bg: 'bg_ash_tree_sanctum', hideSprites: true },
  { speaker: 'Маруся', text: 'У нас получилось…', bg: 'bg_ash_tree_sanctum', marusya: { outfit: 'act3_selected', emotion: 'shocked' } },
  { speaker: '???', text: 'Так-так… Как удобно. Сама сломала печать. Сама собрала все три Осколка… прямо мне в руки.', bg: 'bg_ash_tree_sanctum', arcturus: 'cold', redDialogue: true },
  { speaker: 'Автор', text: 'Вы оборачиваетесь на голос позади вас.', bg: 'bg_ash_tree_sanctum', arcturus: 'cold' },
  { speaker: 'Каин', text: 'Назад! Не подходи к ней!', bg: 'bg_ash_tree_sanctum', kain: 'angry' },
  { speaker: 'Арктурус', text: 'Ты не можешь приказывать мне, ангелок.', bg: 'bg_ash_tree_sanctum', arcturus: 'angry', redDialogue: true },
  { speaker: 'Автор', text: 'Элиана впервые поднимается в полный рост. От её силуэта расходится тёплая, яростная волна жизни: из пола с треском вырываются десятки исполинских корней, намертво оплетая ноги, плечи и броню Арктуруса.', bg: 'cg_eliana_roots', flash: 'gold', shake: true, hideSprites: true },
  { speaker: 'Элиана', text: 'Каин — открывай проход. Я задержу его.', bg: 'cg_eliana_roots', hideSprites: true },
  { speaker: 'Каин', text: 'Что?.. Ты сейчас…', bg: 'cg_eliana_roots', hideSprites: true },
  { speaker: 'Элиана', text: 'Береги его покой, Маруся. Помните наше обещание…', bg: 'cg_eliana_roots', hideSprites: true },
  { speaker: 'Автор', text: 'Ты смотришь на Каина, а он на тебя.', bg: 'cg_eliana_roots', hideSprites: true },
  { speaker: 'Арктурус', text: 'Хм? Серьёзно? Что за детский са…', bg: 'cg_eliana_roots', redDialogue: true, hideSprites: true },
  { speaker: 'Автор', text: 'Элиана магией сдерживает Арктуруса из последних сил. Это ваш шанс!', bg: 'cg_eliana_roots', hideSprites: true },
  { speaker: 'Каин', text: 'Нам пора.', bg: 'bg_ash_tree_sanctum', kain: 'angry' },
  { speaker: 'Автор', text: 'Мягкая волна света отталкивает тебя к Каину.', bg: 'bg_ash_tree_sanctum', kain: 'angry' },
  { speaker: 'Каин', text: 'Элиана… Прости…', bg: 'bg_ash_tree_sanctum', kain: 'angry' },
  { speaker: 'Автор', text: 'Вспышка изумрудного огня заливает ствол Древа и заглушает яростный рёв Арктуруса. Прежде чем тьма успевает догнать вас, Каин крепко перехватывает тебя за плечи и рывком увлекает в расщелину.', bg: 'bg_ash_tree_sanctum', sfx: 'sfx_arcturus_sword', flash: 'fire', shake: true, hideSprites: true },
  { speaker: 'Автор', text: 'Арктурус рассекает корень дерева… и белое свечение гаснет. Вспыхивает пламя.', bg: 'bg_tree_fireflies', sfx: 'sfx_fire', sfxVolume: 0.55, fireEmbers: true, hideSprites: true },
  { speaker: 'Арктурус', text: 'Твою же…', bg: 'bg_tree_fireflies', arcturus: 'angry', redDialogue: true },
  { speaker: 'Автор', text: 'Последнее, что успевает мелькнуть за спиной — рой прозрачных золотых светлячков, взлетающих в пепельное небо.', bg: 'bg_tree_fireflies', hideSprites: true },
  { speaker: 'Арктурус', text: 'Найдите мне эти осколки. И притащите сюда эту девчушку!', bg: 'bg_tree_fireflies', arcturus: 'angry', monster: 'idle_side', redDialogue: true },
  { speaker: 'Автор', text: 'Гончие с рёвом срываются с места, бросаясь за вами в погоню.', bg: 'bg_tree_fireflies', sfx: 'MonsterSound', monster: 'attack', shake: true, hideSprites: true },
  { speaker: 'Автор', text: '', bg: 'bg_tree_fireflies', action: 'act3_blackout', delayMs: 3000, hideSprites: true },

  // --- Сцена 5. Возвращение в Зал Отражений и сбор четвёрки ---
  { speaker: 'Автор', text: 'Вы срываетесь из трещины портала прямо на холодный мрамор Зала Отражений. В ушах ещё стоит гул рушащегося леса и последний крик Элианы — но здесь вдруг становится оглушительно тихо.', bg: 'SpecialRoom', music: 'bgm_mirror_hall_tense', sfx: 'TeleporteSound', hideSprites: true },
  { speaker: 'Автор', text: 'Ты тяжело переводишь дыхание, прижимая к груди прохладный Осколок Мудрости. Рядом, чуть согнувшись, приземляется Каин: по его белым крыльям всё ещё осыпается серый пепел, а в сжатом кулаке слабо мерцает Семя Долины.', bg: 'SpecialRoom', hideSprites: true },
  { speaker: 'Виктор', text: 'Маруся! Ты цела? Связь с рацией оборвалась, я уже собирался вскрывать портал вслепую…', bg: 'SpecialRoom', victor: 'shocked' },
  { speaker: 'Автор', text: 'Его взгляд скользит к Каину и мгновенно становится жёстким.', bg: 'SpecialRoom', victor: 'serious' },
  { speaker: 'Виктор', text: 'А это ещё кто?', bg: 'SpecialRoom', victor: 'serious' },
  { speaker: 'Люцифер', text: 'Надо же, сколько гостей набилось в твою пыльную берлогу, Ван Арт. Искра привела домой пернатого? Выглядит так, будто его только что протащили через склеп.', bg: 'SpecialRoom', lucifer: 'smirk' },
  { speaker: 'Каин', text: 'Закрой рот, пока не проверил, насколько хорошо горит твоя гордость. Я не гость. И я пришёл забрать голову Арктуруса.', bg: 'SpecialRoom', kain: 'cold' },
  { speaker: 'Автор', text: 'Из тени у дальней колонны выходит Давид — он слегка опирается плечом о мрамор, крутя в пальцах пустой хрустальный бокал, без привычной смешинки в глазах, но с лёгкой усталой усмешкой.', bg: 'SpecialRoom', david3: 'smile' },
  { speaker: 'Давид', text: 'Ну-ну, господа, без дуэлей в прихожей. Виктор едва успел выдернуть меня из библиотеки следом за твоим сигналом, а тут уже цирк с крыльями. Маруся выглядит так, будто за последние сутки повидала больше, чем мы все за столетие. Дайте ей хоть выдохнуть.', bg: 'SpecialRoom', david3: 'smile' },
  { speaker: 'Автор', text: 'Ты оглядываешь огромный зал — и впервые осознаёшь: они все здесь. Виктор, Люцифер, Давид и Каин. Четыре совершенно разных мира, застывших в нескольких шагах друг от друга.', bg: 'SpecialRoom', hideSprites: true },
  { speaker: 'Маруся', text: 'Третий… Осколок Мудрости у нас. Но… Элиана пожертвовала собой, чтобы нас выпустить. И Арктурус уже знает, что все три кристалла собраны.', bg: 'SpecialRoom', marusya: { outfit: 'act3_selected', emotion: 'serious' } },
  { speaker: 'Автор', text: 'С лиц троих мгновенно сползает всякая ирония. Даже Люцифер медленно опускает руки и смотрит на Осколок уже без усмешки.', bg: 'SpecialRoom', lucifer: 'serious' },
  { speaker: 'Каин', text: 'Она выиграла нам минуты — не часы. Разлом сейчас доест остатки долины. Если мы будем тянуть, Арктурус сам придёт за вами.', bg: 'SpecialRoom', kain: 'serious' },

  // --- Сцена 6. План активации Терра-Замка ---
  { speaker: 'Виктор', text: 'Тогда не теряем ни секунды. Клади его сюда, Маруся.', bg: 'SpecialRoom', victor: 'serious' },
  { speaker: 'Автор', text: 'Ты по очереди опускаешь внутрь футляра Террокула все три Осколка — горячее золото Жизни, дымное серебро Памяти и ясный изумруд Мудрости.', bg: 'cg_terrocul_three_shards', hideSprites: true },
  { speaker: 'Давид', text: 'Постойте.', bg: 'cg_terrocul_three_shards', hideSprites: true },
  { speaker: 'Автор', text: 'Все оборачиваются на Давида.', bg: 'SpecialRoom', david3: 'serious' },
  { speaker: 'Давид', text: 'Вы уверены, что, соединяя все три осколка, мы сможем его остановить?', bg: 'SpecialRoom', david3: 'serious' },
  { speaker: 'Виктор', text: 'А разве есть другие варианты?', bg: 'SpecialRoom', victor: 'serious' },
  { speaker: 'Автор', text: 'Давид задумался.', bg: 'SpecialRoom', david3: 'neutral' },
  { speaker: 'Давид', text: 'Подумайте сами. Почему все осколки реагируют исключительно на Марусю?', bg: 'SpecialRoom', david3: 'serious' },
  { speaker: 'Давид', text: 'Жизнь, Память, Мудрость… И именно она может их достать. Но никак не мы.', bg: 'SpecialRoom', david3: 'serious' },
  { speaker: 'Виктор', text: 'Скорее всего, наша смертная не прикована к конкретной переменной наших миров. А значит, она не подчиняется их правилам.', bg: 'SpecialRoom', victor: 'neutral' },
  { speaker: 'Люцифер', text: 'Это понятно, но почему беда появилась именно тогда, когда появилась она?', bg: 'SpecialRoom', lucifer: 'serious' },
  { speaker: 'Каин', text: 'Может, это связано как-то с судьбой?', bg: 'SpecialRoom', kain: 'neutral' },
  { speaker: 'Автор', text: 'Все четверо смотрят на тебя.', bg: 'SpecialRoom', hideSprites: true },
  { speaker: 'Маруся', text: 'Только не говорите, что я во всём тут виновата.', bg: 'SpecialRoom', marusya: { outfit: 'act3_selected', emotion: 'shocked' } },
  { speaker: 'Виктор', text: 'К чему ты клонишь, Давид? Есть подозрения, что…', bg: 'SpecialRoom', victor: 'serious' },
  { speaker: 'Давид', text: 'Что Арктурус тоже никак не связан с нашими мирами.', bg: 'SpecialRoom', david3: 'serious' },
  { speaker: 'Люцифер', text: 'Ха! Чего?', bg: 'SpecialRoom', lucifer: 'shocked' },
  { speaker: 'Давид', text: 'Подумайте сами. Если на осколках появилась печать Разлома, а сняла её только Маруся…', bg: 'SpecialRoom', david3: 'serious' },
  { speaker: 'Давид', text: 'Неужели она является такой же сильной, как и Арктурус?', bg: 'SpecialRoom', david3: 'neutral' },
  { speaker: 'Автор', text: 'Виктор задумался.', bg: 'SpecialRoom', victor: 'serious' },
  { speaker: 'Виктор', text: 'Значит, две переменные равны между собой…', bg: 'SpecialRoom', victor: 'serious' },
  { speaker: 'Маруся', text: 'Что это всё значит?', bg: 'SpecialRoom', marusya: { outfit: 'act3_selected', emotion: 'serious' } },
  { speaker: 'Каин', text: 'Скорее всего, остановить божество Хаоса будет невозможно.', bg: 'SpecialRoom', kain: 'cold' },
  { speaker: 'Люцифер', text: 'С чего такие доводы, Кайл??', bg: 'SpecialRoom', lucifer: 'angry' },
  { speaker: 'Каин', text: 'Каин… А не Кайл.', bg: 'SpecialRoom', kain: 'cold' },
  { speaker: 'Давид', text: 'Стойте.', bg: 'SpecialRoom', david3: 'serious' },
  { speaker: 'Давид', text: 'У меня есть идея.', bg: 'SpecialRoom', david3: 'smile' },

  // --- Затемнение на 3 секунды ---
  { speaker: 'Автор', text: '', bg: 'SpecialRoom', action: 'act3_blackout', delayMs: 3000, hideSprites: true },

  { speaker: 'Виктор', text: 'У нас пара минут, пока я завершаю калибровку портала на подступы к Терра-Замку. Переведите дух. Дальше дороги назад не будет.', bg: 'SpecialRoom', victor: 'neutral' },

  { speaker: 'Автор', text: '', bg: 'SpecialRoom', action: 'act3_hub_talks', hideSprites: true },
  
  // --- Финал Акта III: Портал к Терра-Замку ---
  { speaker: 'Автор', text: 'Посреди зала вспыхивает огромный разорванный портал. С той стороны тянет серным холодом, грозой и запахом раскалённого металла.', bg: 'bg_portal_terralock', sfx: 'sfx_portal_storm', flash: 'crimson', shake: true, hideSprites: true },
  { speaker: 'Автор', text: '', bg: 'bg_portal_terralock', sfx: 'ActEnd', action: 'end_act3', hideSprites: true }
];
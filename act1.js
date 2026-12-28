// ==========================================
// РЕЕСТР РЕСУРСОВ АКТА I (С ОБНОВЛЁННЫМИ WEBP)
// ==========================================
const ACT1_PART2_ALIASES = {
  // Фоны, видео и иконки
  'bg_desert_night': 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/bg_desert_night.webp',
  'Entrance Pyramid': 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/Entrance%20Pyramid.webp',
  'bg_pyramid_entrance': 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/bg_pyramid_entrance.webp',
  'Stena Pyramid': 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/Stena%20Pyramid.webp',
  'Background Pyramid': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/Background%20Pyramid.gif.mp4',
  'oskolki reference': 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/oskolki_reference.webp',
  'Terrocul.mp4': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/Terrocul.mp4',
  'Terra-lock': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/Terra-lock.mp4',
  'Oskolok.gif': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/gemini_generated_video_2751a776.mp4',
  'Oskolok_after': 'https://github.com/artfix678/ACT-1-Files/blob/main/Gemini_Generated_Image_bdaa899ee41b8417.jpeg?raw=true',
  'oskolok_life_icon': 'https://github.com/artfix678/ACT-1-Files/blob/main/Act%20I/oskolok_life_icon.png?raw=true',

  // Спрайты монстра
  'hound_idle': 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/hound_monster.webp',
  'hound_attack': 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/MonsterAttack.webp',

  // Музыка и звуки
  'ActStart': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/ActStart.mp3',
  'bgm_desert_wind': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/bgm_desert_wind.mp3',
  'LuciferTheme': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/LuciferTheme.m4a',
  'bgm_tension_rise': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/bgm_tension_rise.mp3',
  'Oskolki Introdaction': 'https://github.com/artfix678/ACT-1-Files/raw/e4375765ed9bdc87971130a0f4504a5d4c056818/Oskolki%20Introdaction.mp3',
  'Where Vermin Crawl': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/Where%20Vermin%20Crawl.mp3',
  'Klinok': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/Klinok.mp3',
  'MonsterJump': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/MonsterJump.mp3',
  'MonsterSound': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/MosnterSound.mp3',
  'bgm_pyramid_boss': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/bgm_pyramid_boss.mp3',
  'In Yonder Ribat': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/In%20Yonder%20Ribat.mp3',
  'Halcyon Times': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/Halcyon%20Times.mp3',
  'ActEnd': 'https://github.com/artfix678/ACT-1-Files/raw/refs/heads/main/Act%20I/ActEnd.mp3'
};

// Спрайты Люцифера
const LUCIFER_SPRITES = {
  neutral: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/lucifer_neutral.png.webp',
  smirk: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/lucifer_smirk.webp',
  serious: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/lucifer_serious.webp',
  laugh: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/lucifer_laugh.webp',
  shocked: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/lucifer_shocked.webp',
  angry: 'https://raw.githubusercontent.com/artfix678/ACT-1-Files/203099b1897310bd1d03679c5c57e5ff709654e4/lucifer_serious.webp'
};

// ==========================================
// СЦЕНАРИЙ АКТА I: «СЕРЕБРО, ПЕСКИ И ОСКОЛОК ЖИЗНИ»
// ==========================================
const act1Lines = [
  // --- Сцена 1. Пустыня и появление Люцифера ---
  { speaker: 'Автор', text: 'Портал за спиной с тихим хлопком схлопывается, и ледяной сквозняк Зала Отражений мгновенно сменяется сухим, обжигающим воздухом дня.', bg: 'bg_desert_night', music: 'bgm_desert_wind' },
  { speaker: 'Автор', text: 'Под ногами хрустит песок, а впереди возвышается Пирамида. Но чем ближе к ней, тем сильнее обжигает не солнце, а неестественный могильный холод Разлома — песок покрыт тонкой коркой инея.', bg: 'bg_desert_night' },
  { speaker: 'Маруся', text: 'Ого… Вот это масштабы. И первый Осколок внутри этой громадины?', bg: 'bg_desert_night', marusya: { outfit: 'selected', emotion: 'shocked' } },
  { speaker: 'Маруся', text: 'Только… в моём мире он не настолько тёмный.', bg: 'bg_desert_night', marusya: { outfit: 'selected', emotion: 'neutral' } },
  { speaker: 'Виктор', text: 'Боюсь, что пирамида, которую ты привыкла видеть в своём мире, куда сильнее отличается от наших измерений.', bg: 'Entrance Pyramid', victor: 'neutral' },
  { speaker: 'Виктор', text: 'Странно, впервые вижу такие сгустки энергии. Нужно узнать, в каком он состоянии, иначе…', bg: 'Entrance Pyramid', victor: 'serious' },
  { speaker: 'Голос из темноты', text: '… иначе придётся объяснить мне, какого чёрта бледный кровосос забыл на границе моих владений.', bg: 'Entrance Pyramid', music: 'LuciferTheme', lockMusicUntil: 'bg_pyramid_entrance', crimsonVignette: true },
  { speaker: 'Автор', text: 'На вершине ближайшего бархана, у самой скалы, вспыхивает багровое пламя. Из огненного вихря неспешно спускается высокий мужчина с чёрными волосами и хищной, ленивой ухмылкой.', bg: 'Entrance Pyramid', flash: 'crimson' },
  { speaker: 'Автор', text: 'В его глазах пляшут алые отсветы, а каждый шаг оставляет на холодном песке тлеющие угольки, которые тут же шипят, соприкасаясь с инеем.', bg: 'Entrance Pyramid' },
  { speaker: 'Люцифер', text: 'Надо же. Виктор Ван Арт собственной персоной. Неужели в твоём пыльном Зале закончились зеркала, что ты решил прогуляться по пустыне?', bg: 'Entrance Pyramid', lucifer: 'smirk' },
  { speaker: 'Виктор', text: 'Люцифер. Я знал, что ты почувствуешь возмущение энергии, но не думал, что явишься так быстро.', bg: 'Entrance Pyramid', victor: 'serious' },
  { speaker: 'Люцифер', text: 'Когда в небе открывается фиолетовая дыра и начинает похищать силу Преисподней, сложно оставаться в стороне.', bg: 'Entrance Pyramid', lucifer: 'neutral' },
  { speaker: 'Автор', text: 'Люцифер переводит цепкий, оценивающий взгляд на Марусю. Он медленно обходит её по кругу, словно разглядывает редкую, но хрупкую безделушку.', bg: 'Entrance Pyramid' },
  { speaker: 'Люцифер', text: 'А это ещё что за недоразумение? Смертная? Серьёзно, Виктор? Ты привёл девчонку спасать миры? Да она рассыплется от первого же сквозняка в Пирамиде.', bg: 'Entrance Pyramid', lucifer: 'smirk' },
  { speaker: 'Маруся', text: 'Как будто ты меня лучше знаешь…', bg: 'Entrance Pyramid', marusya: { outfit: 'selected', emotion: 'serious' } },
  { speaker: 'Люцифер', text: 'О, она ещё и разговаривает! Какая прелесть. Послушай меня, крошка: это не сказка на ночь. Внутри этой гробницы обитают тени, которые рвут плоть быстрее, чем ты успеешь моргнуть.', bg: 'Entrance Pyramid', lucifer: 'laugh' },
  { speaker: 'Виктор', text: 'Хватит, Люцифер. В ней пробудилась Первородная Искра. Только она способна коснуться Осколка Жизни и не сгореть дотла.', bg: 'Entrance Pyramid', victor: 'serious' },
  { speaker: 'Люцифер', text: 'Искра? В ней? Не смеши меня. Я не чувствую от неё ни капли ауры. Обычная человеческая девчонка с испуганными глазами.', bg: 'Entrance Pyramid', lucifer: 'serious' },
  {
    speaker: 'Автор', text: '', bg: 'Entrance Pyramid', action: 'choices',
    choices: [
      { text: '«Зато я не размахиваюсь словами, чтобы казаться внушительнее»', branch: 1, toast: '+Реакция Люцифера 🔥' },
      { text: '«Виктор знает, что делает, в отличие от тебя»', branch: 2, toast: '+Реакция Виктора ❄️' },
      { text: '«Мне плевать, веришь ты или нет. Просто покажи дорогу»', branch: 3, toast: null }
    ]
  },
  { speaker: 'Маруся', text: 'Зато я не размахиваюсь словами на каждом шагу, чтобы казаться внушительнее. Моя сила при мне.', bg: 'Entrance Pyramid', marusya: { outfit: 'selected', emotion: 'smile' }, branch: 1 },
  { speaker: 'Люцифер', text: 'Ха! А у крошки, оказывается, есть когти. Мне начинает нравиться твой характер, смертная.', bg: 'Entrance Pyramid', lucifer: 'smirk', branch: 1 },
  { speaker: 'Маруся', text: 'Виктор хотя бы пытается спасти оба мира, а ты пока только тратишь время на пустую болтовню.', bg: 'Entrance Pyramid', marusya: { outfit: 'selected', emotion: 'serious' }, branch: 2 },
  { speaker: 'Виктор', text: 'Благодарю за доверие, Маруся. Люцифер всегда предпочитал эффектные речи делу.', bg: 'Entrance Pyramid', victor: 'soft', branch: 2 },
  { speaker: 'Маруся', text: 'Мне абсолютно всё равно, веришь ты мне или нет. Нам нужен Осколок Жизни, так что просто не мешай.', bg: 'Entrance Pyramid', marusya: { outfit: 'selected', emotion: 'neutral' }, branch: 3 },
  { speaker: 'Люцифер', text: 'Хм. Ни страха, ни паники. Ладно, посмотрим, надолго ли хватит твоего хладнокровия.', bg: 'Entrance Pyramid', lucifer: 'serious', branch: 3 },
  { speaker: 'Люцифер', text: 'Значит, вы пришли за тем же, что и я… Тогда пройдёмте за мной.', bg: 'Entrance Pyramid', lucifer: 'neutral' },

  // --- Сцена 2. Вход в Пирамиду, Террокул и нападение Гончей ---
  { speaker: 'Автор', text: 'Вы поднимаетесь по широким каменным ступеням ко входу в Пирамиду. Массивные врата покрыты глубокими трещинами, из которых сочится густой туман Разлома.', bg: 'bg_pyramid_entrance', music: 'bgm_tension_rise', fadeTransition: true, zoomIn: true },
  { speaker: 'Маруся', text: 'Виктор, я хотела спросить. Для чего вообще нужны эти кристаллы? Что мы собираемся с ними делать?', bg: 'Stena Pyramid', marusya: { outfit: 'selected', emotion: 'neutral' } },
  { speaker: 'Виктор', text: 'Каждый мир во вселенной объединяет особая элементальная энергия, запечатанная в различные формообразующие тела. Это могут быть кристаллы, осколки и печати.', bg: 'oskolki reference', music: 'Oskolki Introdaction', victor: 'soft' },
  { speaker: 'Виктор', text: 'Каждый осколок измерений можно преобразовать в Террокул — устройство, способное хранить в себе силу и мудрость нескольких миров.', bg: 'Terrocul.mp4', waitVideo: true, hideSprites: true },
  { speaker: 'Виктор', text: 'С помощью Террокула можно запустить Терра-замок, способный активировать терминал, выпустив всю мощность трёх помещённых внутрь него осколков, тем самым…', bg: 'Terra-lock', waitVideo: true, hideSprites: true },
  { speaker: 'Маруся', text: 'Простым языком.', bg: 'Stena Pyramid', marusya: { outfit: 'selected', emotion: 'neutral' } },
  { speaker: 'Виктор', text: 'Проще говоря… Они нужны, чтобы запечатать Арктуруса в стазис-капсулу.', bg: 'Stena Pyramid', victor: 'soft' },
  { speaker: 'Маруся', text: 'Так бы сразу.', bg: 'Stena Pyramid', marusya: { outfit: 'selected', emotion: 'neutral' } },
  { speaker: 'Люцифер', text: 'Я всё ещё не понимаю, с какой целью ты взял её с собой, Ван Арт…', bg: 'Stena Pyramid', lucifer: 'serious' },
  { speaker: 'Виктор', text: 'Чтобы как-то разбавлять твоё высокомерие в этом месте.', bg: 'Stena Pyramid', victor: 'soft' },
  { speaker: 'Люцифер', text: 'Что ты сказал?..', bg: 'Stena Pyramid', lucifer: 'angry' },
  { speaker: 'Маруся', text: 'Стойте… Что это?', bg: 'Background Pyramid', music: 'Where Vermin Crawl', marusya: { outfit: 'selected', emotion: 'shocked' } },
  { speaker: 'Автор', text: 'Вы замечаете, что у входа стоит силуэт странного существа.', bg: 'Background Pyramid', monster: 'idle' },
  { speaker: 'Виктор', text: 'Осторожно. Это гончие Арктуруса.', bg: 'Background Pyramid', victor: 'serious', monster: 'idle_side' },
  { speaker: 'Люцифер', text: 'Отойдите в сторону, оба. Я просто выжгу эту дрянь до основания, и путь будет свободен.', bg: 'Background Pyramid', lucifer: 'neutral', monster: 'idle_side' },
  { speaker: 'Автор', text: 'Люцифер делает шаг вперёд, вскидывая руку. Вокруг его ладони с гулом закручивается спираль ослепительного багрового пламени.', bg: 'Background Pyramid', sfx: 'Klinok', monster: 'idle', flash: 'crimson' },
  { speaker: 'Маруся', text: 'Подожди, а свод не обрушится? Виктор говорил, что…', bg: 'Background Pyramid', marusya: { outfit: 'selected', emotion: 'shocked' } },
  { speaker: 'Автор', text: 'Но договорить она не успевает. На Вас с оглушительным визгом набрасывается тварь из сгустков тьмы!', bg: 'Background Pyramid', music: 'MonsterJump', musicLoop: false, sfx: 'MonsterSound', monster: 'attack', shake: true },
  { speaker: 'Виктор', text: 'МАРУСЯ!', bg: 'Background Pyramid', victor: 'shocked', monster: 'attack_side' },
  {
    speaker: 'Автор', text: '', bg: 'Background Pyramid', action: 'choices',
    monster: 'attack', qteSeconds: 3.5, timeoutBranch: 4,
    choices: [
      { text: 'Закрыть лицо руками и зажмуриться!', branch: 4, toast: null },
      { text: 'Выставить ладони вперёд навстречу удару!', branch: 5, toast: null }
    ]
  },
  { speaker: 'Автор', text: 'Люцифер в последний миг швыряет багровую волну пламени прямо в прыгнувшую тварь! Гончая мгновенно вспыхивает и рассыпается в чёрный пепел, но огненный вал накрывает и тебя — ты зажмуриваешься, чувствуя лишь лёгкое покалывание на коже.', bg: 'Background Pyramid', monster: 'burn', flash: 'fire', fireEmbers: true, shake: true, branch: 4 },
  { speaker: 'Автор', text: 'Люцифер швыряет багровую волну пламени прямо в прыгнувшую гончую — тварь сгорает в пепел, а из твоих выставленных ладоней вырывается ослепительный золотисто-серебристый щит, поглощая огонь!', bg: 'Background Pyramid', monster: 'burn', flash: 'gold', fireEmbers: true, shake: true, branch: 5 },
  { speaker: 'Автор', text: 'Взрывная волна бьёт прямо в тебя, но пламя и осколки тьмы просто скользят по невидимому барьеру вокруг твоего тела, не оставляя даже царапины!', bg: 'Background Pyramid', music: 'Where Vermin Crawl', flash: 'gold' },
  { speaker: 'Автор', text: 'Когда дым и песчаная пыль рассеиваются, в ушах стоит звонкая тишина. Виктор замирает с обнажённым клинком, а с лица Люцифера впервые сползает его привычная самодовольная ухмылка.', bg: 'Stena Pyramid' },
  { speaker: 'Автор', text: 'Маруся стоит посреди выжженного круга на камнях — абсолютно невредимая. На её одежде ни единого пятна копоти, а вокруг кончиков пальцев медленно тают золотые искры.', bg: 'Stena Pyramid' },
  { speaker: 'Маруся', text: 'Я цела?.. Меня же только что накрыло этим огнём…', bg: 'Stena Pyramid', marusya: { outfit: 'selected', emotion: 'shocked' } },
  { speaker: 'Люцифер', text: 'Какого… Это было пламя Преисподней. Оно плавит даже зачарованную сталь. Ты должна была превратиться в горстку пепла!', bg: 'Stena Pyramid', lucifer: 'shocked' },
  { speaker: 'Виктор', text: 'Точно… Маруся не является ни одной переменной наших измерений, поэтому она неприкосновенна для магических атак, Люцифер.', bg: 'Stena Pyramid', victor: 'soft' },
  { speaker: 'Маруся', text: 'То есть… я неуязвима для магии? Ни огонь, ни эти теневые монстры меня не пробьют?', bg: 'Stena Pyramid', marusya: { outfit: 'selected', emotion: 'serious' } },
  { speaker: 'Люцифер', text: 'Не обольщайся раньше времени. Если на тебя обрушится каменный потолок, магия вряд ли спасёт от тяжёлой глыбы. Но против заклинаний и тварей Разлома ты, похоже, настоящая крепость.', bg: 'Stena Pyramid', lucifer: 'smirk' },
  { speaker: 'Автор', text: 'Люцифер подходит ближе, глядя на неё уже совсем иначе — без прежнего высокомерия, но с жгучим, почти азартным интересом.', bg: 'Stena Pyramid' },
  { speaker: 'Люцифер', text: 'Беру свои слова назад насчёт хрупкой безделушки. С такой напарницей поход в эту гробницу обещает быть куда веселее.', bg: 'Stena Pyramid', lucifer: 'smirk' },

  // --- Сцена 3. Зал Осколка Жизни и «Печать Пирамиды» ---
  { speaker: 'Автор', text: 'Вы выходите в исполинский купольный зал. В самом его центре, над ступенчатым алтарём, парит ослепительно-золотой кристалл — Осколок Жизни.', bg: 'Oskolok.gif', music: 'bgm_pyramid_boss' },
  { speaker: 'Автор', text: 'Но путь к нему преграждает вращающееся кольцо из обсидиановых клинков и жгучих фиолетовых молний Разлома. Воздух вокруг алтаря гудит так, что вибрируют зубы.', bg: 'Oskolok.gif' },
  { speaker: 'Люцифер', text: 'Вот он. Но посмотри на барьер вокруг пьедестала — это не простая защита. Смесь древней магии и яда Разлома.', bg: 'Oskolok.gif', lucifer: 'serious' },
  { speaker: 'Автор', text: 'Люцифер поднимает с пола обломок камня и швыряет его в фиолетовое поле. Камень даже не долетает до центра — он мгновенно рассыпается в чёрный пепел!', bg: 'Oskolok.gif' },
  { speaker: 'Люцифер', text: 'Дьявол. Если я сунусь туда, меня выжжет до костей за секунду.', bg: 'Oskolok.gif', lucifer: 'angry' },
  { speaker: 'Маруся', text: 'Подожди. Ты сам сказал: это магия и энергия Разлома. Дай я попробую…', bg: 'Oskolok.gif', marusya: { outfit: 'selected', emotion: 'serious' } },
  { speaker: 'Виктор', text: 'Только не делай резких движений. Я прикрою проход, если появятся новые гончие.', bg: 'Oskolok.gif', victor: 'serious' },
  { speaker: 'Автор', text: 'Ты вытягиваешь руки перед собой. Из ладоней льётся мягкий серебристо-золотой свет, который гасит фиолетовые разряды при каждом твоём шаге. За спиной с грохотом захлопывается обсидиановая решётка, отрезая Виктора в коридоре.', bg: 'Oskolok.gif', shake: true },
  { speaker: 'Автор', text: 'Ты оказываешься в самом сердце алтаря — в полной тишине внутри бушующего купола. Прямо перед тобой на каменной плите высечены три вращающихся рунических кольца, удерживающих Осколок Жизни.', bg: 'Oskolok.gif', music: 'In Yonder Ribat' },
  { speaker: 'Автор', text: '', bg: 'Oskolok.gif', action: 'minigame_pyramid' },
  { speaker: 'Автор', text: 'Фиолетовый барьер Разлома мгновенно гаснет, рассыпаясь миллионами золотых искр, а сияющий Осколок Жизни плавно опускается прямо в раскрытые ладони Маруси!', bg: 'Oskolok_after', flash: 'gold', altarSparks: true },
  { speaker: 'Автор', text: 'Стоит кристаллу коснуться кожи, как по телу разливается невероятное, живое тепло — словно ты сделала глоток горячего чая после долгой прогулки на морозе.', bg: 'Oskolok_after', altarSparks: true },
  { speaker: 'Маруся', text: 'Получилось… Я чувствую его.', bg: 'Oskolok_after', marusya: { outfit: 'selected', emotion: 'smile' }, altarSparks: true },
  { speaker: 'Автор', text: 'В тот же миг со стороны коридора раздаётся тяжёлый грохот — это Виктор наконец пробил обсидиановую решётку и спешит в зал.', bg: 'Oskolok_after', altarSparks: true },
  { speaker: 'Виктор', text: 'Потрясающе, Маруся. Я не ошибся в тебе ни на секунду. Первый из трёх осколков теперь у нас.', bg: 'Oskolok_after', victor: 'soft', altarSparks: true },
  { speaker: 'Люцифер', text: 'Не расслабляйтесь раньше времени. Арктурус наверняка уже почувствовал, что его печать сломана. Следующий Осколок скрыт высоко в ледяных горах Северного королевства — и там нас явно встретят не с распростёртыми объятиями.', bg: 'Oskolok_after', lucifer: 'serious', altarSparks: true },
  { speaker: 'Маруся', text: 'Пусть встречают как хотят. После всего, что мы только что пережили, меня уже ничем не напугаешь.', bg: 'Oskolok_after', marusya: { outfit: 'selected', emotion: 'smile' }, altarSparks: true },
  { speaker: 'Виктор', text: 'Северное королевство? Ты говоришь про…', bg: 'Oskolok_after', victor: 'serious', altarSparks: true },
  { speaker: 'Люцифер', text: 'Именно.', bg: 'Oskolok_after', lucifer: 'neutral', altarSparks: true },
  { speaker: 'Автор', text: '', bg: 'Oskolok_after', sfx: 'ActEnd', action: 'end_act1', altarSparks: true }
];
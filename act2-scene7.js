// ==========================================
// АКТ II — СЦЕНА 7: КАМИН В БИБЛИОТЕКЕ И ФИНАЛ АКТА II
// Подключается после act2-scene6.js и дополняет ACT2_ASSETS и act2Lines
// ==========================================

const ACT2_SCENE7_BASE = 'https://raw.githubusercontent.com/artfix678/Act-II/cf811f5a201faa58909c4c421abad581d9a6536b/Scene%207%20webp/';

const ACT2_SCENE7_ASSETS = {
  // Фоны и CG Сцены 7
  'Kamin': `${ACT2_SCENE7_BASE}Kamin.webp`,
  'KaminLoc': `${ACT2_SCENE7_BASE}KaminLoc.jpeg`,
  'KaminMarusya1': `${ACT2_SCENE7_BASE}KaminMarusya1.webp`,
  'KaminMarusya2': `${ACT2_SCENE7_BASE}KaminMarusya2.webp`,
  'KaminMarusya3': `${ACT2_SCENE7_BASE}KaminMarusya3.webp`,
  'KaminMarusya4': `${ACT2_SCENE7_BASE}KaminMarusya4.webp`,
  'DavidDrink': `${ACT2_SCENE7_BASE}DavidDrink.webp`,
  'DavidKaminTalk': `${ACT2_SCENE7_BASE}DavidKaminTalk.webp`,
  'DavidLook': `${ACT2_SCENE7_BASE}DavidLook.webp`,
  'KaminDavidShock': `${ACT2_SCENE7_BASE}KaminDavidShock.webp`,

  // Кристалл «Осколок Памяти» для плашки завершения Акта II
  'OskolokMemory': 'https://github.com/artfix678/Act-II/blob/bdf5e19fbc466652dbda11e2b458f63a90bea2d4/Scene%207%20webp/OskolokMemory.webp?raw=true',

  // Звук и финальная катсцена Акта II
  'FjSound': 'https://github.com/artfix678/Act-II/raw/cf811f5a201faa58909c4c421abad581d9a6536b/Scene%207%20webp/fj.mp3',
  'ActIICutscene': 'https://github.com/artfix678/Act-II/releases/download/v1.0/ActIICutscene.mp4'
};

if (typeof ACT2_ASSETS !== 'undefined') {
  Object.assign(ACT2_ASSETS, ACT2_SCENE7_ASSETS);
}

if (typeof act2Lines !== 'undefined' && Array.isArray(act2Lines)) {
  act2Lines.push(
    // --- Возвращение в Королевскую библиотеку ---
    { speaker: 'Автор', text: 'Видение гаснет. Маруся снова стоит в библиотеке. Холод зала будто пробирает до самых костей, но теперь он ощущается иначе — как чужая застывшая скорбь.', bg: 'KorolevskiyBibInside', music: 'Lubrary', hideSprites: true },
    { speaker: 'Маруся', text: 'Её предали те, кого она защищала… А он не смог спасти её. Вот почему он хочет переписать этот мир заново.', bg: 'KorolevskiyBibInside', marusya: { outfit: 'palace_selected', emotion: 'serious' } },
    { speaker: 'Давид', text: 'Понимаю, почему тебе его жаль, Маруся. Но если он вскроет границы миров, под обломками погибнут миллионы невинных людей. Мы должны остановить его.', bg: 'KorolevskiyBibInside', david: 'talking' },
    { speaker: 'Маруся', text: 'Но… Что случилось потом? Он забрал осколок себе?', bg: 'KorolevskiyBibInside', marusya: { outfit: 'palace_selected', emotion: 'neutral' } },
    { speaker: 'Автор', text: 'Видя, как тебя бьёт мелкая дрожь после пережитого воспоминания, Давид на секунду хмурится, а затем щёлкает пальцами.', bg: 'KorolevskiyBibInside', hideSprites: true },

    // --- У камина ---
    { speaker: 'Автор', text: 'В огромном камине у трона вспыхивает яркое золотисто-рыжее пламя, мгновенно наполняя зал мягким теплом.', bg: 'Kamin', hideSprites: true },
    { speaker: 'Давид', text: 'Кто его знает. Но сидеть в морозилке после такой истории — плохая идея. Подожди секунду.', bg: 'Kamin', david: 'talking' },

    // --- Фон KaminMarusya1–4 под выбранный дворцовый наряд ---
    { speaker: 'Автор', text: 'Он заглядывает за резную ширму у колонны, где уцелели старинные дубовые шкафы дворцовых пиров, и с победной ухмылкой вытаскивает тёмную пыльную бутылку и два хрустальных кубка.', action: 'act2_kamin_marusya_bg', hideSprites: true },
    { speaker: 'Маруся', text: 'Ты серьёзно сейчас обчистил винный погреб королевы?', action: 'act2_kamin_marusya_bg', hideSprites: true },
    { speaker: 'Давид', text: 'Уверен, Акрида была бы не против. Она любила, когда в этом зале снова звучат голоса, а не только ветер. Садись поближе к огню.', action: 'act2_kamin_marusya_bg', hideSprites: true },
    { speaker: 'Автор', text: 'Вы устраиваетесь прямо на кресле у камина. Давид разливает выпивку, протягивает один тебе и садится совсем рядом, сбрасывая с плеч заснеженное пальто.', action: 'act2_kamin_marusya_bg', hideSprites: true },

    // --- Разговор у огня ---
    { speaker: 'Автор', text: 'Тёплый глоток обжигает горло и сразу снимает напряжение. Давид поворачивается к тебе, опираясь рукой о ступень за твоей спиной, и смотрит прямо в глаза без привычной насмешки.', bg: 'DavidDrink', hideSprites: true },
    { speaker: 'Давид', text: 'Отпустило немного? У тебя после того осколка лицо было белее снега за окном.', bg: 'DavidKaminTalk', hideSprites: true },
    { speaker: 'Маруся', text: 'Да… Просто не ожидала увидеть в главном злодее обычного парня, которого так сильно сломало.', bg: 'DavidLook', hideSprites: true },
    { speaker: 'Давид', text: 'Не бери на себя чужие грехи, Маруся. Ты здесь не для того, чтобы чинить сломанных богов, а чтобы выжить и вернуться домой.', bg: 'DavidKaminTalk', hideSprites: true },

    // --- Выбор финала Акта II ---
    {
      speaker: 'Автор',
      text: '',
      bg: 'DavidLook',
      action: 'choices',
      hideSprites: true,
      choices: [
        { text: '«Спасибо, что не дал мне закиснуть в этом склепе. С тобой правда проще»', branch: 40, toast: 'Между вами и Давидом проскочила искра ✨' },
        { text: '«Давай лучше выпьем за то, чтобы завтра никто не сдох»', branch: 41, toast: 'Давид в восторге от твоего характера 🔥' }
      ]
    },
    { speaker: 'Давид', text: 'Ну надо же, даже спасибо сказала. Запомню этот исторический момент. Если завтра всё пойдёт к чертям — хоть будет что вспомнить.', bg: 'DavidKaminTalk', hideSprites: true, branch: 40 },
    { speaker: 'Маруся', text: 'Не дождёшься, мы ещё и третий осколок заберём.', bg: 'DavidLook', hideSprites: true, branch: 40 },
    { speaker: 'Давид', text: 'Вот это по-нашему. Никаких розовых соплей — чисто за выживание. Чокаемся.', bg: 'DavidKaminTalk', hideSprites: true, branch: 41 },
    { speaker: 'Автор', text: 'Бокалы звонко стукаются друг о друга, и Давид смотрит на тебя с неподдельным уважением и лёгким азартом в глазах.', bg: 'DavidLook', hideSprites: true, branch: 41 },

    // --- Голос Акриды и финальная катсцена Акта II ---
    { speaker: 'Автор', text: 'Но вдруг ты замечаешь внезапно тёплый поток воздуха за спиной.', bg: 'KaminLoc', sfx: 'FjSound', hideSprites: true },
    { speaker: 'Автор', text: 'Ты слышишь далёкий холодный голос.', bg: 'KaminDavidShock', hideSprites: true },
    { speaker: '???', text: 'Помогите...', bg: 'KaminDavidShock', hideSprites: true },
    { speaker: '???', text: 'Прошу…', bg: 'KaminDavidShock', hideSprites: true },
    { speaker: 'Автор', text: '', bg: 'KaminDavidShock', action: 'cutscene_act2_finale', hideSprites: true }
  );
}
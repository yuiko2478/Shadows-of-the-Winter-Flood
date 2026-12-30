// ==========================================
// АКТ II — СЦЕНА 4: УТРО В ЛАГЕРЕ (РАЗГОВОР С АУРЕЛИЕЙ)
// Подключается после act2-scene3.js и дополняет ACT2_ASSETS и act2Lines
// ==========================================

const ACT2_SCENE4_BASE = 'https://raw.githubusercontent.com/artfix678/Act-II/2bfde74f3810c0944663a99bfe35e0c84058a511/Scene%204%20webp/';

const ACT2_SCENE4_ASSETS = {
  // Фоны и CG Сцены 4 (WEBP)
  'Memories31': `${ACT2_SCENE4_BASE}Memories31.webp`,
  'Memories32': `${ACT2_SCENE4_BASE}Memories32.webp`,
  'Memories33': `${ACT2_SCENE4_BASE}Memories33.webp`,
  'Memories34': `${ACT2_SCENE4_BASE}Memories34.webp`,
  'Memories35': `${ACT2_SCENE4_BASE}Memories35.webp`,
  'Memories36': `${ACT2_SCENE4_BASE}Memories36.webp`,
  'Memories37': `${ACT2_SCENE4_BASE}Memories37.webp`,
  'Memories38': `${ACT2_SCENE4_BASE}Memories38.webp`,
  'Memories39': `${ACT2_SCENE4_BASE}Memories39.webp`,
  'Memories40': `${ACT2_SCENE4_BASE}Memories40.webp`,
  'Memories41': `${ACT2_SCENE4_BASE}Memories41.webp`,
  'Memories42': `${ACT2_SCENE4_BASE}Memories42.webp`,
  'Memories43': `${ACT2_SCENE4_BASE}Memories43.webp`,
  'Memories44': `${ACT2_SCENE4_BASE}Memories44.webp`,
  'Memories45': `${ACT2_SCENE4_BASE}Memories45.webp`,
  'Memories46': `${ACT2_SCENE4_BASE}Memories46.webp`,

  // Музыка Сцены 4
  'FragileFantasy': 'https://github.com/artfix678/Act-II/raw/refs/heads/main/Scene%204%20webp/Fragile%20Fantasy.mp3'
};

if (typeof ACT2_ASSETS !== 'undefined') {
  Object.assign(ACT2_ASSETS, ACT2_SCENE4_ASSETS);
}

if (typeof act2Lines !== 'undefined' && Array.isArray(act2Lines)) {
  act2Lines.push(
    // --- Стык со Сценой 3: чёрный экран ~3 сек ---
    {
      speaker: 'Автор',
      text: '',
      bg: 'Memories30',
      action: 'act2_scene4_blackout',
      delayMs: 3000,
      hideSprites: true
    },

    // --- Сцена 4: Бессонная ночь и разговор с Аурелией ---
    { speaker: 'Автор', text: 'Той ночью Арк так и не смог уснуть. Он лежал, глядя в потолок, и снова и снова прокручивал в голове её улыбку, звучание голоса и это простое, почти невероятное: «До завтра». Она зацепила его глубже, чем он сам был готов признать.', bg: 'Memories31', music: 'FragileFantasy', hideSprites: true },
    {
      speaker: 'Автор',
      text: 'На следующее утро, когда отряд шумной толпой двигался к столовой, Арк заметил у края дорожки Аурелию — одну из старших вожатых. Она была единственной, рядом с кем у него не сжималось горло от страха показаться смешным.',
      bg: 'Memories32',
      action: 'act2_bg_timer',
      bgSequence: [
        { bg: 'Memories33', delayMs: 3000 }
      ],
      hideSprites: true
    },
    { speaker: 'Автор', text: 'Он замедлил шаг, пропуская отряд вперёд, и подошёл к беседке, где она сидела:', bg: 'Memories34', hideSprites: true },
    { speaker: 'Арк', text: 'Аурелия…', bg: 'Memories34', hideSprites: true },
    { speaker: 'Аурелия', text: 'Хм? О, Арк, доброе утро! Что-то случилось?', bg: 'Memories35', hideSprites: true },
    { speaker: 'Автор', text: 'Он сжал ладони в кулаки, опустив взгляд в землю и не решаясь посмотреть ей в лицо.', bg: 'Memories36', hideSprites: true },
    { speaker: 'Арк', text: 'А… как зовут ту девушку, с белыми волосами и фиолетовыми глазами?', bg: 'Memories37', hideSprites: true },
    { speaker: 'Аурелия', text: 'Ты про Акриду? Она одна из пяти Хранителей Очага.', bg: 'Memories38', hideSprites: true },
    { speaker: 'Арк', text: 'Хранители Очага?..', bg: 'Memories39', hideSprites: true },
    { speaker: 'Аурелия', text: 'Это пятеро лучших ребят, которых единогласно выбрали все отряды нашего лагеря. Они помогают новичкам, ведут за собой остальных и следят, чтобы никто не оставался в стороне. Такую роль получают только те, кому по-настоящему доверяют.', bg: 'Memories40', hideSprites: true },
    { speaker: 'Арк', text: 'И на неё все равняются…', bg: 'Memories41', hideSprites: true },
    { speaker: 'Аурелия', text: '(Негромко вздыхает) Арк, не принимай всё так близко к сердцу. Ты тоже достоин быть среди тех, за кем идут. Просто… ещё не пришло твоё время.', bg: 'Memories42', hideSprites: true },
    { speaker: 'Автор', text: 'Между ними снова повисло тяжёлое молчание. Утренний ветер шелестел в верхушках сосен, а где-то впереди звенели голоса у дверей столовой.', bg: 'Memories43', hideSprites: true },
    { speaker: 'Аурелия', text: 'Слушай, а почему ты вдруг о ней спросил? Когда ты приехал в первый день, ты вообще ни с кем из ребят не интересовался, а тут…', bg: 'Memories44', hideSprites: true },
    { speaker: 'Автор', text: 'Не дослушав её догадку, Арк резко развернулся и быстрым шагом пошёл прочь от тропинки, чувствуя, как к лицу приливает жар. Собственные чувства пугали его сильнее любого одиночества.', bg: 'Memories45', hideSprites: true },
    { speaker: 'Аурелия', text: 'А? Арк?.. Извини, я не хотела давить!.. Ох…', bg: 'Memories46', hideSprites: true }
  );
}
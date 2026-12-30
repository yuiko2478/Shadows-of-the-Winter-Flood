// ==========================================
// БАЗОВОЕ ЯДРО ВИЗУАЛЬНОЙ НОВЕЛЛЫ «ТЕНИ ЗИМНЕГО РАЗЛОМА»
// Управляет экранами, аудио, фонами, спрайтами, сохранениями и модулями актов
// (PrologLogic, Act1Logic, Act2Logic и т.д.)
// ==========================================

// 1. КОНСТАНТЫ И СОСТОЯНИЕ ДВИЖКА
const SECRET_CODE = 'GIFT2027';
const AUTH_KEY = 'marusya_rift_auth_v2';
const SAVE_KEY = 'marusya_vn_autosave_v2';
const EFFECTS_KEY = 'marusya_vn_effects_v1';
const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

const state = {
  cups: 3,
  diamonds: 150,
  outfit: 'aristocrat',
  act2Outfit: 'act2_1',
  palaceOutfit: 'palace_1',
  act3Outfit: 'act3_1',
  wardrobeUnlocked: false,
  palaceWardrobeUnlocked: false,
  unlockedActs: 3 // Пролог, Акт I и Акт II открыты (перед релизом можно поставить 1)
};

// Текущее состояние прохождения
let currentAct = 0;
let activeScriptLines = [];
let currentScriptIndex = 0;
let selectedBranch = null;

// Настройки звука, спецэффектов и каналы кроссфейда
let settingsVolume = 0.6;
let isMuted = false;
let effectsEnabled = true;
let lastMobileParticleMode = null;
let resizeParticlesTimer = null;
let activeMusicSlot = 'a';
let fadeOutTimer = null;
let fadeInTimer = null;
let delayedMusicTimer = null;
let musicSequenceId = 0;
let lockedMusicUntilBg = null;

// Таймеры SFX
let sfxStopTimer = null;
let sfxFadeTimer = null;

// Типограф текста
let typewriterTimer = null;
let typewriterBusy = false;
let typewriterSource = '';

// Состояния видео, катсцен, переходов и таймеров сцен
let videoAdvanceLocked = false;
let sceneBusyLocked = false;
let activeBgVideoSlot = 'a';
let qteRafId = null;
let nightmareActive = false;
let activeCutsceneMode = 'nightmare';
let cutsceneTimers = [];
let sceneTimers = [];
let skipCutsceneTimer = null;

// Гардероб
let wardrobeIndex = 0;
let wardrobeContext = 'story'; // 'story' | 'pause'
let activeWardrobeMode = 'base'; // 'base' | 'act2' | 'palace'
let wardrobeReturnMusic = '';

// WebAudio и секретная разблокировка актов
let audioCtx = null;
let titleClicks = [];

// ==========================================
// 2. РЕЕСТР МОДУЛЕЙ АКТОВ
// ==========================================

function getActLogic(actIndex) {
  if (actIndex === 0 && typeof PrologLogic !== 'undefined') return PrologLogic;
  if (actIndex === 1 && typeof Act1Logic !== 'undefined') return Act1Logic;
  if ((actIndex === 2 || actIndex === 'act2_scene2') && typeof Act2Logic !== 'undefined') return Act2Logic;
  if (actIndex === 3 && typeof Act3Logic !== 'undefined') return Act3Logic;
  return null;
}

function getAllActLogics() {
  return [
    typeof PrologLogic !== 'undefined' ? PrologLogic : null,
    typeof Act1Logic !== 'undefined' ? Act1Logic : null,
    typeof Act2Logic !== 'undefined' ? Act2Logic : null,
    typeof Act3Logic !== 'undefined' ? Act3Logic : null
  ].filter(Boolean);
}

// ==========================================
// 3. УТИЛИТЫ И БЕЗОПАСНАЯ РАБОТА С МЕДИА
// ==========================================

function resolveAsset(key) {
  if (!key) return ''
  if (typeof ACT3_ASSETS !== 'undefined' && ACT3_ASSETS[key]) return ACT3_ASSETS[key];
  if (typeof ACT2_ASSETS !== 'undefined' && ACT2_ASSETS[key]) return ACT2_ASSETS[key];
  if (typeof ACT1_PART2_ALIASES !== 'undefined' && ACT1_PART2_ALIASES[key]) return ACT1_PART2_ALIASES[key];
  return key;
}

function isVideoUrl(url) {
  return /\.(mp4|webm|mov)(\?|$)/i.test(String(url || ''));
}

function addSceneTimer(fn, ms) {
  const id = setTimeout(fn, ms);
  sceneTimers.push(id);
  return id;
}

function isCutsceneActive() {
  return nightmareActive;
}

function clearCutsceneTimers() {
  cutsceneTimers.forEach(clearTimeout);
  cutsceneTimers = [];
}

function beginCutsceneState(mode) {
  clearCutsceneTimers();
  nightmareActive = true;
  activeCutsceneMode = mode || 'nightmare';
}

function addCutsceneTimer(fn, ms) {
  const id = setTimeout(fn, ms);
  cutsceneTimers.push(id);
  return id;
}

function getAudioState() {
  return { muted: isMuted, volume: settingsVolume };
}

function clearAllSceneTimers() {
  sceneTimers.forEach(clearTimeout);
  sceneTimers = [];
  clearCutsceneTimers();
  clearTimeout(skipCutsceneTimer);
  sceneBusyLocked = false;
}

function safePlayMedia(mediaEl, onError) {
  if (!mediaEl) return;
  try {
    const playPromise = mediaEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        if (typeof onError === 'function') onError(err);
      });
    }
  } catch (e) {
    if (typeof onError === 'function') onError(e);
  }
}

function resetVideoElement(video) {
  if (!video) return;
  video.ontimeupdate = null;
  video.onended = null;
  video.onerror = null;
  video.onplaying = null;
  video.oncanplay = null;
  video.pause();
  video.removeAttribute('src');
  try { video.load(); } catch (e) {}
}

function getActiveMusicEl() {
  return document.getElementById(activeMusicSlot === 'a' ? 'bg-music' : 'bg-music-b');
}

function getInactiveMusicEl() {
  return document.getElementById(activeMusicSlot === 'a' ? 'bg-music-b' : 'bg-music');
}

function updateAudioToggleUI() {
  const btn = document.getElementById('audio-toggle');
  const muteBtn = document.getElementById('pm-mute-toggle');
  if (btn) btn.textContent = isMuted ? '🔇' : '🔊';
  if (muteBtn) muteBtn.textContent = isMuted ? 'Звук: Выключен 🔇' : 'Звук: Включён 🔊';
}

function toggleMuteState() {
  isMuted = !isMuted;
  const cur = getActiveMusicEl();
  if (cur) {
    if (isMuted) {
      cur.pause();
      stopSfx();
    } else if (cur.dataset.url) {
      cur.volume = settingsVolume;
      safePlayMedia(cur);
    }
  }
  updateAudioToggleUI();
}

function playMusicCrossfade(url, loopFlag = true, durationMs = 850) {
  if (!url) return;
  const cur = getActiveMusicEl();
  const nxt = getInactiveMusicEl();
  if (!cur || !nxt) return;

  clearTimeout(delayedMusicTimer);

  if (cur.dataset.url === url && !cur.paused) {
    cur.loop = loopFlag;
    return;
  }

  clearInterval(fadeOutTimer);
  clearInterval(fadeInTimer);

  const startVol = cur.paused ? 0 : cur.volume;
  const steps = 20;
  const stepMs = Math.max(25, Math.round(durationMs / steps));

  cur.onended = null;
  if (startVol > 0) {
    let s = 0;
    const oldEl = cur;
    fadeOutTimer = setInterval(() => {
      s++;
      try { oldEl.volume = Math.max(0, startVol * (1 - s / steps)); } catch (e) {}
      if (s >= steps) {
        clearInterval(fadeOutTimer);
        oldEl.pause();
        oldEl.volume = 0;
      }
    }, stepMs);
  } else {
    cur.pause();
    cur.volume = 0;
  }

  activeMusicSlot = activeMusicSlot === 'a' ? 'b' : 'a';
  nxt.onended = null;
  nxt.onerror = () => {
    clearInterval(fadeInTimer);
    nxt.pause();
    nxt.volume = 0;
  };
  nxt.dataset.url = url;
  nxt.src = url;
  nxt.loop = loopFlag;
  nxt.volume = 0;

  const audioToggle = document.getElementById('audio-toggle');
  if (audioToggle) audioToggle.classList.remove('hidden');

  if (!isMuted) {
    safePlayMedia(nxt);
    let i = 0;
    fadeInTimer = setInterval(() => {
      i++;
      try { nxt.volume = Math.min(settingsVolume, settingsVolume * (i / steps)); } catch (e) {}
      if (i >= steps) clearInterval(fadeInTimer);
    }, stepMs);
  }
  updateAudioToggleUI();
}

function playMusicWithFadePause(url, loopFlag = true, fadeOutMs = 800, pauseMs = 1000) {
  if (!url) return;
  const cur = getActiveMusicEl();
  if (cur && cur.dataset.url === url && !cur.paused) {
    cur.loop = loopFlag;
    return;
  }

  musicSequenceId++;
  const seq = musicSequenceId;
  clearTimeout(delayedMusicTimer);

  const hasPlayingMusic = cur && !cur.paused && cur.volume > 0.01;
  if (hasPlayingMusic) {
    fadeOutAllMusic(fadeOutMs, false);
    delayedMusicTimer = setTimeout(() => {
      if (seq !== musicSequenceId) return;
      playMusicCrossfade(url, loopFlag, 900);
    }, fadeOutMs + pauseMs);
  } else {
    delayedMusicTimer = setTimeout(() => {
      if (seq !== musicSequenceId) return;
      playMusicCrossfade(url, loopFlag, 900);
    }, Math.min(pauseMs, 500));
  }
}

function fadeOutAllMusic(durationMs = 700, invalidateSequence = true) {
  if (invalidateSequence) {
    musicSequenceId++;
    clearTimeout(delayedMusicTimer);
  }
  clearInterval(fadeOutTimer);
  clearInterval(fadeInTimer);

  ['bg-music', 'bg-music-b'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.onended = null;
    if (el.paused) return;
    const startVol = el.volume;
    let s = 0;
    const t = setInterval(() => {
      s++;
      try { el.volume = Math.max(0, startVol * (1 - s / 16)); } catch (e) {}
      if (s >= 16) {
        clearInterval(t);
        el.pause();
        el.volume = 0;
      }
    }, Math.max(25, Math.round(durationMs / 16)));
  });
}

function stopSfx() {
  clearTimeout(sfxStopTimer);
  clearInterval(sfxFadeTimer);
  const sfx = document.getElementById('sfx-audio');
  if (sfx) {
    sfx.pause();
    sfx.currentTime = 0;
  }
}

function playSfx(key, options = {}) {
  const url = resolveAsset(key);
  const sfx = document.getElementById('sfx-audio');
  if (!sfx || !url || isMuted) return;

  stopSfx();
  sfx.onerror = () => stopSfx();
  sfx.src = url;
  const volMult = (typeof options.volume === 'number') ? options.volume : 1;
  const targetVol = Math.min(1, (settingsVolume + 0.25) * volMult);
  sfx.volume = targetVol;
  safePlayMedia(sfx);

  if (options.maxDurationMs && options.maxDurationMs > 0) {
    const fadeMs = Math.min(options.fadeOutMs || 600, options.maxDurationMs);
    const fadeStartMs = Math.max(0, options.maxDurationMs - fadeMs);

    sfxStopTimer = setTimeout(() => {
      const steps = 14;
      const stepMs = Math.max(20, Math.round(fadeMs / steps));
      const startVol = sfx.volume;
      let i = 0;
      sfxFadeTimer = setInterval(() => {
        i++;
        try { sfx.volume = Math.max(0, startVol * (1 - i / steps)); } catch (e) {}
        if (i >= steps) {
          clearInterval(sfxFadeTimer);
          sfx.pause();
          sfx.currentTime = 0;
          sfx.volume = targetVol;
        }
      }, stepMs);
    }, fadeStartMs);
  }
}

function playSynthChime(freq, duration = 0.24) {
  if (isMuted) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.14 * settingsVolume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function restoreMusicForStep(lines, targetStep, branch) {
  if (!Array.isArray(lines) || targetStep < 0) return;
  const currentLine = lines[targetStep];
  if (currentLine && currentLine.music) return;

  let lastMusic = '';
  let lastLoop = true;
  let tempLockBg = null;

  for (let i = 0; i <= Math.min(targetStep, lines.length - 1); i++) {
    const l = lines[i];
    if (!l) continue;
    if (l.branch !== undefined && l.branch !== branch) continue;
    if (tempLockBg && l.bg === tempLockBg) tempLockBg = null;
    if (l.music && (!tempLockBg || l.music === 'LuciferTheme')) {
      lastMusic = l.music;
      lastLoop = l.musicLoop !== undefined ? l.musicLoop : true;
      if (l.lockMusicUntil) tempLockBg = l.lockMusicUntil;
    }
  }

  if (lastMusic) {
    const url = resolveAsset(lastMusic);
    if (url) playMusicCrossfade(url, lastLoop, 900);
  }
}

// ==========================================
// 4. ЭКРАНЫ, ЧАСТИЦЫ, КРИОКУЛ И ПРЕДЗАГРУЗКА
// ==========================================

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function showToast(msg) {
  const toast = document.getElementById('story-toast');
  if (!toast || !msg) return;
  toast.textContent = msg;
  toast.classList.remove('visible');
  void toast.offsetWidth;
  toast.classList.add('visible');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('visible'), 3000);
}

function isMobileViewport() {
  return window.innerWidth < 768;
}

function loadEffectsSetting() {
  try {
    const saved = localStorage.getItem(EFFECTS_KEY);
    if (saved === '0') effectsEnabled = false;
    else if (saved === '1') effectsEnabled = true;
    else effectsEnabled = !isMobileViewport();
  } catch (e) {
    effectsEnabled = !isMobileViewport();
  }
}

function updateEffectsToggleUI() {
  const btn = document.getElementById('pm-effects-toggle');
  if (btn) {
    btn.textContent = effectsEnabled
      ? 'Режим для телефона (без лагов): Выкл ✨'
      : 'Режим для телефона (без лагов): Вкл ⚡';
  }
}

function applyEffectsSetting(saveToStorage = false) {
  if (saveToStorage) {
    try { localStorage.setItem(EFFECTS_KEY, effectsEnabled ? '1' : '0'); } catch (e) {}
  }

  document.body.classList.toggle('effects-disabled', !effectsEnabled);
  const app = document.getElementById('app-container');
  if (app) app.classList.toggle('is-mobile-lite', isMobileViewport());

  const particlesLayer = document.getElementById('particles-layer');
  const sparksLayer = document.getElementById('altar-sparks-layer');

  if (!effectsEnabled) {
    if (particlesLayer) {
      particlesLayer.classList.add('hidden');
      particlesLayer.innerHTML = '';
    }
    if (sparksLayer) {
      sparksLayer.classList.remove('active');
      sparksLayer.innerHTML = '';
    }
  } else {
    if (particlesLayer) particlesLayer.classList.remove('hidden');
    initParticles();
    initAltarSparks();
    const curLine = Array.isArray(activeScriptLines) ? activeScriptLines[currentScriptIndex] : null;
    if (sparksLayer && curLine && curLine.altarSparks) sparksLayer.classList.add('active');
  }

  buildCryoSlices();
  updateEffectsToggleUI();
}

function initParticles() {
  const layer = document.getElementById('particles-layer');
  if (!layer) return;

  if (!effectsEnabled) {
    layer.innerHTML = '';
    layer.classList.add('hidden');
    return;
  }

  layer.classList.remove('hidden');
  layer.innerHTML = '';

  const isMobile = isMobileViewport();
  lastMobileParticleMode = isMobile;

  const app = document.getElementById('app-container');
  if (app) app.classList.toggle('is-mobile-lite', isMobile);

  const count = isMobile ? 8 : 24;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 7 + 6}s`;
    p.style.animationDelay = `${Math.random() * 6}s`;
    fragment.appendChild(p);
  }
  layer.appendChild(fragment);
}

function initAltarSparks() {
  const layer = document.getElementById('altar-sparks-layer');
  if (!layer) return;

  if (!effectsEnabled) {
    layer.classList.remove('active');
    layer.innerHTML = '';
    return;
  }

  const count = isMobileViewport() ? 7 : 22;
  layer.innerHTML = '<div class="altar-glow"></div>';
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'altar-spark';
    const size = Math.random() * 5 + 3;
    s.style.width = `${size}px`;
    s.style.height = `${size}px`;
    s.style.left = `${30 + Math.random() * 40}%`;
    s.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 60)}px`);
    s.style.animationDuration = `${2.5 + Math.random() * 2.8}s`;
    s.style.animationDelay = `${Math.random() * 2.5}s`;
    fragment.appendChild(s);
  }
  layer.appendChild(fragment);
}

function buildCryoSlices() {
  const box = document.getElementById('cryo-3d-object');
  if (!box || typeof ASSETS === 'undefined') return;

  if (isMobileViewport() || !effectsEnabled) {
    box.innerHTML =
      `<div class="cryo-3d-slice" style="transform:translateZ(0px);"><img src="${ASSETS.cryoculusUrl}" alt="Криокул" /></div>` +
      `<div class="cryo-3d-slice" style="transform:translateZ(2px);opacity:0.65;"><img src="${ASSETS.cryoculusUrl}" alt="Криокул" /></div>`;
    return;
  }

  let html = '';
  const total = 20;
  for (let i = 0; i < total; i++) {
    const z = ((i - total / 2) * 0.45).toFixed(2);
    const br = (0.4 + (i / total) * 0.7).toFixed(2);
    html += `<div class="cryo-3d-slice" style="transform:translateZ(${z}px);filter:brightness(${br});"><img src="${ASSETS.cryoculusUrl}" alt="Криокул" /></div>`;
  }
  box.innerHTML = html;
}

function playCryoSequence(onDone) {
  showScreen('screen-cryo-loader');
  const fill = document.getElementById('cryo-loader-fill');
  const pct = document.getElementById('cryo-loader-percent');
  const hint = document.getElementById('cryo-loader-hint');
  const hints = [
    'Пробуждаем энергию Зимнего Разлома...',
    'Синхронизируем Кристалл Небесного Щита...',
    'Открываем портал...',
    'Готово, Маруся!'
  ];
  let p = 0;
  const timer = setInterval(() => {
    p = Math.min(100, p + 4);
    if (fill) fill.style.width = `${p}%`;
    if (pct) pct.textContent = `${p}%`;
    if (hint) hint.textContent = hints[Math.min(hints.length - 1, Math.floor((p / 100) * hints.length))];
    if (p >= 100) {
      clearInterval(timer);
      setTimeout(() => { if (onDone) onDone(); }, 320);
    }
  }, 45);
}

function setRingProgress(arcId, pctId, val) {
  const clamped = Math.max(0, Math.min(100, val));
  const arc = document.getElementById(arcId);
  const pct = document.getElementById(pctId);
  if (arc) arc.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - clamped / 100));
  if (pct) pct.textContent = `${Math.round(clamped)}%`;
}

function preloadActImages(preloadKey, onDone) {
  const logic = getActLogic(preloadKey);
  const posterEl = document.getElementById('loading-poster');
  const tipEl = document.getElementById('loading-tip');

  if (posterEl && logic && typeof logic.getLoadingPoster === 'function') {
    const posterSrc = logic.getLoadingPoster(preloadKey);
    if (posterSrc) posterEl.style.backgroundImage = `url('${posterSrc}')`;
  }

  if (tipEl && logic && typeof logic.getLoadingTip === 'function') {
    tipEl.textContent = logic.getLoadingTip(preloadKey);
  }

  showScreen('screen-loading');
  setRingProgress('load-ring-arc', 'progress-percent', 0);

  const urls = (logic && typeof logic.getPreloadUrls === 'function')
    ? logic.getPreloadUrls(preloadKey)
    : [];

  let loaded = 0;
  let done = false;
  const startAt = Date.now();

  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(guard);
    setRingProgress('load-ring-arc', 'progress-percent', 100);
    const wait = Math.max(0, 1100 - (Date.now() - startAt));
    setTimeout(() => { if (onDone) onDone(); }, wait);
  };

  const guard = setTimeout(finish, 7000);

  if (logic && typeof logic.preloadMedia === 'function') {
    logic.preloadMedia(preloadKey);
  }

  if (!urls.length) {
    finish();
    return;
  }

  urls.forEach((u) => {
    const img = new Image();
    const tick = () => {
      loaded++;
      setRingProgress('load-ring-arc', 'progress-percent', Math.round((loaded / urls.length) * 100));
      if (loaded >= urls.length) finish();
    };
    img.onload = tick;
    img.onerror = tick;
    img.src = u;
  });
}

// ==========================================
// 5. ВИЗУАЛЬНЫЕ ЭФФЕКТЫ, ФОНЫ, КАМЕРА И СПРАЙТЫ
// ==========================================

function triggerFlash(type) {
  const fx = document.getElementById('fx-flash');
  if (!fx) return;
  fx.className = '';
  void fx.offsetWidth;
  fx.classList.add(`fx-${type}`);
}

function triggerShake() {
  const sg = document.getElementById('screen-game');
  if (!sg) return;
  sg.classList.remove('screen-shake-anim');
  void sg.offsetWidth;
  sg.classList.add('screen-shake-anim');
}

function spawnFireEmbers() {
  if (!effectsEnabled) return;
  const sg = document.getElementById('screen-game');
  if (!sg) return;
  const count = isMobileViewport() ? 8 : 24;
  for (let i = 0; i < count; i++) {
    const ember = document.createElement('div');
    ember.className = 'fire-ember';
    const size = Math.random() * 8 + 4;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 170;
    ember.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
    ember.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist - 40)}px`);
    sg.appendChild(ember);
    setTimeout(() => ember.remove(), 1400);
  }
}

function getBgVideoEl(slot) {
  return document.getElementById(slot === 'a' ? 'game-bg-video' : 'game-bg-video-b');
}

function clearCameraClasses(bgEl) {
  if (!bgEl) return;
  bgEl.classList.remove(
    'is-zoom-in',
    'is-cam-zoom-in',
    'is-cam-zoom-out',
    'is-slide-pan-right',
    'is-slide-pan-left',
    'is-slide-tilt-up',
    'is-door-zoom'
  );
}

function endActiveCutscene() {
  const video = document.getElementById('nightmare-video');
  const blackout = document.getElementById('game-blackout');
  const app = document.getElementById('app-container');
  const skipBtn = document.getElementById('skip-cutscene-btn');

  clearCutsceneTimers();
  nightmareActive = false;

  if (video) {
    resetVideoElement(video);
    video.classList.add('hidden');
    video.classList.remove('is-fading');
  }
  if (blackout) {
    blackout.classList.remove('is-visible', 'is-full');
    blackout.classList.add('hidden');
  }
  if (app) app.classList.remove('is-cutscene');
  if (skipBtn) skipBtn.classList.remove('visible');

  currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
  renderScriptLine(currentScriptIndex);
}

function resetGameVisuals() {
  stopTypewriter();
  hideChoices();
  stopSfx();
  clearAllSceneTimers();
  nightmareActive = false;

  getAllActLogics().forEach((logic) => {
    if (typeof logic.reset === 'function') logic.reset();
  });

  const bg = document.getElementById('game-bg');
  const prev = document.getElementById('game-bg-prev');
  const vidA = document.getElementById('game-bg-video');
  const vidB = document.getElementById('game-bg-video-b');
  const mEl = document.getElementById('game-marusya');
  const vEl = document.getElementById('game-victor');
  const lEl = document.getElementById('game-lucifer');
  const dEl = document.getElementById('game-david');
  const monEl = document.getElementById('game-monster');
  const sparks = document.getElementById('altar-sparks-layer');
  const sg = document.getElementById('screen-game');
  const cinema = document.getElementById('act1-intro-cinema');
  const wd = document.getElementById('wardrobe-overlay');
  const nm = document.getElementById('nightmare-video');
  const blk = document.getElementById('game-blackout');
  const fadeOverlay = document.getElementById('bg-transition-fade');
  const skipBtn = document.getElementById('skip-cutscene-btn');
  const app = document.getElementById('app-container');
  const gameScreen = document.getElementById('screen-game');
if (gameScreen) {
  gameScreen.classList.remove('screen-shake-anim', 'is-crimson-vignette');
}

const fxFlash = document.getElementById('fx-flash');
if (fxFlash) {
  fxFlash.classList.remove('fx-crimson', 'fx-gold', 'fx-fire');
}

  if (bg) {
    bg.style.backgroundImage = '';
    bg.dataset.url = '';
    bg.style.opacity = '1';
    clearCameraClasses(bg);
  }
  if (prev) prev.style.backgroundImage = '';

  [vidA, vidB].forEach((vid) => {
    if (!vid) return;
    clearTimeout(vid._hideT);
    resetVideoElement(vid);
    vid.classList.add('hidden');
    vid.style.opacity = '0';
    vid.dataset.url = '';
    vid.dataset.fadingOut = '';
  });

  activeBgVideoSlot = 'a';
  [mEl, vEl, lEl, dEl, monEl].forEach((el) => { if (el) el.classList.add('hidden'); });
  if (monEl) monEl.classList.remove('is-idle', 'is-attacking', 'is-burning', 'is-side-left', 'is-behind');
  if (sparks) sparks.classList.remove('active');
  if (sg) sg.classList.remove('is-crimson-vignette');
  if (cinema) cinema.classList.remove('active');
  if (wd) wd.classList.remove('active');
  if (nm) {
    resetVideoElement(nm);
    nm.classList.add('hidden');
    nm.classList.remove('is-fading');
  }
  if (blk) {
    blk.classList.remove('is-visible', 'is-full');
    blk.classList.add('hidden');
  }
  if (fadeOverlay) fadeOverlay.classList.remove('is-active');
  if (skipBtn) skipBtn.classList.remove('visible');
  if (app) app.classList.remove('is-cutscene');

  videoAdvanceLocked = false;
  lockedMusicUntilBg = null;
}

function applyBackground(line) {
  const url = resolveAsset(line.bg);
  if (!url) return;
  const bg = document.getElementById('game-bg');
  const prev = document.getElementById('game-bg-prev');
  const vidA = document.getElementById('game-bg-video');
  const vidB = document.getElementById('game-bg-video-b');
  const fadeOverlay = document.getElementById('bg-transition-fade');
  const dlg = document.getElementById('game-dialogue');
  const hint = document.getElementById('dialogue-hint');
  if (!bg || !prev) return;

  const unlockVideoAdvance = () => {
    videoAdvanceLocked = false;
    if (dlg) dlg.classList.remove('is-video-locked');
    if (hint) hint.textContent = 'НАЖМИТЕ В ЛЮБОМ МЕСТЕ ДЛЯ ПРОДОЛЖЕНИЯ ▶';
  };

  // Видеофон
  if (isVideoUrl(url)) {
    const curVid = getBgVideoEl(activeBgVideoSlot);
    const alreadyPlaying = curVid && curVid.dataset.url === url && !curVid.classList.contains('hidden') && curVid.dataset.fadingOut !== '1';

    if (!alreadyPlaying) {
      const oldVid = curVid;
      activeBgVideoSlot = activeBgVideoSlot === 'a' ? 'b' : 'a';
      const newVid = getBgVideoEl(activeBgVideoSlot);
      if (!newVid) { unlockVideoAdvance(); return; }

      clearTimeout(newVid._hideT);
      newVid.dataset.fadingOut = '';
      newVid.onended = null;
      newVid.onerror = null;
      newVid.oncanplay = null;
      newVid.dataset.url = url;
      newVid.playsInline = true;
      newVid.setAttribute('playsinline', '');
      newVid.setAttribute('webkit-playsinline', '');
      newVid.muted = true;
      newVid.defaultMuted = true;
      newVid.setAttribute('muted', '');
      newVid.loop = !line.waitVideo;

      newVid.style.zIndex = '3';
      if (oldVid) oldVid.style.zIndex = '2';
      newVid.style.transition = 'none';
      newVid.style.opacity = '0';
      newVid.classList.remove('hidden');
      newVid.src = url;
      newVid.load();

      let revealed = false;
      const revealNewVideo = () => {
        if (revealed || newVid.dataset.url !== url) return;
        revealed = true;
        clearTimeout(revealGuard);
        void newVid.offsetWidth;
        newVid.style.transition = 'opacity 0.6s ease';
        newVid.style.opacity = '1';

        if (oldVid && !oldVid.classList.contains('hidden')) {
          clearTimeout(oldVid._hideT);
          oldVid.dataset.fadingOut = '1';
          oldVid._hideT = setTimeout(() => {
            resetVideoElement(oldVid);
            oldVid.classList.add('hidden');
            oldVid.style.opacity = '0';
            oldVid.dataset.url = '';
            oldVid.dataset.fadingOut = '';
          }, 650);
        }
      };

      const revealGuard = setTimeout(revealNewVideo, 1100);
      newVid.addEventListener('loadeddata', revealNewVideo, { once: true });
      newVid.addEventListener('playing', revealNewVideo, { once: true });
      newVid.oncanplay = () => {
        if (newVid.dataset.url === url && newVid.paused) {
          safePlayMedia(newVid, (err) => {
            if (err && err.name === 'AbortError') return;
            if (line.waitVideo) unlockVideoAdvance();
          });
        }
      };

      safePlayMedia(newVid, (err) => {
        if (err && err.name === 'AbortError') return;
        if (line.waitVideo) unlockVideoAdvance();
      });
    } else {
      curVid.loop = !line.waitVideo;
      if (curVid.paused) safePlayMedia(curVid);
    }

    const activeVid = getBgVideoEl(activeBgVideoSlot);
    if (line.waitVideo) {
      videoAdvanceLocked = true;
      if (dlg) dlg.classList.add('is-video-locked');
      if (hint) hint.textContent = 'СМОТРИТЕ СЦЕНУ...';
      if (activeVid) {
        activeVid.onended = unlockVideoAdvance;
        activeVid.onerror = unlockVideoAdvance;
      }
    } else {
      unlockVideoAdvance();
    }
    return;
  }

  unlockVideoAdvance();

  // Переход с видеофона на картинку
  const visibleVideos = [vidA, vidB].filter((v) => v && !v.classList.contains('hidden'));
  if (visibleVideos.length > 0) {
    clearCameraClasses(bg);
    bg.dataset.url = url;
    prev.style.backgroundImage = `url('${url}')`;
    bg.style.transition = 'none';
    bg.style.backgroundImage = `url('${url}')`;
    bg.style.opacity = '1';
    if (line.zoomIn) {
      void bg.offsetWidth;
      bg.classList.add('is-zoom-in');
    }

    visibleVideos.forEach((v) => {
      clearTimeout(v._hideT);
      v.dataset.fadingOut = '1';
      v.onended = null;
      v.onerror = null;
      v.oncanplay = null;
      v.style.transition = 'opacity 0.6s ease';
      v.style.opacity = '0';
      v._hideT = setTimeout(() => {
        resetVideoElement(v);
        v.classList.add('hidden');
        v.dataset.url = '';
        v.dataset.fadingOut = '';
      }, 640);
    });
    return;
  }

  const prevUrl = bg.dataset.url || '';
  if (prevUrl === url) {
    if (line.zoomIn && !bg.classList.contains('is-zoom-in')) bg.classList.add('is-zoom-in');
    return;
  }

  clearCameraClasses(bg);
  bg.dataset.url = url;

  // Кинематографичный переход камеры
  if (line.cameraTransition === 'zoom' && prevUrl) {
    bg.classList.add('is-cam-zoom-in');
    if (fadeOverlay) fadeOverlay.classList.add('is-active');
    addSceneTimer(() => {
      clearCameraClasses(bg);
      prev.style.backgroundImage = `url('${url}')`;
      bg.style.backgroundImage = `url('${url}')`;
      bg.style.opacity = '1';
      void bg.offsetWidth;
      bg.classList.add('is-cam-zoom-out');
      if (fadeOverlay) fadeOverlay.classList.remove('is-active');
    }, 520);
    return;
  }

  // Переход через мягкое затемнение
  if (line.fadeTransition && fadeOverlay) {
    fadeOverlay.classList.add('is-active');
    addSceneTimer(() => {
      prev.style.backgroundImage = `url('${url}')`;
      bg.style.backgroundImage = `url('${url}')`;
      if (line.zoomIn) {
        void bg.offsetWidth;
        bg.classList.add('is-zoom-in');
      }
      fadeOverlay.classList.remove('is-active');
    }, 420);
    return;
  }

  // Плавный двухслойный кроссфейд (с поддержкой настраиваемой длительности bgFadeMs)
  const fadeSec = line.bgFadeMs ? (line.bgFadeMs / 1000).toFixed(2) : '0.65';
  if (prevUrl) {
    prev.style.backgroundImage = `url('${prevUrl}')`;
    bg.style.transition = 'none';
    bg.style.opacity = '0';
    bg.style.backgroundImage = `url('${url}')`;
    void bg.offsetWidth;
    bg.style.transition = `opacity ${fadeSec}s ease, transform 0.8s ease`;
    bg.style.opacity = '1';
  } else {
    prev.style.backgroundImage = `url('${url}')`;
    bg.style.backgroundImage = `url('${url}')`;
    bg.style.opacity = '1';
  }
  if (line.zoomIn) bg.classList.add('is-zoom-in');
}

function fadeShow(el, srcUrl) {
  if (!el) return;
  clearTimeout(el._hideT);
  const wasHidden = el.classList.contains('hidden');
  const isChangingSrc = !!(srcUrl && el.getAttribute('src') !== srcUrl);

  if (isChangingSrc) {
    el.classList.add('is-fading');
    el.classList.remove('hidden');
    const reveal = () => {
      if (el.getAttribute('src') !== srcUrl) return;
      requestAnimationFrame(() => el.classList.remove('is-fading'));
    };
    el.onload = reveal;
    el.onerror = reveal;
    el.src = srcUrl;
    if (el.complete && el.naturalWidth > 0) reveal();
    return;
  }

  if (wasHidden) {
    el.classList.remove('hidden');
    el.classList.add('is-fading');
    void el.offsetWidth;
    el.classList.remove('is-fading');
  } else {
    el.classList.remove('is-fading');
  }
}

function fadeHide(el) {
  if (!el || el.classList.contains('hidden')) return;
  clearTimeout(el._hideT);
  el.classList.add('is-fading');
  el._hideT = setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('is-fading');
  }, 280);
}

function getCurrentOutfitId() {
  if (typeof PRELUDE_ASSETS === 'undefined') return 'aristocrat';
  return (state.outfit && PRELUDE_ASSETS.outfits[state.outfit]) ? state.outfit : 'aristocrat';
}

function renderSprites(line) {
  if (!line) return;
  const mEl = document.getElementById('game-marusya');
  const outfitEl = document.getElementById('game-outfit');
  const vEl = document.getElementById('game-victor');
  const lEl = document.getElementById('game-lucifer');
  const dEl = document.getElementById('game-david');
  const monEl = document.getElementById('game-monster');

  if (monEl) {
    if (line.monster) {
      monEl.classList.remove('is-idle', 'is-attacking', 'is-burning', 'is-side-left', 'is-behind');
      const hasSpeakingChar = !!(line.victor || line.lucifer || line.david || line.david3 || line.kain || line.eliana || line.arcturus || line.marusya);
      if (line.monster === 'idle' || line.monster === 'idle_side') {
        monEl.src = resolveAsset('hound_idle');
        monEl.classList.remove('hidden');
        monEl.classList.add('is-idle');
        if (line.monster === 'idle_side' || hasSpeakingChar) monEl.classList.add('is-side-left', 'is-behind');
      } else if (line.monster === 'attack' || line.monster === 'attack_side') {
        monEl.src = resolveAsset('hound_attack');
        monEl.classList.remove('hidden');
        monEl.classList.add('is-attacking');
        if (line.monster === 'attack_side' || hasSpeakingChar) monEl.classList.add('is-side-left', 'is-behind');
      } else if (line.monster === 'burn') {
        monEl.src = resolveAsset('hound_attack');
        monEl.classList.remove('hidden');
        void monEl.offsetWidth;
        monEl.classList.add('is-burning');
      }
    } else {
      monEl.classList.add('hidden');
      monEl.classList.remove('is-idle', 'is-attacking', 'is-burning', 'is-side-left', 'is-behind');
    }
  }

  if (line.hideSprites) {
    fadeHide(mEl);
    fadeHide(vEl);
    fadeHide(lEl);
    fadeHide(dEl);
    return;
  }

  if (line.marusya && typeof PRELUDE_ASSETS !== 'undefined') {
    const usePalaceSelected = line.marusya.outfit === 'palace_selected';
    const useAct2Selected = line.marusya.outfit === 'act2_selected';
    const useAct3Selected = line.marusya.outfit === 'act3_selected';
    const useSelected = line.marusya.outfit === 'selected';
    const emotionKey = line.marusya.emotion || 'neutral';

    let url = PRELUDE_ASSETS.outfits.aristocrat;
    if (usePalaceSelected && typeof ACT2_PALACE_OUTFITS !== 'undefined') {
      url = ACT2_PALACE_OUTFITS[state.palaceOutfit] || ACT2_PALACE_OUTFITS.palace_1;
    } else if (useAct2Selected && typeof ACT2_OUTFITS !== 'undefined') {
      url = ACT2_OUTFITS[state.act2Outfit] || ACT2_OUTFITS.act2_1;
    } else if (useAct3Selected && typeof ACT3_OUTFITS !== 'undefined') {
      url = ACT3_OUTFITS[state.act3Outfit] || ACT3_OUTFITS.act3_1;
      } else {
      const outfitKey = useSelected ? getCurrentOutfitId() : (line.marusya.outfit || 'home');
      url = outfitKey === 'home'
        ? (PRELUDE_ASSETS.emotions[emotionKey] || PRELUDE_ASSETS.emotions.neutral)
        : (PRELUDE_ASSETS.outfits[outfitKey] || PRELUDE_ASSETS.outfits.aristocrat);
    }

    if (outfitEl && url) outfitEl.src = url;
    fadeShow(mEl);
  } else {
    fadeHide(mEl);
  }

  if (line.victor && typeof PRELUDE_ASSETS !== 'undefined' && PRELUDE_ASSETS.victor[line.victor]) {
    fadeShow(vEl, PRELUDE_ASSETS.victor[line.victor]);
  } else {
    fadeHide(vEl);
  }

  if (line.lucifer && typeof LUCIFER_SPRITES !== 'undefined' && LUCIFER_SPRITES[line.lucifer]) {
    fadeShow(lEl, LUCIFER_SPRITES[line.lucifer]);
  } else {
    fadeHide(lEl);
  }

  if (dEl) dEl.classList.remove('is-david3', 'is-kain');

if (line.david && typeof DAVID_SPRITES !== 'undefined' && DAVID_SPRITES[line.david]) {
  fadeShow(dEl, DAVID_SPRITES[line.david]);
} else if (line.david3 && typeof DAVID_ACT3_SPRITES !== 'undefined' && DAVID_ACT3_SPRITES[line.david3]) {
  if (dEl) dEl.classList.add('is-david3');
  fadeShow(dEl, DAVID_ACT3_SPRITES[line.david3]);
} else if (line.kain && typeof KAIN_SPRITES !== 'undefined' && KAIN_SPRITES[line.kain]) {
  if (dEl) dEl.classList.add('is-kain');
  fadeShow(dEl, KAIN_SPRITES[line.kain]);
} else if (line.eliana && typeof ELIANA_SPRITES !== 'undefined' && ELIANA_SPRITES[line.eliana]) {
  fadeShow(dEl, ELIANA_SPRITES[line.eliana]);
} else if (line.arcturus && typeof ARCTURUS_SPRITES !== 'undefined' && ARCTURUS_SPRITES[line.arcturus]) {
  fadeShow(dEl, ARCTURUS_SPRITES[line.arcturus]);
} else {
  fadeHide(dEl);
}
}

// ==========================================
// 6. ТИПОГРАФ, ВЫБОРЫ И QTE ТАЙМЕР
// ==========================================

function stopTypewriter() {
  clearTimeout(typewriterTimer);
  typewriterBusy = false;
}

function runTypewriter(el, str) {
  stopTypewriter();
  typewriterSource = str || '';
  if (!el) return;
  el.textContent = '';
  if (!typewriterSource) return;

  let idx = 0;
  typewriterBusy = true;
  const tick = () => {
    if (!typewriterBusy) return;
    idx++;
    el.textContent = typewriterSource.slice(0, idx);
    if (idx >= typewriterSource.length) {
      typewriterBusy = false;
      return;
    }
    typewriterTimer = setTimeout(tick, 22);
  };
  typewriterTimer = setTimeout(tick, 22);
}

function stopQteTimer() {
  if (qteRafId) {
    cancelAnimationFrame(qteRafId);
    qteRafId = null;
  }
}

function hideChoices() {
  stopQteTimer();
  const box = document.getElementById('game-choices');
  if (box) {
    box.classList.add('hidden');
    box.innerHTML = '';
  }
}

function renderChoices(line) {
  const box = document.getElementById('game-choices');
  if (!box || !Array.isArray(line.choices)) return;
  hideChoices();
  box.innerHTML = '';

  let fillEl = null;
  let labelEl = null;
  if (line.qteSeconds) {
    const wrap = document.createElement('div');
    wrap.className = 'qte-timer-wrap';
    labelEl = document.createElement('div');
    labelEl.className = 'qte-timer-label';
    labelEl.textContent = `БЫСТРЕЕ! ВЫБЕРИ ДЕЙСТВИЕ (${line.qteSeconds.toFixed(1)}с)`;
    const track = document.createElement('div');
    track.className = 'qte-timer-track';
    fillEl = document.createElement('div');
    fillEl.className = 'qte-timer-fill';
    track.appendChild(fillEl);
    wrap.appendChild(labelEl);
    wrap.appendChild(track);
    box.appendChild(wrap);
  }

  const list = document.createElement('div');
  list.className = 'choice-list';
  line.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn';
    btn.textContent = choice.text;
    btn.style.animation = `choiceIn 0.3s ease ${i * 0.07}s both`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectChoice(choice);
    });
    list.appendChild(btn);
  });
  box.appendChild(list);
  box.classList.remove('hidden');

  if (line.qteSeconds && fillEl) {
    const totalMs = line.qteSeconds * 1000;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const left = Math.max(0, totalMs - elapsed);
      const ratio = left / totalMs;
      fillEl.style.width = `${(ratio * 100).toFixed(1)}%`;
      if (labelEl) labelEl.textContent = `БЫСТРЕЕ! ВЫБЕРИ ДЕЙСТВИЕ (${(left / 1000).toFixed(1)}с)`;
      if (left <= 0) {
        qteRafId = null;
        selectChoice({ branch: line.timeoutBranch ?? 4, toast: null });
        return;
      }
      qteRafId = requestAnimationFrame(step);
    };
    qteRafId = requestAnimationFrame(step);
  }
}

function selectChoice(choice) {
  selectedBranch = typeof choice.branch === 'number' ? choice.branch : null;
  let toastText = ('toast' in choice) ? choice.toast : null;
  const logic = getActLogic(currentAct);
  if (!('toast' in choice) && logic && typeof logic.getChoiceToast === 'function') {
    toastText = logic.getChoiceToast(choice);
  }
  if (toastText) showToast(toastText);
  hideChoices();
  currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
  renderScriptLine(currentScriptIndex);
}

// ==========================================
// 7. ГАРДЕРОБ (ДЕЛЕГИРОВАНИЕ В МОДУЛИ АКТОВ)
// ==========================================

function getActiveWardrobeConfig() {
  if (activeWardrobeMode === 'act3' && typeof Act3Logic !== 'undefined' && typeof Act3Logic.getWardrobeConfig === 'function') {
    return Act3Logic.getWardrobeConfig();
  }
  if ((activeWardrobeMode === 'palace' || activeWardrobeMode === 'act2') && typeof Act2Logic !== 'undefined' && typeof Act2Logic.getWardrobeConfig === 'function') {
    const cfg = Act2Logic.getWardrobeConfig(activeWardrobeMode);
    if (cfg) return cfg;
  }
  if (typeof PrologLogic !== 'undefined' && typeof PrologLogic.getBaseWardrobeConfig === 'function') {
    return PrologLogic.getBaseWardrobeConfig();
  }
  return {
    list: typeof WARDROBE_OUTFITS !== 'undefined' ? WARDROBE_OUTFITS : [],
    map: typeof PRELUDE_ASSETS !== 'undefined' ? PRELUDE_ASSETS.outfits : {},
    currentId: state.outfit || 'aristocrat',
    mode: 'base'
  };
}

function buildWardrobeUI() {
  const sg = document.getElementById('screen-game');
  if (!sg || document.getElementById('wardrobe-overlay')) return;
  const ov = document.createElement('div');
  ov.id = 'wardrobe-overlay';
  ov.innerHTML = `
    <div class="wardrobe-stage"><img id="wardrobe-outfit" alt="Наряд" /></div>
    <div class="wardrobe-panel">
      <div class="wardrobe-controls">
        <button id="wardrobe-prev" class="wardrobe-arrow" aria-label="Назад">‹</button>
        <p id="wardrobe-name" class="wardrobe-name">Свитер и джинсы</p>
        <button id="wardrobe-next" class="wardrobe-arrow" aria-label="Вперёд">›</button>
      </div>
      <div id="wardrobe-dots" class="wardrobe-dots"></div>
      <button id="wardrobe-confirm" class="btn-primary" style="max-width:250px;">Готово</button>
    </div>`;
  sg.appendChild(ov);

  ov.querySelector('#wardrobe-prev').addEventListener('click', (e) => {
    e.stopPropagation();
    const len = getActiveWardrobeConfig().list.length;
    if (!len) return;
    wardrobeIndex = (wardrobeIndex - 1 + len) % len;
    updateWardrobeView();
  });
  ov.querySelector('#wardrobe-next').addEventListener('click', (e) => {
    e.stopPropagation();
    const len = getActiveWardrobeConfig().list.length;
    if (!len) return;
    wardrobeIndex = (wardrobeIndex + 1) % len;
    updateWardrobeView();
  });
  ov.querySelector('#wardrobe-confirm').addEventListener('click', (e) => {
    e.stopPropagation();
    confirmWardrobe();
  });
}

function updateWardrobeView() {
  const cfg = getActiveWardrobeConfig();
  const item = cfg.list[wardrobeIndex];
  if (!item) return;
  const img = document.getElementById('wardrobe-outfit');
  const name = document.getElementById('wardrobe-name');
  const dots = document.getElementById('wardrobe-dots');
  if (img && cfg.map && cfg.map[item.id]) img.src = cfg.map[item.id];
  if (name) name.textContent = item.label;
  if (dots) {
    dots.innerHTML = cfg.list
      .map((_, i) => `<span class="wardrobe-dot${i === wardrobeIndex ? ' active' : ''}"></span>`)
      .join('');
  }
}

function openWardrobe(context = 'story', modeOverride = null) {
  buildWardrobeUI();
  wardrobeContext = context;
  state.wardrobeUnlocked = true;

  if (modeOverride) activeWardrobeMode = modeOverride;
  else if (currentAct === 3) activeWardrobeMode = 'act3';
  else if (currentAct === 2) activeWardrobeMode = state.palaceWardrobeUnlocked ? 'palace' : 'act2';
  else activeWardrobeMode = 'base';

  if (activeWardrobeMode === 'palace') state.palaceWardrobeUnlocked = true;

  const cfg = getActiveWardrobeConfig();
  const idx = cfg.list.findIndex((o) => o.id === cfg.currentId);
  wardrobeIndex = idx >= 0 ? idx : 0;
  updateWardrobeView();

  const curMusic = getActiveMusicEl();
  let fallbackMusic = '';
  if (activeWardrobeMode === 'act3' && typeof Act3Logic !== 'undefined' && typeof Act3Logic.getWardrobeReturnMusic === 'function') {
    fallbackMusic = Act3Logic.getWardrobeReturnMusic();
  } else if ((activeWardrobeMode === 'palace' || activeWardrobeMode === 'act2') && typeof Act2Logic !== 'undefined' && typeof Act2Logic.getWardrobeReturnMusic === 'function') {
    fallbackMusic = Act2Logic.getWardrobeReturnMusic(activeWardrobeMode);
  } else if (typeof PrologLogic !== 'undefined' && typeof PrologLogic.getWardrobeReturnMusic === 'function') {
    fallbackMusic = PrologLogic.getWardrobeReturnMusic();
  }

  wardrobeReturnMusic = (curMusic && curMusic.dataset.url) ? curMusic.dataset.url : fallbackMusic;

  if (typeof PRELUDE_ASSETS !== 'undefined' && PRELUDE_ASSETS.bgmFrequen) {
    playMusicCrossfade(PRELUDE_ASSETS.bgmFrequen, true, 600);
  }

  const dlg = document.getElementById('game-dialogue');
  const wd = document.getElementById('wardrobe-overlay');
  if (dlg) dlg.classList.add('hidden');
  if (wd) wd.classList.add('active');
}

function confirmWardrobe() {
  const cfg = getActiveWardrobeConfig();
  const chosen = cfg.list[wardrobeIndex];
  if (chosen) {
    if (cfg.mode === 'act3') state.act3Outfit = chosen.id;
    else if (cfg.mode === 'palace') state.palaceOutfit = chosen.id;
    else if (cfg.mode === 'act2') state.act2Outfit = chosen.id;
    else state.outfit = chosen.id;
  }

  const wd = document.getElementById('wardrobe-overlay');
  if (wd) wd.classList.remove('active');

  if (wardrobeReturnMusic) playMusicCrossfade(wardrobeReturnMusic, true, 600);

  let toastMsg = '';
  if (cfg.mode === 'act3' && typeof Act3Logic !== 'undefined' && typeof Act3Logic.getWardrobeToast === 'function') {
    toastMsg = Act3Logic.getWardrobeToast();
  } else
  if ((cfg.mode === 'palace' || cfg.mode === 'act2') && typeof Act2Logic !== 'undefined' && typeof Act2Logic.getWardrobeToast === 'function') {
    toastMsg = Act2Logic.getWardrobeToast(cfg.mode);
  } else if (typeof PrologLogic !== 'undefined' && typeof PrologLogic.getWardrobeToast === 'function') {
    toastMsg = PrologLogic.getWardrobeToast();
  }
  if (toastMsg) showToast(toastMsg);

  if (wardrobeContext === 'story') {
    currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
    renderScriptLine(currentScriptIndex);
  } else {
    const curLine = activeScriptLines[currentScriptIndex];
    renderSprites(curLine);
    const dlg = document.getElementById('game-dialogue');
    if (dlg) {
      dlg.classList.toggle('dialogue-crimson-alert', !!(curLine && curLine.redDialogue));
      dlg.classList.remove('hidden');
    }
  }
  saveProgress();
}

// ==========================================
// 8. ОТРИСОВКА РЕПЛИКИ СЦЕНАРИЯ
// ==========================================

function resolveScriptIndex(idx) {
  let i = Math.max(0, idx);
  while (i < activeScriptLines.length) {
    const l = activeScriptLines[i];
    if (l.branch === undefined || l.branch === selectedBranch) break;
    i++;
  }
  return Math.min(i, activeScriptLines.length - 1);
}

function renderScriptLine(index) {
  index = resolveScriptIndex(index);
  const line = activeScriptLines[index];
  if (!line) return;
  currentScriptIndex = index;

  if (line.waitBgLoad && !line._bgReady) {
    const dlg = document.getElementById('game-dialogue');
    if (dlg) dlg.classList.add('hidden');
    sceneBusyLocked = true;

    const url = resolveAsset(line.bg);
    let finished = false;
    const proceed = () => {
      if (finished) return;
      finished = true;
      sceneBusyLocked = false;
      const cloned = Object.assign({}, line, { _bgReady: true });
      const blackout = document.getElementById('game-blackout');
      applyBackground(cloned);
      if (blackout) {
        blackout.classList.remove('is-visible', 'is-full');
        addSceneTimer(() => blackout.classList.add('hidden'), 620);
      }
      renderScriptLineCore(cloned);
    };

    const guard = addSceneTimer(proceed, 2500);
    if (url) {
      const img = new Image();
      img.onload = () => { clearTimeout(guard); proceed(); };
      img.onerror = () => { clearTimeout(guard); proceed(); };
      img.src = url;
    } else {
      clearTimeout(guard);
      proceed();
    }
    return;
  }

  renderScriptLineCore(line);
}

function renderScriptLineCore(line) {
  if (!line) return;

  if (lockedMusicUntilBg && line.bg === lockedMusicUntilBg) {
    lockedMusicUntilBg = null;
  }

  applyBackground(line);

  const sparksLayer = document.getElementById('altar-sparks-layer');
  if (sparksLayer) sparksLayer.classList.toggle('active', effectsEnabled && !!line.altarSparks);

  const sg = document.getElementById('screen-game');
  if (sg) {
    if (line.crimsonVignette) sg.classList.add('is-crimson-vignette');
    else if (line.bg === 'bg_pyramid_entrance') sg.classList.remove('is-crimson-vignette');
  }

  if (line.flash) triggerFlash(line.flash);
  if (line.shake) triggerShake();
  if (line.fireEmbers) spawnFireEmbers();

  if (line.music) {
    const musicUrl = resolveAsset(line.music);
    if (!lockedMusicUntilBg || line.music === 'LuciferTheme') {
      const loopFlag = line.musicLoop !== undefined ? line.musicLoop : true;
      if (line.musicFadePause) {
        playMusicWithFadePause(musicUrl, loopFlag, 800, line.musicFadePause);
      } else {
        playMusicCrossfade(musicUrl, loopFlag, 850);
      }

      if (line.lockMusicUntil) {
        lockedMusicUntilBg = line.lockMusicUntil;
        const cur = getActiveMusicEl();
        if (cur) {
          cur.loop = false;
          cur.onended = () => {
            if (lockedMusicUntilBg) {
              lockedMusicUntilBg = null;
              playMusicCrossfade(resolveAsset('bgm_desert_wind'), true, 900);
            }
          };
        }
      }
    }
  }

  if (line.sfx) playSfx(line.sfx, line.sfxVolume ? { volume: line.sfxVolume } : {});
  renderSprites(line);

  const dlg = document.getElementById('game-dialogue');
  const speakerEl = document.getElementById('game-speaker');
  const textEl = document.getElementById('game-text');

  // Делегирование экшенов текущему и подключённым модулям актов
  for (const logic of getAllActLogics()) {
    if (typeof logic.handleAction === 'function' && logic.handleAction(line)) {
      return;
    }
  }

  // Базовые общие экшены ядра
  if (line.action === 'choices') {
    if (dlg) dlg.classList.add('hidden');
    renderChoices(line);
    saveProgress();
    return;
  }
  if (line.action === 'wardrobe') {
    openWardrobe('story', currentAct === 2 ? 'act2' : 'base');
    return;
  }

  hideChoices();

  const isNarration = !line.speaker || line.speaker === 'Автор';
  if (dlg) {
    dlg.classList.remove('hidden', 'side-left', 'side-right', 'is-narration', 'dlg-enter');
    dlg.classList.toggle('dialogue-crimson-alert', !!line.redDialogue);
    if (isNarration) {
      dlg.classList.add('is-narration');
      if (speakerEl) speakerEl.classList.add('hidden');
    } else {
      dlg.classList.add(line.speaker === 'Маруся' ? 'side-left' : 'side-right');
      if (speakerEl) {
        speakerEl.textContent = line.speaker;
        speakerEl.classList.remove('hidden');
      }
    }
    void dlg.offsetWidth;
    dlg.classList.add('dlg-enter');
  }

  runTypewriter(textEl, line.text || '');
  saveProgress();
}

function advanceScriptLine() {
  if (videoAdvanceLocked || sceneBusyLocked) return;
  const line = activeScriptLines[currentScriptIndex];

  const logic = getActLogic(currentAct);
  if (logic && typeof logic.handleAdvanceAction === 'function') {
    if (logic.handleAdvanceAction(line)) return;
  }

  if (currentScriptIndex + 1 < activeScriptLines.length) {
    currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
    renderScriptLine(currentScriptIndex);
  }
}

// ==========================================
// 9. ЗАПУСК ГЛАВ, МОДАЛЬНЫЕ ОКНА И АВТОСОХРАНЕНИЯ
// ==========================================

function saveProgress() {
  const activeScreen = document.querySelector('.screen.active');
  if (!activeScreen || activeScreen.id !== 'screen-game') return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      act: currentAct,
      step: currentScriptIndex,
      branch: selectedBranch,
      outfit: state.outfit,
      act2Outfit: state.act2Outfit,
      palaceOutfit: state.palaceOutfit,
      act3Outfit: state.act3Outfit,
      cups: state.cups,
      diamonds: state.diamonds,
      wardrobeUnlocked: state.wardrobeUnlocked,
      palaceWardrobeUnlocked: state.palaceWardrobeUnlocked,
      unlockedActs: state.unlockedActs
    }));
  } catch (e) {}
}

function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    return (d && typeof d.step === 'number') ? d : null;
  } catch (e) {
    return null;
  }
}

function getScriptLinesForAct(actIndex) {
  const logic = getActLogic(actIndex);
  if (logic && typeof logic.getScriptLines === 'function') {
    return logic.getScriptLines();
  }
  if (actIndex === 2 && typeof act2Lines !== 'undefined') return act2Lines;
  if (actIndex === 1 && typeof act1Lines !== 'undefined') return act1Lines;
  return typeof prologueLines !== 'undefined' ? prologueLines : [];
}

function renderActSelectList() {
  const list = document.getElementById('act-select-list');
  if (!list || typeof ACTS === 'undefined') return;
  list.innerHTML = '';

  ACTS.forEach((act, i) => {
    const isOpen = i < state.unlockedActs;
    const row = document.createElement('div');
    row.className = `act-row ${isOpen ? 'is-open' : 'is-locked'}`;
    row.innerHTML = `
      <div class="act-row-badge">${isOpen ? '▶' : '−'}</div>
      <button type="button" class="act-plate" ${isOpen ? '' : 'disabled'}>
        <span class="act-plate-kicker">${act.kicker}</span>
        <span class="act-plate-name">${act.name}</span>
      </button>
      ${isOpen ? '' : '<div class="act-row-lock">🔒</div>'}`;
    if (isOpen) {
      row.querySelector('.act-plate').addEventListener('click', () => {
        closeActSelectModal();
        startAct(i);
      });
    }
    list.appendChild(row);
  });
}

function openActSelectModal() {
  renderActSelectList();
  const ov = document.getElementById('act-select-overlay');
  if (!ov) return;
  ov.classList.add('active');
  ov.setAttribute('aria-hidden', 'false');
}

function closeActSelectModal() {
  const ov = document.getElementById('act-select-overlay');
  if (!ov) return;
  ov.classList.remove('active');
  ov.setAttribute('aria-hidden', 'true');
}

function startAct(index) {
  const act = typeof ACTS !== 'undefined' ? ACTS[index] : null;
  if (!act || !act.available) {
    showToast('Этот акт ещё в разработке ✨');
    return;
  }

  if (state.cups > 0) {
    state.cups--;
    const cupsEl = document.getElementById('cups-count');
    if (cupsEl) {
      cupsEl.textContent = state.cups;
      cupsEl.parentElement.classList.remove('pulse-spend');
      void cupsEl.offsetWidth;
      cupsEl.parentElement.classList.add('pulse-spend');
    }
  }

  currentAct = index;
  activeScriptLines = getScriptLinesForAct(index);
  currentScriptIndex = 0;
  selectedBranch = null;

  if (index >= 1) {
    state.wardrobeUnlocked = true;
    if (!state.outfit || state.outfit === 'home') state.outfit = 'aristocrat';
  }

  
  resetGameVisuals();
  fadeOutAllMusic(800);
  const app = document.getElementById('app-container');
  if (app) app.classList.toggle('is-act1', index === 1);

  const logic = getActLogic(index);
  if (logic && typeof logic.onPrepareStart === 'function') {
    logic.onPrepareStart();
  }

  const banner = document.getElementById('act-banner');
  const numEl = document.getElementById('act-banner-num');
  const nameEl = document.getElementById('act-banner-name');
  const dlg = document.getElementById('game-dialogue');
  if (numEl) numEl.textContent = act.kicker.toUpperCase();
  if (nameEl) nameEl.textContent = act.title.toUpperCase();
  if (dlg) dlg.classList.add('hidden');

  showScreen('screen-game');
  if (banner) banner.classList.remove('hidden');
}

function beginCurrentActAfterBanner() {
  const banner = document.getElementById('act-banner');
  if (banner) banner.classList.add('hidden');

  const logic = getActLogic(currentAct);
  if (logic && typeof logic.onBannerBegin === 'function' && logic.onBannerBegin()) {
    return;
  }

  preloadActImages(currentAct, () => {
    showScreen('screen-game');
    if (logic && typeof logic.onActStart === 'function') {
      logic.onActStart();
    } else {
      renderScriptLine(0);
    }
  });
}

function openChapterCompleteModal(mode) {
  const ov = document.getElementById('chapter-complete-overlay');
  if (!ov) return;

  const icon = document.getElementById('chapter-end-icon');
  const kicker = document.getElementById('chapter-end-kicker');
  const title = document.getElementById('chapter-end-title');
  const text = document.getElementById('chapter-end-text');
  const primary = document.getElementById('chapter-complete-primary');
  const secondary = document.getElementById('chapter-complete-secondary');

  let logic = getActLogic(0);
  if (mode === 'act1') logic = getActLogic(1);
  else if (mode === 'act2_wip' || mode === 'act2') logic = getActLogic(2);
  else if (mode === 'act3') logic = getActLogic(3);

  const cfg = (logic && typeof logic.getCompleteModalConfig === 'function')
    ? logic.getCompleteModalConfig()
    : null;

  if (cfg) {
    if (icon) {
      if (cfg.iconUrl) {
        icon.src = cfg.iconUrl;
        icon.classList.remove('hidden');
      } else {
        icon.classList.add('hidden');
      }
    }
    if (kicker) kicker.textContent = cfg.kicker;
    if (title) title.textContent = cfg.title;
    if (text) text.textContent = cfg.text;
    if (primary) {
      primary.textContent = cfg.primaryText;
      primary.onclick = () => { ov.classList.remove('active'); cfg.onPrimary(); };
    }
    if (secondary) {
      secondary.textContent = cfg.secondaryText;
      secondary.onclick = () => { ov.classList.remove('active'); cfg.onSecondary(); };
    }
  }

  ov.classList.add('active');
  ov.setAttribute('aria-hidden', 'false');
}

function returnToCover() {
  resetGameVisuals();
  const app = document.getElementById('app-container');
  const banner = document.getElementById('act-banner');
  if (app) app.classList.remove('is-act1');
  if (banner) banner.classList.add('hidden');
  showScreen('screen-cover');
  if (typeof ASSETS !== 'undefined' && ASSETS.musicUrl) {
    playMusicCrossfade(ASSETS.musicUrl, true, 900);
  }
}

// ==========================================
// 10. ИНИЦИАЛИЗАЦИЯ И ОБРАБОТЧИКИ СОБЫТИЙ
// ==========================================

let engineInitialized = false;

function initNovelEngine() {
  if (engineInitialized) return;
  engineInitialized = true;

  try {
    activeScriptLines = getScriptLinesForAct(0);

    const coverBg = document.getElementById('cover-bg');
    const desktopBackdrop = document.getElementById('desktop-backdrop');
    if (typeof ASSETS !== 'undefined' && ASSETS.posterUrl) {
      if (coverBg) coverBg.style.backgroundImage = `url('${ASSETS.posterUrl}')`;
      if (desktopBackdrop) desktopBackdrop.style.backgroundImage = `url('${ASSETS.posterUrl}')`;
    }

    loadEffectsSetting();
    applyEffectsSetting(false);

    getAllActLogics().forEach((logic) => {
      if (typeof logic.init === 'function') logic.init();
    });

    window.addEventListener('resize', () => {
      clearTimeout(resizeParticlesTimer);
      resizeParticlesTimer = setTimeout(() => {
        const isMobile = isMobileViewport();
        const app = document.getElementById('app-container');
        if (app) app.classList.toggle('is-mobile-lite', isMobile);
        if (isMobile !== lastMobileParticleMode) {
          buildCryoSlices();
          if (effectsEnabled) {
            initParticles();
            initAltarSparks();
          }
        }
      }, 220);
    });

    const saved = readSave();
    if (saved) {
      if (saved.unlockedActs) state.unlockedActs = Math.max(state.unlockedActs, saved.unlockedActs);
      if (saved.outfit) state.outfit = saved.outfit;
      if (saved.act2Outfit) state.act2Outfit = saved.act2Outfit;
      if (saved.palaceOutfit) state.palaceOutfit = saved.palaceOutfit;
      if (saved.act3Outfit) state.act3Outfit = saved.act3Outfit;
      if (saved.wardrobeUnlocked) state.wardrobeUnlocked = true;
      if (saved.palaceWardrobeUnlocked) state.palaceWardrobeUnlocked = true;
    }

    // Кнопка быстрого звука в углу экрана
    const audioToggleBtn = document.getElementById('audio-toggle');
    if (audioToggleBtn) {
      audioToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMuteState();
      });
    }

    // Подстановка кода GIFT2027 (тест-кнопка)
    const hintCodeBtn = document.getElementById('hint-code-btn');
    if (hintCodeBtn) {
      hintCodeBtn.addEventListener('click', () => {
        const inp = document.getElementById('password-input');
        if (inp) {
          inp.value = SECRET_CODE;
          inp.focus();
        }
      });
    }

    // Проверка пароля
    const handleAuth = () => {
      const inp = document.getElementById('password-input');
      const err = document.getElementById('auth-error');
      const val = inp ? inp.value.trim().toUpperCase() : '';
      if (val === SECRET_CODE) {
        try { localStorage.setItem(AUTH_KEY, '1'); } catch (e) {}
        if (err) err.classList.add('hidden');
        if (typeof ASSETS !== 'undefined' && ASSETS.musicUrl) {
          playMusicCrossfade(ASSETS.musicUrl, true, 1000);
        }
        playCryoSequence(() => showScreen('screen-disclaimer'));
      } else if (err) {
        err.classList.remove('hidden');
        err.style.animation = 'none';
        void err.offsetWidth;
        err.style.animation = 'shakeError 0.35s ease';
      }
    };

    const authSubmit = document.getElementById('auth-submit');
    const passwordInput = document.getElementById('password-input');
    if (authSubmit) authSubmit.addEventListener('click', handleAuth);
    if (passwordInput) {
      passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleAuth();
      });
    }

    // Дисклеймер -> Обложка
    const disclaimerBtn = document.getElementById('disclaimer-accept-btn');
    if (disclaimerBtn) {
      disclaimerBtn.addEventListener('click', () => showScreen('screen-cover'));
    }

    // Секретная разблокировка всех актов (5 быстрых кликов по заголовку «Выбор акта»)
    const actSelectTitle = document.getElementById('act-select-title');
    if (actSelectTitle) {
      actSelectTitle.addEventListener('click', () => {
        const now = Date.now();
        titleClicks = titleClicks.filter((t) => now - t < 1500);
        titleClicks.push(now);
        if (titleClicks.length >= 5 && typeof ACTS !== 'undefined') {
          titleClicks = [];
          state.unlockedActs = ACTS.length;
          renderActSelectList();
          showToast('Тест-режим: все акты разблокированы ✨');
        }
      });
    }

    // Кнопка «ИГРАТЬ»
    const startGameBtn = document.getElementById('start-game-btn');
    if (startGameBtn) {
      startGameBtn.addEventListener('click', () => {
        const cur = getActiveMusicEl();
        if (cur && cur.paused && !isMuted && typeof ASSETS !== 'undefined' && ASSETS.musicUrl) {
          playMusicCrossfade(ASSETS.musicUrl, true, 700);
        }
        const save = readSave();
        const resumeOv = document.getElementById('resume-overlay');
        if (save && resumeOv) {
          resumeOv.classList.add('active');
          resumeOv.setAttribute('aria-hidden', 'false');
        } else {
          openActSelectModal();
        }
      });
    }

    // Продолжить из сохранения
    const resumeContinueBtn = document.getElementById('resume-continue-btn');
    if (resumeContinueBtn) {
      resumeContinueBtn.addEventListener('click', () => {
        const resumeOv = document.getElementById('resume-overlay');
        if (resumeOv) {
          resumeOv.classList.remove('active');
          resumeOv.setAttribute('aria-hidden', 'true');
        }

        const save = readSave();
        if (!save) { openActSelectModal(); return; }

        currentAct = save.act || 0;
        activeScriptLines = getScriptLinesForAct(currentAct);
        selectedBranch = save.branch ?? null;
        if (save.outfit) state.outfit = save.outfit;
        if (save.act2Outfit) state.act2Outfit = save.act2Outfit;
        if (save.palaceOutfit) state.palaceOutfit = save.palaceOutfit;
        if (save.act3Outfit) state.act3Outfit = save.act3Outfit;
        if (save.wardrobeUnlocked) state.wardrobeUnlocked = true;
        if (save.palaceWardrobeUnlocked) state.palaceWardrobeUnlocked = true;

        resetGameVisuals();
        fadeOutAllMusic(700);

        const app = document.getElementById('app-container');
        if (app) app.classList.toggle('is-act1', currentAct === 1);

        const logic = getActLogic(currentAct);
        const preloadKey = (logic && typeof logic.getPreloadKeyForStep === 'function')
          ? logic.getPreloadKeyForStep(save.step)
          : currentAct;

        preloadActImages(preloadKey, () => {
          showScreen('screen-game');
          const safeStep = Math.min(Math.max(0, save.step), activeScriptLines.length - 1);
          restoreMusicForStep(activeScriptLines, safeStep, selectedBranch);
          renderScriptLine(safeStep);
        });
      });
    }

    const resumeChooseBtn = document.getElementById('resume-choose-act-btn');
    if (resumeChooseBtn) {
      resumeChooseBtn.addEventListener('click', () => {
        const resumeOv = document.getElementById('resume-overlay');
        if (resumeOv) {
          resumeOv.classList.remove('active');
          resumeOv.setAttribute('aria-hidden', 'true');
        }
        openActSelectModal();
      });
    }

    const resumeRestartBtn = document.getElementById('resume-restart-btn');
    if (resumeRestartBtn) {
      resumeRestartBtn.addEventListener('click', () => {
        try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
        const resumeOv = document.getElementById('resume-overlay');
        if (resumeOv) {
          resumeOv.classList.remove('active');
          resumeOv.setAttribute('aria-hidden', 'true');
        }
        openActSelectModal();
      });
    }

    const actSelectClose = document.getElementById('act-select-close');
    if (actSelectClose) actSelectClose.addEventListener('click', closeActSelectModal);

    const beginActBtn = document.getElementById('begin-act-btn');
    if (beginActBtn) beginActBtn.addEventListener('click', beginCurrentActAfterBanner);

    // Клик по игровому экрану для пролистывания реплик
    const screenGame = document.getElementById('screen-game');
    if (screenGame) {
      screenGame.addEventListener('click', (e) => {
        const dlg = document.getElementById('game-dialogue');
        if (!dlg || dlg.classList.contains('hidden')) return;
        if (e.target.closest('button, #game-choices, #pyramid-minigame-overlay, #wardrobe-overlay, #act-banner, #act1-intro-cinema, #location-title-overlay, #nightmare-video')) {
          return;
        }
        if (videoAdvanceLocked || sceneBusyLocked) return;
        if (typewriterBusy) {
          stopTypewriter();
          const textEl = document.getElementById('game-text');
          if (textEl) textEl.textContent = typewriterSource;
          return;
        }
        advanceScriptLine();
      });
    }

    // Кнопка пропуска катсцен
    const nightmareVid = document.getElementById('nightmare-video');
    const skipBtn = document.getElementById('skip-cutscene-btn');
    if (nightmareVid && skipBtn) {
      nightmareVid.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isCutsceneActive()) return;
        skipBtn.classList.add('visible');
        clearTimeout(skipCutsceneTimer);
        skipCutsceneTimer = setTimeout(() => skipBtn.classList.remove('visible'), 3000);
      });
      skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        endActiveCutscene();
      });
    }

    // Меню паузы и настройки
    const pauseOverlay = document.getElementById('pause-menu-overlay');
    const mainView = document.getElementById('pause-main-view');
    const setView = document.getElementById('pause-settings-view');

    const closePauseMenu = () => {
      if (!pauseOverlay) return;
      pauseOverlay.classList.remove('active');
      pauseOverlay.setAttribute('aria-hidden', 'true');
    };

    const storyPauseBtn = document.getElementById('story-pause-btn');
    if (storyPauseBtn && pauseOverlay) {
      storyPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const wdBtn = document.getElementById('pm-wardrobe-btn');
        if (mainView) mainView.classList.remove('hidden');
        if (setView) setView.classList.add('hidden');
        if (wdBtn) wdBtn.classList.toggle('hidden', !state.wardrobeUnlocked);
        pauseOverlay.classList.add('active');
        pauseOverlay.setAttribute('aria-hidden', 'false');
      });
    }

    const pmResumeBtn = document.getElementById('pm-resume-btn');
    if (pmResumeBtn) pmResumeBtn.addEventListener('click', closePauseMenu);

    const pmWardrobeBtn = document.getElementById('pm-wardrobe-btn');
    if (pmWardrobeBtn) {
      pmWardrobeBtn.addEventListener('click', () => {
        closePauseMenu();
        openWardrobe('pause');
      });
    }

    const pmChooseActBtn = document.getElementById('pm-choose-act-btn');
    if (pmChooseActBtn) {
      pmChooseActBtn.addEventListener('click', () => {
        closePauseMenu();
        openActSelectModal();
      });
    }

    const pmSettingsBtn = document.getElementById('pm-settings-btn');
    if (pmSettingsBtn) {
      pmSettingsBtn.addEventListener('click', () => {
        if (mainView) mainView.classList.add('hidden');
        if (setView) setView.classList.remove('hidden');
      });
    }

    const pmBackBtn = document.getElementById('pm-back-btn');
    if (pmBackBtn) {
      pmBackBtn.addEventListener('click', () => {
        if (setView) setView.classList.add('hidden');
        if (mainView) mainView.classList.remove('hidden');
      });
    }

    const pmToCoverBtn = document.getElementById('pm-to-cover-btn');
    if (pmToCoverBtn) {
      pmToCoverBtn.addEventListener('click', () => {
        closePauseMenu();
        returnToCover();
      });
    }

    const pmResetBtn = document.getElementById('pm-reset-btn');
    if (pmResetBtn) {
      pmResetBtn.addEventListener('click', () => {
        try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
        closePauseMenu();
        showToast('Сохранение сброшено ✨');
        returnToCover();
      });
    }

    const volSlider = document.getElementById('pm-vol-slider');
    const volVal = document.getElementById('pm-vol-value');
    if (volSlider) {
      volSlider.addEventListener('input', () => {
        const val = Number(volSlider.value);
        settingsVolume = Math.max(0, Math.min(1, val / 100));
        if (volVal) volVal.textContent = `${val}%`;
        const cur = getActiveMusicEl();
        if (cur && !isMuted) cur.volume = settingsVolume;
      });
    }

    const pmMuteToggle = document.getElementById('pm-mute-toggle');
    if (pmMuteToggle) pmMuteToggle.addEventListener('click', toggleMuteState);

    const pmEffectsToggle = document.getElementById('pm-effects-toggle');
    if (pmEffectsToggle) {
      pmEffectsToggle.addEventListener('click', () => {
        effectsEnabled = !effectsEnabled;
        applyEffectsSetting(true);
        showToast(effectsEnabled ? 'Полное качество графики включено ✨' : 'Режим без лагов включён ⚡');
      });
    }

    const pmUpdateBtn = document.getElementById('pm-update-game-btn');
    if (pmUpdateBtn) {
      pmUpdateBtn.addEventListener('click', () => {
        try {
          const u = new URL(window.location.href);
          u.searchParams.set('reload', String(Date.now()));
          window.location.replace(u.toString());
        } catch (e) {
          window.location.reload();
        }
      });
    }

    updateAudioToggleUI();
  } catch (err) {
    console.error('Ошибка инициализации движка:', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNovelEngine);
} else {
  initNovelEngine();
}
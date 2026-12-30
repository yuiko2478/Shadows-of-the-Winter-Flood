// ==========================================
// СПЕЦИФИЧЕСКАЯ ЛОГИКА И СОБЫТИЯ АКТА I («СЕРЕБРО, ПЕСКИ И ОСКОЛОК ЖИЗНИ»)
// Использует данные из act1.js и базовые API из engine.js
// ==========================================

const Act1Logic = {
  _initialized: false,
  _pmgSolved: false,
  _pmgTimers: [],
  pmgAngles: [180, 120, 240],

  /**
   * Инициализация обработчиков Акта I (мини-игра «Печать Пирамиды»).
   * Вызывается один раз из initNovelEngine().
   */
  init() {
    if (this._initialized) return;
    this._initialized = true;

    document.querySelectorAll('.pmg-ring').forEach((ring) => {
      ring.addEventListener('click', (e) => {
        e.stopPropagation();
        this.rotatePyramidRing(Number(ring.dataset.ring));
      });
    });

    document.querySelectorAll('.pmg-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.rotatePyramidRing(Number(btn.dataset.rotate));
      });
    });

    const pmgClaimBtn = document.getElementById('pmg-claim-btn');
    if (pmgClaimBtn) {
      pmgClaimBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.claimShard();
      });
    }
  },

  /**
   * Очищает внутренние таймеры мини-игры.
   */
  clearMinigameTimers() {
    this._pmgTimers.forEach(clearTimeout);
    this._pmgTimers = [];
  },

  /**
   * Сброс специфического состояния Акта I при смене главы или выходе в меню.
   */
  reset() {
    this.clearMinigameTimers();
    this._pmgSolved = false;
    this.pmgAngles = [180, 120, 240];
    this.closePyramidMinigame();
  },

  /**
   * Возвращает массив реплик сценария Акта I.
   */
  getScriptLines() {
    return typeof act1Lines !== 'undefined' ? act1Lines : [];
  },

  /**
   * Постер экрана загрузки Акта I.
   */
  getLoadingPoster() {
    return typeof LOADING_POSTERS !== 'undefined' ? LOADING_POSTERS.act1 : '';
  },

  /**
   * Текст подсказки на экране загрузки Акта I.
   */
  getLoadingTip() {
    return 'Совет: в Забытой Пирамиде будь готова к быстрым реакциям и испытаниям Разлома.';
  },

  /**
   * Список изображений Акта I для предзагрузки.
   */
  getPreloadUrls() {
    if (typeof ACT1_PART2_ALIASES === 'undefined') return [];
    return [
      ACT1_PART2_ALIASES['bg_desert_night'],
      ACT1_PART2_ALIASES['Entrance Pyramid'],
      ACT1_PART2_ALIASES['bg_pyramid_entrance'],
      ACT1_PART2_ALIASES['Stena Pyramid'],
      ACT1_PART2_ALIASES['oskolki reference'],
      ACT1_PART2_ALIASES['Oskolok_after'],
      ACT1_PART2_ALIASES['oskolok_life_icon'],
      ACT1_PART2_ALIASES['hound_idle'],
      ACT1_PART2_ALIASES['hound_attack'],
      ...(typeof LUCIFER_SPRITES !== 'undefined' ? Object.values(LUCIFER_SPRITES) : []),
      ...(typeof PRELUDE_ASSETS !== 'undefined' ? Object.values(PRELUDE_ASSETS.victor) : [])
    ].filter(Boolean);
  },

  /**
   * Фоновая предзагрузка метаданных видео для Акта I.
   */
  preloadMedia() {
    if (typeof ACT1_PART2_ALIASES === 'undefined') return;
    ['Terrocul.mp4', 'Terra-lock', 'Background Pyramid', 'Oskolok.gif'].forEach((k) => {
      if (!ACT1_PART2_ALIASES[k]) return;
      const v = document.createElement('video');
      v.preload = 'metadata';
      v.muted = true;
      v.src = ACT1_PART2_ALIASES[k];
      v.load();
    });
  },

  /**
   * Кинематографичная заставка старта Акта I после загрузки ресурсов.
   */
  onActStart() {
    const cinema = document.getElementById('act1-intro-cinema');
    if (cinema) {
      const kicker = cinema.querySelector('.cinema-kicker');
      const title = cinema.querySelector('.cinema-title');
      if (kicker) kicker.textContent = 'АКТ I';
      if (title) title.textContent = 'Серебро, Пески и Осколок Жизни';
      cinema.style.background = '';
      playSfx('ActStart');
      cinema.classList.add('active');
      addSceneTimer(() => {
        cinema.classList.remove('active');
        renderScriptLine(0);
      }, 2600);
    } else {
      renderScriptLine(0);
    }
  },

  /**
   * Обработка специфических экшенов строк сценария Акта I.
   * Возвращает true, если экшен был обработан модулем Акта I.
   */
  handleAction(line) {
    if (!line || !line.action) return false;
    const dlg = document.getElementById('game-dialogue');

    if (line.action === 'minigame_pyramid') {
      if (dlg) dlg.classList.add('hidden');
      this.openPyramidMinigame();
      return true;
    }

    if (line.action === 'end_act1') {
      state.unlockedActs = Math.max(state.unlockedActs, 3);
      saveProgress();
      fadeOutAllMusic(900);
      if (dlg) dlg.classList.add('hidden');
      openChapterCompleteModal('act1');
      return true;
    }

    return false;
  },

  /**
   * Настройки модального окна завершения Акта I и перехода к Акту II.
   */
  getCompleteModalConfig() {
    return {
      iconUrl: resolveAsset('oskolok_life_icon'),
      kicker: 'Акт I пройден',
      title: 'Серебро, Пески и Осколок Жизни',
      text: 'Первый из трёх осколков обретён. Впереди — ледяные вершины Северного королевства…',
      primaryText: 'Перейти к Акту II',
      onPrimary: () => startAct(2),
      secondaryText: 'На обложку',
      onSecondary: () => returnToCover()
    };
  },

  // ==========================================
  // МИНИ-ИГРА «ПЕЧАТЬ ПИРАМИДЫ» (РУНИЧЕСКИЕ КОЛЬЦА)
  // ==========================================

  updatePyramidMinigameUI() {
    let alignedCount = 0;
    for (let i = 0; i < 3; i++) {
      const norm = ((this.pmgAngles[i] % 360) + 360) % 360;
      const isAligned = norm === 0;
      if (isAligned) alignedCount++;
      const ring = document.getElementById(`pmg-ring-${i}`);
      const gem = document.getElementById(`pmg-gem-${i}`);
      if (ring) {
        ring.style.transform = `rotate(${this.pmgAngles[i]}deg)`;
        ring.classList.toggle('is-aligned', isAligned);
      }
      if (gem) gem.classList.toggle('lit', isAligned);
    }

    if (alignedCount === 3 && !this._pmgSolved) {
      this._pmgSolved = true;
      playSynthChime(880, 0.45);
      this._pmgTimers.push(
        setTimeout(() => playSynthChime(1174, 0.55), 140),
        setTimeout(() => {
          triggerFlash('gold');
          const playArea = document.getElementById('pmg-play-area');
          const vicArea = document.getElementById('pmg-victory-area');
          if (playArea) playArea.classList.add('hidden');
          if (vicArea) vicArea.classList.remove('hidden');
        }, 420)
      );
    }
  },

  rotatePyramidRing(ringIdx) {
    if (this._pmgSolved) return;

    if (ringIdx === 0) {
      this.pmgAngles[0] += 60;
      this.pmgAngles[1] += 60;
      playSynthChime(330, 0.22);
    } else if (ringIdx === 1) {
      this.pmgAngles[1] += 60;
      this.pmgAngles[2] += 60;
      playSynthChime(440, 0.22);
    } else {
      this.pmgAngles[2] += 60;
      playSynthChime(587, 0.22);
    }
    this.updatePyramidMinigameUI();
  },

  openPyramidMinigame() {
    const overlay = document.getElementById('pyramid-minigame-overlay');
    if (!overlay) return;

    this.clearMinigameTimers();
    this._pmgSolved = false;

    const iconUrl = resolveAsset('oskolok_life_icon');
    const coreIcon = document.getElementById('pmg-core-icon');
    const vicIcon = document.getElementById('pmg-victory-icon');
    if (coreIcon && iconUrl) coreIcon.src = iconUrl;
    if (vicIcon && iconUrl) vicIcon.src = iconUrl;

    const playArea = document.getElementById('pmg-play-area');
    const vicArea = document.getElementById('pmg-victory-area');
    if (playArea) playArea.classList.remove('hidden');
    if (vicArea) vicArea.classList.add('hidden');

    this.pmgAngles = [180, 120, 240];
    this.updatePyramidMinigameUI();
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
  },

  closePyramidMinigame() {
    const ov = document.getElementById('pyramid-minigame-overlay');
    if (ov) {
      ov.classList.remove('active');
      ov.setAttribute('aria-hidden', 'true');
    }
  },

  claimShard() {
    this.clearMinigameTimers();
    this.closePyramidMinigame();
    showToast('Осколок Жизни получен! ✨');
    currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
    renderScriptLine(currentScriptIndex);
  }
};
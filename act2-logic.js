// ==========================================
// СПЕЦИФИЧЕСКАЯ ЛОГИКА И СОБЫТИЯ АКТА II («ШЁПОТ ЗАБЫТОГО АРХИВА»)
// Использует данные из act2.js и базовые API из engine.js
// ==========================================

const Act2Logic = {
  /**
   * Инициализация модуля Акта II (вызывается из initNovelEngine).
   */
  init() {
    // Точка расширения для будущих интерактивных событий Акта II
  },

  /**
   * Сброс специфического состояния Акта II при смене главы или выходе в меню.
   */
  reset() {
    const locPlate = document.getElementById('location-title-overlay');
    if (locPlate) {
      locPlate.classList.remove(
        'active',
        'plate-style-ice',
        'plate-style-memory',
        'plate-style-royal',
        'plate-style-warning',
        'plate-style-orange'
      );
      locPlate.setAttribute('aria-hidden', 'true');
    }
    const subEl = document.getElementById('location-title-subtitle');
    if (subEl) {
      subEl.textContent = '';
      subEl.classList.add('hidden');
    }
    const bodyEl = document.getElementById('location-title-body');
    if (bodyEl) {
      bodyEl.textContent = '';
      bodyEl.classList.add('hidden');
    }
    const btnEl = document.getElementById('location-title-btn');
    if (btnEl) {
      btnEl.onclick = null;
      btnEl.classList.add('hidden');
    }
    const posterEl = document.getElementById('loading-poster');
    if (posterEl) {
      posterEl.classList.remove('is-memories-poster');
    }
    this.clearMemoryBgTimers();
  },

  /**
   * Возвращает массив реплик сценария Акта II.
   */
  getScriptLines() {
    return typeof act2Lines !== 'undefined' ? act2Lines : [];
  },

  /**
   * Определяет ключ предзагрузки по шагу сохранения без жёсткого индекса.
   */
  getPreloadKeyForStep(step) {
    const lines = this.getScriptLines();
    const scene3Idx = lines.findIndex((l) => l && l.action === 'act2_scene3_warning');
    if (scene3Idx !== -1 && step >= scene3Idx) {
      return 'act2_scene3';
    }
    const portalIdx = lines.findIndex((l) => l && l.action === 'act2_portal_scene2');
    if (portalIdx !== -1 && step > portalIdx) {
      return 'act2_scene2';
    }
    return 2;
  },

  /**
   * Постер экрана загрузки Акта II (отдельный арт для Сцены 3 — Воспоминания).
   */
  getLoadingPoster(preloadKey) {
    const posterEl = document.getElementById('loading-poster');
    if (preloadKey === 'act2_scene3' && typeof ACT2_ASSETS !== 'undefined' && ACT2_ASSETS['MemoriesLoading']) {
      if (posterEl) posterEl.classList.add('is-memories-poster');
      return ACT2_ASSETS['MemoriesLoading'];
    }
    if (posterEl) posterEl.classList.remove('is-memories-poster');
    if (typeof LOADING_POSTERS !== 'undefined' && LOADING_POSTERS.act2) {
      return LOADING_POSTERS.act2;
    }
    return typeof ACT2_ASSETS !== 'undefined' ? (ACT2_ASSETS['act2_loading'] || '') : '';
  },

  /**
   * Текст подсказки на экране загрузки Акта II.
   */
  getLoadingTip(preloadKey) {
    if (preloadKey === 'act2_scene3') {
      return 'Перелистываем страницы Хронологии Акриды...';
    }
    if (preloadKey === 'act2_scene2') {
      return 'Перемещение через портал в зимний замок...';
    }
    return 'Совет: в Северном королевстве прислушивайся к шёпоту древнего архива.';
  },

  /**
   * Список изображений Акта II для предзагрузки по текущей сцене.
   */
  getPreloadUrls(preloadKey) {
    if (typeof ACT2_ASSETS === 'undefined') return [];

    const posterEl = document.getElementById('loading-poster');
    if (preloadKey === 'act2_scene3') {
      if (posterEl && ACT2_ASSETS['MemoriesLoading']) {
        posterEl.style.backgroundImage = `url('${ACT2_ASSETS['MemoriesLoading']}')`;
        posterEl.classList.add('is-memories-poster');
      }
      const urls = [];
      if (typeof ACT2_SCENE3_ASSETS !== 'undefined') {
        urls.push(...Object.values(ACT2_SCENE3_ASSETS));
      }
      if (typeof ACT2_SCENE4_ASSETS !== 'undefined') {
        urls.push(...Object.values(ACT2_SCENE4_ASSETS));
      }
      if (typeof ACT2_SCENE5_ASSETS !== 'undefined') {
        urls.push(...Object.values(ACT2_SCENE5_ASSETS));
      }
      if (typeof ACT2_SCENE6_ASSETS !== 'undefined') {
        urls.push(...Object.values(ACT2_SCENE6_ASSETS));
      }
      if (typeof ACT2_SCENE7_ASSETS !== 'undefined') {
        urls.push(...Object.values(ACT2_SCENE7_ASSETS));
      }
      return urls.filter(
        (url) => typeof url === 'string' && /\.(webp|jpe?g|png)(\?|$)/i.test(url)
      );
      return [];
    }

    if (posterEl) posterEl.classList.remove('is-memories-poster');

    if (preloadKey === 'act2_scene2') {
      return [
        ACT2_ASSETS['Snow'],
        ACT2_ASSETS['KriopolisView'],
        ACT2_ASSETS['KriopolisClose'],
        ACT2_ASSETS['StrazhaStand'],
        ACT2_ASSETS['StrazhaSay'],
        ACT2_ASSETS['DavidKR'],
        ACT2_ASSETS['DavidStay'],
        ACT2_ASSETS['DavidTalking'],
        ACT2_ASSETS['DavidRefuse'],
        ACT2_ASSETS['DavidThink'],
        ACT2_ASSETS['DavidComing'],
        ACT2_ASSETS['KriopolisInside'],
        ACT2_ASSETS['KriopolisScene'],
        ACT2_ASSETS['KriopolisScene2'],
        ACT2_ASSETS['KriopolisSquare'],
        ACT2_ASSETS['DoorKriopolis'],
        ACT2_ASSETS['Zal'],
        ACT2_ASSETS['Actoviy'],
        ACT2_ASSETS['KriopolisTheatre'],
        ACT2_ASSETS['TheatreDialog'],
        ACT2_ASSETS['TheatreMoment'],
        ACT2_ASSETS['KorolevskiyBib'],
        ACT2_ASSETS['KorolevskiyBibInside'],
        ACT2_ASSETS['AcridaBook'],
        ...(typeof DAVID_SPRITES !== 'undefined' ? Object.values(DAVID_SPRITES) : []),
        ...(typeof ACT2_PALACE_OUTFITS !== 'undefined' ? Object.values(ACT2_PALACE_OUTFITS) : [])
      ].filter(Boolean);
    }

    return [
      ACT2_ASSETS['act2_loading'],
      ACT2_ASSETS['bk_scene_epiloge'],
      ...(typeof ACT2_OUTFITS !== 'undefined' ? Object.values(ACT2_OUTFITS) : []),
      ...(typeof PRELUDE_ASSETS !== 'undefined' ? Object.values(PRELUDE_ASSETS.victor) : [])
    ].filter(Boolean);
  },

  /**
   * Фоновая предзагрузка метаданных видео для Акта II.
   */
  preloadMedia(preloadKey) {
    if (preloadKey !== 'act2_scene2') return;
    if (typeof ACT2_ASSETS === 'undefined' || !ACT2_ASSETS['KriopolisCutsceme']) return;
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.muted = true;
    v.src = ACT2_ASSETS['KriopolisCutsceme'];
    v.load();
  },

  /**
   * Подготовка фона и состояния перед показом баннера Акта II.
   */
  onPrepareStart() {
    state.palaceWardrobeUnlocked = false;
    const bgEl = document.getElementById('game-bg');
    const prevEl = document.getElementById('game-bg-prev');
    const act2Poster = resolveAsset('act2_loading');
    if (bgEl && act2Poster) {
      bgEl.style.backgroundImage = `url('${act2Poster}')`;
      bgEl.dataset.url = act2Poster;
    }
    if (prevEl && act2Poster) {
      prevEl.style.backgroundImage = `url('${act2Poster}')`;
    }
  },

  /**
   * Кастомный старт Акта II после нажатия «Начать» на баннере:
   * сначала кино-заставка со звуком ActStart, затем экран загрузки Сцены 1.
   */
  onBannerBegin() {
    const cinema = document.getElementById('act1-intro-cinema');
    showScreen('screen-game');

    if (cinema) {
      const kicker = cinema.querySelector('.cinema-kicker');
      const title = cinema.querySelector('.cinema-title');
      if (kicker) kicker.textContent = 'АКТ II';
      if (title) title.textContent = 'Шёпот Забытого Архива';
      cinema.style.background = 'radial-gradient(circle at center, rgba(10, 16, 36, 0.45) 0%, rgba(5, 7, 15, 0.72) 85%)';
      playSfx('act2_ActStart');
      cinema.classList.add('active');
      addSceneTimer(() => {
        cinema.classList.remove('active');
        preloadActImages(2, () => {
          showScreen('screen-game');
          renderScriptLine(0);
        });
      }, 2600);
    } else {
      preloadActImages(2, () => {
        showScreen('screen-game');
        renderScriptLine(0);
      });
    }
    return true;
  },

  /**
   * Конфигурация гардеробов Акта II (зимний и дворцовый).
   */
  getWardrobeConfig(mode) {
    if (mode === 'palace' && typeof ACT2_PALACE_WARDROBE_OUTFITS !== 'undefined') {
      return {
        list: ACT2_PALACE_WARDROBE_OUTFITS,
        map: typeof ACT2_PALACE_OUTFITS !== 'undefined' ? ACT2_PALACE_OUTFITS : {},
        currentId: state.palaceOutfit || 'palace_1',
        mode: 'palace'
      };
    }
    if (mode === 'act2' && typeof ACT2_WARDROBE_OUTFITS !== 'undefined') {
      return {
        list: ACT2_WARDROBE_OUTFITS,
        map: typeof ACT2_OUTFITS !== 'undefined' ? ACT2_OUTFITS : {},
        currentId: state.act2Outfit || 'act2_1',
        mode: 'act2'
      };
    }
    return null;
  },

  /**
   * Резервный трек возврата после выхода из гардероба Акта II.
   */
  getWardrobeReturnMusic(mode) {
    if (mode === 'palace') return resolveAsset('PenthimosKodonokrousia');
    if (mode === 'act2') return resolveAsset('ActIIEpiloge');
    return '';
  },

  /**
   * Сообщение после подтверждения наряда в гардеробе Акта II.
   */
  getWardrobeToast(mode) {
    if (mode === 'palace') return 'Дворцовый наряд выбран ✨';
    if (mode === 'act2') return 'Зимний образ выбран ❄️';
    return '';
  },

  /**
   * Обработка специфических экшенов строк сценария Акта II.
   * Возвращает true, если экшен был обработан модулем Акта II.
   */
  handleAction(line) {
    if (!line || !line.action) return false;

    if (line.action === 'wardrobe' && currentAct === 2) {
      openWardrobe('story', 'act2');
      return true;
    }
    if (line.action === 'wardrobe_palace') {
      openWardrobe('story', 'palace');
      return true;
    }
    if (line.action === 'act2_portal_scene2') {
      this.playPortalToScene2();
      return true;
    }
    if (line.action === 'cutscene_kriopolis') {
      this.startKriopolisCutscene();
      return true;
    }
    if (line.action === 'location_plate') {
      this.playLocationPlate(line);
      return true;
    }
    if (line.action === 'slideshow_kriopolis') {
      this.playKriopolisSlideshow(line.slides, line.slideMs || 3000);
      return true;
    }
    if (line.action === 'act2_door_enter') {
      this.playDoorEnterTransition();
      return true;
    }
    if (line.action === 'act2_scene2_fadeout') {
      this.playScene2Fadeout();
      return true;
    }
    if (line.action === 'act2_scene3_warning') {
      this.playScene3WarningPlate(line);
      return true;
    }
    if (line.action === 'act2_scene4_blackout') {
      this.playScene4Blackout(line);
      return true;
    }
    if (line.action === 'cutscene_arcturus') {
      this.startArcturusCutscene();
      return true;
    }
    if (line.action === 'act2_kamin_marusya_bg') {
      this.applyKaminMarusyaBg();
      return false;
    }
    if (line.action === 'cutscene_act2_finale') {
      this.startAct2FinaleCutscene();
      return true;
    }
    if (line.action === 'act2_bg_timer') {
      this.scheduleBgSequence(line.bgSequence);
      return false;
    }
    return false;
  },

  /**
   * Настройки модального окна завершения текущей части Акта II.
   */
  getCompleteModalConfig() {
    return {
      iconUrl: resolveAsset('OskolokMemory'),
      kicker: 'Акт II пройден',
      title: 'Шёпот Забытого Архива',
      text: 'Второй из трёх осколков обретён — Осколок Памяти теперь у тебя. Впереди — финал истории…',
      primaryText: 'Перейти к Акту III',
      onPrimary: () => {
        this.stopAct2FinaleVideo();
        startAct(3);
      },
      secondaryText: 'На обложку',
      onSecondary: () => {
        this.stopAct2FinaleVideo();
        returnToCover();
      }
    };
  },

  // ==========================================
  // СПЕЦИФИЧЕСКИЕ СЦЕНЫ И ЭФФЕКТЫ АКТА II
  // ==========================================

  /**
   * Переход через портал из Зала Отражений в Сцену 2 (Криополис).
   */
  playPortalToScene2() {
    const dlg = document.getElementById('game-dialogue');
    fadeOutAllMusic(600);
    playSfx('TeleporteSound');
    triggerFlash('gold');
    if (dlg) dlg.classList.add('hidden');

    addSceneTimer(() => {
      preloadActImages('act2_scene2', () => {
        if (currentScriptIndex + 1 < activeScriptLines.length) {
          showScreen('screen-game');
          currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
          renderScriptLine(currentScriptIndex);
        }
      });
    }, 750);
  },

  /**
   * Катсцена прибытия в Криополис (затухание с 5-й секунды, завершение на 7-й после старта).
   */
  startKriopolisCutscene() {
    const video = document.getElementById('nightmare-video');
    const blackout = document.getElementById('game-blackout');
    const dlg = document.getElementById('game-dialogue');
    const app = document.getElementById('app-container');
    const url = resolveAsset('KriopolisCutsceme');

    if (!video || !url) {
      currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
      renderScriptLine(currentScriptIndex);
      return;
    }

    beginCutsceneState('kriopolis');
    if (dlg) dlg.classList.add('hidden');
    if (app) app.classList.add('is-cutscene');

    let fadingStarted = false;
    let ended = false;
    let playbackStarted = false;
    let playbackTimersArmed = false;

    const startFade = () => {
      if (fadingStarted || ended || !isCutsceneActive()) return;
      fadingStarted = true;
      video.classList.add('is-fading');
      if (blackout) {
        blackout.classList.remove('hidden');
        blackout.classList.add('is-visible', 'is-full');
      }
    };

    const finishCutscene = () => {
      if (ended) return;
      ended = true;
      endActiveCutscene();
    };

    const armPlaybackTimers = () => {
      if (playbackTimersArmed || ended || !isCutsceneActive()) return;
      playbackTimersArmed = true;
      addCutsceneTimer(startFade, 5000);
      addCutsceneTimer(finishCutscene, 7000);
    };

    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.loop = false;
    video.muted = true; // Фоновая музыка Криополиса продолжает звучать
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.classList.remove('hidden', 'is-fading');
    video.onended = finishCutscene;
    video.onerror = finishCutscene;
    video.onplaying = () => {
      if (!isCutsceneActive() || ended) return;
      playbackStarted = true;
      armPlaybackTimers();
    };
    video.oncanplay = () => {
      if (!isCutsceneActive() || ended || !video.paused) return;
      safePlayMedia(video);
    };
    video.ontimeupdate = () => {
      if (!isCutsceneActive() || ended) return;
      if (video.currentTime > 0 && !playbackStarted) {
        playbackStarted = true;
        armPlaybackTimers();
      }
      if (video.currentTime >= 5 && !fadingStarted) startFade();
      if (video.currentTime >= 7) finishCutscene();
    };

    video.src = url;
    video.load();

    // Защитный таймаут на загрузку по медленной сети
    addCutsceneTimer(() => {
      if (isCutsceneActive() && !ended && !playbackStarted) {
        finishCutscene();
      }
    }, 15000);

    safePlayMedia(video, (err) => {
      if (err && err.name === 'AbortError') return;
    });
  },

  /**
   * Плашка локации / воспоминания / события (поддерживает подзаголовок и стиль из plates.css).
   */
  playLocationPlate(line) {
    const overlay = document.getElementById('location-title-overlay');
    const textEl = document.getElementById('location-title-text');
    const dlg = document.getElementById('game-dialogue');
    const title = (line && line.locationTitle) || 'Криополис';
    const subtitle = (line && line.locationSubtitle) || '';
    const plateStyle = (line && line.plateStyle) || 'ice';
    const delayMs = (line && line.delayMs) || 3500;

    if (dlg) dlg.classList.add('hidden');
    if (!overlay) {
      currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
      renderScriptLine(currentScriptIndex);
      return;
    }

    sceneBusyLocked = true;
    if (textEl) textEl.textContent = title;

    let subEl = document.getElementById('location-title-subtitle');
    if (!subEl && subtitle) {
      const plate = overlay.querySelector('.location-plate');
      if (plate) {
        subEl = document.createElement('p');
        subEl.id = 'location-title-subtitle';
        subEl.className = 'location-plate__subtitle';
        plate.insertBefore(subEl, plate.firstChild);
      }
    }
    if (subEl) {
      if (subtitle) {
        subEl.textContent = subtitle;
        subEl.classList.remove('hidden');
      } else {
        subEl.textContent = '';
        subEl.classList.add('hidden');
      }
    }

    overlay.classList.remove(
      'plate-style-ice',
      'plate-style-memory',
      'plate-style-royal',
      'plate-style-warning',
      'plate-style-orange'
    );
    overlay.classList.add(`plate-style-${plateStyle}`);
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');

    addSceneTimer(() => {
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
      addSceneTimer(() => {
        sceneBusyLocked = false;
        currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
        renderScriptLine(currentScriptIndex);
      }, 650);
    }, delayMs);
  },

  /**
   * Кинематографичное слайд-шоу залов Криополиса с плавными движениями камеры.
   */
  playKriopolisSlideshow(slides, slideMs = 3000) {
    const dlg = document.getElementById('game-dialogue');
    const bg = document.getElementById('game-bg');
    const prev = document.getElementById('game-bg-prev');

    if (dlg) dlg.classList.add('hidden');
    if (!Array.isArray(slides) || !slides.length || !bg || !prev) {
      currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
      renderScriptLine(currentScriptIndex);
      return;
    }

    sceneBusyLocked = true;
    const animPool = ['is-slide-pan-right', 'is-slide-pan-left', 'is-slide-tilt-up'];

    const showSlide = (idx) => {
      if (idx >= slides.length) {
        sceneBusyLocked = false;
        currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
        renderScriptLine(currentScriptIndex);
        return;
      }

      const url = resolveAsset(slides[idx]);
      const prevUrl = bg.dataset.url || '';
      if (prevUrl) prev.style.backgroundImage = `url('${prevUrl}')`;

      clearCameraClasses(bg);
      bg.dataset.url = url;
      bg.style.transition = 'none';
      bg.style.opacity = '0';
      bg.style.backgroundImage = `url('${url}')`;
      void bg.offsetWidth;

      bg.style.transition = 'opacity 1.35s ease';
      bg.style.opacity = '1';
      bg.classList.add(animPool[idx % animPool.length]);

      addSceneTimer(() => showSlide(idx + 1), slideMs);
    };

    showSlide(0);
  },

  /**
   * Приближение к огромным воротам дворца + обрезанный до 2 сек звук + короткий чёрный экран.
   */
  playDoorEnterTransition() {
    const dlg = document.getElementById('game-dialogue');
    const bg = document.getElementById('game-bg');
    const blackout = document.getElementById('game-blackout');

    sceneBusyLocked = true;
    if (dlg) dlg.classList.add('hidden');

    if (bg) {
      clearCameraClasses(bg);
      void bg.offsetWidth;
      bg.classList.add('is-door-zoom');
    }

    playSfx('DoorOpenSound', { maxDurationMs: 2000, fadeOutMs: 650 });

    addSceneTimer(() => {
      if (blackout) {
        blackout.classList.remove('hidden');
        void blackout.offsetWidth;
        blackout.classList.add('is-visible', 'is-full');
      }
    }, 1500);

    addSceneTimer(() => {
      if (bg) clearCameraClasses(bg);
      sceneBusyLocked = false;
      currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
      renderScriptLine(currentScriptIndex);
    }, 2400);
  },

  /**
   * Плавное затемнение после открытия Книги Акриды:
   * запускает экран загрузки Воспоминаний (постер Poster.jpeg + предзагрузка Сцены 3).
   */
  playScene2Fadeout() {
    const dlg = document.getElementById('game-dialogue');
    const blackout = document.getElementById('game-blackout');

    sceneBusyLocked = true;
    fadeOutAllMusic(1200);
    if (dlg) dlg.classList.add('hidden');

    if (blackout) {
      blackout.classList.remove('hidden');
      void blackout.offsetWidth;
      blackout.classList.add('is-visible', 'is-full');
    }

    addSceneTimer(() => {
      sceneBusyLocked = false;
      if (currentScriptIndex + 1 < activeScriptLines.length) {
        const applyMemoriesPoster = () => {
          const posterEl = document.getElementById('loading-poster');
          const memPoster = resolveAsset('MemoriesLoading');
          if (posterEl && memPoster) {
            posterEl.style.backgroundImage = `url('${memPoster}')`;
            posterEl.classList.add('is-memories-poster');
          }
        };

        applyMemoriesPoster();
        preloadActImages('act2_scene3', () => {
          showScreen('screen-game');
          if (blackout) {
            blackout.classList.remove('is-visible', 'is-full');
            blackout.classList.add('hidden');
          }
          currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
          renderScriptLine(currentScriptIndex);
        });
        requestAnimationFrame(applyMemoriesPoster);
      } else {
        openChapterCompleteModal('act2_wip');
      }
    }, 1700);
  },

  // ==========================================
  // СЦЕНА 3: ВОСПОМИНАНИЯ АРКА И АКРИДЫ
  // ==========================================

  _memoryBgTimers: [],

  /**
   * Сбрасывает активные таймеры автосмены фонов и снимает классы кроссфейда.
   */
  clearMemoryBgTimers() {
    if (Array.isArray(this._memoryBgTimers)) {
      this._memoryBgTimers.forEach((id) => clearTimeout(id));
      this._memoryBgTimers = [];
    }
    const bg = document.getElementById('game-bg');
    const prev = document.getElementById('game-bg-prev');
    if (bg) bg.classList.remove('is-memory-crossfade');
    if (prev) prev.classList.remove('is-memory-base');
  },

  /**
   * Фоновая предзагрузка всех webp-кадров Сцены 3, пока открыта оранжевая плашка.
   */
  preloadScene3Images() {
    const pools = [
      typeof ACT2_SCENE3_ASSETS !== 'undefined' ? ACT2_SCENE3_ASSETS : null,
      typeof ACT2_SCENE4_ASSETS !== 'undefined' ? ACT2_SCENE4_ASSETS : null,
      typeof ACT2_SCENE5_ASSETS !== 'undefined' ? ACT2_SCENE5_ASSETS : null,
      typeof ACT2_SCENE6_ASSETS !== 'undefined' ? ACT2_SCENE6_ASSETS : null,
      typeof ACT2_SCENE7_ASSETS !== 'undefined' ? ACT2_SCENE7_ASSETS : null
    ];
    pools.forEach((pool) => {
      if (!pool) return;
      Object.values(pool).forEach((url) => {
        if (typeof url === 'string' && url.endsWith('.webp')) {
          const img = new Image();
          img.src = url;
        }
      });
    });
  },

  /**
   * Плавный кроссфейд фона через opacity двух слоёв (#game-bg-prev и #game-bg) без мигания.
   */
  crossfadeMemoryBg(assetKey) {
    const bg = document.getElementById('game-bg');
    const prev = document.getElementById('game-bg-prev');
    const url = resolveAsset(assetKey);
    if (!bg || !prev || !url) return;

    const targetIndex = currentScriptIndex;
    const applySwap = () => {
      if (currentScriptIndex !== targetIndex) return;
      const prevUrl = bg.dataset.url || '';
      if (prevUrl) {
        prev.style.backgroundImage = `url('${prevUrl}')`;
        prev.classList.add('is-memory-base');
      }

      bg.classList.remove('is-memory-crossfade');
      bg.style.transition = 'none';
      bg.style.opacity = '0';
      bg.dataset.url = url;
      bg.style.backgroundImage = `url('${url}')`;
      void bg.offsetWidth;

      bg.style.transition = '';
      bg.classList.add('is-memory-crossfade');
      bg.style.opacity = '1';
    };

    const preloader = new Image();
    preloader.onload = applySwap;
    preloader.onerror = applySwap;
    preloader.src = url;
    if (preloader.complete) applySwap();
  },

  /**
   * Запускает цепочку автопереключения фонов по таймеру для текущей реплики.
   */
  scheduleBgSequence(sequence) {
    this.clearMemoryBgTimers();
    if (!Array.isArray(sequence) || !sequence.length) return;

    const lineIndex = currentScriptIndex;
    let elapsed = 0;

    sequence.forEach((step) => {
      elapsed += Number(step.delayMs) || 2000;
      const timerId = setTimeout(() => {
        if (currentScriptIndex !== lineIndex) return;
        this.crossfadeMemoryBg(step.bg);
      }, elapsed);
      this._memoryBgTimers.push(timerId);
    });
  },

  /**
   * Оранжевая плашка предупреждения перед Сценой 3 (ждёт нажатия кнопки «Продолжить»).
   */
  playScene3WarningPlate(line) {
    const overlay = document.getElementById('location-title-overlay');
    const plate = overlay ? overlay.querySelector('.location-plate') : null;
    const textEl = document.getElementById('location-title-text');
    const dlg = document.getElementById('game-dialogue');

    this.preloadScene3Images();
    if (dlg) dlg.classList.add('hidden');

    if (!overlay || !plate) {
      currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
      renderScriptLine(currentScriptIndex);
      return;
    }

    sceneBusyLocked = true;

    const subEl = document.getElementById('location-title-subtitle');
    if (subEl) {
      subEl.textContent = 'Воспоминания';
      subEl.classList.remove('hidden');
    }
    if (textEl) textEl.textContent = 'Внимание!';

    let bodyEl = document.getElementById('location-title-body');
    if (!bodyEl) {
      bodyEl = document.createElement('p');
      bodyEl.id = 'location-title-body';
      bodyEl.className = 'location-plate__body';
      plate.appendChild(bodyEl);
    }
    bodyEl.textContent = (line && line.warningText) || '';
    bodyEl.classList.remove('hidden');

    let btnEl = document.getElementById('location-title-btn');
    if (!btnEl) {
      btnEl = document.createElement('button');
      btnEl.id = 'location-title-btn';
      btnEl.type = 'button';
      btnEl.className = 'location-plate__btn';
      plate.appendChild(btnEl);
    }
    btnEl.textContent = (line && line.buttonText) || 'Продолжить';
    btnEl.disabled = false;
    btnEl.classList.remove('hidden');

    overlay.classList.remove(
      'plate-style-ice',
      'plate-style-memory',
      'plate-style-royal',
      'plate-style-warning',
      'plate-style-orange'
    );
    overlay.classList.add('plate-style-orange', 'active');
    overlay.setAttribute('aria-hidden', 'false');

    btnEl.onclick = (e) => {
      e.stopPropagation();
      btnEl.disabled = true;
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');

      addSceneTimer(() => {
        overlay.classList.remove('plate-style-orange');
        bodyEl.classList.add('hidden');
        btnEl.classList.add('hidden');
        btnEl.onclick = null;
        sceneBusyLocked = false;
        currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
        renderScriptLine(currentScriptIndex);
      }, 650);
    };
  },
  /**
   * Плавный чёрный экран (~3 сек) на стыке Сцены 3 и Сцены 4.
   */
  playScene4Blackout(line) {
    const dlg = document.getElementById('game-dialogue');
    const blackout = document.getElementById('game-blackout');
    const delayMs = (line && line.delayMs) || 3000;

    sceneBusyLocked = true;
    fadeOutAllMusic(900);
    if (dlg) dlg.classList.add('hidden');

    if (blackout) {
      blackout.style.background = '#000';
      blackout.style.opacity = '0';
      blackout.classList.remove('hidden');
      void blackout.offsetWidth;
      blackout.classList.add('is-visible', 'is-full');
      blackout.style.opacity = '1';
    }

    addSceneTimer(() => {
      sceneBusyLocked = false;
      currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
      renderScriptLine(currentScriptIndex);
      if (blackout) {
        blackout.style.opacity = '0';
        blackout.classList.remove('is-visible', 'is-full');
        setTimeout(() => {
          if (!blackout.classList.contains('is-visible')) {
            blackout.classList.add('hidden');
            blackout.style.background = '';
            blackout.style.opacity = '';
          }
        }, 650);
      }
    }, delayMs);
  },
  /**
   * Финальная катсцена Сцены 6 (ArcturusPresent.mp4 со звуком и заглушением фоновой музыки).
   * Если Сцена 7 уже подключена — автоматически переходит к ней, иначе аккуратно завершает без зацикливания.
   */
  startArcturusCutscene() {
    const video = document.getElementById('nightmare-video');
    const blackout = document.getElementById('game-blackout');
    const dlg = document.getElementById('game-dialogue');
    const app = document.getElementById('app-container');
    const skipBtn = document.getElementById('skip-cutscene-btn');
    const url = resolveAsset('ArcturusPresent');

    fadeOutAllMusic(700);

    const finishCutscene = () => {
      if (ended) return;
      ended = true;
      if (currentScriptIndex + 1 < activeScriptLines.length) {
        endActiveCutscene();
      } else {
        clearCutsceneTimers();
        nightmareActive = false;
        if (video) {
          resetVideoElement(video);
          video.classList.add('hidden');
          video.classList.remove('is-fading');
        }
        if (app) app.classList.remove('is-cutscene');
        if (skipBtn) skipBtn.classList.remove('visible');
        openChapterCompleteModal('act2_wip');
      }
    };

    let ended = false;
    if (!video || !url) {
      finishCutscene();
      return;
    }

    beginCutsceneState('arcturus');
    if (dlg) dlg.classList.add('hidden');
    if (app) app.classList.add('is-cutscene');
    if (blackout) {
      blackout.classList.remove('is-visible', 'is-full');
      blackout.classList.add('hidden');
    }
    video.style.background = '#000';

    const audio = getAudioState();
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.loop = false;
    video.muted = !!audio.muted;
    video.defaultMuted = !!audio.muted;
    if (audio.muted) video.setAttribute('muted', '');
    else video.removeAttribute('muted');
    video.volume = typeof audio.volume === 'number' ? audio.volume : 0.6;
    video.classList.remove('hidden', 'is-fading');
    video.onended = finishCutscene;
    video.onerror = finishCutscene;
    video.oncanplay = () => {
      if (!isCutsceneActive() || ended || !video.paused) return;
      safePlayMedia(video);
    };

    video.src = url;
    video.load();

    safePlayMedia(video, (err) => {
      if (err && err.name === 'AbortError') return;
      video.muted = true;
      safePlayMedia(video);
    });
  },
  /**
   * Подбирает фон KaminMarusya1–4 в зависимости от выбранного дворцового наряда.
   */
  applyKaminMarusyaBg() {
    const match = String(state.palaceOutfit || 'palace_1').match(/(\d+)$/);
    const num = match ? match[1] : '1';
    applyBackground({ bg: `KaminMarusya${num}` });
  },

  /**
   * Финальная катсцена Акта II (ActIICutscene.mp4):
   * на 55-й секунде открывает плашку получения Осколка Памяти и плавно затухает.
   */
  /**
   * Останавливает и скрывает финальное видео Акта II после нажатия кнопки в плашке.
   */
  stopAct2FinaleVideo() {
    clearInterval(this._finaleFadeTimer);
    const video = document.getElementById('nightmare-video');
    const app = document.getElementById('app-container');
    if (video) {
      resetVideoElement(video);
      video.classList.add('hidden');
      video.classList.remove('is-fading');
    }
    if (app) app.classList.remove('is-cutscene');
  },

  /**
   * Финальная катсцена Акта II (ActIICutscene.mp4):
   * на 55-й секунде открывает плашку Осколка Памяти и мягко приглушает звук,
   * но видео продолжает играть до нажатия кнопки.
   */
  startAct2FinaleCutscene() {
    const video = document.getElementById('nightmare-video');
    const blackout = document.getElementById('game-blackout');
    const dlg = document.getElementById('game-dialogue');
    const app = document.getElementById('app-container');
    const url = resolveAsset('ActIICutscene');

    clearInterval(this._finaleFadeTimer);
    fadeOutAllMusic(700);
    if (dlg) dlg.classList.add('hidden');
    if (blackout) {
      blackout.classList.remove('is-visible', 'is-full');
      blackout.classList.add('hidden');
    }

    let finaleTriggered = false;
    const triggerFinaleModal = () => {
      if (finaleTriggered) return;
      finaleTriggered = true;

      state.unlockedActs = Math.max(state.unlockedActs, 4);
      saveProgress();
      openChapterCompleteModal('act2');

      // Мягко приглушаем звук до ~30%, но оставляем видео играть на фоне
      if (video && !video.muted && video.volume > 0.05) {
        const startVol = video.volume;
        const targetVol = Math.max(0.08, startVol * 0.3);
        let step = 0;
        clearInterval(this._finaleFadeTimer);
        this._finaleFadeTimer = setInterval(() => {
          step++;
          try {
            video.volume = Math.max(targetVol, startVol - (startVol - targetVol) * (step / 12));
          } catch (e) {}
          if (step >= 12) clearInterval(this._finaleFadeTimer);
        }, 80);
      }
    };

    if (!video || !url) {
      triggerFinaleModal();
      return;
    }

    if (app) app.classList.add('is-cutscene');
    const audio = getAudioState();
    video.style.background = '#000';
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.loop = false;
    video.muted = !!audio.muted;
    video.defaultMuted = !!audio.muted;
    if (audio.muted) video.setAttribute('muted', '');
    else video.removeAttribute('muted');
    video.volume = typeof audio.volume === 'number' ? audio.volume : 0.6;
    video.classList.remove('hidden', 'is-fading');

    video.ontimeupdate = () => {
      if (!finaleTriggered && video.currentTime >= 55) {
        triggerFinaleModal();
      }
    };
    video.onended = triggerFinaleModal;
    video.onerror = triggerFinaleModal;
    video.oncanplay = () => {
      if (!finaleTriggered && video.paused) safePlayMedia(video);
    };

    video.src = url;
    video.load();

    safePlayMedia(video, (err) => {
      if (err && err.name === 'AbortError') return;
      video.muted = true;
      safePlayMedia(video);
    });
  }
};
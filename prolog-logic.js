// ==========================================
// СПЕЦИФИЧЕСКАЯ ЛОГИКА И СОБЫТИЯ ПРОЛОГА («ТРЕЩИНА РАЗЛИВА»)
// Использует данные из prolog.js и базовые API из engine.js
// ==========================================

const PrologLogic = {
  /**
   * Инициализация модуля Пролога (вызывается из initNovelEngine).
   */
  init() {
    // Точка расширения для будущих событий Пролога
  },

  /**
   * Сброс специфического состояния Пролога при выходе в меню или смене главы.
   */
  reset() {
    // Таймеры катсцен очищаются централизованно через движок
  },

  /**
   * Возвращает массив реплик сценария Пролога.
   */
  getScriptLines() {
    return typeof prologueLines !== 'undefined' ? prologueLines : [];
  },

  /**
   * Постер экрана загрузки Пролога.
   */
  getLoadingPoster() {
    return typeof LOADING_POSTERS !== 'undefined' ? LOADING_POSTERS.prologue : '';
  },

  /**
   * Текст подсказки на экране загрузки Пролога.
   */
  getLoadingTip() {
    return 'Совет: твои ответы влияют на реакцию спутников и атмосферу истории.';
  },

  /**
   * Список изображений Пролога для предзагрузки.
   */
  getPreloadUrls() {
    if (typeof PRELUDE_ASSETS === 'undefined') return [];
    return [
      PRELUDE_ASSETS.nightRoomBg,
      PRELUDE_ASSETS.hallOfMirrorsBg,
      ...Object.values(PRELUDE_ASSETS.victor),
      ...Object.values(PRELUDE_ASSETS.emotions)
    ].filter(Boolean);
  },

  /**
   * Фоновая предзагрузка метаданных видео-катсцены кошмара.
   */
  preloadMedia() {
    if (typeof PRELUDE_ASSETS === 'undefined' || !PRELUDE_ASSETS.nightmareVideoUrl) return;
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.muted = true;
    v.src = PRELUDE_ASSETS.nightmareVideoUrl;
    v.load();
  },

  /**
   * Запуск Пролога сразу после скрытия баннера и загрузки ресурсов.
   */
  onActStart() {
    state.outfit = 'home';
    renderScriptLine(0);
  },

  /**
   * Специфические тосты для выборов в Зале Отражений, если в реплике не задан toast.
   */
  getChoiceToast(choice) {
    if (!choice) return null;
    return choice.branch === 3
      ? 'Виктор с трудом сдержал улыбку ❄️'
      : 'Вы сохраняете хладнокровие 💎';
  },

  /**
   * Конфигурация базового гардероба (Зал Отражений).
   */
  getBaseWardrobeConfig() {
    return {
      list: typeof WARDROBE_OUTFITS !== 'undefined' ? WARDROBE_OUTFITS : [],
      map: typeof PRELUDE_ASSETS !== 'undefined' ? PRELUDE_ASSETS.outfits : {},
      currentId: state.outfit || 'aristocrat',
      mode: 'base'
    };
  },

  /**
   * Резервный трек возврата после выхода из базового гардероба.
   */
  getWardrobeReturnMusic() {
    return typeof PRELUDE_ASSETS !== 'undefined' ? PRELUDE_ASSETS.bgmMirrors : '';
  },

  /**
   * Сообщение после подтверждения наряда в Зале Отражений.
   */
  getWardrobeToast() {
    return 'Новый образ в Зале Отражений ✨';
  },

  /**
   * Обработка специфических экшенов строк сценария Пролога.
   * Возвращает true, если экшен был обработан модулем Пролога.
   */
  handleAction(line) {
    if (!line || !line.action) return false;

    if (line.action === 'video_nightmare') {
      this.startNightmareCutscene();
      return true;
    }

    if (line.action === 'wardrobe' && currentAct === 0) {
      openWardrobe('story', 'base');
      return true;
    }

    return false;
  },

  /**
   * Обработка перехода на следующую реплику для финальной строки Пролога.
   * Возвращает true, если стандартный переход нужно перехватить.
   */
  handleAdvanceAction(line) {
    if (line && line.action === 'end_part1') {
      state.unlockedActs = Math.max(state.unlockedActs, 2);
      saveProgress();
      openChapterCompleteModal('prologue');
      return true;
    }
    return false;
  },

  /**
   * Настройки модального окна завершения Пролога и перехода к Акту I.
   */
  getCompleteModalConfig() {
    return {
      iconUrl: null,
      kicker: 'Глава завершена',
      title: 'Пролог · Трещина Разлива',
      text: 'Ты приняла свой облик в Зале Отражений. Первый Осколок ждёт в песках Забытой Пирамиды.',
      primaryText: 'Перейти к Акту I',
      onPrimary: () => startAct(1),
      secondaryText: 'На обложку',
      onSecondary: () => returnToCover()
    };
  },

  /**
   * Катсцена кошмара из Пролога (с синхронной разблокировкой видео в момент клика и резервным URL).
   */
  startNightmareCutscene() {
    const video = document.getElementById('nightmare-video');
    const blackout = document.getElementById('game-blackout');
    const dlg = document.getElementById('game-dialogue');
    const app = document.getElementById('app-container');
    if (!video) {
      advanceScriptLine();
      return;
    }

    const sources = [
      typeof PRELUDE_ASSETS !== 'undefined' ? PRELUDE_ASSETS.nightmareVideoUrl : '',
      typeof PRELUDE_ASSETS !== 'undefined' ? PRELUDE_ASSETS.nightmareVideoFallbackUrl : ''
    ].filter(Boolean);

    if (!sources.length) {
      endActiveCutscene();
      return;
    }

    fadeOutAllMusic(700);
    beginCutsceneState('nightmare');
    if (dlg) dlg.classList.add('hidden');
    if (app) app.classList.add('is-cutscene');
    if (blackout) {
      blackout.classList.remove('hidden');
      blackout.classList.add('is-visible', 'is-full');
    }

    let sourceIdx = 0;
    let waitingBlackout = true;
    let playbackStarted = false;

    const tryNextSourceOrEnd = () => {
      if (!isCutsceneActive()) return;
      sourceIdx++;
      if (sourceIdx < sources.length) {
        loadSource(sources[sourceIdx]);
      } else {
        endActiveCutscene();
      }
    };

    const tryPlay = (allowMutedFallback = true) => {
      if (!isCutsceneActive()) return;
      try {
        const p = video.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (!isCutsceneActive()) {
              video.pause();
              return;
            }
            if (waitingBlackout) {
              // Видео разблокировано внутри пользовательского жеста — ждём окончания затемнения на 0-й секунде
              video.pause();
              try {
                if (video.readyState >= 1) video.currentTime = 0;
              } catch (e) {}
            }
          }).catch((err) => {
            if (!isCutsceneActive()) return;
            if (err && err.name === 'AbortError') return;
            if (allowMutedFallback && !video.muted && err && err.name === 'NotAllowedError') {
              // Если браузер запретил звук — запускаем видео без звука вместо пропуска
              video.muted = true;
              video.defaultMuted = true;
              video.setAttribute('muted', '');
              tryPlay(false);
            } else if (!waitingBlackout) {
              tryNextSourceOrEnd();
            }
          });
        }
      } catch (e) {
        if (allowMutedFallback && !video.muted) {
          video.muted = true;
          video.defaultMuted = true;
          video.setAttribute('muted', '');
          tryPlay(false);
        } else if (!waitingBlackout) {
          tryNextSourceOrEnd();
        }
      }
    };

    const loadSource = (url) => {
      if (!isCutsceneActive()) return;
      const audio = getAudioState();
      video.ontimeupdate = null;
      video.onended = endActiveCutscene;
      video.onerror = tryNextSourceOrEnd;
      video.onplaying = () => {
        if (!isCutsceneActive()) return;
        playbackStarted = true;
        if (!waitingBlackout) {
          video.classList.remove('hidden', 'is-fading');
        }
      };
      video.oncanplay = () => {
        if (!isCutsceneActive() || waitingBlackout || !video.paused) return;
        tryPlay(true);
      };
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.loop = false;

      // Во время 1.5с затемнения держим muted = true, чтобы разблокировать плеер без щелчка звука
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute('muted', '');
      video.volume = audio.volume;

      video.classList.remove('hidden');
      video.classList.add('is-fading');
      video.src = url;
      video.load();
      tryPlay(true);
    };

    loadSource(sources[0]);

    addCutsceneTimer(() => {
      if (!isCutsceneActive()) return;
      const audio = getAudioState();
      waitingBlackout = false;
      video.muted = audio.muted;
      video.defaultMuted = audio.muted;
      if (audio.muted) video.setAttribute('muted', '');
      else video.removeAttribute('muted');
      video.volume = audio.volume;
      video.classList.remove('hidden', 'is-fading');
      try {
        if (video.readyState >= 1 && video.currentTime > 0.25) {
          video.currentTime = 0;
        }
      } catch (e) {}
      tryPlay(true);

      // Защитный таймаут: если за 15 сек видео так и не стартовало (нет сети), пробуем резервный URL / завершаем
      addCutsceneTimer(() => {
        if (isCutsceneActive() && !playbackStarted && video.paused) {
          tryNextSourceOrEnd();
        }
      }, 15000);
    }, 1500);
  }
};
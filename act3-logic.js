// ==========================================
// СПЕЦИФИЧЕСКАЯ ЛОГИКА И СОБЫТИЯ АКТА III («КОРНИ ТИШИНЫ»)
// Использует данные из act3.js и базовые API из engine.js
// ==========================================

const Act3Logic = {
  _initialized: false,
  _rootsStep: 0,
  _rootsSolved: false,
  _rootsTimers: [],

  init() {
    if (this._initialized) return;
    this._initialized = true;
  },

  clearRootsTimers() {
    this._rootsTimers.forEach(clearTimeout);
    this._rootsTimers = [];
  },

  reset() {
    this._hubVisited = new Set();
    this.clearRootsTimers();
    this._rootsStep = 0;
    this._rootsSolved = false;
    this.closeRootsMinigame();
    const dlg = document.getElementById('game-dialogue');
    if (dlg) dlg.classList.remove('dialogue-crimson-alert');
  },

  getScriptLines() {
    return typeof act3Lines !== 'undefined' ? act3Lines : [];
  },

  getLoadingPoster() {
    return typeof ACT3_ASSETS !== 'undefined' ? ACT3_ASSETS.act3_loading : '';
  },

  getLoadingTip() {
    return 'Совет: в лесу Элианы сила не открывает двери — здесь ценится честный взгляд на правду.';
  },

  getWardrobeConfig() {
    return {
      list: typeof ACT3_WARDROBE_OUTFITS !== 'undefined' ? ACT3_WARDROBE_OUTFITS : [],
      map: typeof ACT3_OUTFITS !== 'undefined' ? ACT3_OUTFITS : {},
      currentId: state.act3Outfit || 'act3_1',
      mode: 'act3'
    };
  },

  getWardrobeReturnMusic() {
    return resolveAsset('bgm_sunlit_silence');
  },

  getWardrobeToast() {
    return 'Лесной образ выбран ✨';
  },

  getPreloadUrls() {
    const urls = [];
    const pools = [
      typeof ACT3_ASSETS !== 'undefined' ? ACT3_ASSETS : null,
      typeof KAIN_SPRITES !== 'undefined' ? KAIN_SPRITES : null,
      typeof ELIANA_SPRITES !== 'undefined' ? ELIANA_SPRITES : null,
      typeof ARCTURUS_SPRITES !== 'undefined' ? ARCTURUS_SPRITES : null,
      typeof DAVID_ACT3_SPRITES !== 'undefined' ? DAVID_ACT3_SPRITES : null,
      typeof ACT3_OUTFITS !== 'undefined' ? ACT3_OUTFITS : null
    ];
    pools.forEach((pool) => {
      if (!pool) return;
      Object.values(pool).forEach((u) => {
        if (typeof u === 'string' && !/\.(mp3|m4a|mp4|wav|ogg)(\?|$)/i.test(u)) {
          urls.push(u);
        }
      });
    });
    return urls;
  },

  preloadMedia() {},

  onActStart() {
    const cinema = document.getElementById('act1-intro-cinema');
    if (cinema) {
      const kicker = cinema.querySelector('.cinema-kicker');
      const title = cinema.querySelector('.cinema-title');
      if (kicker) kicker.textContent = 'АКТ III';
      if (title) title.textContent = 'Корни Тишины';
      cinema.style.background = '';

      // Отдельный независимый канал — гарантированно доиграет до конца
      try {
        if (this._startAudio) {
          this._startAudio.pause();
          this._startAudio = null;
        }
        const actStartUrl = 'https://github.com/artfix678/ACT-1-Files/raw/6b0a0a48013afb40672031585509c580d7d5666c/Act%20I/ActStart.mp3';
        const sfx = new Audio(actStartUrl);
        sfx.volume = (typeof state !== 'undefined' && typeof state.sfxVolume === 'number')
          ? state.sfxVolume
          : 0.85;
        sfx.onended = () => { this._startAudio = null; };
        this._startAudio = sfx;
        sfx.play().catch(() => {});
      } catch (e) {}

      cinema.classList.add('active');
      addSceneTimer(() => {
        cinema.classList.remove('active');
        renderScriptLine(0);
      }, 4000);
    } else {
      renderScriptLine(0);
    }
  },

  handleAction(line) {
    if (!line || !line.action) return false;
    const dlg = document.getElementById('game-dialogue');

    if (line.action === 'wardrobe_act3') {
      openWardrobe('story', 'act3');
      return true;
    }

    if (line.action === 'minigame_roots') {
      if (dlg) dlg.classList.add('hidden');
      this.openRootsMinigame();
      return true;
    }

    if (line.action === 'act3_blackout') {
      this.playAct3Blackout(line);
      return true;
    }
    if (line.action === 'act3_hub_talks') {
      this.startHubTalks();
      return true;
    }

    if (line.action === 'end_act3') {
      state.unlockedActs = Math.max(state.unlockedActs || 1, 5);
      saveProgress();
      fadeOutAllMusic(900);
      if (dlg) {
        dlg.classList.remove('dialogue-crimson-alert');
        dlg.classList.add('hidden');
      }
      openChapterCompleteModal('act3');
      return true;
    }

    return false;
  },

  getCompleteModalConfig() {
    return {
      iconUrl: resolveAsset('oskolok_wisdom_icon'),
      kicker: 'Акт III пройден',
      title: 'Корни Тишины',
      text: 'Все три осколка собраны: Жизнь, Память и Мудрость. Впереди — решающая битва у Терра-Замка…',
      primaryText: 'Финал: Терра-Замок',
      onPrimary: () => {
        showToast('Финал «Терра-Замок» уже в разработке ✨');
        returnToCover();
      },
      secondaryText: 'На обложку',
      onSecondary: () => returnToCover()
    };
  },

  // ==========================================
  // МИНИ-ИГРА «КОРНИ МУДРОСТИ» (ПАРЯЩИЙ КРИСТАЛЛ + 3 ЖИВЫХ КОРНЯ)
  // ==========================================

  _rootsNodes: [
    {
      title: 'Корень I — О враге (Арке)',
      prompt: 'Как следует смотреть на силу, рождённую из чужой боли?',
      options: [
        {
          text: '«Стереть Арктуруса силой и выжечь его след из истории»',
          correct: false,
          speaker: 'Каин',
          feedback: 'Гнев уже сломал его самого. Не повторяй чужую глупость.'
        },
        {
          text: '«Понять боль Арка, но не позволить ей уничтожить живых»',
          correct: true
        }
      ]
    },
    {
      title: 'Корень II — О цене и страже (Каине)',
      prompt: 'Можно ли спасти тишину, просто закрыв двери от мира?',
      options: [
        {
          text: '«Развернуться и уйти, оставив лес запертым от мира»',
          correct: false,
          speaker: 'Элиана',
          feedback: 'Закрытая дверь не спасёт дом от пожара снаружи.'
        },
        {
          text: '«Принять жертву честно — и не позволить ей пропасть зря»',
          correct: true
        }
      ]
    },
    {
      title: 'Корень III — О собственном пути',
      prompt: 'Что делать, когда страх велит отступить на самом пороге?',
      options: [
        {
          text: '«Попытаться сбежать домой, пока всё не зашло слишком далеко»',
          correct: false,
          speaker: 'Каин',
          feedback: 'Точно так же он однажды побоялся войти в замок. Итог ты знаешь.'
        },
        {
          text: '«Дойти до конца, чтобы у каждого остался шанс на завтра»',
          correct: true
        }
      ]
    }
  ],

  openRootsMinigame() {
    const host = document.getElementById('app-container') || document.body;
    let overlay = document.getElementById('roots-minigame-overlay');

    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'roots-minigame-overlay';
      overlay.className = 'act3-overlay';
      overlay.innerHTML = `
        <div class="roots-card">
          <div class="act3-kicker">ИСПЫТАНИЕ ЭЛИАНЫ</div>
          <h3 class="act3-title">Корни Мудрости</h3>

          <div class="roots-crystal-stage" id="roots-crystal-stage">
            <svg class="roots-svg" viewBox="0 0 260 120" aria-hidden="true">
              <path id="root-path-0" class="root-branch" d="M 130 62 C 95 62, 65 78, 30 98" />
              <path id="root-path-1" class="root-branch" d="M 130 62 C 130 85, 130 96, 130 112" />
              <path id="root-path-2" class="root-branch" d="M 130 62 C 165 62, 195 78, 230 98" />
              <circle id="root-node-0" class="root-node-dot" cx="30" cy="98" r="6" />
              <circle id="root-node-1" class="root-node-dot" cx="130" cy="112" r="6" />
              <circle id="root-node-2" class="root-node-dot" cx="230" cy="98" r="6" />
            </svg>
            <div class="roots-aura"></div>
            <img id="roots-main-crystal" class="roots-main-crystal float-crystal" alt="Осколок Мудрости">
          </div>

          <div id="roots-play-area">
            <div class="roots-node-title" id="roots-node-title"></div>
            <p class="roots-prompt" id="roots-prompt"></p>
            <div class="roots-options" id="roots-options"></div>
            <div class="roots-feedback hidden" id="roots-feedback"></div>
          </div>

          <div id="roots-victory-area" class="hidden">
            <p class="roots-victory-text">Все три корня вспыхнули изумрудным светом. Осколок Мудрости признал тебя.</p>
            <button type="button" id="roots-claim-btn" class="act3-primary-btn">Принять Осколок Мудрости</button>
          </div>
        </div>
      `;
      host.appendChild(overlay);

      overlay.querySelector('#roots-claim-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        this.claimWisdomShard();
      });
    }

    this.clearRootsTimers();
    this._rootsStep = 0;
    this._rootsSolved = false;

    const crystal = document.getElementById('roots-main-crystal');
    if (crystal) crystal.src = resolveAsset('oskolok_wisdom_icon') || '';

    const stage = document.getElementById('roots-crystal-stage');
    if (stage) stage.classList.remove('is-awakened');

    const playArea = document.getElementById('roots-play-area');
    const vicArea = document.getElementById('roots-victory-area');
    if (playArea) playArea.classList.remove('hidden');
    if (vicArea) vicArea.classList.add('hidden');

    this.renderRootsStep();
    requestAnimationFrame(() => overlay.classList.add('active'));
  },

  renderRootsStep() {
    for (let i = 0; i < 3; i++) {
      const path = document.getElementById(`root-path-${i}`);
      const dot = document.getElementById(`root-node-${i}`);
      const isLit = i < this._rootsStep;
      const isCurrent = i === this._rootsStep && !this._rootsSolved;
      if (path) {
        path.classList.toggle('lit', isLit);
        path.classList.toggle('current', isCurrent);
      }
      if (dot) {
        dot.classList.toggle('lit', isLit);
        dot.classList.toggle('current', isCurrent);
      }
    }

    const node = this._rootsNodes[this._rootsStep];
    if (!node) return;

    const titleEl = document.getElementById('roots-node-title');
    const promptEl = document.getElementById('roots-prompt');
    const optsEl = document.getElementById('roots-options');
    const fbEl = document.getElementById('roots-feedback');

    if (titleEl) titleEl.textContent = node.title;
    if (promptEl) promptEl.textContent = node.prompt;
    if (fbEl) {
      fbEl.textContent = '';
      fbEl.classList.add('hidden');
    }

    if (optsEl) {
      optsEl.innerHTML = '';
      node.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'roots-option-btn';
        btn.textContent = opt.text;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.handleRootsAnswer(opt, btn);
        });
        optsEl.appendChild(btn);
      });
    }
  },

  handleRootsAnswer(opt, btn) {
    if (this._rootsSolved) return;
    const fbEl = document.getElementById('roots-feedback');

    if (!opt.correct) {
      if (typeof playSynthChime === 'function') playSynthChime(190, 0.25);
      btn.classList.remove('is-wrong');
      void btn.offsetWidth;
      btn.classList.add('is-wrong');
      if (fbEl) {
        fbEl.innerHTML = `<strong>${opt.speaker}:</strong> «${opt.feedback}»`;
        fbEl.classList.remove('hidden');
      }
      return;
    }

    btn.classList.add('is-correct');
    if (typeof playSynthChime === 'function') playSynthChime(523 + this._rootsStep * 160, 0.35);
    this._rootsStep++;

    if (this._rootsStep >= this._rootsNodes.length) {
      this._rootsSolved = true;
      for (let i = 0; i < 3; i++) {
        const path = document.getElementById(`root-path-${i}`);
        const dot = document.getElementById(`root-node-${i}`);
        if (path) { path.classList.add('lit'); path.classList.remove('current'); }
        if (dot) { dot.classList.add('lit'); dot.classList.remove('current'); }
      }
      const stage = document.getElementById('roots-crystal-stage');
      if (stage) stage.classList.add('is-awakened');

      this._rootsTimers.push(
        setTimeout(() => {
          if (typeof playSfx === 'function') playSfx('sfx_forest_chime');
          if (typeof triggerFlash === 'function') triggerFlash('gold');
          const playArea = document.getElementById('roots-play-area');
          const vicArea = document.getElementById('roots-victory-area');
          if (playArea) playArea.classList.add('hidden');
          if (vicArea) vicArea.classList.remove('hidden');
        }, 520)
      );
    } else {
      this._rootsTimers.push(setTimeout(() => this.renderRootsStep(), 420));
    }
  },

  closeRootsMinigame() {
    const ov = document.getElementById('roots-minigame-overlay');
    if (ov) ov.classList.remove('active');
  },

  claimWisdomShard() {
    this.clearRootsTimers();
    this.closeRootsMinigame();
    showToast('Осколок Мудрости получен! ✨');
    currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
    renderScriptLine(currentScriptIndex);
  },

  // ==========================================
  // СПЛОШНОЕ ЗАТЕМНЕНИЕ НА 3 СЕК
  // ==========================================

  playAct3Blackout(line) {
    const dlg = document.getElementById('game-dialogue');
    const blackout = document.getElementById('game-blackout');
    const delayMs = (line && line.delayMs) || 3000;

    sceneBusyLocked = true;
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
  }, // <--- ВОТ ЭТА ЗАПЯТАЯ! Без неё весь файл падает с ошибкой

  _hubVisited: new Set(),
  _hubData: [
    {
      id: 'victor',
      label: 'Подойти к Виктору',
      toast: 'Виктор дорожит вами ✨',
      lines: [
        { speaker: 'Маруся', text: 'Ты правда уверен, что твой экран сдержит сигнал Террокула?', marusya: { outfit: 'act3_selected', emotion: 'soft' } },
        { speaker: 'Виктор', text: 'Нет. Я уверен в другом: я привёл тебя в этот мир и обязан вернуть домой невредимой. Не уходи вперёд одна.', victor: 'soft' }
      ]
    },
    {
      id: 'lucifer',
      label: 'Подойти к Люциферу',
      toast: 'Люцифер на вашей стороне ✨',
      lines: [
        { speaker: 'Люцифер', text: 'Только не строй из себя мученицу, Искра. Зажжёшь этот чёртов терминал — и выберемся отсюда живыми. А если Арктурус сунется к тебе, я сам сожгу его до пепла.', lucifer: 'smirk' }
      ]
    },
    {
      id: 'david',
      label: 'Подойти к Давиду',
      toast: 'Давид переживает за вас ✨',
      lines: [
        { speaker: 'Давид', text: 'Обещай не геройствовать, принцесса. Нас тут четверо с огромными амбициями — хоть раз дай нам поработать.', david3: 'soft' }
      ]
    },
    {
      id: 'kain',
      label: 'Подойти к Каину',
      toast: 'Каин полон решимости защитить вас ✨',
      lines: [
        { speaker: 'Каин', text: 'Помни, зачем ты это делаешь. Если мы выживем — вернём тишину в тот лес. Держись рядом со мной на мосту.', kain: 'neutral' }
      ]
    }
  ],

  startHubTalks() {
    this._hubVisited = new Set();
    this.showHubChoices();
  },

  showHubChoices() {
    const remaining = this._hubData.filter((item) => !this._hubVisited.has(item.id));
    const choicesBox = document.getElementById('game-choices');
    const dlg = document.getElementById('game-dialogue');

    // Все четверо пройдены — идём дальше к порталу
    if (remaining.length === 0) {
      sceneBusyLocked = false;
      if (choicesBox) {
        choicesBox.innerHTML = '';
        choicesBox.classList.add('hidden');
      }
      currentScriptIndex = resolveScriptIndex(currentScriptIndex + 1);
      renderScriptLine(currentScriptIndex);
      return;
    }

    sceneBusyLocked = true;
    if (typeof renderSprites === 'function') renderSprites({ hideSprites: true });
    if (dlg) dlg.classList.add('hidden');

    if (choicesBox) {
      choicesBox.innerHTML = '';
      const list = document.createElement('div');
      list.className = 'choice-list';

      remaining.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.textContent = item.label;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          choicesBox.classList.add('hidden');
          choicesBox.innerHTML = '';
          this._hubVisited.add(item.id);
          if (item.toast && typeof showToast === 'function') showToast(item.toast);
          this.playHubLines(item.lines, 0);
        });
        list.appendChild(btn);
      });

      choicesBox.appendChild(list);
      choicesBox.classList.remove('hidden');
    }
  },

  playHubLines(lines, idx) {
    if (idx >= lines.length) {
      this.showHubChoices();
      return;
    }

    const line = lines[idx];
    const dlg = document.getElementById('game-dialogue');
    const spk = document.getElementById('game-speaker');
    const txt = document.getElementById('game-text');

    if (typeof renderSprites === 'function') renderSprites(line);

    if (dlg) {
      dlg.classList.remove('hidden', 'is-narration', 'side-left', 'side-right');
      dlg.classList.add(line.speaker === 'Маруся' ? 'side-left' : 'side-right');
    }
    if (spk) spk.textContent = line.speaker;
    if (txt) {
      if (typeof runTypewriter === 'function') runTypewriter(txt, line.text);
      else txt.textContent = line.text;
    }

    const onNext = (e) => {
      e.stopImmediatePropagation();
      if (typeof typewriterBusy !== 'undefined' && typewriterBusy && typeof stopTypewriter === 'function') {
        stopTypewriter();
        if (txt) txt.textContent = line.text;
        return;
      }
      if (dlg) dlg.removeEventListener('click', onNext, true);
      this.playHubLines(lines, idx + 1);
    };

    if (dlg) dlg.addEventListener('click', onNext, true);
  }
};
/* Kotoba — application shell, router, landing page and views. */
(function () {
  'use strict';

  const LEVELS = window.JP_LEVELS;
  const LEVEL_ORDER = window.JP_LEVEL_ORDER;
  const CATS = window.JP_CATEGORIES;
  const LESSONS = window.JP_LESSONS;
  const KANJI = window.JP_KANJI;
  const VOCAB = window.JP_VOCAB;
  const KANA = window.JP_KANA;
  const DECKS = window.JP_DECKS;
  const STROKES = window.JP_STROKES || null;
  // Placement of the base kana and the small ゃ/ゅ/ょ inside the 109-unit pad
  // when a contracted sound (きゃ, シュ, …) is composed from two glyphs.
  const STROKE_COMBO_LAYOUT = [
    { tx: 0, ty: 20, scale: 0.57 },
    { tx: 53, ty: 36, scale: 0.5 }
  ];

  const app = document.getElementById('app');
  const header = document.getElementById('site-header');
  const nav = document.getElementById('main-nav');
  const menuToggle = document.getElementById('menu-toggle');

  const state = {
    cleanup: [],
    kanaSideCleanup: null
  };
  let lastKanjiLevel = 'N5';
  let blankPad = false;
  try { blankPad = localStorage.getItem('kotoba.blankPad') === 'true'; } catch {}
  let toastTimer = null;

  /* ---------------------------------------------------------------- utils */

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ESC[ch]);
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function lessonById(id) { return LESSONS.find(l => l.id === id) || null; }
  function lessonsFor(level) { return LESSONS.filter(l => l.level === level); }
  function progressPercent(done, total) { return total ? Math.round((done / total) * 100) : 0; }

  const TOTAL_CARDS = DECKS.countCards('hiragana', 'all') + DECKS.countCards('katakana', 'all') + KANJI.length + VOCAB.length;

  /* ------------------------------------------------------------- progress */

  const STORAGE_KEY = 'kotoba.progress.v1';
  let completed = loadProgress();

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Array.isArray(parsed.completed) ? [...new Set(parsed.completed.filter(id => lessonById(id)))] : [];
    } catch (err) {
      return [];
    }
  }
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ completed }));
    } catch (err) { /* Storage can be unavailable in private mode — progress simply stays in memory. */ }
  }
  function isDone(id) { return completed.includes(id); }
  function setDone(id, done) {
    if (done && !completed.includes(id)) completed.push(id);
    if (!done) completed = completed.filter(x => x !== id);
    saveProgress();
  }

  /* ---------------------------------------------------------------- toast */

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ---------------------------------------------------------------- audio */

  const player = new Audio();
  let playback = 0;
  function speak(text, clip, native) {
    const id = ++playback;
    player.pause();
    window.speechSynthesis?.cancel();
    if (native) { speakFallback(text, id); return; }
    // Both scripts use the same recording, keyed by katakana code points.
    const key = Array.from(text, ch => {
      const code = ch.codePointAt(0);
      return (code >= 0x3041 && code <= 0x3096 ? code + 96 : code).toString(16);
    }).join('-');
    player.src = `assets/audio/${clip || key}.mp3`;
    player.play().catch(error => {
      if (id !== playback) return;
      if (error.name === 'NotAllowedError') showToast('Allow sound for this site, then try again.');
      else speakFallback(text, id);
    });
  }

  function speakFallback(text, id) {
    if (!('speechSynthesis' in window)) {
      showToast('Audio isn’t supported in this browser.');
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      utter.rate = 0.82;
      utter.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const ja = voices.find(v => /^ja/i.test(v.lang));
      if (ja) utter.voice = ja;
      utter.onerror = () => {
        if (id === playback) showToast('Couldn’t play audio. Check your connection or Japanese voice settings.');
      };
      window.speechSynthesis.speak(utter);
    } catch (err) {
      showToast('Audio is unavailable right now.');
    }
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-speak]');
    if (trigger) {
      event.preventDefault();
      speak(trigger.getAttribute('data-speak'), trigger.dataset.clip, trigger.hasAttribute('data-native'));
    }
  });

  /* ------------------------------------------------------- header / drawer */

  function openMenu() {
    header.classList.add('nav-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
  }
  function closeMenu() {
    header.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  }
  function toggleMenu() {
    if (header.classList.contains('nav-open')) closeMenu(); else openMenu();
  }

  menuToggle.addEventListener('click', toggleMenu);
  document.addEventListener('click', event => {
    if (!header.classList.contains('nav-open')) return;
    if (!event.target.closest('#site-header')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('nav-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', event => {
      event.preventDefault();
      app.focus({ preventScroll: false });
      app.scrollIntoView({ block: 'start' });
    });
  }
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ---------------------------------------------------------------- router */

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const path = raw.split('?')[0];
    const parts = path.split('/').filter(Boolean).map(part => {
      try { return decodeURIComponent(part); } catch (err) { return part; }
    });

    if (!parts.length) return { name: 'home' };

    if (parts[0] === 'kana') {
      if (parts.length === 2 && (parts[1] === 'hiragana' || parts[1] === 'katakana')) {
        return { name: 'kana', script: parts[1] };
      }
      return { name: 'notfound' };
    }

    if (parts[0] === 'kanji') {
      if (parts.length === 1) {
        return { name: 'kanji', level: lastKanjiLevel };
      }
      if (parts.length === 2 && [...LEVEL_ORDER, 'Extra'].includes(parts[1])) {
        lastKanjiLevel = parts[1];
        return { name: 'kanji', level: parts[1] };
      }
      return { name: 'notfound' };
    }

    if (parts[0] === 'level' && parts.length === 2 && LEVELS[parts[1]]) {
      return { name: 'level', level: parts[1] };
    }

    if (['mock','exam'].includes(parts[0]) && parts.length === 2 && LEVEL_ORDER.includes(parts[1])) {
      return { name: parts[0], level: parts[1] };
    }
    if (parts[0] === 'lesson' && parts.length === 2 && lessonById(parts[1])) {
      return { name: 'lesson', id: parts[1] };
    }

    if (parts[0] === 'flashcards') {
      if (parts.length === 1) return { name: 'decks' };
      if (parts.length === 3) return { name: 'flash', kind: parts[1], param: parts[2] };
      return { name: 'notfound' };
    }

    return { name: 'notfound' };
  }

  function titleFor(route) {
    switch (route.name) {
      case 'home': return 'Kotoba — Learn Japanese, one character at a time';
      case 'kana': return (route.script === 'hiragana' ? 'Hiragana' : 'Katakana') + ' chart — Kotoba';
      case 'kanji': return 'Kanji explorer · ' + route.level + ' — Kotoba';
      case 'level': return 'JLPT ' + route.level + ' · ' + LEVELS[route.level].name + ' — Kotoba';
      case 'exam': return route.level + ' practice exam — Kotoba';
      case 'mock': return route.level + ' timed mock exam — Kotoba';
      case 'lesson': {
        const lesson = lessonById(route.id);
        return lesson ? lesson.title + ' — Kotoba' : 'Lesson — Kotoba';
      }
      case 'decks': return 'Flashcards — Kotoba';
      case 'flash': {
        const info = DECKS.DECK_INFO[route.kind];
        const paramOk = route.kind === 'hiragana' || route.kind === 'katakana' || route.kind === 'vocab'
          ? DECKS.countCards(route.kind, route.param) > 0
          : route.kind === 'mixed'
            ? LEVEL_ORDER.includes(route.param)
            : (route.param === 'all' || LEVEL_ORDER.includes(route.param) || (route.kind === 'kanji' && ['Extra','batch'].includes(route.param)));
        return info && paramOk ? info.title + ' flashcards — Kotoba' : 'Page not found — Kotoba';
      }
      default: return 'Page not found — Kotoba';
    }
  }

  function updateNav(route) {
    let active = '';
    if (route.name === 'kana') active = route.script;
    else if (route.name === 'kanji') active = 'kanji';
    else if (route.name === 'decks' || route.name === 'flash') active = 'flashcards';
    else if (['level', 'exam', 'mock'].includes(route.name) && (route.level === 'N5' || route.level === 'N1')) active = route.level;
    else if (route.name === 'lesson') {
      const lesson = lessonById(route.id);
      if (lesson && (lesson.level === 'N5' || lesson.level === 'N1')) active = lesson.level;
    }
    nav.querySelectorAll('a').forEach(link => {
      const on = link.getAttribute('data-nav') === active;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function runCleanup() {
    playback++;
    player.pause();
    window.speechSynthesis?.cancel();
    if (state.kanaSideCleanup) {
      try { state.kanaSideCleanup(); } catch (err) { /* keep cleaning up */ }
      state.kanaSideCleanup = null;
    }
    while (state.cleanup.length) {
      const fn = state.cleanup.pop();
      try { fn(); } catch (err) { /* keep cleaning up */ }
    }
    state.kanaSideCleanup = null;
    document.documentElement.classList.remove('modal-open');
  }

  function render() {
    const route = parseRoute();
    runCleanup();
    closeMenu();
    updateNav(route);
    document.title = titleFor(route);

    try {
      switch (route.name) {
        case 'home': renderHome(); break;
        case 'kana': renderKana(route.script); break;
        case 'kanji': renderKanji(route.level); break;
        case 'level': renderLevel(route.level); break;
        case 'exam': renderExam(route.level); break;
        case 'mock': state.cleanup.push(window.renderMock(app, route.level, esc)); break;
        case 'lesson': renderLesson(route.id); break;
        case 'decks': renderDeckPicker(); break;
        case 'flash': renderFlashSession(route.kind, route.param); break;
        default: renderNotFound(); break;
      }
    } catch (err) {
      console.error(err);
      renderError();
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  function renderNotFound() {
    app.innerHTML = `
      <section class="section empty-page">
        <div class="container container--narrow center">
          <p class="big-seal" lang="ja">迷</p>
          <p class="eyebrow">404 · Page not found</p>
          <h1 class="page-title">This path doesn’t exist <em>yet.</em></h1>
          <p class="page-lead page-lead--center">The page may have moved, or the link may be incomplete. Let’s get you back to something useful.</p>
          <div class="page-actions page-actions--center">
            <a class="btn btn--primary" href="#/">Back to home</a>
            <a class="btn btn--ghost" href="#/flashcards">Browse flashcards</a>
          </div>
        </div>
      </section>`;
  }

  function renderError() {
    app.innerHTML = `
      <section class="section empty-page">
        <div class="container container--narrow center">
          <p class="big-seal" lang="ja">困</p>
          <p class="eyebrow">Something went wrong</p>
          <h1 class="page-title">We hit an unexpected bump.</h1>
          <p class="page-lead page-lead--center">Refresh the page, or head back home and try again.</p>
          <div class="page-actions page-actions--center">
            <a class="btn btn--primary" href="#/">Back to home</a>
          </div>
        </div>
      </section>`;
  }

  /* ------------------------------------------------------------------ home */

  function levelCard(code) {
    const lv = LEVELS[code];
    const lessons = lessonsFor(code);
    const done = lessons.filter(l => isDone(l.id)).length;
    const num = LEVEL_ORDER.indexOf(code) + 1;
    const tag = code === 'N5' ? 'Start here' : code === 'N1' ? 'Top level' : (num === 2 ? 'Build' : num === 3 ? 'Turn the corner' : 'Go deeper');
    return `
      <a class="level-card ${code === 'N5' || code === 'N1' ? 'level-card--featured' : ''}" href="#/level/${code}" style="--lv:${lv.color};--lv-soft:${lv.soft}">
        <span class="level-card-top"><span class="level-card-code">${code}</span><span class="level-card-tag">${tag}</span></span>
        <span class="level-card-watermark" lang="ja" aria-hidden="true">${lv.kanji}</span>
        <span class="level-card-jp" lang="ja">${lv.jp}</span>
        <span class="level-card-name">${lv.name}</span>
        <span class="level-card-desc">${lv.tagline}</span>
        <span class="level-card-foot">
          <span>${lessons.length} lessons</span>
          <span class="level-card-arrow" aria-hidden="true">→</span>
        </span>
        ${done > 0 ? `<span class="level-card-progress"><span style="width:${progressPercent(done, lessons.length)}%"></span></span>` : ''}
      </a>`;
  }

  function renderHome() {
    const completedCount = completed.length;

    app.innerHTML = `
      <section class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="eyebrow"><span class="eyebrow-dot"></span> Learn Japanese · <span lang="ja">日本語</span></p>
            <h1 class="hero-title">Learn Japanese,<br><em>one character</em><br>at a time.</h1>
            <p class="hero-lead">From your first <span class="jp-inline" lang="ja">あ</span> to N1 nuance. Master hiragana, katakana and kanji, follow a clear JLPT path, then make it stick with flashcards that keep returning until you remember.</p>
            <div class="hero-actions">
              <a class="btn btn--primary" href="#/kana/hiragana">Start with hiragana <span aria-hidden="true">→</span></a>
              <a class="btn btn--ghost" href="#/flashcards"><span class="btn-glyph" aria-hidden="true">▤</span> Try the flashcards</a>
            </div>
            <ul class="hero-notes" aria-label="Highlights">
              <li>No account needed</li>
              <li>Progress saved in this browser</li>
              <li>Romaji throughout</li>
            </ul>
            ${completedCount > 0 ? `<p class="hero-resume">You’ve completed <strong>${completedCount}</strong> ${completedCount === 1 ? 'lesson' : 'lessons'} so far. <a class="text-link" href="#/level/${LESSONS.find(l=>!isDone(l.id))?.level || 'N1'}">Keep going <span aria-hidden="true">→</span></a></p>` : ''}
          </div>

          <div class="hero-art" aria-hidden="true">
            <div class="art-card art-card--back">
              <span class="art-vertical" lang="ja">日本語</span>
              <span class="art-sun"></span>
            </div>
            <div class="art-card art-card--main">
              <div class="art-top"><span>Today’s character</span><span>01 / 46</span></div>
              <div class="art-char" lang="ja">あ</div>
              <div class="art-romaji"><em>a</em><span>vowel · あ行</span></div>
              <div class="art-rule"></div>
              <div class="art-example">
                <span class="art-example-jp" lang="ja">あめ</span>
                <span class="art-example-meta"><em>ame</em> · rain</span>
                <span class="art-example-audio">♪</span>
              </div>
            </div>
            <div class="art-chip art-chip--level">
              <span class="art-chip-kicker">Your path</span>
              <span class="art-chip-main">N5 <i>→</i> N1</span>
            </div>
            <div class="art-chip art-chip--deck">
              <span class="art-chip-num">${TOTAL_CARDS}</span>
              <span class="art-chip-kicker">cards to flip</span>
            </div>
          </div>
        </div>
        <div class="container">
          <div class="hero-strip" role="list" aria-label="Kotoba at a glance">
            <div role="listitem"><strong>3</strong><span>writing systems</span></div>
            <div role="listitem"><strong>5</strong><span>JLPT levels</span></div>
            <div role="listitem"><strong>${LESSONS.length}</strong><span>focused lessons</span></div>
            <div role="listitem"><strong>${TOTAL_CARDS}</strong><span>interactive cards</span></div>
          </div>
        </div>
      </section>

      <section class="section scripts-section" aria-labelledby="scripts-title">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow">01 · Start with the scripts</p>
              <h2 class="section-title" id="scripts-title">Three scripts. <em>One language.</em></h2>
            </div>
            <p class="section-lead">Hiragana and katakana share the same sounds but do different jobs. Kanji carries meaning. Open a chart, tap a character, hear it, and trace it.</p>
          </div>

          <div class="script-grid">
            <a class="script-card script-card--red" href="#/kana/hiragana">
              <span class="script-card-top"><span>Script 01</span><span class="script-card-arrow" aria-hidden="true">↗</span></span>
              <span class="script-card-char" lang="ja" aria-hidden="true">あ</span>
              <span class="script-card-title">Hiragana <span lang="ja">ひらがな</span></span>
              <span class="script-card-desc">The rounded script for grammar, native words and readings above kanji. Your first 46 sounds.</span>
              <span class="script-card-foot"><span>46 basic · 25 voiced · 33 contracted</span><span class="text-link">Open chart <span aria-hidden="true">→</span></span></span>
            </a>

            <a class="script-card script-card--blue" href="#/kana/katakana">
              <span class="script-card-top"><span>Script 02</span><span class="script-card-arrow" aria-hidden="true">↗</span></span>
              <span class="script-card-char" lang="ja" aria-hidden="true">ア</span>
              <span class="script-card-title">Katakana <span lang="ja">カタカナ</span></span>
              <span class="script-card-desc">The angular script for loanwords, names, sound effects and emphasis. Same sounds, new shapes.</span>
              <span class="script-card-foot"><span>46 basic · 25 voiced · 33 contracted</span><span class="text-link">Open chart <span aria-hidden="true">→</span></span></span>
            </a>

            <a class="script-card script-card--ink" href="#/kanji">
              <span class="script-card-top"><span>Script 03</span><span class="script-card-arrow" aria-hidden="true">↗</span></span>
              <span class="script-card-char" lang="ja" aria-hidden="true">漢</span>
              <span class="script-card-title">Kanji <span lang="ja">漢字</span></span>
              <span class="script-card-desc">Explore all 2,136 Jōyō kanji and additional study characters. Search by reading or meaning and practise in small sets.</span>
              <span class="script-card-foot"><span>${KANJI.length} kanji · N5 to N1 + extras</span><span class="text-link">Explore kanji <span aria-hidden="true">→</span></span></span>
            </a>
          </div>
        </div>
      </section>

      <section class="section path-section" aria-labelledby="path-title">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow">02 · The JLPT path</p>
              <h2 class="section-title" id="path-title">A clear route from <em>N5 to N1.</em></h2>
            </div>
            <p class="section-lead">Each level is its own menu with lessons for grammar, reading, writing, vocabulary and listening. N5 and N1 sit right in the main navigation — no digging required.</p>
          </div>

          <div class="level-grid">
            ${LEVEL_ORDER.map(levelCard).join('')}
          </div>

          <div class="path-note">
            <p><strong>New to Japanese?</strong> Begin at N5 with hiragana, then add one grammar lesson at a time. <strong>Already advanced?</strong> Jump straight into N1 nuance.</p>
            <div class="path-note-links">
              <a class="text-link" href="#/level/N5">Open JLPT N5 <span aria-hidden="true">→</span></a>
              <a class="text-link" href="#/level/N1">Open JLPT N1 <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section class="section promo-section" aria-labelledby="promo-title">
        <div class="container">
          <div class="promo-card">
            <div class="promo-art" aria-hidden="true">
              <div class="mini-deck">
                <div class="mini-card mini-card--3"><span lang="ja">漢</span><small>kanji</small></div>
                <div class="mini-card mini-card--2"><span lang="ja">ア</span><small>katakana</small></div>
                <div class="mini-card mini-card--1">
                  <span class="mini-card-tag">Hiragana · 01</span>
                  <span class="mini-card-char" lang="ja">あ</span>
                  <span class="mini-card-hint">type the romaji <i>→</i></span>
                </div>
                <div class="mini-chip mini-chip--a">a <span>✓</span></div>
                <div class="mini-chip mini-chip--b" lang="ja">もう一度</div>
              </div>
            </div>
            <div class="promo-copy">
              <p class="eyebrow eyebrow--light">03 · Recall, not rereading</p>
              <h2 class="promo-title" id="promo-title">Flip. Type. <em>Remember.</em></h2>
              <p class="promo-lead">Our flashcards show Japanese first and ask you to produce the answer. If you get it wrong, the card flips over and slips back into the deck at a random spot — so you meet it again before the round ends.</p>
              <ol class="promo-steps">
                <li><span class="step-num">01</span><div><strong>Read the Japanese</strong><p>Kana, kanji or a vocabulary word, with romaji for transcription on every answer.</p></div></li>
                <li><span class="step-num">02</span><div><strong>Type your answer</strong><p>Press Enter to check. Review the answer, then choose Next card when you’re ready.</p></div></li>
                <li><span class="step-num">03</span><div><strong>Wrong cards come back</strong><p>They rejoin the deck at random and stay in play until you get them right.</p></div></li>
              </ol>
              <a class="btn btn--light" href="#/flashcards">Choose a deck <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ----------------------------------------------------------- kana views */

  const KANA_ROW_NAMES = {
    basic: ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa', 'n'],
    voiced: ['ga', 'za', 'da', 'ba', 'pa']
  };

  /* ------------------------------------------------- kana stroke guidance */

  function clampNum(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function getStrokeGuide(script, k) {
    const glyphs = STROKES && STROKES[script] && STROKES[script].glyphs;
    if (!glyphs) return null;
    const parts = [];
    let count = 0;
    for (let i = 0; i < k.length; i++) {
      const raw = glyphs[k[i]];
      if (!raw || !raw.length) return null;
      const layout = k.length > 1 ? STROKE_COMBO_LAYOUT[i] : { tx: 0, ty: 0, scale: 1 };
      const strokes = raw.map(row => {
        count += 1;
        return {
          d: row[0],
          x: clampNum(row[1] * layout.scale + layout.tx, 7.6, 101.4),
          y: clampNum(row[2] * layout.scale + layout.ty, 7.6, 101.4),
          t: row[3],
          n: count,
          transform: layout.scale === 1 ? '' : `translate(${layout.tx} ${layout.ty}) scale(${layout.scale})`
        };
      });
      parts.push({ char: k[i], strokes, small: i > 0 });
    }
    // Keep start numbers distinct around closely spaced marks such as dakuten.
    const placed = [];
    for (const stroke of parts.flatMap(part => part.strokes)) {
      search: for (let radius = 0; radius <= 24; radius += 2) {
        for (let i = 0; i < 16; i++) {
          const x = stroke.x + radius * Math.cos(i * Math.PI / 8);
          const y = stroke.y + radius * Math.sin(i * Math.PI / 8);
          if (x < 6 || x > 103 || y < 6 || y > 103) continue;
          if (placed.some(p => Math.hypot(x - p.x, y - p.y) < 10.5)) continue;
          Object.assign(stroke, { x, y });
          break search;
        }
      }
      placed.push(stroke);
    }
    return { parts, total: count };
  }

  function traceGuideHtml(guide, k) {
    if (!guide) {
      return `<span class="trace-ghost ${k.length > 1 ? 'is-combo' : ''}" lang="ja" aria-hidden="true">${esc(k)}</span>`;
    }
    const ghosts = [];
    const inks = [];
    const badges = [];
    guide.parts.forEach(part => {
      part.strokes.forEach(st => {
        const tr = st.transform ? ` transform="${st.transform}"` : '';
        ghosts.push(`<path class="trace-stroke" d="${st.d}"${tr} pathLength="1"/>`);
        inks.push(`<path class="trace-draw" d="${st.d}"${tr} pathLength="1"/>`);
        badges.push(`<g class="trace-num" data-step="${st.n}"><circle cx="${st.x.toFixed(1)}" cy="${st.y.toFixed(1)}" r="6.6"/><text x="${st.x.toFixed(1)}" y="${st.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${st.n}</text></g>`);
      });
    });
    return `<svg class="trace-svg" viewBox="0 0 109 109" aria-hidden="true" focusable="false">
        <g class="trace-ghosts">${ghosts.join('')}</g>
        <g class="trace-inks">${inks.join('')}</g>
        <g class="trace-nums">${badges.join('')}</g>
      </svg>`;
  }

  function traceStepsHtml(guide) {
    if (!guide) return '';
    const rows = [];
    guide.parts.forEach(part => {
      if (guide.parts.length > 1) {
        rows.push(`<li class="trace-step-part">${part.small ? 'Then add' : 'Start with'} <span class="trace-step-kana" lang="ja">${esc(part.char)}</span>${part.small ? '<span class="trace-step-where">small, lower right</span>' : ''}</li>`);
      }
      part.strokes.forEach(st => {
        rows.push(`<li class="trace-step"><span class="trace-step-num" aria-hidden="true">${st.n}</span><span class="trace-step-text">${esc(st.t)}</span></li>`);
      });
    });
    return `<div class="trace-steps">
        <div class="trace-steps-head">
          <span class="mini-label">How to write</span>
          <span class="trace-count">${guide.total} ${guide.total === 1 ? 'stroke' : 'strokes'}</span>
        </div>
        <ol class="trace-step-list">${rows.join('')}</ol>
      </div>`;
  }

  function renderKana(script) {
    const data = KANA[script];
    const other = script === 'hiragana' ? 'katakana' : 'hiragana';
    const otherData = KANA[other];
    const cells = [];
    let chartHtml = '';

    data.sections.forEach((section, sIdx) => {
      const names = KANA_ROW_NAMES[section.id];
      const rowsHtml = section.rows.map((row, rIdx) => {
        const label = names ? names[rIdx] : row.label;
        const cellsHtml = row.cells.map(cell => {
          const idx = cells.length;
          cells.push({
            k: cell.k, r: cell.r, ex: cell.ex || null, note: cell.note || '',
            section: section.title
          });
          return `
            <button type="button" class="kana-cell" data-idx="${idx}" aria-pressed="false" aria-label="${esc(cell.k)}, ${esc(cell.r)}">
              <span class="kana-glyph" lang="ja">${esc(cell.k)}</span>
              <span class="kana-romaji">${esc(cell.r)}</span>
            </button>`;
        }).join('');
        return `<div class="kana-row"><span class="kana-row-label" aria-hidden="true">${esc(label)}</span>${cellsHtml}</div>`;
      }).join('');

      chartHtml += `
        <section class="chart-block" aria-label="${esc(section.title)}" ${sIdx ? 'hidden' : ''}>
          <div class="kana-rows" style="--cols:${section.cols}">${rowsHtml}</div>
        </section>`;
    });

    app.innerHTML = `
      <section class="page-head page-head--kana" style="--accent:${data.color}">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a><span aria-hidden="true">/</span><span>Scripts</span><span aria-hidden="true">/</span><span aria-current="page">${data.name}</span>
          </nav>
          <div class="kana-head-grid">
            <div>
              <p class="eyebrow"><span class="eyebrow-dot"></span> Script ${script === 'hiragana' ? '01' : '02'} · <span lang="ja">${data.jp}</span></p>
              <h1 class="page-title">${data.name} <span class="title-jp" lang="ja">${data.jp}</span></h1>
              <p class="page-lead">${esc(data.description)}</p>
              <div class="page-actions">
                <a class="btn btn--primary" href="#/flashcards/${script}/basic">Practise ${data.name} cards <span aria-hidden="true">→</span></a>
                <a class="btn btn--ghost" href="#/kana/${other}">Switch to ${otherData.name}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--tight" aria-label="${data.name} chart and writing pad">
        <div class="container kana-workbench">
          <aside class="chart-drawer" aria-label="Interactive chart">
            <button class="chart-toggle" type="button" aria-expanded="false" aria-controls="kana-chart">☷ Chart</button>
            <div class="kana-chart" id="kana-chart" hidden>
              <div class="chart-intro">
                <strong>${data.name} chart</strong>
                <button type="button" class="chart-close" aria-label="Close chart">×</button>
              </div>
              <div class="chart-groups">
                ${['Basic 46', 'Voiced 25', 'Yōon 33'].map((title, i) => `<button type="button" data-group="${i}" aria-pressed="${!i}">${title}</button>`).join('')}
              </div>
              ${chartHtml}
            </div>
          </aside>
          <div class="kana-side" id="kana-side"></div>
        </div>
      </section>

      <section class="section section--tight">
        <div class="container">
          <div class="cta-band" style="--accent:${data.color}">
            <div>
              <p class="eyebrow">Keep going</p>
              <h2 class="cta-title">Turn the chart into <em>memory.</em></h2>
              <p class="cta-text">Start with the 46 basic sounds, or take on voiced and contracted sounds too. Every answer shows romaji and an example.</p>
            </div>
            <div class="cta-actions">
              ${DECKS.kanaOptions(script).map(opt => `<a class="btn btn--${opt.primary ? 'primary' : 'ghost'}" href="${opt.route}">${esc(opt.label)} · ${opt.count} cards</a>`).join('')}
              <a class="text-link" href="#/lesson/${script === 'hiragana' ? 'n5-hiragana' : 'n5-katakana'}">Read the ${data.name} lesson <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>`;

    const side = document.getElementById('kana-side');
    const chart = document.getElementById('kana-chart');
    const drawer = chart.parentElement;
    const toggle = drawer.querySelector('.chart-toggle');
    const groups = [...chart.querySelectorAll('[data-group]')];
    const blocks = [...chart.querySelectorAll('.chart-block')];
    function openChart(open) {
      chart.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }
    function showGroup(index) {
      blocks.forEach((block, i) => {
        block.hidden = i !== index;
        groups[i].setAttribute('aria-pressed', String(i === index));
      });
    }
    groups.forEach((button, i) => button.onclick = () => showGroup(i));
    toggle.onpointerenter = e => { if (e.pointerType === 'mouse') openChart(true); };
    drawer.onpointerleave = e => {
      if (e.pointerType === 'mouse' && !chart.matches(':focus-visible, :has(:focus-visible)')) openChart(false);
    };
    toggle.onclick = e => {
      openChart(e.pointerType === 'mouse' || chart.hidden);
      if (!chart.hidden && chart.getBoundingClientRect().bottom > innerHeight) {
        side.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    };
    chart.querySelector('.chart-close').onclick = () => { openChart(false); toggle.focus(); };
    const dismiss = e => {
      if (chart.hidden) return;
      if (e.type === 'keydown') {
        if (e.key !== 'Escape') return;
        toggle.focus();
      } else if (drawer.contains(e.target)) return;
      openChart(false);
    };
    for (const type of ['pointerdown', 'focusin', 'keydown']) {
      document.addEventListener(type, dismiss);
      state.cleanup.push(() => document.removeEventListener(type, dismiss));
    }

    function drawPanel(idx) {
      if (state.kanaSideCleanup) {
        state.kanaSideCleanup();
        state.kanaSideCleanup = null;
      }
      const item = cells[idx];
      const example = item.ex ? { jp: item.ex[0], romaji: item.ex[1], en: item.ex[2] } : null;
      const long = item.k.length > 1;
      const guide = getStrokeGuide(script, item.k);

      side.innerHTML = `
        <div class="kana-card">
          <div class="kana-card-top">
            <span class="mini-label">Selected character</span>
            <button class="hear-btn" type="button" data-speak="${esc(item.k)}" aria-label="Hear ${esc(item.k)} pronounced">Hear it <span aria-hidden="true">♪</span></button>
          </div>
          <div class="kana-card-main">
            <span class="kana-preview ${long ? 'is-combo' : ''}" lang="ja">${esc(item.k)}</span>
            <div class="kana-preview-meta">
              <span class="kana-preview-romaji">${esc(item.r)}</span>
              <span class="kana-preview-script">${data.name} · ${esc(item.section)}</span>
            </div>
          </div>
          ${example
            ? `<div class="kana-example">
                 <span class="kana-example-jp" lang="ja">${esc(example.jp)}</span>
                 <span class="kana-example-meta"><em>${esc(example.romaji)}</em> · ${esc(example.en)}</span>
               </div>`
            : `<p class="kana-fallback">A ${esc(item.section.toLowerCase())} sound in ${data.name}. Listen, repeat, then trace the strokes below.</p>`}
          ${item.note ? `<p class="kana-note"><span aria-hidden="true">✎</span><span>${esc(item.note)}</span></p>` : ''}

          <div class="trace-head">
            <span class="mini-label">Trace &amp; write</span>
            <div class="trace-tools">
              ${guide ? `<button class="text-btn trace-play" type="button" id="trace-play" aria-pressed="false"><span class="trace-play-icon" aria-hidden="true">▶</span> <span id="trace-play-label">Watch strokes</span></button>` : ''}
              <button class="text-btn" type="button" id="trace-clear">Clear pad</button>
            </div>
          </div>
          ${guide ? `<div class="trace-mode">
            <label><input id="trace-blank" type="checkbox" ${blankPad?'checked':''}> No guides</label>
            <button type="button" class="text-btn" id="trace-undo" disabled>Undo stroke</button>
          </div>` : ''}
          <div class="trace-wrap">
            ${traceGuideHtml(guide, item.k)}
            <canvas id="trace-canvas" aria-label="Drawing pad — trace ${esc(item.k)} in stroke order with your finger, stylus or mouse"></canvas>
          </div>
          ${guide ? '<p class="trace-result" role="status" aria-live="polite"></p>' : ''}
          <div class="trace-nav">
            <button type="button" class="text-btn" data-step-by="-1" ${idx === 0 ? 'disabled' : ''}>← Previous</button>
            <span role="status">${idx + 1} / ${cells.length}</span>
            <button type="button" class="btn btn--primary btn--sm" data-step-by="1">${idx === cells.length - 1 ? 'Start over' : 'Next'} <span lang="ja">${cells[(idx + 1) % cells.length].k}</span> →</button>
          </div>
          <p class="trace-hint">${guide
            ? 'Lift your finger or pen after each stroke. Green strokes stay. If you miss, try that stroke again.'
            : 'Draw with a mouse, stylus or finger. Use the square as a guide, not a cage.'}</p>
          ${traceStepsHtml(guide)}
        </div>`;

      state.kanaSideCleanup = initTrace(side);
      side.querySelectorAll('[data-step-by]').forEach(button => {
        button.onclick = () => {
          const next = (idx + Number(button.dataset.stepBy)) % cells.length;
          const before = button.getBoundingClientRect().top;
          selectCell(next, false);
          const target = side.querySelector(`[data-step-by="${button.dataset.stepBy}"]`);
          (target.disabled ? side.querySelector('[data-step-by="1"]') : target).focus({ preventScroll: true });
          window.scrollBy({ top: target.getBoundingClientRect().top - before, behavior: 'instant' });
        };
      });
    }

    function selectCell(idx, focus) {
      const cell = cells[idx];
      if (!cell) return;
      chart.querySelectorAll('.kana-cell').forEach(btn => {
        const on = Number(btn.dataset.idx) === idx;
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      drawPanel(idx);
      const btn = chart.querySelector('.kana-cell[data-idx="' + idx + '"]');
      showGroup(blocks.indexOf(btn.closest('.chart-block')));
      if (focus) {
        btn.focus();
      }
    }

    chart.addEventListener('click', event => {
      const btn = event.target.closest('.kana-cell');
      if (!btn) return;
      selectCell(Number(btn.dataset.idx), false);
      openChart(false);
      toggle.focus({ preventScroll: true });
      side.scrollIntoView({ block: 'start' });
    });

    chart.addEventListener('keydown', event => {
      const btn = event.target.closest('.kana-cell');
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      let next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = idx + 1;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = idx - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = cells.length - 1;
      if (next === null) return;
      event.preventDefault();
      next = Math.max(0, Math.min(cells.length - 1, next));
      selectCell(next, true);
    });

    selectCell(0, false);
  }

  // Compare points at equal distances along each stroke, independent of pen speed.
  const intervals = 32;
  const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  function sampleInk(points) {
    const lengths = [0];
    for (let i=1;i<points.length;i++) lengths.push(lengths[i-1]+distance(points[i],points[i-1]));
    const length = lengths.at(-1);
    if (!length) return null;
    let j=1;
    const samples = Array.from({length:intervals+1},(_,i)=>{
      const d = length*i/intervals;
      while (j<points.length-1 && lengths[j]<d) j++;
      const t = (d-lengths[j-1])/(lengths[j]-lengths[j-1]);
      const a=points[j-1], b=points[j];
      return {x:a.x+t*(b.x-a.x), y:a.y+t*(b.y-a.y)};
    });
    return {length,samples};
  }

  function sampleGuide(path) {
    const len = path.getTotalLength();
    const matrix = path.transform.baseVal.consolidate()?.matrix;
    const samples = Array.from({length:intervals+1},(_,i)=>{
      const point = path.getPointAtLength(len*i/intervals);
      const p = matrix ? point.matrixTransform(matrix) : point;
      return {x:p.x/109, y:p.y/109};
    });
    return {samples,length:len*(matrix?.a ?? 1)/109};
  }

  function checkStroke(points, refs, index, blank) {
    const ink = sampleInk(points);
    if (!ink) return 'Draw a stroke instead of tapping.';
    const ref = refs[index];
    const ratio = ink.length/ref.length;
    const tolerance = Math.min(.09,.026+ref.length*.115)*(blank?1.45:1);
    // Compare position and shape separately so a small offset is less important
    // than a missing curve, a shortcut or drawing in the opposite direction.
    function compare(target, reverse=false) {
      let dx=0,dy=0,sum=0,peak=0;
      ink.samples.forEach((p,i)=>{
        const q=target.samples[reverse?intervals-i:i];
        const x=p.x-q.x, y=p.y-q.y;
        dx+=x; dy+=y; sum+=x*x+y*y;
        peak=Math.max(peak,Math.hypot(x,y));
      });
      const n=ink.samples.length;
      const shape=Math.sqrt(Math.max(0,sum/n-(dx*dx+dy*dy)/(n*n)));
      return {error:Math.sqrt(sum/n),shape,peak};
    }
    const match=compare(ref);
    const backward=compare(ref,true);
    if (backward.shape<match.shape*.7 && backward.error<tolerance*1.3)
      return 'Try the opposite direction.';
    if (refs.some((other,i)=>i!==index && compare(other).error<Math.min(.06,match.error*.65)))
      return 'Check the stroke order.';
    if (ratio < (blank ? .52 : .62)) return 'Try a longer stroke.';
    if (ratio > (blank ? 1.85 : 1.65)) return 'Shorten the stroke or lift your pen sooner.';
    if (distance(ink.samples[0],ref.samples[0])>tolerance*1.65)
      return 'Check where you start.';
    if (match.error>tolerance || match.peak>tolerance*1.95)
      return 'Check the position and end point.';
    if (match.shape>Math.min(tolerance*.76,ref.length*.18))
      return 'Check the shape and direction.';
    return '';
  }

  function initTrace(root) {
    const canvas = root.querySelector('#trace-canvas');
    const clearBtn = root.querySelector('#trace-clear');
    if (!canvas || !canvas.getContext) return null;
    const ctx = canvas.getContext('2d');
    const refs = Array.from(root.querySelectorAll('.trace-stroke'),sampleGuide);
    const result = root.querySelector('.trace-result');
    const toggle = root.querySelector('#trace-blank');
    const undo = root.querySelector('#trace-undo');
    let strokes = [];
    let current = null;
    let activePointer = null;
    let dpr = 1;
    let size = 0;

    function feedback(reason='') {
      if (!result) return;
      const n=strokes.length;
      undo.disabled=!n;
      result.dataset.state=reason?'retry':n?'pass':'ready';
      result.textContent = reason ? `Retry stroke ${n+1}. ${reason}` :
        n===refs.length ? `✓ Complete! ${n} of ${n} strokes correct.` :
        `${n?'✓ Correct · ':''}${n} of ${refs.length} strokes · ${blankPad?'Write from memory':'Follow the numbers'}`;
    }

    function pointFrom(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
        y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
      };
    }

    function redraw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!size) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#C4472D';
      ctx.fillStyle = '#C4472D';
      const lineWidth = Math.max(6, size * 0.036);
      ctx.lineWidth = lineWidth;

      strokes.forEach(stroke => {
        ctx.strokeStyle=ctx.fillStyle=stroke===current || !refs.length ? '#C4472D' : '#4F6A50';
        if (!stroke.length) return;
        if (stroke.length === 1) {
          ctx.beginPath();
          ctx.arc(stroke[0].x * size, stroke[0].y * size, lineWidth / 2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        ctx.beginPath();
        ctx.moveTo(stroke[0].x * size, stroke[0].y * size);
        for (let i = 1; i < stroke.length - 1; i++) {
          const mx = ((stroke[i].x + stroke[i + 1].x) / 2) * size;
          const my = ((stroke[i].y + stroke[i + 1].y) / 2) * size;
          ctx.quadraticCurveTo(stroke[i].x * size, stroke[i].y * size, mx, my);
        }
        const last = stroke[stroke.length - 1];
        ctx.lineTo(last.x * size, last.y * size);
        ctx.stroke();
      });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const nextSize = Math.round(rect.width);
      if (nextSize < 10) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (size === nextSize && canvas.width === Math.round(nextSize * dpr)) return;
      size = nextSize;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      redraw();
    }

    function onDown(event) {
      if (activePointer!==null || (refs.length && strokes.length===refs.length)) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (playing) stopDemo();
      event.preventDefault();
      try { canvas.setPointerCapture(event.pointerId); } catch (err) { /* older browsers */ }
      activePointer = event.pointerId;
      current = [pointFrom(event)];
      strokes.push(current);
      redraw();
    }
    function onMove(event) {
      if (activePointer !== event.pointerId || !current) return;
      event.preventDefault();
      const p = pointFrom(event);
      const last = current[current.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) < 0.004) return;
      current.push(p);
      redraw();
    }
    function onEnd(event) {
      if (activePointer === event.pointerId) {
        const cancelled = event.type!=='pointerup';
        if (!cancelled) onMove(event);
        const reason = !cancelled && refs.length ? checkStroke(current,refs,strokes.length-1,blankPad) : '';
        if (cancelled || reason) strokes.pop();
        activePointer = null;
        current = null;
        redraw();
        feedback(reason);
      }
    }

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onEnd);
    canvas.addEventListener('pointercancel', onEnd);
    canvas.addEventListener('lostpointercapture', onEnd);

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        stopDemo();
        strokes = [];
        current = null;
        activePointer = null;
        redraw();
        feedback();
        showToast('Pad cleared.');
      });
    }

    /* Stroke-order demo: redraws each stroke in order, following its direction. */
    const playBtn = root.querySelector('#trace-play');
    const playLabel = root.querySelector('#trace-play-label');
    const drawPaths = Array.from(root.querySelectorAll('.trace-draw'));
    const badges = Array.from(root.querySelectorAll('.trace-num'));
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let playing = false;
    let anims = [];
    let demoTimers = [];

    function later(fn, ms) {
      demoTimers.push(setTimeout(fn, ms));
    }

    function stopDemo() {
      demoTimers.forEach(clearTimeout);
      demoTimers = [];
      anims.forEach(anim => { try { anim.cancel(); } catch (err) { /* already finished */ } });
      anims = [];
      drawPaths.forEach(path => { path.style.strokeDashoffset = ''; });
      badges.forEach(badge => badge.classList.remove('is-active', 'is-done'));
      if (!playing) return;
      playing = false;
      root.classList.remove('is-demo');
      if (playBtn) {
        playBtn.setAttribute('aria-pressed', 'false');
        if (playLabel) playLabel.textContent = 'Watch strokes';
      }
    }

    function startDemo() {
      if (!playBtn || !drawPaths.length) return;
      if (playing) { stopDemo(); return; }
      playing = true;
      root.classList.add('is-demo');
      playBtn.setAttribute('aria-pressed', 'true');
      if (playLabel) playLabel.textContent = 'Stop demo';
      badges.forEach(badge => badge.classList.remove('is-active', 'is-done'));

      if (reduceMotion || typeof drawPaths[0].animate !== 'function') {
        // No motion: reveal each finished stroke's number in turn at a calm pace.
        badges.forEach((badge, i) => {
          later(() => {
            drawPaths[i].style.strokeDashoffset = '0';
            badges.forEach(b => b.classList.remove('is-done'));
            badges.slice(0, i + 1).forEach(b => b.classList.add('is-done'));
          }, i * 420);
        });
        later(stopDemo, Math.max(1800, badges.length * 420 + 800));
        return;
      }

      let at = 0;
      drawPaths.forEach((path, i) => {
        let len = 60;
        try { len = path.getTotalLength() || 60; } catch (err) { /* keep the estimate */ }
        const duration = Math.round(Math.min(780, Math.max(300, len * 8.5)));
        const startAt = at;
        const anim = path.animate(
          [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
          { duration, delay: startAt, easing: 'cubic-bezier(0.35, 0, 0.25, 1)', fill: 'both' }
        );
        anims.push(anim);
        later(() => {
          badges.forEach((badge, j) => {
            badge.classList.remove('is-active');
            if (j < i) badge.classList.add('is-done');
            else if (j === i) { badge.classList.remove('is-done'); badge.classList.add('is-active'); }
          });
        }, startAt);
        at += duration + 170;
      });
      later(() => {
        badges.forEach(badge => { badge.classList.remove('is-active'); badge.classList.add('is-done'); });
      }, at - 120);
      later(stopDemo, at + 620);
    }

    if (playBtn) playBtn.addEventListener('click', startDemo);
    if (toggle) {
      function setMode() {
        stopDemo();
        blankPad=toggle.checked;
        root.classList.toggle('is-blank',blankPad);
        playBtn.hidden=blankPad;
        if (blankPad) strokes = [];
        else if (current) strokes.pop();
        current=null;
        activePointer=null;
        redraw();
        feedback();
      }
      toggle.onchange=()=>{
        setMode();
        try { localStorage.setItem('kotoba.blankPad',String(blankPad)); } catch {}
      };
      undo.onclick=()=>{
        if (current) return;
        stopDemo();
        strokes.pop();
        redraw();
        feedback();
      };
      setMode();
    }

    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();
    requestAnimationFrame(resize);

    return function cleanupTrace() {
      stopDemo();
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
    };
  }

  /* ---------------------------------------------------------- kanji explorer */

  function readingSnippet(k) {
    const on = k.on[0] ? 'On ' + k.on[0].k : '';
    const kun = k.kun[0] ? 'Kun ' + k.kun[0].k : '';
    return [on, kun].filter(Boolean).join(' · ');
  }

  function kanjiCardHtml(k, idx) {
    return `
      <button type="button" class="kanji-card" data-idx="${idx}" aria-label="${esc(k.char)}, ${esc(k.meaning)}. Open details.">
        <span class="kanji-card-top"><span class="kanji-card-level">${k.level}</span><span class="kanji-card-more" aria-hidden="true">↗</span></span>
        <span class="kanji-card-char" lang="ja">${esc(k.char)}</span>
        <span class="kanji-card-meaning">${esc(k.meaning)}</span>
        <span class="kanji-card-reading">${esc(readingSnippet(k))}</span>
      </button>`;
  }

  function renderKanji(initialLevel) {
    const groups = [...LEVEL_ORDER, 'Extra'];
    let active = groups.includes(initialLevel) ? initialLevel : 'N5';
    let page = 0;
    const size = 20;
    const learnedKey = 'kotoba.kanji.learned';
    let learned = new Set();
    try { learned = new Set(localStorage.getItem(learnedKey) || ''); } catch {}
    let list = KANJI.filter(k => k.level === active);

    app.innerHTML = `
      <section class="page-head page-head--kanji">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a><span aria-hidden="true">/</span><span>Scripts</span><span aria-hidden="true">/</span><span aria-current="page">Kanji</span>
          </nav>
          <div class="kanji-head-grid">
            <div>
              <p class="eyebrow"><span class="eyebrow-dot"></span> Script 03 · <span lang="ja">漢字</span></p>
              <h1 class="page-title">Kanji <span class="title-jp" lang="ja">漢字</span></h1>
              <p class="page-lead">Learn up to 20 characters at a time. Open a character, say its reading, then test your memory with the cards for this set.</p>
              <p class="fine-note">The JLPT does not publish a current kanji syllabus. N5–N1 are estimates from Jonathan Waller’s study lists. Extra includes the other 172 characters on Japan’s 2,136-character Jōyō list. <a class="text-link" href="https://www.jlpt.jp/e/faq/index.html" target="_blank" rel="noopener">JLPT FAQ ↗</a></p>
            </div>
            <div class="kanji-head-card" aria-hidden="true">
              <span class="kanji-head-watermark" lang="ja">漢</span>
              <div class="kanji-head-stats">
                <div><strong>${KANJI.length}</strong><span>kanji</span></div>
                <div><strong>5</strong><span>JLPT levels</span></div>
                <div><strong>N5–N1</strong><span>sorted for you</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--tight" aria-label="Kanji by JLPT level">
        <div class="container">
          <div class="kanji-toolbar">
            <div class="level-tabs" role="tablist" aria-label="Filter kanji by JLPT level">
              ${groups.map(code => `
                <button type="button" class="level-tab ${code === active ? 'is-active' : ''}" role="tab" id="kanji-tab-${code}" data-kanji-level="${code}" aria-selected="${code === active}" aria-controls="kanji-grid" tabindex="${code === active ? '0' : '-1'}">
                  <strong>${code}</strong><span>${LEVELS[code]?.name || 'Jōyō'}</span><small>${KANJI.filter(k => k.level === code).length}</small>
                </button>`).join('')}
            </div>
            <p class="kanji-count" id="kanji-count" aria-live="polite"></p>
          </div>
          <div class="library-tools">
            <input class="flash-input" type="search" id="kanji-query" placeholder="Kanji, word, meaning or reading" aria-label="Search kanji">
            <label><input type="checkbox" id="kanji-all"> All groups</label>
            <label><input type="checkbox" id="kanji-joyo"> Jōyō only</label>
            <label><input type="checkbox" id="kanji-new"> Still learning</label>
          </div>
          <nav class="library-tools" aria-label="Study sets">
            <button class="text-btn" id="kanji-prev">← Previous</button>
            <span id="kanji-page"></span>
            <button class="text-btn" id="kanji-next">Next →</button>
            <a class="btn btn--primary btn--sm" id="kanji-batch" href="#/flashcards/kanji/batch">Practise this set</a>
          </nav>
          <div class="kanji-grid" id="kanji-grid" role="tabpanel" tabindex="0"></div>
          <div class="kanji-cta">
            <p><strong>Ready to test them?</strong> The flashcard deck asks for the core meaning and shows readings with romaji on the back.</p>
            <a class="btn btn--primary btn--sm" id="kanji-deck-link" href="#/flashcards/kanji/${active}">Practise ${active} kanji <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <dialog class="kanji-dialog" id="kanji-dialog" aria-labelledby="kanji-dialog-title">
        <div class="kanji-dialog-inner" id="kanji-dialog-inner"></div>
      </dialog>`;

    const grid = document.getElementById('kanji-grid');
    const count = document.getElementById('kanji-count');
    const tabs = Array.from(document.querySelectorAll('.level-tab'));
    const deckLink = document.getElementById('kanji-deck-link');
    const dialog = document.getElementById('kanji-dialog');
    const dialogInner = document.getElementById('kanji-dialog-inner');
    const query = app.querySelector('#kanji-query');
    const all = app.querySelector('#kanji-all');
    const joyo = app.querySelector('#kanji-joyo');
    const unseen = app.querySelector('#kanji-new');
    const prev = app.querySelector('#kanji-prev');
    const next = app.querySelector('#kanji-next');
    const batch = app.querySelector('#kanji-batch');
    const fold = text => text.toLowerCase().normalize('NFKC').replace(/[·.-]/g, '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
    const searchable = KANJI.map(k => fold([k.char, ...k.answers, ...k.on.concat(k.kun).flatMap(r => [r.k, r.r]), ...Object.values(k.example || {})].join(' ')));
    for (const input of [query, all, joyo, unseen]) input.oninput = () => { page = 0; paint(); };
    prev.onclick = () => { --page; paint(); };
    next.onclick = () => { ++page; paint(); };
    batch.onclick = () => DECKS.setBatch(list.map(k => k.char));

    function paint() {
      const term = fold(query.value.trim());
      const pool = KANJI.filter((k,i) => (all.checked || k.level === active) && (!joyo.checked || k.joyo) && searchable[i].includes(term));
      const matches = pool.filter(k => !unseen.checked || !learned.has(k.char));
      const pages = Math.ceil(matches.length / size);
      page = Math.max(0, Math.min(page, pages - 1));
      list = matches.slice(page * size, (page + 1) * size);
      grid.innerHTML = list.map(kanjiCardHtml).join('') || '<p>No matches. Try another group or clear a filter.</p>';
      grid.querySelectorAll('.kanji-card').forEach((el, i) => {
        if (learned.has(list[i].char)) el.querySelector('.kanji-card-more').textContent = '✓';
      });
      prev.disabled = !page;
      next.disabled = page + 1 >= pages;
      batch.hidden = !list.length;
      app.querySelector('#kanji-page').textContent = pages ? `Set ${page + 1} / ${pages}` : '0 sets';
      count.textContent = `${matches.length} across sets · ${pool.filter(k => learned.has(k.char)).length} / ${pool.length} learned`;
      deckLink.href = '#/flashcards/kanji/' + active;
      deckLink.innerHTML = `Practise ${active} kanji <span aria-hidden="true">→</span>`;
      tabs.forEach(tab => {
        const on = tab.dataset.kanjiLevel === active;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
    }

    function selectLevel(code, focusTab) {
      if (!groups.includes(code)) return;
      all.checked = false;
      page = 0;
      active = code;
      lastKanjiLevel = code;
      paint();
      if (focusTab) {
        const tab = tabs.find(t => t.dataset.kanjiLevel === code);
        if (tab) tab.focus();
      }
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => selectLevel(tab.dataset.kanjiLevel, false));
      tab.addEventListener('keydown', event => {
        const i = groups.indexOf(tab.dataset.kanjiLevel);
        let next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % groups.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + groups.length) % groups.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = groups.length - 1;
        if (next === null) return;
        event.preventDefault();
        selectLevel(groups[next], true);
      });
    });

    function readingsHtml(label, readings) {
      if (!readings || !readings.length) return '<span class="reading-empty">—</span>';
      return readings.map(r => `<span class="reading-chip"><span lang="ja">${esc(r.k)}</span><em>${esc(r.r)}</em></span>`).join('');
    }

    function openDetail(k) {
      dialogInner.innerHTML = `
        <div class="kanji-dialog-head">
          <span class="cat-badge cat-badge--level">${k.level} · ${k.strokes} strokes ${k.joyo ? '· Jōyō' : ''}</span>
          <button type="button" class="icon-close" id="kanji-dialog-close" aria-label="Close details">✕</button>
        </div>
        <div class="kanji-detail-hero">
          <div class="kanji-detail-char-wrap">
            <span class="kanji-detail-char" lang="ja">${esc(k.char)}</span>
            <button type="button" class="hear-btn" ${k.native ? 'data-native' : ''} data-speak="${esc(k.audio || (k.on[0] || k.kun[0]).k.replace(/[·-]/g,''))}">Hear it ♪</button>
          </div>
          <div class="kanji-detail-meaning">
            <span class="mini-label">Core meaning</span>
            <h2 id="kanji-dialog-title">${esc(k.meaning)}</h2>
            <p>Type “${esc(k.answers.slice(0, 2).join('” or “'))}” in the flashcard deck.</p>
          </div>
        </div>
        <div class="kanji-readings">
          <div class="kanji-reading-row"><span class="mini-label">On reading <small>音読み</small></span><div class="reading-chips">${readingsHtml('On', k.on)}</div></div>
          <div class="kanji-reading-row"><span class="mini-label">Kun reading <small>訓読み</small></span><div class="reading-chips">${readingsHtml('Kun', k.kun)}</div></div>
        </div>
        <p class="fine-note">On readings often appear in compounds. Kun readings often appear in native words. A dot separates the ending written in kana.</p>
        ${k.example ? `<div class="kanji-example">
          <div class="kanji-example-top">
            <span class="mini-label">Example word</span>
            <button type="button" class="hear-btn" ${k.native ? 'data-native' : ''} data-speak="${esc(k.example.kana)}">Hear “${esc(k.example.word)}” ♪</button>
          </div>
          <div class="kanji-example-main">
            <span class="kanji-example-word" lang="ja">${esc(k.example.word)}</span>
            <div class="kanji-example-meta">
              <span class="kanji-example-kana" lang="ja">${esc(k.example.kana)}</span>
              <span class="kanji-example-romaji">${esc(k.example.romaji)}</span>
              <span class="kanji-example-en">${esc(k.example.en)}</span>
            </div>
          </div>
        </div>` : ''}
        <div class="kanji-dialog-foot">
          <a class="btn btn--primary btn--sm" href="#/flashcards/kanji/${k.level}">Practise ${k.level} kanji <span aria-hidden="true">→</span></a>
          <button type="button" class="text-btn" id="mark-kanji">${learned.has(k.char) ? '✓ Learned · Undo' : 'Mark learned'}</button>
        </div>`;
      dialogInner.querySelector('#mark-kanji').onclick = () => {
        if (learned.has(k.char)) learned.delete(k.char); else learned.add(k.char);
        try { localStorage.setItem(learnedKey, [...learned].join('')); } catch { showToast('Progress saved for this visit only.'); }
        dialog.close();
        paint();
      };
      const closeBtn = dialogInner.querySelector('#kanji-dialog-close');
      if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
      document.documentElement.classList.add('modal-open');
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      if (closeBtn) closeBtn.focus();
    }

    grid.addEventListener('click', event => {
      const btn = event.target.closest('.kanji-card');
      if (!btn) return;
      const k = list[Number(btn.dataset.idx)];
      if (k) openDetail(k);
    });

    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('modal-open');
    });

    paint();
  }

  /* ----------------------------------------------------------- level view */

  function lessonCardHtml(lesson, number) {
    const cat = CATS[lesson.category];
    const done = isDone(lesson.id);
    return `
      <a class="lesson-card ${done ? 'is-done' : ''}" href="#/lesson/${lesson.id}" style="--cat-color:${lesson.level ? LEVELS[lesson.level].color : 'inherit'}">
        <div class="lesson-card-top">
          <span class="cat-badge cat-badge--${lesson.category}"><span class="cat-badge-icon" lang="ja" aria-hidden="true">${cat.icon}</span>${cat.label}</span>
          ${done ? '<span class="done-badge"><span aria-hidden="true">✓</span> Completed</span>' : `<span class="lesson-num">Lesson ${pad2(number)}</span>`}
        </div>
        <h3 class="lesson-card-title">${esc(lesson.title)}</h3>
        <p class="lesson-card-jp" lang="ja">${esc(lesson.jp)}</p>
        <p class="lesson-card-summary">${esc(lesson.summary)}</p>
        <div class="lesson-card-foot">
          <span>${lesson.minutes} min</span>
          <span>${lesson.quiz.length}-question quiz</span>
          <span class="lesson-card-arrow" aria-hidden="true">→</span>
        </div>
      </a>`;
  }

  function renderLevel(code) {
    const lv = LEVELS[code];
    const lessons = lessonsFor(code);
    const cats = Object.keys(CATS).filter(cat => lessons.some(l => l.category === cat));
    const doneCount = lessons.filter(l => isDone(l.id)).length;
    const pct = progressPercent(doneCount, lessons.length);
    const nextLesson = lessons.find(l => !isDone(l.id)) || lessons[0];
    let activeFilter = 'all';

    const kanjiCount = KANJI.filter(k => k.level === code).length;
    const vocabCount = VOCAB.filter(v => v.level === code).length;

    app.innerHTML = `
      <section class="page-head page-head--level" style="--lv:${lv.color};--lv-soft:${lv.soft}">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a><span aria-hidden="true">/</span><span>JLPT path</span><span aria-hidden="true">/</span><span aria-current="page">${code}</span>
          </nav>
          <div class="level-head-grid">
            <div class="level-head-copy">
              <p class="eyebrow"><span class="eyebrow-dot"></span> JLPT ${code} · <span lang="ja">${lv.jp}</span></p>
              <h1 class="page-title"><span class="level-code">${code}</span> ${lv.name}</h1>
              <p class="level-tagline">${esc(lv.tagline)}</p>
              <p class="page-lead">${esc(lv.description)}</p>
              <div class="level-meta" aria-label="Included in this study group">
                <span>${lessons.length} chapters</span><span>${vocabCount} vocabulary cards</span><span>${kanjiCount} kanji</span>
              </div>
              <div class="page-actions">
                <a class="btn btn--primary" href="#/lesson/${nextLesson.id}">${doneCount===lessons.length?'Review':doneCount?'Continue with':'Start with'} “${esc(nextLesson.title.split(':')[0])}” <span aria-hidden="true">→</span></a>
                <a class="btn btn--ghost" href="#/flashcards/mixed/${code}">Flip ${code} cards</a>
                <a class="btn btn--ghost" href="#/mock/${code}">${code} timed mock exam</a>
                <a class="text-link" href="#/exam/${code}">Untimed review · 50 questions</a>
              </div>
            </div>

            <aside class="level-head-card" aria-label="Level navigation and progress">
              <div class="level-head-card-top">
                <div>
                  <span class="mini-label">JLPT levels</span>
                  <p class="level-head-hint">Switch level</p>
                </div>
                <span class="level-stamp" aria-hidden="true" lang="ja">${lv.kanji}</span>
              </div>
              <div class="level-switcher">
                ${LEVEL_ORDER.map(c => `
                  <a class="level-switch-link ${c === code ? 'is-active' : ''}" href="#/level/${c}" ${c === code ? 'aria-current="page"' : ''}>
                    <strong>${c}</strong><span>${LEVELS[c].name}</span>
                  </a>`).join('')}
              </div>
              <div class="level-progress">
                <div class="level-progress-top"><span>Your progress</span><strong>${doneCount} / ${lessons.length} lessons</strong></div>
                <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${lessons.length}" aria-valuenow="${doneCount}" aria-label="${code} lessons completed"><span style="width:${pct}%"></span></div>
                <p class="level-progress-note">${doneCount === 0 ? 'Nothing completed yet — today is a good day to begin.' : doneCount === lessons.length ? 'Every lesson complete. Keep the words warm with flashcards.' : `${pct}% there. Your progress is saved in this browser.`}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section class="section section--tight" aria-label="What this level builds">
        <div class="container">
          <div class="level-overview">
            <div class="overview-card">
              <span class="mini-label">What you’ll build</span>
              <ul class="overview-list">
                ${lv.focus.map((item, i) => `<li><span>${pad2(i + 1)}</span>${esc(item)}</li>`).join('')}
              </ul>
            </div>
            <div class="overview-card">
              <span class="mini-label">A simple weekly rhythm</span>
              <ol class="overview-list overview-list--num">
                ${lv.routine.map((item, i) => `<li><span>${pad2(i + 1)}</span>${esc(item)}</li>`).join('')}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--tight" aria-labelledby="lessons-title-${code}">
        <div class="container">
          <div class="lessons-head">
            <div>
              <p class="eyebrow">Lessons · ${lessons.length} in ${code}</p>
              <h2 class="section-title" id="lessons-title-${code}">Study ${code}, <em>step by step.</em></h2>
            </div>
            <div class="filter-row" role="group" aria-label="Filter lessons by skill">
              <button type="button" class="filter-chip is-active" data-filter="all" aria-pressed="true">All <span>${lessons.length}</span></button>
              ${cats.map(cat => `<button type="button" class="filter-chip" data-filter="${cat}" aria-pressed="false">${CATS[cat].label} <span>${lessons.filter(l => l.category === cat).length}</span></button>`).join('')}
            </div>
          </div>
          <details class="passage word-bank">
            <summary class="text-link">Study ${vocabCount} ${code} words in sets of 20</summary>
            <p class="lesson-p">Read each word aloud. Hide its meaning with your hand and try to remember it. Try the cards, then return for the next set. Level groupings are estimates.</p>
            <div class="library-tools"><input type="search" aria-label="Search this level’s vocabulary" placeholder="Japanese, romaji or English">
            <button class="text-btn" data-older>← Previous</button><span role="status"></span>
            <button class="text-btn" data-newer>Next →</button><a class="btn btn--primary btn--sm" data-study>Practise this set</a></div>
            <div data-words></div>
          </details>
          <div class="lesson-grid" id="lesson-grid"></div>
          <div class="lesson-finish" style="--lv:${lv.color};--lv-soft:${lv.soft}">
            <div><p class="eyebrow">End of level</p><h2 class="finish-title">${code} mock exam</h2>
            <p class="finish-text">Timed sections · Japanese questions · One play per recording</p>
            <a class="text-link" href="#/exam/${code}">Untimed review · 50 questions</a></div>
            <a class="btn btn--primary" href="#/mock/${code}">Open mock exam →</a>
          </div>
        </div>
      </section>

      <section class="section section--tight" aria-labelledby="practice-title-${code}">
        <div class="container">
          <div class="practice-panel" style="--lv:${lv.color};--lv-soft:${lv.soft}">
            <div class="practice-head">
              <div>
                <p class="eyebrow">Practise ${code}</p>
                <h2 class="practice-title" id="practice-title-${code}">Make it stick with <em>flashcards.</em></h2>
                <p>Every deck shows Japanese first. Missed cards flip over and return to the deck at random until you answer them correctly.</p>
              </div>
              <a class="text-link" href="#/flashcards">All decks <span aria-hidden="true">→</span></a>
            </div>
            <div class="practice-grid">
              <a class="practice-card" href="#/flashcards/kanji/${code}"><span class="practice-icon" lang="ja" aria-hidden="true">漢</span><span class="practice-card-text"><strong>${code} kanji deck</strong><small>${kanjiCount} characters · meanings, readings &amp; romaji</small></span><span class="practice-arrow" aria-hidden="true">→</span></a>
              <a class="practice-card" href="#/flashcards/vocab/${code}"><span class="practice-icon" lang="ja" aria-hidden="true">語</span><span class="practice-card-text"><strong>${code} vocabulary deck</strong><small>${vocabCount} useful words · Japanese → English</small></span><span class="practice-arrow" aria-hidden="true">→</span></a>
              <a class="practice-card" href="#/flashcards/mixed/${code}"><span class="practice-icon" lang="ja" aria-hidden="true">混</span><span class="practice-card-text"><strong>Mixed ${code} review</strong><small>${kanjiCount + vocabCount} cards · kanji and vocabulary together</small></span><span class="practice-arrow" aria-hidden="true">→</span></a>
              ${code === 'N5' ? `
              <a class="practice-card" href="#/kana/hiragana"><span class="practice-icon" lang="ja" aria-hidden="true">あ</span><span class="practice-card-text"><strong>Hiragana chart</strong><small>Explore, hear and trace every character</small></span><span class="practice-arrow" aria-hidden="true">→</span></a>
              <a class="practice-card" href="#/kana/katakana"><span class="practice-icon" lang="ja" aria-hidden="true">ア</span><span class="practice-card-text"><strong>Katakana chart</strong><small>The same sounds in angular shapes</small></span><span class="practice-arrow" aria-hidden="true">→</span></a>` : ''}
              <a class="practice-card" href="#/kanji/${code}"><span class="practice-icon" lang="ja" aria-hidden="true">覧</span><span class="practice-card-text"><strong>${code} kanji explorer</strong><small>Open any character for readings and examples</small></span><span class="practice-arrow" aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </section>`;

    const grid = document.getElementById('lesson-grid');
    const bank = app.querySelector('.word-bank');
    const search = bank.querySelector('input');
    const back = bank.querySelector('[data-older]');
    const forward = bank.querySelector('[data-newer]');
    const study = bank.querySelector('[data-study]');
    const words = VOCAB.filter(w=>w.level===code);
    const pageKey = `kotoba.words.${code}`;
    let page = 0;
    try { page = parseInt(localStorage.getItem(pageKey),10) || 0; } catch {}
    function drawWords() {
      const term = search.value.trim().toLowerCase();
      const filtered = term ? words.filter(w=>[w.term,w.kana,w.romaji,...w.answers].some(v=>v.toLowerCase().includes(term))) : words;
      const pages = Math.ceil(filtered.length/20);
      page = Math.max(0,Math.min(page,pages-1));
      back.disabled = !page;
      forward.disabled = page+1>=pages;
      study.hidden = !!term;
      study.href = `#/flashcards/vocab/${code}-${page+1}`;
      if (!term) try { localStorage.setItem(pageKey,String(page)); } catch {}
      bank.querySelector('[role=status]').textContent = pages ? `Set ${page+1} / ${pages}` : 'No matches';
      bank.querySelector('[data-words]').innerHTML = filtered.slice(page*20,page*20+20).map(w=>`
        <div class="word-row"><strong lang="ja">${esc(w.term)}</strong>
        <span>${esc(w.kana)} · ${esc(w.romaji)}</span><span>${esc(w.meaning)}</span>
        <button type="button" class="hear-btn" data-speak="${esc(w.kana)}" ${w.native?'data-native':''} aria-label="Hear ${esc(w.term)}">♪ Hear</button></div>`).join('');
    }
    search.oninput = ()=>{page=0;drawWords();};
    back.onclick = ()=>{page--;drawWords();};
    forward.onclick = ()=>{page++;drawWords();};
    drawWords();
    const chips = Array.from(document.querySelectorAll('.filter-chip'));

    function paint() {
      const filtered = activeFilter === 'all' ? lessons : lessons.filter(l => l.category === activeFilter);
      grid.innerHTML = filtered.map(l => lessonCardHtml(l, lessons.indexOf(l) + 1)).join('');
      chips.forEach(chip => {
        const on = chip.dataset.filter === activeFilter;
        chip.classList.toggle('is-active', on);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        activeFilter = chip.dataset.filter;
        paint();
      });
    });

    paint();
  }

  /* ----------------------------------------------------------- lesson view */

  function listenButton(item) {
    if (!item.clip && !item.speak) return '';
    const [level, index] = item.clip ? item.clip.split('-') : [];
    const text = item.speak || window.JP_LISTEN[level][index].split('|')[0];
    return `<button type="button" class="hear-btn lesson-audio" data-speak="${esc(text)}" data-clip="${esc(item.clip)}">▶ Play audio</button>`;
  }

  function renderBlock(block) {
    switch (block.type) {
      case 'build': {
        const pieces = block.chunks.map((_, i) => i);
        const shuffled = shuffleCopy(pieces);
        if (shuffled.every((n, i) => n === i)) shuffled.push(shuffled.shift());
        return `<section class="passage builder">
          <h3 class="block-title">Build the sentence</h3>
          <p>Tap the pieces to copy the order in the example. Say each part as you go.</p>
          <p class="lesson-p"><strong>${esc(block.model.en)}</strong></p>
          <p class="passage-jp" lang="ja" data-built></p>
          <div class="pieces">${shuffled.map(i => `<button type="button" data-piece="${i}" lang="ja">${esc(block.chunks[i][0])}</button>`).join('')}</div>
          <p role="status">Choose the first piece.</p>
          <div class="pieces"><button type="button" class="text-btn" data-hint>Show a hint</button>
          <button type="button" class="text-btn" data-reset>Start over</button></div>
          <details class="passage-details"><summary>See how the parts fit <span class="summary-plus">+</span></summary>
          <ol class="lesson-list">${block.chunks.map(([jp, gloss]) => `<li><strong lang="ja">${esc(jp)}</strong> · ${esc(gloss)}</li>`).join('')}</ol></details>
        </section>`;
      }
      case 'practice':
        return `<section class="passage">
          <h3 class="block-title">${block.clip ? 'Listen first' : 'Your turn'}</h3>
          <p>${esc(block.prompt)}</p>${listenButton(block)}
          <details class="passage-details"><summary>${block.clip ? 'Read the script' : 'Check your answer'} <span class="summary-plus">+</span></summary>
            <div class="passage-jp" lang="ja">${esc(block.model.jp)}</div>
            <div class="passage-romaji">${esc(block.model.romaji)}</div>
            <div class="passage-en">${esc(block.model.en)}</div>
          </details></section>`;
      case 'p':
        return `<p class="lesson-p">${esc(block.text)}</p>`;
      case 'h':
        return `<h2 class="lesson-subhead">${esc(block.text)}</h2>`;
      case 'table':
        return `
          <div class="table-scroll" role="region" aria-label="${esc(block.caption || 'Reference table')}" tabindex="0">
            <table class="lesson-table">
              ${block.caption ? `<caption>${esc(block.caption)}</caption>` : ''}
              <thead><tr>${block.headers.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${block.rows.map(row => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>`;
      case 'examples':
        return `
          <div class="examples-block">
            <h3 class="block-title">${esc(block.title)}</h3>
            <div class="example-list">
              ${block.items.map(item => `
                <div class="example">
                  <div class="example-jp" lang="ja">${esc(item.jp)}</div>
                  <div class="example-romaji">${esc(item.romaji)}</div>
                  <div class="example-en">${esc(item.en)}</div>
                  <button type="button" class="hear-btn lesson-audio" ${item.clip?`data-clip="${esc(item.clip)}"`:'data-native'} data-speak="${esc(item.jp)}">♪ Hear example</button>
                </div>`).join('')}
            </div>
          </div>`;
      case 'passage':
        return `
          <figure class="passage">
            <figcaption class="passage-head">
              <span class="mini-label">Reading practice</span>
              <h3>${esc(block.title)}</h3>
            </figcaption>
            ${block.clip ? `<button class="hear-btn lesson-audio" type="button" data-clip="${esc(block.clip)}" data-speak="${esc(block.jp.replace(/[AB]：/g,''))}">♪ Play recording</button>
            <details class="passage-details"><summary>Show Japanese and romaji</summary>` : ''}
            <div class="passage-jp" lang="ja">${esc(block.jp)}</div>
            <div class="passage-romaji">${esc(block.romaji)}</div>
            ${block.clip ? '</details>' : ''}
            <details class="passage-details">
              <summary><span class="summary-label">Show English translation</span><span class="summary-plus" aria-hidden="true">+</span></summary>
              <div class="passage-en">${esc(block.en)}</div>
            </details>
          </figure>`;
      case 'tip':
        return `
          <aside class="tip-box">
            <span class="tip-icon" aria-hidden="true">✎</span>
            <div><strong>${esc(block.title)}</strong><p>${esc(block.text)}</p></div>
          </aside>`;
      case 'list': {
        const tag = block.ordered ? 'ol' : 'ul';
        return `
          <div class="list-block">
            <h3 class="block-title">${esc(block.title)}</h3>
            <${tag} class="lesson-list ${block.ordered ? 'lesson-list--ordered' : ''}">
              ${block.items.map(item => `<li>${esc(item)}</li>`).join('')}
            </${tag}>
          </div>`;
      }
      default:
        return '';
    }
  }

  function completeButton(lesson, done, todoLabel, doneLabel, extraClass) {
    return `
      <button class="complete-btn ${done ? 'is-done' : ''} ${extraClass || ''}" type="button" data-complete="${lesson.id}" data-label-todo="${esc(todoLabel)}" data-label-done="${esc(doneLabel)}" aria-pressed="${done}">
        <span class="complete-icon" aria-hidden="true">${done ? '✓' : '○'}</span>
        <span class="complete-btn-label">${done ? esc(doneLabel) : esc(todoLabel)}</span>
      </button>`;
  }

  function renderLesson(id) {
    const lesson = lessonById(id);
    if (!lesson) { renderNotFound(); return; }

    const lv = LEVELS[lesson.level];
    const cat = CATS[lesson.category];
    const siblings = lessonsFor(lesson.level);
    const idx = siblings.findIndex(l => l.id === lesson.id);
    const prev = idx > 0 ? siblings[idx - 1] : null;
    const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
    const done = isDone(lesson.id);

    app.innerHTML = `
      <article class="lesson-page" style="--lv:${lv.color};--lv-soft:${lv.soft}">
        <header class="page-head page-head--lesson">
          <div class="container container--narrow">
            <nav class="crumbs" aria-label="Breadcrumb">
              <a href="#/">Home</a><span aria-hidden="true">/</span><a href="#/level/${lesson.level}">JLPT ${lesson.level}</a><span aria-hidden="true">/</span><span>${cat.label}</span>
            </nav>
            <div class="lesson-kicker">
              <span class="cat-badge cat-badge--${lesson.category}"><span class="cat-badge-icon" lang="ja" aria-hidden="true">${cat.icon}</span>${cat.label}</span>
              <span class="lesson-kicker-meta">JLPT ${lesson.level} · ${lv.name} · Lesson ${pad2(idx + 1)} of ${pad2(siblings.length)}</span>
            </div>
            <h1 class="page-title lesson-title">${esc(lesson.title)}</h1>
            <p class="lesson-title-jp" lang="ja">${esc(lesson.jp)}</p>
            <p class="page-lead">${esc(lesson.summary)}</p>
            <div class="lesson-meta-row">
              <span class="meta-pill"><span aria-hidden="true">◷</span> ${lesson.minutes} min read</span>
              <span class="meta-pill"><span aria-hidden="true">◉</span> ${lesson.objectives.length} goals</span>
              <span class="meta-pill"><span aria-hidden="true">✎</span> ${lesson.quiz.length}-question quiz</span>
              ${completeButton(lesson, done, 'Mark complete', 'Completed', 'complete-btn--top')}
            </div>
          </div>
        </header>

        <div class="container container--narrow lesson-content">
          <div class="objectives-card">
            <span class="mini-label">By the end of this lesson</span>
            <ul>
              ${lesson.objectives.map(o => `<li><span aria-hidden="true">→</span>${esc(o)}</li>`).join('')}
            </ul>
          </div>

          <div class="lesson-blocks">
            ${lesson.blocks.map(renderBlock).join('')}
          </div>

          <section class="quiz-box" aria-labelledby="quiz-title">
            <div class="quiz-head">
              <div>
                <p class="eyebrow">Chapter ${pad2(idx + 1)}</p>
                <h2 class="quiz-title" id="quiz-title">Chapter quiz</h2>
              </div>
              <p>Choose the best answer. You’ll get instant feedback and a short explanation.</p>
            </div>
            <div class="quiz-list">
              ${lesson.quiz.map((q, qi) => `
                <div class="quiz-item" data-quiz="${qi}">
                  <p class="quiz-q"><span class="quiz-num">${pad2(qi + 1)}</span><span>${esc(q.q)}</span></p>
                  ${listenButton(q)}
                  <div class="quiz-options">
                    ${q.options.map((opt, oi) => `
                      <button class="quiz-option" type="button" data-qi="${qi}" data-oi="${oi}">
                        <span class="quiz-letter" aria-hidden="true">${'ABCD'[oi]}</span><span>${esc(opt)}</span>
                      </button>`).join('')}
                  </div>
                  <p class="quiz-explain" aria-live="polite" hidden></p>
                </div>`).join('')}
            </div>
            <div class="page-actions">
              <strong id="quiz-score" role="status">0 of ${lesson.quiz.length} answered</strong>
              <button type="button" class="btn btn--ghost btn--sm" id="retry-quiz" hidden>Retry quiz</button>
            </div>
          </section>

          <div class="lesson-finish">
            <div>
              <p class="eyebrow">Finish strong</p>
              <h2 class="finish-title">${done ? 'Lesson complete.' : 'One lesson closer.'}</h2>
              <p class="finish-text">${done ? 'It’s saved in this browser. Keep the words warm with a quick flashcard round.' : 'Mark this lesson complete to track your progress through ' + lesson.level + '.'}</p>
            </div>
            <div class="finish-actions">
              ${completeButton(lesson, done, 'Mark lesson complete', 'Completed — tap to undo', 'complete-btn--large')}
              <a class="btn btn--ghost" href="#/flashcards/mixed/${lesson.level}">Practise ${lesson.level} cards <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <nav class="lesson-nav" aria-label="Lesson navigation">
            ${prev
              ? `<a class="lesson-nav-link" href="#/lesson/${prev.id}"><span class="mini-label"><span aria-hidden="true">←</span> Previous</span><strong>${esc(prev.title)}</strong></a>`
              : `<div class="lesson-nav-side is-empty"><span class="mini-label">Start of level</span><strong>First lesson of ${lesson.level}</strong></div>`}
            <a class="lesson-nav-all" href="#/level/${lesson.level}">All ${lesson.level} lessons</a>
            ${next
              ? `<a class="lesson-nav-link lesson-nav-link--next" href="#/lesson/${next.id}"><span class="mini-label">Next <span aria-hidden="true">→</span></span><strong>${esc(next.title)}</strong></a>`
              : `<a class="lesson-nav-link lesson-nav-link--next" href="#/mock/${lesson.level}"><span class="mini-label">End of level →</span><strong>${lesson.level} mock exam</strong></a>`}
          </nav>
        </div>
      </article>`;

    const builder = app.querySelector('.builder');
    if (builder) {
      const { chunks, model } = lesson.blocks.find(b => b.type === 'build');
      const status = builder.querySelector('[role=status]');
      const built = builder.querySelector('[data-built]');
      const hint = builder.querySelector('[data-hint]');
      let index = 0;
      builder.onclick = event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.hasAttribute('data-reset')) {
          index = 0;
          builder.querySelectorAll('button').forEach(b => b.disabled = false);
          built.textContent = '';
          status.textContent = 'Choose the first piece.';
        } else if (button === hint) {
          status.textContent = `Look for “${chunks[index][1]}”.`;
        } else if (Number(button.dataset.piece) === index) {
          button.disabled = true;
          const [jp, gloss] = chunks[index++];
          built.textContent += jp;
          status.textContent = `${jp} · ${gloss}. Choose the next piece.`;
          if (index === chunks.length) {
            built.textContent = model.jp;
            hint.disabled = true;
            status.textContent = `Complete! ${model.romaji}`;
          }
        } else {
          status.textContent = `That piece comes later. Try the part that means “${chunks[index][1]}”.`;
        }
      };
    }

    // Completion toggles (top + bottom buttons share the same state)
    app.querySelectorAll('[data-complete]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lessonId = btn.dataset.complete;
        const nextDone = !isDone(lessonId);
        setDone(lessonId, nextDone);
        app.querySelectorAll('[data-complete="' + lessonId + '"]').forEach(b => {
          b.classList.toggle('is-done', nextDone);
          b.setAttribute('aria-pressed', nextDone ? 'true' : 'false');
          const label = b.querySelector('.complete-btn-label');
          const icon = b.querySelector('.complete-icon');
          if (label) label.textContent = nextDone ? b.dataset.labelDone : b.dataset.labelTodo;
          if (icon) icon.textContent = nextDone ? '✓' : '○';
        });
        const finishTitle = app.querySelector('.finish-title');
        const finishText = app.querySelector('.finish-text');
        if (finishTitle) finishTitle.textContent = nextDone ? 'Lesson complete.' : 'One lesson closer.';
        if (finishText) finishText.textContent = nextDone
          ? 'It’s saved in this browser. Keep the words warm with a quick flashcard round.'
          : 'Mark this lesson complete to track your progress through ' + lesson.level + '.';
        showToast(nextDone ? 'Lesson marked complete. よくできました。' : 'Lesson marked as not complete.');
      });
    });

    const score = app.querySelector('#quiz-score');
    const retry = app.querySelector('#retry-quiz');
    retry.onclick = () => {
      app.querySelectorAll('.quiz-item').forEach(item => {
        item.className = 'quiz-item';
        item.querySelector('.quiz-explain').hidden = true;
        item.querySelectorAll('.quiz-option').forEach(btn => {
          btn.className = 'quiz-option';
          btn.disabled = false;
        });
      });
      score.textContent = `0 of ${lesson.quiz.length} answered`;
      retry.hidden = true;
      app.querySelector('.quiz-option').focus({ preventScroll: true });
      app.querySelector('.quiz-box').scrollIntoView();
    };
    app.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        const q = lesson.quiz[qi];
        const item = btn.closest('.quiz-item');
        if (!q || !item || item.classList.contains('is-answered')) return;
        item.classList.add('is-answered');
        const correct = oi === q.answer;
        item.querySelectorAll('.quiz-option').forEach(optBtn => {
          const n = Number(optBtn.dataset.oi);
          optBtn.disabled = true;
          if (n === q.answer) optBtn.classList.add('is-correct');
          if (n === oi && !correct) optBtn.classList.add('is-wrong');
        });
        const explain = item.querySelector('.quiz-explain');
        explain.innerHTML = `<strong>${correct ? 'Correct.' : 'Not quite.'}</strong> ${esc(q.explain)}`;
        explain.hidden = false;
        item.classList.add(correct ? 'is-correct' : 'is-wrong');
        const answered = app.querySelectorAll('.quiz-item.is-answered').length;
        const points = app.querySelectorAll('.quiz-item.is-correct').length;
        score.textContent = `${answered} of ${lesson.quiz.length} answered · ${points} correct`;
        retry.hidden = answered !== lesson.quiz.length;
      });
    });
  }

  /* Five ten-question sections. Save choices separately from lesson completion. */
  function renderExam(level) {
    const bank = window.JP_EXAMS[level];
    const size = 10;
    const skills = bank.filter((_, i) => i % size === 0).map(q => q.skill);
    const key = `kotoba.exam.v1.${level}`;
    const fresh = () => ({ page: 0, answers: Array(bank.length).fill(null), done: false });
    let attempt = fresh();
    let persistent = true;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && Number.isInteger(saved.page) && skills[saved.page] &&
        Array.isArray(saved.answers) && saved.answers.length === bank.length &&
        saved.answers.every((a, i) => a === null || (Number.isInteger(a) && bank[i].options[a] !== undefined))) {
        attempt = saved;
      }
    } catch { persistent = false; }
    const count = () => attempt.answers.filter(a => a !== null).length;
    const correct = i => attempt.answers[i] === bank[i].answer;
    const points = list => list.filter(i => correct(i)).length;
    function save() {
      try { localStorage.setItem(key, JSON.stringify(attempt)); }
      catch { persistent = false; }
    }
    app.innerHTML = `<article class="container container--narrow exam" style="--lv:${LEVELS[level].color};--lv-soft:${LEVELS[level].soft}">
      <a class="back-link" href="#/level/${level}">← ${level} lessons</a>
      <h1 class="page-title">${level} practice exam</h1>
      <p class="lesson-p">Choose one answer per question. You can change it until you submit. Play audio as often as you need. Each question is worth one point. This is a course review, not an official JLPT score.</p>
      <div class="exam-body"></div></article>`;
    const body = app.querySelector('.exam-body');
    function status() {
      const n = count();
      body.querySelector('[role=status]').textContent = `${n} / ${bank.length} answered · ${persistent ? 'Saved in this browser' : 'Keep this page open — saving is unavailable'}`;
      body.querySelector('progress').value = n;
      body.querySelectorAll('[data-page]').forEach((btn, p) => {
        const answered = attempt.answers.slice(p * size, (p + 1) * size).filter(a => a !== null).length;
        btn.textContent = `${skills[p]} ${answered}/${size}`;
      });
      body.querySelector('[data-submit]').disabled = n !== bank.length;
      body.querySelector('[data-missing]').hidden = n === bank.length;
    }
    function draw() {
      const start = attempt.page * size;
      const indexes = bank.map((_, i) => i);
      if (attempt.done) {
        const result = points(indexes);
        body.innerHTML = `<section class="quiz-box">
          <p class="eyebrow">Your result</p>
          <h2 class="quiz-title">${result} / ${bank.length} correct · ${Math.round(result * 100 / bank.length)}%</h2>
          <ul class="lesson-list">${skills.map((name, p) => `<li>${name} · ${points(indexes.slice(p * size, (p + 1) * size))}/${size}</li>`).join('')}</ul>
          <div class="page-actions"><button type="button" class="btn btn--primary" data-retake>Retake exam</button>
          <a class="btn btn--ghost" href="#/level/${level}">Back to lessons</a></div></section>
          <h2 class="lesson-subhead">Answer review</h2>
          <p class="lesson-p">Open a question to see the reason and the chapter to review.</p>
          ${bank.map((q, i) => `<details class="exam-review ${correct(i) ? '' : 'missed'}">
            <summary>${pad2(i + 1)} · ${q.skill} · ${correct(i) ? 'Correct' : 'Review'} — ${esc(q.q)}</summary>
            ${q.passage ? `<p lang="ja" class="passage-jp">${esc(q.passage)}</p>` : ''}${listenButton(q)}
            <p>Your answer: ${esc(q.options[attempt.answers[i]])}</p>
            <p><strong>Correct answer: ${esc(q.options[q.answer])}</strong></p>
            <p>${esc(q.explain)}</p><a class="text-link" href="#/lesson/${q.id}">${esc(lessonById(q.id).title)} →</a>
          </details>`).join('')}`;
        return;
      }
      body.innerHTML = `
        <p role="status"></p><progress max="${bank.length}" aria-label="Questions answered"></progress>
        <nav class="filter-row" aria-label="Exam sections">${skills.map((name, p) => `<button type="button" class="filter-chip ${p === attempt.page ? 'is-active' : ''}" data-page="${p}" aria-pressed="${p === attempt.page}">${name}</button>`).join('')}</nav>
        <section class="quiz-box">
          <div class="quiz-head"><h2 class="quiz-title">${attempt.page + 1}. ${skills[attempt.page]}</h2>
          <p>Questions ${start + 1}–${start + size} of ${bank.length}</p></div>
          <div class="quiz-list">${bank.slice(start, start + size).map((q, offset) => {
            const i = start + offset;
            return `<div class="quiz-item" data-number="${i}" role="group" aria-labelledby="question-${i}">
              ${q.passage ? `<p class="passage-jp" lang="ja">${esc(q.passage)}</p>` : ''}
              <p class="quiz-q" id="question-${i}"><span class="quiz-num">${pad2(i + 1)}</span>${esc(q.q)}</p>${listenButton(q)}
              <div class="quiz-options">${q.options.map((opt, j) => `<button type="button" class="quiz-option" data-choice="${j}" aria-pressed="${attempt.answers[i] === j}">
                <span class="quiz-letter">${'ABCD'[j]}</span>${esc(opt)}</button>`).join('')}</div></div>`;
          }).join('')}</div>
          <div class="page-actions">
            ${attempt.page ? '<button type="button" class="btn btn--ghost" data-move="-1">← Previous</button>' : ''}
            ${attempt.page < skills.length - 1 ? '<button type="button" class="btn btn--primary" data-move="1">Next section →</button>' : ''}
            <button type="button" class="text-btn" data-missing>First unanswered question</button>
            <button type="button" class="btn btn--primary" data-submit>Submit exam</button>
            <a class="text-link" href="#/level/${level}">Pause and leave</a>
          </div>
        </section>`;
      status();
    }
    body.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button || button.hasAttribute('data-speak')) return;
      const data = button.dataset;
      if ('choice' in data) {
        const item = button.closest('[data-number]');
        attempt.answers[Number(item.dataset.number)] = Number(data.choice);
        item.querySelectorAll('button[data-choice]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        save();
        status();
        return;
      }
      let target = '.quiz-title';
      if ('page' in data) attempt.page = Number(data.page);
      else if ('move' in data) attempt.page += Number(data.move);
      else if ('missing' in data) {
        const first = attempt.answers.indexOf(null);
        if (first < 0) return;
        attempt.page = Math.floor(first / size);
        target = `[data-number="${first}"]`;
      } else if ('submit' in data && count() === bank.length) {
        attempt.done = true;
      } else if ('retake' in data) {
        attempt = fresh();
      } else return;
      player.pause();
      save();
      draw();
      const destination = body.querySelector(target);
      destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
      destination.scrollIntoView({ block: 'start' });
    });
    draw();
  }

  /* ------------------------------------------------------- flashcard picker */

  function renderDeckPicker() {
    const groups = DECKS.pickerGroups();

    app.innerHTML = `
      <section class="page-head page-head--decks">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Flashcards</span>
          </nav>
          <div class="decks-head-grid">
            <div>
              <p class="eyebrow"><span class="eyebrow-dot"></span> Flashcards · <span lang="ja">暗記カード</span></p>
              <h1 class="page-title">Choose a deck. <em>Start flipping.</em></h1>
              <p class="page-lead">Every card shows Japanese first. Type your answer and press Enter — the card rolls over to reveal the romaji, meaning and an example, then waits until you are ready for the next one. If you miss it, the card slips back into the deck at a random spot to meet you again.</p>
            </div>
            <aside class="how-card" aria-label="How a flashcard round works">
              <span class="mini-label">How a round works</span>
              <ol class="how-list">
                <li><span class="how-num">1</span><div><strong>Read the Japanese</strong><p>Kana, kanji or a word from your level.</p></div></li>
                <li><span class="how-num">2</span><div><strong>Type your answer</strong><p>Romaji or English. Common variants are accepted.</p></div></li>
                <li><span class="how-num">3</span><div><strong>Missed cards return</strong><p>They rejoin the deck at random until you get them right.</p></div></li>
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section class="section section--tight" aria-label="Flashcard decks">
        <div class="container deck-groups">
          ${groups.map(group => `
            <div class="deck-group ${group.options.length > 2 ? 'deck-group--wide' : ''}" style="--deck:${group.color}">
              <div class="deck-group-head">
                <span class="deck-group-char" lang="ja" aria-hidden="true">${group.char}</span>
                <div>
                  <h2>${group.title} <span lang="ja">${group.jp}</span></h2>
                  <p>${esc(group.desc)}</p>
                </div>
              </div>
              <div class="deck-options">
                ${group.options.map(opt => `
                  <a class="deck-pill ${opt.primary ? 'deck-pill--primary' : ''}" href="${opt.route}">
                    <span class="deck-pill-text"><strong>${esc(opt.label)}</strong><small>${opt.count} cards</small></span>
                    <span class="deck-pill-arrow" aria-hidden="true">→</span>
                  </a>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </section>

      <section class="section section--tight">
        <div class="container">
          <div class="deck-tip-band">
            <div>
              <p class="eyebrow">A small tip</p>
              <h2 class="cta-title">Say it before you type it.</h2>
              <p class="cta-text">Whisper the reading or meaning to yourself before touching the keyboard. Producing the answer — even quietly — builds stronger recall than recognising it on a list.</p>
            </div>
            <a class="btn btn--ghost" href="#/kana/hiragana">Review the kana charts first</a>
          </div>
        </div>
      </section>`;
  }

  /* ------------------------------------------------------ flashcard session */

  function shuffleCopy(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function normalizeAnswer(value) {
    let s = String(value == null ? '' : value).toLowerCase();
    try { s = s.normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); } catch (err) { /* older engines */ }
    const macrons = { 'ā': 'a', 'ī': 'i', 'ū': 'u', 'ē': 'e', 'ō': 'o' };
    s = s.replace(/[āīūēō]/g, ch => macrons[ch]);
    s = s.replace(/&/g, ' and ').replace(/[’']/g, '');
    s = s.replace(/[^a-z0-9]+/g, ' ').trim();
    return s.replace(/\s+/g, ' ');
  }

  function addAnswerVariants(target, rawAnswer) {
    const base = normalizeAnswer(rawAnswer);
    if (!base) return;
    target.add(base);
    if (base.startsWith('to ')) target.add(base.slice(3));
    else target.add('to ' + base);
    // Accept optional leading articles for English meanings, e.g. "a promise" / "promise".
    if (base.startsWith('a ')) target.add(base.slice(2));
    if (base.startsWith('an ')) target.add(base.slice(3));
    target.add('the ' + base);
  }

  function isCardCorrect(card, guess) {
    const entered = normalizeAnswer(guess);
    if (!entered) return false;
    const accepted = new Set();
    if (card.kind === 'kana') return card.answers.some(answer=>normalizeAnswer(answer)===entered);
    (card.answers || []).forEach(answer => addAnswerVariants(accepted, answer));
    accepted.add(normalizeAnswer(card.answer));
    return accepted.has(entered);
  }

  function reinsertCard(rest, card) {
    const arr = rest.slice();
    // When other cards remain, place the missed card somewhere after the next card
    // (index 1..arr.length) so it never repeats immediately, but still at random.
    const pos = arr.length ? Math.floor(Math.random() * arr.length) + 1 : 0;
    arr.splice(pos, 0, card);
    return arr;
  }

  function cardSeal(card, kind) {
    if (card.kind === 'kanji') return '漢';
    if (card.kind === 'vocab') return '語';
    return kind === 'katakana' ? 'ア' : 'あ';
  }

  function renderFlashSession(kind, param) {
    const info = DECKS.DECK_INFO[kind];
    let valid = !!info;
    if (valid) {
      if (kind === 'hiragana' || kind === 'katakana') valid = DECKS.countCards(kind, param) > 0;
      else if (kind === 'vocab') valid = /^(all|N[1-5](-[1-9]\d*)?)$/.test(param) && DECKS.countCards(kind,param)>0;
      else if (kind === 'mixed') valid = LEVEL_ORDER.includes(param);
      else valid = param === 'all' || LEVEL_ORDER.includes(param) || (kind === 'kanji' && ['Extra','batch'].includes(param));
    }
    if (!valid) { renderNotFound(); return; }

    const deck = DECKS.getDeck(kind, param);
    if (!deck || !deck.cards.length) { renderNotFound(); return; }

    const total = deck.cards.length;
    const [group,setNumber] = param.split('-');
    const nextSet = kind==='vocab' && setNumber && DECKS.countCards('vocab',`${group}-${Number(setNumber)+1}`);
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    const session = {
      queue: shuffleCopy(deck.cards),
      total,
      resolved: new Set(),
      checks: 0,
      correct: 0,
      wrong: 0,
      feedback: null,
      timer: null,
      advancing: false,
      finished: false
    };

    app.innerHTML = `
      <section class="flash-page" style="--deck:${deck.color}">
        <div class="container flash-container">
          <div class="flash-top">
            <div>
              <a class="back-link" href="#/flashcards"><span aria-hidden="true">←</span> All decks</a>
              <p class="eyebrow">${esc(deck.eyebrow)}</p>
              <h1 class="flash-title">${esc(deck.title)} <span class="flash-title-count">${total} cards</span></h1>
            </div>
            <div class="flash-top-actions">
              <button class="btn btn--ghost btn--sm" type="button" id="flash-shuffle"><span aria-hidden="true">↻</span> Reshuffle</button>
              <a class="btn btn--ghost btn--sm" href="#/flashcards">Change deck</a>
            </div>
          </div>

          <div class="flash-stats" aria-label="Session progress">
            <div class="flash-stat"><span class="mini-label">In deck</span><strong id="stat-left">${total}</strong></div>
            <div class="flash-stat"><span class="mini-label">Mastered</span><strong><span id="stat-mastered">0</span><small> / ${total}</small></strong></div>
            <div class="flash-stat"><span class="mini-label">Accuracy</span><strong id="stat-accuracy">—</strong></div>
            <div class="flash-stat flash-stat--returns"><span class="mini-label">Returns</span><strong id="stat-wrong">0</strong></div>
          </div>
          <div class="progress-track progress-track--flash" role="progressbar" aria-label="Cards mastered" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0" id="flash-progress-track"><span id="flash-progress"></span></div>

          <div class="flash-stage" id="flash-stage"></div>

          <div class="flash-input-area" id="flash-input-area">
            <form class="flash-form" id="flash-form" autocomplete="off" novalidate>
              <label class="sr-only" for="flash-input">Your answer</label>
              <input class="flash-input" id="flash-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Type your answer…" aria-describedby="flash-feedback">
              <button class="btn btn--primary flash-submit" id="flash-submit" type="button"><span id="flash-submit-label">Check answer</span> <span class="flash-submit-key" id="flash-submit-key" aria-hidden="true">↵</span></button>
            </form>
            <div class="flash-meta-row">
              <p class="flash-feedback" id="flash-feedback" role="status" aria-live="polite"></p>
              <button class="text-btn" id="flash-reveal" type="button">Show answer</button>
            </div>
            <p class="flash-keys"><kbd>Enter</kbd> check answer <span aria-hidden="true">·</span> <kbd>Enter</kbd> again for the next card <span aria-hidden="true">·</span> <kbd>/</kbd> focus the box <span aria-hidden="true">·</span> missed cards return at random</p>
          </div>
        </div>
      </section>`;

    const stage = document.getElementById('flash-stage');
    const inputArea = document.getElementById('flash-input-area');
    const form = document.getElementById('flash-form');
    const input = document.getElementById('flash-input');
    const submitBtn = document.getElementById('flash-submit');
    const submitLabel = document.getElementById('flash-submit-label');
    const submitKey = document.getElementById('flash-submit-key');
    const feedbackEl = document.getElementById('flash-feedback');
    const revealBtn = document.getElementById('flash-reveal');
    const statLeft = document.getElementById('stat-left');
    const statMastered = document.getElementById('stat-mastered');
    const statAccuracy = document.getElementById('stat-accuracy');
    const statWrong = document.getElementById('stat-wrong');
    const progressEl = document.getElementById('flash-progress');
    const progressTrack = document.getElementById('flash-progress-track');
    const shuffleBtn = document.getElementById('flash-shuffle');

    function clearTimer() {
      if (session.timer) {
        clearTimeout(session.timer);
        session.timer = null;
      }
    }

    function updateStats(left) {
      statLeft.textContent = left;
      statMastered.textContent = session.resolved.size;
      statAccuracy.textContent = session.checks ? Math.round((session.correct / session.checks) * 100) + '%' : '—';
      statWrong.textContent = session.wrong;
      const pct = Math.round((session.resolved.size / total) * 100);
      progressEl.style.width = pct + '%';
      progressTrack.setAttribute('aria-valuenow', session.resolved.size);
    }

    function frontHtml(card) {
      return `
        <div class="card-corner">
          <span class="card-corner-label">${esc(deck.label)}</span>
          <span class="card-seal" lang="ja" aria-hidden="true">${cardSeal(card, kind)}</span>
        </div>
        <div class="card-prompt-wrap">
          <span class="card-prompt card-prompt--${card.promptSize}" lang="ja">${esc(card.prompt)}</span>
        </div>
        <div class="card-front-foot">
          <span class="card-instruction">${esc(card.hint)}</span>
          <span class="card-enter-hint"><kbd>Enter</kbd> to check</span>
        </div>`;
    }

    function backInnerHtml(card, correct, revealed, typed) {
      const statusTitle = revealed ? 'Answer shown' : correct ? 'Correct' : 'Not quite';
      const statusNote = correct ? 'Card mastered' : 'Returning to the deck at random';
      const details = (card.details || []).map(d => `
        <span class="back-detail">
          <span class="back-detail-label">${esc(d.label)}</span>
          <span class="back-detail-value">${esc(d.value)}</span>
        </span>`).join('');
      return `
        <div class="card-back-head">
          <span class="result-pill">${correct ? '<span aria-hidden="true">✓</span> ' : ''}${statusTitle}</span>
          <span class="result-note">${statusNote}</span>
        </div>
        <div class="card-back-main">
          <span class="card-back-prompt" lang="ja">${esc(card.prompt)}</span>
          <div class="card-back-answer-block">
            <span class="card-back-answer">${esc(card.answer)}</span>
            ${details ? `<div class="back-details">${details}</div>` : ''}
          </div>
        </div>
        ${card.note ? `<p class="card-back-note">${esc(card.note)}</p>` : ''}
        ${card.example ? `
          <div class="card-back-example">
            <span class="card-back-example-jp" lang="ja">${esc(card.example.jp)}</span>
            <span class="card-back-example-meta"><em>${esc(card.example.romaji)}</em> — ${esc(card.example.en)}</span>
          </div>` : ''}
        <div class="card-back-foot">
          <span class="card-back-typed">${typed ? `You typed: <em>${esc(typed)}</em>` : 'Say it aloud, then continue.'}</span>
          <button class="card-hear" type="button" data-speak="${esc(card.speak)}" ${card.native ? 'data-native' : ''} aria-label="Hear ${esc(card.prompt)} pronounced">♪ Hear it</button>
        </div>`;
    }

    function focusInput() {
      if (finePointer) {
        requestAnimationFrame(() => {
          if (document.body.contains(input)) input.focus({ preventScroll: true });
        });
      }
    }

    function showCard(animateIn) {
      const card = session.queue[0];
      if (!card) return;
      session.feedback = null;
      session.advancing = false;

      stage.innerHTML = `
        <div class="deck-stack ${animateIn ? 'is-entering' : ''}">
          <div class="stack-card stack-card--3 ${session.queue.length < 3 ? 'is-faint' : ''}" aria-hidden="true"></div>
          <div class="stack-card stack-card--2 ${session.queue.length < 2 ? 'is-hidden' : ''}" aria-hidden="true"></div>
          <div class="stack-card stack-card--1" aria-hidden="true"></div>
          <div class="flashcard-holder" id="flashcard-holder">
            <div class="flashcard" id="flashcard">
              <div class="flashcard-face flashcard-front" id="flashcard-front">${frontHtml(card)}</div>
              <div class="flashcard-face flashcard-back" id="flashcard-back" aria-hidden="true"></div>
            </div>
          </div>
        </div>`;

      inputArea.hidden = false;
      input.readOnly = false;
      input.value = '';
      input.placeholder = card.hint + '…';
      input.classList.remove('is-wrong', 'is-correct', 'is-shaking');
      input.setAttribute('aria-invalid', 'false');
      submitBtn.disabled = false;
      submitLabel.textContent = 'Check answer';
      submitKey.textContent = '↵';
      revealBtn.hidden = false;
      feedbackEl.textContent = '';
      feedbackEl.className = 'flash-feedback';
      focusInput();
    }

    function nudgeEmpty() {
      input.classList.remove('is-shaking');
      // Force reflow so the shake can replay on repeated empty submissions.
      void input.offsetWidth;
      input.classList.add('is-shaking');
      input.setAttribute('aria-invalid', 'true');
      feedbackEl.className = 'flash-feedback is-wrong';
      feedbackEl.textContent = 'Type an answer first — or use “Show answer” to reveal it and send the card back to the deck.';
      input.focus({ preventScroll: true });
    }

    function evaluate(opts) {
      if (session.feedback || session.finished || session.advancing) return;
      const card = session.queue[0];
      if (!card) return;
      const revealed = !!(opts && opts.revealed);
      let typed = '';
      let correct = false;

      if (!revealed) {
        typed = input.value.trim();
        if (!typed) { nudgeEmpty(); return; }
        correct = isCardCorrect(card, typed);
      }

      session.checks += 1;
      let nextQueue;
      if (correct) {
        session.correct += 1;
        session.resolved.add(card.id);
        nextQueue = session.queue.slice(1);
      } else {
        session.wrong += 1;
        nextQueue = reinsertCard(session.queue.slice(1), card);
      }
      session.feedback = { card, correct, revealed, typed, nextQueue };

      const flashcard = document.getElementById('flashcard');
      const front = document.getElementById('flashcard-front');
      const back = document.getElementById('flashcard-back');
      if (back) {
        back.innerHTML = backInnerHtml(card, correct, revealed, typed);
        back.setAttribute('aria-hidden', 'false');
      }
      if (front) front.setAttribute('aria-hidden', 'true');
      if (flashcard) flashcard.classList.add('is-flipped');
      const holder = document.getElementById('flashcard-holder');
      if (holder) holder.classList.add(correct ? 'is-correct' : 'is-retry');

      input.readOnly = true;
      input.setAttribute('aria-invalid', correct ? 'false' : 'true');
      input.classList.toggle('is-correct', correct);
      input.classList.toggle('is-wrong', !correct);
      inputArea.classList.add('is-feedback');
      submitLabel.textContent = 'Next card';
      submitKey.textContent = '→';
      revealBtn.hidden = true;

      if (correct) {
        feedbackEl.className = 'flash-feedback is-correct';
        feedbackEl.textContent = `Correct — “${card.prompt}” is “${card.answer}”. Card mastered.`;
      } else if (revealed) {
        feedbackEl.className = 'flash-feedback is-wrong';
        feedbackEl.textContent = `Answer: “${card.prompt}” is “${card.answer}”. The card is shuffled back into the deck.`;
      } else {
        feedbackEl.className = 'flash-feedback is-wrong';
        feedbackEl.textContent = `Not quite — “${card.prompt}” is “${card.answer}”. Shuffled back into the deck at random.`;
      }

      updateStats(nextQueue.length);
      submitBtn.disabled = false;
      submitBtn.focus({ preventScroll: true });
      // Feedback stays on screen until the learner chooses "Next card" (or
      // presses Enter again) — there is deliberately no auto-advance timer.
    }

    function finishSession() {
      session.finished = true;
      session.feedback = null;
      session.advancing = false;
      clearTimer();
      inputArea.hidden = true;
      updateStats(0);
      statMastered.textContent = total;
      const accuracy = session.checks ? Math.round((session.correct / session.checks) * 100) : 100;
      statAccuracy.textContent = accuracy + '%';
      const returns = session.wrong;

      stage.innerHTML = `
        <div class="done-card">
          <span class="done-seal" aria-hidden="true" lang="ja">完</span>
          <p class="eyebrow">Deck cleared · <span lang="ja">お疲れさま</span></p>
          <h2 class="done-title" id="done-title" tabindex="-1">よくできました<span aria-hidden="true">。</span></h2>
          <p class="done-text">You mastered all ${total} ${total === 1 ? 'card' : 'cards'} in ${session.checks} ${session.checks === 1 ? 'check' : 'checks'}${returns ? `, with ${returns} ${returns === 1 ? 'card' : 'cards'} returned to the deck along the way` : ' without a single miss'}.</p>
          <div class="done-stats">
            <div><span class="mini-label">Accuracy</span><strong>${accuracy}%</strong></div>
            <div><span class="mini-label">Cards mastered</span><strong>${total}</strong></div>
            <div><span class="mini-label">Checks taken</span><strong>${session.checks}</strong></div>
          </div>
          <div class="done-actions">
            ${nextSet ? `<a class="btn btn--primary" href="#/flashcards/vocab/${group}-${Number(setNumber)+1}">Next vocabulary set →</a>` : ''}
            <button class="btn btn--primary" type="button" id="flash-again">Review this deck again <span aria-hidden="true">↻</span></button>
            <a class="btn btn--ghost" href="#/flashcards">Choose another deck</a>
          </div>
          <p class="done-note">A clean run is great — and a messy one that ends here is even better. <a class="text-link" href="#/flashcards">Try a mixed deck next <span aria-hidden="true">→</span></a></p>
        </div>`;

      const again = document.getElementById('flash-again');
      if (again) {
        again.addEventListener('click', () => {
          runCleanup();
          renderFlashSession(kind, param);
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        });
      }
      const doneTitle = document.getElementById('done-title');
      if (doneTitle) doneTitle.focus({ preventScroll: true });
    }

    function advance() {
      if (!session.feedback || session.advancing || session.finished) return;
      session.advancing = true;
      clearTimer();
      const fb = session.feedback;
      const holder = document.getElementById('flashcard-holder');
      submitBtn.disabled = true;
      revealBtn.hidden = true;
      if (holder) holder.classList.add(fb.correct ? 'is-leaving-right' : 'is-leaving-back');

      const nextQueue = fb.nextQueue;
      session.timer = setTimeout(() => {
        if (!document.body.contains(stage)) return;
        if (!nextQueue.length) {
          finishSession();
          return;
        }
        session.queue = nextQueue;
        showCard(true);
      }, reduceMotion ? 30 : 540);
    }

    function handleSubmit(event) {
      event.preventDefault();
      if (session.finished) return;
      if (session.feedback) advance();
      else evaluate(null);
    }

    function onKeydown(event) {
      if (session.finished) return;
      if (event.key === 'Enter' && session.feedback && !event.isComposing) {
        if (event.target.closest?.('a, button') && event.target !== submitBtn) return;
        event.preventDefault();
        if (!event.repeat) advance();
        return;
      }
      if (event.key === '/' && !session.feedback) {
        const active = document.activeElement;
        const tag = active && active.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || (active && active.isContentEditable)) return;
        event.preventDefault();
        input.focus();
      }
    }

    // No native form submission: the preview sandbox blocks it, so Enter and the
    // button both call handleSubmit directly.
    submitBtn.addEventListener('click', handleSubmit);
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) handleSubmit(event);
      }
    });
    revealBtn.addEventListener('click', () => {
      if (!session.feedback && !session.finished) evaluate({ revealed: true });
    });
    input.addEventListener('input', () => {
      if (session.feedback) return;
      input.classList.remove('is-shaking');
      if (feedbackEl.classList.contains('is-wrong')) {
        feedbackEl.textContent = '';
        feedbackEl.className = 'flash-feedback';
        input.setAttribute('aria-invalid', 'false');
      }
    });
    shuffleBtn.addEventListener('click', () => {
      runCleanup();
      renderFlashSession(kind, param);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      showToast('Deck reshuffled — starting fresh.');
    });

    document.addEventListener('keydown', onKeydown);
    state.cleanup.push(() => {
      clearTimer();
      document.removeEventListener('keydown', onKeydown);
    });

    showCard(false);
  }

  /* __VIEWS__ */

  window.addEventListener('hashchange', render);
  document.getElementById('year').textContent = new Date().getFullYear();
  render();
})();

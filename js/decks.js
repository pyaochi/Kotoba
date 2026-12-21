/* Builds flashcard decks from the kana, kanji and vocabulary data. */
(function () {
  'use strict';

  // Keep the course's hand-picked lessons and review questions stable. The
  // explorer and decks use the wider dictionary after course.js has run.
  const core = new Map(window.JP_KANJI.map(k => [k.char, k]));
  function readings(rows) {
    return rows.map(([k, r]) => ({ k: k.replace(/\./g, '·'), r }));
  }
  window.JP_KANJI = window.JP_LIBRARY.map(([char, n, joyo, strokes, glosses, on, kun, word]) => {
    const old = core.get(char);
    const [jp, kana, romaji, en] = word || [];
    const answers = glosses.filter(g => !g.includes('Radical (') && g !== '(kokuji)').map(g => g.toLowerCase());
    return {
      char, level: n ? 'N' + n : 'Extra', joyo, strokes,
      meaning: old?.meaning || answers.slice(0, 2).join('; '),
      answers: [...new Set([...(old?.answers || []), ...answers])],
      on: readings(on), kun: readings(kun),
      example: old?.example || (word ? { word: jp, kana, romaji, en } : null),
      audio: old && (old.on[0] || old.kun[0]).k,
      native: !old
    };
  });
  const sessionKey = 'kotoba.kanji.batch';
  let selection = '';
  try { selection = sessionStorage.getItem(sessionKey) || ''; } catch {}
  function setBatch(chars) {
    selection = chars.join('');
    try { sessionStorage.setItem(sessionKey, selection); } catch {}
  }
  function kanjiFor(level) {
    return window.JP_KANJI.filter(k => level === 'batch' ? selection.includes(k.char) : level === 'all' || k.level === level);
  }

  const KANA_ALT = {
    'し': ['si'], 'ち': ['ti'], 'つ': ['tu'], 'ふ': ['hu'], 'じ': ['zi'], 'ぢ': ['di', 'zi'], 'づ': ['du'], 'を': ['o'], 'ん': ['nn'],
    'シ': ['si'], 'チ': ['ti'], 'ツ': ['tu'], 'フ': ['hu'], 'ジ': ['zi'], 'ヂ': ['di', 'zi'], 'ヅ': ['du'], 'ヲ': ['o'], 'ン': ['nn'],
    'しゃ': ['sya'], 'しゅ': ['syu'], 'しょ': ['syo'], 'ちゃ': ['tya'], 'ちゅ': ['tyu'], 'ちょ': ['tyo'], 'じゃ': ['zya'], 'じゅ': ['zyu'], 'じょ': ['zyo'],
    'シャ': ['sya'], 'シュ': ['syu'], 'ショ': ['syo'], 'チャ': ['tya'], 'チュ': ['tyu'], 'チョ': ['tyo'], 'ジャ': ['zya'], 'ジュ': ['zyu'], 'ジョ': ['zyo']
  };

  function kanaAnswers(cell) {
    const list = [cell.r];
    if (KANA_ALT[cell.k]) list.push(...KANA_ALT[cell.k]);
    return Array.from(new Set(list));
  }

  function readingText(list) {
    if (!list || !list.length) return '—';
    return list.map(x => x.k + ' (' + x.r + ')').join(' · ');
  }

  const kanaModes = {
    basic: 'Basic 46', voiced: 'Dakuon & Handakuon',
    yoon: 'Yōon · Combined sounds', all: 'Full set'
  };
  function kanaSections(script, mode) {
    return window.JP_KANA[script].sections.filter(s => mode === 'all' || s.id === mode);
  }
  function kanaOptions(script) {
    return Object.entries(kanaModes).map(([mode, label]) => ({
      label, count: countCards(script, mode), primary: mode === 'basic',
      route: `#/flashcards/${script}/${mode}`
    }));
  }
  function kanaDeck(script, mode) {
    const sections = kanaSections(script, mode);
    const cards = [];
    sections.forEach(section => {
      section.rows.forEach(row => {
        row.cells.forEach(cell => {
          cards.push({
            id: 'kana-' + script + '-' + section.id + '-' + cell.k,
            kind: 'kana',
            prompt: cell.k,
            promptSize: cell.k.length > 1 ? 'combo' : 'single',
            answers: kanaAnswers(cell),
            answer: cell.r,
            hint: 'Type the romaji',
            details: [],
            note: cell.note || '',
            example: cell.ex ? { jp: cell.ex[0], romaji: cell.ex[1], en: cell.ex[2] } : null,
            speak: cell.k
          });
        });
      });
    });
    return cards;
  }

  function kanjiDeck(level) {
    return kanjiFor(level)
      .map(k => ({
        id: 'kanji-' + k.level + '-' + k.char,
        kind: 'kanji',
        prompt: k.char,
        promptSize: 'kanji',
        answers: k.answers,
        answer: k.meaning,
        hint: 'Type the core English meaning',
        details: [
          { label: 'On', value: readingText(k.on) },
          { label: 'Kun', value: readingText(k.kun) },
          { label: 'Study group', value: k.level + ' · ' + k.strokes + ' strokes' }
        ],
        note: '',
        example: k.example && { ...k.example, jp: k.example.word },
        native: k.native,
        speak: k.audio || (k.on[0] || k.kun[0]).k.replace(/[·-]/g, '')
      }));
  }

  function wordsFor(level) {
    if (!/^(all|N[1-5](-[1-9]\d*)?)$/.test(level)) return [];
    const [code,page] = level.split('-');
    const words = window.JP_VOCAB.filter(v => code === 'all' || v.level === code);
    return page ? words.slice((page-1)*20,page*20) : words;
  }
  function vocabDeck(level) {
    return wordsFor(level)
      .map(v => ({
        id: 'vocab-' + v.level + '-' + v.term,
        kind: 'vocab',
        prompt: v.term,
        promptSize: v.term.length > 4 ? 'long' : 'word',
        answers: v.answers,
        answer: v.meaning,
        hint: 'Type the English meaning',
        details: [
          { label: 'Reading', value: v.kana + ' · ' + v.romaji },
          { label: 'Level', value: 'JLPT ' + v.level }
        ],
        note: '',
        example: v.example,
        native: v.native,
        speak: v.kana
      }));
  }

  const DECK_INFO = {
    hiragana: { group: 'Kana', title: 'Hiragana', jp: 'ひらがな', char: 'あ', color: '#C4472D', desc: 'The 46 basic sounds, or the full set including voiced and contracted sounds.' },
    katakana: { group: 'Kana', title: 'Katakana', jp: 'カタカナ', char: 'ア', color: '#2D4356', desc: 'Loanwords, names and emphasis — basic set or every katakana sound.' },
    kanji: { group: 'Kanji', title: 'Kanji', jp: '漢字', char: '漢', color: '#1C1B18', desc: 'See the character, type its core English meaning. Readings wait on the back.' },
    vocab: { group: 'Vocabulary', title: 'Vocabulary', jp: '語彙', char: '語', color: '#4F6A50', desc: 'Everyday words by JLPT level. See the Japanese, type the English meaning.' },
    mixed: { group: 'Mixed', title: 'Mixed review', jp: '復習', char: '混', color: '#7B4B58', desc: 'Kanji and vocabulary from one level, shuffled together for a fuller review.' }
  };

  function countCards(kind, param) {
    if (kind === 'hiragana' || kind === 'katakana') {
      const sections = kanaSections(kind, param);
      return sections.reduce((n, s) => n + s.rows.reduce((m, r) => m + r.cells.length, 0), 0);
    }
    if (kind === 'kanji') return kanjiFor(param).length;
    if (kind === 'vocab') return wordsFor(param).length;
    if (kind === 'mixed') return window.JP_KANJI.filter(k => k.level === param).length + window.JP_VOCAB.filter(v => v.level === param).length;
    return 0;
  }

  function getDeck(kind, param) {
    const base = DECK_INFO[kind];
    if (!base) return null;
    let cards = [];
    let label = base.title;
    if (kind === 'hiragana' || kind === 'katakana') {
      cards = kanaDeck(kind, param);
      label = base.title + ' · ' + kanaModes[param];
    } else if (kind === 'kanji') {
      cards = kanjiDeck(param);
      label = 'Kanji · ' + (param === 'all' ? 'All levels' : param === 'batch' ? 'Study set' : param);
    } else if (kind === 'vocab') {
      cards = vocabDeck(param);
      label = 'Vocabulary · ' + (param === 'all' ? 'All levels' : param);
    } else if (kind === 'mixed') {
      cards = kanjiDeck(param).concat(vocabDeck(param));
      label = 'Mixed review · ' + param;
    }
    return {
      kind, param, cards, label,
      eyebrow: base.group + ' deck',
      title: base.title,
      jp: base.jp,
      color: base.color,
      count: cards.length,
      route: '#/flashcards/' + kind + '/' + param
    };
  }

  function pickerGroups() {
    const levelButtons = (kind) => window.JP_LEVEL_ORDER.map(lv => ({
      label: lv, route: '#/flashcards/' + kind + '/' + lv, count: countCards(kind, lv)
    }));
    return [
      {
        title: 'Hiragana', jp: 'ひらがな', char: 'あ', color: '#C4472D',
        desc: 'Start with the 46 core sounds. Add voiced and contracted sounds when those feel solid.',
        options: kanaOptions('hiragana')
      },
      {
        title: 'Katakana', jp: 'カタカナ', char: 'ア', color: '#2D4356',
        desc: 'The same sounds in angular dress — practise recognising them out of hiragana context.',
        options: kanaOptions('katakana')
      },
      {
        title: 'Kanji', jp: '漢字', char: '漢', color: '#1C1B18',
        desc: 'Type the core English meaning. On and kun readings, with romaji, appear on the back.',
        options: [...levelButtons('kanji'), {label:'Extra Jōyō', route:'#/flashcards/kanji/Extra', count:countCards('kanji','Extra')}]
      },
      {
        title: 'Vocabulary', jp: '語彙', char: '語', color: '#4F6A50',
        desc: 'High-frequency words for each level. See the Japanese, type the English meaning.',
        options: levelButtons('vocab')
      },
      {
        title: 'Mixed review', jp: '復習', char: '混', color: '#7B4B58',
        desc: 'Kanji and vocabulary from one level shuffled into a single deck.',
        options: levelButtons('mixed')
      }
    ];
  }

  window.JP_DECKS = { getDeck, countCards, pickerGroups, kanaOptions, DECK_INFO, setBatch };
})();

/* Shared level metadata, skill categories and lesson store. */
(function () {
  'use strict';

  window.JP_LEVELS = {
    N5: {
      code: 'N5', name: 'Foundation', jp: '入門', kanji: '基',
      tagline: 'Start speaking from day one.',
      description: 'Sounds, everyday words, and the grammar to describe your day — the groundwork for everything else.',
      color: '#4F6A50', soft: '#E7EDE4', hours: '~150 study hours', vocab: '~800 words', kanjiCount: '~100 kanji',
      focus: ['Hiragana & katakana', 'Core particles', 'Polite present & past', 'Everyday vocabulary'],
      routine: ['Read one kana row aloud each morning.', 'Finish one lesson, then clear its flashcard set.', 'Write three sentences about your day.']
    },
    N4: {
      code: 'N4', name: 'Bridge', jp: '初級', kanji: '橋',
      tagline: 'Connect ideas and handle daily life.',
      description: 'Join shorter ideas into longer ones, understand conversations at a natural pace, and read short stories and notices.',
      color: '#A77A2F', soft: '#F4EBD8', hours: '~300 study hours', vocab: '~1,500 words', kanjiCount: '~300 kanji',
      focus: ['て-form connections', 'Plain & polite styles', 'Short passages', 'Daily situations'],
      routine: ['Shadow one short dialogue a day.', 'Keep a three-line diary in Japanese.', 'Review ten N4 words before bed.']
    },
    N3: {
      code: 'N3', name: 'Fluency', jp: '中級', kanji: '流',
      tagline: 'Move from sentences to ideas.',
      description: 'Follow everyday conversation, read about familiar topics, and begin to express opinions with reasons and nuance.',
      color: '#35556E', soft: '#E4EBF0', hours: '~450 study hours', vocab: '~3,700 words', kanjiCount: '~650 kanji',
      focus: ['Conditionals', 'Paragraph main ideas', 'Opinion writing', 'Natural-speed listening'],
      routine: ['Summarise one news headline in two sentences.', 'Notice one new connector in everything you read.', 'Record yourself answering a daily question.']
    },
    N2: {
      code: 'N2', name: 'Proficiency', jp: '中上級', kanji: '熟',
      tagline: 'Read between the lines.',
      description: 'Read editorials and reports, follow formal announcements, and argue a position with clear structure and hedging.',
      color: '#7B4B58', soft: '#F2E6EA', hours: '~600 study hours', vocab: '~6,000 words', kanjiCount: '~1,000 kanji',
      focus: ['Advanced connectors', 'Implied claims', 'Formal paragraphs', 'Abstract vocabulary'],
      routine: ['Read one editorial and mark its claim and evidence.', 'Rewrite two casual sentences formally.', 'Listen to an announcement and note the requested action.']
    },
    N1: {
      code: 'N1', name: 'Mastery', jp: '上級', kanji: '極',
      tagline: 'Read nuance. Write with precision.',
      description: 'Navigate dense, abstract texts, formal speech, and subtle shifts of register — where a single phrase changes the whole tone.',
      color: '#B5412B', soft: '#F6E5DF', hours: '~900+ study hours', vocab: '~10,000 words', kanjiCount: '~2,000 kanji',
      focus: ['Literary grammar', 'Dense argument', 'Register & concision', 'Idiom and nuance'],
      routine: ['Read one essay and restate its thesis in one line.', 'Rewrite a casual idea in formal だ・である style.', 'Collect one idiom a day with a personal example.']
    }
  };

  window.JP_LEVEL_ORDER = ['N5', 'N4', 'N3', 'N2', 'N1'];

  window.JP_CATEGORIES = {
    scripts: { label: 'Scripts', jp: '文字', icon: 'あ' },
    grammar: { label: 'Grammar', jp: '文法', icon: '文' },
    reading: { label: 'Reading', jp: '読解', icon: '読' },
    writing: { label: 'Writing', jp: '作文', icon: '書' },
    vocabulary: { label: 'Vocabulary', jp: '語彙', icon: '語' },
    listening: { label: 'Listening & Speaking', jp: '聴解', icon: '聴' }
  };

  window.JP_LESSONS = [];
})();

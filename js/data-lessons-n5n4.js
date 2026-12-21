/* N5 and N4 lessons. */
(function () {
  'use strict';

  window.JP_LESSONS.push(
    /* ============================== N5 ============================== */
    {
      id: 'n5-hiragana',
      level: 'N5',
      category: 'scripts',
      title: 'Hiragana: your first 46 sounds',
      jp: 'ひらがな',
      minutes: 12,
      summary: 'Meet the rounded script, learn it row by row, and avoid the handful of romaji traps.',
      objectives: ['Recognise all 46 basic hiragana', 'Read them in gojūon rows', 'Know the three common romaji traps'],
      blocks: [
        { type: 'p', text: 'Japanese has three ways to write: hiragana, katakana and kanji. You can see all three in one sentence. Start with hiragana. Each basic character takes one beat. Try いぬ (inu), “dog.” Tap once for い and once for ぬ.' },
        { type: 'p', text: 'Read the first row: a, i, u, e, o. Now put a k sound in front: ka, ki, ku, ke, ko. Learn one row at a time. The letters under each example are called romaji. They help you say the Japanese out loud.' },
        { type: 'table', caption: 'The basic hiragana chart in rows', headers: ['Row', 'Kana', 'Romaji', 'Watch out for'], rows: [
          ['Vowels', 'あ い う え お', 'a i u e o', 'Keep the vowels short and pure — no glide at the end.'],
          ['K', 'か き く け こ', 'ka ki ku ke ko', 'A clean, unaspirated k.'],
          ['S', 'さ し す せ そ', 'sa shi su se so', 'し is "shi", not "si".'],
          ['T', 'た ち つ て と', 'ta chi tsu te to', 'ち = chi, つ = tsu.'],
          ['N', 'な に ぬ ね の', 'na ni nu ne no', 'ね (ne) and れ (re) are easy to mix up.'],
          ['H', 'は ひ ふ へ ほ', 'ha hi fu he ho', 'ふ is a soft sound between "fu" and "hu".'],
          ['M', 'ま み む め も', 'ma mi mu me mo', 'Keep the m light and brief.'],
          ['Y', 'や ゆ よ', 'ya yu yo', 'Only three characters — the vowels i and e are missing.'],
          ['R', 'ら り る れ ろ', 'ra ri ru re ro', 'A single flap, close to a light "r" in Spanish or Italian.'],
          ['W', 'わ を', 'wa wo (o)', 'を is used only as the object particle and pronounced "o".'],
          ['N', 'ん', 'n', 'A syllabic consonant with no vowel of its own.']
        ] },
        { type: 'examples', title: 'Read your first words', items: [
          { jp: 'あめ', romaji: 'ame', en: 'rain' },
          { jp: 'いぬ', romaji: 'inu', en: 'dog' },
          { jp: 'かさ', romaji: 'kasa', en: 'umbrella' },
          { jp: 'すし', romaji: 'sushi', en: 'sushi' },
          { jp: 'ねこ', romaji: 'neko', en: 'cat' },
          { jp: 'やま', romaji: 'yama', en: 'mountain' }
        ] },
        { type: 'tip', title: 'Study by row, and say it aloud', text: 'Cover the romaji column and read each row as a rhythm: あいうえお, かきくけこ, さしすせそ. Your eyes will start to recognise whole rows instead of decoding one character at a time. Then trace each character on the Hiragana page — writing engages a different kind of memory.' },
        { type: 'p', text: 'Two characters change their sound when they act as particles: は is read "wa" (not "ha") and へ is read "e" (not "he"). The kana stay the same; only the pronunciation changes.' }
      ],
      quiz: [
        { q: 'Which romaji matches つ?', options: ['su', 'tsu', 'chi', 'shi'], answer: 1, explain: 'つ is "tsu". す is "su", ち is "chi", and し is "shi".' },
        { q: 'Which kana is "ne"?', options: ['ね', 'れ', 'わ', 'ぬ'], answer: 0, explain: 'ね is "ne". Look closely: れ ("re") has a different final stroke.' },
        { q: 'How many basic hiragana are there in the modern chart?', options: ['40', '46', '50', '52'], answer: 1, explain: 'There are 46 basic characters, including を and ん. The obsolete ゐ and ゑ are not part of the modern set.' }
      ]
    },
    {
      id: 'n5-katakana',
      level: 'N5',
      category: 'scripts',
      title: 'Katakana: words from around the world',
      jp: 'カタカナ',
      minutes: 10,
      summary: 'Learn the angular shapes of katakana. Tell シ from ツ and ソ from ン by following the long stroke.',
      objectives: ['Match katakana to the same sounds as hiragana', 'Separate シ/ツ and ソ/ン', 'Read long vowels, small ッ and ャュョ'],
      blocks: [
        { type: 'p', text: 'Katakana has the same 46 basic sounds as hiragana. Look for it in borrowed words (テレビ, TV), names (ミア, Mia) and sounds (ドキドキ, a pounding heart). Small vowels also help write sounds like ファ (fa) and ティ (ti).' },
        { type: 'table', caption: 'Katakana rows at a glance', headers: ['Row', 'Kana', 'Romaji', 'Shape clue'], rows: [
          ['Vowels', 'ア イ ウ エ オ', 'a i u e o', 'Say the same vowels as あ い う え お.'],
          ['K', 'カ キ ク ケ コ', 'ka ki ku ke ko', 'Angular and open.'],
          ['S', 'サ シ ス セ ソ', 'sa shi su se so', 'シ has two short strokes on the left. ソ has one short stroke.'],
          ['T', 'タ チ ツ テ ト', 'ta chi tsu te to', 'ツ and シ are the classic lookalike pair.'],
          ['N', 'ナ ニ ヌ ネ ノ', 'na ni nu ne no', 'ノ is a single sweeping stroke.'],
          ['H', 'ハ ヒ フ ヘ ホ', 'ha hi fu he ho', 'フ ("fu") is one stroke.'],
          ['M', 'マ ミ ム メ モ', 'ma mi mu me mo', 'メ ("me") looks like an X with a tail.'],
          ['Y', 'ヤ ユ ヨ', 'ya yu yo', 'ヨ looks like a sideways E.'],
          ['R', 'ラ リ ル レ ロ', 'ra ri ru re ro', 'ル ("ru") ends in a curve; ロ ("ro") is a box.'],
          ['W', 'ワ ヲ', 'wa wo (o)', 'ヲ is rare in modern katakana.'],
          ['N', 'ン', 'n', 'The long stroke of ン goes up to the right. The long stroke of ソ goes down to the left.']
        ] },
        { type: 'tip', title: 'The lookalike test', text: 'SHI シ and TSU ツ: think of "shi" as flat — the short strokes lie almost horizontal, and the long stroke sweeps from bottom to top. SO ソ and N ン: ソ\'s short stroke starts higher and more vertical, while ン\'s short stroke is lower and flatter. Say the sound while you write and the direction will start to feel natural.' },
        { type: 'table', caption: 'Three spelling tools in katakana', headers: ['Mark', 'Name', 'What it does', 'Example'], rows: [
          ['ー', 'Chōonpu (long vowel mark)', 'Stretches the vowel before it', 'コーヒー kōhī — coffee'],
          ['ッ', 'Small tsu', 'Doubles the next consonant', 'ベッド beddo — bed'],
          ['ャ ュ ョ', 'Small ya / yu / yo', 'Joins the previous character in one beat', 'シャツ shatsu — shirt'],
          ['ァ ィ ゥ ェ ォ', 'Small vowels', 'Help spell borrowed sounds', 'パーティー pātī — party']
        ] },
        { type: 'examples', title: 'Loanwords you already know', items: [
          { jp: 'コーヒー', romaji: 'kōhī', en: 'coffee' },
          { jp: 'テレビ', romaji: 'terebi', en: 'television' },
          { jp: 'パン', romaji: 'pan', en: 'bread (from Portuguese pão)' },
          { jp: 'カメラ', romaji: 'kamera', en: 'camera' },
          { jp: 'コンビニ', romaji: 'konbini', en: 'convenience store' },
          { jp: 'ゲーム', romaji: 'gēmu', en: 'game' }
        ] },
        { type: 'p', text: 'Once you know both kana sets, the Hiragana and Katakana pages share the same layout, so you can compare them row by row and flip between the two.' }
      ],
      quiz: [
        { q: 'What does コーヒー mean?', options: ['tea', 'coffee', 'water', 'juice'], answer: 1, explain: 'コーヒー is kōhī — coffee. The ー stretches the vowel.' },
        { q: 'Which character is "tsu"?', options: ['シ', 'ソ', 'ツ', 'ン'], answer: 2, explain: 'ツ is "tsu". シ is "shi", ソ is "so", and ン is "n".' },
        { q: 'What is the small ッ in ベッド doing?', options: ['Making the vowel long', 'Doubling the next consonant', 'Making a question', 'Nothing at all'], answer: 1, explain: 'Small ッ doubles the following consonant: ベッド is beddo.' }
      ]
    },
    {
      id: 'n5-particles',
      level: 'N5',
      category: 'grammar',
      title: 'Particles that build a sentence',
      jp: '助詞のはたらき',
      minutes: 14,
      summary: 'Japanese marks the job of each word with particles. Learn the seven that carry most everyday sentences.',
      objectives: ['Understand SOV word order', 'Use は, が, を, に, で, も and の', 'Pronounce は, へ and を correctly as particles'],
      blocks: [
        { type: 'p', text: 'English builds sentences by word order: "The cat chased the mouse." Japanese keeps the verb until the end and attaches small words called particles to show who did what, where, when, and to whom. The basic pattern is Subject + Object + Verb.' },
        { type: 'table', caption: 'Seven particles worth mastering first', headers: ['Particle', 'Job', 'Example', 'Romaji', 'Meaning'], rows: [
          ['は (wa)', 'Topic — what the sentence is about', '私は学生です。', 'Watashi wa gakusei desu.', 'I am a student.'],
          ['が', 'Subject — who or what does it', '猫がいます。', 'Neko ga imasu.', 'There is a cat.'],
          ['を (o)', 'Direct object of a verb', '本を読みます。', 'Hon o yomimasu.', 'I read a book.'],
          ['に', 'Time, destination, or recipient', '七時に起きます。', 'Shichi-ji ni okimasu.', 'I get up at seven.'],
          ['で', 'Place of an action, or means/tool', '電車で行きます。', 'Densha de ikimasu.', 'I go by train.'],
          ['も', 'Also / too', '私も学生です。', 'Watashi mo gakusei desu.', 'I am a student too.'],
          ['の', 'Possession or linking nouns', '私の本', 'Watashi no hon', 'my book']
        ] },
        { type: 'examples', title: 'Put the pattern together', items: [
          { jp: '私は毎朝、パンを食べます。', romaji: 'Watashi wa maiasa, pan o tabemasu.', en: 'I eat bread every morning.' },
          { jp: '田中さんは図書館で勉強します。', romaji: 'Tanaka-san wa toshokan de benkyō shimasu.', en: 'Mr. Tanaka studies at the library.' },
          { jp: '友達に手紙を書きました。', romaji: 'Tomodachi ni tegami o kakimashita.', en: 'I wrote a letter to my friend.' },
          { jp: '日曜日はどこへも行きません。', romaji: 'Nichiyōbi wa doko e mo ikimasen.', en: 'On Sunday I am not going anywhere.' }
        ] },
        { type: 'tip', title: 'Three particles change their sound', text: 'When は is a particle it is pronounced "wa"; when へ is a particle it is pronounced "e"; and を is always pronounced "o". The spelling stays the same, so let the particle\'s job tell you how to say it.' },
        { type: 'p', text: 'は tells us what we are talking about. が points to who or what does something. Ask 誰が来ますか (Dare ga kimasu ka), “Who is coming?” Answer ミアが来ます (Mia ga kimasu), “Mia is coming.” Now that we are talking about Mia, we can say ミアは学生です (Mia wa gakusei desu), “Mia is a student.”' },
        { type: 'list', title: 'A quick routine for choosing a particle', items: ['Find the verb at the end and ask what it needs.', 'Is there an action happening at a place? Use で. Is something existing at a place? Use に.', 'Is the noun doing the action, or being acted on? Use が for the doer, を for the thing acted on.', 'Is the noun merely the topic of the sentence? Use は.'], ordered: true }
      ],
      quiz: [
        { q: 'Which particle marks the place where an action happens?', options: ['に', 'で', 'を', 'の'], answer: 1, explain: 'で marks where an action takes place: 図書館で勉強します — study at the library. に marks existence or a destination.' },
        { q: 'How is the particle は pronounced?', options: ['ha', 'wa', 'ba', 'pa'], answer: 1, explain: 'As a particle, は is pronounced "wa".' },
        { q: 'Choose the correct sentence for "I drink water."', options: ['水は飲みます。', '水を飲みます。', '水で飲みます。', '水が飲みます。'], answer: 1, explain: 'Water is the direct object of 飲みます, so it takes を: 水を飲みます。' }
      ]
    },
    {
      id: 'n5-reading',
      level: 'N5',
      category: 'reading',
      title: 'Reading your first short passage',
      jp: 'はじめての読解',
      minutes: 12,
      summary: 'Read a complete N5 passage, break it into chunks, and answer questions without translating every word.',
      objectives: ['Read a connected N5 text aloud', 'Use particles and verb endings as signposts', 'Answer detail questions confidently'],
      blocks: [
        { type: 'p', text: 'The first goal of reading is not speed — it is comfort. Short sentences built from です and ます are enough to tell a real story. Before reading, glance at the title and any names. Then read each sentence in one breath, pausing at particles rather than at every word.' },
        { type: 'passage', title: 'はじめまして', jp: 'はじめまして。わたしはミアです。アメリカから来ました。今、東京に住んでいます。毎朝、七時に起きて、日本語を勉強します。週末は友達と映画を見ます。', romaji: 'Hajimemashite. Watashi wa Mia desu. Amerika kara kimashita. Ima, Tōkyō ni sunde imasu. Maiasa, shichi-ji ni okite, Nihongo o benkyō shimasu. Shūmatsu wa tomodachi to eiga o mimasu.', en: 'Nice to meet you. I am Mia. I came from America. I now live in Tokyo. Every morning I get up at seven and study Japanese. On weekends I watch movies with friends.' },
        { type: 'table', caption: 'Words that unlock the passage', headers: ['Japanese', 'Romaji', 'Meaning', 'Why it matters'], rows: [
          ['はじめまして', 'hajimemashite', 'nice to meet you', 'The standard first greeting.'],
          ['〜から来ました', '~ kara kimashita', 'came from ~', 'から marks the starting point.'],
          ['住んでいます', 'sunde imasu', 'live (somewhere)', 'て-form + います describes an ongoing state.'],
          ['毎朝', 'maiasa', 'every morning', '毎 (every) + 朝 (morning).'],
          ['週末', 'shūmatsu', 'weekend', 'A useful time word; no particle needed before は here.'],
          ['友達と', 'tomodachi to', 'with a friend', 'と means "and" between nouns, or "with" with an action.']
        ] },
        { type: 'list', title: 'Four moves for any N5 passage', items: ['Who or what is the topic? Look for は.', 'Where and when? Look for に, で, から, and time words like 毎朝.', 'What happens? The verb is at the very end — check whether it ends in ます, ました, or ません.', 'Read the question, then find the exact phrase that answers it.'], ordered: true },
        { type: 'tip', title: 'Read it twice', text: 'First read aloud slowly for rhythm. Second read silently for meaning. On the second pass, cover the English translation and see how much you can recall from the Japanese alone.' }
      ],
      quiz: [
        { q: 'Where is Mia from?', options: ['Tokyo', 'America', 'China', 'Kyoto'], answer: 1, explain: 'アメリカから来ました — "I came from America." She lives in Tokyo now, but she is from America.' },
        { q: 'What does Mia do every morning?', options: ['Watches a movie', 'Gets up at seven and studies Japanese', 'Goes to the library', 'Drinks coffee with friends'], answer: 1, explain: '毎朝、七時に起きて、日本語を勉強します — she gets up at seven and studies Japanese.' },
        { q: 'What does 友達と mean in 友達と映画を見ます?', options: ['a friend\'s movie', 'with a friend', 'many friends', 'to a friend'], answer: 1, explain: 'と after a person means "with": watch a movie with a friend.' }
      ]
    },
    {
      id: 'n5-writing',
      level: 'N5',
      category: 'writing',
      title: 'Writing naturally: stroke order & balance',
      jp: '書き方の基本',
      minutes: 12,
      summary: 'Write characters that look right, then turn them into clear, well-formed sentences.',
      objectives: ['Follow the three rules of stroke order', 'Balance a character inside an imaginary square', 'Write a correct です・ます sentence'],
      blocks: [
        { type: 'p', text: 'Handwriting is not just decoration. Writing a character by hand forces you to notice its parts, and correct stroke order makes your writing faster and more legible. Fortunately, the rules are few and consistent across hiragana, katakana and kanji.' },
        { type: 'list', title: 'Three rules cover almost everything', items: ['Top to bottom: write the upper part before the lower part.', 'Left to right: write the left stroke before the right stroke.', 'Finish the frame last: build an enclosure, then close it with the final stroke.'], ordered: true },
        { type: 'table', caption: 'Stroke order in action', headers: ['Character', 'Order', 'What to notice'], rows: [
          ['三', 'Top stroke → middle stroke → bottom stroke', 'The middle stroke is usually shortest; the bottom is longest.'],
          ['川', 'Left stroke → middle stroke → right stroke', 'Each stroke is slightly different in length and curve.'],
          ['国', 'Outer frame → inside 玉 → closing bottom stroke', 'The box is not finished until the very end.'],
          ['あ', 'Top horizontal → curved vertical → one looping stroke', 'Keep your pen down through the loop and final curve. Three strokes in all.']
        ] },
        { type: 'p', text: 'Balance matters as much as order. Imagine each character sitting inside a square: leave a little breathing room on every side, and place the visual weight slightly above centre. A character that fills the whole square feels cramped; one that floats tiny in the middle feels unsteady.' },
        { type: 'h', text: 'From characters to sentences' },
        { type: 'p', text: 'Once individual characters feel comfortable, write whole sentences. A Japanese sentence is a clean stack: topic first, details in the middle, verb at the end. In polite です・ます style, the verb or です is the final piece that completes the thought.' },
        { type: 'examples', title: 'A sentence, built in steps', items: [
          { jp: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.', en: 'I am a student. (all hiragana)' },
          { jp: '私は学生です。', romaji: 'Watashi wa gakusei desu.', en: 'Same sentence with kanji — read the kana first, then swap in kanji you know.' },
          { jp: '私は毎日日本語を勉強します。', romaji: 'Watashi wa mainichi Nihongo o benkyō shimasu.', en: 'I study Japanese every day.' }
        ] },
        { type: 'tip', title: 'Write, then read it back', text: 'After writing a sentence, read it aloud. If you stumble, the sentence is probably too long for now — shorten it. Use the trace pad on the Hiragana or Katakana page to practise stroke direction with a finger or mouse before moving to paper.' }
      ],
      quiz: [
        { q: 'What is the general direction of Japanese stroke order?', options: ['Bottom to top, right to left', 'Top to bottom, left to right', 'Right to left, always curved', 'Any order is fine'], answer: 1, explain: 'Generally top to bottom and left to right, with enclosures closed last.' },
        { q: 'Which particle marks the direct object in 私は日本語を勉強します?', options: ['は', 'を', 'の', 'です'], answer: 1, explain: 'を marks 日本語 as the thing being studied.' },
        { q: 'How do you politely say “I study”?', options: ['勉強しました', '勉強しません', '勉強します', '勉強して'], answer: 2, explain: '勉強します means “I study” or “I will study.” The time word tells you which one.' }
      ]
    },
    {
      id: 'n5-vocab',
      level: 'N5',
      category: 'vocabulary',
      title: 'Everyday words & kanji foundations',
      jp: '毎日のことば',
      minutes: 11,
      summary: 'Build word families around time, food, family and counters, and learn kanji through words rather than isolation.',
      objectives: ['Group vocabulary by situation', 'Use common N5 time and family words', 'Understand how kun and on readings work in a word'],
      blocks: [
        { type: 'p', text: 'N5 vocabulary is the language of your everyday life: what you eat, where you go, who you see, and when it happens. Grouping new words by situation makes them far easier to recall than studying a random list.' },
        { type: 'table', caption: 'Four word groups to start with', headers: ['Group', 'Japanese', 'Romaji', 'Meaning'], rows: [
          ['Time', '今日 / 明日 / 昨日 / 毎週', 'kyō / ashita / kinō / maishū', 'today / tomorrow / yesterday / every week'],
          ['Food', 'ご飯 / 水 / 魚 / 肉', 'gohan / mizu / sakana / niku', 'rice or meal / water / fish / meat'],
          ['Family', '家族 / 母 / 父 / 兄弟', 'kazoku / haha / chichi / kyōdai', 'family / (my) mother / (my) father / siblings'],
          ['Places', '駅 / 学校 / 店 / 家', 'eki / gakkō / mise / ie', 'station / school / shop / home']
        ] },
        { type: 'p', text: 'Notice 母 (haha) and 父 (chichi) in the table. When talking about your own mother or father in polite conversation you use 母 and 父; when talking about someone else\'s, Japanese uses お母さん (okāsan) and お父さん (otōsan).' },
        { type: 'h', text: 'Counters change with the shape' },
        { type: 'p', text: 'Japanese counts things with small suffixes called counters. The counter depends on what kind of object you are counting, and some numbers change sound before certain counters.' },
        { type: 'table', caption: 'Counters you will meet first', headers: ['Counter', 'Used for', 'Example', 'Romaji'], rows: [
          ['〜つ', 'general things (up to nine)', '一つ、二つ、三つ', 'hitotsu, futatsu, mittsu'],
          ['〜人', 'people', '一人、二人、三人', 'hitori, futari, sannin'],
          ['〜枚', 'flat things (paper, plates, shirts)', '一枚、二枚、三枚', 'ichimai, nimai, sanmai'],
          ['〜本', 'long cylindrical things', '一本、二本、三本', 'ippon, nihon, sanbon']
        ] },
        { type: 'tip', title: 'Learn kanji inside words', text: 'The kanji 山 is read やま in 山 (mountain) and さん in 富士山 (Mount Fuji). The character carries the meaning; the surrounding word decides the sound. That is why 山 alone is not "san" and 富士山 is not "fuji-yama". Learn a word with its reading, and the readings will gradually sort themselves out.' },
        { type: 'examples', title: 'Say something about your day', items: [
          { jp: '今日は友達とご飯を食べます。', romaji: 'Kyō wa tomodachi to gohan o tabemasu.', en: 'Today I will eat a meal with a friend.' },
          { jp: '明日、駅で会いましょう。', romaji: 'Ashita, eki de aimashō.', en: 'Let\'s meet at the station tomorrow.' },
          { jp: '肉は食べませんが、魚は食べます。', romaji: 'Niku wa tabemasen ga, sakana wa tabemasu.', en: 'I don\'t eat meat, but I do eat fish.' }
        ] }
      ],
      quiz: [
        { q: 'Which word means "every week"?', options: ['毎日', '毎週', '今週', '週末'], answer: 1, explain: '毎週 (maishū) = every week. 毎日 is every day; 今週 is this week; 週末 is weekend.' },
        { q: 'Which counter is used for flat objects such as paper or plates?', options: ['〜人', '〜本', '〜枚', '〜つ'], answer: 2, explain: '枚 (mai) counts flat things: 一枚, 二枚, 三枚.' },
        { q: 'In 富士山, how is 山 read?', options: ['やま', 'さん', 'ざん', 'せん'], answer: 1, explain: '富士山 is Fujisan — here 山 is read さん. On its own, 山 is やま.' }
      ]
    },
    {
      id: 'n5-listening',
      level: 'N5',
      category: 'listening',
      title: 'First conversations: greet, introduce, respond',
      jp: 'はじめての会話',
      minutes: 10,
      summary: 'Master the set phrases that open every Japanese conversation, then practise them with rhythm and shadowing.',
      objectives: ['Use greetings for the right time of day', 'Introduce yourself and ask for a name', 'Shadow a short dialogue at natural speed'],
      blocks: [
        { type: 'p', text: 'Conversation in Japanese runs on set phrases. They are polite, predictable, and enormously useful: once they are automatic, you can step into a first meeting without searching for words.' },
        { type: 'examples', title: 'Phrases to make automatic', items: [
          { jp: 'おはようございます。', romaji: 'Ohayō gozaimasu.', en: 'Good morning. (polite)' },
          { jp: 'こんにちは。', romaji: 'Konnichiwa.', en: 'Hello / Good afternoon.' },
          { jp: 'こんばんは。', romaji: 'Konbanwa.', en: 'Good evening.' },
          { jp: 'ありがとうございます。', romaji: 'Arigatō gozaimasu.', en: 'Thank you. (polite)' },
          { jp: 'すみません。', romaji: 'Sumimasen.', en: 'Excuse me / I\'m sorry.' },
          { jp: 'はじめまして。', romaji: 'Hajimemashite.', en: 'Nice to meet you. (first meeting)' }
        ] },
        { type: 'passage', title: 'Meeting someone new', jp: 'A：すみません、お名前は何ですか。\nB：私はミアです。よろしくお願いします。\nA：よろしくお願いします。', romaji: 'A: Sumimasen, onamae wa nan desu ka.\nB: Watashi wa Mia desu. Yoroshiku onegaishimasu.\nA: Yoroshiku onegaishimasu.', en: 'A: Excuse me, what is your name?\nB: I\'m Mia. Pleased to meet you.\nA: Pleased to meet you too.' },
        { type: 'p', text: 'お名前は何ですか is polite and direct. Between friends, 名前は？ (Namae wa?) is enough. よろしくお願いします literally asks for the other person\'s favour; in introductions it works like "I look forward to knowing you."' },
        { type: 'tip', title: 'Shadowing in three steps', text: 'Listen once. Then speak just behind the voice. Finally, record yourself and compare. Tap five beats for こんにちは: こ・ん・に・ち・は (ko, n, ni, chi, wa). Give ん its own beat.' },
        { type: 'list', title: 'Try this five-minute warm-up', items: ['Say all six greetings aloud in order.', 'Introduce yourself: 私は [name] です。', 'Ask an imaginary partner their name.', 'Answer your own question with よろしくお願いします。', 'Repeat the dialogue twice, getting a little faster each time.'], ordered: true }
      ],
      quiz: [
        { q: 'What is someone asking when they say お名前は何ですか。', options: ['How old are you?', 'What is your name?', 'Where are you from?', 'How are you?'], answer: 1, explain: 'お名前 (onamae) means "name" — the question asks "What is your name?"' },
        { q: 'Which reply fits はじめまして?', options: ['おやすみなさい。', 'よろしくお願いします。', 'いただきます。', 'いってきます。'], answer: 1, explain: 'After はじめまして, respond with よろしくお願いします — pleased to meet you.' },
        { q: 'When would you say こんばんは?', options: ['In the morning', 'In the afternoon', 'In the evening', 'When leaving home'], answer: 2, explain: 'こんばんは is "good evening". おはようございます is morning; こんにちは covers the day.' }
      ]
    },

    /* ============================== N4 ============================== */
    {
      id: 'n4-te-form',
      level: 'N4',
      category: 'grammar',
      title: 'Verb groups & the て-form',
      jp: '動詞のグループとて形',
      minutes: 15,
      summary: 'The て-form is the connector at the heart of N4. Learn how to build it from all three verb groups.',
      objectives: ['Classify verbs into groups 1, 2 and 3', 'Form the て-form accurately', 'Use 〜てください, 〜ています and sentence chaining'],
      blocks: [
        { type: 'p', text: 'Japanese verbs fall into three groups based on how they change. Knowing the group lets you build the て-form, the past tense, and dozens of N4 patterns from one set of rules.' },
        { type: 'table', caption: 'Three verb groups', headers: ['Group', 'How to spot it', 'Dictionary form', 'ます-form'], rows: [
          ['Group 1 — godan', 'Ends in an う-row sound (う, く, ぐ, す, つ, ぬ, ぶ, む, る)', '書く / 飲む / 買う / 帰る', '書きます / 飲みます / 買います / 帰ります'],
          ['Group 2 — ichidan', 'Ends in る, with the sound before る in the え or い column', '食べる / 見る / 起きる', '食べます / 見ます / 起きます'],
          ['Group 3 — irregular', 'Only two verbs', 'する / 来る (くる)', 'します / 来ます (きます)']
        ] },
        { type: 'p', text: 'Some verbs ending in る are group 1 even though they look like group 2 — 帰る (かえる, to return) and 入る (はいる, to enter) are the classic examples. Learn the group along with the dictionary form.' },
        { type: 'table', caption: 'Building the て-form', headers: ['Ending', 'Change', 'Example'], rows: [
          ['う・つ・る (group 1)', 'Replace with って', '買う → 買って; 待つ → 待って; 帰る → 帰って'],
          ['む・ぶ・ぬ (group 1)', 'Replace with んで', '飲む → 飲んで; 遊ぶ → 遊んで; 死ぬ → 死んで'],
          ['く (group 1)', 'Replace with いて', '書く → 書いて; 行く is the exception → 行って'],
          ['ぐ (group 1)', 'Replace with いで', '泳ぐ → 泳いで'],
          ['す (group 1)', 'Replace with して', '話す → 話して'],
          ['る (group 2)', 'Drop る, add て', '食べる → 食べて; 見る → 見て'],
          ['する / 来る', 'Irregular', 'する → して; 来る → 来て (きて)']
        ] },
        { type: 'examples', title: 'What the て-form lets you do', items: [
          { jp: 'ここに名前を書いてください。', romaji: 'Koko ni namae o kaite kudasai.', en: 'Please write your name here. (request)' },
          { jp: '今、本を読んでいます。', romaji: 'Ima, hon o yonde imasu.', en: 'I am reading a book now. (ongoing action)' },
          { jp: '朝ご飯を食べて、学校へ行きます。', romaji: 'Asagohan o tabete, gakkō e ikimasu.', en: 'I eat breakfast and then go to school. (sequence)' },
          { jp: '東京に住んでいます。', romaji: 'Tōkyō ni sunde imasu.', en: 'I live in Tokyo. (ongoing state)' }
        ] },
        { type: 'tip', title: 'Notice the い-sound', text: 'For group 1 verbs ending in く, ぐ, す, the て-form contains the sound "i" (書いて, 泳いで, 話して); for う, つ, る, む, ぶ, ぬ it contains a small っ or ん. Saying the verb aloud while transforming it builds the reflex much faster than memorising a chart.' }
      ],
      quiz: [
        { q: 'What is the て-form of 飲む?', options: ['飲いて', '飲んで', '飲って', '飲みて'], answer: 1, explain: 'む becomes んで: 飲む → 飲んで.' },
        { q: 'Which verb is the exception among く-ending verbs?', options: ['書く', '聞く', '行く', '歩く'], answer: 2, explain: '行く becomes 行って, not 行いて.' },
        { q: 'What is the て-form of 食べる?', options: ['食べって', '食べて', '食べんで', '食べして'], answer: 1, explain: '食べる is group 2: drop る and add て → 食べて.' }
      ]
    },
    {
      id: 'n4-reading',
      level: 'N4',
      category: 'reading',
      title: 'Short passages & connecting ideas',
      jp: '短い文章を読む',
      minutes: 12,
      summary: 'Read a short travel diary and learn how connectors like それから, でも and が guide the story.',
      objectives: ['Follow a short narrative in past tense', 'Recognise common connectors', 'Separate main events from comments'],
      blocks: [
        { type: 'p', text: 'At N4, passages stop being lists of separate sentences. They tell a small story, and connectors show how the pieces fit: what happened next, why, and what the writer thought about it. Skim for the connectors first, then fill in the details.' },
        { type: 'passage', title: '土曜日の京都', jp: '私は先週の土曜日に友達と京都へ行きました。朝早く電車に乗って、お寺を見ました。お寺は静かできれいでした。それから、抹茶とお菓子を食べました。少し高かったですが、とてもおいしかったです。帰りに電車が遅れて、家に着いたのは九時ごろでした。でも、楽しい一日でした。', romaji: 'Watashi wa senshū no doyōbi ni tomodachi to Kyōto e ikimashita. Asa hayaku densha ni notte, otera o mimashita. Otera wa shizuka de kirei deshita. Sorekara, matcha to okashi o tabemashita. Sukoshi takakatta desu ga, totemo oishikatta desu. Kaeri ni densha ga okurete, ie ni tsuita no wa ku-ji goro deshita. Demo, tanoshii ichinichi deshita.', en: 'Last Saturday I went to Kyoto with a friend. We took an early train and saw a temple. The temple was quiet and beautiful. After that, we had matcha and sweets. They were a little expensive, but very delicious. On the way home the train was delayed, and it was around nine when we got home. Still, it was a fun day.' },
        { type: 'table', caption: 'Connectors that steer the story', headers: ['Connector', 'Romaji', 'Job', 'In the passage'], rows: [
          ['それから', 'sorekara', 'after that; and then', 'Moves from the temple to the matcha.'],
          ['が', 'ga', 'but (within a sentence)', 'Expensive, but delicious.'],
          ['でも', 'demo', 'but; however (starts a sentence)', 'The day had a delay, but was still fun.'],
          ['〜て', '~te', 'and then / because', '電車に乗って = got on the train and…']
        ] },
        { type: 'list', title: 'Reading for structure', items: ['Who? 私は… / When? 先週の土曜日に… / With whom? 友達と… / Where? 京都へ…', 'What happened first, next, last? Follow て-forms and それから.', 'Where does the writer comment? Look for が, でも, とても, 楽しい.', 'What is the overall feeling? The last sentence often tells you.'], ordered: true },
        { type: 'tip', title: 'Past tense in one line', text: 'Polite past: 行きます → 行きました; 食べます → 食べました. For い-adjectives: 高い → 高かったです; おいしい → おいしかったです. For な-adjectives and nouns: 静かでした, 学生でした.' }
      ],
      quiz: [
        { q: 'Where did the writer go last Saturday?', options: ['Tokyo', 'Kyoto', 'Osaka', 'Home'], answer: 1, explain: '京都へ行きました — went to Kyoto.' },
        { q: 'What did they eat after seeing the temple?', options: ['Sushi and tea', 'Matcha and sweets', 'Bread and coffee', 'Nothing'], answer: 1, explain: 'それから、抹茶とお菓子を食べました — matcha and sweets.' },
        { q: 'What happened on the way home?', options: ['They missed the train', 'The train was delayed', 'It started raining', 'They got lost'], answer: 1, explain: '帰りに電車が遅れて — the train was delayed on the way home.' }
      ]
    },
    {
      id: 'n4-writing',
      level: 'N4',
      category: 'writing',
      title: 'Diaries & connected sentences',
      jp: '日記を書く',
      minutes: 11,
      summary: 'Use a simple three-part diary structure and the て-form to turn separate sentences into a flowing paragraph.',
      objectives: ['Structure a short diary entry', 'Connect sentences with て-forms and connectors', 'Use past polite forms accurately'],
      blocks: [
        { type: 'p', text: 'A diary is the ideal N4 writing practice: it is short, personal, and uses the same past-tense language you need for stories and messages. Give every entry three small parts — when, what happened, and how you felt.' },
        { type: 'list', title: 'The three-part diary', items: ['Opening: date and weather (七月十日　晴れ).', 'Events: two or three things you did, connected with て-forms and それから.', 'Reflection: one sentence about how you felt, often with が or でも.'], ordered: true },
        { type: 'passage', title: '見本の日記', jp: '七月十日　晴れ\n今日は友達と海へ行きました。電車の中でお弁当を食べました。海はとてもきれいで、たくさん泳ぎました。少し疲れましたが、楽しかったです。', romaji: 'Shichigatsu tōka — hare\nKyō wa tomodachi to umi e ikimashita. Densha no naka de obentō o tabemashita. Umi wa totemo kirei de, takusan oyogimashita. Sukoshi tsukaremashita ga, tanoshikatta desu.', en: 'July 10 — sunny\nToday I went to the sea with a friend. We ate our boxed lunches on the train. The sea was very beautiful, and we swam a lot. I was a little tired, but it was fun.' },
        { type: 'table', caption: 'Why the sample flows', headers: ['Move', 'Example', 'Effect'], rows: [
          ['て-form link', '電車に乗って、お寺を見ました。', 'Joins two actions by the same person into one smooth sentence.'],
          ['で link', '海はきれいで、泳ぎました。', 'な-adjective + で connects two clauses.'],
          ['Contrast', '少し疲れましたが、楽しかったです。', 'が politely signals "but" within one sentence.'],
          ['Sentence starter', 'でも、楽しい一日でした。', 'でも begins a new sentence with a contrast.']
        ] },
        { type: 'p', text: 'Keep tenses consistent. If the entry is about yesterday, every event verb should be in the past: 行きました, 食べました, 泳ぎました. The final feeling sentence is also past: 楽しかったです, うれしかったです, 疲れました.' },
        { type: 'tip', title: 'Write shorter than you think', text: 'Three clear sentences with a connector beat six choppy ones. Start by writing only what you can say aloud; then upgrade one sentence with a て-form link.' }
      ],
      quiz: [
        { q: 'What is the past polite form of 行きます?', options: ['行きました', '行くでした', '行ってです', '行きでした'], answer: 0, explain: '行きます → 行きました.' },
        { q: 'Which sentence correctly uses a て-form link?', options: ['朝ご飯を食べて、学校へ行きました。', '朝ご飯を食べました、学校へ行きました。', '朝ご飯を食べるで、学校へ行きました。', '朝ご飯を食べが、学校へ行きました。'], answer: 0, explain: '食べる → 食べて, linking two actions in sequence without a pause.' },
        { q: 'Which connector best starts a contrasting final sentence?', options: ['それから', 'でも', 'そして', 'まず'], answer: 1, explain: 'でも starts a sentence meaning "but / however".' }
      ]
    },
    {
      id: 'n4-vocab',
      level: 'N4',
      category: 'vocabulary',
      title: 'Feelings, effort & daily situations',
      jp: '気持ちと毎日のことば',
      minutes: 10,
      summary: 'Describe how things went with N4 adjectives, な-adjectives and verbs of effort — and notice the patterns that connect them.',
      objectives: ['Use common feeling adjectives in past and present', 'Recognise な-adjectives by their endings', 'Talk about plans, mistakes and success'],
      blocks: [
        { type: 'p', text: 'At N4 your vocabulary shifts from naming things to describing experiences. You can now say not only what happened, but whether it was difficult, whether you were worried, and whether it turned out well.' },
        { type: 'table', caption: 'Words for how things go', headers: ['Japanese', 'Romaji', 'Meaning', 'Type'], rows: [
          ['嬉しい', 'ureshii', 'glad; happy', 'い-adjective'],
          ['悲しい', 'kanashii', 'sad', 'い-adjective'],
          ['寂しい', 'sabishii', 'lonely', 'い-adjective'],
          ['恥ずかしい', 'hazukashii', 'embarrassed', 'い-adjective'],
          ['心配', 'shinpai', 'worry; concern', 'noun / する-verb'],
          ['安心', 'anshin', 'relief; peace of mind', 'noun / する-verb'],
          ['失敗', 'shippai', 'failure; mistake', 'noun / する-verb'],
          ['成功', 'seikō', 'success', 'noun / する-verb'],
          ['丁寧', 'teinei', 'polite; careful', 'な-adjective'],
          ['急ぐ', 'isogu', 'to hurry', 'group 1 verb']
        ] },
        { type: 'examples', title: 'Words in real sentences', items: [
          { jp: '試験に合格して、とても嬉しかったです。', romaji: 'Shiken ni gōkaku shite, totemo ureshikatta desu.', en: 'I passed the exam and was very happy.' },
          { jp: '失敗しても大丈夫です。次は成功するでしょう。', romaji: 'Shippai shite mo daijōbu desu. Tsugi wa seikō suru deshō.', en: 'It\'s okay even if you fail. You\'ll succeed next time.' },
          { jp: '母からの手紙を読んで、安心しました。', romaji: 'Haha kara no tegami o yonde, anshin shimashita.', en: 'Reading the letter from my mother, I felt relieved.' },
          { jp: 'もっと丁寧に書いてください。', romaji: 'Motto teinei ni kaite kudasai.', en: 'Please write more carefully and neatly.' }
        ] },
        { type: 'tip', title: 'い-adjective or な-adjective?', text: 'い-adjectives end in い in the dictionary form and conjugate by themselves: 嬉しい → 嬉しかったです. な-adjectives take な before a noun and use です for the present and でした for the past: 丁寧な字, 丁寧でした. A few words like きれい and 嫌い end in い but are な-adjectives — learn them as exceptions.' },
        { type: 'list', title: 'Build a feelings ladder', items: ['Very positive: 嬉しい (glad), 安心 (relieved), 楽しい (fun).', 'Low energy: 疲れた (tired), 眠い (sleepy), 退屈 (bored).', 'Negative: 悲しい (sad), 寂しい (lonely), 心配 (worried).', 'Pick one word from each group and write a sentence about your week.'], ordered: true }
      ],
      quiz: [
        { q: 'Which word means "relief; peace of mind"?', options: ['心配', '安心', '失敗', '丁寧'], answer: 1, explain: '安心 (anshin) is relief. 心配 (shinpai) is worry — its opposite.' },
        { q: 'What is the past form of 嬉しい?', options: ['嬉しいでした', '嬉しかったです', '嬉しくでした', '嬉しいだった'], answer: 1, explain: 'Drop い and add かったです: 嬉しい → 嬉しかったです.' },
        { q: 'Which word is a な-adjective?', options: ['悲しい', '寂しい', '丁寧', '急ぐ'], answer: 2, explain: '丁寧 (teinei) is a な-adjective: 丁寧な説明, 丁寧でした.' }
      ]
    },
    {
      id: 'n4-listening',
      level: 'N4',
      category: 'listening',
      title: 'Handling everyday situations',
      jp: '日常のやりとり',
      minutes: 12,
      summary: 'Ask permission, make requests, invite someone, and catch the key information in a short exchange at the station.',
      objectives: ['Use 〜てもいいですか and 〜てはいけません', 'Invite with 〜ませんか and 〜ましょう', 'Pick out destinations, transfers and requests in dialogue'],
      blocks: [
        { type: 'p', text: 'N4 listening is full of small transactions: asking if a train goes somewhere, borrowing a pen, inviting a colleague for lunch. You do not need every word — train yourself to catch the purpose, the place, and the action requested.' },
        { type: 'table', caption: 'Four patterns that appear constantly', headers: ['Pattern', 'Use', 'Example', 'Meaning'], rows: [
          ['〜てもいいですか', 'Ask permission', 'ここに座ってもいいですか。', 'May I sit here?'],
          ['〜てはいけません', 'Say something is not allowed', 'ここで写真を撮ってはいけません。', 'You must not take photos here.'],
          ['〜ませんか', 'Invite someone', '一緒に昼ご飯を食べませんか。', 'Would you like to have lunch together?'],
          ['〜ましょう', 'Suggest or accept', '駅で待ちましょう。', 'Let\'s wait at the station.']
        ] },
        { type: 'passage', title: 'At the station', jp: 'A：すみません、この電車は東京駅に行きますか。\nB：いいえ、行きません。新宿に行きます。\nA：そうですか。じゃ、どこで乗り換えますか。\nB：次の駅で乗り換えてください。', romaji: 'A: Sumimasen, kono densha wa Tōkyō eki ni ikimasu ka.\nB: Iie, ikimasen. Shinjuku ni ikimasu.\nA: Sō desu ka. Ja, doko de norikaemasu ka.\nB: Tsugi no eki de norikaete kudasai.', en: 'A: Excuse me, does this train go to Tokyo Station?\nB: No, it doesn\'t. It goes to Shinjuku.\nA: I see. Then where do I transfer?\nB: Please transfer at the next station.' },
        { type: 'list', title: 'What to listen for', items: ['The question ending: か at the end signals a yes/no question; 何, どこ, いつ ask for details.', 'The place particles: に for destination, で for where an action happens, から for starting point.', 'The final request: 〜てください tells you what to do next.', 'Politeness clues: すみません opens a request; いいえ, 行きません corrects an assumption.'], ordered: true },
        { type: 'tip', title: 'Don\'t translate, predict', text: 'Before the audio, predict words you expect to hear: 電車, 駅, 乗り換える. While listening, listen for those anchors instead of trying to hold every syllable in memory. One understood keyword often unlocks the whole exchange.' }
      ],
      quiz: [
        { q: 'Where does the train in the dialogue actually go?', options: ['Tokyo Station', 'Shinjuku', 'The next station', 'Kyoto'], answer: 1, explain: '新宿に行きます — it goes to Shinjuku, not Tokyo Station.' },
        { q: 'What does the passenger need to do?', options: ['Get off at this station', 'Transfer at the next station', 'Buy a ticket', 'Take a taxi'], answer: 1, explain: '次の駅で乗り換えてください — please transfer at the next station.' },
        { q: 'Which phrase asks for permission?', options: ['座りましょう。', '座ってもいいですか。', '座ってはいけません。', '座ってください。'], answer: 1, explain: '〜てもいいですか asks "may I…?" — 座ってもいいですか = may I sit?' }
      ]
    }
  );
})();

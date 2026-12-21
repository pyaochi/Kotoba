/* N3 and N2 lessons. */
(function () {
  'use strict';

  window.JP_LESSONS.push(
    /* ============================== N3 ============================== */
    {
      id: 'n3-conditionals',
      level: 'N3',
      category: 'grammar',
      title: 'Conditionals: と, ば, たら, なら',
      jp: '条件の表現',
      minutes: 15,
      summary: 'Four ways to say "if" or "when" — and how to choose the one that fits the situation.',
      objectives: ['Form all four conditionals', 'Choose naturally between them', 'Avoid using と before requests or invitations'],
      blocks: [
        { type: 'p', text: 'English uses one word, "if", for almost everything. Japanese splits the job between four patterns, each with its own flavour. The good news: たら works in the widest range of situations, so when in doubt, it is usually safe. The better news: the differences are logical, not random.' },
        { type: 'table', caption: 'Four conditionals at a glance', headers: ['Pattern', 'Core meaning', 'Formation', 'Example'], rows: [
          ['と', 'Whenever / if — a natural, automatic result', 'Plain form + と', '春になると、桜が咲きます。 Haru ni naru to, sakura ga sakimasu. When spring comes, the cherry blossoms bloom.'],
          ['ば', 'If — a hypothetical condition', 'Change final う-row to え-row + ば; drop る + れば', 'お金があれば、旅行したいです。 Okane ga areba, ryokō shitai desu. If I had money, I would want to travel.'],
          ['たら', 'When / once / if — after something happens', 'Past plain form + ら', '駅に着いたら、電話してください。 Eki ni tsuitara, denwa shite kudasai. When you arrive at the station, please call me.'],
          ['なら', 'If that is the case — based on context or what someone said', 'Plain form + なら', '京都へ行くなら、嵐山がおすすめです。 Kyōto e iku nara, Arashiyama ga osusume desu. If you are going to Kyoto, Arashiyama is recommended.']
        ] },
        { type: 'list', title: 'How to choose', items: ['Use と for machines, nature, and habits: ボタンを押すと、ドアが開きます (push the button and the door opens).', 'Use ば when you are imagining a condition: 時間があれば、映画を見ます (if I have time, I\'ll watch a film).', 'Use たら for real-life sequences and one-off situations: 家に帰ったら、宿題をします (when I get home, I\'ll do my homework).', 'Use なら to respond to a topic just mentioned: すしを食べるなら、あの店がいいです (if you\'re having sushi, that shop is good).'], ordered: true },
        { type: 'p', text: 'Use と for a regular result, including a habit: 家に帰ると、いつも手を洗う (When I get home, I always wash my hands). For a request about one future event, use たら: 駅に着いたら、電話してください (Call me when you get to the station).' },
        { type: 'tip', title: 'Watch いい and ない', text: 'いい (good) has an irregular ば-form: よければ (if it is good). ない becomes なければ: 時間がなければ、また今度お願いします — if you don\'t have time, another time please.' }
      ],
      quiz: [
        { q: '駅に＿＿、電話してください。', options: ['着くと', '着いたら', '着けば', '着くなら'], answer: 1, explain: '着いたら = when/once you arrive. と cannot normally be followed by a request.' },
        { q: '春になる＿＿、桜が咲きます。', options: ['と', 'なら', 'たら', 'ば'], answer: 0, explain: 'Spring → blossoms is a natural, automatic result, so と fits best.' },
        { q: '京都へ行く＿＿、嵐山がおすすめです。', options: ['と', 'ば', 'なら', 'たら'], answer: 2, explain: 'なら responds to the topic of going to Kyoto: "if you\'re going to Kyoto…"' }
      ]
    },
    {
      id: 'n3-main-idea',
      level: 'N3',
      category: 'reading',
      title: 'Finding the main idea',
      jp: '主旨をつかむ',
      minutes: 12,
      summary: 'Stop translating every sentence. Learn to spot the claim, the contrast, and the author\'s conclusion in a short opinion piece.',
      objectives: ['Identify the claim in a paragraph', 'Use しかし, つまり, たとえば and 一方 as signposts', 'Distinguish the main idea from supporting detail'],
      blocks: [
        { type: 'p', text: 'N3 reading tests whether you can follow an argument, not just decode sentences. A short opinion paragraph usually has three moving parts: a claim, support or contrast, and a conclusion. Signpost words tell you which part you are reading.' },
        { type: 'table', caption: 'Signposts to read faster', headers: ['Word', 'Romaji', 'What comes next'], rows: [
          ['たとえば', 'tatoeba', 'An example — usually supporting a claim just made.'],
          ['しかし', 'shikashi', 'A contrast. The author\'s real point often follows or precedes it.'],
          ['つまり', 'tsumari', 'A restatement — "in other words". This is often the main idea in different words.'],
          ['一方（で）', 'ippō (de)', 'The other side — a contrast or additional perspective.'],
          ['したがって', 'shitagatte', 'A conclusion or result — "therefore".']
        ] },
        { type: 'passage', title: '読書の時間', jp: '最近、電車の中で本を読む人が減っている。スマートフォンで手軽に情報を得られるようになったからだ。しかし、速く読むことだけが読書の目的ではない。一つの文章をゆっくり考えながら読む時間も大切にしたい。', romaji: 'Saikin, densha no naka de hon o yomu hito ga hette iru. Sumātofon de tegaru ni jōhō o erareru yō ni natta kara da. Shikashi, hayaku yomu koto dake ga dokusho no mokuteki dewa nai. Hitotsu no bunshō o yukkuri kangaenagara yomu jikan mo taisetsu ni shitai.', en: 'Lately, fewer people read books on the train. It is because smartphones have made it easy to get information. However, reading quickly is not the only purpose of reading. I also want to value the time spent reading a single passage slowly and thoughtfully.' },
        { type: 'list', title: 'Map the paragraph', items: ['Observation (sentence 1): fewer people read on trains.', 'Cause (sentence 2): smartphones give information easily — からだ.', 'Turn (sentence 3): しかし — speed is not the only purpose.', 'Claim (sentence 4): slow, thoughtful reading is also valuable.'], ordered: true },
        { type: 'tip', title: 'Read the last sentence twice', text: 'In short Japanese opinion pieces, the final sentence often carries the author\'s wish or conclusion, marked by たい, べきだ, のではないだろうか, or 大切にしたい. When a question asks for the main idea, it usually points to this sentence — not to the opening fact.' }
      ],
      quiz: [
        { q: 'What is the main idea of the passage?', options: ['Smartphones are more useful than books.', 'People should read faster on trains.', 'Slow, thoughtful reading is also valuable.', 'Fewer people ride trains these days.'], answer: 2, explain: 'The しかし turn sets up the author\'s claim in the final sentence: slow, reflective reading remains important.' },
        { q: 'What is the job of しかし in the passage?', options: ['To give an example', 'To mark a contrast', 'To state a cause', 'To summarise the previous sentence'], answer: 1, explain: 'しかし — "however" — marks the turn from the observation to the author\'s point.' },
        { q: 'Why are fewer people reading books on the train?', options: ['Books have become expensive.', 'Trains are more crowded.', 'Smartphones make information easy to get.', 'People sleep more on trains.'], answer: 2, explain: 'スマートフォンで手軽に情報を得られるようになったからだ — because smartphones made information easy to obtain.' }
      ]
    },
    {
      id: 'n3-opinion-writing',
      level: 'N3',
      category: 'writing',
      title: 'Opinions with reasons',
      jp: '意見を書く',
      minutes: 12,
      summary: 'Turn a feeling into a clear short opinion: claim, two reasons, example, conclusion.',
      objectives: ['Organise an opinion paragraph', 'Use 〜からです and 〜ようにしています', 'Link reasons with 一つは…もう一つは…'],
      blocks: [
        { type: 'p', text: 'An N3 opinion does not need to be long, but it must be clear. State what you think, say why, and finish by restating the habit or action you recommend. Readers should never have to guess which sentence is your main point.' },
        { type: 'list', title: 'The four-step frame', items: ['Claim: what you do or believe (私は〜ようにしています / 〜べきだと思います).', 'Reasons: 理由は二つあります。一つは〜からです。もう一つは〜からです。', 'Example or result: what this looks like in practice.', 'Conclusion: だから / したがって + what you do as a result.'], ordered: true },
        { type: 'passage', title: '見本：漢字の覚え方', jp: '私は漢字を覚えるときに、文の中で覚えるようにしています。理由は二つあります。一つは、同じ漢字でも読み方が変わるからです。もう一つは、言葉の使い方も一緒に身につくからです。だから、単語帳だけでなく、短い文を書いて練習しています。', romaji: 'Watashi wa kanji o oboeru toki ni, bun no naka de oboeru yō ni shite imasu. Riyū wa futatsu arimasu. Hitotsu wa, onaji kanji demo yomikata ga kawaru kara desu. Mō hitotsu wa, kotoba no tsukaikata mo issho ni mi ni tsuku kara desu. Dakara, tangochō dake de naku, mijikai bun o kaite renshū shite imasu.', en: 'When I memorise kanji, I make a habit of learning them inside sentences. There are two reasons. First, the same kanji can have different readings. Second, you also learn how the word is used. Therefore, I practise by writing short sentences, not just using a vocabulary list.' },
        { type: 'table', caption: 'Phrases that do heavy lifting', headers: ['Phrase', 'Romaji', 'Function'], rows: [
          ['〜ようにしています', '~ yō ni shite imasu', 'I make a habit of doing ~'],
          ['理由は二つあります', 'riyū wa futatsu arimasu', 'There are two reasons.'],
          ['〜からです', '~ kara desu', 'It is because ~ (reason at the end of a sentence).'],
          ['〜だけでなく', '~ dake de naku', 'Not only ~ (but also…)'],
          ['だから', 'dakara', 'Therefore / so (conclusion).']
        ] },
        { type: 'tip', title: 'Model, don\'t memorise', text: 'Swap the topic and reuse the frame: 私は単語を覚えるときに、文の中で覚えるようにしています。理由は二つあります。一つは…。Keep the skeleton, change the content. Then remove the skeleton once it feels natural.' }
      ],
      quiz: [
        { q: 'Which phrase introduces a conclusion?', options: ['一つは', 'だから', 'たとえば', 'しかし'], answer: 1, explain: 'だから means "therefore / so" and introduces the conclusion.' },
        { q: 'What does 〜ようにしています express?', options: ['A single past event', 'A habit one is trying to keep', 'A polite request', 'A strong prohibition'], answer: 1, explain: '〜ようにしています describes an ongoing effort or habit: "I make a point of doing ~".' },
        { q: 'Why does the writer learn kanji in sentences?', options: ['Because it is faster than writing by hand.', 'Because readings change and word usage is learned together.', 'Because vocabulary lists are forbidden.', 'Because teachers require it.'], answer: 1, explain: 'The two reasons are: readings vary by word, and you learn usage at the same time.' }
      ]
    },
    {
      id: 'n3-adverbs',
      level: 'N3',
      category: 'vocabulary',
      title: 'Adverbs & onomatopoeia that sound natural',
      jp: '副詞と擬態語',
      minutes: 10,
      summary: 'Small sound-symbolic words add most of the colour to natural Japanese. Learn eight that appear constantly.',
      objectives: ['Recognise common N3 adverbs', 'Connect each adverb to a typical verb', 'Use なかなか with negative meaning correctly'],
      blocks: [
        { type: 'p', text: 'Japanese speakers love sound-symbolic adverbs. They describe how an action feels — slow, thorough, careless, sound asleep — and they make speech sound immediately more natural. The trick is to learn them in pairs with the verbs they usually keep company with.' },
        { type: 'table', caption: 'Eight adverbs to know cold', headers: ['Adverb', 'Romaji', 'Meaning', 'Usual partner'], rows: [
          ['ゆっくり', 'yukkuri', 'slowly; at ease', '話す, 歩く, 休む'],
          ['しっかり', 'shikkari', 'firmly; properly; thoroughly', '準備する, 勉強する, 食べる'],
          ['はっきり', 'hakkiri', 'clearly; distinctly', '言う, 見える, 分かる'],
          ['うっかり', 'ukkari', 'carelessly; absent-mindedly', '忘れる, 間違える'],
          ['ぐっすり', 'gussuri', 'soundly (sleeping)', '眠る, 寝る'],
          ['ぴったり', 'pittari', 'exactly; fitting perfectly', '合う, 似合う'],
          ['そろそろ', 'sorosoro', 'soon; it\'s about time', '帰る, 始める, 終わる'],
          ['なかなか', 'nakanaka', 'not easily (with negative); quite (with positive)', '来ない, 終わらない / おいしい']
        ] },
        { type: 'examples', title: 'Hear the rhythm', items: [
          { jp: 'すみません、もう少しゆっくり話してください。', romaji: 'Sumimasen, mō sukoshi yukkuri hanashite kudasai.', en: 'Sorry, please speak a little more slowly.' },
          { jp: 'うっかり傘を電車に忘れました。', romaji: 'Ukkari kasa o densha ni wasuremashita.', en: 'I carelessly left my umbrella on the train.' },
          { jp: '昨夜はぐっすり眠れました。', romaji: 'Sakuban wa gussuri nemuremashita.', en: 'I was able to sleep soundly last night.' },
          { jp: 'この靴はぴったり合います。', romaji: 'Kono kutsu wa pittari aimasu.', en: 'These shoes fit perfectly.' },
          { jp: 'そろそろ失礼します。', romaji: 'Sorosoro shitsurei shimasu.', en: 'It is about time I took my leave.' },
          { jp: 'バスがなかなか来ません。', romaji: 'Basu ga nakanaka kimasen.', en: 'The bus just won\'t come.' }
        ] },
        { type: 'tip', title: 'Learn with your body', text: 'Say each adverb with a gesture: ゆっくり with a slow hand wave, ぐっすり with a head on a pillow, うっかり with a slap to the forehead. The memory of the gesture travels with the word.' }
      ],
      quiz: [
        { q: 'Which adverb means "carelessly; absent-mindedly"?', options: ['しっかり', 'うっかり', 'ゆっくり', 'ぴったり'], answer: 1, explain: 'うっかり = carelessly. うっかり忘れた = carelessly forgot.' },
        { q: 'How did the speaker sleep last night in 昨夜はぐっすり眠れました?', options: ['Lightly', 'Soundly', 'Not at all', 'Late'], answer: 1, explain: 'ぐっすり describes deep, sound sleep.' },
        { q: 'What does バスがなかなか来ません mean?', options: ['The bus is coming soon.', 'The bus came quickly.', 'The bus is not coming easily.', 'The bus is quite full.'], answer: 2, explain: 'なかなか + negative = not easily / just won\'t. The bus is taking a long time to come.' }
      ]
    },
    {
      id: 'n3-casual-listening',
      level: 'N3',
      category: 'listening',
      title: 'Natural pace & what is left unsaid',
      jp: '自然な会話を聞く',
      minutes: 12,
      summary: 'Train your ear for casual forms, soft refusals, and the meaning carried by tone rather than words.',
      objectives: ['Follow a casual invitation dialogue', 'Recognise ちょっと as a soft refusal', 'Hear how なら and けど soften a reply'],
      blocks: [
        { type: 'p', text: 'Textbook dialogues are polite and complete. Real conversation is casual, faster, and full of half-sentences. At N3, the listening challenge is less about vocabulary and more about implication: a trailing ちょっと… can mean "no", and けど at the end of a sentence usually means "but… / though…".' },
        { type: 'passage', title: '週末の予定', jp: 'A：ねえ、週末、一緒に映画を見に行かない？\nB：いいね。でも、土曜日はちょっと…\nA：じゃ、日曜日はどう？\nB：日曜日なら大丈夫だよ。何時ごろ？\nA：午後二時ごろはどう？\nB：オッケー。じゃ、駅で待ち合わせよう。', romaji: 'A: Nee, shūmatsu, issho ni eiga o mi ni ikanai?\nB: Ii ne. Demo, doyōbi wa chotto…\nA: Ja, nichiyōbi wa dō?\nB: Nichiyōbi nara daijōbu da yo. Nanji goro?\nA: Gogo ni-ji goro wa dō?\nB: Okkē. Ja, eki de machiawaseyō.', en: 'A: Hey, want to go see a movie together this weekend?\nB: Sounds nice. But Saturday is a bit…\nA: Then how about Sunday?\nB: Sunday works. Around what time?\nA: How about around 2 p.m.?\nB: Okay. Let\'s meet at the station.' },
        { type: 'table', caption: 'Casual forms and softeners', headers: ['Expression', 'Standard equivalent', 'Feeling'], rows: [
          ['行かない？', '行きませんか。', 'Casual invitation — "won\'t you go?"'],
          ['ちょっと…', '少し都合が悪いです。', 'A soft refusal — "it\'s a bit difficult."'],
          ['大丈夫だよ', '大丈夫です。', 'Casual reassurance.'],
          ['何時ごろ？', '何時ごろですか。', 'Casual question with dropped ですか.'],
          ['待ち合わせよう', '待ち合わせましょう。', 'Casual volitional — "let\'s meet up."']
        ] },
        { type: 'list', title: 'Listening between the lines', items: ['A trailing sentence with ちょっと or けど is usually negative or hesitant — wait for the other speaker to offer an alternative.', 'なら shows the reply is built directly on the previous suggestion: 日曜日なら大丈夫.', 'Particles dropped? You are hearing casual speech, not a mistake. Reconstruct the polite form to check meaning.', 'Names and times are stressed: 日曜日, 午後二時, 駅. Anchor your notes on these.'], ordered: true },
        { type: 'tip', title: 'Shadow the short version', text: 'Play the dialogue once, then pause after each line and repeat it with the same casual melody. Pay attention to the rise at the end of 行かない？ and the falling, unfinished tone of ちょっと…. Intonation carries as much meaning as the words.' }
      ],
      quiz: [
        { q: 'Which day works for B?', options: ['Saturday', 'Sunday', 'Both days', 'Neither day'], answer: 1, explain: 'B says 日曜日なら大丈夫 — Sunday is fine. Saturday is turned down softly with ちょっと…' },
        { q: 'What does 土曜日はちょっと… most likely mean?', options: ['Saturday is great.', 'Saturday is a little bit busy, so no.', 'Saturday is too early.', 'B loves Saturdays.'], answer: 1, explain: 'In Japanese conversation, ちょっと… left unfinished is a standard polite refusal.' },
        { q: 'Where and when will they meet?', options: ['Station, around 2 p.m.', 'Cinema, around 4 p.m.', 'Station, in the morning', 'Café, around noon'], answer: 0, explain: '午後二時ごろはどう？ → オッケー。じゃ、駅で待ち合わせよう。' }
      ]
    },

    /* ============================== N2 ============================== */
    {
      id: 'n2-advanced-grammar',
      level: 'N2',
      category: 'grammar',
      title: 'Advanced connectors & formal noun phrases',
      jp: '上級の接続表現',
      minutes: 16,
      summary: 'Six structures that make formal writing and speech precise: わけではない, に違いない, ざるを得ない, ものの, 次第, に伴って.',
      objectives: ['Recognise and form six N2 patterns', 'Match each pattern to its logical job', 'Use formal negative ざる forms correctly'],
      blocks: [
        { type: 'p', text: 'At N2, grammar becomes a tool for precision. You are no longer only joining clauses — you are marking how strongly you commit, whether something is a logical necessity, and how two trends relate. These six patterns appear constantly in articles, announcements, and opinion pieces.' },
        { type: 'table', caption: 'Six patterns with their logical jobs', headers: ['Pattern', 'Meaning', 'Example', 'Romaji'], rows: [
          ['〜わけではない', 'Not necessarily / it doesn\'t mean that…', '日本に住んでいるからといって、日本語が完璧に話せるわけではない。', 'Nihon ni sunde iru kara to itte, Nihongo ga kanpeki ni hanaseru wake dewa nai.'],
          ['〜に違いない', 'Must be / there is no doubt that…', '電気がついているから、誰かいるに違いない。', 'Denki ga tsuite iru kara, dareka iru ni chigai nai.'],
          ['〜ざるを得ない', 'Have no choice but to…', '事情があるなら、延期せざるを得ない。', 'Jijō ga aru nara, enki sezaru o enai.'],
          ['〜ものの', 'Although / even though…', '買ったものの、まだ一度も使っていない。', 'Katta mono no, mada ichido mo tsukatte inai.'],
          ['〜次第', 'As soon as / depending on', '結果が分かり次第、ご連絡します。', 'Kekka ga wakari shidai, gorenraku shimasu.'],
          ['〜に伴って', 'Along with / as… changes', '少子化に伴って、学校の数が減っている。', 'Shōshika ni tomonatte, gakkō no kazu ga hette iru.']
        ] },
        { type: 'p', text: 'Note the form of ざるを得ない: it attaches to the negative stem. する becomes せざるを得ない (not しざる), and 来る becomes こざるを得ない. For other verbs, use the ない-form stem: 行く → 行かざるを得ない, 食べる → 食べざるを得ない.' },
        { type: 'examples', title: 'Same idea, different precision', items: [
          { jp: '高いから買わない。', romaji: 'Takai kara kawanai.', en: 'It\'s expensive, so I\'m not buying it. (plain reason)' },
          { jp: '高いからといって、必ずしも買わないわけではない。', romaji: 'Takai kara to itte, kanarazu shimo kawanai wake dewa nai.', en: 'Just because it is expensive doesn\'t mean I definitely won\'t buy it. (careful, hedged)' },
          { jp: 'この計画は見直すべきだ。', romaji: 'Kono keikaku wa minaosu beki da.', en: 'This plan should be reviewed. (direct)' },
          { jp: 'この計画は見直さざるを得ない状況だ。', romaji: 'Kono keikaku wa minaosazaru o enai jōkyō da.', en: 'We are in a situation where the plan simply has to be reviewed. (external necessity)' }
        ] },
        { type: 'tip', title: 'Group by function, not by form', text: 'Make three mini-lists in your notes: hedging (わけではない, とは限らない), strong inference or necessity (に違いない, ざるを得ない), and connection (ものの, 次第, に伴って). When you write, start from the meaning you need and choose from the right list.' }
      ],
      quiz: [
        { q: '電気がついているから、誰かいる＿＿。', options: ['わけではない', 'に違いない', 'ものの', '次第だ'], answer: 1, explain: 'The light is on, so someone must be there: いるに違いない.' },
        { q: 'Which is the correct form of する + ざるを得ない?', options: ['しざるを得ない', 'するざるを得ない', 'せざるを得ない', 'さざるを得ない'], answer: 2, explain: 'する is irregular: せざるを得ない.' },
        { q: '結果が分かり＿＿、ご連絡します。', options: ['次第', 'ものの', 'に違いない', 'わけではない'], answer: 0, explain: '〜次第 = as soon as: "I will contact you as soon as the results are known."' }
      ]
    },
    {
      id: 'n2-reading-tone',
      level: 'N2',
      category: 'reading',
      title: 'Tone, opinion & implicit claims',
      jp: '筆者の主張を読む',
      minutes: 13,
      summary: 'Read an editorial paragraph and learn how 一方で, ではないだろうか and むしろ reveal what the author really thinks.',
      objectives: ['Identify an author\'s implicit claim', 'Understand hedging and rhetorical questions', 'Separate facts from evaluation'],
      blocks: [
        { type: 'p', text: 'N2 reading asks what the writer thinks, not just what the text says. Japanese opinion writing often avoids blunt assertions. Instead of "X is wrong", a writer may say "Is it not X?" (ではないだろうか) or "It is not A, but B". Recognising these soft shapes is the key.' },
        { type: 'passage', title: '働く場所と時間', jp: '在宅勤務が広がったことで、通勤の負担は大きく減った。一方で、仕事と生活の境界があいまいになったという声も多い。大切なのは、働く場所だけでなく、時間の使い方を自分で設計することではないだろうか。', romaji: 'Zaitaku kinmu ga hirogatta koto de, tsūkin no futan wa ōkiku hetta. Ippō de, shigoto to seikatsu no kyōkai ga aimai ni natta to iu koe mo ōi. Taisetsu na no wa, hataraku basho dake de naku, jikan no tsukaikata o jibun de sekkei suru koto dewa nai darō ka.', en: 'Because remote work has spread, the burden of commuting has fallen greatly. On the other hand, many people say the boundary between work and life has become blurred. Is it not important to design not only where we work, but also how we use our time?' },
        { type: 'table', caption: 'How the claim is built', headers: ['Expression', 'Romaji', 'Function'], rows: [
          ['〜たことで', '~ ta koto de', 'Cause: because X happened.'],
          ['一方で', 'ippō de', 'Presents the other side — often the side the author cares about.'],
          ['〜という声も多い', '~ to iu koe mo ōi', 'Reports public opinion without making it the author\'s own voice yet.'],
          ['大切なのは〜だ', 'taisetsu na no wa ~ da', 'Cleft sentence that puts the author\'s focus at the end.'],
          ['〜ではないだろうか', '~ dewa nai darō ka', 'A softened assertion: "Isn\'t it the case that…?" The author believes it, but invites agreement.']
        ] },
        { type: 'list', title: 'Three-question routine for opinion texts', items: ['What is fact and what is evaluation? Facts are reported with 〜た, 〜ている, 〜という声がある. Evaluations use 大切だ, べきだ, ではないだろうか.', 'What does the author add after 一方で or しかし? That is usually their real focus.', 'Rewrite the final rhetorical question as a direct statement. 時間の使い方を自分で設計することが大切だ — now you have the main idea.'], ordered: true },
        { type: 'tip', title: 'Rhetorical questions are claims in disguise', text: 'When you meet ではないだろうか, のではないか, or だろうか at the end of a paragraph, do not answer it literally. Translate it as "I would argue that…" and treat the sentence as the conclusion.' }
      ],
      quiz: [
        { q: 'What is the author\'s main point?', options: ['Remote work should be abolished.', 'Commuting is the biggest problem in Japan.', 'People need to design how they use their time, not just where they work.', 'Work and private life can never be separated.'], answer: 2, explain: 'The final rhetorical question is the author\'s claim: designing one\'s use of time matters, not only the workplace.' },
        { q: 'What does 一方で do in the passage?', options: ['It introduces a cause.', 'It presents the other side of the remote-work change.', 'It gives a numerical example.', 'It concludes the paragraph.'], answer: 1, explain: '一方で means "on the other hand" and introduces the downside or second perspective: blurred boundaries.' },
        { q: 'How does 〜ではないだろうか sound?', options: ['An angry command', 'A softened assertion inviting agreement', 'A direct quotation', 'A polite refusal'], answer: 1, explain: 'It presents the author\'s view as a question, softening the claim and inviting the reader to agree.' }
      ]
    },
    {
      id: 'n2-formal-writing',
      level: 'N2',
      category: 'writing',
      title: 'Formal paragraphs & hedging',
      jp: '硬い文章を書く',
      minutes: 12,
      summary: 'Write a clear, balanced paragraph on a social topic using formal connectors and cautious claims.',
      objectives: ['Write a claim–evidence–conclusion paragraph', 'Use present-tense formal style consistently', 'Hedge claims appropriately'],
      blocks: [
        { type: 'p', text: 'A good N2 paragraph sounds measured. It names a trend, presents two sides, and ends with what is needed — without overclaiming. The style is usually だ・である in reports and essays, or です・ます in speeches and emails. Choose one and stay with it.' },
        { type: 'passage', title: '見本：生成AIと仕事', jp: '近年、生成AIの利用が急速に広がっている。業務の効率化が期待される一方で、情報の正確さや著作権への懸念も指摘されている。こうした課題を踏まえ、適切なルールづくりが求められる。', romaji: 'Kin\'nen, seisei AI no riyō ga kyūsoku ni hirogatte iru. Gyōmu no kōritsuka ga kitai sareru ippō de, jōhō no seikakusa ya chosakuken e no kenen mo shitekisarete iru. Kōshita kadai o fumaete, tekisetsu na rūru-zukuri ga motomerareru.', en: 'In recent years, the use of generative AI has spread rapidly. While greater work efficiency is expected, concerns have also been raised about the accuracy of information and copyright. In light of these issues, appropriate rule-making is called for.' },
        { type: 'table', caption: 'A compact formal toolkit', headers: ['Phrase', 'Romaji', 'Use'], rows: [
          ['近年、〜が広がっている。', 'kin\'nen, ~ ga hirogatte iru', 'Open with a trend in the present progressive.'],
          ['〜が期待される一方で、', '~ ga kitai sareru ippō de', 'Balance a benefit with a concern.'],
          ['〜も指摘されている。', '~ mo shitekisarete iru', 'Report criticism or concern in passive form.'],
          ['こうした課題を踏まえ、', 'kōshita kadai o fumaete', 'Transition: "in light of these issues".'],
          ['〜が求められる。', '~ ga motomerareru', 'Conclude with an impersonal call for action.'],
          ['〜とは限らない。', '~ to wa kagiranai', 'Hedge: "not necessarily".']
        ] },
        { type: 'list', title: 'The balanced paragraph formula', items: ['Sentence 1 — Trend: 近年、Xが急速に広がっている。', 'Sentence 2 — Two sides: Xが期待される一方で、Yも指摘されている。', 'Sentence 3 — Conclusion: こうした課題を踏まえ、Zが求められる。', 'Optional sentence 4 — Hedge or scope: ただし、すべての場面に同じ基準を当てはめられるとは限らない。'], ordered: true },
        { type: 'tip', title: 'Hedge, don\'t wobble', text: 'Hedging is not weakness; it is accuracy. Use と考えられる, と指摘されている, とは限らない, and 可能性がある to match the strength of your evidence. Avoid stacking too many: one hedge per claim is enough.' }
      ],
      quiz: [
        { q: 'Which phrase softens a claim?', options: ['急速に広がっている', 'と考えられる', '一方で', 'を踏まえ'], answer: 1, explain: '〜と考えられる ("it is thought that…") presents a claim cautiously.' },
        { q: 'What does the sample paragraph say is needed in light of the issues?', options: ['A complete ban on AI', 'Faster AI development', 'Appropriate rule-making', 'More efficient commuting'], answer: 2, explain: 'こうした課題を踏まえ、適切なルールづくりが求められる — appropriate rule-making is called for.' },
        { q: 'Which sentence uses the formal report style consistently?', options: ['AIは便利だと思う。でも問題もある。', 'AIは便利です。しかし問題もあります。', 'AIの利用が広がっている。一方で、課題も指摘されている。', 'AIは便利！問題もたくさん！'], answer: 2, explain: 'The third uses plain だ・である style consistently, appropriate for a report or essay.' }
      ]
    },
    {
      id: 'n2-abstract-vocab',
      level: 'N2',
      category: 'vocabulary',
      title: 'Abstract words & set phrases',
      jp: '抽象的な語彙',
      minutes: 11,
      summary: 'Learn the N2 nouns and verbs that carry arguments — 傾向, 把握, 対応, 基づく and their companions.',
      objectives: ['Use ten high-frequency abstract words', 'Notice common verb–noun collocations', 'Distinguish 基づく from 伴う'],
      blocks: [
        { type: 'p', text: 'Advanced reading is dense because abstract nouns pack whole ideas into a few sounds. 把握 is not just "know" but "grasp the full picture"; 対応 is not just "answer" but "respond appropriately". Learn these words with the verbs they usually pair with.' },
        { type: 'table', caption: 'Ten words that unlock formal texts', headers: ['Word', 'Romaji', 'Meaning', 'Typical phrase'], rows: [
          ['傾向', 'keikō', 'tendency; trend', '〜する傾向がある — tends to ~'],
          ['把握', 'haaku', 'grasp; understanding', '現状を把握する — grasp the situation'],
          ['対応', 'taiō', 'response; handling', '問題に対応する — deal with a problem'],
          ['貢献', 'kōken', 'contribution', '社会に貢献する — contribute to society'],
          ['維持', 'iji', 'maintenance', '健康を維持する — maintain health'],
          ['充実', 'jūjitsu', 'fulfilment; substance', '内容が充実している — rich in content'],
          ['妥当', 'datō', 'appropriate; valid', '妥当な判断 — a reasonable judgment'],
          ['著しい', 'ichijirushii', 'remarkable; marked', '著しい成長 — remarkable growth'],
          ['伴う', 'tomonau', 'to accompany; involve', '責任が伴う — involves responsibility'],
          ['基づく', 'motozuku', 'to be based on', '事実に基づく — based on facts']
        ] },
        { type: 'examples', title: 'Collocations in context', items: [
          { jp: '若い世代は動画から情報を得る傾向がある。', romaji: 'Wakai sedai wa dōga kara jōhō o eru keikō ga aru.', en: 'Younger generations tend to get information from video.' },
          { jp: 'まず現状を正確に把握する必要がある。', romaji: 'Mazu genjō o seikaku ni haaku suru hitsuyō ga aru.', en: 'First, we need to grasp the current situation accurately.' },
          { jp: '権利には責任が伴う。', romaji: 'Kenri ni wa sekinin ga tomonau.', en: 'Rights come with responsibilities.' },
          { jp: 'この報告書は事実に基づいて書かれている。', romaji: 'Kono hōkokusho wa jijitsu ni motozuite kakarete iru.', en: 'This report is written based on facts.' }
        ] },
        { type: 'tip', title: '基づく vs 伴う', text: '基づく answers "what is the foundation?" — 事実に基づく (based on facts). 伴う answers "what comes along with it?" — 責任が伴う (responsibility accompanies it). If you can swap in "based on", use 基づく; if you can swap in "involves / goes with", use 伴う.' }
      ],
      quiz: [
        { q: '現状を正確に＿＿してから、計画を立てるべきだ。', options: ['対応', '把握', '維持', '貢献'], answer: 1, explain: '把握する = grasp (the situation). "We should grasp the current situation accurately before making a plan."' },
        { q: 'この計画には多大な費用が＿＿。', options: ['基づく', '伴う', '妥当だ', '著しい'], answer: 1, explain: '費用が伴う = involves great expense. 伴う = to accompany / involve.' },
        { q: 'Which phrase means "based on facts"?', options: ['事実に伴う', '事実に基づく', '事実を把握する', '事実に貢献する'], answer: 1, explain: '事実に基づく = based on facts.' }
      ]
    },
    {
      id: 'n2-formal-listening',
      level: 'N2',
      category: 'listening',
      title: 'Formal announcements & implied requests',
      jp: 'アナウンスを聞き取る',
      minutes: 12,
      summary: 'Decode polite announcements, identify the action listeners must take, and recognise honorific scaffolding.',
      objectives: ['Follow a formal spoken announcement', 'Recognise common honorific request forms', 'Extract the next action and deadline'],
      blocks: [
        { type: 'p', text: 'Formal announcements — at a company, station, or event — share a predictable shape: greeting, thanks, logistics, and a request. The grammar can sound intimidating, but most sentences are built from a few honorific patterns. Strip those away and the message is usually short.' },
        { type: 'passage', title: '説明会のご案内', jp: '本日は足元が悪い中、説明会にお集まりいただき、ありがとうございます。開始まで十分ほどお待ちください。なお、資料の追加をご希望の方は、受付までお申し付けください。', romaji: 'Honjitsu wa ashimoto ga warui naka, setsumeikai ni o-atsumari itadaki, arigatō gozaimasu. Kaishi made juppun hodo o-machi kudasai. Nao, shiryō no tsuika o go-kibō no kata wa, uketsuke made o-mōshitsuke kudasai.', en: 'Thank you for gathering for today\'s information session despite the poor weather and road conditions. Please wait about ten minutes until we begin. In addition, if you would like additional materials, please let the reception desk know.' },
        { type: 'table', caption: 'Honorific forms decoded', headers: ['As heard', 'Plain meaning', 'Function'], rows: [
          ['足元が悪い中', '天気や道路の状態が悪いのに', 'Despite bad weather / poor conditions — a set greeting.'],
          ['お集まりいただき', '集まってくれて', 'Thank you for gathering (humble いただく).'],
          ['お待ちください', '待ってください', 'Please wait (honorific お + stem + ください).'],
          ['ご希望の方は', '希望する人は', 'Those who wish (ご + noun).'],
          ['お申し付けください', '言ってください', 'Please tell us / say so (very polite).']
        ] },
        { type: 'list', title: 'The announcement checklist', items: ['Why are they speaking? (greeting / thanks)', 'What happens next, and when? (開始まで十分 — wait 10 minutes)', 'What must I do if X? (追加資料 → 受付まで)', 'What is optional versus required? Distinguish 〜ください from 〜てもいい / 〜たい方は.'], ordered: true },
        { type: 'tip', title: 'Listen for nouns, not every honorific', text: 'お集まりいただき, お待ちください, お申し付けください are polite wrappers around simple ideas: gather, wait, tell. Train yourself to catch the noun and the verb stem. In the exam, the question almost always asks for an action, a place, or a time.' }
      ],
      quiz: [
        { q: 'What should listeners do until the session begins?', options: ['Go to reception', 'Wait about ten minutes', 'Submit their materials', 'Leave the room'], answer: 1, explain: '開始まで十分ほどお待ちください — please wait about ten minutes until the start.' },
        { q: 'Where should someone go for extra materials?', options: ['The stage', 'The exit', 'The reception desk', 'The waiting room'], answer: 2, explain: '資料の追加をご希望の方は、受付までお申し付けください — ask at reception (受付).' },
        { q: 'What does 足元が悪い中 refer to?', options: ['Bad weather or poor ground conditions', 'A long meeting', 'A small room', 'Being late'], answer: 0, explain: '足元が悪い literally means "the footing is bad" — used for bad weather or poor road conditions.' }
      ]
    }
  );
})();

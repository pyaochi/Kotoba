/* N1 lessons. */
(function () {
  'use strict';

  window.JP_LESSONS.push(
    {
      id: 'n1-literary-grammar',
      level: 'N1',
      category: 'grammar',
      title: 'Literary & formal structures',
      jp: '硬質な文語的表現',
      minutes: 16,
      summary: 'Six elevated patterns — んがため, べく, たりとも, を皮切りに, に至るまで, までもなく — that signal formal, precise Japanese.',
      objectives: ['Recognise six formal N1 patterns', 'Form them accurately, including irregular verbs', 'Choose the right pattern for purpose, scope, or minimum degree'],
      blocks: [
        { type: 'p', text: 'N1 grammar is less about new meanings than about register and precision. Many of these patterns translate into simple English, but they appear in essays, speeches, editorials, and formal letters. Recognise them first so dense texts open up; then use them, sparingly, in your own formal writing.' },
        { type: 'table', caption: 'Six structures that mark formal Japanese', headers: ['Pattern', 'Formation', 'Meaning', 'Example'], rows: [
          ['〜んがため（に）', 'Verb stem (ない-form base) + んがため; する → せんがため', 'In order to (formal, deliberate purpose)', '真実を明らかにせんがため、徹底的に調査する。 Shinjitsu o akiraka ni sen ga tame, tetteiteki ni chōsa suru.'],
          ['〜べく', 'Dictionary form + べく; する → すべく', 'In order to / for the purpose of', '理想を実現すべく、新たな制度を設けた。 Risō o jitsugen subeku, aratana seido o mōketa.'],
          ['〜たりとも〜ない', 'Quantity word + たりとも + negative', 'Not even the smallest amount', '一秒たりとも無駄にできない。 Ichibyō taritomo muda ni dekinai.'],
          ['〜を皮切りに（して）', 'Noun + を皮切りに', 'Starting with… (a series begins)', '東京公演を皮切りに、全国ツアーが始まる。 Tōkyō kōen o kawakiri ni, zenkoku tsuā ga hajimaru.'],
          ['〜に至るまで', 'Noun + から + Noun + に至るまで', 'From… all the way to… (every stage included)', '企画から運営に至るまで、彼が担当した。 Kikaku kara unei ni itaru made, kare ga tantō shita.'],
          ['〜までもなく', 'Dictionary form + までもなく', 'Needless to say / without needing to', '言うまでもなく、安全が最優先だ。 Iu made mo naku, anzen ga sai yūsen da.']
        ] },
        { type: 'examples', title: 'Read them in full sentences', items: [
          { jp: 'チームを勝利に導かんがため、彼はあらゆる戦術を研究した。', romaji: 'Chīmu o shōri ni michibikan ga tame, kare wa arayuru senjutsu o kenkyū shita.', en: 'In order to lead the team to victory, he studied every tactic.' },
          { jp: '留学するべく、毎日アルバイトをしている。', romaji: 'Ryūgaku suru beku, mainichi arubaito o shite iru.', en: 'In order to study abroad, I work part-time every day.' },
          { jp: '一刻たりとも油断はできない。', romaji: 'Ikkoku taritomo yudan wa dekinai.', en: 'We cannot let our guard down for even a moment.' },
          { jp: '開会の挨拶を皮切りに、式典が始まった。', romaji: 'Kaikai no aisatsu o kawakiri ni, shikiten ga hajimatta.', en: 'Starting with the opening address, the ceremony began.' },
          { jp: '受付から清掃に至るまで、学生が運営を担った。', romaji: 'Uketsuke kara seisō ni itaru made, gakusei ga unei o ninatta.', en: 'From reception all the way to cleaning, students handled the running of the event.' },
          { jp: '説明するまでもなく、この案には問題が多い。', romaji: 'Setsumei suru made mo naku, kono an ni wa mondai ga ōi.', en: 'Needless to say, this proposal has many problems.' }
        ] },
        { type: 'tip', title: 'Mind the irregular verb', text: 'する becomes せんがため and すべく — never しんがため or しべく. 来る becomes こんがため and くるべく (or きたるべく in very formal writing). These few irregulars are favourite exam targets.' },
        { type: 'p', text: 'Use these structures where they belong. In casual conversation, んがため or を皮切りに would sound like a news anchor reading a headline. In a formal essay, a single well-placed べく or に至るまで can make a sentence crisp and authoritative.' }
      ],
      quiz: [
        { q: '一秒＿＿無駄にできない。', options: ['べく', 'たりとも', 'を皮切りに', '次第'], answer: 1, explain: 'たりとも + negative = not even: 一秒たりとも無駄にできない — not a single second can be wasted.' },
        { q: '東京公演＿＿、全国ツアーが始まる。', options: ['たりとも', 'に至るまで', 'を皮切りに', 'んがため'], answer: 2, explain: 'を皮切りに = starting with: the national tour begins with the Tokyo performance.' },
        { q: '言う＿＿、安全が最優先だ。', options: ['までもなく', 'べく', 'たりとも', 'ものの'], answer: 0, explain: '言うまでもなく = needless to say. までもなく works with a verb in dictionary form.' }
      ]
    },
    {
      id: 'n1-dense-reading',
      level: 'N1',
      category: 'reading',
      title: 'Dense text: inference & rhetorical structure',
      jp: '難解な文章を読み解く',
      minutes: 15,
      summary: 'Break down a compact argument about convenience and technology, sentence by sentence, and see how negation and contrast carry the thesis.',
      objectives: ['Parse long sentences by finding the main clause', 'Recognise definition-by-negation and にほかならない', 'Infer the author\'s stance toward technology'],
      blocks: [
        { type: 'p', text: 'Difficult N1 passages are rarely difficult because of rare vocabulary alone. They compress an argument into few words, using negation, contrast, and nominalisation. The way through is to find the main clause of each sentence, then see how sentences answer each other.' },
        { type: 'passage', title: '便利さとは何か', jp: '便利さとは、単に手間を省くことではない。むしろ、省いた手間を何に使うかを選べる状態を指す。技術はその選択肢を広げるためにあるのであって、選択そのものを奪ってしまえば、それは便利ではなく支配にほかならない。', romaji: 'Benrisa to wa, tan ni tema o habuku koto dewa nai. Mushiro, habuita tema o nani ni tsukau ka o eraberu jōtai o sasu. Gijutsu wa sono sentakushi o hirogeru tame ni aru no de atte, sentaku sono mono o ubatte shimaeba, sore wa benri dewa naku shihai ni hoka naranai.', en: 'Convenience is not simply a matter of saving effort. Rather, it refers to a state in which one can choose what to do with the effort saved. Technology exists in order to expand those choices; and if it takes away the choosing itself, then that is nothing other than domination, not convenience.' },
        { type: 'table', caption: 'Sentence-by-sentence anatomy', headers: ['Sentence', 'Key grammar', 'What it is doing'], rows: [
          ['便利さとは、単に手間を省くことではない。', '〜とは…ではない (definition by negation)', 'Rejects the obvious definition of convenience.'],
          ['むしろ、省いた手間を…選べる状態を指す。', 'むしろ (rather); 何に使うかを選べる (embedded question + potential)', 'Gives the real definition: freedom to choose how to use saved effort.'],
          ['技術はその選択肢を広げるためにあるのであって、…', '〜のであって (it is because / it is for the purpose of); 〜ためにある', 'States technology\'s proper purpose.'],
          ['…選択そのものを奪ってしまえば、それは便利ではなく支配にほかならない。', '〜てしまえば (if it ends up doing); 〜ではなく; にほかならない (nothing other than)', 'Warns that technology without choice becomes control.']
        ] },
        { type: 'list', title: 'How to read a sentence like this', items: ['Find the topic marker は or とは and see what is being defined.', 'Find the final predicate — here ではない, 指す, ある, にほかならない. That is the sentence\'s spine.', 'Treat clauses before のであって, てしまえば, and なく as subordinate: they set conditions.', 'Ask: does the author approve or warn? The final phrase 支配にほかならない answers it — a warning about control.'], ordered: true },
        { type: 'tip', title: 'にほかならない is a spotlight', text: 'X にほかならない = "is nothing other than X." It gives a strong, often evaluative identification: それは支配にほかならない = that is nothing but domination. When you see it, underline what comes right before it — that is the author\'s real label for the thing.' }
      ],
      quiz: [
        { q: 'According to the author, what is convenience?', options: ['Saving as much effort as possible', 'Being able to choose how to use the effort saved', 'Using the newest technology', 'Doing things quickly and cheaply'], answer: 1, explain: 'The second sentence defines convenience as a state in which one can choose what to do with the effort saved.' },
        { q: 'What does the author warn technology can become?', options: ['A luxury', 'A waste of effort', 'A form of domination', 'A source of effort'], answer: 2, explain: 'If technology takes away the choosing itself, it is 支配にほかならない — nothing other than domination.' },
        { q: 'What is the function of むしろ in the passage?', options: ['To add an example', 'To correct the previous definition and replace it', 'To mark a concession', 'To conclude the argument'], answer: 1, explain: 'むしろ ("rather") rejects the first definition and introduces the author\'s real one.' }
      ]
    },
    {
      id: 'n1-formal-writing',
      level: 'N1',
      category: 'writing',
      title: 'Argumentation, register & concision',
      jp: '論理的な文章を書く',
      minutes: 14,
      summary: 'Rewrite loose, conversational ideas into tight formal prose. Learn the habits that make an argument sound authoritative and clear.',
      objectives: ['Convert casual sentences into formal だ・である style', 'Use nominalisation for concision', 'Keep one paragraph to one job'],
      blocks: [
        { type: 'p', text: 'Formal Japanese rewards compression. A sentence that rambles in speech becomes convincing when the verb is nominalised and the claim is placed at the end. The aim is not to sound complicated — it is to make the logic visible.' },
        { type: 'passage', title: '見本：だ・である体の段落', jp: '言語は単なる伝達の道具ではない。言葉を選ぶことは、ものの見方を選ぶことにほかならない。だからこそ、外国語を学ぶ際には、語彙や文法だけでなく、その言葉が置かれてきた文脈にも目を向ける必要がある。', romaji: 'Gengo wa tan naru dentatsu no dōgu dewa nai. Kotoba o erabu koto wa, mono no mikata o erabu koto ni hoka naranai. Dakara koso, gaikokugo o manabu sai ni wa, goi ya bunpō dake de naku, sono kotoba ga okarete kita bunmyaku ni mo me o mukeru hitsuyō ga aru.', en: 'Language is not merely a tool of communication. Choosing words is nothing other than choosing a way of seeing things. That is precisely why, when learning a foreign language, one must look not only at vocabulary and grammar but also at the context in which that language has been situated.' },
        { type: 'table', caption: 'Casual → formal: what changes', headers: ['Casual version', 'Formal version', 'What changed'], rows: [
          ['人が足りないから、計画を変えた。', '人員不足により、計画の変更を余儀なくされた。', 'Cause noun + により; verb → noun 計画の変更; 余儀なくされた for external necessity.'],
          ['この案はいいと思う。', 'この案が妥当だと判断される。', 'Vague いい → precise 妥当; personal と思う → impersonal 判断される.'],
          ['やるかどうかが問題だ。', '実施するか否かが焦点となる。', 'する → 実施する (more formal); かどうか → か否か; 問題だ → 焦点となる.'],
          ['たくさんの人が反対した。', '多数の関係者から反対の声が上がった。', 'たくさんの → 多数の; 人が → 関係者から; concrete reporting phrase.']
        ] },
        { type: 'list', title: 'Five habits of clear formal prose', items: ['Pick one style — だ・である for reports and essays, です・ます for speeches and letters — and never mix within a text.', 'One paragraph, one job: claim, evidence, or transition. Do not do all three in one block.', 'Put the main claim first or last; put conditions and examples in the middle.', 'Nominalise repeated verbs: 計画を変更する → 計画の変更; 会社が成長する → 会社の成長.', 'Hedge only where evidence is limited, and only once per claim.'], ordered: true },
        { type: 'tip', title: 'Cut, then cut again', text: 'After drafting, delete とても, 本当に, いろいろ, なんとなく, and repeated と思う. Replace vague evaluative words (いい, すごい, 大変だ) with precise ones (妥当だ, 著しい, 深刻だ). The argument gets stronger as the words get fewer.' }
      ],
      quiz: [
        { q: 'Which is the best formal rewrite of 人が足りないから?', options: ['人が足りないので', '人員不足により', '人が少ないから', '人手が足りなくて'], answer: 1, explain: '人員不足により is the compact, formal cause phrase used in reports.' },
        { q: 'Which sentence keeps the だ・である style consistent?', options: ['この計画は妥当だと思います。', 'この計画は妥当です。', 'この計画は妥当だと判断される。', 'この計画は妥当だよね。'], answer: 2, explain: 'The third is consistently plain/formal; と思う, です, and よね shift into personal or polite registers.' },
        { q: 'Which nominalisation is correct for 計画を変更する?', options: ['計画の変更', '変更の計画', '計画が変更', '計画変更する'], answer: 0, explain: '計画を変更する → 計画の変更: the object becomes a の-modifier of the verbal noun.' }
      ]
    },
    {
      id: 'n1-idioms',
      level: 'N1',
      category: 'vocabulary',
      title: 'Nuance, idioms & four-character compounds',
      jp: '慣用句と語感',
      minutes: 12,
      summary: 'Ten expressions that make advanced Japanese sound precise and natural — from 一石二鳥 to 杞憂 and 板挟み.',
      objectives: ['Understand ten N1-level set expressions', 'Use idioms in natural sentence patterns', 'Distinguish near-synonyms like 余儀ない and やむを得ない'],
      blocks: [
        { type: 'p', text: 'At the top level, vocabulary is about nuance and collocation. Idioms compress a situation into an image, and four-character compounds carry a formal, often written flavour. Learn each one with a short scene, not just a translation.' },
        { type: 'table', caption: 'Ten expressions worth owning', headers: ['Expression', 'Romaji', 'Meaning', 'Scene / collocation'], rows: [
          ['一石二鳥', 'isseki nichō', 'killing two birds with one stone', '自転車通勤は健康にも環境にもよく、一石二鳥だ。'],
          ['臨機応変', 'rinki ōhen', 'adapting flexibly to circumstances', '状況に応じて臨機応変に対応する。'],
          ['杞憂', 'kiyū', 'needless worry', '心配していたのは杞憂に終わった。'],
          ['板挟み', 'itabasami', 'caught between two sides', '上司と部下の板挟みになる。'],
          ['折り合い', 'oriai', 'compromise; getting along', '双方が折り合いをつける。'],
          ['踏まえる', 'fumaeru', 'to take into account as a basis', '前回の反省を踏まえて計画を見直す。'],
          ['余儀ない', 'yoginai', 'unavoidable; forced by circumstances', '事情により、方針の変更を余儀なくされた。'],
          ['趣旨', 'shushi', 'gist; purpose; intent', '会の趣旨を参加者に説明する。'],
          ['曖昧', 'aimai', 'ambiguous; vague', '責任を避けるような曖昧な表現は避けたい。'],
          ['顕著', 'kencho', 'remarkable; clearly visible', '学習時間の差が結果に顕著に現れた。']
        ] },
        { type: 'examples', title: 'Idioms doing real work', items: [
          { jp: '自転車通勤は健康にも環境にもよく、一石二鳥だ。', romaji: 'Jitensha tsūkin wa kenkō ni mo kankyō ni mo yoku, isseki nichō da.', en: 'Commuting by bicycle is good for both health and the environment — two birds with one stone.' },
          { jp: '心配していたことは起こらず、杞憂に終わった。', romaji: 'Shinpai shite ita koto wa okorazu, kiyū ni owatta.', en: 'What we had worried about did not happen; it ended as needless worry.' },
          { jp: '部長と現場の間で板挟みになっている。', romaji: 'Buchō to genba no aida de itabasami ni natte iru.', en: 'I am caught between the department head and the frontline staff.' },
          { jp: '双方が譲歩し、ようやく折り合いがついた。', romaji: 'Sōhō ga jōho shi, yōyaku oriai ga tsuita.', en: 'Both sides made concessions and finally reached a compromise.' }
        ] },
        { type: 'tip', title: '余儀ない vs やむを得ない', text: 'Both mean "unavoidable", but they behave differently. 余儀ない almost always appears as 〜を余儀なくされる / 〜を余儀なくさせる — "be forced to do / force someone to do". やむを得ない stands alone as a predicate: 中止もやむを得ない — "cancelling is also unavoidable".' }
      ],
      quiz: [
        { q: 'Which expression means "killing two birds with one stone"?', options: ['臨機応変', '一石二鳥', '板挟み', '杞憂'], answer: 1, explain: '一石二鳥 (isseki nichō) — one stone, two birds.' },
        { q: '部長と部下の間で＿＿になっている。', options: ['杞憂', '折り合い', '板挟み', '趣旨'], answer: 2, explain: '板挟み = caught between two sides. "I am caught between the department head and my subordinates."' },
        { q: 'Which word describes a worry that turned out to be unnecessary?', options: ['杞憂', '顕著', '曖昧', '余儀ない'], answer: 0, explain: '杞憂 (kiyū) = needless worry, often used as 杞憂に終わる — to end in needless worry.' }
      ]
    },
    {
      id: 'n1-formal-listening',
      level: 'N1',
      category: 'listening',
      title: 'Nuance in formal speech & debate',
      jp: 'フォーマルな発言の意図',
      minutes: 14,
      summary: 'Follow a formal proposal, catch the concession and the real request, and decode humble and honorific forms at speed.',
      objectives: ['Follow an extended formal monologue', 'Separate stated concern from proposed action', 'Decode 〜させていただきたく存じます and similar forms'],
      blocks: [
        { type: 'p', text: 'In formal N1 listening, speakers rarely say "no" directly. They acknowledge a concern (〜との懸念も寄せられています), concede its importance (しかし), and then move to a proposal wrapped in humble language. Your job is to track the direction of the argument: concern → principle → concrete next step.' },
        { type: 'passage', title: '制度改正についての説明', jp: '今回の制度改正については、現場の負担が増えるのではないかとの懸念も寄せられています。しかし、長期的な視点に立てば、業務の効率化は避けて通れない課題です。つきましては、来月までに各部署からの意見を取りまとめ、改めてご協議させていただきたく存じます。', romaji: 'Konkai no seido kaisei ni tsuite wa, genba no futan ga fueru no dewa nai ka to no kenen mo yoserarete imasu. Shikashi, chōkiteki na shiten ni tateba, gyōmu no kōritsuka wa sakete tōrenai kadai desu. Tsukimashite wa, raigetsu made ni kaku busho kara no iken o torimatome, aratamete go-kyōgi sasete itadakitaku zonjimasu.', en: 'Regarding this revision of the system, concerns have also been raised that the burden on frontline staff may increase. However, from a long-term perspective, improving operational efficiency is an unavoidable issue. Accordingly, I would like to gather opinions from each department by next month and then consult with you again.' },
        { type: 'table', caption: 'Decoding the formal wrapping', headers: ['As heard', 'Plain equivalent', 'Role in the argument'], rows: [
          ['懸念も寄せられています', '心配する声もあります', 'Acknowledges objections without agreeing with them.'],
          ['長期的な視点に立てば', '長い目で見れば', 'Concession + principle: "if we take the long view".'],
          ['避けて通れない課題', '避けられない問題', 'Strong necessity: an issue that cannot be avoided.'],
          ['つきましては', 'それでは / そこで', 'Formal transition to the proposal.'],
          ['ご協議させていただきたく存じます', 'もう一度相談させてください', 'Humble request to be allowed to consult again.']
        ] },
        { type: 'list', title: 'Follow the argument, not every keigo form', items: ['Mark the topic: 今回の制度改正については.', 'Listen for the concession marker しかし — what follows is the speaker\'s stance.', 'Catch time expressions: 来月までに — a deadline for the next step.', 'Catch action nouns: 意見を取りまとめ、ご協議 — gather opinions, then consult again.'], ordered: true },
        { type: 'tip', title: 'The humble-request formula', text: '〜させていただきたく存じます = "I would like to be permitted to do ~". Break it down: させていただく (humble "be allowed to do") + たく (want to) + 存じます (humble 思います). Once you recognise the frame, you only need to catch the verb before it — here ご協議 (consultation).' }
      ],
      quiz: [
        { q: 'What next step does the speaker propose?', options: ['Cancel the system revision immediately', 'Gather department opinions by next month and consult again', 'Increase the workload for frontline staff', 'Ask each department to vote today'], answer: 1, explain: '来月までに各部署からの意見を取りまとめ、改めてご協議させていただきたく存じます — gather opinions by next month, then consult again.' },
        { q: 'What concern has been raised?', options: ['That the revision may increase the burden on frontline staff', 'That the revision is too expensive', 'That departments will not submit opinions', 'That the efficiency plan is illegal'], answer: 0, explain: '現場の負担が増えるのではないかとの懸念 — concern that the burden on frontline staff may increase.' },
        { q: 'What does 避けて通れない mean?', options: ['Easy to avoid', 'Unavoidable; cannot be sidestepped', 'Already finished', 'Only for managers'], answer: 1, explain: '避けて通れない = cannot avoid and pass by; an issue one cannot sidestep.' }
      ]
    }
  );
})();

/* Core vocabulary samplers for each JLPT level, used by vocabulary and mixed decks. */
(function () {
  'use strict';

  const V = (level, term, kana, romaji, meaning, answers, jp, exRomaji, en) => ({
    level, term, kana, romaji, meaning, answers,
    example: { jp, romaji: exRomaji, en }
  });

  window.JP_VOCAB = [
    /* ---------- N5 ---------- */
    V('N5', '私', 'わたし', 'watashi', 'I; me', ['i', 'me', 'i me', 'myself'], '私は学生です。', 'Watashi wa gakusei desu.', 'I am a student.'),
    V('N5', '学校', 'がっこう', 'gakkō', 'school', ['school'], '学校は駅の近くです。', 'Gakkō wa eki no chikaku desu.', 'The school is near the station.'),
    V('N5', '先生', 'せんせい', 'sensei', 'teacher', ['teacher', 'instructor', 'professor'], '田中先生は日本語の先生です。', 'Tanaka-sensei wa Nihongo no sensei desu.', 'Mr. Tanaka is a Japanese teacher.'),
    V('N5', '友達', 'ともだち', 'tomodachi', 'friend', ['friend', 'companion'], '友達と映画を見ます。', 'Tomodachi to eiga o mimasu.', 'I watch a movie with a friend.'),
    V('N5', '食べる', 'たべる', 'taberu', 'to eat', ['eat', 'to eat'], '朝ご飯を食べます。', 'Asagohan o tabemasu.', 'I eat breakfast.'),
    V('N5', '飲む', 'のむ', 'nomu', 'to drink', ['drink', 'to drink'], '水を飲みます。', 'Mizu o nomimasu.', 'I drink water.'),
    V('N5', '行く', 'いく', 'iku', 'to go', ['go', 'to go'], '日曜日に京都へ行きます。', 'Nichiyōbi ni Kyōto e ikimasu.', 'I will go to Kyoto on Sunday.'),
    V('N5', '見る', 'みる', 'miru', 'to see; to watch', ['see', 'watch', 'to see', 'to watch', 'look'], 'テレビを見ます。', 'Terebi o mimasu.', 'I watch TV.'),
    V('N5', '大きい', 'おおきい', 'ōkii', 'big; large', ['big', 'large'], 'この犬は大きいです。', 'Kono inu wa ōkii desu.', 'This dog is big.'),
    V('N5', '面白い', 'おもしろい', 'omoshiroi', 'interesting; funny', ['interesting', 'funny', 'amusing'], 'この本は面白いです。', 'Kono hon wa omoshiroi desu.', 'This book is interesting.'),
    V('N5', '電車', 'でんしゃ', 'densha', 'train', ['train'], '電車で会社へ行きます。', 'Densha de kaisha e ikimasu.', 'I go to work by train.'),
    V('N5', '毎日', 'まいにち', 'mainichi', 'every day', ['every day', 'everyday', 'daily'], '毎日、日本語を勉強します。', 'Mainichi, Nihongo o benkyō shimasu.', 'I study Japanese every day.'),

    /* ---------- N4 ---------- */
    V('N4', '経験', 'けいけん', 'keiken', 'experience', ['experience'], '海外で働いた経験があります。', 'Kaigai de hataraita keiken ga arimasu.', 'I have experience working abroad.'),
    V('N4', '約束', 'やくそく', 'yakusoku', 'promise; appointment', ['promise', 'appointment', 'engagement', 'date'], '友達と駅で会う約束をしました。', 'Tomodachi to eki de au yakusoku o shimashita.', 'I made plans to meet a friend at the station.'),
    V('N4', '必要', 'ひつよう', 'hitsuyō', 'necessary; need', ['necessary', 'need', 'needed', 'necessity'], '申し込みにはパスポートが必要です。', 'Mōshikomi ni wa pasupōto ga hitsuyō desu.', 'A passport is necessary to apply.'),
    V('N4', '準備', 'じゅんび', 'junbi', 'preparation; to prepare', ['preparation', 'prepare', 'to prepare', 'prep', 'arrangements'], '旅行の準備はもう終わりました。', 'Ryokō no junbi wa mō owarimashita.', 'The trip preparations are already finished.'),
    V('N4', '案内', 'あんない', 'annai', 'guidance; to show around', ['guidance', 'guide', 'to guide', 'to show around', 'information'], '友達が町を案内してくれました。', 'Tomodachi ga machi o annai shite kuremashita.', 'My friend showed me around town.'),
    V('N4', '間に合う', 'まにあう', 'maniau', 'to be in time', ['be in time', 'to be in time', 'make it in time', 'in time', 'be on time'], '走ったので、電車に間に合いました。', 'Hashitta node, densha ni maniaimashita.', 'I ran, so I made it in time for the train.'),
    V('N4', '続ける', 'つづける', 'tsuzukeru', 'to continue', ['continue', 'to continue', 'keep up', 'keep going'], '毎日少しずつ練習を続けています。', 'Mainichi sukoshi zutsu renshū o tsuzukete imasu.', 'I keep practising a little every day.'),
    V('N4', '捨てる', 'すてる', 'suteru', 'to throw away', ['throw away', 'to throw away', 'discard', 'to discard', 'throw out'], 'ごみはここに捨ててください。', 'Gomi wa koko ni sutete kudasai.', 'Please throw away rubbish here.'),
    V('N4', '丁寧', 'ていねい', 'teinei', 'polite; careful', ['polite', 'careful', 'courteous', 'thorough', 'kind'], '店員さんは丁寧に説明してくれました。', 'Ten\'in-san wa teinei ni setsumei shite kuremashita.', 'The clerk explained it to me carefully.'),
    V('N4', '特別', 'とくべつ', 'tokubetsu', 'special', ['special', 'particular', 'exceptional'], '今日は特別な日です。', 'Kyō wa tokubetsu na hi desu.', 'Today is a special day.'),
    V('N4', '途中', 'とちゅう', 'tochū', 'on the way; midway', ['on the way', 'midway', 'halfway', 'in the middle', 'en route'], '学校へ行く途中で雨が降りました。', 'Gakkō e iku tochū de ame ga furimashita.', 'It started raining on the way to school.'),
    V('N4', '最近', 'さいきん', 'saikin', 'recently; lately', ['recently', 'lately', 'nowadays', 'these days'], '最近、早起きしています。', 'Saikin, hayaoki shite imasu.', 'Lately I have been waking up early.'),

    /* ---------- N3 ---------- */
    V('N3', '関係', 'かんけい', 'kankei', 'relationship; connection', ['relationship', 'connection', 'relation', 'relations', 'involvement'], '仕事と健康の関係について考えています。', 'Shigoto to kenkō no kankei ni tsuite kangaete imasu.', 'I am thinking about the relationship between work and health.'),
    V('N3', '影響', 'えいきょう', 'eikyō', 'influence; effect', ['influence', 'effect', 'impact'], '天気が気分に影響を与えます。', 'Tenki ga kibun ni eikyō o ataemasu.', 'Weather affects your mood.'),
    V('N3', '状況', 'じょうきょう', 'jōkyō', 'situation; circumstances', ['situation', 'circumstances', 'conditions', 'state of affairs'], '今の状況を詳しく説明してください。', 'Ima no jōkyō o kuwashiku setsumei shite kudasai.', 'Please explain the current situation in detail.'),
    V('N3', '確認', 'かくにん', 'kakunin', 'confirmation; to confirm', ['confirmation', 'confirm', 'to confirm', 'check', 'verification'], '出発前に持ち物を確認しましょう。', 'Shuppatsu mae ni mochimono o kakunin shimashō.', 'Let\'s check our belongings before leaving.'),
    V('N3', '期待', 'きたい', 'kitai', 'expectation; hope', ['expectation', 'expect', 'hope', 'anticipation', 'to expect'], '新しい選手の活躍が期待されています。', 'Atarashii senshu no katsuyaku ga kitai sarete imasu.', 'Great things are expected from the new player.'),
    V('N3', '解決', 'かいけつ', 'kaiketsu', 'resolution; to solve', ['resolution', 'solve', 'to solve', 'settlement', 'resolve'], '話し合って問題を解決しました。', 'Hanashiatte mondai o kaiketsu shimashita.', 'We talked it over and solved the problem.'),
    V('N3', '我慢', 'がまん', 'gaman', 'patience; endurance', ['patience', 'endurance', 'to endure', 'endure', 'bear', 'tolerance'], '眠かったですが、最後まで我慢しました。', 'Nemukatta desu ga, saigo made gaman shimashita.', 'I was sleepy, but I held on to the end.'),
    V('N3', '意外', 'いがい', 'igai', 'unexpected; surprisingly', ['unexpected', 'surprising', 'surprisingly', 'unexpectedly', 'unforeseen'], '意外に早く着きました。', 'Igai ni hayaku tsukimashita.', 'We arrived surprisingly early.'),
    V('N3', '具体的', 'ぐたいてき', 'gutaiteki', 'concrete; specific', ['concrete', 'specific', 'definite', 'practical'], 'もっと具体的な例を挙げてください。', 'Motto gutaiteki na rei o agete kudasai.', 'Please give a more concrete example.'),
    V('N3', '積極的', 'せっきょくてき', 'sekkyokuteki', 'proactive; positive', ['proactive', 'positive', 'active', 'aggressive', 'enthusiastic'], '彼女は授業で積極的に発言します。', 'Kanojo wa jugyō de sekkyokuteki ni hatsugen shimasu.', 'She speaks up actively in class.'),
    V('N3', '取り組む', 'とりくむ', 'torikumu', 'to tackle; to work on', ['tackle', 'to tackle', 'work on', 'to work on', 'engage in', 'address'], '環境問題に真剣に取り組む必要があります。', 'Kankyō mondai ni shinken ni torikumu hitsuyō ga arimasu.', 'We need to tackle environmental issues seriously.'),
    V('N3', '申し込む', 'もうしこむ', 'mōshikomu', 'to apply; to sign up', ['apply', 'to apply', 'sign up', 'to sign up', 'register', 'to register', 'reserve'], 'インターネットで試験に申し込みました。', 'Intānetto de shiken ni mōshikomimashita.', 'I applied for the exam online.'),

    /* ---------- N2 ---------- */
    V('N2', '貢献', 'こうけん', 'kōken', 'contribution', ['contribution', 'contribute', 'to contribute', 'service'], '地域社会に貢献したいと考えています。', 'Chiiki shakai ni kōken shitai to kangaete imasu.', 'I want to contribute to the local community.'),
    V('N2', '認識', 'にんしき', 'ninshiki', 'recognition; awareness', ['recognition', 'awareness', 'understanding', 'perception', 'recognize'], '問題の深刻さを十分に認識していませんでした。', 'Mondai no shinkokusa o jūbun ni ninshiki shite imasen deshita.', 'We were not fully aware of how serious the problem was.'),
    V('N2', '把握', 'はあく', 'haaku', 'grasp; understanding', ['grasp', 'understanding', 'to grasp', 'comprehend', 'grip'], 'まず現状を正確に把握することが大切です。', 'Mazu genjō o seikaku ni haaku suru koto ga taisetsu desu.', 'First, it is important to grasp the current situation accurately.'),
    V('N2', '対応', 'たいおう', 'taiō', 'response; to deal with', ['response', 'respond', 'to respond', 'deal with', 'to deal with', 'handle', 'support'], 'お問い合わせには二十四時間以内に対応します。', 'Otoiawase ni wa nijūyo-jikan inai ni taiō shimasu.', 'We respond to inquiries within 24 hours.'),
    V('N2', '傾向', 'けいこう', 'keikō', 'tendency; trend', ['tendency', 'trend', 'inclination', 'leaning'], '若い世代ほど動画から情報を得る傾向がある。', 'Wakai sedai hodo dōga kara jōhō o eru keikō ga aru.', 'Younger generations tend to get information from video.'),
    V('N2', '促進', 'そくしん', 'sokushin', 'promotion; to promote', ['promotion', 'promote', 'to promote', 'facilitation', 'encourage'], '交流を促進するためのイベントを開きます。', 'Kōryū o sokushin suru tame no ibento o hirakimasu.', 'We will hold an event to promote exchange.'),
    V('N2', '維持', 'いじ', 'iji', 'maintenance; to maintain', ['maintenance', 'maintain', 'to maintain', 'preservation', 'keep up', 'keep'], '健康を維持するには睡眠が欠かせません。', 'Kenkō o iji suru ni wa suimin ga kakasemasen.', 'Sleep is essential for maintaining health.'),
    V('N2', '充実', 'じゅうじつ', 'jūjitsu', 'fulfilment; substantial', ['fulfillment', 'fulfilment', 'fulfilling', 'substantial', 'enrichment', 'full', 'productive'], '留学生活はとても充実しています。', 'Ryūgakusei katsu wa totemo jūjitsu shite imasu.', 'My life studying abroad is very fulfilling.'),
    V('N2', '妥当', 'だとう', 'datō', 'appropriate; valid', ['appropriate', 'valid', 'reasonable', 'proper', 'suitable', 'fair'], 'その判断は妥当だと思います。', 'Sono handan wa datō da to omoimasu.', 'I think that judgment is reasonable.'),
    V('N2', '著しい', 'いちじるしい', 'ichijirushii', 'remarkable; marked', ['remarkable', 'marked', 'striking', 'significant', 'notable', 'considerable'], 'この地域では人口の増加が著しい。', 'Kono chiiki de wa jinkō no zōka ga ichijirushii.', 'Population growth is remarkable in this area.'),
    V('N2', '伴う', 'ともなう', 'tomonau', 'to accompany; to involve', ['accompany', 'to accompany', 'involve', 'to involve', 'be accompanied by', 'come with'], '改革には痛みが伴います。', 'Kaikaku ni wa itami ga tomonaimasu.', 'Reform involves pain.'),
    V('N2', '基づく', 'もとづく', 'motozuku', 'to be based on', ['be based on', 'based on', 'base on', 'to be based on', 'found on', 'rest on'], '事実に基づいて書かれた小説です。', 'Jijitsu ni motozuite kakareta shōsetsu desu.', 'It is a novel written based on facts.'),

    /* ---------- N1 ---------- */
    V('N1', '曖昧', 'あいまい', 'aimai', 'ambiguous; vague', ['ambiguous', 'vague', 'unclear', 'obscure', 'equivocal'], '曖昧な返事では、相手に意図が伝わらない。', 'Aimai na henji de wa, aite ni ito ga tsutawaranai.', 'With a vague answer, your intent will not get across.'),
    V('N1', '顕著', 'けんちょ', 'kencho', 'remarkable; conspicuous', ['remarkable', 'conspicuous', 'marked', 'striking', 'notable', 'obvious'], '改善の効果は数字にも顕著に現れている。', 'Kaizen no kōka wa sūji ni mo kencho ni arawarete iru.', 'The effects of the improvements show clearly in the numbers too.'),
    V('N1', '遂行', 'すいこう', 'suikō', 'execution; carrying out', ['execution', 'carry out', 'carrying out', 'accomplishment', 'fulfillment', 'completion'], '与えられた任務を遂行する責任がある。', 'Ataerareta ninmu o suikō suru sekinin ga aru.', 'We have a responsibility to carry out the assigned mission.'),
    V('N1', '配慮', 'はいりょ', 'hairyo', 'consideration; concern', ['consideration', 'concern', 'thoughtfulness', 'care', 'regard'], '周囲への配慮を欠いた発言が批判された。', 'Shūi e no hairyo o kaita hatsugen ga hihan sareta.', 'The remark, lacking consideration for those around, drew criticism.'),
    V('N1', '懸念', 'けねん', 'kenen', 'concern; worry', ['concern', 'worry', 'apprehension', 'fear', 'anxiety'], '人手不足が深刻化することを懸念している。', 'Hito-de-busoku ga shinkokuka suru koto o kenen shite iru.', 'We are concerned that the labour shortage will worsen.'),
    V('N1', '踏まえる', 'ふまえる', 'fumaeru', 'to be based on; to take into account', ['be based on', 'based on', 'take into account', 'to take into account', 'in light of', 'built on', 'grounded in'], '調査結果を踏まえて、方針を決定する。', 'Chōsa kekka o fumaete, hōshin o kettei suru.', 'We will decide our policy based on the survey results.'),
    V('N1', '余儀ない', 'よぎない', 'yoginai', 'unavoidable; forced', ['unavoidable', 'forced', 'inevitable', 'no choice', 'cannot be helped'], '事情により、計画の変更を余儀なくされた。', 'Jijō ni yori, keikaku no henkō o yoginaku sareta.', 'Due to circumstances, we were forced to change the plan.'),
    V('N1', 'やむを得ない', 'やむをえない', 'yamu o enai', 'unavoidable; cannot be helped', ['unavoidable', 'cannot be helped', 'cannot be avoided', 'inevitable', 'no choice', 'necessary'], '悪天候のため、中止もやむを得ないだろう。', 'Akutenkō no tame, chūshi mo yamu o enai darō.', 'Given the bad weather, cancelling may be unavoidable.'),
    V('N1', '甚だしい', 'はなはだしい', 'hanahadashii', 'extreme; gross; severe', ['extreme', 'gross', 'severe', 'serious', 'flagrant', 'glaring', 'terrible'], '事実と異なる報道は、誤解を招くも甚だしい。', 'Jijitsu to kotonaru hōdō wa, gokai o maneku mo hanahadashii.', 'Reporting that differs from the facts is extremely misleading.'),
    V('N1', '巧妙', 'こうみょう', 'kōmyō', 'clever; ingenious; cunning', ['clever', 'ingenious', 'cunning', 'skillful', 'skilful', 'crafty', 'elaborate'], '巧妙に仕組まれた詐欺に注意が必要だ。', 'Kōmyō ni shikumareta sagi ni chūi ga hitsuyō da.', 'We need to watch out for skilfully orchestrated fraud.'),
    V('N1', '緻密', 'ちみつ', 'chimitsu', 'precise; intricate; meticulous', ['precise', 'intricate', 'meticulous', 'detailed', 'elaborate', 'fine'], '緻密に計算された構造は、地震にも耐えた。', 'Chimitsu ni keisan sareta kōzō wa, jishin ni mo taeta.', 'The meticulously calculated structure withstood the earthquake too.'),
    V('N1', '趣旨', 'しゅし', 'shushi', 'gist; purpose; intent', ['gist', 'purpose', 'intent', 'point', 'aim', 'meaning', 'outline'], 'ご趣旨は承知いたしました。', 'Go-shushi wa shōchi itashimashita.', 'I understand what you intend.')
  ];
})();

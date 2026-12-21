/* Kana reference data: hiragana and katakana, with romaji and examples. */
(function () {
  'use strict';

  const cell = (k, r, ex, extra) => ({ k, r, ex: ex || null, ...(extra || {}) });
  const ex = (word, romaji, meaning) => [word, romaji, meaning];
  const none = null;

  const HIRAGANA = {
    id: 'hiragana',
    name: 'Hiragana',
    jp: 'ひらがな',
    tagline: 'The rounded script that holds Japanese together.',
    description:
      'Hiragana shows how words sound. Learn the 46 basic characters first. Then try the marks in が, the small ゃ in きゃ and the pause in きって. Tap one beat for きゃ and three for きって.',
    char: 'あ',
    color: '#C4472D',
    sections: [
      {
        id: 'basic',
        title: 'Basic sounds',
        jp: '清音 · seion',
        description: 'The 46 core characters, arranged in the traditional gojūon (five-sound) rows. Read each row left to right.',
        cols: 5,
        rows: [
          { label: 'あ', cells: [cell('あ', 'a', ex('あめ', 'ame', 'rain')), cell('い', 'i', ex('いぬ', 'inu', 'dog')), cell('う', 'u', ex('うみ', 'umi', 'sea')), cell('え', 'e', ex('えき', 'eki', 'station')), cell('お', 'o', ex('おちゃ', 'ocha', 'tea'))] },
          { label: 'か', cells: [cell('か', 'ka', ex('かさ', 'kasa', 'umbrella')), cell('き', 'ki', ex('きのこ', 'kinoko', 'mushroom')), cell('く', 'ku', ex('くるま', 'kuruma', 'car')), cell('け', 'ke', ex('けさ', 'kesa', 'this morning')), cell('こ', 'ko', ex('こえ', 'koe', 'voice'))] },
          { label: 'さ', cells: [cell('さ', 'sa', ex('さかな', 'sakana', 'fish')), cell('し', 'shi', ex('しごと', 'shigoto', 'work'), { note: 'Pronounced "shi", not "si".' }), cell('す', 'su', ex('すし', 'sushi', 'sushi')), cell('せ', 'se', ex('せんせい', 'sensei', 'teacher')), cell('そ', 'so', ex('そら', 'sora', 'sky'))] },
          { label: 'た', cells: [cell('た', 'ta', ex('たまご', 'tamago', 'egg')), cell('ち', 'chi', ex('ちず', 'chizu', 'map'), { note: 'Pronounced "chi", not "ti".' }), cell('つ', 'tsu', ex('つき', 'tsuki', 'moon'), { note: 'Pronounced "tsu", not "tu".' }), cell('て', 'te', ex('てがみ', 'tegami', 'letter')), cell('と', 'to', ex('とり', 'tori', 'bird'))] },
          { label: 'な', cells: [cell('な', 'na', ex('なつ', 'natsu', 'summer')), cell('に', 'ni', ex('にほん', 'nihon', 'Japan')), cell('ぬ', 'nu', ex('ぬの', 'nuno', 'cloth')), cell('ね', 'ne', ex('ねこ', 'neko', 'cat')), cell('の', 'no', ex('のり', 'nori', 'seaweed'))] },
          { label: 'は', cells: [cell('は', 'ha', ex('はな', 'hana', 'flower'), { note: 'As a particle, は is pronounced "wa".' }), cell('ひ', 'hi', ex('ひと', 'hito', 'person')), cell('ふ', 'fu', ex('ふね', 'fune', 'ship'), { note: 'A soft sound between "fu" and "hu".' }), cell('へ', 'he', ex('へや', 'heya', 'room'), { note: 'As a particle, へ is pronounced "e".' }), cell('ほ', 'ho', ex('ほし', 'hoshi', 'star'))] },
          { label: 'ま', cells: [cell('ま', 'ma', ex('まど', 'mado', 'window')), cell('み', 'mi', ex('みず', 'mizu', 'water')), cell('む', 'mu', ex('むし', 'mushi', 'insect')), cell('め', 'me', ex('めがね', 'megane', 'glasses')), cell('も', 'mo', ex('もり', 'mori', 'forest'))] },
          { label: 'や', cells: [cell('や', 'ya', ex('やま', 'yama', 'mountain')), cell('ゆ', 'yu', ex('ゆき', 'yuki', 'snow')), cell('よ', 'yo', ex('よる', 'yoru', 'night'))] },
          { label: 'ら', cells: [cell('ら', 'ra', ex('らく', 'raku', 'ease')), cell('り', 'ri', ex('りんご', 'ringo', 'apple')), cell('る', 'ru', ex('るす', 'rusu', 'absence')), cell('れ', 're', ex('れきし', 'rekishi', 'history')), cell('ろ', 'ro', ex('ろく', 'roku', 'six'))] },
          { label: 'わ', cells: [cell('わ', 'wa', ex('わに', 'wani', 'crocodile')), cell('を', 'wo', ex('ほんを よむ', 'hon o yomu', 'read a book'), { note: 'Pronounced "o"; used only as the object particle.' })] },
          { label: 'ん', cells: [cell('ん', 'n', ex('ほん', 'hon', 'book'), { note: 'A syllabic consonant — it has no vowel of its own.' })] }
        ]
      },
      {
        id: 'voiced',
        title: 'Voiced & semi-voiced',
        jp: '濁音・半濁音 · dakuon · handakuon',
        description: 'Two small marks change the sound: ゛ (dakuten) voices it, while ゜ (handakuten) turns the h-row into a p-row.',
        cols: 5,
        rows: [
          { label: 'が', cells: [cell('が', 'ga', ex('がっこう', 'gakkō', 'school')), cell('ぎ', 'gi', ex('ぎんこう', 'ginkō', 'bank')), cell('ぐ', 'gu', ex('ぐんぐん', 'gungun', 'steadily')), cell('げ', 'ge', ex('げんき', 'genki', 'healthy')), cell('ご', 'go', ex('ごはん', 'gohan', 'rice; meal'))] },
          { label: 'ざ', cells: [cell('ざ', 'za', ex('ざっし', 'zasshi', 'magazine')), cell('じ', 'ji', ex('じかん', 'jikan', 'time')), cell('ず', 'zu', ex('みず', 'mizu', 'water')), cell('ぜ', 'ze', ex('ぜんぶ', 'zenbu', 'all')), cell('ぞ', 'zo', ex('ぞう', 'zō', 'elephant'))] },
          { label: 'だ', cells: [cell('だ', 'da', ex('だいがく', 'daigaku', 'university')), cell('ぢ', 'ji', ex('ちぢむ', 'chijimu', 'to shrink'), { note: 'Rare; pronounced like じ.' }), cell('づ', 'zu', ex('つづく', 'tsuzuku', 'to continue'), { note: 'Rare; pronounced like ず.' }), cell('で', 'de', ex('でんしゃ', 'densha', 'train')), cell('ど', 'do', ex('どうぶつ', 'dōbutsu', 'animal'))] },
          { label: 'ば', cells: [cell('ば', 'ba', ex('ばしょ', 'basho', 'place')), cell('び', 'bi', ex('びょういん', 'byōin', 'hospital')), cell('ぶ', 'bu', ex('ぶんか', 'bunka', 'culture')), cell('べ', 'be', ex('べんきょう', 'benkyō', 'study')), cell('ぼ', 'bo', ex('ぼうし', 'bōshi', 'hat'))] },
          { label: 'ぱ', cells: [cell('ぱ', 'pa', ex('ぱん', 'pan', 'bread')), cell('ぴ', 'pi', ex('ぴあの', 'piano', 'piano')), cell('ぷ', 'pu', ex('ぷれぜんと', 'purezento', 'present')), cell('ぺ', 'pe', ex('ぺん', 'pen', 'pen')), cell('ぽ', 'po', ex('ぽけっと', 'poketto', 'pocket'))] }
        ]
      },
      {
        id: 'yoon',
        title: 'Contracted sounds',
        jp: '拗音 · yōon',
        description: 'Add a small ゃ, ゅ, or ょ to an い-row kana and the two sounds blend into one beat.',
        cols: 3,
        rows: [
          { label: 'き', cells: [cell('きゃ', 'kya', ex('きゃく', 'kyaku', 'guest')), cell('きゅ', 'kyu', ex('きゅうり', 'kyūri', 'cucumber')), cell('きょ', 'kyo', ex('きょう', 'kyō', 'today'))] },
          { label: 'し', cells: [cell('しゃ', 'sha', ex('しゃしん', 'shashin', 'photograph')), cell('しゅ', 'shu', ex('しゅくだい', 'shukudai', 'homework')), cell('しょ', 'sho', ex('しょくどう', 'shokudō', 'cafeteria'))] },
          { label: 'ち', cells: [cell('ちゃ', 'cha', ex('おちゃ', 'ocha', 'tea')), cell('ちゅ', 'chu', ex('ちゅうごく', 'Chūgoku', 'China')), cell('ちょ', 'cho', ex('ちょっと', 'chotto', 'a little'))] },
          { label: 'に', cells: [cell('にゃ', 'nya', ex('にゃんこ', 'nyanko', 'kitty'), { note: 'にゃんこ is playful, everyday Japanese.' }), cell('にゅ', 'nyu', ex('にゅうがく', 'nyūgaku', 'school entrance')), cell('にょ', 'nyo', none)] },
          { label: 'ひ', cells: [cell('ひゃ', 'hya', ex('ひゃく', 'hyaku', 'hundred')), cell('ひゅ', 'hyu', none), cell('ひょ', 'hyo', ex('ひょうじょう', 'hyōjō', 'expression'))] },
          { label: 'み', cells: [cell('みゃ', 'mya', ex('みゃく', 'myaku', 'pulse')), cell('みゅ', 'myu', none), cell('みょ', 'myo', ex('みょうじ', 'myōji', 'surname'))] },
          { label: 'り', cells: [cell('りゃ', 'rya', ex('りゃくご', 'ryakugo', 'abbreviation')), cell('りゅ', 'ryu', ex('りゅうがく', 'ryūgaku', 'study abroad')), cell('りょ', 'ryo', ex('りょこう', 'ryokō', 'travel'))] },
          { label: 'ぎ', cells: [cell('ぎゃ', 'gya', ex('ぎゃく', 'gyaku', 'reverse')), cell('ぎゅ', 'gyu', ex('ぎゅうにゅう', 'gyūnyū', 'milk')), cell('ぎょ', 'gyo', ex('ぎょうざ', 'gyōza', 'dumplings'))] },
          { label: 'じ', cells: [cell('じゃ', 'ja', ex('じゃあ', 'jā', 'well then')), cell('じゅ', 'ju', ex('じゅぎょう', 'jugyō', 'class')), cell('じょ', 'jo', ex('じょせい', 'josei', 'woman'))] },
          { label: 'び', cells: [cell('びゃ', 'bya', none), cell('びゅ', 'byu', none), cell('びょ', 'byo', ex('びょういん', 'byōin', 'hospital'))] },
          { label: 'ぴ', cells: [cell('ぴゃ', 'pya', none), cell('ぴゅ', 'pyu', none), cell('ぴょ', 'pyo', ex('ぴょんぴょん', 'pyonpyon', 'hopping'))] }
        ]
      }
    ]
  };

  const KATAKANA = {
    id: 'katakana',
    name: 'Katakana',
    jp: 'カタカナ',
    tagline: 'The angular script for loanwords, names, and emphasis.',
    description:
      'Katakana covers the same sounds as hiragana but does a different job: it writes foreign loanwords, overseas names, sound effects, and emphasis. Its straight, angular strokes make it easy to recognise once you know the lookalike pairs.',
    char: 'ア',
    color: '#2D4356',
    sections: [
      {
        id: 'basic',
        title: 'Basic sounds',
        jp: '清音 · seion',
        description: 'The 46 core katakana. Many are simplified pieces of the matching hiragana — look for the shared shape.',
        cols: 5,
        rows: [
          { label: 'ア', cells: [cell('ア', 'a', ex('アイス', 'aisu', 'ice cream')), cell('イ', 'i', ex('イタリア', 'Itaria', 'Italy')), cell('ウ', 'u', ex('ウール', 'ūru', 'wool')), cell('エ', 'e', ex('エレベーター', 'erebētā', 'elevator')), cell('オ', 'o', ex('オレンジ', 'orenji', 'orange'))] },
          { label: 'カ', cells: [cell('カ', 'ka', ex('カメラ', 'kamera', 'camera')), cell('キ', 'ki', ex('キウイ', 'kiui', 'kiwi')), cell('ク', 'ku', ex('クラス', 'kurasu', 'class')), cell('ケ', 'ke', ex('ケーキ', 'kēki', 'cake')), cell('コ', 'ko', ex('コーヒー', 'kōhī', 'coffee'))] },
          { label: 'サ', cells: [cell('サ', 'sa', ex('サラダ', 'sarada', 'salad')), cell('シ', 'shi', ex('シャツ', 'shatsu', 'shirt'), { note: 'Pronounced "shi". The strokes lean like "shi" in a smiling face.' }), cell('ス', 'su', ex('スープ', 'sūpu', 'soup')), cell('セ', 'se', ex('セーター', 'sētā', 'sweater')), cell('ソ', 'so', ex('ソファ', 'sofa', 'sofa'), { note: 'One long stroke down; the short stroke sits top-right.' })] },
          { label: 'タ', cells: [cell('タ', 'ta', ex('タクシー', 'takushī', 'taxi')), cell('チ', 'chi', ex('チーズ', 'chīzu', 'cheese'), { note: 'Pronounced "chi", not "ti".' }), cell('ツ', 'tsu', ex('ツアー', 'tsuā', 'tour'), { note: 'Two strokes across the top; the long stroke sweeps down-left.' }), cell('テ', 'te', ex('テーブル', 'tēburu', 'table')), cell('ト', 'to', ex('トマト', 'tomato', 'tomato'))] },
          { label: 'ナ', cells: [cell('ナ', 'na', ex('ナイフ', 'naifu', 'knife')), cell('ニ', 'ni', ex('ニュース', 'nyūsu', 'news')), cell('ヌ', 'nu', ex('ヌードル', 'nūdoru', 'noodle')), cell('ネ', 'ne', ex('ネクタイ', 'nekutai', 'necktie')), cell('ノ', 'no', ex('ノート', 'nōto', 'notebook'))] },
          { label: 'ハ', cells: [cell('ハ', 'ha', ex('ハート', 'hāto', 'heart')), cell('ヒ', 'hi', ex('ヒーター', 'hītā', 'heater')), cell('フ', 'fu', ex('フルーツ', 'furūtsu', 'fruit'), { note: 'A soft "fu" between fu and hu.' }), cell('ヘ', 'he', ex('ヘリコプター', 'herikoputā', 'helicopter')), cell('ホ', 'ho', ex('ホテル', 'hoteru', 'hotel'))] },
          { label: 'マ', cells: [cell('マ', 'ma', ex('マンガ', 'manga', 'comics')), cell('ミ', 'mi', ex('ミルク', 'miruku', 'milk')), cell('ム', 'mu', ex('ムード', 'mūdo', 'mood')), cell('メ', 'me', ex('メニュー', 'menyū', 'menu')), cell('モ', 'mo', ex('モデル', 'moderu', 'model'))] },
          { label: 'ヤ', cells: [cell('ヤ', 'ya', ex('ヤード', 'yādo', 'yard')), cell('ユ', 'yu', ex('ユーモア', 'yūmoa', 'humour')), cell('ヨ', 'yo', ex('ヨガ', 'yoga', 'yoga'))] },
          { label: 'ラ', cells: [cell('ラ', 'ra', ex('ラジオ', 'rajio', 'radio')), cell('リ', 'ri', ex('リスト', 'risuto', 'list')), cell('ル', 'ru', ex('ルール', 'rūru', 'rule')), cell('レ', 're', ex('レストラン', 'resutoran', 'restaurant')), cell('ロ', 'ro', ex('ロボット', 'robotto', 'robot'))] },
          { label: 'ワ', cells: [cell('ワ', 'wa', ex('ワイン', 'wain', 'wine')), cell('ヲ', 'wo', none, { note: 'Rarely used in modern katakana; pronounced "o".' })] },
          { label: 'ン', cells: [cell('ン', 'n', ex('パン', 'pan', 'bread'), { note: 'One short stroke down-left and one longer stroke rising right — unlike ソ.' })] }
        ]
      },
      {
        id: 'voiced',
        title: 'Voiced & semi-voiced',
        jp: '濁音・半濁音 · dakuon · handakuon',
        description: 'The same ゛ and ゜ marks from hiragana work here on the katakana rows.',
        cols: 5,
        rows: [
          { label: 'ガ', cells: [cell('ガ', 'ga', ex('ガス', 'gasu', 'gas')), cell('ギ', 'gi', ex('ギター', 'gitā', 'guitar')), cell('グ', 'gu', ex('グループ', 'gurūpu', 'group')), cell('ゲ', 'ge', ex('ゲーム', 'gēmu', 'game')), cell('ゴ', 'go', ex('ゴール', 'gōru', 'goal'))] },
          { label: 'ザ', cells: [cell('ザ', 'za', ex('デザイン', 'dezain', 'design')), cell('ジ', 'ji', ex('ジュース', 'jūsu', 'juice')), cell('ズ', 'zu', ex('サイズ', 'saizu', 'size')), cell('ゼ', 'ze', ex('ゼロ', 'zero', 'zero')), cell('ゾ', 'zo', ex('ゾーン', 'zōn', 'zone'))] },
          { label: 'ダ', cells: [cell('ダ', 'da', ex('ダンス', 'dansu', 'dance')), cell('ヂ', 'ji', none, { note: 'Extremely rare; pronounced like ジ.' }), cell('ヅ', 'zu', none, { note: 'Extremely rare; pronounced like ズ.' }), cell('デ', 'de', ex('デート', 'dēto', 'date')), cell('ド', 'do', ex('ドア', 'doa', 'door'))] },
          { label: 'バ', cells: [cell('バ', 'ba', ex('バス', 'basu', 'bus')), cell('ビ', 'bi', ex('ビル', 'biru', 'building')), cell('ブ', 'bu', ex('ブラシ', 'burashi', 'brush')), cell('ベ', 'be', ex('ベッド', 'beddo', 'bed')), cell('ボ', 'bo', ex('ボール', 'bōru', 'ball'))] },
          { label: 'パ', cells: [cell('パ', 'pa', ex('パン', 'pan', 'bread')), cell('ピ', 'pi', ex('ピアノ', 'piano', 'piano')), cell('プ', 'pu', ex('プール', 'pūru', 'pool')), cell('ペ', 'pe', ex('ペン', 'pen', 'pen')), cell('ポ', 'po', ex('ポスト', 'posuto', 'postbox'))] }
        ]
      },
      {
        id: 'yoon',
        title: 'Contracted sounds',
        jp: '拗音 · yōon',
        description: 'An い-row katakana plus a small ャ, ュ, or ョ. These appear often inside loanwords.',
        cols: 3,
        rows: [
          { label: 'キ', cells: [cell('キャ', 'kya', ex('キャベツ', 'kyabetsu', 'cabbage')), cell('キュ', 'kyu', ex('キュウリ', 'kyūri', 'cucumber')), cell('キョ', 'kyo', ex('キョウト', 'Kyōto', 'Kyoto'))] },
          { label: 'シ', cells: [cell('シャ', 'sha', ex('シャツ', 'shatsu', 'shirt')), cell('シュ', 'shu', ex('シュークリーム', 'shūkurīmu', 'cream puff')), cell('ショ', 'sho', ex('ショッピング', 'shoppingu', 'shopping'))] },
          { label: 'チ', cells: [cell('チャ', 'cha', ex('チャンス', 'chansu', 'chance')), cell('チュ', 'chu', ex('チューブ', 'chūbu', 'tube')), cell('チョ', 'cho', ex('チョコレート', 'chokorēto', 'chocolate'))] },
          { label: 'ニ', cells: [cell('ニャ', 'nya', none), cell('ニュ', 'nyu', ex('ニュース', 'nyūsu', 'news')), cell('ニョ', 'nyo', none)] },
          { label: 'ヒ', cells: [cell('ヒャ', 'hya', none), cell('ヒュ', 'hyu', ex('ヒューマン', 'hyūman', 'human')), cell('ヒョ', 'hyo', ex('ヒョウ', 'hyō', 'leopard'))] },
          { label: 'ミ', cells: [cell('ミャ', 'mya', ex('ミャンマー', 'Myanmā', 'Myanmar')), cell('ミュ', 'myu', ex('ミュージック', 'myūjikku', 'music')), cell('ミョ', 'myo', none)] },
          { label: 'リ', cells: [cell('リャ', 'rya', none), cell('リュ', 'ryu', ex('リュック', 'ryukku', 'backpack')), cell('リョ', 'ryo', none)] },
          { label: 'ギ', cells: [cell('ギャ', 'gya', ex('ギャラリー', 'gyararī', 'gallery')), cell('ギュ', 'gyu', none), cell('ギョ', 'gyo', ex('ギョーザ', 'gyōza', 'dumplings'))] },
          { label: 'ジ', cells: [cell('ジャ', 'ja', ex('ジャズ', 'jazu', 'jazz')), cell('ジュ', 'ju', ex('ジュース', 'jūsu', 'juice')), cell('ジョ', 'jo', ex('ジョギング', 'jogingu', 'jogging'))] },
          { label: 'ビ', cells: [cell('ビャ', 'bya', none), cell('ビュ', 'byu', ex('ビュッフェ', 'byuffe', 'buffet')), cell('ビョ', 'byo', none)] },
          { label: 'ピ', cells: [cell('ピャ', 'pya', none), cell('ピュ', 'pyu', ex('ピュア', 'pyua', 'pure')), cell('ピョ', 'pyo', none)] }
        ]
      }
    ]
  };

  window.JP_KANA = { hiragana: HIRAGANA, katakana: KATAKANA };
})();

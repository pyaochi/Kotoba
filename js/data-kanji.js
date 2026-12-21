/* Curated core kanji sets by JLPT level. Not an official exhaustive list. */
(function () {
  'use strict';

  const K = (char, level, on, kun, meaning, answers, word, kana, romaji, en) => ({
    char, level,
    on: on.map(([k, r]) => ({ k, r })),
    kun: kun.map(([k, r]) => ({ k, r })),
    meaning, answers,
    example: { word, kana, romaji, en }
  });

  const KANJI = [
    /* ---------- N5 · 24 characters ---------- */
    K('日', 'N5', [['ニチ', 'nichi'], ['ジツ', 'jitsu']], [['ひ', 'hi'], ['か', 'ka']], 'day; sun', ['day', 'sun'], '日本', 'にほん', 'nihon', 'Japan'),
    K('月', 'N5', [['ゲツ', 'getsu'], ['ガツ', 'gatsu']], [['つき', 'tsuki']], 'month; moon', ['month', 'moon'], '月曜日', 'げつようび', 'getsuyōbi', 'Monday'),
    K('火', 'N5', [['カ', 'ka']], [['ひ', 'hi']], 'fire', ['fire'], '火曜日', 'かようび', 'kayōbi', 'Tuesday'),
    K('水', 'N5', [['スイ', 'sui']], [['みず', 'mizu']], 'water', ['water'], '水曜日', 'すいようび', 'suiyōbi', 'Wednesday'),
    K('木', 'N5', [['モク', 'moku'], ['ボク', 'boku']], [['き', 'ki']], 'tree; wood', ['tree', 'wood'], '木曜日', 'もくようび', 'mokuyōbi', 'Thursday'),
    K('金', 'N5', [['キン', 'kin']], [['かね', 'kane']], 'gold; money', ['gold', 'money'], 'お金', 'おかね', 'okane', 'money'),
    K('土', 'N5', [['ド', 'do'], ['ト', 'to']], [['つち', 'tsuchi']], 'earth; soil', ['earth', 'soil', 'ground'], '土曜日', 'どようび', 'doyōbi', 'Saturday'),
    K('一', 'N5', [['イチ', 'ichi']], [['ひと', 'hito']], 'one', ['one'], '一つ', 'ひとつ', 'hitotsu', 'one (thing)'),
    K('二', 'N5', [['ニ', 'ni']], [['ふた', 'futa']], 'two', ['two'], '二つ', 'ふたつ', 'futatsu', 'two (things)'),
    K('三', 'N5', [['サン', 'san']], [['み', 'mi']], 'three', ['three'], '三つ', 'みっつ', 'mittsu', 'three (things)'),
    K('四', 'N5', [['シ', 'shi']], [['よん', 'yon'], ['よ', 'yo']], 'four', ['four'], '四月', 'しがつ', 'shigatsu', 'April'),
    K('五', 'N5', [['ゴ', 'go']], [['いつ', 'itsu']], 'five', ['five'], '五つ', 'いつつ', 'itsutsu', 'five (things)'),
    K('六', 'N5', [['ロク', 'roku']], [['む', 'mu']], 'six', ['six'], '六つ', 'むっつ', 'muttsu', 'six (things)'),
    K('七', 'N5', [['シチ', 'shichi']], [['なな', 'nana']], 'seven', ['seven'], '七月', 'しちがつ', 'shichigatsu', 'July'),
    K('八', 'N5', [['ハチ', 'hachi']], [['や', 'ya']], 'eight', ['eight'], '八つ', 'やっつ', 'yattsu', 'eight (things)'),
    K('九', 'N5', [['キュウ', 'kyū'], ['ク', 'ku']], [['ここの', 'kokono']], 'nine', ['nine'], '九つ', 'ここのつ', 'kokonotsu', 'nine (things)'),
    K('十', 'N5', [['ジュウ', 'jū']], [['とお', 'tō']], 'ten', ['ten'], '十日', 'とおか', 'tōka', 'the tenth day'),
    K('人', 'N5', [['ジン', 'jin'], ['ニン', 'nin']], [['ひと', 'hito']], 'person', ['person', 'people', 'human'], '日本人', 'にほんじん', 'nihonjin', 'Japanese person'),
    K('大', 'N5', [['ダイ', 'dai'], ['タイ', 'tai']], [['おお', 'ō']], 'big; large', ['big', 'large'], '大学', 'だいがく', 'daigaku', 'university'),
    K('小', 'N5', [['ショウ', 'shō']], [['ちい', 'chii']], 'small', ['small', 'little'], '小学校', 'しょうがっこう', 'shōgakkō', 'elementary school'),
    K('山', 'N5', [['サン', 'san']], [['やま', 'yama']], 'mountain', ['mountain'], '富士山', 'ふじさん', 'Fujisan', 'Mount Fuji'),
    K('川', 'N5', [['セン', 'sen']], [['かわ', 'kawa']], 'river', ['river'], '川', 'かわ', 'kawa', 'river'),
    K('天', 'N5', [['テン', 'ten']], [['あま', 'ama']], 'heaven; sky', ['heaven', 'sky'], '天気', 'てんき', 'tenki', 'weather'),
    K('気', 'N5', [['キ', 'ki'], ['ケ', 'ke']], [], 'spirit; energy', ['spirit', 'mind', 'energy', 'air', 'mood', 'feeling'], '元気', 'げんき', 'genki', 'healthy; energetic'),

    /* ---------- N4 · 16 characters ---------- */
    K('会', 'N4', [['カイ', 'kai']], [['あ', 'a']], 'to meet; meeting', ['meet', 'to meet', 'meeting', 'association'], '会う', 'あう', 'au', 'to meet'),
    K('同', 'N4', [['ドウ', 'dō']], [['おな', 'ona']], 'same', ['same'], '同じ', 'おなじ', 'onaji', 'same'),
    K('事', 'N4', [['ジ', 'ji']], [['こと', 'koto']], 'thing; matter', ['thing', 'matter', 'affair', 'fact'], '仕事', 'しごと', 'shigoto', 'work; job'),
    K('自', 'N4', [['ジ', 'ji'], ['シ', 'shi']], [['みずか', 'mizuka']], 'oneself; self', ['self', 'oneself'], '自分', 'じぶん', 'jibun', 'oneself'),
    K('社', 'N4', [['シャ', 'sha']], [['やしろ', 'yashiro']], 'company; shrine', ['company', 'shrine', 'society', 'firm'], '会社', 'かいしゃ', 'kaisha', 'company'),
    K('発', 'N4', [['ハツ', 'hatsu']], [['た', 'ta']], 'departure; to emit', ['departure', 'emit', 'to emit', 'start', 'discharge'], '出発', 'しゅっぱつ', 'shuppatsu', 'departure'),
    K('者', 'N4', [['シャ', 'sha']], [['もの', 'mono']], 'person', ['person', 'someone'], '医者', 'いしゃ', 'isha', 'doctor'),
    K('地', 'N4', [['チ', 'chi'], ['ジ', 'ji']], [], 'ground; earth', ['ground', 'earth', 'land', 'place'], '地図', 'ちず', 'chizu', 'map'),
    K('業', 'N4', [['ギョウ', 'gyō']], [], 'work; business', ['work', 'business', 'industry', 'vocation'], '授業', 'じゅぎょう', 'jugyō', 'class; lesson'),
    K('方', 'N4', [['ホウ', 'hō']], [['かた', 'kata']], 'direction; person; method', ['direction', 'way', 'method', 'person'], '方法', 'ほうほう', 'hōhō', 'method; way'),
    K('新', 'N4', [['シン', 'shin']], [['あたら', 'atara'], ['あら', 'ara']], 'new', ['new'], '新聞', 'しんぶん', 'shinbun', 'newspaper'),
    K('場', 'N4', [['ジョウ', 'jō']], [['ば', 'ba']], 'place; location', ['place', 'location', 'spot', 'field'], '場所', 'ばしょ', 'basho', 'place'),
    K('員', 'N4', [['イン', 'in']], [], 'member; staff', ['member', 'staff', 'member of staff', 'personnel'], '店員', 'てんいん', 'ten\'in', 'shop clerk'),
    K('立', 'N4', [['リツ', 'ritsu']], [['た', 'ta']], 'to stand; erect', ['stand', 'to stand', 'rise', 'erect'], '立つ', 'たつ', 'tatsu', 'to stand'),
    K('開', 'N4', [['カイ', 'kai']], [['あ', 'a'], ['ひら', 'hira']], 'to open', ['open', 'to open', 'opening'], '開ける', 'あける', 'akeru', 'to open (something)'),
    K('手', 'N4', [['シュ', 'shu']], [['て', 'te']], 'hand', ['hand'], '手紙', 'てがみ', 'tegami', 'letter'),

    /* ---------- N3 · 16 characters ---------- */
    K('愛', 'N3', [['アイ', 'ai']], [['いと', 'ito']], 'love', ['love', 'affection'], '愛情', 'あいじょう', 'aijō', 'love; affection'),
    K('悪', 'N3', [['アク', 'aku']], [['わる', 'waru']], 'bad; evil', ['bad', 'evil', 'wrong'], '悪い', 'わるい', 'warui', 'bad'),
    K('安', 'N3', [['アン', 'an']], [['やす', 'yasu']], 'safe; cheap; peaceful', ['safe', 'cheap', 'inexpensive', 'peaceful', 'relief'], '安心', 'あんしん', 'anshin', 'relief; peace of mind'),
    K('暗', 'N3', [['アン', 'an']], [['くら', 'kura']], 'dark', ['dark', 'gloomy'], '暗い', 'くらい', 'kurai', 'dark'),
    K('医', 'N3', [['イ', 'i']], [], 'medicine; doctor', ['medicine', 'doctor', 'medical'], '医療', 'いりょう', 'iryō', 'medical care'),
    K('意', 'N3', [['イ', 'i']], [], 'meaning; intent; will', ['meaning', 'intent', 'intention', 'will', 'mind'], '意味', 'いみ', 'imi', 'meaning'),
    K('育', 'N3', [['イク', 'iku']], [['そだ', 'soda']], 'to raise; to grow', ['raise', 'to raise', 'grow', 'to grow', 'educate', 'bring up'], '教育', 'きょういく', 'kyōiku', 'education'),
    K('運', 'N3', [['ウン', 'un']], [['はこ', 'hako']], 'to carry; luck', ['carry', 'to carry', 'luck', 'fortune', 'move'], '運動', 'うんどう', 'undō', 'exercise; movement'),
    K('泳', 'N3', [['エイ', 'ei']], [['およ', 'oyo']], 'to swim', ['swim', 'to swim', 'swimming'], '泳ぐ', 'およぐ', 'oyogu', 'to swim'),
    K('音', 'N3', [['オン', 'on']], [['おと', 'oto']], 'sound; noise', ['sound', 'noise', 'note'], '音楽', 'おんがく', 'ongaku', 'music'),
    K('化', 'N3', [['カ', 'ka']], [], 'change; -ize', ['change', 'transform', 'to change', 'conversion', 'change into'], '文化', 'ぶんか', 'bunka', 'culture'),
    K('荷', 'N3', [['カ', 'ka']], [['に', 'ni']], 'luggage; load', ['luggage', 'load', 'baggage', 'cargo', 'burden'], '荷物', 'にもつ', 'nimotsu', 'luggage'),
    K('界', 'N3', [['カイ', 'kai']], [], 'world; boundary', ['world', 'boundary', 'society', 'realm'], '世界', 'せかい', 'sekai', 'world'),
    K('階', 'N3', [['カイ', 'kai']], [], 'floor; story; stairs', ['floor', 'story', 'storey', 'stairs', 'level'], '階段', 'かいだん', 'kaidan', 'stairs'),
    K('感', 'N3', [['カン', 'kan']], [], 'feeling; sense', ['feeling', 'sense', 'impression', 'emotion'], '感じる', 'かんじる', 'kanjiru', 'to feel'),
    K('漢', 'N3', [['カン', 'kan']], [], 'Chinese; China', ['chinese', 'china', 'han'], '漢字', 'かんじ', 'kanji', 'kanji; Chinese character'),

    /* ---------- N2 · 16 characters ---------- */
    K('批', 'N2', [['ヒ', 'hi']], [], 'criticism; judge', ['criticism', 'criticize', 'judge', 'critique'], '批判', 'ひはん', 'hihan', 'criticism'),
    K('判', 'N2', [['ハン', 'han'], ['バン', 'ban']], [['わか', 'waka']], 'judgment; seal', ['judgment', 'judgement', 'judge', 'decide', 'seal'], '判断', 'はんだん', 'handan', 'judgment; decision'),
    K('承', 'N2', [['ショウ', 'shō']], [['うけたまわ', 'uketamawa']], 'consent; receive', ['consent', 'accept', 'receive', 'agree', 'acknowledge'], '承知', 'しょうち', 'shōchi', 'consent; awareness'),
    K('認', 'N2', [['ニン', 'nin']], [['みと', 'mito']], 'to recognize; approve', ['recognize', 'recognise', 'approve', 'acknowledge', 'accept', 'to recognize'], '認める', 'みとめる', 'mitomeru', 'to recognize; to approve'),
    K('否', 'N2', [['ヒ', 'hi']], [['いな', 'ina']], 'no; negation', ['no', 'negation', 'denial', 'negative', 'refusal'], '否定', 'ひてい', 'hitei', 'denial; negation'),
    K('禁', 'N2', [['キン', 'kin']], [], 'prohibition; ban', ['prohibition', 'ban', 'forbidden', 'prohibit'], '禁止', 'きんし', 'kinshi', 'prohibition; ban'),
    K('権', 'N2', [['ケン', 'ken']], [], 'right; authority', ['right', 'authority', 'power', 'privilege'], '権利', 'けんり', 'kenri', 'right; entitlement'),
    K('就', 'N2', [['シュウ', 'shū']], [['つ', 'tsu']], 'to take up a post; settle', ['take up a post', 'take office', 'settle', 'engage', 'get a job'], '就職', 'しゅうしょく', 'shūshoku', 'finding employment'),
    K('職', 'N2', [['ショク', 'shoku']], [], 'occupation; post', ['occupation', 'job', 'post', 'employment', 'profession'], '職業', 'しょくぎょう', 'shokugyō', 'occupation'),
    K('構', 'N2', [['コウ', 'kō']], [['かま', 'kama']], 'structure; to build', ['structure', 'build', 'to build', 'construction', 'compose'], '構造', 'こうぞう', 'kōzō', 'structure'),
    K('講', 'N2', [['コウ', 'kō']], [], 'lecture; study', ['lecture', 'study', 'course', 'learn'], '講義', 'こうぎ', 'kōgi', 'lecture'),
    K('誌', 'N2', [['シ', 'shi']], [], 'magazine; record', ['magazine', 'record', 'journal', 'periodical'], '雑誌', 'ざっし', 'zasshi', 'magazine'),
    K('論', 'N2', [['ロン', 'ron']], [], 'argument; theory', ['argument', 'theory', 'discussion', 'essay', 'debate'], '議論', 'ぎろん', 'giron', 'discussion; argument'),
    K('際', 'N2', [['サイ', 'sai']], [['きわ', 'kiwa']], 'occasion; edge; when', ['occasion', 'edge', 'boundary', 'time', 'when'], '実際', 'じっさい', 'jissai', 'actually; in reality'),
    K('雑', 'N2', [['ザツ', 'zatsu']], [], 'miscellaneous; rough', ['miscellaneous', 'misc', 'rough', 'mixed', 'random'], '複雑', 'ふくざつ', 'fukuzatsu', 'complicated; complex'),
    K('額', 'N2', [['ガク', 'gaku']], [['ひたい', 'hitai']], 'amount; forehead; frame', ['amount', 'sum', 'forehead', 'frame', 'quota'], '金額', 'きんがく', 'kingaku', 'amount of money'),

    /* ---------- N1 · 16 characters ---------- */
    K('曖', 'N1', [['アイ', 'ai']], [], 'vague; unclear', ['vague', 'unclear', 'ambiguous', 'dim'], '曖昧', 'あいまい', 'aimai', 'ambiguous; vague'),
    K('昧', 'N1', [['マイ', 'mai']], [], 'obscure; vague', ['obscure', 'vague', 'ambiguous', 'unclear'], '曖昧', 'あいまい', 'aimai', 'ambiguous; vague'),
    K('顕', 'N1', [['ケン', 'ken']], [['あきら', 'akira']], 'apparent; conspicuous', ['apparent', 'conspicuous', 'remarkable', 'manifest', 'clear'], '顕著', 'けんちょ', 'kencho', 'remarkable; conspicuous'),
    K('躍', 'N1', [['ヤク', 'yaku']], [['おど', 'odo']], 'to leap; activity', ['leap', 'to leap', 'dance', 'jump', 'activity', 'play an active part'], '活躍', 'かつやく', 'katsuyaku', 'activity; great success'),
    K('遂', 'N1', [['スイ', 'sui']], [['と', 'to']], 'to accomplish; carry out', ['accomplish', 'to accomplish', 'carry out', 'execute', 'complete', 'fulfill'], '遂行', 'すいこう', 'suikō', 'execution; accomplishment'),
    K('貫', 'N1', [['カン', 'kan']], [['つらぬ', 'tsuranu']], 'to pierce; carry through', ['pierce', 'to pierce', 'carry through', 'penetrate', 'consistency'], '貫く', 'つらぬく', 'tsuranuku', 'to pierce; to carry through'),
    K('勘', 'N1', [['カン', 'kan']], [], 'intuition; perception', ['intuition', 'perception', 'guess', 'sixth sense', 'hunch'], '勘違い', 'かんちがい', 'kanchigai', 'misunderstanding; wrong guess'),
    K('慎', 'N1', [['シン', 'shin']], [['つつし', 'tsutsushi']], 'prudent; discreet', ['prudent', 'discreet', 'cautious', 'careful', 'modest'], '慎重', 'しんちょう', 'shinchō', 'cautious; prudent'),
    K('磨', 'N1', [['マ', 'ma']], [['みが', 'miga']], 'to polish; grind', ['polish', 'to polish', 'grind', 'brush', 'improve'], '磨く', 'みがく', 'migaku', 'to polish; to brush (teeth)'),
    K('碑', 'N1', [['ヒ', 'hi']], [], 'monument; stele', ['monument', 'stele', 'stone monument', 'memorial'], '石碑', 'せきひ', 'sekihi', 'stone monument'),
    K('緻', 'N1', [['チ', 'chi']], [], 'fine; dense; precise', ['fine', 'dense', 'precise', 'elaborate', 'minute', 'meticulous'], '緻密', 'ちみつ', 'chimitsu', 'precise; intricate'),
    K('慨', 'N1', [['ガイ', 'gai']], [], 'sigh; lament; emotion', ['sigh', 'lament', 'emotion', 'grief', 'indignation'], '感慨', 'かんがい', 'kangai', 'deep emotion'),
    K('濫', 'N1', [['ラン', 'ran']], [], 'excessive; overflow; abuse', ['excessive', 'overflow', 'abuse', 'misuse', 'superfluous'], '濫用', 'らんよう', 'ran\'yō', 'abuse; misuse'),
    K('拙', 'N1', [['セツ', 'setsu']], [['つたな', 'tsutana']], 'clumsy; humble (my work)', ['clumsy', 'unskillful', 'unskilful', 'humble', 'poor'], '拙著', 'せっちょ', 'secho', 'my humble book'),
    K('慮', 'N1', [['リョ', 'ryo']], [['おもんぱか', 'omonpaka']], 'consideration; thought', ['consideration', 'thought', 'deliberation', 'concern', 'care'], '配慮', 'はいりょ', 'hairyo', 'consideration; concern'),
    K('醸', 'N1', [['ジョウ', 'jō']], [['かも', 'kamo']], 'to brew; cause', ['brew', 'to brew', 'cause', 'create', 'ferment'], '醸造', 'じょうぞう', 'jōzō', 'brewing')
  ];

  window.JP_KANJI = KANJI;
})();

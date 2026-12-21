/* Reading: text | question | key | distractors | question | key | distractors | evidence.
   Listening: spoken line | romaji | translation | question | key | distractors. */
window.JP_READING = {
  N5: [
    '今日は月曜日です。学校は休みです。明日、学校に行きます。|What day is today?|Monday|Sunday|Tuesday|When will the speaker go to school?|Tuesday|Monday|Friday|月曜日 is Monday. 明日 means tomorrow, so count one day forward.',
    'パンは百円です。牛乳は二百円です。パンを二つと牛乳を一つ買います。|How many breads are bought?|Two|One|Three|How much is the total?|400 yen|300 yen|500 yen|二つ means two. Add two lots of 100 yen to one lot of 200.',
    '白い猫は机の下にいます。黒い猫は椅子の上にいます。|Which cat is under the desk?|White|Black|Both|Where is the black cat?|On the chair|On the desk|Under the chair|白い is white and 黒い is black. 下 means below and 上 means above or on.',
    '私は朝六時半に起きます。七時に朝ご飯を食べます。八時に家を出ます。|When does the speaker get up?|6:30|7:00|8:00|What happens at eight?|Leaving home|Eating|Getting up|六時半 is half past six. 家を出ます means leave home.',
    '父は車で会社に行きます。母は自転車で行きます。私は歩いて学校に行きます。|Who uses a bicycle?|Mother|Father|The student|How does the student travel?|On foot|By car|By train|自転車 is a bicycle. 歩いて means on foot.'
  ],
  N4: [
    '図書館は工事のため今週は閉まっています。本は入口の箱に返してください。|Why is the library closed?|Construction|A holiday|Bad weather|Where should books go?|The entrance box|The front desk|The post office|工事のため gives the reason. 入口の箱 tells you where to put the books.',
    '土曜日に山に登るつもりでしたが、雨が降りそうなので、日曜日に行くことにしました。|Which day was planned first?|Saturday|Sunday|Friday|What caused the change?|Rain looked likely.|The mountain closed.|Someone was sick.|つもりでしたが introduces the old plan. 降りそう means rain looks likely.',
    '駅までバスで二十分かかります。九時の電車に乗るので、八時半のバスに乗ります。|When should the bus reach the station?|8:50|8:30|9:20|How long before the train leaves?|10 minutes|20 minutes|30 minutes|Start at 8:30 and add twenty minutes. The train leaves at nine.',
    '料理教室では材料を用意します。参加する人はエプロンだけ持ってきてください。|Who prepares the ingredients?|The cooking class|The students|A nearby shop|What must participants bring?|An apron|Ingredients|A knife|材料 means ingredients. だけ limits what students bring to an apron.',
    '初めて海に行ったときは泳げませんでした。兄が毎週教えてくれたので、今は百メートル泳げます。|Who helped the writer?|An older brother|A younger brother|A friend|What changed?|The writer can now swim 100 m.|The writer stopped swimming.|The brother learned to swim.|兄が教えてくれた identifies the helper. 今は introduces the new ability.'
  ],
  N3: [
    '町のバスは利用者が減り、来月から平日の本数が減る。ただし、通学の時間帯は今まで通り運行する。|Why is service being cut?|Fewer passengers|A shortage of buses|School holidays|What stays the same?|School commute service|All weekday services|All evening services|利用者が減り gives the cause. ただし introduces the exception for 通学.',
    '新しい店は駅から遠い。それでも客が絶えないのは、注文を受けてから作るパンが人気だからだ。|Which drawback is mentioned?|Distance|Price|A small menu|Why do people still come?|Freshly made bread|Free tickets|A view of the station|それでも means even so. 注文を受けてから shows that baking follows the order.',
    '会議の資料を送っておいた。まだ届いていない場合に限り、今日中に連絡してほしい。|Who should respond?|People missing the files|Everyone attending|Only the chair|By when?|Today|Tomorrow morning|At the meeting|場合に限り sets a condition. 今日中に means before today ends.',
    '毎日一時間勉強しようとしたが続かなかった。そこで、一日10分に短くしたところ、半年も続いた。|What was the first problem?|Keeping up the routine|Finding books|Remembering dates|What helped?|Shorter sessions|Longer breaks between months|Harder exercises|一時間 was too long. 10分 means ten minutes. 半年 is half a year.',
    '駅前に駐車場を作る案に賛成する人もいる。一方で、子どもの遊び場を残したいという声も少なくない。|What is proposed?|A parking lot|A new station|A school|What does 少なくない imply?|Many want the play area kept.|Nobody objects.|The decision is final.|一方で introduces the other view. 少なくない means the number is far from small.'
  ],
  N2: [
    '在宅勤務で移動時間は減ったものの、会議の数が増えたため、自由に使える時間が増えたとは言い切れない。|What clearly decreased?|Travel time|Meeting frequency|Working days|What remains uncertain?|Whether free time increased|Whether meetings increased|Whether staff work remotely|ものの limits the benefit. 言い切れない withholds a firm conclusion about free time.',
    '申請は原則オンラインで受け付ける。ただし、設備のない方に限り、事前予約の上、窓口での手続きも可能とする。|What is the usual method?|Online|Post|In person|Who may use the desk?|Those without equipment who book ahead|All first-time applicants|Anyone arriving early|に限り restricts eligibility. 事前予約の上 adds a step before the visit.',
    '売上は前年比で一割伸びた。ところが、原材料費の上昇に伴い、利益はむしろ減少した。|How did sales change?|Up 10%|Down 10%|Unchanged|Why did profit fall?|Materials cost more.|Sales fell.|Prices were cut.|一割 is one tenth. ところが separates rising sales from the opposite trend in profit.',
    '利用者の声を反映するには、苦情の件数だけで判断すべきではない。声を上げずに去った人もいるからだ。|Which measure alone is inadequate?|Complaint count|Staff numbers|Ticket prices|What can it miss?|Dissatisfied people who leave silently|Repeated letters|Positive surveys|だけ limits what is being criticised. The final からだ explains the blind spot.',
    '新制度の効果を疑うわけではない。ただ、全校に導入するに先立って、小規模な検証を行う余地がある。|What does the author recommend first?|A small trial|Immediate adoption everywhere|Cancellation|What is the author’s stance?|Cautious about the rollout|Sure it will fail|Against any testing|わけではない rejects a simple negative reading. に先立って places testing before wider use.'
  ],
  N1: [
    '効率を追うあまり、議論の余白まで削ってしまえば、異論が育つ機会を失いかねない。沈黙を合意と見なすのは早計だ。|What could excessive efficiency cost?|A chance for dissent to develop|The ability to count votes|Public funding|What inference is rejected?|Silence proves agreement.|Discussion takes time.|Disagreement can emerge.|あまり signals excess. 早計 calls the move from silence to consensus premature.',
    '記録は過去の忠実な写しと見なされがちだが、何を残すかという選択が介在する以上、そこには既に解釈がある。|Where does interpretation begin?|At the choice of what to preserve|Only during translation|At publication alone|Which assumption is challenged?|Records mirror the past exactly.|Records involve choices.|Archives preserve some facts.|以上 treats selection as an unavoidable fact. 既に locates interpretation in selection itself.',
    '例外を認めれば公平性が損なわれるとの指摘はもっともだ。とはいえ、事情の異なる者を一律に扱うことが、果たして公平と呼べるだろうか。|What concern does the writer concede?|Exceptions could harm fairness.|Rules have no value.|Everyone has identical needs.|What does the final question suggest?|Uniform treatment can itself be unfair.|All exceptions are fair.|The writer seeks a definition only.|もっとも accepts a concern. 果たして casts doubt on equating uniformity with fairness.',
    '成果を数値化する試み自体に異論はない。問題は、測定しやすいものばかりが、いつしか追求すべき目的にすり替わることにある。|What does the author accept?|Measuring results|Replacing all goals|Ignoring difficult outcomes|What danger is identified?|Easy metrics become the goal.|Measurement is impossible.|Numbers disappear from reports.|自体 separates measurement itself from the problem. すり替わる describes a quiet substitution.',
    '伝統を守るとは、形を寸分違わず再現することに尽きるものではない。時代に即して形を変えてこそ、受け継がれる精神もあろう。|What is insufficient by itself?|Exact reproduction|Teaching history|Public access|What might preserve the spirit?|Adapting the form to the times|Banning change|Dropping the tradition|尽きるものではない denies that copying is enough. 変えてこそ gives adaptation special weight.'
  ]
};
window.JP_LISTEN = {
  N5: [
    '朝、七時に起きます。|Asa, shichi-ji ni okimasu.|I get up at seven in the morning.|When does the speaker wake up?|Seven|Six|Eight',
    'りんごを三つください。|Ringo o mittsu kudasai.|Three apples, please.|How many apples?|Three|Two|Four',
    '猫はベッドの下にいます。|Neko wa beddo no shita ni imasu.|The cat is under the bed.|Where is the cat?|Under the bed|On the bed|Outside',
    '今日はパンを食べません。|Kyō wa pan o tabemasen.|I will not eat bread today.|What will the speaker skip?|Bread|Rice|Milk',
    '日曜日に友達と公園に行きます。|Nichiyōbi ni tomodachi to kōen ni ikimasu.|I will go to the park with a friend on Sunday.|Who will go along?|A friend|A teacher|A parent'
  ],
  N4: [
    '電車が遅れたので、バスで来ました。|Densha ga okureta node, basu de kimashita.|The train was late, so I came by bus.|How did the speaker arrive?|Bus|Train|Car',
    '宿題をしてから、テレビを見てもいいよ。|Shukudai o shite kara, terebi o mite mo ii yo.|You may watch TV after doing homework.|What comes first?|Homework|TV|Dinner',
    '明日はお弁当を持ってこなくてもいいです。|Ashita wa obentō o motte konakute mo ii desu.|You do not have to bring lunch tomorrow.|What is the rule about bringing lunch?|Optional|Required|Forbidden',
    '映画は三時からです。二時半に会いましょう。|Eiga wa san-ji kara desu. Ni-ji han ni aimashō.|The movie starts at three. Let’s meet at two thirty.|When should they meet?|2:30|3:00|3:30',
    '雨が降りそうです。傘を持って行ってください。|Ame ga furisō desu. Kasa o motte itte kudasai.|It looks like rain. Please take an umbrella.|What is requested?|Take an umbrella|Return a bag|Stay home'
  ],
  N3: [
    '金曜日はちょっと。土曜日なら空いています。|Kin’yōbi wa chotto. Doyōbi nara aite imasu.|Friday is difficult. I am free on Saturday.|Which day works?|Saturday|Friday|Sunday',
    '予約しておいたのに、席がありませんでした。|Yoyaku shite oita noni, seki ga arimasen deshita.|Despite a reservation, no seats were available.|What went wrong?|No seat|No advance booking|Wrong train',
    '雨の場合は中止ではなく、体育館で行います。|Ame no baai wa chūshi de wa naku, taiikukan de okonaimasu.|In rain we will use the gym instead of cancelling.|What changes if it rains?|Venue|Date|Price',
    '資料は印刷しないで、メールで送ってください。|Shiryō wa insatsu shinaide, mēru de okutte kudasai.|Please email the materials without printing them.|What should the listener do?|Send email|Print copies|Post a letter',
    '遅くとも木曜日までに返事をください。|Osokutomo mokuyōbi made ni henji o kudasai.|Reply by Thursday at the latest.|What is the deadline?|Thursday|Friday|Wednesday'
  ],
  N2: [
    '本日は点検に伴い、東口に限り閉鎖しております。|Honjitsu wa tenken ni tomonai, higashiguchi ni kagiri heisa shite orimasu.|Only the east exit is closed today for inspection.|Which exit is closed?|East only|West only|All exits',
    '参加費は無料ですが、交通費は各自でご負担ください。|Sankahi wa muryō desu ga, kōtsūhi wa kakuji de gofutan kudasai.|Entry is free but please cover your own travel.|What must participants pay for?|Travel|Admission|Both',
    '予定を一時間繰り上げ、午後二時に開始します。|Yotei o ichi-jikan kuriage, gogo ni-ji ni kaishi shimasu.|We will start an hour earlier, at two in the afternoon.|What was the original start time?|3 pm|1 pm|2 pm',
    'お申し込みは、定員に達し次第締め切ります。|Omōshikomi wa, teiin ni tasshi shidai shimekirimasu.|Applications close as soon as capacity is reached.|What ends registration?|Filling all places|Opening the venue|A vote',
    '今すぐのお返事はいたしかねます。確認の上、ご連絡します。|Ima sugu no ohenji wa itashikanemasu. Kakunin no ue, gorenraku shimasu.|I cannot answer immediately. I will contact you after checking.|What is promised?|A later reply|An immediate decision|A refund'
  ],
  N1: [
    '提案の趣旨には賛同しますが、費用の面で再考の余地があります。|Teian no shushi ni wa sandō shimasu ga, hiyō no men de saikō no yochi ga arimasu.|I support the intent but the costs deserve another look.|What needs reconsideration?|Costs|Overall purpose|Speaker selection',
    '現時点では、延期の可能性も否定しきれません。|Genjiten de wa, enki no kanōsei mo hitei shikiremasen.|At present we cannot fully rule out postponement.|What is the status of postponement?|Still possible|Confirmed|Ruled out',
    'ご指摘を踏まえ、結論は次回に持ち越したいと存じます。|Goshiteki o fumae, ketsuron wa jikai ni mochikoshitai to zonjimasu.|Given your comments, I would like to defer the decision until next time.|What does the speaker propose?|Delay the decision|Dismiss the comments|Approve immediately',
    '数字だけを見る限り、回復したかに見えますが、楽観は禁物です。|Sūji dake o miru kagiri, kaifuku shita ka ni miemasu ga, rakkan wa kinmotsu desu.|The figures suggest recovery, but optimism is risky.|What attitude is advised?|Caution|Unqualified optimism|Complete disbelief in data',
    '人員を増やさずに済むなら、それに越したことはありません。|Jin’in o fuyasazu ni sumu nara, sore ni koshita koto wa arimasen.|If we can manage without adding staff, that would be best.|What is preferred?|Avoid hiring if feasible|Hire immediately|Cut the workforce'
  ]
};

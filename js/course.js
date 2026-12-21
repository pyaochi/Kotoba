/* Each group pairs three examples with a rule and an independent exam item.
   A semicolon separates Japanese, romaji and English in the example rows. */
(function () {
  'use strict';
  const lessons = window.JP_LESSONS;
  const levels = window.JP_LEVEL_ORDER;
  const exams = window.JP_EXAMS = {};
  const byLevel = level => lessons.filter(l => l.level === level);
  const example = row => {
    const [jp, romaji, en] = row.split(';');
    return { jp, romaji, en };
  };
  function question(q, right, others, explain) {
    const options = [...others];
    const answer = Array.from(q + right).reduce((n, c) => n + c.codePointAt(0), 0) % (others.length + 1);
    options.splice(answer, 0, right);
    return { q, options, answer, explain };
  }
  function check(items, i, from, to, prompt) {
    const item = items[i];
    const others = [1, 2, 3].slice(0, Math.min(3, items.length - 1)).map(n => items[(i + n) % items.length][to]);
    return question(`${prompt} ${item[from]}`, item[to], others, `${item.jp} (${item.romaji}) — ${item.en}`);
  }
  function add(level, slug, title, jp, category, summary, objectives, blocks, quiz) {
    const id = `${level.toLowerCase()}-${slug}`;
    lessons.push({ id, title, jp, level, category, summary, objectives, blocks, quiz, minutes: 8 });
    return id;
  }
  for (const level of levels) exams[level] = [];
  patterns('N1', `
instant|Catch the instant something happens|が早いか・や否や・なり
Think of two events almost touching. Dictionary form plus が早いか or や否や leads into what happened immediately after. A verb plus なり often keeps the same person and adds surprise.
ベルが鳴るが早いか、皆走り出した。;Beru ga naru ga hayai ka, minna hashiridashita.;The instant the bell rang, everyone ran.
発表されるや否や、注文が殺到した。;Happyō sareru ya inaya, chūmon ga sattō shita.;Orders flooded in as soon as it was announced.
彼は帰るなり寝てしまった。;Kare wa kaeru nari nete shimatta.;He fell asleep the moment he got home.
Which happened first in the second example?|The announcement|The orders|A cancellation|や否や links a trigger to an immediate result. In this use it does not ask a yes or no question.
The instant the doors opened, people rushed in. 扉が開く＿＿、人々がなだれ込んだ。|や否や|までもなく|ことなく|や否や marks immediate succession. ことなく would mean without opening.

inevitable|Tell obligation from an inner urge|ずにはいられない・を余儀なくされる・に堪えない
Ask where the pressure comes from. ずにはいられない describes an urge you cannot resist. を余儀なくされる describes outside forces. に堪えない can express an unbearable experience.
笑わずにはいられない。;Warawazu ni wa irarenai.;I cannot help laughing.
計画の変更を余儀なくされた。;Keikaku no henkō o yoginaku sareta.;We were forced to change the plan.
聞くに堪えない。;Kiku ni taenai.;It is unbearable to listen to.
Which points to a forced change of location?|移転を余儀なくされた|移転を望んだ|移転を検討した|The noun before を names the action forced on the person. Look earlier for the outside cause.
“The storm forced us to cancel.” 嵐で中止を＿＿。|余儀なくされた|禁じ得ない|ものともしない|The storm imposed cancellation. を余儀なくされた follows an action noun.

conditions|Separate essential and sufficient conditions|なくして・あっての・さえすれば
Ask whether one thing is needed or is enough by itself. A なくして B ない means B cannot happen without A. A あっての B credits A for making B possible. さえすれば sets a minimum.
努力なくして成功はない。;Doryoku nakushite seikō wa nai.;There is no success without effort.
皆様あっての店です。;Minasama atte no mise desu.;This shop exists thanks to all of you.
確認さえすればよい。;Kakunin sae sureba yoi.;All you need to do is check.
Does the first statement guarantee success to anyone who tries?|No, effort is required.|Yes, effort is enough.|It rules out effort.|A necessary condition can still leave other things to do. Do not turn “without” into a promise.
“There is no progress without trust.” 信頼＿＿進歩はあり得ない。|なくして|をよそに|ならではの|なくして pairs with the negative あり得ない to mark a requirement.

defiance|Read a writer’s attitude to obstacles|をものともせず・をよそに・を顧みず
All three expressions leave something behind. ものともせず treats an obstacle as no match. よそに ignores a reaction around you. 顧みず ignores a risk or personal cost.
強風をものともせず進んだ。;Kyōfū o mono to mo sezu susunda.;They pressed on undaunted by strong winds.
親の心配をよそに旅立った。;Oya no shinpai o yoso ni tabidatta.;He left on a trip ignoring his parents’ worries.
危険を顧みず救助に向かった。;Kiken o kaerimizu kyūjo ni mukatta.;She went to help regardless of danger.
What is brushed aside in the second example?|Other people’s concern|The weather|A rescue plan|よそに often puts the concerns of others beside a person who chooses to carry on.
“Undaunted by repeated defeats.” 度重なる敗北を＿＿挑み続けた。|ものともせず|皮切りに|余儀なくされ|The defeats are obstacles overcome by persistence.

minimum|Read strong negative judgments|すら・だに・たりとも
すら means even. だに appears in set phrases like 想像だにしない. A small number plus たりとも and a negative allows no exception, even for that tiny amount.
名前すら知らない。;Namae sura shiranai.;I do not even know the name.
想像だにしなかった。;Sōzō dani shinakatta.;I never even imagined it.
一秒たりとも無駄にできない。;Ichi-byō tari tomo muda ni dekinai.;We cannot waste even one second.
What does 一人たりとも許さない allow?|No exceptions|One exception|Any number|たりとも makes the smallest unit count. Find the negative ending that rules it out.
“Do not overlook even one character.” 一字＿＿見落としてはならない。|たりとも|にしては|ずつなら|一字 sets the smallest unit and ならない forbids overlooking it.

concede|Grant a point and keep your position|とはいえ・といえども・にせよ
Separate what the writer grants from what the writer still believes. とはいえ means that said. といえども includes even a special case. にせよ can accept a possibility for the sake of the argument.
春とはいえ、まだ寒い。;Haru to wa ie, mada samui.;It is spring, but it is still cold.
専門家といえども誤る。;Senmonka to iedomo ayamaru.;Even experts make mistakes.
冗談にせよ、失礼だ。;Jōdan ni seyo, shitsurei da.;Even if it was a joke, it was rude.
What is the final judgment about the joke?|It was rude.|It was funny.|It was certainly a lie.|にせよ leaves the first part open. The judgment after the pause still holds.
“Even a leader must obey the law.” 指導者＿＿法を守らねばならない。|といえども|ならではの|をもって|といえども explicitly includes someone who might expect a special exception.

worth|Judge what deserves attention|に値する・に足る・までもない
Ask what is being judged. に値する says something deserves a response. に足る means good enough for a purpose. までもない says the action is unnecessary.
称賛に値する。;Shōsan ni atai suru.;It deserves praise.
信頼に足る人物だ。;Shinrai ni taru jinbutsu da.;She is a trustworthy person.
説明するまでもない。;Setsumei suru made mo nai.;There is no need to explain.
Which recommends reading a book?|読むに値する|読むに堪えない|読むまでもない|読むに値する means worth reading. 読むに堪えない calls the reading unbearable.
Choose “evidence worthy of trust.” 信頼に＿＿証拠|足る|限る|至った|信頼に足る modifies a noun and tells you the evidence is dependable.

role|Recognise duties tied to a role|たるもの・ともなると・にあるまじき
たるもの sets a standard for a role. ともなると points to what changes at a certain stage. にあるまじき sharply criticises conduct unfit for someone in that role.
教師たるもの、公平であるべきだ。;Kyōshi taru mono, kōhei de aru beki da.;A teacher ought to be fair.
社長ともなると責任が重い。;Shachō tomo naru to sekinin ga omoi.;At company president level the responsibility is great.
医師にあるまじき行為だ。;Ishi ni aru majiki kōi da.;It is conduct unworthy of a doctor.
Which sentence criticises a specific deed?|The one about a doctor|The one about a teacher|The one about a president|あるまじき comes before the noun naming the unacceptable act. It is a strong judgment.
Condemn an act as unfit for a judge. 裁判官に＿＿行為だ。|あるまじき|ほかならない|かかわらず|あるまじき modifies 行為 and measures it against the duty of a judge.

extent|Recognise a surprising degree|極まりない・の至り・限りだ
These endings raise the strength of a feeling. 極まりない often condemns a quality. の至り is formal and common with honour or shame. 限りだ gives a personal reaction.
無責任極まりない。;Musekinin kiwamarinai.;It is utterly irresponsible.
光栄の至りです。;Kōei no itari desu.;I am deeply honoured.
心強い限りだ。;Kokorozuyoi kagiri da.;I find it immensely reassuring.
Which suits a formal award speech?|光栄の至りです|無責任極まりない|残念な限りだ|光栄 means honour. の至り takes the feeling to its highest degree.
“The act was extremely rude.” 失礼＿＿行為だった。|極まりない|を機に|に先立つ|極まりない strengthens the criticism and can directly describe 行為.

unique|Express a unique quality or a viewpoint|ならでは・にして・にしてみれば
ならでは praises something special to a person or place. にして can stress a stage reached or an exceptional person. にしてみれば asks you to see from someone else’s position.
この町ならではの味だ。;Kono machi narade wa no aji da.;It is a flavour unique to this town.
四十歳にして初めて知った。;Yonjussai ni shite hajimete shitta.;I learned it for the first time at forty.
親にしてみれば心配だ。;Oya ni shite mireba shinpai da.;From a parent’s point of view it is worrying.
Which part means “unique to this town”?|この町ならではの|この町以外の|この町までの|ならではの fits between the source and the special feature. 以外 means other than.
“A skill unique to a master.” 名人＿＿技だ。|ならではの|をよそに|に至っても|The master is the source of the distinctive skill. の links it to 技.

inference|Notice a claim that is carefully limited|必ずしも・にすぎない・とも限らない|reading
Underline words that limit a claim. 必ずしも with a negative weakens “always.” にすぎない sets an upper limit. A negative plus とも限らない leaves open an unwanted possibility.
多数派が必ずしも正しいとは言えない。;Tasūha ga kanarazushimo tadashii to wa ienai.;We cannot say the majority is always right.
これは仮説にすぎない。;Kore wa kasetsu ni suginai.;This is only a hypothesis.
再発しないとも限らない。;Saihatsu shinai tomo kagiranai.;It might happen again.
What is the status of the hypothesis?|An idea still to be tested|A proven law|A rejected fact|にすぎない prevents the reader from giving the idea more weight than it deserves.

revision|Make a formal recommendation precise|を踏まえ・に即して・余地がある|writing
Name the evidence, compare it with the real situation and say what can still improve. 踏まえ signals what you took into account. 即して stresses a close match. 余地 means room to do more.
結果を踏まえ、案を改める。;Kekka o fumae, an o aratameru.;We will revise the proposal in light of the results.
実情に即して判断する。;Jitsujō ni sokushite handan suru.;We judge according to actual conditions.
改善の余地がある。;Kaizen no yochi ga aru.;There is room for improvement.
Does the last statement reject the whole proposal?|No, it identifies potential to improve.|Yes, it demands cancellation.|It says everything is perfect.|余地がある leaves space for further work. Name one area that could change when you use it.
`);
  patterns('N2', `
scope|Set the limits of a rule|に限り・に限らず・を問わず
Find who the rule covers. に限り draws a line around one group. に限らず brings in more groups. を問わず means a difference does not matter.
会員に限り無料です。;Kaiin ni kagiri muryō desu.;Only members get in free.
夏に限らず冬も混む。;Natsu ni kagirazu fuyu mo komu.;It gets crowded in winter as well as summer.
年齢を問わず参加できる。;Nenrei o towazu sanka dekiru.;People of any age can take part.
Who can enter on 学生に限り入場可?|Students only|All visitors|Everyone except students|に限り narrows the group. Look for the noun just before it.
“Regardless of experience.” 経験の有無＿＿応募できる。|を問わず|に限り|を通じて|有無 means having or lacking something. Either case is welcome.

basis|Identify the source of a claim|に基づいて・によると・に沿って
Use に基づいて for evidence used to make something. によると names who reported it. に沿って means follow a plan, policy or route.
調査に基づいて書いた。;Chōsa ni motozuite kaita.;I wrote it based on a survey.
新聞によると、物価が上がったそうだ。;Shinbun ni yoru to, bukka ga agatta sō da.;The paper reports that prices rose.
計画に沿って進める。;Keikaku ni sotte susumeru.;We will proceed according to plan.
Which introduces reported news?|によると|に反して|に限り|Look for a source first and a reporting ending such as そうだ at the end.
“A film based on facts.” 事実＿＿映画|に基づく|によると|に限らず|Use に基づく before a noun. The facts are the basis for the film.

risk|Give a warning without overstating it|おそれがある・かねない・かねる
おそれがある gives a formal warning. The verb stem plus かねない warns that something bad could happen. The shorter かねる is a polite way to say something is difficult to do.
洪水のおそれがある。;Kōzui no osore ga aru.;There is a risk of flooding.
事故につながりかねない。;Jiko ni tsunagari kanenai.;It could lead to an accident.
お答えしかねます。;Okotae shikanemasu.;I am afraid I cannot answer.
Which is a polite refusal?|お受けしかねます|お受けします|お受けしました|かねます is a polite refusal. かねません is a warning. One extra negative changes the meaning.
Warn that a remark could cause a misunderstanding. 誤解を招き＿＿。|かねない|かねる|がたい|招きかねない means it might bring about an unwanted result.

exceptions|Separate a partial denial from a total one|とは限らない・わけがない・ないことはない
Read each negative slowly. とは限らない leaves room for exceptions. わけがない rules something out. ないことはない allows a possibility, often with hesitation.
高ければ良いとは限らない。;Takakereba yoi to wa kagiranai.;Expensive things are not always good.
彼が知らないわけがない。;Kare ga shiranai wake ga nai.;There is no way he does not know.
行けないことはない。;Ikenai koto wa nai.;I could go, though I have reservations.
Which allows exceptions to a rule?|とは限らない|に違いない|に決まっている|とは限らない challenges “always.” It does not say the rule is always wrong.
“A famous shop is not necessarily tasty.” 有名な店が必ずしもおいしい＿＿。|とは限らない|わけがない|に違いない|必ずしも with とは限らない weakens a general claim.

change|Track two changes together|につれて・に応じて・一方だ
Use につれて when one change follows another. に応じて means adjust to a need or condition. A dictionary verb plus 一方だ describes a trend that keeps going one way.
日が暮れるにつれて寒くなった。;Hi ga kureru ni tsurete samuku natta.;It got colder as night fell.
人数に応じて席を増やす。;Ninzū ni ōjite seki o fuyasu.;We add seats to suit the group size.
費用は増える一方だ。;Hiyō wa fueru ippō da.;Costs keep rising.
Which suggests a deliberate adjustment?|状況に応じて|増える一方だ|予想に反して|に応じて links the choice you make to the situation you face.
“Pollution keeps getting worse.” 汚染は悪化する＿＿。|一方だ|に応じて|につれて|一方だ can finish a sentence with a one-way trend. The others need a second part.

deadline|Read a notice about dates and places|に先立って・にわたって・を通じて
に先立って puts an action before an event. にわたって stresses how far or how long something extends. を通じて can mean throughout a period or through a person.
開会に先立って説明する。;Kaikai ni sakidatte setsumei suru.;I will explain before the opening.
三日間にわたって雨が降った。;Mikkakan ni watatte ame ga futta.;Rain fell over three days.
友人を通じて知り合った。;Yūjin o tsūjite shiriatta.;We met through a friend.
What happens first in 出発に先立って点検する?|The inspection|The departure|Both at once|The noun before に先立って names the later event. The action at the end happens first.
“Across a wide area.” 広い範囲＿＿停電した。|にわたって|に先立って|の末に|範囲 gives the extent of the power outage.

contrast|Compare a prediction with the result|に反して・にもかかわらず・に対して
Use に反して for a result opposite to a prediction or wish. にもかかわらず means despite a fact. に対して can place two different situations side by side.
予想に反して勝った。;Yosō ni hanshite katta.;We won against expectations.
雨にもかかわらず大勢来た。;Ame ni mo kakawarazu ōzei kita.;Many came despite the rain.
兄は静かなのに対して弟は活発だ。;Ani wa shizuka na no ni taishite otōto wa kappatsu da.;My older brother is quiet while my younger brother is lively.
What is compared in the last sentence?|Two personalities|Two predictions|Two places|に対して puts two sides next to each other. Neither side has to be surprising.
“Contrary to our wishes.” 私たちの願い＿＿計画は中止された。|に反して|に応じて|に沿って|反 signals opposition. The cancellation went against the wish.

constraint|Explain why you cannot do something|わけにはいかない・ほかない・べきだ
わけにはいかない means duty or circumstances stop you. ほかない means there is no other choice. べきだ gives a judgment about the right thing to do.
約束を破るわけにはいかない。;Yakusoku o yaburu wake ni wa ikanai.;I cannot break my promise.
待つほかない。;Matsu hoka nai.;We can only wait.
事実を伝えるべきだ。;Jijitsu o tsutaeru beki da.;We should tell the facts.
What does 行かないわけにはいかない mean?|I have to go.|I cannot go.|I may go.|Count both negatives. “I cannot choose to stay away” means I have to go.
“There is nothing to do but start again.” やり直す＿＿。|ほかない|わけにはいかない|までもない|ほかない leaves a single option. わけにはいかない would rule it out.

success|Explain how an effort ended|末に・あげく・かいがある
Use a past verb plus 末に for the outcome of a long process. あげく usually introduces a disappointing end. かいがある says the effort was worthwhile.
考えた末に辞めた。;Kangaeta sue ni yameta.;After much thought I quit.
迷ったあげく何も買わなかった。;Mayotta ageku nani mo kawanakatta.;After all that indecision I bought nothing.
練習したかいがあった。;Renshū shita kai ga atta.;The practice paid off.
Which ending praises the effort?|かいがあった|あげく失敗した|だけ無駄だった|かいがあった says a good result made the effort worthwhile.
“After long talks they reached agreement.” 話し合いの＿＿、合意した。|末に|最中にしか|たびにしか|A noun can take の末に. It points to the end of a long process.

emphasis|Add a stronger or opposite fact|ばかりか・どころか・さえ
ばかりか adds a second fact that goes further. どころか rejects the first idea and replaces it with a surprising reality. さえ means even.
英語ばかりか中国語も話す。;Eigo bakari ka chūgokugo mo hanasu.;She speaks Chinese as well as English.
休むどころか徹夜した。;Yasumu dokoro ka tetsuya shita.;Far from resting, I stayed up all night.
水さえなかった。;Mizu sae nakatta.;There was not even water.
Did the person rest in the second example?|No|Yes, all night|Yes, briefly before bed|どころか dismisses the first idea. Look after it for what actually happened.
“Far from falling, prices doubled.” 値段は下がる＿＿、倍になった。|どころか|ために|直前に|The second fact reverses the expected direction.

service|Understand polite service language|お待ちいただく・承る|listening
Remove the polite outer words to find the action. お待ちいただけますか asks you to wait. 承る (uketamawaru) humbly means hear or accept something.
少々お待ちいただけますか。;Shōshō omachi itadakemasu ka.;Could you wait a moment?
ご予約を承りました。;Goyoyaku o uketamawarimashita.;We have accepted your booking.
こちらにご記入ください。;Kochira ni gokinyū kudasai.;Please fill this in here.
Who writes in the last example?|The customer|The employee|Nobody|ご plus an action noun and ください asks the listener to act. 記入 means filling in a form.

data|Write about numbers accurately|約・およそ・割合|writing
Name what was counted before quoting a number. 約 and およそ mean roughly. 割 means a tenth. Compare a change in points with a change relative to the old number.
約百人が参加した。;Yaku hyaku-nin ga sanka shita.;About a hundred people joined.
回答者の三割が賛成した。;Kaitōsha no san-wari ga sansei shita.;Thirty percent of respondents agreed.
割合は十ポイント上がった。;Wariai wa jū pointo agatta.;The share rose by ten percentage points.
Support goes from 20% to 30%. How many points did it rise?|10 points|30 points|50 points|Subtract the shares for a ten-point change. Relative to the original 20%, that is a 50% increase.
`);
  patterns('N3', `
passive|Tell a story from the receiver’s side|受け身
Start with the person affected. Mark the person who did it with に. Group 1 moves to the a sound and adds れる: 書く → 書かれる. Final う changes to わ: 誘う → 誘われる. Group 2 replaces る with られる. Learn する → される and 来る → 来られる (korareru) separately.
先生が私をほめた。;Sensei ga watashi o hometa.;The teacher praised me.
私は先生にほめられた。;Watashi wa sensei ni homerareta.;I was praised by the teacher.
弟にケーキを食べられた。;Otōto ni kēki o taberareta.;My brother ate my cake, to my annoyance.
犬にかまれた。Who bit someone?|A dog|The speaker|A teacher|In a passive sentence に can mark the doer. The speaker can also be affected indirectly, as with the missing cake.
“I was invited by a friend.” 友達に＿＿。|誘われた|誘った|誘わせた|誘う becomes 誘われる. The invitation came to me.

causative|Let someone act or make them act|使役・使役受け身
Group 1 uses the a sound plus せる: 読む → 読ませる, 買う → 買わせる. Group 2 replaces る with させる. Learn する → させる and 来る → 来させる (kosaseru). The same form can mean “let” or “make.” Look for who wanted the action.
母は子どもを遊ばせた。;Haha wa kodomo o asobaseta.;Mother let the child play.
先生は私に本を読ませた。;Sensei wa watashi ni hon o yomaseta.;The teacher made me read a book.
私は野菜を食べさせられた。;Watashi wa yasai o tabesaserareta.;I was made to eat vegetables.
Which asks for permission to speak?|話させてください|話してください|話しましたか|させてください asks “Please let me.” させられる puts you on the receiving end of a command.
“Please let me rest.” 少し＿＿ください。|休ませて|休んで|休まれて|休ませて asks to be allowed to rest. 休んで asks the other person to rest.

pairs|See what changed and who changed it|自動詞・他動詞
Some verbs come in pairs. One tells what happened to a thing marked by が. The other tells what someone did to a thing marked by を. Learn both as short phrases.
ドアが閉まった。;Doa ga shimatta.;The door closed.
私がドアを閉めた。;Watashi ga doa o shimeta.;I closed the door.
電気が消えた。;Denki ga kieta.;The light went out.
I turned off the light. 電気を＿＿。|消した|消えた|消える|消える means go out. 消す means turn something off. を points to the thing someone acts on.
The glass broke. コップが＿＿。|割れた|割った|割って|割れる describes what happened to the glass. 割る means break something.

prepare|Try, prepare or finish|てみる・ておく・てしまう
Look after the て form. みる means try it and see. おく means do it for later. しまう can mean finish it all or regret what happened.
靴を履いてみた。;Kutsu o haite mita.;I tried the shoes on.
席を取っておいた。;Seki o totte oita.;I saved a seat in advance.
鍵をなくしてしまった。;Kagi o nakushite shimatta.;Unfortunately I lost my key.
Which is preparation for tomorrow?|買っておく|買ってみる|買いたがる|おく looks ahead to a later need. In speech 買っておく often becomes 買っとく.
You regret forgetting. 約束を忘れて＿＿。|しまった|おいた|みた|しまった expresses regret over the forgotten promise.

certainty|Choose how sure you sound|かもしれない・はず・に違いない
Think about your evidence. かもしれない leaves room for doubt. はずだ gives an expectation based on a reason. に違いない shows strong belief.
雪が降るかもしれない。;Yuki ga furu kamo shirenai.;It might snow.
店は開いているはずだ。;Mise wa aite iru hazu da.;The shop should be open.
彼は疲れているに違いない。;Kare wa tsukarete iru ni chigai nai.;He must be tired.
Which leaves the most doubt?|かもしれない|に違いない|に決まっている|かもしれない is a possibility. Even a strong guess is still the speaker’s judgment.
The timetable says eight. 八時に着く＿＿だ。|はず|かもしれない|に違いない|The timetable supports an expectation. はず is followed by だ.

purpose|Explain a goal or a habit|ように・ために・ようにする
Use ために for a goal you choose to carry out. Use ように for a result you hope to reach or a problem you want to avoid. ようにする describes a deliberate effort.
家を買うために貯金する。;Ie o kau tame ni chokin suru.;I save to buy a house.
忘れないようにメモする。;Wasurenai yō ni memo suru.;I take notes so I will not forget.
毎日歩くようにしている。;Mainichi aruku yō ni shite iru.;I make a point of walking daily.
Which reports a new ability?|泳げるようになった|泳ぐようにしている|泳ぐために|ようになる reports change. ようにする highlights effort. The sound before なる tells you what changed.
“Speak loudly so everyone can hear.” みんなに聞こえる＿＿大きな声で話す。|ように|ところに|ばかりに|聞こえる describes the hoped-for result, so use ように.

timing|Catch the exact stage of an action|ところ・ばかり
Picture a short film. The dictionary form plus ところ is just before the action. ているところ is in the middle. たところ is immediately after.
今から出るところです。;Ima kara deru tokoro desu.;I am about to leave.
今、食べているところです。;Ima, tabete iru tokoro desu.;I am in the middle of eating.
今、着いたところです。;Ima, tsuita tokoro desu.;I just arrived.
Which can mean “recently” even after a few months?|たばかり|るところ|ているところ|たばかり means it feels recent to the speaker. たところ puts you right after the action.
The call interrupted my cooking. 料理を＿＿ところだった。|している|する前の|した後の|しているところ puts the call in the middle of cooking.

limits|Express a limit or an extreme case|だけ・しか・さえ
だけ simply limits something. しか needs a negative ending and often suggests less than you hoped. さえ points to an extreme example.
水だけ飲んだ。;Mizu dake nonda.;I drank only water.
百円しかない。;Hyaku-en shika nai.;I have just one hundred yen.
名前さえ忘れた。;Namae sae wasureta.;I even forgot the name.
Which ending fits 一人しか…?|来なかった|来た|来ます|しか requires a negative verb. 一人しか来なかった means only one person came.
“I cannot even read hiragana.” ひらがな＿＿読めない。|さえ|しか|だけで|さえ marks something the speaker expects to be easy. しか would mean hiragana is all they can read.

quotation|Pass on a question or an opinion|かどうか・と思う・という
Put a yes or no question inside another sentence with かどうか. If you already have a question word like 誰, use か. For an opinion, put the plain thought before と思う.
行くかどうか決めていない。;Iku ka dō ka kimete inai.;I have not decided whether to go.
誰が来るか知っていますか。;Dare ga kuru ka shitte imasu ka.;Do you know who will come?
明日は晴れると思う。;Ashita wa hareru to omou.;I think it will be sunny tomorrow.
What does ミアという人 mean?|A person called Mia|Mia’s opinion|A question for Mia|という can give a name to a noun. と also marks the content of thoughts and quotes.
“I checked whether it was safe.” 安全＿＿確認した。|かどうか|と思っても|のために|There are two possibilities: safe or unsafe. かどうか joins that question to 確認した.

give-reasons|Explain good and bad results|おかげで・せいで・によって
Use おかげで to give credit. Use せいで to place blame. によって can describe a cause in a neutral report or a difference from one case to another.
薬のおかげで治った。;Kusuri no okage de naotta.;Thanks to the medicine I recovered.
雨のせいで遅れた。;Ame no sei de okureta.;I was late because of the rain.
人によって答えが違う。;Hito ni yotte kotae ga chigau.;The answer varies by person.
You want to thank your coach. Which fits?|先生のおかげで|先生のせいで|先生の代わりに|Add の after a noun before おかげで or せいで. Your choice shows how you feel about the result.
Credit a friend for success. 友人の＿＿合格した。|おかげで|かわりに|せいで|おかげで gives a friend credit for the good outcome.

politeness|Speak respectfully at work|尊敬語・謙譲語|listening
First ask who does the action. Use respectful verbs for a guest or teacher. Use humble verbs for your own actions toward them. End politely with ます.
先生がいらっしゃいます。;Sensei ga irasshaimasu.;The teacher is coming.
私が伺います。;Watashi ga ukagaimasu.;I will visit you.
資料をご覧ください。;Shiryō o goran kudasai.;Please look at the materials.
Which politely describes your own visit?|伺います|いらっしゃいます|ご覧になります|伺う is humble. いらっしゃる respectfully replaces 行く, 来る or いる for someone else.

contrast|Read two sides of a story|一方で・ところが・つまり|reading
Circle the word that joins the ideas. 一方で shows another side. ところが brings a surprise. つまり says the point again in a shorter way.
便利な一方で、値段が高い。;Benri na ippō de, nedan ga takai.;It is handy but expensive.
急いだ。ところが、間に合わなかった。;Isoida. Tokoroga, maniawanakatta.;I hurried. Yet I was too late.
今日は休みだ。つまり、授業はない。;Kyō wa yasumi da. Tsumari, jugyō wa nai.;Today is a holiday. In other words, there is no class.
Which word introduces a restatement?|つまり|ところが|一方で|After つまり, look for a simpler version of the same point. Compare both sides to check.
`);
  function patterns(level, text) {
    for (const group of text.trim().split(/\n\n/)) {
      const [head, rule, a, b, c, task, test] = group.split('\n');
      const [slug, title, jp, category = 'grammar'] = head.split('|');
      const items = [a, b, c].map(example);
      const [prompt, right, wrong, other, why] = task.split('|');
      const id = add(level, slug, title, jp, category, rule.split('. ')[0] + '.',
        [title, 'Use one of the patterns below in a new sentence.'], [
          { type: 'h', text: 'Start here' },
          { type: 'p', text: rule },
          { type: 'examples', title: 'Look at the first two examples. What changed?', items: items.slice(0, 2) },
          { type: 'tip', title: 'Check the clue', text: why },
          { type: 'practice', prompt: `Say this in Japanese: ${items[2].en}`, model: items[2] },
          { type: 'p', text: 'Write the last example from memory. Change one word to make it about you or someone you know. Read both versions aloud.' }
        ], [
          check(items, 0, 'jp', 'en', 'What does this mean?'),
          check(items, 1, 'en', 'jp', 'Choose the Japanese:'),
          check(items, 2, 'jp', 'romaji', 'How do you read this?'),
          question(prompt, right, [wrong, other], why)
        ]);
      if (test) {
        const [q, key, x, y, explain] = test.split('|');
        exams[level].push({ ...question(q, key, [x, y], explain), skill: 'Grammar', id });
      }
    }
  }

  patterns('N5', `
identity|Say who you are and ask a question|です・ですか
Put a name or a job before です (desu). It works like “am,” “is” or “are.” Put か (ka) at the end to ask. When everyone knows who you mean, you can leave the person out.
私は学生です。;Watashi wa gakusei desu.;I am a student.
学生ですか。;Gakusei desu ka.;Are you a student?
先生じゃありません。;Sensei ja arimasen.;I am not a teacher.
Which ending turns a statement into a polite question?|ですか|です|じゃありません|学生です means “I am a student.” Add か to ask “Are you a student?” Use 学生じゃありません to say “I am not a student.”
Ask “Is this a book?” これは本＿＿。|ですか|でした|じゃありません|ですか asks a question. でした would say it was a book.

point|Point to an object and say whose it is|これ・それ・あれ・の
Use これ (kore) for a thing near you, それ (sore) near the listener and あれ (are) far from both. For ownership, put the owner first, then の (no), then the thing.
これは私の本です。;Kore wa watashi no hon desu.;This is my book.
それは先生の本です。;Sore wa sensei no hon desu.;That book by you is the teacher’s.
あれは誰の本ですか。;Are wa dare no hon desu ka.;Whose book is that over there?
Which means “my bag”?|私のかばん|かばんの私|私をかばん|The owner comes before の. Use これ by itself, but この before a noun: この本 (kono hon), this book.
Your friend is holding a key. Ask whose it is: ＿＿は誰の鍵ですか。|それ|ここ|この|それ points to an object near the listener. ここ means here. この needs a noun.

time|Read a clock and make a plan|時・半・分・に|vocabulary
Put 時 (ji) after an hour and 半 (han) after that for half past. Learn four, seven and nine o’clock as よじ, しちじ and くじ. Put に (ni) after the time to say when something happens.
四時です。;Yo-ji desu.;It is four o’clock.
七時半に起きます。;Shichi-ji han ni okimasu.;I get up at seven thirty.
九時十分に行きます。;Ku-ji juppun ni ikimasu.;I will go at nine ten.
What time is 六時半 (roku-ji han)?|6:30|6:15|6:10|半 means half an hour. For minutes, 分 changes sound: 五分 (gofun) is five minutes and 十分 (juppun) is ten.
Choose the time in “I go to bed at nine.” ＿＿に寝ます。|九時|九月|九日|時 marks hours. 月 and 日 here give a month and a date.

verbs|Talk about today and yesterday|ます・ません・ました・ませんでした
Look at the end of the action word. ます (masu) means you do it or will do it. Change ます to ました for the past. For “do not,” use ません. For “did not,” use ませんでした.
水を飲みます。;Mizu o nomimasu.;I drink water.
昨日、水を飲みました。;Kinō, mizu o nomimashita.;I drank water yesterday.
昨日、牛乳を飲みませんでした。;Kinō, gyūnyū o nomimasen deshita.;I did not drink milk yesterday.
Which says “I do not eat”?|食べません|食べました|食べます|Keep 食べ (tabe) and change just the ending. Ask two things: Did it already happen? Is the answer yes or no?
Say you did not go yesterday: 昨日、学校に＿＿。|行きませんでした|行きません|行きました|Yesterday needs the past. ませんでした makes it negative too.

where|Find people and things|あります・います
Use います (imasu) for people and animals. Use あります (arimasu) for things and plants. Say the place, add に, name what is there, then add が and the right verb.
庭に猫がいます。;Niwa ni neko ga imasu.;There is a cat in the garden.
机の上に本があります。;Tsukue no ue ni hon ga arimasu.;There is a book on the desk.
椅子の下に犬がいます。;Isu no shita ni inu ga imasu.;There is a dog under the chair.
Which fits a tree? 庭に木が＿＿。|あります|います|食べます|A tree grows, but Japanese uses あります for plants. 上 (ue) means above and 下 (shita) means below.
Tell someone your sister is at home. 家に妹が＿＿。|います|あります|します|妹 is a person. Use います for her location.

describe|Describe a thing and say how it was|い形容詞・な形容詞
An adjective tells you what something is like. Put an い word straight before a noun. A な word needs な before the noun. At the end of a polite sentence say 静かです (shizuka desu), without な.
大きい犬です。;Ōkii inu desu.;It is a big dog.
静かな町です。;Shizuka na machi desu.;It is a quiet town.
昨日は寒かったです。;Kinō wa samukatta desu.;It was cold yesterday.
Make 暑い (hot) past tense.|暑かったです|暑いでした|暑いかったです|For most い words, replace the final い with かった for past or くない for negative. For 静か, use 静かでした or 静かじゃありません.
Choose “a pretty flower.” きれい＿＿花|な|い|を|きれい ends in the sound i but belongs to the な group.

count|Count snacks, people and sheets|つ・人・枚|vocabulary
Japanese often uses a different counting word for each kind of thing. For everyday objects, start with 一つ (hitotsu), 二つ (futatsu), 三つ (mittsu). For flat things like tickets use 枚 (mai).
りんごを二つください。;Ringo o futatsu kudasai.;Two apples, please.
子どもが三人います。;Kodomo ga san-nin imasu.;There are three children.
切符を二枚ください。;Kippu o ni-mai kudasai.;Two tickets, please.
How do you say “two people”?|ふたり|ふたつ|にまい|People have two special counts: 一人 (hitori) and 二人 (futari). From three, learn 三人 (san-nin), 四人 (yo-nin), 五人 (go-nin).
You want three sheets of paper. 紙を＿＿ください。|三枚|三人|三時|Paper is flat, so use 枚. 人 counts people and 時 tells time.

likes|Talk about likes and wishes|好き・ほしい・たい
Use が好きです (ga suki desu) for something you like. Use がほしいです (ga hoshii desu) for a thing you want. For an action you want to do, replace ます with たいです.
音楽が好きです。;Ongaku ga suki desu.;I like music.
ギターがほしいです。;Gitā ga hoshii desu.;I want a guitar.
歌を歌いたいです。;Uta o utaitai desu.;I want to sing a song.
Change 見ます to “want to see.”|見たいです|見るたいです|見ますたいです|Take away ます first. 見ます becomes 見, then 見たいです. For “do not want to see,” say 見たくないです.
You want a new bicycle. 新しい自転車が＿＿。|ほしいです|行きたいです|飲みます|A bicycle is a thing you want. ほしい follows the thing marked by が.

invite|Invite a friend and make a request|ませんか・ましょう・ください|listening
To invite someone gently, change ます to ませんか (masen ka). To suggest doing it together, use ましょう (mashō). For a request, put ください (kudasai) after the て form, a special ending you will practise in N4.
一緒に行きませんか。;Issho ni ikimasen ka.;Would you like to go together?
行きましょう。;Ikimashō.;Let’s go.
ここで待ってください。;Koko de matte kudasai.;Please wait here.
A friend invites you for tea. Which accepts?|いいですね。行きましょう。|今日はちょっと…。|行きませんでした。|いいですね means “That sounds nice.” 今日はちょっと… trails off and often means “Today doesn’t work for me.”
Make a suggestion: “Let’s take a break.” 休み＿＿。|ましょう|ました|ませんでした|ましょう invites the listener to join a suggested action.

compare|Compare two things and pick a favourite|より・ほうが・一番
Put the thing you use as a measuring point before より (yori). In A より B のほうが, the description fits B more. Use 一番 (ichiban) to pick the top one in a whole group.
バスより電車のほうが速いです。;Basu yori densha no hō ga hayai desu.;The train is faster than the bus.
どちらが安いですか。;Dochira ga yasui desu ka.;Which of the two is cheaper?
果物の中で桃が一番好きです。;Kudamono no naka de momo ga ichiban suki desu.;Of all fruit, I like peaches best.
犬より猫のほうが小さいです。Which is smaller?|The cat|The dog|Both are equal|Find のほうが. Here it follows 猫, so the cat is smaller. どちら asks about two choices.
“Today is warmer than yesterday.” 昨日＿＿今日のほうが暖かいです。|より|まで|から|Yesterday is the point of comparison. より marks it.
`);
  patterns('N4', `
plain|Switch from polite to everyday verbs|辞書形・ない形・た形
Use the dictionary form with close friends. For a group 2 verb, drop る and add ない for “don’t” or た for the past. For group 1 negatives, shift the last sound to the a row: 書く → 書かない, 買う → 買わない.
朝ご飯を食べる。;Asagohan o taberu.;I eat breakfast.
肉は食べない。;Niku wa tabenai.;I do not eat meat.
昨日、魚を食べた。;Kinō, sakana o tabeta.;I ate fish yesterday.
Which means “I won’t go”?|行かない|行きた|行った|For group 1 past forms, change て to た or で to だ: 行って → 行った. Learn する → しない and 来る → 来ない (konai) separately.
Choose the plain negative of 読む.|読まない|読める|読んだ|The last む changes to ま before ない.

progress|Spot an action or a result|ている・てある
Add いる to the て form for an action going on now. With a change like opening, it can describe the result you see. Use てある when someone deliberately left something ready.
今、本を読んでいます。;Ima, hon o yonde imasu.;I am reading now.
窓が開いています。;Mado ga aite imasu.;The window is open.
窓が開けてあります。;Mado ga akete arimasu.;Someone has left the window open on purpose.
Which suggests someone got the tickets ready?|切符が買ってある|切符を買いたい|切符を買う前|買ってある tells you a person bought the tickets ahead of time. The result is still useful.
Someone prepared the room. 椅子が並べて＿＿。|あります|みます|ください|並べてあります describes chairs arranged on purpose.

rules|Ask permission and explain rules|てもいい・てはいけない・なくてもいい
Start with the action. Add てもいい for “may” or てはいけない for “must not.” Change ない to なくてもいい for “do not need to.”
座ってもいいですか。;Suwatte mo ii desu ka.;May I sit down?
ここで泳いではいけません。;Koko de oyoide wa ikemasen.;You must not swim here.
明日は来なくてもいいです。;Ashita wa konakute mo ii desu.;You do not need to come tomorrow.
Which means homework is required?|しなければならない|しなくてもいい|してはいけない|Replace ない with なければならない for a duty. しなくてもいい makes it optional.
Shoes are forbidden here. 靴を履いて＿＿。|はいけません|もいいです|みたいです|てはいけません tells people that an action is forbidden.

ability|Say what you can do|可能形・ことができる
For group 1, change the final sound to the e row and add る: 読む → 読める. For group 2, replace る with られる. する becomes できる. 来る becomes 来られる (korareru).
漢字が読めます。;Kanji ga yomemasu.;I can read kanji.
生の魚が食べられます。;Nama no sakana ga taberaremasu.;I can eat raw fish.
泳ぐことができます。;Oyogu koto ga dekimasu.;I can swim.
What is the ability form of 書く?|書ける|書かない|書いた|く changes to ける. Another way to say it is 書くことができる. Put the dictionary form before こと.
You can speak Japanese. 日本語が＿＿。|話せます|話しました|話したいです|話す becomes 話せる, then polite 話せます.

experience|Share experiences and sample activities|たことがある・たり
Put a past verb before ことがある to say something happened at least once in your life. For a few examples of what you do, add り to each past verb and finish with する.
京都に行ったことがあります。;Kyōto ni itta koto ga arimasu.;I have been to Kyoto.
馬に乗ったことがありません。;Uma ni notta koto ga arimasen.;I have never ridden a horse.
日曜は読んだり書いたりします。;Nichiyō wa yondari kaitari shimasu.;On Sundays I do things like reading and writing.
What does たり tell you about the list?|There can be other activities.|It gives every step in order.|The actions are forbidden.|たり gives examples. The final します or しました tells you when they happen.
Ask about life experience. 寿司を＿＿ことがありますか。|作った|作り|作って|Use the past 作った before ことがありますか to ask “Have you ever made sushi?”

plans|Tell a plan from a decision|つもり・予定・ことにする
Use a plain nonpast verb plus つもり for what you intend to do. 予定 points to a schedule. ことにする shows you choose; ことになる says the arrangement has been decided.
夏に旅行するつもりです。;Natsu ni ryokō suru tsumori desu.;I intend to travel in summer.
会議は三時に終わる予定です。;Kaigi wa san-ji ni owaru yotei desu.;The meeting is scheduled to end at three.
毎日走ることにしました。;Mainichi hashiru koto ni shimashita.;I decided to run every day.
Which ending highlights your own decision?|ことにした|ことになった|たことがある|した shows a choice you made. なった describes how things were arranged.
The school set the date. 来週試験を受けることに＿＿。|なりました|しました|あります|なりました presents the exam as an arrangement made for the students.

giving|Follow who helps whom|あげる・くれる・もらう
Picture an arrow from the helper to the person helped. Use てあげる when I help someone, てくれる when someone helps me, and てもらう when I describe receiving help.
弟に本を読んであげた。;Otōto ni hon o yonde ageta.;I read a book to my little brother.
姉が手伝ってくれた。;Ane ga tetsudatte kureta.;My big sister helped me.
友達に教えてもらった。;Tomodachi ni oshiete moratta.;I got a friend to teach me.
母が作ってくれた。Who made it?|My mother|I did|My friend|With くれる the helper takes が. With もらう the person you get help from usually takes に.
My friend lent me a pen. 友達がペンを貸して＿＿。|くれた|もらった|ほしい|The friend marked by が is helping the speaker, so choose くれた.

reasons|Connect a reason to a surprise|から・ので・のに
Put the reason before から or ので. ので often sounds softer. Use のに when the result surprises you. After a present noun or な adjective, use なので or なのに.
眠いから寝ます。;Nemui kara nemasu.;I will sleep because I am sleepy.
雨なので家にいます。;Ame na node ie ni imasu.;I am home because it is raining.
雨なのに外で遊んでいます。;Ame na noni soto de asonde imasu.;They are playing outside even though it is raining.
Which ending means “even though it is Sunday”?|日曜なのに|日曜なので|日曜だから|のに marks a result that goes against what you expected. 日曜 is a noun, so add な.
“Even though I studied, I failed.” 勉強した＿＿、落ちた。|のに|ので|から|You expect study to help. のに signals the opposite result.

sequence|Put events in order|前に・後で・ながら
Before 前に use the dictionary form, even when telling a past story. Before 後で use the past form. For two activities by the same person at once, take off ます and add ながら.
寝る前に歯を磨く。;Neru mae ni ha o migaku.;I brush my teeth before bed.
食べた後で散歩した。;Tabeta ato de sanpo shita.;I took a walk after eating.
音楽を聞きながら勉強する。;Ongaku o kikinagara benkyō suru.;I study while listening to music.
In the last sentence, what is the main activity?|Studying|Listening|Walking|The main action comes last. The action with ながら happens beside it.
Fill the gap: “after reading.” 本を＿＿後で|読んだ|読む|読み|Use a completed action before 後で: 読んだ.

describe-noun|Describe the exact thing you mean|名詞を説明する文
Put a little sentence right before the thing it describes. Start with 本 (book). Add 昨日買った (bought yesterday) in front. Now you know which book.
昨日買った本です。;Kinō katta hon desu.;It is the book I bought yesterday.
母が作ったケーキです。;Haha ga tsukutta kēki desu.;It is the cake my mother made.
駅に行くバスです。;Eki ni iku basu desu.;It is the bus that goes to the station.
Which part names the thing in 私が撮った写真?|写真|私|撮った|Look at the last noun. 写真 is a photo. 私が撮った tells you I took it.
Choose “the person who came yesterday.”|昨日来た人|昨日来る人|昨日人が来た|Place the past action 来た directly before 人. The last choice is a complete statement.

reports|Tell what you saw or heard|そうだ・と言う|listening
For a guess from what you see, take い off an い adjective or ます off a verb and add そう. For news you heard, put a whole plain statement before そうだ.
このケーキはおいしそうです。;Kono kēki wa oishisō desu.;This cake looks delicious.
このケーキはおいしいそうです。;Kono kēki wa oishii sō desu.;I hear this cake is delicious.
母は明日来ると言いました。;Haha wa ashita kuru to iimashita.;Mother said she would come tomorrow.
You see dark clouds. Which means “It looks about to rain”?|雨が降りそうだ|雨が降るそうだ|雨が降った|降りそう is a guess from what you see. 降るそう reports news. と marks the words someone said.

change|Describe a change or a goal|なる・ようになる・ために|writing
For a change, turn final い into く before なる. After a noun or な word, use に. Put an ability before ようになった to say you learned to do something.
暖かくなった。;Atatakaku natta.;It got warm.
町が静かになった。;Machi ga shizuka ni natta.;The town became quiet.
漢字が読めるようになった。;Kanji ga yomeru yō ni natta.;I learned to read kanji.
 Which means “in order to study abroad”?|留学するために|留学した後で|留学しながら|Use a dictionary verb plus ために for a goal you choose. Use ように for a hoped-for result like becoming able to read.
`);

  patterns('N5', `
beats|Hear the difference one beat makes|ん・っ・きゃ・長音|scripts
Tap once per beat. A small ゃ, ゅ or ょ joins the sound just before it. The small っ takes a beat of its own: hold back the next consonant. A long vowel lasts two beats. In romaji, a line over a vowel often shows this extra beat.
きって;kitte;Postage stamp
きゃく;kyaku;Guest
おばあさん;obāsan;Grandmother
How many beats are in がっこう?|Four|Three|Two|Tap が・っ・こ・う. The final う stretches the o sound. Compare おばさん (aunt) with おばあさん (grandmother).

sentence|Build a sentence from small parts|は・を・も
A noun names a person or thing. A verb tells what happens. A particle is a small word that gives the part before it a job. In 私はパンを食べます, 私は sets the topic, パンを names what I eat and 食べます tells what I do.
私はパンを食べます。;Watashi wa pan o tabemasu.;I eat bread.
私もパンを食べます。;Watashi mo pan o tabemasu.;I eat bread too.
パンも食べます。;Pan mo tabemasu.;I eat bread as well as something else.
Ken drinks tea. How do you say “I do too”?|私も飲みます。|私を飲みます。|私の飲み物です。|Put も after the extra person or thing. It usually replaces は or を. If everyone knows the drink, you can leave it out.

travel|Ask for directions and follow a route|ここ・そこ・あそこ・まで|vocabulary
ここ means here, そこ means there near you and あそこ means over there. Use どこ to ask where. Mark the starting place with から and the end with まで. Listen for 右 (migi, right) and 左 (hidari, left).
駅はどこですか。;Eki wa doko desu ka.;Where is the station?
ここから駅まで歩きます。;Koko kara eki made arukimasu.;I walk from here to the station.
次の角を右に曲がってください。;Tsugi no kado o migi ni magatte kudasai.;Please turn right at the next corner.
In 家から学校まで, where do you finish?|School|Home|The station|The place before まで is the end of the route. 家 is home and 学校 is school.
`);
  patterns('N4', `
negative|Say what did not happen|ない・なかった・じゃなかった
Start with the plain negative. Change its final い to かった for the past. For ある, use ない. For nouns and な adjectives, use じゃない and じゃなかった in everyday speech.
昨日は行かなかった。;Kinō wa ikanakatta.;I did not go yesterday.
時間がなかった。;Jikan ga nakatta.;There was no time.
昨日は休みじゃなかった。;Kinō wa yasumi ja nakatta.;Yesterday was not a day off.
What is the plain past negative of 来る (kuru)?|来なかった|来ない|来た|来る becomes 来ない (konai), then 来なかった (konakatta). For する, learn しない and しなかった.

duty|Tell a duty from a choice|なければならない・なくてはいけない・なくてもいい
Start with a negative verb such as 行かない. Replace the last い with ければならない to say you must go. なくてはいけない also means must. To give someone a choice, use なくてもいい.
明日は早く起きなければなりません。;Ashita wa hayaku okinakereba narimasen.;I must get up early tomorrow.
薬を飲まなくてはいけません。;Kusuri o nomanakute wa ikemasen.;I have to take my medicine.
今日は来なくてもいいです。;Kyō wa konakute mo ii desu.;You do not have to come today.
Which says homework is required?|宿題をしなければならない。|宿題をしなくてもいい。|宿題をしてはいけない。|しない becomes しなければならない. The other endings make homework optional or forbid it.

explain|Ask for a reason politely|んです・んですが・んですか
Add んです to a plain verb or い adjective to give background. With a present positive noun or な adjective, add なんです. Use んですが before asking for help. A direct どうして can sound demanding, so listen to your tone.
電車が遅れたんです。;Densha ga okureta n desu.;The thing is, my train was late.
今日は休みなんです。;Kyō wa yasumi na n desu.;Actually, today is my day off.
道に迷ったんですが、駅はどこですか。;Michi ni mayotta n desu ga, eki wa doko desu ka.;I am lost. Where is the station?
Explain that you are a student.|学生なんです。|学生だんです。|学生いるんです。|学生 is a noun. In this form the linking だ changes to な before んです.
`);
  patterns('N3', `
decisions|Tell who made the decision|ことにする・ことになる・ことになっている
Ask who chose the action. ことにする presents your decision. ことになる presents the outcome of a decision or arrangement. ことになっている can describe a standing rule.
車を売ることにした。;Kuruma o uru koto ni shita.;I decided to sell my car.
大阪で働くことになった。;Ōsaka de hataraku koto ni natta.;It was arranged that I would work in Osaka.
ここでは靴を脱ぐことになっている。;Koko de wa kutsu o nugu koto ni natte iru.;The rule here is to take off your shoes.
Which ending presents your own choice?|ことにした|ことになった|ことになっている|Look at にした for a decision you made. になった describes how things turned out.

time-window|Act before a chance is gone|うちに・間・間に
Use うちに to act before a situation changes. 間 describes an action lasting through a period. 間に puts an event somewhere inside that period. Draw a line for the period and a dot for the event.
温かいうちに食べてください。;Atatakai uchi ni tabete kudasai.;Please eat it while it is warm.
夏休みの間、毎日泳いだ。;Natsuyasumi no aida, mainichi oyoida.;I swam every day throughout summer vacation.
寝ている間に雨がやんだ。;Nete iru aida ni ame ga yanda.;The rain stopped while I was asleep.
Which ending stresses doing it before it gets dark: 明るい＿帰ろう。|うちに|たびに|ことに|明るいうちに means while it is still light. The chance will disappear at night.

clues|Find what a pronoun points to|これ・そのため・それでも|reading
When a sentence starts with これ or それ, look back. It may refer to a whole event. Replace the pointing word with that event. Then ask if the second sentence gives a result or a surprise.
雪で電車が止まった。;Yuki de densha ga tomatta.;Snow stopped the trains.
そのため、学校に遅れた。;Sono tame, gakkō ni okureta.;As a result, I was late for school.
それでも、試験には間に合った。;Sore demo, shiken ni wa maniatta.;Even so, I made it in time for the exam.
Why was arriving in time surprising?|The student was late for school.|The exam was cancelled.|The train was early.|それでも signals an unexpected result. The student arrived late for school but before the exam started.
`);
  patterns('N2', `
notice|Read the small print on an application|までに・以降・を除く|reading
Read a notice in three passes. Find the deadline. Check whether the named day counts. Finally, look for exclusions. までに sets a deadline, 以降 includes the starting point and を除く leaves something out.
金曜日までにお申し込みください。;Kin’yōbi made ni omōshikomi kudasai.;Please apply by Friday.
月曜日以降にご連絡します。;Getsuyōbi ikō ni gorenraku shimasu.;We will contact you on Monday or later.
受付は毎日九時からです。祝日を除きます。;Uketsuke wa mainichi kuji kara desu. Shukujitsu o nozokimasu.;Reception opens at nine each day except public holidays.
When can a reply promised for 水曜日以降 first arrive?|Wednesday|Tuesday|Thursday|以降 includes the named day. 水曜日 is Wednesday. Check separately for holiday exclusions.

depend|Decide what a result depends on|次第・次第で・次第だ
The word before 次第 matters. A verb stem plus 次第 means as soon as something happens. A noun plus 次第で names a condition that may change the result. At the end, noun plus 次第だ can say what decides the outcome.
準備ができ次第、出発します。;Junbi ga deki shidai, shuppatsu shimasu.;We will leave as soon as we are ready.
天候次第で予定を変えます。;Tenkō shidai de yotei o kaemasu.;We will change the plan depending on the weather.
成功するかどうかは努力次第だ。;Seikō suru ka dō ka wa doryoku shidai da.;Success depends on effort.
In 結果が分かり次第、電話します, when will the call come?|As soon as the result is known|Before the result is known|Only if the result is good|分かり is the stem of 分かります. The sentence promises a time, without setting a condition about good news.

appearance|Separate a first impression from a fact|ように見える・ものの・とは言い切れない|writing
Start with what you observed. Use ように見える for an impression. Use ものの to add a limit to the first point. End with とは言い切れない if the evidence is too weak for a firm claim.
店は混んでいるように見える。;Mise wa konde iru yō ni mieru.;The shop looks busy.
客は増えたものの、売上は変わらない。;Kyaku wa fueta mono no, uriage wa kawaranai.;Although customer numbers rose, sales are unchanged.
経営が順調だとは言い切れない。;Keiei ga junchō da to wa iikirenai.;We cannot say for sure that business is going well.
What does the last sentence leave open?|Business may or may not be going well.|Business has definitely failed.|Business is certain to grow.|言い切れない limits how certain the writer is. It does not prove the opposite conclusion.
`);
  patterns('N1', `
exception|Read a narrow exception in a rule|をもって・ただし・限りではない|reading
First write the main rule in a few words. ただし introduces a qualification. In a formal notice この限りではない says that the preceding rule does not apply in the stated case. Check what condition must be met.
本日をもって受付を終了する。;Honjitsu o motte uketsuke o shūryō suru.;Applications close at the end of today.
ただし、郵送の場合はこの限りではない。;Tadashi, yūsō no baai wa kono kagiri de wa nai.;However, this rule does not apply to submissions by post.
今月末までの消印を有効とする。;Kongetsumatsu made no keshiin o yūkō to suru.;Postmarks up to the end of this month will be accepted.
What determines whether a mailed application meets the exception?|The postmark date|The date the form was printed|The date the office reads it|消印 is the postmark. The exception concerns mail, and the last sentence supplies its deadline.

reluctance|Recognise reluctant agreement|ないでもない・なくもない・とはいえ
Two negatives can leave a small opening for agreement. Read the final clause before deciding whether the speaker accepts a proposal. Understanding someone’s reasons is different from granting permission.
事情は分からないでもない。;Jijō wa wakaranai demo nai.;I can see their circumstances to some extent.
方法がなくもない。;Hōhō ga naku mo nai.;There might be a way.
とはいえ、今回は承認できない。;To wa ie, konkai wa shōnin dekinai.;Even so, I cannot approve it this time.
What is the final decision in this exchange?|Approval is refused this time.|Approval is unconditional.|The speaker understands nothing.|とはいえ turns from a concession to the decision. 承認できない is a refusal.

evidence|Distinguish a link from a cause|相関・因果関係・とは限らない|writing
Two changes can happen together without one causing the other. 相関 is a link between values. 因果関係 is cause and effect. Write the observation first, then name another possible explanation before drawing a conclusion.
気温と売上には相関がある。;Kion to uriage ni wa sōkan ga aru.;There is a correlation between temperature and sales.
広告の影響も考えられる。;Kōkoku no eikyō mo kangaerareru.;Advertising may also have played a role.
相関があっても、因果関係があるとは限らない。;Sōkan ga atte mo, inga kankei ga aru to wa kagiranai.;Even when there is a correlation, there may be no causal link.
What is supported by the first sentence alone?|The two values are related.|Heat caused sales to rise.|Advertising had no effect.|相関 alone gives neither the direction of the link nor proof of a cause. The last sentence warns against that extra step.
`);

  // Give each of the original chapters a short worked problem and a transfer task.
  const guided = `
n5-hiragana|Say か (ka). Add two little marks: が (ga). Now say き (ki) and add a small や. The pair きゃ takes one beat.|Read ぎゃ in one beat.|ぎゃ;gya;A voiced, combined sound|Which takes two beats?|きや|きゃ|ぎゃ
n5-katakana|Tap once for each beat. コー takes two taps because the line holds the vowel. A small ッ takes a silent tap before the next sound.|Tap the beats of カップ.|カップ;kappu;Cup: ka, pause, pu|How many beats are in ケーキ?|Three|Two|Four
n5-particles|Picture a park. If you play there, mark it with で. If your friend is there, mark it with に. Choose the action first.|Say “I read a book in the park.”|公園で本を読みます。;Kōen de hon o yomimasu.;I read a book in the park.|Where does に fit for location?|公園＿犬がいます。|公園＿遊びます。|公園＿本を読みます。
n5-reading|Find a time, then move your finger to the closest action after it. In 朝、走ります, 朝 tells you when and 走ります tells you what.|Read 夜、勉強します and name the time and action.|夜、勉強します。;Yoru, benkyō shimasu.;I study at night.|In 朝、パンを食べます, when is the meal?|Morning|Evening|Noon
n5-writing|Draw a square. For 口, draw the left side down, then the top and right in one stroke. Close the bottom last.|Write 口 three times. Say its reading.|口;kuchi;Mouth|How many pen strokes make 口?|Three|Four|Two
n5-vocab|Start with 日 (day). Put 毎 (every) before it to get 毎日. Keep 毎 and swap 日 for 朝 (morning).|Read the new word.|毎朝;maiasa;Every morning|What does 毎週 mean if 週 means week?|Every week|Next week|Last week
n5-listening|A greeting depends on the time. Say おはようございます in the morning and こんにちは during the day. Save こんばんは for evening.|Greet a neighbour at seven in the evening.|こんばんは。;Konbanwa.;Good evening.|Which greeting fits breakfast?|おはようございます|こんばんは|おやすみなさい
n4-te-form|Group 1 verbs ending in む, ぶ or ぬ take んで. Cross out む in 飲む and add んで. You get 飲んで.|Apply that change to 遊ぶ.|遊んで;asonde;The linking form of “play”|What does 読む become?|読んで|読って|読みて
n4-reading|Make a tiny timeline. In 買い物をした。それから帰った, the shopping happens first. それから moves the story forward.|Write “I ate. Then I slept.”|食べた。それから寝た。;Tabeta. Sorekara neta.;I ate. Then I slept.|Which signals a change of direction instead?|でも|それから|そして
n4-writing|Give your diary a time, an event and a feeling. Write the event in the past. A feeling like “fun” also changes: 楽しい becomes 楽しかった.|Write a diary line about yesterday’s walk.|昨日、散歩した。楽しかった。;Kinō, sanpo shita. Tanoshikatta.;I walked yesterday. It was fun.|Which means “It was cold”?|寒かった|寒くない|寒い
n4-vocab|Turn a description into a way of acting. For な words, replace な with に: 丁寧な人 is a polite person; 丁寧に話す means speak politely.|Ask someone to write carefully.|丁寧に書いてください。;Teinei ni kaite kudasai.;Please write carefully.|Choose “speak quietly.”|静かに話す|静かな話す|静かを話す
n4-listening|Listen to the last few sounds. いいですか asks whether something is OK. ください asks someone to act.|Ask permission to use a phone.|電話を使ってもいいですか。;Denwa o tsukatte mo ii desu ka.;May I use the phone?|Who acts in 窓を開けてください?|The listener|The speaker alone|Nobody
n3-conditionals|If you are giving advice about a plan you just heard, repeat that plan with なら. For an automatic result like ice melting, use と.|A friend is going to Kyoto. Recommend spring.|京都に行くなら、春がいいよ。;Kyōto ni iku nara, haru ga ii yo.;If you are going to Kyoto, spring is good.|Which ending signals an automatic result here: このボタンを押す＿、音が出る。|と|ために|のに
n3-main-idea|Read the first claim. Circle しかし (however). Check what comes after it before deciding what the writer supports.|Find the priority in 速さも大切だ。しかし、安全が第一だ。|安全が第一だ。;Anzen ga daiichi da.;Safety comes first.|Which feature matters too?|Speed|Price|Size
n3-opinion-writing|State one opinion. Ask yourself “Why?” Give a reason with からだ. Then add an example with 例えば.|Explain why you like trains.|電車が好きだ。時間が正確だからだ。;Densha ga suki da. Jikan ga seikaku da kara da.;I like trains because they run on time.|What introduces an example?|例えば|だからこそ|つまり
n3-adverbs|Imagine two scenes. A sudden noise makes your heart beat ドキドキ. Once you know you are safe, you feel ほっとする.|Describe waiting for an exam result with a pounding heart.|結果を待ちながらドキドキした。;Kekka o machinagara dokidoki shita.;My heart pounded as I waited for the result.|Which suggests relief?|ほっとした|ドキドキした|いらいらした
n3-casual-listening|Speech often drops sounds. 何をしているの becomes 何してるの. Restore the missing を and い before translating.|Expand 本読んでる into a full sentence.|本を読んでいる。;Hon o yonde iru.;I am reading a book.|What does 食べてる shorten?|食べている|食べていた|食べられる
n2-advanced-grammar|Separate choice from force. 行くことにした reports a decision. 行かざるを得ない means circumstances leave no choice. For する use せざるを得ない.|Say that you have no choice but to cancel.|中止せざるを得ない。;Chūshi sezaru o enai.;We have no choice but to cancel.|Which part conveys necessity?|ざるを得ない|かもしれない|つもりだ
n2-reading-tone|Check the last line for a question the author answers indirectly. A suggestion ending in べきではないか often invites agreement.|Turn the question into a direct recommendation: 見直すべきではないか。|見直すべきだ。;Minaosu beki da.;We should reconsider it.|What is the writer asking readers to consider?|A review|A ban on discussion|An immediate celebration
n2-formal-writing|Look for an absolute word like 必ず (always). If your evidence only shows a trend, use 傾向がある. Keep the group you actually observed.|Describe a trend toward shorter working hours.|労働時間は短くなる傾向がある。;Rōdō jikan wa mijikaku naru keikō ga aru.;Working hours tend to get shorter.|Which claim is strongest?|必ず減る|減る傾向がある|減る可能性がある
n2-abstract-vocab|Learn nouns with their partner verbs. 状況を把握する means grasp the situation. 問題に対応する means respond to a problem. Memorise the particle too.|Say “We respond to change.”|変化に対応する。;Henka ni taiō suru.;We respond to change.|What follows 状況 before 把握する?|を|で|から
n2-formal-listening|Listen for the destination and the request. 足元にご注意ください asks you to watch your step. The polite ご does not change the action.|Ask passengers to use the west exit.|西口をご利用ください。;Nishiguchi o goriyō kudasai.;Please use the west exit.|Which exit is 東口?|East|South|North
n1-literary-grammar|Take the stem before ます and add つつ for two simultaneous actions. With regret, つつも can mean “even while knowing.”|Express doing nothing despite knowing the problem.|問題を知りつつも、何もしなかった。;Mondai o shiritsutsu mo, nani mo shinakatta.;Despite knowing the problem, I did nothing.|Was the speaker aware of the problem?|Yes|No|Only after acting
n1-dense-reading|A sentence can reject one reason without rejecting the whole idea. Find the reason before から. Then check what the negative ending rules out.|What explanation is ruled out in 安いから選んだのではない。|安さが理由ではない。;Yasusa ga riyū de wa nai.;The low price is not the reason.|In 安いから選んだのではない, what is still true about the choice?|It was made.|It was impossible.|It was reversed.
n1-formal-writing|Keep the claim and delete filler. In 私個人の意見としては、再考する必要があると思う, the first phrase repeats the personal stance. A report can state the need directly.|Rewrite that sentence as a short formal recommendation.|再考が必要である。;Saikō ga hitsuyō de aru.;Reconsideration is necessary.|Which ending keeps the same formal style?|である|だよ|ですよね
n1-idioms|Read 一石二鳥 in parts: one stone, two birds. Ask whether one action gives two benefits. Walking to work can save money and provide exercise.|Sum up the two benefits with an idiom.|徒歩通勤は一石二鳥だ。;Toho tsūkin wa isseki nichō da.;Walking to work brings two benefits at once.|Which fits 一石二鳥?|Learning words while exercising|Repeating one error|Choosing between two losses
n1-formal-listening|Listen past a compliment. In 趣旨は理解できますが, the speaker accepts the intent but が prepares you for a reservation. Write down the action after it.|State the next step in 趣旨は理解できますが、予算を再検討してください。|予算を再検討する。;Yosan o saikentō suru.;Review the budget again.|Does understanding the purpose guarantee approval?|No|Yes|Only for a small budget
`;
  for (const row of guided.trim().split('\n')) {
    const [id, text, prompt, model, q, key, a, b] = row.split('|');
    const lesson = lessons.find(l => l.id === id);
    lesson.blocks.unshift({ type: 'tip', title: 'Start with one idea', text });
    lesson.blocks.push({ type: 'practice', prompt, model: example(model) });
    lesson.quiz.push(question(q, key, [a, b], `${key}. ${text}`));
    lesson.minutes += 3;
  }

  // Phrases stay together so the learner sees what each part contributes.
  const builds = `
n5-identity 私は:as for me 学生:student です:am
n5-point これは:this 私の:my 本:book です:is
n5-time 七時半に:at seven thirty 起き:get up ます:polite ending
n5-verbs 昨日、:yesterday 水を:water 飲み:drink ました:past
n5-where 庭に:in the garden 猫が:a cat います:is there
n5-describe 大きい:big 犬:dog です:is
n5-count りんごを:apples 二つ:two ください:please
n5-likes 音楽が:music 好き:liked です:polite ending
n5-invite 一緒に:together 行き:go ませんか:would you like to
n5-compare バスより:than the bus 電車のほうが:the train 速いです:is faster
n4-plain 朝ご飯:breakfast を:object marker 食べる:eat
n4-progress 今、:now 本を:a book 読んで:read います:in progress
n4-rules ここで:here 泳いで:swim はいけません:must not
n4-ability 漢字が:kanji 読め:can read ます:polite ending
n4-experience 京都に:to Kyoto 行った:went ことがあります:have experienced
n4-plans 夏に:in summer 旅行する:travel つもりです:intend to
n4-giving 弟に:to my brother 本を:a book 読んで:read あげた:as a favour
n4-reasons 眠い:sleepy から:because 寝ます:will sleep
n4-sequence 寝る:go to bed 前に:before 歯を:teeth 磨く:brush
n4-describe-noun 昨日:yesterday 買った:bought 本:book です:is
n4-reports このケーキは:this cake おいし:delicious そうです:looks
n4-change 町が:town 静かに:quiet なった:became
n3-passive 私は:as for me 先生に:by the teacher ほめられた:was praised
n3-causative 母は:mother 子どもを:the child 遊ばせた:let play
n3-pairs 私が:I ドアを:the door 閉めた:closed
n3-prepare 靴を:shoes 履いて:put on みた:tried
n3-certainty 雪が:snow 降る:fall かもしれない:might
n3-purpose 家を:a house 買う:buy ために:in order to 貯金する:save money
n3-timing 今から:starting now 出る:leave ところです:just about to
n3-limits 水:water だけ:only 飲んだ:drank
n3-quotation 行く:go かどうか:whether 決めていない:have not decided
n3-give-reasons 薬の:medicine おかげで:thanks to 治った:recovered
n3-politeness 先生が:teacher いらっしゃい:come respectfully ます:polite ending
n3-contrast 便利な:convenient 一方で、:on the other hand 値段が:price 高い:high
n2-scope 会員:members に限り:only 無料です:free
n2-basis 調査:survey に基づいて:based on 書いた:wrote
n2-risk 洪水:flood の:of おそれがある:there is a risk
n2-exceptions 高ければ:if expensive 良い:good とは限らない:not always
n2-change 日が:daylight 暮れる:fade につれて:as 寒くなった:got colder
n2-deadline 開会:opening に先立って:prior to 説明する:explain
n2-contrast 予想:expectations に反して:contrary to 勝った:won
n2-constraint 約束を:promise 破る:break わけにはいかない:cannot in good conscience
n2-success 考えた:thought 末に:after much 辞めた:quit
n2-emphasis 英語:English ばかりか:not only 中国語も:Chinese too 話す:speak
n2-service 少々:a moment お待ち:wait いただけますか:could you please
n2-data 約:about 百人が:a hundred people 参加した:joined
n1-instant ベルが:bell 鳴る:rings が早いか、:the instant 皆:everyone 走り出した:started running
n1-inevitable 笑わ:laugh ずには:without いられない:cannot stay
n1-conditions 努力:effort なくして:without 成功は:success ない:does not exist
n1-defiance 強風を:strong wind ものともせず:undaunted by 進んだ:pressed on
n1-minimum 名前:name すら:even 知らない:do not know
n1-concede 春:spring とはいえ、:although まだ:still 寒い:cold
n1-worth 称賛:praise に:target particle 値する:deserves
n1-role 教師:teacher たるもの、:as someone in that role 公平である:be fair べきだ:ought to
n1-extent 無責任:irresponsible 極まりない:extremely
n1-unique この町:this town ならではの:unique to 味だ:flavour
n1-inference 多数派が:the majority 必ずしも:always 正しい:right とは言えない:cannot say
n1-revision 結果を:results 踏まえ、:taking into account 案を:the proposal 改める:revise
`;
  for (const row of builds.trim().split('\n')) {
    const [id, ...parts] = row.split(/ (?=[^a-zA-Z ]+?:)/);
    const lesson = lessons.find(l => l.id === id);
    const chunks = parts.map(p => p.split(':'));
    const model = lesson.blocks.find(b => b.type === 'examples').items.find(item => item.jp === chunks.map(c => c[0]).join('') + '。');
    lesson.blocks.splice(3, 0, { type: 'build', chunks, model });
  }
  function reference(slug, caption, rows) {
    const lesson = lessons.find(l => l.id === 'n5-' + slug);
    lesson.blocks.splice(1, 0, { type: 'table', caption,
      headers: ['Japanese', 'Say it', 'What to remember'], rows: rows.map(r => r.split('|')) });
  }
  reference('hiragana', 'Start with five vowel sounds. Tap once for each.', [
    'あ|a|Open your mouth as in “ah.”', 'い|i|Say the vowel in “see” briefly.',
    'う|u|Say a light “oo” with relaxed lips.', 'え|e|Use the vowel in “bed.”',
    'お|o|Make a short “oh.” Keep the sound steady.', 'あお|ao|Blue. Tap twice: a, o.',
    'いえ|ie|House. Tap twice: i, e.', 'いいえ|iie|No. Tap three times: i, i, e.'
  ]);
  reference('identity', 'Swap one question word to ask for different information', [
    '誰ですか。|Dare desu ka.|Who is it?', '何ですか。|Nan desu ka.|What is it?',
    'どこですか。|Doko desu ka.|Where is it?', 'いつですか。|Itsu desu ka.|When is it?',
    'いくらですか。|Ikura desu ka.|How much does it cost?', 'どうですか。|Dō desu ka.|How is it?'
  ]);
  reference('count', 'Learn plain numbers first. Then add a counting word.', [
    '一・二・三|ichi, ni, san|1, 2, 3', '四・五・六|yon, go, roku|4, 5, 6',
    '七・八・九|nana, hachi, kyū|7, 8, 9', '十・十一・十二|jū, jūichi, jūni|10, 11, 12. Put the extra ones after ten.',
    '二十・二十三|nijū, nijūsan|20, 23. Two tens, then add three.', '百・千・万|hyaku, sen, man|100, 1,000, 10,000',
    '三百円|sanbyaku-en|300 yen. Notice how hyaku changes to byaku.'
  ]);
  reference('time', 'Days and dates: look at the character after the number', [
    '今日・明日・昨日|kyō, ashita, kinō|Today, tomorrow, yesterday. These normally stand alone without に.',
    '月・火・水・木・金・土・日|getsu, ka, sui, moku, kin, do, nichi|Add yōbi for weekdays, Monday to Sunday.',
    '一月・四月・七月・九月|ichigatsu, shigatsu, shichigatsu, kugatsu|January, April, July, September. Add gatsu to count months.',
    '一日・二日・三日|tsuitachi, futsuka, mikka|1st, 2nd, 3rd of the month',
    '四日・五日・六日|yokka, itsuka, muika|4th, 5th, 6th',
    '七日・八日・九日・十日|nanoka, yōka, kokonoka, tōka|7th, 8th, 9th, 10th',
    '十四日・二十日・二十四日|jūyokka, hatsuka, nijūyokka|14th, 20th, 24th. Most other dates use the number plus nichi.'
  ]);
  reference('verbs', 'Find the part that stays when you change the ending', [
    '食べる → 食べます|taberu → tabemasu|Eat. For this group, take off る and add ます.',
    '飲む → 飲みます|nomu → nomimasu|Drink. For this group, move the last sound to the i column, then add ます.',
    '行く → 行きます|iku → ikimasu|Go. The last く changes to き.',
    'する → します|suru → shimasu|Do. Learn this special pair by heart.',
    '来る → 来ます|kuru → kimasu|Come. The reading changes too.',
    '毎日行きます。 / 明日行きます。|Mainichi ikimasu. / Ashita ikimasu.|I go every day. / I will go tomorrow. The time word changes the meaning.'
  ]);
  const order = {
    N5: 'hiragana katakana beats listening identity point sentence particles count time verbs where describe likes invite travel compare vocab kanji words writing reading sound',
    N4: 'te-form plain negative progress rules duty ability experience plans giving reasons explain sequence describe-noun reports change vocab kanji words reading writing listening sound',
    N3: 'conditionals pairs passive causative prepare decisions certainty purpose timing time-window limits quotation give-reasons politeness adverbs kanji words contrast clues main-idea opinion-writing casual-listening sound',
    N2: 'advanced-grammar scope basis risk exceptions change deadline notice depend contrast constraint success emphasis abstract-vocab kanji words data reading-tone appearance formal-writing service formal-listening sound',
    N1: 'literary-grammar instant inevitable conditions defiance minimum concede reluctance worth role extent unique idioms kanji words inference exception dense-reading revision evidence formal-writing formal-listening sound'
  };
  for (const level of levels) {
    const exam = exams[level];
    const kanji = [...new Map(window.JP_KANJI.filter(k => k.level === level)
      .map(({example: e}) => [e.word, { ...e, jp: e.word }])).values()];
    const words = window.JP_VOCAB.filter(v => v.level === level)
      .map(v => ({ ...v, jp: v.term, en: v.meaning }));
    for (const [isKanji, items] of [[true, kanji], [false, words]]) {
      const slug = isKanji ? 'kanji' : 'words';
      const quiz = items.slice(-5).map((item, i) => check(items, items.length - 5 + i, 'en', 'jp', 'Find the word for:'));
      const blocks = [{ type: 'list', ordered: true, title: 'Work in small groups', items: [
        'Read four words. Say the Japanese once while looking at the reading.',
        'Cover the reading. Point to a word, say it and write it once.',
        'Hide the Japanese. Can you write the word from its meaning? Check each character before you move on.'
      ] }];
      for (let i = 0; i < items.length; i += 4) {
        const group = items.slice(i, i + 4);
        blocks.push({ type: 'table', caption: `Group ${i / 4 + 1}`, headers: ['Word', 'Reading', 'Romaji', 'Meaning'],
          rows: group.map(w => [w.jp, w.kana, w.romaji, w.en]) });
        if (!isKanji) blocks.push({ type: 'examples', title: 'See the words in use', items: group.map(w => w.example) });
        blocks.push({ type: 'practice', prompt: `Without looking, write the word for “${group[0].en}”.`, model: group[0] });
      }
      const id = add(level, slug, isKanji ? 'Read kanji in whole words' : 'Use new words in sentences',
        isKanji ? '漢字の読み方' : '言葉の使い方', isKanji ? 'scripts' : 'vocabulary',
        isKanji ? 'A character can have more than one sound. Read it with its neighbours to find the right one.' : 'Learn what each word means and which words go with it.',
        [`Read ${items.length} words aloud.`, 'Write a word from memory and check its spelling.'], blocks, quiz);
      items.slice(0, 10).forEach((item, i) => {
        const task = isKanji ? check(items, i, 'jp', 'kana', 'Choose the reading for')
          : check(items, i, 'jp', 'en', 'What does this word mean here?');
        exam.push({ ...task, skill: isKanji ? 'Kanji' : 'Vocabulary', id, passage: isKanji ? '' : item.example.jp });
      });
    }
    const readingId = byLevel(level).find(l => l.category === 'reading').id;
    for (const row of window.JP_READING[level]) {
      const [passage, q1, a1, b1, c1, q2, a2, b2, c2, explain] = row.split('|');
      for (const task of [question(q1, a1, [b1, c1], explain), question(q2, a2, [b2, c2], explain)]) {
        exam.push({ ...task, passage, skill: 'Reading', id: readingId });
      }
    }
    const audioTasks = window.JP_LISTEN[level].map((row, i) => {
      const [jp, romaji, en, q, a, b, c] = row.split('|');
      return { model: { jp, romaji, en }, clip: `${level}-${i}`, task: question(q, a, [b, c], `${jp} (${romaji}) — ${en}`) };
    });
    const id = add(level, 'sound', 'Listen for the key detail', '聞き取り', 'listening',
      'Hear five short messages. Find the action, time or decision before you look at the words.',
      ['Pick out the detail that answers a question.', 'Repeat a full sentence at the speaker’s pace.'],
      [{ type: 'list', title: 'Three listens', ordered: true, items: [
        'Read the question. Listen once without looking at the script.',
        'Listen again. Say the answer, then open the script to check.',
        'Play the message again and speak just behind the voice. Copy the pauses.'
      ] }, ...audioTasks.map(t => ({ type: 'practice', clip: t.clip, prompt: t.task.q, model: t.model }))],
      audioTasks.map((t, i) => ({ ...check(audioTasks.map(x => x.model), i, 'jp', 'en', ''), q: 'Choose the meaning of the recording.', clip: t.clip })));
    for (const w of words.slice(-5)) {
      const i = words.indexOf(w);
      exam.push({ ...check(words, i, 'jp', 'en', ''), q: 'What does the spoken word mean?', speak: w.kana, skill: 'Listening', id: `${level.toLowerCase()}-words` });
    }
    for (const t of audioTasks) exam.push({ ...t.task, clip: t.clip, skill: 'Listening', id });
  }
  const sequence = levels.flatMap(level => order[level].split(' ').map(slug => `${level.toLowerCase()}-${slug}`));
  lessons.sort((a, b) => sequence.indexOf(a.id) - sequence.indexOf(b.id));
  for (const lesson of lessons.filter(l => l.category === 'listening')) {
    for (const block of lesson.blocks) {
      if (block.type === 'passage') block.clip = `lesson-${lesson.id}`;
      if (block.type === 'examples') block.items.forEach((item,i) => { item.clip = `lesson-${lesson.id}-${i}`; });
    }
  }
  const beats = lessons.find(l=>l.id==='n5-beats');
  beats.blocks[1].text += ' Compare きて (kite, come) with きって (kitte, stamp). Tap き・て, then き・っ・て.';
  beats.blocks.at(-1).text = 'Write きって, きゃく and おばあさん from memory. Check the size of っ and ゃ. Tap three, two and five beats respectively.';
  beats.objectives = ['Count beats in a word.', 'Recognise a pause, a combined sound and a long vowel.'];
})();

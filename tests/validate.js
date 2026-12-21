// Run against the loaded app in a separate browser profile. No saved lessons are changed.
(() => {
  const errors = [];
  const check = (condition,message) => { if (!condition) errors.push(message); };
  const unique = a => new Set(a).size===a.length;
  const valid = x => typeof x==='string' && !!x.trim() && !/undefined|�/.test(x);
  const q = selector => document.querySelector(selector);
  const original = location.href;
  function nav(path) {
    history.replaceState(null,'','#/'+path);
    dispatchEvent(new Event('hashchange'));
    check(!/undefined|NaN|�/.test(q('#app').textContent),path+' text');
    check(document.documentElement.scrollWidth<=innerWidth+1,path+' width');
  }
  function question(item,id) {
    check(valid(item.q) && valid(item.explain) && valid(item.options[item.answer]) &&
      unique(item.options) && item.options.every(valid) && item.options.length>=2,id+': '+item.q);
  }
  check(unique(JP_LESSONS.map(l=>l.id)),'duplicate lesson');
  check(unique(JP_VOCAB.map(v=>v.term)),'duplicate vocabulary');
  check(unique(JP_KANJI.map(k=>k.char)),'duplicate kanji');
  check(JP_KANJI.filter(k=>k.joyo).length===2136,'Joyo count');
  for (const word of JP_VOCAB) check([word.term,word.romaji,word.kana,word.meaning].every(valid)&&word.answers.some(a=>/[a-z]/i.test(a)),word.term);
  for (const k of JP_KANJI) check(valid(k.meaning)&&k.strokes&&k.on.length+k.kun.length&&k.answers.length,k.char);
  for (const level of JP_LEVEL_ORDER) {
    const lessons=JP_LESSONS.filter(l=>l.level===level);
    nav('level/'+level);
    q('.word-bank').open=true;
    check(document.documentElement.scrollWidth<=innerWidth+1,level+' vocabulary width');
    check(document.querySelectorAll('.lesson-card').length===lessons.length,level+' menu');
    const words=JP_VOCAB.filter(w=>w.level===level);
    const sets=Array.from({length:Math.ceil(words.length/20)},(_,i)=>JP_DECKS.getDeck('vocab',level+'-'+(i+1)).cards).flat();
    check(sets.length===words.length&&sets.every((c,i)=>c.prompt===words[i].term),level+' sets');
    for (const cat of Object.keys(JP_CATEGORIES)) check(lessons.some(l=>l.category===cat),level+' missing '+cat);
    for (const l of lessons) {
      nav('lesson/'+l.id);
      check(q('.lesson-title')?.textContent===l.title && l.quiz.length>=4 && l.objectives.length && l.blocks.length,l.id);
      for (const b of l.blocks) {
        if (b.type==='table') check(b.rows.every(r=>r.length===b.headers.length),l.id+' columns');
        if (b.type==='build') check(b.chunks.every(c=>c.length===2&&c.every(valid))&&b.model.jp===b.chunks.map(c=>c[0]).join('')+'。',l.id+' build');
        for(const ex of b.type==='examples'?b.items:b.model?[b.model]:[]) check([ex.jp,ex.en,ex.romaji].every(valid),l.id+' model');
      }
      if (l.category==='listening') check(q('.lesson-blocks [data-speak]'),l.id+' missing audio');
      l.quiz.forEach((item,i)=>{
        question(item,l.id);
        q(`[data-qi="${i}"][data-oi="${item.answer}"]`)?.click();
      });
      check(document.querySelectorAll('.quiz-item.is-correct').length===l.quiz.length,l.id+' scoring');
      q('#retry-quiz')?.click();
      check(!q('.quiz-item.is-answered'),l.id+' retry');
    }
    check(JP_EXAMS[level].length===50,level+' review length');
    for (const item of JP_EXAMS[level]) {
      question(item,level);
      check(lessons.some(l=>l.id===item.id),level+' review lesson');
    }
    const paper=makePaper(level);
    check(paper.length===80,level+' mock length');
    paper.forEach((item,i)=>{
      check(valid(item.q)&&item.options.length===(i<60?4:3)&&unique(item.options)&&item.options.every(valid),level+' mock '+i);
      if (i>=60) check(item.clip&&valid(item.explain),level+' clip '+i);
    });
  }
  history.replaceState(null,'',original);
  dispatchEvent(new Event('hashchange'));
  return {width:innerWidth,lessons:JP_LESSONS.length,quiz:JP_LESSONS.reduce((n,l)=>n+l.quiz.length,0),words:JP_VOCAB.length,errors};
})()

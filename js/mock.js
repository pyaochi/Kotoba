(() => {
  const times = {N5:[20,40,30], N4:[25,55,35], N3:[30,70,40], N2:[105,50], N1:[110,55]};
  window.renderMock = (app,level,esc) => {
    const paper = makePaper(level);
    const minutes = times[level];
    const grammar=paper.findIndex(q=>q.skill==='Grammar');
    const reading=paper.findIndex(q=>q.skill==='Reading');
    const listening=paper.findIndex(q=>q.skill==='Listening');
    const starts = minutes.length===3 ? [0,grammar,listening] : [0,listening];
    const names = minutes.length===3 ? ['Vocabulary','Grammar & reading','Listening'] : ['Language knowledge & reading','Listening'];
    const key = `kotoba.mock.v1.${level}`;
    const audio = new Audio();
    const lv = JP_LEVELS[level];
    let saved = true, timer, session, closed = false;
    function fresh() {
      const choices = paper.map(item => {
        const ids = item.options.map((_,i)=>i);
        if (item.reply) return ids.sort((a,b)=>Number(item.options[a])-Number(item.options[b]));
        for (let i=ids.length-1;i>0;i--) {
          const j = Math.floor(Math.random()*(i+1));
          [ids[j],ids[i]] = [ids[i],ids[j]];
        }
        return ids;
      });
      return {section:0,index:0,deadline:0,answers:paper.map(()=>null),played:[],choices};
    }
    try {
      const s = JSON.parse(localStorage.getItem(key));
      if (s?.answers?.length===paper.length && s.choices?.length===paper.length &&
          Number.isInteger(s.section) && s.section>=0 && s.section<=starts.length &&
          Number.isInteger(s.index) && paper[s.index] && Array.isArray(s.played) && Number.isFinite(s.deadline)) session=s;
    } catch { saved=false; }
    session ||= fresh();
    const end = () => starts[session.section+1] ?? paper.length;
    const unanswered = () => session.answers.slice(starts[session.section],end()).filter(a=>a===null).length;
    const root = document.createElement('article');
    root.className = 'container container--narrow exam mock-paper';
    root.style.cssText = `--lv:${lv.color};--lv-soft:${lv.soft}`;
    app.replaceChildren(root);
    root.innerHTML = `<a class="back-link" href="#/level/${level}">← ${level} chapters</a>
      <h1 class="page-title">${level} mock exam</h1><p id="save-alert" role="alert"></p><div class="exam-body" tabindex="-1"></div>`;
    const body = root.querySelector('.exam-body');
    function save() {
      try { localStorage.setItem(key,JSON.stringify(session)); } catch { saved=false; }
      if (!saved) root.querySelector('#save-alert').textContent='Saving unavailable. Keep this tab open.';
    }
    function stop() {
      clearInterval(timer);
      audio.pause();
      audio.onended=null;
    }
    function finish() {
      stop();
      session.section++;
      session.deadline=0;
      session.index=starts[session.section] ?? 0;
      save();
      show();
    }
    function tick() {
      if (!session.deadline) return;
      const left = Math.ceil((session.deadline-Date.now())/1000);
      if (left<=0) return finish();
      body.querySelector('[role=timer]').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
    }
    function intro() {
      const s=session.section;
      body.innerHTML=`<p class="eyebrow">${s?'Section complete · Take a break':'Before you begin'}</p>
        <p>${paper.length} questions in Japanese. Choose one answer per question. This shorter practice paper uses the <a class="text-link" href="https://info.jees-jlpt.jp/myjlpt/precautions.html" target="_blank" rel="noopener">JLPT time limits</a>. Your result is a raw score. The JLPT uses scaled scores.</p>
        <ol class="lesson-list">${names.map((name,i)=>`<li>${i<s?'✓ ':''}${name} · ${(starts[i+1]??paper.length)-starts[i]} questions · ${minutes[i]} min</li>`).join('')}</ol>
        <p>Start each section when ready. The timer keeps running if you leave. You can change written answers until time runs out or you finish the section. Blank answers count as incorrect.</p>
        <p>Listening moves forward only. Play each recording once, then choose your answer. For spoken replies, select the number you hear. Check your volume first.</p>
        <div class="mock-tools"><button class="btn btn--ghost" data-test>♪ Test sound</button>
        <button class="btn btn--primary" data-start>Start ${names[s]} · ${minutes[s]} min →</button></div>
        <a class="text-link" href="#/exam/${level}">Untimed 50-question review with replays →</a>`;
    }
    function question() {
      const {index:i,section:s,answers,choices,played} = session;
      const item=paper[i];
      const start=starts[s];
      const heard=played.includes(i);
      body.innerHTML=`<div class="mock-clock"><span>${item.skill} · ${i+1} / ${paper.length}</span><strong role="timer"></strong></div>
        <section class="quiz-box" lang="ja">
        ${item.passage?`<p class="passage-jp">${esc(item.passage)}</p>`:''}
        <p class="quiz-q">${esc(item.q)}</p>
        ${item.clip?`<button class="btn btn--ghost lesson-audio" data-play ${heard?'disabled':''}>${heard?'Played':'♪ Play once'}</button>`:''}
        <div class="quiz-options">${choices[i].map((id,j)=>`<button class="quiz-option" data-answer="${id}" aria-pressed="${answers[i]===id}" ${item.clip&&!heard?'disabled':''}><span class="quiz-letter">${j+1}</span>${esc(item.options[id])}</button>`).join('')}</div></section>
        <div class="mock-tools">
        ${!item.clip&&i>start?'<button class="btn btn--ghost" data-prev>← Previous</button>':''}
        ${i+1<end()?'<button class="btn btn--primary" data-next>Next →</button>':''}
        ${!item.clip||i+1===end()?`<button class="btn ${i+1===end()?'btn--primary':'btn--ghost'}" data-finish>${item.clip?'Submit exam':'Finish section'}</button>`:''}
        </div><div data-confirm></div>
        ${item.clip?'':`<p data-count></p><nav aria-label="Answer sheet" class="mock-map">${paper.slice(start,end()).map((_,j)=>`<button data-go="${start+j}" aria-current="${i===start+j}" class="${answers[start+j]!==null?'answered':''}">${start+j+1}</button>`).join('')}</nav>`}`;
      update();
      tick();
    }
    function update() {
      const i=session.index;
      const answer=session.answers[i];
      body.querySelectorAll('[data-answer]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.answer===answer)));
      const count=body.querySelector('[data-count]');
      if (count) {
        count.textContent=`Answer sheet · ${unanswered()} blank · Green means answered`;
        body.querySelector(`[data-go="${i}"]`).classList.toggle('answered',answer!==null);
      }
    }
    function results() {
      const correct=i=>session.answers[i]===0;
      const score=paper.filter((_,i)=>correct(i)).length;
      const groups=['N4','N5'].includes(level)?['Language knowledge & reading','Listening']:['Language knowledge','Reading','Listening'];
      const bounds=groups.length===2?[0,listening,paper.length]:[0,reading,listening,paper.length];
      const review=paper.map((item,i)=>`<details class="exam-review ${correct(i)?'':'missed'}">
        <summary>${i+1} · ${correct(i)?'Correct':'Review'} · ${esc(item.q)}</summary>
        ${item.passage?`<p class="passage-jp">${esc(item.passage)}</p>`:''}
        <p>Your answer: ${esc(item.options[session.answers[i]]??'Blank')}</p>
        <p><strong>Answer: ${esc(item.options[0])}</strong></p>${item.explain?`<p>${esc(item.explain)}</p>`:''}
        ${item.clip?`<audio controls preload="none" src="assets/audio/${item.clip}.mp3"></audio>`:''}
        </details>`).join('');
      body.innerHTML=`<h2 class="quiz-title">${score} / ${paper.length} correct · ${Math.round(score*100/paper.length)}%</h2>
        <p>Raw practice scores. These cannot predict a certified JLPT result.</p>
        <ul class="lesson-list">${groups.map((name,j)=>`<li>${name} · ${paper.slice(bounds[j],bounds[j+1]).filter((_,i)=>correct(i+bounds[j])).length} / ${bounds[j+1]-bounds[j]}</li>`).join('')}</ul>
        <div class="mock-tools"><a class="btn btn--primary" href="#/level/${level}">Review chapters</a><button class="btn btn--ghost" data-retake>Retake exam</button></div>
        <div data-confirm></div><label><input type="checkbox" data-errors> Show only missed questions</label>${review}`;
    }
    function show() {
      stop();
      if (session.section===names.length) results();
      else if (!session.deadline) intro();
      else {
        if (session.deadline<=Date.now()) return finish();
        question();
        timer=setInterval(tick,500);
      }
      body.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:'instant'});
    }
    function confirmAction(message,action) {
      const box=body.querySelector('[data-confirm]');
      box.innerHTML=`<p>${message}</p><div class="mock-tools"><button class="btn btn--primary" data-yes>Confirm</button><button class="text-btn" data-no>Cancel</button></div>`;
      box.querySelector('[data-yes]').onclick=()=>{ if(session.deadline&&Date.now()>=session.deadline) finish(); else action(); };
      box.querySelector('[data-no]').onclick=()=>box.replaceChildren();
      box.querySelector('[data-no]').focus();
    }
    body.onclick=event=>{
      const button=event.target.closest('button');
      if (!button || !body.contains(button)) return;
      if (session.deadline && Date.now()>=session.deadline) return finish();
      const d=button.dataset;
      const i=session.index;
      if ('start' in d) session.deadline=Date.now()+minutes[session.section]*60000;
      else if ('test' in d) {
        audio.src='assets/audio/30a2.mp3';
        audio.play().catch(()=>{button.textContent='Check sound permissions and retry';});
        return;
      } else if ('play' in d) {
        button.disabled=true;
        button.textContent='Playing…';
        audio.src=`assets/audio/${paper[i].clip}.mp3`;
        audio.onended=()=>button.textContent='Played';
        audio.play().then(()=>{
          if (closed||!body.contains(button)) return;
          session.played.push(i);
          save();
          body.querySelectorAll('[data-answer]').forEach(b=>b.disabled=false);
        }).catch(()=>{
          button.disabled=false;
          button.textContent='Playback failed · Retry';
        });
        return;
      } else if ('answer' in d) {
        session.answers[i]=+d.answer;
        body.querySelector('[data-confirm]').replaceChildren();
        save();
        update();
        return;
      } else if ('go' in d) session.index=+d.go;
      else if ('prev' in d) session.index--;
      else if ('next' in d) {
        if (paper[i].clip && session.answers[i]===null) return confirmAction('Leave this question blank? You cannot return.',()=>{session.index++;save();show();});
        session.index++;
      } else if ('finish' in d) return confirmAction(`${unanswered()} unanswered. Lock this section permanently?`,finish);
      else if ('retake' in d) return confirmAction('Replace this score and all answers?',()=>{session=fresh();save();show();});
      else return;
      save();
      show();
    };
    body.onchange=e=>{
      if (e.target.matches('[data-errors]')) body.querySelectorAll('.exam-review:not(.missed)').forEach(el=>el.hidden=e.target.checked);
    };
    save();
    show();
    return ()=>{closed=true;stop();};
  };
})();

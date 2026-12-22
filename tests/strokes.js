// Run in the loaded website in a separate Chrome test profile.
(() => {
  const q = s => document.querySelector(s);
  const errors = [];
  const original = location.href;
  const initial = localStorage.getItem('kotoba.blankPad') === 'true';
  let accepted = 0, rejected = 0;
  for (const script of ['hiragana','katakana']) {
    history.replaceState(null,'','#/kana/'+script);
    dispatchEvent(new Event('hashchange'));
    for (const blank of [false,true]) {
      if (q('#trace-blank').checked !== blank) q('#trace-blank').click();
      for (let i=0;i<104;i++) {
        const canvas=q('#trace-canvas');
        const rect=canvas.getBoundingClientRect();
        const paths=[...document.querySelectorAll('.trace-stroke')];
        const result=q('.trace-result');
        const tag=`${script} ${i} blank=${blank}`;
        const sound=q('.trace-mode .kana-preview-romaji').getBoundingClientRect();
        const example=q('.kana-example, .kana-fallback').getBoundingClientRect();
        if (q('.kana-preview') || Math.abs(sound.left+sound.width/2-rect.left-rect.width/2)>1 ||
            sound.left<q('.trace-mode label').getBoundingClientRect().right ||
            sound.right>q('#trace-undo').getBoundingClientRect().left || example.top<rect.bottom)
          errors.push(tag+' layout');
        if (!getComputedStyle(q('.trace-wrap')).backgroundImage.includes('repeating-linear-gradient')) errors.push(tag+' grid missing');
        if (!paths.length || (getComputedStyle(q('.trace-svg')).visibility==='hidden')!==blank) errors.push(tag);
        function draw(path,reverse=false) {
          const matrix=path.getScreenCTM();
          const length=path.getTotalLength();
          for(let j=0;j<=48;j++) {
            const p=path.getPointAtLength(length*(reverse?48-j:j)/48).matrixTransform(matrix);
            canvas.dispatchEvent(new PointerEvent(j===0?'pointerdown':j===48?'pointerup':'pointermove',{
              pointerType:blank?'touch':'mouse', pointerId:17,
              clientX:p.x+(blank?rect.width*.012:0), clientY:p.y
            }));
          }
        }
        paths.forEach((path,j)=>{
          draw(path,true);
          if(result.dataset.state!=='retry') errors.push(`${tag} reverse ${j}`);
          else rejected++;
          draw(path);
          if(result.dataset.state!=='pass') errors.push(`${tag} ${j} ${result.textContent}`);
          else accepted++;
        });
        if(!result.textContent.includes('Complete')) errors.push(tag+' incomplete');
        if (!blank) {
          q('#trace-blank').click();
          const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
          if (pixels.some(Boolean) || !q('#trace-undo').disabled || !result.textContent.startsWith('0 of'))
            errors.push(tag+' existing ink after enabling No guides');
          draw(paths[0]);
          q('#trace-blank').click();
          if (result.dataset.state!=='pass') errors.push(tag+' lost ink when restoring guides');
        }
        q('#trace-undo').click();
        if(result.textContent.includes('Complete')) errors.push(tag+' undo');
        q('#trace-clear').click();
        if(!result.textContent.startsWith('0 of')) errors.push(tag+' clear');
        q('[data-step-by="1"]').click();
      }
    }
  }
  if(q('#trace-blank').checked!==initial) q('#trace-blank').click();
  history.replaceState(null,'',original);
  dispatchEvent(new Event('hashchange'));
  return {accepted,rejected,failures:errors.length,examples:errors.slice(0,6)};
})()

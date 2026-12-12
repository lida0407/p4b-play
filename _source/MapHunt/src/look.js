const descriptionIcon='<svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11a10 10 0 1 0-10 11c4 0 2-3 2-5s2-2 4-2a4 4 0 0 0 4-4Z"/><circle cx="7" cy="12" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="16" cy="8" r="1"/></svg>';
function startDescriptions() {
  const active=stages[trip.at]?.description && !completed(trip.at);
  const index=active?trip.at:stages.findIndex((s,i)=>s.description&&!completed(i));
  startStages(index<0?descriptionStart:index);
}
function lookFeedback() {
  const gender=descriptionGenders[clue.gender];
  if(solved){
    if(clue.mode==='dress'){
      const from=descriptionText(clue.item,clue.adjectives).phrase;
      const to=clue.targets[clue.answer].phrase;
      return `<b>Brawo!</b> ${clue.en}${from===to?'':' <span class="verbPair" lang="pl">'+from+' → '+to+'</span>'}`;
    }
    return `<b>Brawo!</b> ${clue.en} · ${gender}`;
  }
  if(translated) return clue.en+(clue.mode==='endings'?' · '+gender:'');
  if(selected!==-1){
    const t=clue.targets[selected];
    if(clue.mode==='endings')return `${polishTag(t.label)} is ${t.gender}. Try again.`;
    return `${polishTag(t.adjective)} · ${t.adjectives.map(a=>mapWords.get(a).en).join(' ')}. Try again.`;
  }
  if(clue.mode==='dress')return 'Tap a garment or drag it to the fox.';
  if(clue.mode==='endings')return 'Which adjective fits this noun?';
  return 'Choose the matching picture.';
}
function lookChoice(i,position,mark,state) {
  const t=clue.targets[i];
  const attrs=`id="look${i}" onclick="answerTrip(${i})" ${solved?'disabled':''}`;
  if(clue.mode==='endings'){
    const end=t.label.endsWith('kie')?2:1;
    return `<button class="endingChoice ${mark}" ${attrs}><span lang="pl">${t.label.slice(0,-end)}<strong>${t.label.slice(-end)}</strong></span>${state}</button>`;
  }
  const dress=clue.mode==='dress', replay=solved&&!dress;
  const control=replay?`id="look${i}" onclick="readPL(clue.targets[${i}].pl,this)"`:attrs;
  const drag=dress&&!solved?'onpointerdown="carryGarment(event,'+i+')"':'';
  return `<button class="motionChoice lookChoice ${mark}" ${control} ${drag}
    aria-label="${replay?'Hear '+t.pl+'. ':''}${t.en}">
    <span class="motionWindow">${descriptionArt.scene(clue.item,t.adjectives,dress)}
      <span class="sceneLetter">${state||'ABC'[position]}</span></span>
    ${replay?'<span class="motionCaption">'+soundIcon+polishTag(t.adjective)+'</span>':''}</button>`;
}
// Earlier layers in a trio have already been solved. A wrong garment is only
// a preview and never changes the saved outfit.
function outfitAt(k,choice) {
  const outfit={},start=k-k%3;
  const rows=stages[dressingRoom].clues;
  for(let n=start;n<=k;n++){
    const c=rows[n];
    const i=n===k?choice:c.answer;
    if(i>=0) outfit[['top','scarf','hat'][n%3]]={item:c.item,words:c.targets[i].adjectives};
  }
  return outfit;
}
function descriptionBoard(buttons) {
  if(clue.mode==='endings')return `<div class="genderBoard">
    <div class="nounArt">${descriptionArt.scene(clue.item,clue.adjectives)}</div>
    <div class="endingList">${buttons}</div></div>`;
  if(clue.mode==='dress'){
    return `<div class="wardrobe">
      <div id="dressedFox">${descriptionArt.fitting(outfitAt(stepNo,selected),solved)}</div>
      <div class="rack">
        <div class="outfitCount">Outfit ${1+Math.floor(stepNo/3)} of 4 <span>${[0,1,2].map(n=>n<stepNo%3||n===stepNo%3&&solved?icon('ok'):'<i></i>').join('')}</span></div>
        <div class="lookRow">${buttons}</div></div>
      </div>`;
  }
  return `<div class="lookRow">${buttons}</div>`;
}
let cancelCarry=null;
function carryGarment(e,i) {
  if(solved || !e.isPrimary || e.button!==0) return;
  cancelCarry?.();
  const target=e.currentTarget,fox=$('#dressedFox');
  const id=e.pointerId, x=e.clientX,y=e.clientY;
  let copy=null;
  function onMove(event){
    if(event.pointerId!==id || (!copy&&Math.hypot(event.clientX-x,event.clientY-y)<8))return;
    if(!copy) {
      copy=target.querySelector('.motionArt').cloneNode(true);
      copy.classList.add('carrying');
      document.body.append(copy);
    }
    copy.style.left=event.clientX+'px';
    copy.style.top=event.clientY+'px';
    fox.classList.toggle('canDrop',inside(event));
  }
  function inside(event){
    const r=fox.getBoundingClientRect();
    return event.clientX>=r.left && event.clientX<=r.right && event.clientY>=r.top && event.clientY<=r.bottom;
  }
  function end(event){
    if(event.pointerId!==id)return;
    const drop=copy && inside(event);
    clear();
    if(drop)answerTrip(i);
    else if(copy){
      // A missed drag must not turn into a tap on the captured button.
      const block=e=>{e.preventDefault();e.stopImmediatePropagation()};
      target.addEventListener('click',block,{once:true,capture:true});
      setTimeout(()=>target.removeEventListener('click',block,true),0);
    }
  }
  function clear(){
    copy?.remove();
    fox.classList.remove('canDrop');
    cancelCarry=null;
    target.removeEventListener('pointermove',onMove);
    target.removeEventListener('pointerup',end);
    target.removeEventListener('lostpointercapture',clear);
    target.removeEventListener('pointercancel',clear);
  }
  cancelCarry=clear;
  target.setPointerCapture(id);
  target.addEventListener('pointermove',onMove);
  target.addEventListener('pointerup',end);
  target.addEventListener('lostpointercapture',clear);
  target.addEventListener('pointercancel',clear);
}

const miniHelp={
  trails:'Tap an arrow beside the fox or use the arrow keys. Follow the directions in order to uncover the trail.',
  orders:'Tap groceries to pack the order. Tap a group in the basket to put one back. Pack the right amounts in any order.',
  sentences:'Listen and tap the words in the order you hear them. Tap a placed word to return it. The last two stages include an extra tile.'
};
function startMini(id){
  const group=miniGroups.find(g=>g.id===id);
  if(!group)return;
  const active=stages[trip.at]?.mini===id && !completed(trip.at);
  const next=active?trip.at:stages.findIndex((s,i)=>s.mini===id&&!completed(i));
  startStages(next<0?group.first:next);
}
function openMinis(){
  const target=stages[trip.at]?.mini || stages.find((s,i)=>s.mini&&!completed(i))?.mini;
  pickStage(target||'trails');
}
function miniLinks(){
  return Object.keys(miniNames).filter(id=>id!==clue.mode).map(id=>
    `<button onclick="startMini('${id}')">${miniIcon(id)} ${miniNames[id]}</button>`).join('');
}
function finishMini(next){
  const mode=clue.mode;
  const titles={trails:'You found all four trails.',orders:'You packed all 24 orders.',sentences:'You rebuilt all 24 sentences.'};
  const nextName=miniNames[stages[next].mini];
  stopLine();
  dialog(miniNames[mode]+' complete!', `<div class="tripEnd">
    <h3>Brawo! ${titles[mode]}</h3>
    <p>Open the book beside a stage to practise its six clues again.</p>
    <button class="primary" onclick="startStages(${next})">${nextName?'Play '+nextName:'Continue Map Hunt'}</button>
    <button class="soft" onclick="pickStage('${mode}')">Review stages</button></div>`);
}

// A draft only lives for this clue. Hints, narration and incorrect guesses
// can redraw it without clearing the player's work or changing their save.
let draft,bank;
function resetMini(){
  draft=[];
  bank=[];
  if(clue.mode==='sentences'){
    bank=shuffle(clue.extra?[...clue.tiles,clue.extra]:clue.tiles);
    if(bank.slice(0,clue.tiles.length).join(' ')===clue.answer)bank.push(bank.shift());
  }
}
function trailPosition(){
  return draft.reduce(followTrail,clue.from);
}
function itemCount(id){
  return draft.filter(value=>value===id).length;
}
function miniEntry(){
  if(clue.mode==='trails')return draft.join('');
  if(clue.mode==='orders')return clue.goods.map(itemCount).join('');
  return draft.map(i=>bank[i]).join(' ');
}
function miniReady(){
  if(clue.mode==='orders')return draft.length>0;
  return draft.length===(clue.mode==='trails'?clue.answer.length:clue.tiles.length);
}
function miniMismatch(){
  if(clue.mode==='orders')return clue.goods.findIndex((id,i)=>itemCount(id)!==+clue.answer[i]);
  if(clue.mode==='sentences')return clue.tiles.findIndex((word,i)=>word!==bank[draft[i]]);
  return [...clue.answer].findIndex((dir,i)=>draft[i]!==dir);
}
function miniFeedback(){
  const mode=clue.mode;
  if(solved)return `<b>Brawo!</b> ${clue.en}`;
  const miss=miniMismatch();
  let note='';
  if(selected!==-1){
    const why=mode==='trails'?`Check move ${miss+1}.`:
      mode==='sentences'?`Word ${miss+1} differs from the recording.`:
      'Check the number of '+stallGoods[clue.goods[miss]][5]+'.';
    note=`<b>Try again.</b> ${why} `;
  }
  if(translated){
    const tip=mode==='trails'?routeArrows(clue.answer):mode==='orders'?miniSolution(clue):
      (miss>=0?`Word ${miss+1} · <span lang="pl">${clue.tiles[miss]}</span>`:'');
    return note+(mode!=='sentences'||listenFirst?clue.en+' ':'')+`<b>${tip}</b>`;
  }
  if(note)return note;
  if(mode==='trails')return 'Tap an arrow beside the fox.';
  if(mode==='orders')return 'Tap to pack. Tap the basket item to remove one.';
  return 'Tap the words in the order you hear.'+(clue.extra?' One tile is extra.':'');
}
function miniRefresh(focus){
  selected=-1;
  if(clue.mode!=='orders' && miniReady()){
    answerTrip(miniEntry());
    return;
  }
  // Keep the illustration running while the player edits the sentence.
  const panel=$('#miniPlay');
  if(panel){
    panel.innerHTML=miniContent('');
    $('#tripNote').innerHTML=miniFeedback();
    $('#announce').textContent=miniSummary();
    if(stillActions)syncMotion();
    if(focus && !$(focus)?.disabled)$(focus)?.focus?.({preventScroll:true});
  }
}
function miniSummary(){
  if(clue.mode==='trails') return draft.length+' moves. '+draft.map(d=>trailDirection[d]).join(', ');
  if(clue.mode==='orders') return 'Basket. '+(clue.goods.filter(itemCount).map(id=>itemCount(id)+' '+stallGoods[id][itemCount(id)===1?4:5]).join(', ')||'Empty');
  return miniEntry() || 'No words yet.';
}
function miniPick(value){
  if(solved || !stages[stage].mini)return;
  let focus;
  if(clue.mode==='trails'){
    if(miniReady() || !Object.hasOwn(trailStep,value) || followTrail(trailPosition(),value)<0)return;
    focus='#trailMap';
  } else if(clue.mode==='orders'){
    if(!clue.goods.includes(value)||itemCount(value)>=5)return;
    focus='#add-'+value;
  } else {
    if(miniReady()||!Number.isInteger(value)||!bank[value]||draft.includes(value))return;
    const available=bank.map((_,i)=>i).filter(i=>i!==value&&!draft.includes(i));
    focus='#tile'+(available.find(i=>i>value)??available[0]);
  }
  draft.push(value);
  miniRefresh(focus);
}
function miniRemove(i){
  if(solved||!Number.isInteger(i)||i<0||i>=draft.length)return;
  const [v]=draft.splice(i,1);
  miniRefresh(clue.mode==='orders'?'#add-'+v:clue.mode==='sentences'?'#tile'+v:'#trailMap');
}
function miniRetry(){
  if(solved||selected===-1)return;
  if(clue.mode==='orders'){
    const i=miniMismatch(),id=clue.goods[i];
    if(itemCount(id)>+clue.answer[i])draft.splice(draft.lastIndexOf(id),1);
    miniRefresh('#add-'+id);
  } else {
    draft.length=Math.max(0,miniMismatch());
    miniRefresh(clue.mode==='trails'?'#trailMap':'#miniPlay .loose:not(:disabled)');
  }
}
function miniClear(){
  if(!solved){draft=[];miniRefresh(clue.mode==='trails'?'#trailMap':clue.mode==='orders'?'.goodsBtn':'#tile0')}
}
// A dashboard deep link starts with focus on the document itself.
document.addEventListener('keydown',e=>{
  if(modal.open || wordCard.open || solved || e.altKey || e.ctrlKey || e.metaKey || e.repeat ||
     clue?.mode!=='trails' || !$('.miniGame.trails'))return;
  const dir={ArrowUp:'U',ArrowRight:'R',ArrowDown:'D',ArrowLeft:'L'}[e.key];
  if(dir){e.preventDefault();miniPick(dir)}
  if(e.key==='Backspace'){e.preventDefault();miniRemove(draft.length-1)}
});
function miniControls(next){
  if(solved)return `<div class="miniTools done">${next}</div>`;
  const order=clue.mode==='orders',miss=selected!==-1;
  const extra=order&&miss&&itemCount(clue.goods[miniMismatch()])>+clue.answer[miniMismatch()];
  const fix=miss ? `<button class="huntStart" id="miniRetry" onclick="miniRetry()">${order?(extra?'Remove one':'Keep packing'):'Redo from '+(miniMismatch()+1)}</button>`:'';
  const empty=draft.length===0?'disabled':'';
  return `<div class="miniTools">
    <button class="undoMini" onclick="miniRemove(draft.length-1)" ${empty}>${miniIcon('undo')} Undo</button>
    <button onclick="miniClear()" ${empty}>Clear</button>
    ${fix || (order?`<button id="miniCheck" class="huntStart" ${empty} onclick="answerTrip(miniEntry())">${icon('ok')} Check</button>`:'')}
  </div>`;
}
function trailBoard(next){
  const miss=selected!==-1&&!solved?miniMismatch():-1;
  const at=trailPosition();
  const moves=Object.keys(trailStep).map(d=>{
    const loc=followTrail(at,d);
    if(loc<0||miniReady())return '';
    const x=(66+92*(loc%5))/5,y=(57+82*Math.floor(loc/5))/3.6;
    return `<button class="trailMove" data-dir="${d}" style="left:${x}%;top:${y}%" aria-label="Move ${trailDirection[d]}" onclick="miniPick('${d}')">${trailArrow[d]}</button>`;
  }).join('');
  const slots=[...clue.answer].map((_,i)=>`<span class="${i===miss?'wrongStep':i<draft.length?'taken':''}">${trailArrow[draft[i]]||i+1}</span>`).join('');
  const compass=stages[stage].pl==='Wyspa skarbów';
  return `<div id="trailMap" tabindex="-1" aria-label="Trail map. Use the arrow keys.">${trailArt(stage-miniStart,clue.from,draft,solved)}${moves}</div>
    <div class="trailPlan">
      <div class="miniCaption">${miniIcon('trails')} Your path <span>${draft.length} / ${clue.answer.length}</span></div>
      <div class="trailSlots">${slots}</div>
      ${compass?'<p class="compassKey">↑ North　→ East　↓ South　← West</p>':''}
      ${miniControls(next)}
    </div>`;
}
function marketBoard(next){
  const {goods}=clue;
  const shelf=goods.map((id,i)=>{
    const amount=itemCount(id),name=stallGoods[id][4];
    return `<button id="add-${id}" class="goodsBtn${!solved&&selected!==-1&&miniMismatch()===i?' checkGoods':''}" onclick="miniPick('${id}')" aria-label="Add one ${name}. ${amount} packed" ${solved||amount>=5?'disabled':''}>
      ${draw(id)}<b>${amount===5?'5':'+'}</b></button>`;
  }).join('');
  const packed=goods.filter(itemCount).map(id=>`<button class="packed${!solved&&selected!==-1&&clue.goods[miniMismatch()]===id?' overpacked':''}" aria-label="Remove one ${stallGoods[id][4]}. ${itemCount(id)} packed" onclick="miniRemove(draft.lastIndexOf('${id}'))" ${solved?'disabled':''}>
    ${draw(id)}<b>${itemCount(id)}</b>${solved?'':'<i>−</i>'}</button>`).join('');
  return `<div class="miniStall">${marketCanopy(solved)}
    <div class="goodsShelf ${goods.length===6?'six':''}">${shelf}</div></div>
    <div class="marketPack"><div class="miniCaption">${miniIcon('orders')} Your basket <span>${draft.length}</span></div>
    <div class="packedRow">${packed||'<span>Tap an item to add it here</span>'}</div>
    ${miniControls(next)}</div>`;
}
function sentenceDesk(next){
  const miss=selected!==-1&&!solved?miniMismatch():-1;
  const chosen=draft.map((b,i)=>`<button class="placed${i===miss?' wrongStep':''}" lang="pl" onclick="miniRemove(${i})" ${solved?'disabled':''}>${bank[b]}${i===draft.length-1&&solved?'.':''}</button>`).join('');
  const words=bank.map((word,i)=>`<button id="tile${i}" class="loose${draft.includes(i)?' used':''}" lang="pl"
    onclick="miniPick(${i})" ${miniReady()||draft.includes(i)?'disabled':''}>${word}</button>`).join('');
  return `<div class="miniCaption">${miniIcon('sentences')} Your sentence <span>${draft.length} / ${clue.tiles.length}</span></div>
    <div class="writingLine">${chosen||'<span>Tap a word to begin</span>'}</div>
    ${solved?'':`<div class="tileBank">${words}</div>`}
    ${miniControls(next)}`;
}
function miniContent(next){
  return clue.mode==='trails'?trailBoard(next):clue.mode==='orders'?marketBoard(next):sentenceDesk(next);
}
function miniBoard(next){
  const scene=clue.mode==='sentences'?`<div class="storyPhoto">${illustrateAction(...clue.scene.split(' '),'sentence')}</div>`:'';
  return `<div class="miniFrame${solved?' miniWon':''}">${scene}<div id="miniPlay">${miniContent(next)}</div></div>`;
}

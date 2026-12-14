const shiftHelp={
  detectives:'Inspect the lost items to hear the second clue. Compare both clues before giving an item back. You can reopen any item.',
  dispatcher:'Read the destination and times. Choose a tram, then send the passenger from its platform. Use revised times if there’s a delay.',
  kitchen:'Tap an ingredient, then tap a tool. You can prepare two ingredients in either order. For mixing or serving, choose the dish.'
};
const shiftNext={detectives:'Next case',dispatcher:'Next trip',kitchen:'Next step'};
const shiftUnit={detectives:'Case',dispatcher:'Trip',kitchen:'Step'};
const luggageNames={bag:'bag',pack:'backpack',case:'suitcase',basket:'basket',box:'box',gift:'present'};
const shiftGroup=id=>shiftGroups.find(g=>g.id===id);
function startShift(id){
  const group=shiftGroup(id);
  if(!group)return;
  const resume=stages[trip.at]?.shift===id&&!completed(trip.at)?trip.at:stages.findIndex((s,i)=>s.shift===id&&!completed(i));
  startStages(resume<0?group.first:resume);
}
function openMissions(){
  const target=stages[trip.at]?.shift||stages.find((s,i)=>s.shift&&!completed(i))?.shift;
  pickStage(target||'detectives');
}
function shiftLinks(){
  return shiftGroups.filter(g=>g.id!==clue.mode).map(g=>
    `<button onclick="startShift('${g.id}')">${shiftIcon(g.id)} ${g.name}</button>`).join('');
}
function finishShift(next){
  const g=shiftGroup(clue.mode);
  const nextName=shiftGroup(stages[next].shift)?.name;
  const line={detectives:'You solved all 30 cases.',dispatcher:'You found a tram for every passenger on all 40 trips.',kitchen:'You made all ten recipes with Felek.'};
  stopLine();
  dialog(g.name+' complete!',`<div class="tripEnd">
    ${missionReward(stage)}
    <h3>${line[g.id]}</h3><p>Open a stage dictionary to hear the Polish again.</p>
    <button class="primary" onclick="startStages(${next})">${nextName?'Play '+nextName:'Continue Map Hunt'}</button>
    <button class="soft" onclick="pickStage('${g.id}')">Review stages</button></div>`);
}
function shiftDictionary(index){
  return stages[index].clues.map((c,j)=>{
    if(c.more)return dictionaryRow(c,j*2,'')+dictionaryRow({pl:c.more,en:c.translation},j*2+1,`<b>${c.result}</b><br>${c.why}`);
    return dictionaryRow(c,j,`<b>${c.result}</b><br>${c.why}`);
  });
}
function missionReward(index){
  const lesson=stages[index],{shift}=lesson,g=shiftGroup(shift);
  const count=stages.slice(g.first,g.end).filter((_,j)=>completed(g.first+j)).length;
  const text={detectives:'Case files closed',dispatcher:'Shifts complete',kitchen:'Recipes made'}[shift];
  const mark=shift==='kitchen'?dishArt(lesson,prepHistory(lesson,lesson.clues.length),true):shiftIcon(shift);
  return `<div class="missionReward">${mark}<div><b>${text} · ${count}/${g.end-g.first}</b>
    <div class="missionStamp">${stages.slice(g.first,g.end).map((_,j)=>`<i class="${completed(g.first+j)?'filled':''}">${completed(g.first+j)?icon('ok'):j+1}</i>`).join('')}</div>
    </div></div>`;
}
// Only validated task ids from the lesson can enter a restored board.
if(!S.missions||typeof S.missions!=='object'||Array.isArray(S.missions))S.missions={};
let jobBoard;
function resetShift(){
  const prior=!completed(stage)&&S.missions[stage]?.step===stepNo?S.missions[stage]:null;
  const ids=clue.options?.map((_,i)=>i)||clue.rows?.map((_,i)=>i)||clue.tools;
  const validOrder=Array.isArray(prior?.order)&&prior.order.length===ids.length&&ids.every(i=>prior.order.includes(i));
  const order=clue.rows?ids:validOrder?prior.order:shuffle([...ids]);
  const opened=clue.options?order.filter(i=>Array.isArray(prior?.opened)&&prior.opened.includes(i)):[];
  const pick=clue.options?opened.includes(prior?.pick):clue.rows?ids.includes(prior?.pick):false;
  const done=clue.items?.filter(id=>Array.isArray(prior?.done)&&prior.done.includes(id))||[];
  jobBoard={order,opened,pick:pick?prior.pick:null,done:done.length===clue.items?.length?[]:done,
    tool:null,miss:'',replay:'',recent:null};
}
function saveBoard(){
  if(!completed(stage)){
    const {order,pick,opened,done}=jobBoard;
    S.missions[stage]={step:stepNo,order,pick,opened,done};
    save();
  }
}
function refreshBoard(focus){
  tripScreen();
  $('#announce').textContent=$('#tripNote').textContent;
  if(focus)$(focus)?.focus?.({preventScroll:true});
}
function preparedShift(i){
  if(clue.mode==='kitchen')return i===clue.verb&&clue.items.every(id=>jobBoard.done.includes(id));
  return i===jobBoard.pick&&jobBoard.order.includes(i)&&(!clue.options||jobBoard.opened.includes(i));
}
function chooseService(i){
  if(solved||!stages[stage].shift||!jobBoard.order.includes(i)||clue.mode==='kitchen')return;
  const first=clue.options&&!jobBoard.opened.length;
  jobBoard.pick=i;jobBoard.miss=jobBoard.replay='';
  if(clue.options&&!jobBoard.opened.includes(i))jobBoard.opened.push(i);
  saveBoard();
  refreshBoard('#service'+i);
  if(first)listenEvidence(false);
}
function listenEvidence(slow){
  readPL(clue.more,$(slow?'#proofSlow':'#proofVoice'),slow);
}
function confirmService(){
  const i=jobBoard.pick;
  if(solved||clue.mode==='kitchen'||!preparedShift(i))return;
  if(i===clue.answer){answerTrip(i);return}
  if(clue.options){
    const outside=clue.options[i][0]!==clue.options[clue.answer][0];
    jobBoard.miss=outside?'Check the label against the first clue.':'Check what’s inside against the second clue.';
    jobBoard.replay=outside?clue.pl:clue.retry||clue.more;
    refreshBoard('#service'+i);
    readPL(jobBoard.replay,$(outside?'#tripHear':clue.retry?'#caseRetry':'#proofVoice'));
  }else{
    const row=clue.rows[i];
    const reason=tramRule(clue,row);
    const reasonText={
      place:'This tram goes to the '+tramStops[row.stop][1]+'. Check the destination.',
      line:'Right destination, different line. Listen for the number.',
      exact:'Check the departure time in the first time column.',
      early:'That departure is too early. Look for a later tram.',
      late:'It arrives at '+tramTime(row.arrive)+'. You need to arrive before '+tramTime(clue.at)+'.',
      last:'That tram leaves too late. Check the revised departure.',
      missed:'You need five minutes to change. The earliest possible departure is '+tramTime(clue.at)+'.'
    };
    jobBoard.miss=reasonText[reason]||(clue.rule==='last'?'There’s a later tram before the deadline.':'There’s an earlier tram that works. Check the departure times.');
    refreshBoard('#service'+i);
  }
}
function kitchenName(id){
  return id==='dish'?'dish':id==='cream'?'sour cream':id==='strawberry'?'strawberries':food[id].en;
}
function prepHistory(lesson,step,partial=[]){
  const history=lesson.clues.slice(0,step).flatMap(c=>c.items.map(id=>[id,c.verb]));
  for(const id of partial)history.push([id,lesson.clues[step].verb]);
  return history;
}
function cookChoice(id,isTool=false){
  if(solved||clue.mode!=='kitchen')return;
  const b=jobBoard;
  if(isTool){
    if(!clue.tools.includes(id))return;
    b.tool=b.tool===id?null:id;
  }else{
    if(![...stages[stage].pantry,'dish'].includes(id)||b.done.includes(id))return;
    b.pick=b.pick===id?null:id;
  }
  b.miss='';b.recent=null;
  if(!b.pick||!b.tool)return refreshBoard((isTool?'#tool-':'#food-')+id);
  if(!clue.items.includes(b.pick)){
    b.miss=(clue.items[0]==='dish'?'Choose the dish to work on everything together.':
      b.pick==='dish'?'Choose an ingredient first.':'Check the ingredient. You picked '+kitchenName(b.pick)+'.');
    b.pick=null;b.tool=null;
    return refreshBoard('#tripHear');
  }
  if(b.tool!==clue.verb){
    b.miss='You picked the right item. Listen for the action and try another tool.';
    const previous=b.tool;b.tool=null;
    return refreshBoard('#tool-'+previous);
  }
  b.recent=b.pick;
  b.done.push(b.pick);
  b.pick=b.tool=null;
  if(b.done.length===clue.items.length)return answerTrip(clue.verb);
  saveBoard();refreshBoard('#tripHear');
}
function shiftFeedback(){
  const b=jobBoard;
  const guidance=()=>{
    if(solved)return `<b>Brawo!</b> ${clue.en}`;
    if(b.miss)return b.miss;
    if(clue.mode==='detectives')return !b.opened.length?
      `Inspect a ${luggageNames[stages[stage].container]} to hear the second clue.`:'Match the label and the contents, then give it back.';
    if(clue.mode==='dispatcher')return clue.rule==='transfer'?'Allow 5 min. Take the next tram.':'Choose a tram, then tap Send.';
    if(b.pick)return 'Choose a tool for the '+kitchenName(b.pick)+'.';
    if(b.tool)return 'Choose what to '+cookActions[b.tool][0].toLowerCase()+'.';
    if(b.done.length)return 'One ready! Use the same tool on the other ingredient.';
    return 'Choose an ingredient or the dish, then a tool.';
  };
  return guidance()+(translated&&!solved?`<span class="shiftHint">${clue.en}</span>`:'');
}
function shiftBoard(){
  return clue.options?caseBoard():clue.rows?tramBoard():cookBoard();
}

function caseBoard(){
  const {container,art}=stages[stage],b=jobBoard;
  const witness=[['squirrel','Ruda'],['fox','Felek'],['cat','Mela']][stepNo];
  const type=luggageNames[container];
  const opened=b.opened.length>0,show=translated||solved;
  const clue2=opened?`<div class="extraProof"><div>
    ${listenFirst&&!show?'<b>Listen to clue two</b>':`<b lang="pl">${clue.more}</b>`}
    ${show?`<small>${clue.translation}</small>`:''}</div>
    <div><button id="proofVoice" aria-label="Listen to clue two" onclick="listenEvidence(false)">${soundIcon}</button>
    <button id="proofSlow" onclick="listenEvidence(true)" aria-label="Slow pronunciation of clue two">Slow</button></div></div>`:
    `<div class="extraProof lockedProof">${shiftIcon('detectives')}<b>What’s inside?</b></div>`;
  const cards=b.order.map((i,j)=>{
    const [tag,enTag,style,goods]=clue.options[i],item=caseItem(goods);
    const chosen=b.pick===i,open=b.opened.includes(i);
    const label=show&&enTag!==tag?`<small>${enTag}</small>`:'';
    const contents=(open||solved)?`${item.id==='book'?picnicArt(6,0):draw(item.id)}<span lang="pl">${item.label}</span>`:'Inspect';
    return `<button id="service${i}" class="caseCard ${chosen?(solved?'jobDone':b.miss?'miss':'chosen'):''}"
        onclick="chooseService(${i})" aria-pressed="${chosen}" ${solved?'disabled':''}>
      <span class="caseLetter">${'ABCD'[j]}</span>${lostArt(container,style,open||solved)}
      <b lang="pl">${tag}</b>${label}<span class="caseContents ${open?'opened':''}">${contents}</span>
    </button>`;
  }).join('');
  const chosen=b.pick===null?'':type+' '+ 'ABCD'[b.order.indexOf(b.pick)];
  const retry=b.replay&&b.replay===clue.retry?`<div class="witnessRetry"><button id="caseRetry" onclick="readPL(clue.retry,this)">${soundIcon}<span lang="pl">${clue.retry}</span></button><button id="retrySlow" onclick="readPL(clue.retry,this,true)">Slow</button></div>`:'';
  return `<div id="missionBoard" class="caseBoard">
    <div class="witnessView">${pic(art,'witnessBg')}${pic(witness[0],'witnessPortrait')}
      <div class="witnessNote"><span>${witness[1]} · Clue 2</span>${clue2}</div>
    </div>
    <div class="caseDesk">
      <div class="caseOptions count${b.order.length}">${cards}</div>${retry}
      <div class="commitRow">${solved?`<strong class="stampWon">${icon('ok')} Case solved</strong>`:
        `<button id="confirmService" onclick="confirmService()" ${chosen?'':'disabled'}>${chosen?'Return '+chosen:'Choose an item'} ${icon('arrow')}</button>`}
      </div>
    </div></div>`;
}
function tramBoard(){
  const b=jobBoard,chosen=clue.rows[b.pick],show=translated||solved;
  const origin=clue.origin===null?'Centrum':tramStops[clue.origin][0];
  const passenger=[['squirrel','Ruda'],['fox','Felek'],['cat','Mela']][clue.rider];
  const place=clue.origin===null?origin:`${origin} · ${tramTime(clue.change)}`;
  const heading=`<div class="railRow railHead"><span>Line</span><span>To</span><span>Departs</span><span>Arrives</span><span>Plat.</span></div>`;
  const rows=clue.rows.map((r,i)=>{
    const [stop,en]=tramStops[r.stop];
    const changed=r.delay>0;
    return `<button id="service${i}" class="railRow ${chosen===r?(solved?'jobDone':b.miss?'miss':'chosen'):''}"
      aria-pressed="${chosen===r}" onclick="chooseService(${i})" ${solved?'disabled':''}>
      <span><b>${r.line}</b></span><span lang="pl">${stop}${show?`<small>${en}</small>`:''}</span>
      <span class="${changed?'delayed':''}">${changed?`<s>${tramTime(r.plan)}</s>`:''}${tramTime(r.leave)}</span>
      <span>${tramTime(r.arrive)}</span><span>${r.platform}</span></button>`;
  }).join('');
  const info=clue.rule==='transfer'?`<small>Change here · 5 min</small>`:
    clue.rows.some(r=>r.delay)?'<small>Delay · Use the revised times</small>':'';
  return `<div id="missionBoard" class="tramBoard">
    <div class="station">
      <div class="stationView">${stopArt(chosen,solved)}${solved?'':pic(passenger[0],'rider')}</div>
      <div class="stationLabel">${shiftIcon('dispatcher')}<div><b>${passenger[1]} · <span lang="pl">${place}</span></b>${info}</div></div>
    </div>
    <div class="departures"><div class="railTable">${heading}${rows}</div>
      <div class="commitRow">${solved?`<strong class="stampWon">${icon('ok')} ${tramStops[chosen.stop][0]} · ${tramTime(chosen.arrive)}</strong>`:
        `<button id="confirmService" onclick="confirmService()" ${chosen?'':'disabled'}>${chosen?'Send from platform '+chosen.platform:'Choose a tram'} ${icon('arrow')}</button>`}</div>
    </div></div>`;
}
function cookBoard(){
  const lesson=stages[stage],b=jobBoard;
  const history=prepHistory(lesson,stepNo,b.done),finished=solved&&stepNo===lesson.clues.length-1;
  const prep=id=>history.filter(([key])=>key===id).at(-1)?.[1];
  const names={wash:'Washed',cut:'Sliced',peel:'Peeled',squeeze:'Squeezed',spread:'Spread',crush:'Crushed',grate:'Grated',pour:'Poured',add:'Added'};
  const selected=id=>b.pick===id?'chosen':b.done.includes(id)?'jobDone':'';
  const disabled=id=>solved||b.done.includes(id)?'disabled':'';
  const label=id=>id==='cream'?'śmietana':id==='strawberry'?'truskawki':id==='cookie'?'ciastka':food[id].pl;
  const ingredients=lesson.pantry.map(id=>`<button id="food-${id}" class="foodPick ${selected(id)}" aria-pressed="${b.pick===id}"
      onclick="cookChoice('${id}')" ${disabled(id)}>
      ${pantryArt(id,prep(id))}<b lang="pl">${label(id)}</b>${b.done.includes(id)?icon('ok'):''}
      <small>${translated?kitchenName(id):names[prep(id)]||''}</small></button>`).join('');
  const tools=b.order.map(id=>`<button id="tool-${id}" aria-pressed="${b.tool===id}" onclick="cookChoice('${id}',true)"
      class="toolPick ${b.tool===id?'chosen':solved&&id===clue.verb?'jobDone':''}" ${solved?'disabled':''}>
      ${toolArt(id)}<b>${cookActions[id][0]}</b></button>`).join('');
  const count=clue.items.length>1?`<span>${b.done.length}/${clue.items.length} ready</span>`:'';
  return `<div id="missionBoard" class="cookBoard">
    <div class="cookScene">${pic('kitchen','cookBg')}${pic('fox','cookFox')}<div class="counterTop"></div>
      <button id="food-dish" class="dish ${selected('dish')}" aria-pressed="${b.pick==='dish'}" onclick="cookChoice('dish')" ${disabled('dish')}>
       ${dishArt(lesson,history,finished)}<b>${finished?'Ready!':'Dish'}</b></button>
    </div><div class="cookBench">
       <div class="cookHeading">Ingredients ${count}</div><div class="prepGrid">${ingredients}</div>
       <div class="cookHeading">Tools</div><div class="prepGrid">${tools}</div></div>
  </div>`;
}

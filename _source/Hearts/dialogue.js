function tipText(t){return t.replace(/\[([^\]]+)\]/gu,(_,text)=>words(text))}
function currentLine(g){
  const s=g.scene;
  if(g.stage==='ball')return ballLines(g)[s.step];
  if(g.stage!=='meeting')return null;
  const m=meeting(g);
  if(s.step==='ask')return [g.me,EXTRA.lines[11]];
  if(s.step==='accept')return [s.id,EXTRA.lines[12]];
  if(s.step==='start')return [s.id,m.start];
  if(s.step==='say')return [g.me,m.answers[s.choice].line];
  if(s.step==='response')return [s.id,m.answers[s.choice].reply];
  return [s.id,m.focus];
}
function autoLine(g){
  const line=currentLine(g);
  if(line&&g.scene.step!=='choose')say(...line,false,true);
}
function sceneFrame(g,m){
  const f=g.friends[g.scene.id];
  return Array.isArray(m.frame)?m.frame[f.route]:m.frame;
}
function actors(g,ending=false){
  const s=g.scene,f=g.friends[s.id],ball=['ball','ending'].includes(g.stage);
  const partnerWear=ball?2:s.visit!==null?(s.visit%2):[0,1,1,0,2][Math.max(0,f.n-(g.stage==='result'?1:0))];
  const playerWear=ball?2:g.wear;
  const playerSpeaking=currentLine(g)?.[0]===g.me;
  const flirt=s.visit!==null?s.date:[0,2,3].includes(f.n-(g.stage==='result'?1:0))&&s.choice===1;
  let mood=0,playerMood=0;
  if(ball){
    playerMood=s.step===0?2:s.step>=4?(s.romance?3:1):0;
    mood=s.step===0?0:s.step===1?2:s.step===2?0:s.step===3?(f.dating?3:0):playerMood;
  }else if(g.stage==='result'||s.step==='response'){
    mood=flirt||s.farewell===7?3:partnerWear===0?0:1;
    playerMood=flirt?3:playerWear===0?0:1;
  }else{
    if(s.step==='accept')mood=3;
    else if(s.visit===null&&f.n===2)mood=2;
    else if(s.step==='test'&&partnerWear===0)mood=1;
    else if(s.step==='choose'&&f.dating)mood=3;
    if(s.step==='say')playerMood=flirt?3:0;
    else if(s.step==='ask')playerMood=3;
    else if(mood===2)playerMood=2;
  }
  return `<div class="actors ${ending?'finalPair':''}" aria-hidden="true">
    <div class="actor player ${playerSpeaking?'active':''}"><img data-art="${storyPack.actorArt?.(g,g.me,playerMood)||g.me+outfitPose(playerWear,playerMood)}" alt=""></div>
    <div class="actor partner ${!playerSpeaking?'active':''}"><img data-art="${storyPack.actorArt?.(g,s.id,mood)||s.id+outfitPose(partnerWear,mood)}" alt=""></div>
  </div>`;
}
function playback(){
  return `<span class="audio">${round('replay','Replay Polish','sound')}${button('slow','0.7×','slow','quiet')}</span>`;
}
function speechBlock(g,hide=false){
  const [id,line]=currentLine(g);
  return `<div class="line"><div class="lineHead"><div lang="pl">${sentence(id,line)}</div>${playback()}</div>
    ${hide?'':prefs.translations||g.scene.step==='choose'||g.scene.reveal?`<div class="translation">${en(line)}</div>`:button('reveal','Show English','book','quiet reveal')}</div>`;
}
function taskOptions(g){
  return alternatives(meeting(g).focus,g.day*33+IDS.indexOf(g.scene.id));
}
function puzzleWords(g){
  const w=pl(meeting(g).focus).split(' ');
  let order=shuffle(w.map((_,i)=>i),g.day+IDS.indexOf(g.scene.id)*41);
  if(order.every((x,i)=>x===i))order.push(order.shift());
  return {w,order};
}
function exercise(g){
  const s=g.scene,m=meeting(g),mode=practiceMode(g);
  const warn=s.wrong.length>0;
  const hint=button('hint',s.hint?'Hide hint':'Hint','light','quiet');
  const lead=`<div class="lessonTop"><b>${mode==='build'?'Rebuild the Polish line':mode==='listen'?(prefs.muted?'Choose the Polish translation':'Listen and pick the line you hear'):'What does this mean?'}</b>${hint}</div>`;
  const clue=s.hint?`<div class="clue">${mode==='meaning'?tipText(m.tip):mode==='listen'?(prefs.muted?tipText(m.tip):en(m.focus)):sentence(s.id,m.focus)}</div>`:'';
  let body;
  if(mode==='build'){
    const {w,order}=puzzleWords(g);
    body=`<div class="lineHead"><b>${en(m.focus)}</b><span class="audio">${inspectBtn(m.focus,s.id)}${playback()}</span></div>
      <div class="chips built" lang="pl">${s.built.map((n,i)=>puzzleChip(w[n],i,true)).join('')||'<span lang="en">Tap the words below</span>'}</div>
      <div class="chips" lang="pl">${order.map(n=>puzzleChip(w[n],n,false,s.built.includes(n))).join('')}</div>
      ${selectedWord(g)||'<small>Tap a book to look up a word without moving it.</small>'}`;
  }else{
    body=(mode==='listen'?prefs.muted?`<b>${en(m.focus)}</b>`:`<div class="lineHead listen"><span>${Array.from({length:16},(_,i)=>'<i style="height:'+(8+(i*19%26))+'px"></i>').join('')}</span>${playback()}</div>`:speechBlock(g,true))+
      `<div class="multi">${taskOptions(g).map((a,i)=>choiceWithWords('guess',i,a,mode==='listen',s.wrong.includes(i),a===m.focus?s.id:'') ).join('')}</div>`;
  }
  return lead+body+clue+(warn?`<p class="try" role="status">${mode==='build'?'Listen again and try that word order once more.':mode==='listen'?(prefs.muted?'Try a different translation.':'Listen for the first word and try again.'):'Try again. '+(s.hint?'':tipText(m.tip))}</p>`:'');
}
function replies(g){
  return speechBlock(g)+`<div class="multi reply">${options(g).map((a,i)=>{
    const label=a.locked?a.type+' locked':a.type==='Choose'?'Reply '+(i+1):a.type;
    const hint=a.type==='Date'&&g.morning?.date?'You already had a date this morning.':!openHeart(g,g.scene.id)?'You have a partner.':'Flirt earlier or give a favourite gift. You can also ask them out after chapter five.';
    return replyOption('choose',i,a.line,g.me,label,a.locked?hint:'',a.locked);
  }).join('')}</div>`;
}
function conversation(g){
  const s=g.scene,m=meeting(g);
  const next=button('next','Continue','arrow','primary slim');
  switch(s.step){
    case 'start':return `<p class="narration">${sceneFrame(g,m)}</p>${speechBlock(g)}<div class="actions">${next}</div>`;
    case 'test':return exercise(g);
    case 'choose':return selectedWord(g)+`<div class="success">${icon('check')} ${words('Dobrze!')} <span>${tipText(m.tip)}</span></div>${replies(g)}`;
    case 'ask': case 'accept': case 'say': return speechBlock(g)+'<div class="actions">'+next+'</div>';
    case 'response':return speechBlock(g)+`<p class="narration">${m.answers[s.choice].action}</p><div class="actions">${button('resolve','Finish meeting','check','primary slim')}</div>`;
  }
}
function result(g){
  const s=g.scene,f=g.friends[s.id],name=CAST[s.id].name;
  const detail=s.visit!==null?f.dating?'Dates together · '+f.dates:'You spent time together.':f.n===5?'Next time you meet, you can plan an outing.':f.n===2?CAST[s.id].secret:f.n===3&&openHeart(g,s.id)?canDate(f)?'You can ask '+name+' on a date next time.':'Try a favourite gift to open up a date, or spend time together as friends.':f.n===4&&f.dating?'One more chapter unlocks more dates.':'Meet again another day to continue the story.';
  return `<div class="resultLine"><h2>${s.before!==status(f)?s.before+' → ':''}${status(f)}</h2>${meter(f)}</div>
  <div class="parting"><span lang="pl">${sentence(s.id,farewellLine(s))}</span> ${round('farewell','Hear '+name,'sound')} <small>${en(farewellLine(s))}</small></div>
  <p>${detail}</p>
  <div class="actions">${f.n===5&&s.visit===null?`<span class="keepsake">${star()} ${CAST[s.id].keepsake}</span>`:''}
    ${giftAction(g)}${milestoneAction(g)}
    ${eveningButtons(g,'leave',true)}</div>`;
}
function dance(g){
  const s=g.scene,f=g.friends[s.id],e=EXTRA.endings[s.id];
  const ready=readyForVows(g);
  const moments=['Day 364. The lights have just come on in the winter garden.',yearMemory(g,s.id,true),f.n>=2?e.echoes[f.route]:'The lights catch in the glass roof overhead.',ready?'The music slows. You have the floor to yourselves.':'Tonight you celebrate a year of friendship together.',s.vow==='marry'?'A few days later, your friends gather for a small ceremony.':s.vow==='engage'?'You take a deep breath.':'',s.vow&&g.bag.rings?'You open the little box from the boutique. The gold catches the light.':''];
  let choice=button('ball-next',s.step===5?'Epilogue':'Continue','arrow','primary slim');
  if(s.step===3){
    choice=button('ball-next','Stay friends','people','soft','data-item="friends"')+
      (ready?button('ball-next','Get engaged','heart','soft','data-item="engage"')+button('ball-next','Get married','heart','primary slim','data-item="marry"'):'');
  }
  return `<p class="narration">${moments[s.step]}</p>${speechBlock(g)}<div class="actions">${choice}</div>`;
}
function stage(g){
  const s=g.scene,id=s.id,f=g.friends[id],party=g.stage==='ball',done=g.stage==='result';
  const m=done?f.history.at(-1):party?null:meeting(g);
  const place=party?'hall':done?null:m.place,whom=currentLine(g)?.[0]||id;
  return `${topbar(g)}<main class="stage">
    <div class="location"><small>${place?icon('pin')+PLACES[place][0]:'Day '+g.day+' · +4 zł'}</small><strong>${party?'The last dance':m.title}</strong></div>
    ${actors(g)}
    <section class="textbox" aria-live="polite">
      <div class="sceneMeta"><b>${CAST[whom].name}${whom===g.me?' · You':''}</b>
      <button data-do="person" data-id="${id}">${!done?meter(f):''}<span>${party?status(f):s.visit!==null?'Outing':done?'Chapter complete':'Chapter '+(f.n+1)+' / 5'}</span></button></div>
      ${done?result(g):party?dance(g):conversation(g)}
    </section>
  </main>`;
}
function ending(g){
  if(!g.scene){
    const pals=PAL_IDS.filter(id=>g.pals[id].n>=2);
    return `${topbar(g)}<main class="stage ending"><div class="visitors"><img data-art="${walkArt(g.me,2)}" alt="">${pals.length?'<img data-art="'+walkArt(pals[0])+'" alt="">':''}</div>
    <section class="textbox">${kicker('52 weeks in Warsaw')}<h1>A place to call home</h1>
    <p>${pals.length?'Your friends '+pals.map(id=>NEIGHBOURS[id].name).join(', ')+' save you a place by the window.':'You take one last walk along the river as the city lights come on.'} ${yearMemory(g)} You collected ${g.lessons.length} Polish phrases.</p>
    <div class="actions">${yearbookLink(g)}${button('journal','Review Polish','book','soft')}${button('home','Other stories','arrow','primary slim')}</div></section></main>`;
  }
  const s=g.scene,c=CAST[s.id],e=EXTRA.endings[s.id];
  return `${topbar(g)}<main class="stage ending">${actors(g,true)}
    <section class="textbox">${kicker(s.romance?(s.vow==='marry'?'Married':'Engaged'):'Friends for life')}
      <h1>${CAST[g.me].name} &amp; ${c.name}</h1>
      <p>${s.vow==='marry'?'Everyone crowds into the wedding photo, laughing as the shutter clicks. ':s.vow==='engage'?'You agree to keep the news to yourselves for one more dance. ':''}${e[s.romance?'love':'friend']} ${CAST[g.me].role}</p><p class="yearEcho">${yearMemory(g,s.id,!!s.romance)}</p>
      <div class="actions">${yearbookLink(g)}${button('album','Memories','heart','soft')}${button('journal','Review '+g.lessons.length+' phrases','book','soft')}${button('home','Other stories','arrow','primary slim')}</div>
    </section></main>`;
}

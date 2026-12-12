const timeIcon='<svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/></svg>';
function startTimes(){
  const next=stages[trip.at]?.time&&!completed(trip.at)?trip.at:stages.findIndex((s,i)=>s.time&&!completed(i));
  startStages(next<0?timeStart:next);
}
let clockValue;
function resetDial(){
  // Continue a routine from the time of its last event, also after a reload.
  const prior=stages[stage].clues[stepNo-1];
  clockValue=prior?.answer ?? (stage===timeStart?600:610);
  if(clockValue===clue.answer) clockValue=(clockValue+60)%(stages[stage].cycle*60);
}
function timeFeedback(){
  const goal=timeLabel(clue.answer,stages[stage].cycle);
  if(solved) return `<b>Brawo! ${goal}</b> · ${clue.en}`;
  if(translated) return (selected<0?'':'<b>Try again.</b> ')+`${clue.en} <b>${goal}</b>`;
  if(selected!==-1){
    const sameHour=Math.floor(selected/60)===Math.floor(clue.answer/60);
    const sameMinutes=selected%60===clue.answer%60;
    const hint=selected%720===clue.answer%720?'Check AM and PM.':
      sameHour?'The hour is right. Move the long hand.':
      sameMinutes?'The minutes are right. Check the hour.':'Check both hands.';
    return '<b>Try again.</b> '+hint;
  }
  return 'Drag the hands or use + and −.';
}
function timeFace(){
  const {many,dot,line,at}=pictureKit;
  const ticks=many(60,i=>at(0,0,i%5 ? line('M0 -99v3','#a9906d',1.45) :
      line('M0 -99v7','#225745',3),1,i*6));
  const digits=many(12,i=>{
    const a=i*Math.PI/6;
    return `<text x="${81*Math.sin(a)}" y="${7-81*Math.cos(a)}">${i||12}</text>`;
  });
  const hand=(id,length,angle,col,width)=>`<g id="${id}Hand" transform="rotate(${angle})">
    ${line('M0 10V-'+length,'#fff8df',width+2)+line('M0 10V-'+length,col,width)}
    ${dot(0,-length,10,col,'#fff8df',1.4)+dot(0,-length,4,'#ffecab')}</g>`;
  return `<svg id="timeDial" viewBox="-120 -120 240 240" aria-hidden="true" stroke-linecap="round" text-anchor="middle">
    ${dot(0,2,117,'#174439')+dot(0,-1,116,'#348c76','#133f35',2.5)+dot(0,0,110,'#ffcc6c','#1d5749',2.5)}
    ${dot(0,0,103,'#fffbeb','#ba7c37',2)+ticks+digits+dot(0,0,59,'#fff4d6')}
    ${hand('hour',40,clockValue%720/2,'#125849',11)+hand('minute',61,clockValue%60*6,'#cf4d21',6)}
    ${dot(0,0,10,'#ffc952','#734029',2.4)+dot(-2,-2,3,'#fffadd')}</svg>`;
}
// All challenges use five-minute marks. Keep the two units independent,
// so setting :55 from :00 does not silently undo an hour the learner set.
function setDial(value){
  if(solved || clue.mode!=='setTime' || !Number.isInteger(value) ||
     value<0 || value>=stages[stage].cycle*60 || value%5!==0 || value===clockValue) return;
  clockValue=value;
  if(selected!==-1){
    selected=-1;
    $('#tripNote').innerHTML=timeFeedback();
  }
  $('#hourHand').setAttribute('transform','rotate('+(value%720/2)+')');
  $('#minuteHand').setAttribute('transform','rotate('+(value%60*6)+')');
  if(clue.scene==='wake'){
    $('.timeStory .alarmHour').setAttribute('transform','rotate('+(value%720/2)+')');
    $('.timeStory .alarmMinute').setAttribute('transform','rotate('+(value%60*6)+')');
  }
  const label=timeLabel(value,stages[stage].cycle);
  const [h,m]=label.split(':');
  $('#timeHour').textContent=h;
  $('#timeMinute').textContent=m;
  $('#clockReading').textContent=label;
  if(stages[stage].cycle===24){
    $('.timeShow').setAttribute('data-sky',clockSky());
    $('#timeAM').setAttribute('aria-pressed',String(value<720));
    $('#timePM').setAttribute('aria-pressed',String(value>=720));
  }
}
function nudgeTime(step){
  const v=clockValue;
  if(Math.abs(step)===60){
    const period=stages[stage].cycle*60;
    setDial((v+step+period)%period);
  } else setDial(v-v%60+(v%60+step+60)%60);
}
function bindDial(){
  const dial=$('#timeDial');
  let drag=null;
  dial.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0) return;
    const r=dial.getBoundingClientRect();
    const x=(e.clientX-r.left)*240/r.width-120,y=(e.clientY-r.top)*240/r.height-120;
    const radius=Math.hypot(x,y);
    if(radius<13 || radius>119) return;
    // The short hand's handle remains draggable even when the hands overlap.
    const angle=(clockValue%720)*Math.PI/360;
    const hour=radius<51 || (radius<58 && Math.hypot(x-40*Math.sin(angle),y+40*Math.cos(angle))<16);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,hour};
    dial.setPointerCapture(e.pointerId);
    dial.classList.add('turning');
    e.preventDefault();
  };
  dial.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId) return;
    if(!drag.moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<3) return;
    drag.moved=true;
    const r=dial.getBoundingClientRect(), x=e.clientX-r.left-r.width/2, y=e.clientY-r.top-r.height/2;
    if(Math.hypot(x,y)<r.width*.08) return;
    const tick=(12+Math.round(Math.atan2(x,-y)*6/Math.PI))%12;
    const v=clockValue;
    setDial(drag.hour ? v-v%720+tick*60+v%60 : v-v%60+tick*5);
  };
  dial.onlostpointercapture=()=>{drag=null;dial.classList.remove('turning')};
  $('#clockControls').onkeydown=e=>{
    const delta={ArrowLeft:-60,ArrowRight:60,ArrowUp:5,ArrowDown:-5}[e.key];
    if(delta && !e.altKey&&!e.ctrlKey&&!e.metaKey){
      e.preventDefault();
      nudgeTime(delta);
    }
  };
}
function clockControls(next){
  const label=timeLabel(clockValue,stages[stage].cycle);
  const unit=(name,n,digits)=>`<div class="timeUnit">
    <span>${name==='Hour'?'Hour':'Minutes'}</span>
    <button aria-label="Subtract ${n===60?'one hour':'five minutes'}" onclick="nudgeTime(-${n})">−</button>
    <b id="time${name}">${digits}</b>
    <button aria-label="Add ${n===60?'one hour':'five minutes'}" onclick="nudgeTime(${n})">+</button></div>`;
  const period=stages[stage].cycle===24?`<div class="timeHalf">
    <button id="timeAM" aria-pressed="${clockValue<720}" onclick="setDial(clockValue%720)">AM <small>00–11</small></button>
    <button id="timePM" aria-pressed="${clockValue>=720}" onclick="setDial(clockValue%720+720)">PM <small>12–23</small></button></div>`:'';
  const [h,m]=label.split(':');
  return `<div id="clockControls" role="group" aria-label="Set time. Left and right change hours, up and down change minutes.">
    ${solved ? `<div class="timeWon">${icon('ok')} ${label}</div>${next}` :
    `<output class="sr" id="clockReading" aria-live="polite">${label}</output>
    <div class="timeNumbers">${unit('Hour',60,h)}<i>:</i>${unit('Minute',5,m)}</div>${period}
    <button id="checkTime" class="huntStart" onclick="answerTrip(clockValue)">${icon('ok')} Check</button>`}
  </div>`;
}

function clockSky(){
  if(stages[stage].cycle!==24) return 'day';
  const h=clockValue/60;
  return h<5 || h>=20?'night':h<8 || h>=17?'dusk':'day';
}
function clockLandscape(){
  const {at,dot,line,shape,flower,many,drift,oval}=pictureKit;
  const cloud=oval(0,0,35,8,'#fff9e0','none')+dot(0,-10,16,'#fff9e0')+dot(-17,-6,9,'#fff9e0')+dot(17,-6,10,'#fff9e0');
  const tree=shape('M-3 5v-37h6V5','#916341')+shape('M0 -72 L-15 -44 H-9 L-20 -27 H-14 L-25 -9 H25 L14 -27 H20 L9 -44 H15Z','#489070')+
    shape('M0 -72 L-15 -44 H-9 L-20 -27 H-14 L-25 -9 H0Z','#72ac74');
  return `<svg class="motionArt timeSky" viewBox="0 0 440 250" preserveAspectRatio="none" aria-hidden="true" stroke-linecap="round">
    <g class="daylight">${at(47,45,dot(0,0,22,'#ffde72','#fff3b6',3)+many(10,i=>at(0,0,line('M0 -28v-6','#fff5ba',3.7),1,i*36)))}
    ${drift(9,0,7,at(106,45,cloud,.76)+at(374,68,cloud)+at(199,29,cloud,.6)+at(9,82,cloud))}</g>
    <g class="moonlight">${shape('M53 19A24 24 0 1 0 72 56A26 26 0 0 1 53 19','#fff1ad')}
      ${many(15,i=>at(13+(i*73)%420,13+(i*41)%98,shape('M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z','#fff2bc'),.65+i%3*.25))}
    </g><g class="hills">
    ${shape('M0 148Q85 79 207 140T440 105V250H0Z','#8fc59f')}
    ${shape('M0 167Q140 140 244 166T440 141V250H0Z','#65a28b')}
    ${at(26,179,tree,1.33)+at(51,178,tree,.93)+at(182,178,tree,.75)+at(421,162,tree,1.18)}
    ${shape('M0 184Q85 165 228 198T440 177V250H0Z','#bddc7d')}
    ${shape('M0 209Q155 245 306 210T440 202V250H0Z','#8ec066')}
    ${many(17,i=>at(6+(i*79)%440,214+(i*13)%37,line('M-3 0l-2 -4M1 0l2 -6','#5a9c5e',2)))}
    ${[[22,229],[39,235],[184,233],[418,223],[431,236]].map(([x,y],i)=>at(x,y,flower(i%2?'#ffcd4c':'#fff9da',i%2 ? .2 : .31))).join('')}
  </g></svg>`;
}
function clockFox(item,happy,value){
  const {ink,gold,cream,teal,orange,at,shade,p,line,box,oval,dot,both,face,mitten,tail,tilt,drift,many}=pictureKit;
  const ticket=box(-53,38,106,52,6,'#ffedab')+line('M16 40v48M-39 53h38M-39 63h25M-39 74h32','#ae5931',3)
    +many(4,i=>line(`M${24+i*6} 50v27`,teal,i%2?2:4));
  const alarm=both(at(27,39,p('M-16 0Q0 -29 16 0Z',gold)+line('M0 0v9'),1,34))+
    dot(0,66,33,'#f46b48',ink)+dot(0,66,24,cream,ink)+at(0,66,
      `<g class="alarmHour" transform="rotate(${value%720/2})">${line('M0 0V-10',teal,5)}</g>
       <g class="alarmMinute" transform="rotate(${value%60*6})">${line('M0 0V-17','#cf4d21',4)}</g>`)+dot(0,66,3,ink);
  const arms=item==='ticket'||item==='wake'?
    (item==='ticket'?at(0,1,ticket,1,-7):tilt(-8,.45,alarm,0,66))+both(at(item==='wake'?34:49,70,mitten)):
    at(-38,72,mitten)+tilt(happy?33:15,happy ? .8 : 2,
      line('M36 64Q65 68 76 31',ink,22)+line('M36 64Q65 68 76 31',orange,16)+at(76,31,mitten),44,59);
  const body=tilt(9,2.4,tail,-30,49)+both(oval(22,99,19,10,'#84422c'))+
    p('M-44 91 Q-47 47 -22 18 H22 Q47 47 44 91 Q0 104 -44 91Z',teal)
    +p('M-32 31Q0 45 30 31L23 43L35 59L13 52L7 45Q-12 49 -32 41Z',gold)
    +tilt(happy?-11:5,2.6,face(happy?'happy':'speaking'),0,33)+arms;
  return `<svg class="motionArt" viewBox="0 0 240 232" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
    ${shade(122,217,72)+at(129,109, happy?drift(0,-23,1.1,body):body)}
  </svg>`;
}
function timeScene(c,id,happy){
  const [item,move]=(c.scene||'').split(' ');
  return move?illustrateAction(item,move,id):clockFox(item,happy,id==='story'?clockValue:c.answer);
}
function timeBoard(next){
  const {sparkle}=pictureKit;
  const framed=clue.scene?.includes(' ');
  const shine=solved?`<svg class="motionArt timeShine" viewBox="0 0 240 232" aria-hidden="true">
    ${sparkle(40,56,1.6)+sparkle(189,25,1.35)+sparkle(214,49)+sparkle(21,83)}</svg>`:'';
  return `<div class="timeBoard${solved?' onTime':''}">
    <div class="timeShow" data-sky="${clockSky()}">${clockLandscape()}
      <div class="timeStory${framed?' framed':''}">${timeScene(clue,'story',solved)}${shine}</div>
      ${timeFace()}
    </div>${clockControls(next)}</div>`;
}
function dayAlbum(lesson){
  return `<div class="dayAlbum">${lesson.clues.map((c,i)=>`<div>${timeScene(c,'album'+i,false)}${timeLabel(c.answer,lesson.cycle)}</div>`).join('')}</div>`;
}

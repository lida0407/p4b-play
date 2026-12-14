let activeStudy='daily', selectedCourse=-1;
function wordFamily(w,lemma){
  const family=vocabulary.filter(k=>k!==w&&DICT[k][0].toLowerCase()===lemma.toLowerCase());
  if(!family.length)return '';
  return `<div class="wordRelatives"><small>Other forms</small>${family.map(k=>'<span>'+words(k)+wordAudio(k)+'</span>').join('')}</div>`;
}
function registerLookup(){
  if(!game)return;
  if(sheet.open){
    if(sheet.querySelector('.momentScene'))return;
    if(sheet.querySelector('.practiceCheck'))practiceHelp(game);
    else if(sheet.querySelector('.repeatLesson'))return;
    else if(sheet.querySelector('.jobForm,.specialTask')){careerHelp(game)}
    else if(sheet.querySelector('.studyQuestion')){
      const c=currentCard();
      if(c&&!c.solved)c.usedHint=true;
    }else if(sheet.querySelector('[data-do="review-guess"]')&&review&&!review.answered)review.usedHint=true;
    else if(!activeHelp(game))return;
  }else if(!activeHelp(game))return;
  storeGame();
}
function weekSummary(g,w){
  const row=studies(g).weeks[w]||{},values=[
    [row.helped,'With help'],[row.hits,'Independent'],[row.recalls,'Recalled later'],[row.transfer,'New setting']
  ];
  return `<div class="weekStats"><h3>Polish · Week ${w}</h3>
    <div>${values.map(([n,v])=>'<span><b>'+(n||0)+'</b><small>'+v+'</small></span>').join('')}</div>
    <small>Later recall and new settings are part of your independent answers.</small></div>`;
}
function studyEntry(g){
  const due=dailyCount(g),w=Math.min(3,dayWeek(g)-1);
  return `<button data-do="study" class="studyEntry"><img data-art="${PLACES[COURSES[w].places[0]][2]}" alt="">
    <span><small>Learning journal</small><strong>${due?due+' due today':'Four weeks of Polish'}</strong>
    <small>${due?'Review at your pace':COURSES[w].label}</small></span>${icon('next')}</button>`;
}
function learningHome(){
  const g=game,s=studies(g),due=dailyCount(g),d=s.daily;
  const planned=Math.min(3,dayWeek(g)-1);
  const completed=d?.day===g.day&&!due;
  const next=Object.values(s.topics).concat(g.lessons,g.savedWords||[]).reduce((n,t)=>Math.min(n,t.memory?.due??t.day+1),Infinity);
  const resume=s.exercise?.day===g.day&&s.exercise.i<s.exercise.cards.length;
  const w=Math.min(dayWeek(g),Math.max(1,journalWeek||dayWeek(g)));
  modal('Learning journal',`<div class="lessonTopRow">
    <div class="learnHeading"><small>Day ${g.day} · Optional review</small>
      <h3>${due?due+' to revisit':completed?'All done today':next<=YEAR_END?'Next review on day '+next:'Choose a lesson'}</h3></div>
    ${due?button('daily-review',d?.day===g.day?'Resume':'Start','arrow','primary slim'):icon('book')}</div>
    <div class="weekNav">${round('study-prev','Previous week','back',w===1?'disabled':'')}
      ${round('study-next','Next week','next',w===dayWeek(g)?'disabled':'')}</div>
    ${weekSummary(g,w)}
    <div class="sectionLine"><h3>Everyday Polish</h3><small>Choose any week</small></div>
    ${resume?button('resume-exercise','Continue your lesson','arrow','soft'):''}
    <div class="courseCards">${COURSES.map((c,i)=>{
      const done=c.items.reduce((a,[k])=>a+Number(s.topics[k]?.done===3),0);
      return `<button data-do="course" data-n="${i}" class="courseCard ${planned===i?'currentCourse':''}">
        <img data-art="${PLACES[c.places[i===0?1:0]][2]}" alt=""><span><small>Week ${i+1} · ${done}/${c.items.length} pairs</small><b>${c.label}</b></span></button>`;
    }).join('')}</div>
    <div class="actions">${button('my-words','My words','book','soft')+button('journal','Phrases','back','soft')}</div>
    <details><summary>How recall works</summary><p>An independent answer counts once per day for spacing. Come back after 1, 3, 7 and 14 game days. Four successful spaced reviews earn mastery. Hints, definitions and retries are welcome. They bring an item back sooner and never reduce pay or affection. Review up to five suggestions a day.</p></details>`);
  storeGame();
}
let journalWeek=0;
function placeInfo(k){
  return k==='kitchen'?['Your kitchen','kitchen']:k==='practice'?['Review','library']:[PLACES[k][0],PLACES[k][2]];
}
function courseView(i){
  selectedCourse=i;
  const c=COURSES[i],s=studies(game);
  modal('Week '+(i+1)+' · '+c.label,`<div class="courseHeader">
    ${c.places.map(place=>{const [name,art]=placeInfo(place);return '<span><img data-art="'+art+'" alt=""><b>'+name+'</b></span>'}).join('')}</div>
    <small>Try a phrase in each place. Choose Build to put the second sentence together yourself.</small>
    <div class="pathList">${c.items.map(([k,a,b])=>{
      const t=s.topics[k],done=t?.done||0;
      const open=(side,hard)=>button('lesson',hard?'Build':side?'Use again':'Try it',!hard&&(done&(1<<side))?'check':hard?'pen':'arrow','soft',
        'data-id="'+k+'" data-n="'+side+'"'+(hard?' data-hard="yes"':''));
      return `<div class="pathRow"><div><strong>${words(k)}</strong> <small>${DICT[k][1]}</small>
        ${t?'<small>'+recallLabel(t)+'</small>':''}</div>
        <div>${open(0,false)}${open(1,false)}${open(1,true)}</div></div>`;
    }).join('')}</div>${button('study','Learning journal','back','quiet')}`);
}
function currentSession(){return game.study?.[activeStudy]}
function currentCard(){const r=currentSession();return r?.cards[r.i]}
function dealStudy(key,n,hard){
  activeStudy=key?'exercise':'daily';
  const s=makeSession(game,key,n,hard);
  for(const c of s.cards){
    if(c.list)continue;
    if(c.kind==='price'){
      const prices=c.side?['Tea · 4 zł','Postcard · 5 zł','Honey · 8 zł','Record · 12 zł']:['4 zł','5 zł','8 zł','12 zł'];
      c.list=shuffle(prices,c.seed);c.target=c.list.indexOf(prices[COURSES[2].items.findIndex(a=>a[0]===c.key)]);
    }else if(c.kind==='picture')c.target=c.pictures.indexOf(pathFor(c.key).image);
    else if(c.kind!=='build'){
      const other=c.source==='word'?vocabulary.map(vocabLine):game.lessons.map(t=>t.line);
      const bank=c.options.length?c.options:other.length>=3?other:null;
      c.list=alternatives(c.line,c.seed,bank);c.target=c.list.indexOf(c.line);
    }
  }
  storeGame();studyQuestion();
}
function answerStudy(n){
  const c=currentCard();
  if(!c||c.solved)return;
  let ok;
  if(c.kind==='build'){
    if(c.built.includes(n)||!c.order.includes(n))return;
    c.built.push(n);
    const bits=pl(c.line).split(' ');
    if(c.built.length<bits.length){storeGame();studyQuestion(false);return}
    ok=c.built.map(j=>bits[j]).join(' ')===pl(c.line);
    if(!ok)c.built=[];
  }else{
    if(c.wrong.includes(n)||!(c.list||c.pictures)[n]&&c.pictures[n]!==0)return;
    ok=c.target===n;
  }
  if(!ok)c.wrong.push(n);
  saveAnswer(game,c,ok);
  chime(ok?1:3);storeGame();studyQuestion(ok);
}
function buildStudy(c){
  const bits=pl(c.line).split(' ');
  function tile(n,after=false){
    const part=bits[n],w=termKey(part);
    return `<div class="wordTile">${button(after?'unbuild':'study-answer',part,null,'chip','data-n="'+n+'" '+(!after&&c.built.includes(n)?'disabled':''))}
    ${round('tile-info','Look up '+w,'book','data-id="'+w+'"')}</div>`;
  }
  return `<h3>${en(c.line)}</h3><div class="chips built">${c.built.map(n=>tile(n,true)).join('')||'Your reply'}</div>
    <div class="chips">${c.order.map(n=>tile(n)).join('')}</div>`;
}
function studyQuestion(play=true){
  const r=currentSession(),c=currentCard();
  if(!r||!c){learningHome();return}
  if(!questionItem(game,{kind:c.source,key:c.key})){
    r.i++;storeGame();studyQuestion();return;
  }
  const [name,art]=placeInfo(c.context);
  const daily=activeStudy==='daily',l=pathFor(c.key);
  let body='';
  if(c.solved){
    const more=r.i+1<r.cards.length;
    body=`<h3 class="studyResult">${icon('check')} ${c.outcome}</h3>${flash(c.who,c.line)}
      <small>${c.next<=YEAR_END?'Due again on day '+c.next+'.':'Practise again any time.'} Your game day hasn’t changed.</small>
      <div class="actions">${!daily?button('lesson',c.side?'First setting':'Use in another place','pin','soft','data-id="'+c.key+'" data-n="'+(1-c.side)+'"'):''}
        ${button('study-forward',more?'Next':'Done','arrow','primary slim')}</div>`;
  }else{
    const reverse=c.kind==='reverse',listen=c.kind==='listen'||c.kind==='picture'||c.kind==='price';
    const prompt=reverse?'Choose the Polish word':c.kind==='build'?'Put the reply in order':c.kind==='price'?(c.side?'Choose the gift for this amount':'Choose the total'):c.kind==='picture'?'Pick the drink':listen&&!prefs.muted?'Listen for the meaning':'Choose the meaning';
    let choices='';
    if(c.kind==='picture'){
      choices='<div class="kitchenPicks">'+c.pictures.map((n,i)=>button('study-answer',stockArt('cafe',n),null,'stockArt','aria-label="'+JOBS.cafe.stock[n][2]+'" data-n="'+i+'" '+(c.wrong.includes(i)?'disabled':''))).join('')+'</div>';
    }else if(c.kind!=='build'){
      choices='<div class="multi">'+c.list.map((line,i)=>c.kind==='price'?button('study-answer',line,null,'choice pricePick','data-n="'+i+'" '+(c.wrong.includes(i)?'disabled':'')):choiceWithWords('study-answer',i,line,reverse,c.wrong.includes(i),reverse?'word':c.who)).join('')+'</div>';
    }
    const show=!listen||prefs.muted||c.hint;
    body=`<div class="sectionLine"><b>${prompt}</b>${button('study-hint',c.hint?'Hide hint':'Hint','light','quiet')}</div>
      ${c.kind==='build'?buildStudy(c):reverse?'<h3>'+en(c.line)+'</h3>':
        '<div class="lineHead">'+(show?'<span lang="pl">'+sentence(c.who,c.line)+'</span>':'<b class="listenBadge">'+icon('sound')+' Hear Polish</b>')+homeSound(c.who,c.line)+'</div>'}
      ${c.hint?flash(c.who,c.line):''}${choices}
      ${c.wrong.length?'<small class="try">Try again. Hints are free.</small>':''}`;
  }
  modal(daily?'Review · '+(r.i+1)+' of '+r.cards.length:COURSES[l.w].label,`<div class="studyQuestion">
    <div class="lessonHero"><img data-art="${art}" alt=""><b>${name}</b></div>${body}</div>`);
  if(play&&(c.solved||!['reverse','build'].includes(c.kind)))say(c.who,c.line,false,true);
}
function lessonAction(act,el){
  const k=el.dataset.id,n=Number(el.dataset.n);
  switch(act){
    case 'study':journalWeek=0;learningHome();break;
    case 'study-prev':journalWeek=Math.max(1,(journalWeek||dayWeek(game))-1);learningHome();break;
    case 'study-next':journalWeek=Math.min(dayWeek(game),(journalWeek||dayWeek(game))+1);learningHome();break;
    case 'course':courseView(n);break;
    case 'lesson':dealStudy(k,n,!!el.dataset.hard);break;
    case 'daily-review':dealStudy();break;
    case 'resume-exercise':activeStudy='exercise';selectedCourse=pathFor(currentCard().key).w;studyQuestion();break;
    case 'study-hint':{const c=currentCard();c.hint=!c.hint;c.usedHint=true;storeGame();studyQuestion(false);break}
    case 'study-answer':answerStudy(n);break;
    case 'unbuild':{const c=currentCard();c.built=c.built.filter(i=>i!==n);storeGame();studyQuestion(false);break}
    case 'study-forward':{
      const s=currentSession();s.i++;storeGame();
      if(currentCard())studyQuestion();
      else if(activeStudy==='daily')learningHome();
      else courseView(selectedCourse<0?pathFor(s.cards[0].key).w:selectedCourse);
      break;
    }
    default:return false;
  }
  return true;
}

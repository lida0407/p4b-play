function mapWeather(g){
  if(!prefs.motion)return '';
  const colors=weatherClass(g);
  return `<div class="weather ${colors}" aria-hidden="true">${Array.from({length:colors==='rain'?57:22},(_,i)=>
    '<i style="left:'+((i*37+9)%103)+'%;--size:'+(3+i%4)+'px;animation-delay:-'+((i+1)*1.83)+'s"></i>').join('')}</div>`;
}
function wardrobeSeason(g,home=false){
  return button('season-wear','Seasonal outfits · '+(g.autoWear?'On':'Off'),g.autoWear?'check':'coat','soft autoDress',
    'data-id="'+(home?'dress':'profile')+'" aria-pressed="'+!!g.autoWear+'"');
}
function seasonEntry(g){
  const events=currentEvents(g),key=events.find(k=>!g.festivals?.[k]),[name,title]=season(g);
  const caption=key?FESTIVALS[key].title:'Your seasonal photos';
  return `<button data-do="season-board" class="festivalLink ${name}">
    <img data-art="${festivalPhoto(key||events[0])}" alt="">
    <span><small>${title} events</small><b>${caption}</b></span>${icon('next')}</button>`;
}
function seasonBoard(){
  const g=game,s=quarter(g),now=s*13;
  const section=key=>{
    const f=FESTIVALS[key],p=g.festivals?.[key],active=festivalOffer(g,key);
    return `<button class="eventTile" data-do="${p?'season-photo':'season-info'}" data-id="${key}" ${!p&&!active?'disabled':''}>
      <img data-art="${festivalPhoto(key)}" alt="">
      <span><strong>${f.title}</strong><small>${p?'Day '+p.day+' · '+f.keepsake:PLACES[f.venue][0]+' · '+f.task}</small></span>${p?icon('camera'):active?icon('next'):''}</button>`;
  };
  modal(season(g)[1]+' in Warsaw',`<p>Weeks ${now+1}–${now+13} · Both outings are optional. Each is free and takes one activity. Your evening stays open.</p>
    ${g.stage!=='town'?'<small>Start outings from the map during the day.</small>':''}
    <div class="eventCards">${currentEvents(g).map(section).join('')}</div>
    ${SEASONS.map(([k,name],i)=>i===s?'':`<h3>${name} · Weeks ${i*13+1}–${i*13+13}</h3>
      <div class="eventCards smallEvents">${Object.keys(FESTIVALS).filter(key=>FESTIVALS[key].season===i).map(section).join('')}</div>`).join('')}
    ${button('close','Back',null,'quiet')}`);
}
function festivalInfo(key){
  const g=game,f=FESTIVALS[key],offer=festivalOffer(g,key);
  if(!offer)return;
  const option=(kind,label,id)=>button('season-go',(id?avatar(id):avatar(g.me))+'<span>'+label+'</span>',kind==='date'?'heart':'arrow','soft eventInvite '+kind,'data-id="'+key+'" data-item="'+kind+'"');
  modal(f.title,`<img class="eventPrint" data-art="${festivalPhoto(key)}" alt="${PLACES[f.venue][0]}">
    <p>${f.intro}</p><small>${PLACES[f.venue][0]} · Free · One activity · Optional B1 challenge</small>
    <div class="stack">${option('solo','Go on your own')}
    ${offer.friend?option('friend','Go with '+CITIZENS[offer.friend].name+' as friends',offer.friend):'<small>Meet someone in town first to go with a friend.</small>'}
    ${offer.date?option('date','A date with '+CAST[offer.date].name,offer.date):'<small>A date opens once you’re dating someone.</small>'}</div>
    ${button('season-board','All events','back','quiet')}`);
}
const outingCompany=a=>a.id?(a.kind==='date'?'Date with ':'Friends with ')+CITIZENS[a.id].name:'On your own';
function festivalMemory(key){
  const g=game,a=g.festivals?.[key];if(!a)return;
  const f=FESTIVALS[key];
  modal(f.keepsake,`<img class="eventPrint" data-art="${festivalPhoto(key)}" alt="${PLACES[f.venue][0]}">
    <h3>${f.title}</h3><small>Day ${a.day} · ${outingCompany(a)}</small>
    <p>${a.detail} ${festivalText(a)}</p>
    ${flash(COACH,f.host)}${flash(g.me,f.replies[a.choice])}
    ${a.solved?flash(COACH,f.clue,' · B1'):''}
    ${atHome(g)?button('hang','Frame at home','camera','soft','data-id="event-'+key+'"'):''}
    ${button('season-board','All events','back','quiet')}`);
}
function festivalVoice(g){
  const a=g.festival,f=FESTIVALS[a.key];
  if(a.step==='choose')say(COACH,f.host,false,true);
  if(a.step==='story')say(g.me,f.replies[a.choice],false,true);
  if(a.step==='listen')say(COACH,f.clue,false,true);
}
function festivalStory(g,a,f){
  const finish=button('season-finish','Keep the photo','camera','primary slim');
  switch(a.step){
    case 'choose':return `<p>${f.intro} ${a.detail}</p>
      ${homeLine(COACH,f.host)}
      <div class="eventAnswers">${f.replies.map((line,i)=>planAnswer(g,i,line,'season-reply')).join('')}</div>`;
    case 'story':return `${homeLine(g.me,f.replies[a.choice])}<p>${festivalText(a)}</p>
      <div class="actions">${button('season-listen','Try B1 · '+f.task,'sound','soft')}${finish}</div>`;
    case 'listen':case 'solved':{
      const done=a.step==='solved';
      const answers=f.options.map((label,i)=>button('season-guess',label,null,
        'soft '+(a.wrong.includes(i)?'missed':''),'data-n="'+i+'" '+(a.wrong.includes(i)?'disabled':''))).join('');
      return `<small>B1 · ${f.task}</small>
        ${homeLine(COACH,f.clue,!!(a.hint||done))}
        ${done?`<p class="solvedLine">${icon('check')} ${f.options[f.answer]} · ${a.usedHint||a.wrong.length?'With help':'Independent'}</p>
          <div class="actions">${finish}</div>`:`<p>${f.ask}</p><div class="guessSet">${answers}</div>
          ${a.wrong.length?'<small role="status">Listen again or tap a word for help. You can try again.</small>':''}
          <div class="actions">${!a.hint?button('season-hint','Show translation','book','soft'):''}
          ${button('season-finish','Skip and keep photo','camera','quiet')}</div>`}`;
    }
    case 'done':return `<div class="earnedPhoto"><img data-art="${festivalPhoto(a.key)}" alt="">
        <div><small>${icon('camera')} Photo saved · ${f.keepsake}</small><p>${festivalText(a)}</p></div></div>
        <small>Frame your photo at home under Display.${a.kind==='date'?' Dates with '+CITIZENS[a.id].name+' · '+g.friends[a.id].dates:''}</small>
        <div class="actions">${a.kind==='date'?milestoneAction(g):''}${eveningButtons(g,'end-day',true)}</div>`;
  }
}
function festivalView(g){
  const a=g.festival,f=FESTIVALS[a.key],art=prefs.mini||NEIGHBOURS[a.id]?walkArt:bodyArt;
  const outfit=f.venue==='hall'?2:playerWearFor(g);
  return `${topbar(g)}<main class="outingStage">
    <div class="festivalCast ${a.id?'':'alone'}">
      <img data-art="${art(g.me,outfit)}" alt="${CAST[g.me].name}">
      ${a.id?'<img data-art="'+art(a.id,f.venue==='hall'?2:seasonalWear(g,a.id))+'" alt="'+CITIZENS[a.id].name+'">':''}
    </div>
    <section class="festivalPanel" aria-live="polite">
      <small class="eventPlace">${icon('pin')} ${PLACES[f.venue][0]} · ${outingCompany(a)}</small>
      <h2>${f.title}</h2>${festivalStory(g,a,f)}
    </section>
  </main>`;
}
function seasonAction(act,el){
  const {id,item,n}=el.dataset,g=game;
  let changed=false,voice=false;
  switch(act){
    case 'map-scale':changeMapScale(!app.querySelector('.mapFrame.overview'));return true;
    case 'map-focus':changeMapScale(false,points(Number(n)));return true;
    case 'season-wear':
      g.autoWear=!g.autoWear;redraw(false);
      if(id==='dress')flatView('dress');else ownProfile();
      return true;
    case 'season-board':seasonBoard();return true;
    case 'season-info':festivalInfo(id);return true;
    case 'season-photo':festivalMemory(id);return true;
    case 'season-go':changed=startFestival(g,id,item);voice=true;break;
    case 'season-reply':changed=festivalReply(g,Number(id));voice=true;break;
    case 'season-listen':changed=festivalChallenge(g);voice=true;break;
    case 'season-guess':changed=festivalGuess(g,Number(n));break;
    case 'season-hint':
      if(g.festival?.step==='listen'){activeHelp(g);g.festival.hint=true;changed=true}
      break;
    case 'season-finish':changed=finishFestival(g);break;
    default:return false;
  }
  if(changed){
    closeSheet();redraw(voice);window.scrollTo(0,0);
    if(act==='season-finish'||g.festival.solved)chime(1);
  }
  return true;
}

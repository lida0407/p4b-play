function buildLink(g,id){
  const b=buildProfile(g,id);
  const counts=b.extras+(b.extras===1?' extra helping':' extra helpings')+' · '+b.active+(b.active===1?' active day':' active days');
  return button('habits',tailorSketch(id,b.size,b.tone)+
    `<span><small>Build & habits</small><strong>${b.shape}${b.tone?' · '+b.strength:''}</strong>
    <small>${counts}</small></span>`,'next','buildLink','data-id="'+id+'"');
}
function habitChart(b,key,label){
  const dots=b.days.map(d=>'<i class="'+(d[key]?'marked':'')+'" title="Day '+d.day+'"></i>').join('');
  return `<div class="habitRow ${key}"><b>${label}</b><strong>${b.days.filter(d=>d[key]).length}</strong>
    <span aria-hidden="true">${'<i class="future"></i>'.repeat(HABIT_DAYS-b.days.length)}${dots}</span></div>`;
}
function habitsView(id){
  const g=game,c=CITIZENS[id],b=buildProfile(g,id),dish=DISHES[TASTE[id][0]];
  const today=b.days.at(-1),moves=today.active?CITY_LINES.gym[4]:CITY_LINES.gym[1];
  modal(c.name+' · Build & habits',`<div class="habitPage">
    <div class="sketchPage">
      <small>Tadek’s sketchbook</small>
      <div class="sketchPair">
        <div><small>Starting build</small>${tailorSketch(id)}<strong>${b.base}</strong></div>
        <div><small>Day ${g.day}</small>${tailorSketch(id,b.size,b.tone)}<strong>${b.shape}${b.tone?' · '+b.strength:''}</strong></div>
      </div>
    </div>
    <div class="habitPeriod"><h3>Last 14 days</h3><small>Including today</small></div>
    ${habitChart(b,'extra','Nights with seconds or a late snack')}
    ${habitChart(b,'active','Gym or pool days')}
    <p>The sketch gets fuller after three nights with extras and rounder after six. Three active days add muscle tone, and six give a muscular build. Each day drops off the chart after two weeks.</p>
    <small>${id===g.me?'After dinner or an evening activity, choose Night snack. A regular dinner doesn’t count as an extra.':'Only shared visits and extra portions that '+c.name+' joins count here.'} These changes affect the sketch only. Hearts and dates stay the same.</small>
    <h3>Favourite dinner</h3>
    ${homeLine(COACH,dish.label,true)}
    ${homeLine(id,TASTE[id][3],true)}
    <h3>${today.active?'After training':'At the gym'}</h3>
    ${homeLine(COACH,moves,true)}
    ${button(id===g.me?'me':'person','Back to profile','back','soft','data-id="'+id+'"')}
    </div>`);
}
function extraButton(g){
  if(g.evening.step!=='done')return '';
  return g.evening.helping?button('habits','Build & habits','coat','quiet extraBtn','data-id="'+g.me+'"'):
    button('extra-menu','Night snack','cup','soft extraBtn');
}
function extraChoice(g,key){
  const e=g.evening,seconds=key==='seconds',food=seconds?DISHES[e.meal.key]:null;
  const line=helpingLine(g,key),join=guestJoins(g,key),count=g.bag?.[key]||0;
  const available=seconds||count>0;
  const action=available?button('extra-eat',join?'Share':'Eat',null,'soft','data-id="'+key+'"'):
    button('bag-view','Shop',null,'soft',bagTab('shop',key));
  return `<div class="extraChoice">
    <div class="extraArt">${food?'<img data-art="'+food.art+'" alt="">':bagArt(key)}</div>
    <div><small>${seconds?'Seconds · Free':'In bag × '+count}</small><strong lang="pl">${sentence(COACH,line)}</strong>
      <span>${en(line)}</span></div>
    ${speakBtn(COACH,line)}
    ${join?'<small>'+CITIZENS[e.guest].name+' wants some too.</small>':'<small>One portion for you</small>'}
    ${action}</div>`;
}
function extraMenu(){
  const g=game;
  if(!canHaveExtra(g))return;
  const list=g.evening.meal?['seconds',...helpingItems]:helpingItems;
  modal('Night snack',`<p>Pick one extra helping tonight. If a guest wants to share, one serving covers both of you.</p>
    <div class="extraList">${list.map(k=>extraChoice(g,k)).join('')}</div>
    <small>Frequent extras change your profile sketch. Taking seconds or skipping them leaves hearts unchanged.</small>
    ${button('close','No thanks','back','quiet')}`);
}
function extraEat(key){
  const g=game,e=g.evening;
  if(!haveExtra(g,key))return;
  redraw(false);
  const line=helpingLine(g,key),b=buildProfile(g,g.me);
  modal(e.joined?'A bite for two':'One more bite',`<div class="extraReceipt" role="status">
    <h3>${e.joined?'You split a portion with '+CITIZENS[e.guest].name+'.':'You finish your extra portion.'}</h3>
    <p>${b.extras} ${b.extras===1?'night':'nights'} with extras in the last 14 days.</p></div>
    ${homeLine(COACH,line,true)}
    ${e.joined?'<strong>'+CAST[g.me].name+'</strong>':''}${buildLink(g,g.me)}
    ${e.joined?'<strong>'+CITIZENS[e.guest].name+'</strong>'+buildLink(g,e.guest):''}
    ${button('close','Back to the evening','moon','primary slim')}`);
  say(COACH,line,false,true);
}

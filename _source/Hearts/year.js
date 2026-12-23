// Word lookup is a separate dialog. A definition can be opened from a
// phrasebook, a shopping basket or a story without changing the saved turn.
const lookup=document.getElementById('lookup');
function words(text,line='',id=''){
  return text.replace(/\p{L}+/gu,t=>{
    const w=t.toLowerCase();
    if(!DICT[w])return t;
    return `<span class="term" role="button" lang="pl" tabindex="0" data-word="${w}" data-id="${id}" data-line="${encodeURIComponent(line)}" aria-label="Look up ${t}">${t}</span>`;
  });
}
function sentence(id,line){return words(pl(line),line,id)}
function speakBtn(id,line,slow=false){
  return round('phrase',slow?'Play slowly':'Hear Polish',slow?'slow':'sound','data-id="'+id+'" data-line="'+encodeURIComponent(line)+'"'+(slow?' data-slow="yes"':''));
}
lookup.addEventListener('close',hush);
lookup.addEventListener('click',e=>{
  if(e.target!==lookup)return;
  const r=lookup.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lookup.close();
});
const vocabulary=Object.keys(DICT).sort((a,b)=>a.localeCompare(b,'pl'));
const walkArt=(id,outfit=0)=>NEIGHBOURS[id]?.arrival&&[1,4].includes(outfit)?'map-'+id+'-summer':'walk-'+id+(NEIGHBOURS[id]?'':outfit);
function bodyArt(id,outfit=0){
  if(!NEIGHBOURS[id])return 'body-'+id+outfit;
  if(!NEIGHBOURS[id].arrival)return walkArt(id,outfit);
  return outfit===5?'seasonal-'+id+'-winter':[1,4].includes(outfit)?'seasonal-'+id+'-summer':id+'-fullBody';
}
const LABELS=['Home','Café','Old Town','Winter garden','Florist','Market','Bakery','Library','Boutique','Park','Cinema','Bistro','Gym','Pool','Tram','Riverbank'];
function marker(i){
  const [x,y]=points(i);
  return 'left:'+x+'%;top:'+y+'%';
}
function townsfolk(g){
  const locals=citySchedule(g).slice(0,VENUES.length);
  const corners=shuffle([0,2,4,5,6,7,9,10,11,12,13,14],g.seed+17*g.day+cityHour(g)).filter(x=>x!==g.pos).slice(0,5);
  return corners.map(i=>{
    const id=locals[i].id,[x,y]=heroPosition(i);
    return `<div class="pedestrian" style="left:${x}%;top:${y}%;--delay:-${1+i*3.4}s"><img data-art="${walkArt(id,seasonalWear(g,id))}" alt=""></div>`;
  }).join('');
}
function town(g){
  const [x,y]=heroPosition(g.pos),f=g.partner&&g.friends[g.partner],companion=walkingBuddy(g);
  const next=GOALS.find(([k])=>!f?.[k]),[key,name,polish]=season(g);
  return `${topbar(g)}
  <main class="district" data-season="${key}">
    <div class="mapFrame">
      ${cityEntry(g)}
      <div class="atlasTitle"><strong>Warszawa</strong><small>${words(districtFor(g.pos))} · ${LABELS[g.pos]}</small></div>
      <div class="mapWindow">
        <div class="cityMap" data-hour="${cityHour(g)}">
          <img class="townPainting" data-art="${seasonalArt(g,'town')}" alt="Warsaw in ${name.toLowerCase()}. Old Town, Śródmieście and Łazienki west of the Vistula, with Praga, the stadium and Saska Kępa across the bridges.">
          <div class="cartography" aria-hidden="true"><i>Wola</i><i>Praga</i><i>Wisła</i><i>Śródmieście</i><i>Saska Kępa</i></div>
          ${VENUES.map((k,i)=>`<button data-do="walk" data-n="${i}" class="landmark ${i===g.pos?'here':''}" style="${marker(i)}" title="Visit ${PLACES[k][0]} · ${districtFor(i)}"><span lang="${prefs.plMap?'pl':'en'}">${prefs.plMap?PLACES[k][1]:language()!=='en'&&k==='florist'?'Flower shop':LABELS[i]}${projectsAt(g,k).length?'<i class="projectStar" aria-label="Neighbourhood project">'+star()+'</i>':''}</span></button>`).join('')}
          ${townsfolk(g)}
          <div class="walker" style="left:${x}%;top:${y}%"><b>${icon('heart','full')}</b><img data-art="${walkArt(g.me,playerWearFor(g))}" alt="${CAST[g.me].name} on the map">${companion?'<img class="mapBuddy" data-art="'+walkArt(companion.id,seasonalWear(g,companion.id))+'" alt="'+CITIZENS[companion.id].name+'">':''}</div>
          ${mapWeather(g)}
        </div>
      </div>
      <div class="atlasStops" aria-label="Neighbourhoods">${[2,0,15,9,11,13].map(n=>button('map-focus',districtFor(n),'pin','soft','data-n="'+n+'"')).join('')}</div>
      <button class="mapScale" aria-pressed="false" data-do="map-scale" aria-label="Show entire city">${icon('map')}<span>Overview</span></button>
    </div>
    <aside class="mapPaper">
      <div class="dayStamp">${kicker('Week '+roundName(g)+(slotCaption(g)||' of 52'))}<h1>${prefs.plMap?words('Warszawa'):'Warsaw'}</h1>
        <p class="forecast"><strong>${words(polish,polish+'|'+name,COACH)}</strong> · ${weather(g)}</p>
      </div>
      <div class="purse">${button('inventory',g.coins+' zł','pack','soft')}${button('calendar','Goals','calendar','soft')}</div>
      ${seasonEntry(g)}
      <div class="mapInfo">
        <div class="routeArt"><img data-art="${walkArt(g.me,playerWearFor(g))}" alt="">${f?'<img data-art="'+walkArt(g.partner,seasonalWear(g,g.partner))+'" alt="">':''}</div>
        <h3>${g.partner?CAST[g.partner].name+' · '+status(f):districtFor(g.pos)}</h3>
        <p>${f?next?next[3]+' from week '+next[1]+'. '+Math.min(f.dates,next[2])+' of '+next[2]+' dates.':readyForVows(g)?'Choose engagement or marriage at the final ball.':'Reach 8 dates before the ball.':'Pick a place to visit. Who you meet is a surprise.'}</p>
      </div>
      <div class="mapTools">
        ${button('directory','Places','map','soft directory')}
        ${button('dictionary','Dictionary','book','soft')}
        ${button('work-board','Work','briefcase','soft workBtn')}
        ${button('rest','Home','house','soft homeBtn')}
      </div>
    </aside>
    <div class="mapGuide">${storyPack.offer?.(g)||''}${mapMessage(g)}<span class="wideHelp">Click a place to visit &nbsp; · &nbsp; Move with arrows or WASD &nbsp; · &nbsp; Enter to go in</span><span class="panHelp">Swipe to explore · Tap a place to visit</span><span class="overviewHelp">Tap a neighbourhood to zoom in</span></div>
  </main>`;
}
let travelling=false;
function centreMap(i,smooth=false){
  const frame=app.querySelector('.mapWindow');
  if(!frame)return;
  const [x,y]=heroPosition(i);
  frame.scrollTo({left:frame.firstElementChild.offsetWidth*x/100-frame.clientWidth/2,top:frame.firstElementChild.offsetHeight*y/100-frame.clientHeight/2,behavior:smooth&&prefs.motion?'smooth':'instant'});
}
async function walk(i,inside=true){
  const g=game;
  if(travelling||g?.stage!=='town'||!VENUES[i])return;
  closeSheet();travelling=true;
  const hero=app.querySelector('.walker');
  const route=streetRoute(g.pos,i).map(k=>STREETS[k]);
  const from=route[0],to=route.at(-1),lengths=[0];
  for(let n=1;n<route.length;n++)lengths.push(lengths[n-1]+distanceOnMap(route[n-1],route[n]));
  const length=lengths.at(-1);
  try{
    if(prefs.motion&&route.length>1){
      hero.classList.add('moving');
      hero.querySelector('img').style.scale=to[0]<from[0]?'-1 1':'1';
      const trail=document.createElementNS('http://www.w3.org/2000/svg','svg');
      trail.setAttribute('viewBox','0 0 1600 1000');trail.setAttribute('class','travelLine');
      trail.setAttribute('aria-hidden','true');
      const path=route.map(([x,y])=>[x*16,y*10].join(',')).join(' ');
      trail.innerHTML='<polyline points="'+path+'"/><polyline points="'+path+'"/>';
      hero.before(trail);
      const motion=hero.animate(route.map(([x,y],j)=>({left:x+'%',top:y+'%',offset:lengths[j]/length})),{
        duration:inside?Math.min(1650,260+length*9):Math.min(660,200+length*5),easing:'ease-in-out',fill:'forwards'});
      const frame=app.querySelector('.mapWindow');
      if(frame.scrollWidth>frame.clientWidth||frame.scrollHeight>frame.clientHeight){
        function follow(){
          if(motion.playState!=='running'||!hero.isConnected)return;
          frame.scrollTo({left:hero.offsetLeft-frame.clientWidth/2,top:hero.offsetTop-frame.clientHeight/2,behavior:'instant'});
          requestAnimationFrame(follow);
        }
        requestAnimationFrame(follow);
      }
      await motion.finished.catch(()=>{});
      trail.remove();
    }
    if(!hero.isConnected||g!==game||sheet.open||lookup.open||g.stage!=='town'){hero.getAnimations().forEach(a=>a.cancel());hero.classList.remove('moving');return}
    g.pos=i;
    const apartment=inside&&VENUES[i]==='home';
    if(inside&&!apartment)enter(g,VENUES[i]);
    if(!inside)snapCityWalk(g);
    redraw(inside);chime();
    if(apartment)stayHome();
    window.scrollTo(0,0);
  }finally{travelling=false}
}
function moveKey(e){
  const k=e.key.toLowerCase(),i=game.pos;
  const dir={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]}[k];
  if(dir){
    e.preventDefault();
    const next=directionFrom(i,...dir);
    if(next!==i)walk(next,false);
    return true;
  }
  if(k==='e'||(k==='enter'&&!e.target.closest('button'))){e.preventDefault();walk(i);return true}
  return false;
}
function directory(){
  modal('Places in Warsaw',todayDirectory(game)+'<label class="toggle">Polish map labels<input type="checkbox" data-pref="plMap" '+(prefs.plMap?'checked':'')+'></label><p>A weekday has one activity. Saturday and Sunday have two each. The person you meet is a surprise.</p><div class="stack">'+VENUES.map((k,i)=>`<div class="catalog"><img data-art="${seasonalArt(game,PLACES[k][2])}" alt=""><span><b>${PLACES[k][0]}</b><small>${sentence(COACH,PLACE_WORDS[i])} · ${words(districtFor(i))}</small></span>${speakBtn(COACH,PLACE_WORDS[i])}${round('walk','Visit '+LABELS[i],'arrow','data-n="'+i+'"')}</div>`).join('')+'</div>');
}

// A visit starts with a short exercise. The rest of the day stays open for
// gifts, an optional date, a story chapter and a relationship decision.
function dailyExercise(g){
  const v=g.visit,d=drill(g),reverse=v.mode==='reverse'||(v.mode==='listen'&&prefs.muted),gap=v.mode==='gap';
  const listen=v.mode==='listen'&&!prefs.muted;
  const question=reverse?'Choose the Polish translation':listen?'Listen and pick the meaning':gap?'Which word is missing?':'What does this mean?';
  const prompt=reverse?en(v.line):gap?words(d.back,v.line,COACH):listen?'Listen to the Polish line':sentence(COACH,v.line);
  const retry=v.wrong.length?`<div class="try">Try again. ${reverse?sentence(COACH,v.line):gap?en(v.line):'Tap a word for help.'}</div>`:'';
  return `<div class="lessonTop"><b>${question}</b><small>${icon('book')} ${reverse||gap?'Tap a word · Arrow to answer':'Tap a Polish word'}</small></div>
    <div class="lineHead"><div lang="${reverse||listen?'en':'pl'}">${prompt}</div><span class="audio">${speakBtn(COACH,v.line)}${speakBtn(COACH,v.line,true)}</span></div>
    <div class="multi">${d.list.map((a,i)=>v.bookHint===i?'':choiceWithWords('daily',i,a,reverse||gap,v.wrong.includes(i),COACH)).join('')}</div>${v.bookHint!=null?'<small>'+icon('book')+' One option ruled out with your book.</small>':''}${retry}`;
}
function choiceWithWords(act,i,line,polish,wrong,id){
  if(polish)return polishOption(act,i,line,id,wrong);
  return `<div class="optionLine">${button(act,en(line),wrong?'close':null,'choice','data-n="'+i+'" '+(wrong?'disabled':''))}</div>`;
}
function inspectBtn(line,id=''){
  return round('inspect',pl(line).includes(' ')?'Look up words in this option':'Look up '+pl(line),'book','data-id="'+id+'" data-line="'+encodeURIComponent(line)+'"');
}
function inspect(line,id){
  const parts=pl(line).match(/\p{L}+/gu);
  if(parts?.length===1&&DICT[termKey(parts[0])]){
    showDefinition(termKey(parts[0]),parts[0],line,id);return;
  }
  if(!id)id=Object.keys(AUDIO).find(k=>k.endsWith('|'+pl(line)))?.split('|')[0];
  const hasAudio=id&&AUDIO[id+'|'+pl(line)];
  lookup.innerHTML=`<div class="modalTitle"><h2 id="wordTitle">Tap a word</h2>${round('word-close','Close','close')}</div>
    <div class="modalBody"><h3>${words(pl(line),line,id)}</h3>${hasAudio?speakBtn(id,line):''}</div>`;
  localizeView(lookup);
  lookup.showModal();
}
function lessonReward(g){
  const v=g.visit,id=v.id,c=CITIZENS[id],f=g.friends[id],pal=g.pals[id];
  const story=f?.n===5?null:STORIES[id]?.[f?.n];
  let detail='',next='';
  if(pal&&v.greeting&&!v.chat){
    detail=`<div class="palMoment">${flash(id,v.greeting)}
      <p>${c.arc[v.turn]||recurringMoment(v.key,id,pal.n)}
      ${v.turn===3?'<strong class="keepsake"> '+star()+' '+c.reward+'</strong>':''}</p></div>`;
  }
  if(!pal&&story){
    detail=`<p class="narration"><b>${story.title}</b> · ${PLACES[story.place][0]}</p>`;
    next=button('meet','Chapter '+(f.n+1),'arrow','primary slim','data-id="'+id+'"');
  }else if(!pal){
    next=button('outing',canGoOut(g)?'Outings':openHeart(g,id)&&!g.morning?.date?'Hang out or date':'Hang out','arrow',canGoOut(g)?'soft':'primary slim','data-id="'+id+'"')+
      (canGoOut(g)?button('local-date','Date here','heart','primary slim'):'');
  }
  return `<div class="success">${icon('check')} ${v.gogglesBonus?'+6 zł + 3 zł · Swim goggles':'+6 zł'} <span>${sentence(COACH,v.line)} &nbsp;·&nbsp; ${en(v.line)}</span>${speakBtn(COACH,v.line)}</div>
  ${detail}${chatBox(g)}<div class="actions">${giftAction(g)}${milestoneAction(g)}${eveningButtons(g)}${next}</div>`;
}
function recurringMoment(place,id,n){
  const name=CITIZENS[id].name;
  const places={
    home:'looks through the photo albums with you, page by page.',cafe:'claims the table by the window and orders two slices of cake.',
    street:'knows a shortcut through a courtyard full of old bicycles.',hall:'tries to teach you the steps to a waltz.',
    florist:'picks a flower to match the colour of the sky.',market:'finds a box of old postcards for a złoty apiece.',
    bakery:'breaks a warm roll in half and hands you the bigger piece.',library:'leaves a recommendation on a slip of paper in your book.',
    shop:'tries on the tallest hat in the shop.',park:'points out a tiny nest by the pond.',
    cinema:'saves you a seat in the middle row.',bistro:'draws a little portrait of you on a napkin.',
    gym:'counts the last five reps out loud in Polish.',pool:'challenges you to a race to the other side.',
    tram:'saves you a seat on the way home.',river:'skips a stone so far you lose count of the ripples.'
  };
  return name+' '+places[place]+['',' You stay until closing time.',' You make a note of it in your diary.',' You both laugh all the way home.'][n%4];
}
function visitView(g){
  const v=g.visit,id=v.id,c=CITIZENS[id],f=g.friends[id],pal=g.pals[id];
  const place=PLACES[v.key], outfit=v.key==='gym'?3:v.key==='pool'?4:v.key==='hall'?2:null;
  const shop=itemsHere(v.key).length+nightStore(v.key).length>0;
  return `${topbar(g)}<main class="stage daily">
    <div class="location"><small>${icon('pin')}${place[0]}</small><strong>${sentence(COACH,PLACE_WORDS[g.pos])}</strong></div>
    ${visitors(g,outfit)}
    <section class="textbox" aria-live="polite">
      <div class="sceneMeta"><button class="met" data-do="person" data-id="${id}"><b>${c.name}</b><span>${pal?'Friend only · '+palStatus(pal):status(f)}</span></button>
      ${storyPack.sportLink?.(g.me,v.key)||''}
      ${button(shop?'shop':'inventory',(shop?'Shop · ':'Bag · ')+g.coins+' zł','gift','soft slim')}</div>
      ${storyPack.groupLink?.(g)||''}
      ${projectsAt(g,v.key).map(id=>projectPlaque(id)).join('')}${v.done?lessonReward(g):dailyExercise(g)}
    </section>
  </main>`;
}
const endLabel=g=>g.day===YEAR_END?'Finish year':'End day';
const itemsHere=key=>Object.keys(GOODS).filter(k=>GOODS[k][4]===key);
function product(item,action,id){
  const [name,polish,iconName,cost,venue]=GOODS[item],line=polish+'|'+name,qty=game.bag?.[item]||0;
  return `<div class="catalog">${icon(iconName)}<span><b>${name}${qty?' × '+qty:''}</b><small>${sentence(COACH,line)}</small>
    ${action==='buy'?'':'<small>'+PLACES[venue][0]+'</small>'}</span>${speakBtn(COACH,line)}
    ${action?button(action,action==='give'?'Give':cost+' zł',null,'soft','data-item="'+item+'" data-id="'+(id||'')+'" '+(action==='buy'&&(cost>game.coins||item==='rings'&&qty)?'disabled':'')):''}
    ${action==='buy'?'<small class="shopBenefit">'+bagBenefit(game,item)+'</small>':''}</div>`;
}
function shop(last='',night=''){
  const v=game.visit;
  modal(PLACES[v.key][0]+' · '+game.coins+' zł',`<p>${night?PASTIMES[night].title+' · Delivered home':last?GOODS[last][0]+' added to your bag.':'Use purchases from your bag or give a gift.'}</p>
    ${nightProducts(game,nightStore(v.key))}
    ${itemsHere(v.key).map(item=>product(item,'buy')).join('')}
    <div class="actions">${last?button('bag-view','Your bag','pack','soft',bagTab('bag',last)):button('inventory','Your bag','pack','soft')}${button('close','Back','arrow','primary slim')}</div>`);
}
function giftAction(g){
  if(g.visit.gifted)return '';
  return button('gift','Gift','gift','soft','data-id="'+g.visit.id+'"');
}
function giftPicker(id){
  const g=game,c=CITIZENS[id],items=Object.keys(GOODS).filter(k=>g.bag?.[k]&&k!=='rings');
  modal('A gift for '+c.name,`<p>${c.bio}</p>
    ${items.length?items.map(k=>product(k,'give',id)).join(''):'<p>There are no gifts in your bag. Buy one in town first.</p>'}
    ${g.stage==='visit'&&(itemsHere(g.visit.key).length||nightStore(g.visit.key).length)?button('shop','Shop here','gift','soft'):button('bag-view','Browse shops','pack','soft',bagTab('shop'))}`);
}
function giftReceived(id){
  const c=CITIZENS[id],fav=game.visit.gifted===(c.gift||c.favourite);
  const line=CAST[id]?EXTRA.lines[fav?9:10]:game.visit.greeting;
  modal(fav?'A perfect match':'A little surprise',`<div class="bighead">${avatar(id,fav?7:0)}</div>
    ${flash(game.me,EXTRA.lines[8])}${CAST[id]?flash(id,line):''}
    <p>${fav&&c.bond?c.bond:c.name+' carefully folds the wrapping paper to keep it.'}</p>${button('close','Continue')}`);
  say(CAST[id]?id:game.me,CAST[id]?line:EXTRA.lines[8],false,true);
}
function milestoneAction(g){
  const v=promiseVisit(g),m=v&&milestone(g,v.id);
  return m&&!v.promise?button('ask-promise',m[3],'heart','primary slim','data-item="'+m[0]+'"'):'';
}
function askPromise(key){
  const c=CAST[promiseVisit(game).id],labels={steady:'Choose '+c.name+' as your only partner? Other relationships will continue as friendships.',love:'Share your feelings with '+c.name+'?',home:'Look for a home with '+c.name+'?'};
  const id=promiseVisit(game).id;
  modal(GOALS.find(a=>a[0]===key)[3],`<div class="bighead">${avatar(game.me,7)}${avatar(id,7)}</div>
    <p>${promiseScene(game,id,key)}</p>${flash(game.me,PROMISES[key][0])}
    <p>${labels[key]} Choose what to say next.</p>
    <div class="promises">${SEASON_REPLIES[key].map((line,i)=>planAnswer(game,i,line,'promise','','data-n="'+i+'" data-item="'+key+'"')).join('')}</div>
    ${button('close','Another time',null,'quiet')}`);
}
function accepted(key){
  const id=game.partner,i=game.friends[id].decisions[key],reply=SEASON_ECHO[key][i];
  modal(status(game.friends[id]),`<div class="bighead">${avatar(game.me,7)}${avatar(id,7)}</div>
    ${flash(game.me,PROMISES[key][0])}${flash(id,PROMISES[key][1])}
    ${flash(game.me,SEASON_REPLIES[key][i])}${flash(id,reply)}
    <p>${key==='home'?'You put two names on the little brass plate by the door.':key==='steady'?'You link arms. For once, neither of you is in a hurry to get anywhere.':'There is a long, comfortable silence before you both say it again.'}</p>
    ${button('close','Continue')}`);
  say(id,reply,false,true);
}

function visitors(g,outfit,dating=false){
  const id=g.visit.id,c=CITIZENS[id];
  const art=prefs.mini||NEIGHBOURS[id]&&!c.arrival?walkArt:bodyArt;
  const outfitArt=(who,wear)=>storyPack.venueArt?.(who,g.visit.key)||
    art(who,dating&&outfit===5&&CITIZENS[who].arrival?seasonalWear(g,who):wear);
  return `<div class="visitors ${art===bodyArt?'tall':''} ${g.visit.key==='pool'?'poolside':''}" aria-label="You met ${c.name}">
    <img data-art="${outfitArt(g.me,outfit??playerWearFor(g))}" alt="${CAST[g.me].name}">
    <img data-art="${outfitArt(id,outfit??(dating?2:seasonalWear(g,id)))}" alt="${c.name}">
  </div>`;
}
function dateLine(g){
  const s=g.scene,{question,answers}=dateStory(s);
  if(!s.step)return [s.id,question];
  const a=answers[s.choice];
  return a.echo?[s.id,a.echo]:[g.me,a.line];
}
function dateView(g){
  const {id,key,step,choice}=g.scene,{title,frame,answers:replies}=dateStory(g.scene);
  const [speaker,line]=dateLine(g);
  const clothes={gym:3,pool:4,hall:2,bistro:2,park:5,river:5};
  return `${topbar(g)}<main class="stage daily">
    <div class="location"><small>${icon('heart','full')}${PLACES[key][0]}</small><strong>${title}</strong></div>
    ${visitors(g,clothes[key],true)}
    <section class="textbox" aria-live="polite">
      <div class="sceneMeta"><b>${CAST[speaker].name}${speaker===g.me?' · You':''}</b><button data-do="person" data-id="${id}">${status(g.friends[id])} · ${g.friends[id].dates} dates</button></div>
      ${step&&replies[choice].echo?homeLine(g.me,replies[choice].line):'<p class="narration">'+(step?replies[choice].detail:frame)+'</p>'}
      ${flash(speaker,line)}
      ${step?`<div class="actions"><strong class="success">+4 zł</strong>${giftAction(g)}${milestoneAction(g)}${eveningButtons(g,'end-day',true)}</div>`:
        `<div class="multi reply">${replies.map(({line:a},i)=>{
          return replyOption('date-choice',i,a,g.me,'Reply '+(i+1),'',false);
        }).join('')}</div>`}
    </section>
  </main>`;
}

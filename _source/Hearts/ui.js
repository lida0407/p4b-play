const app=document.getElementById('app'),sheet=document.getElementById('sheet');
const SAVE='p4b.hearts.1';
const LEGACY_SAVE='hearts-in-warsaw-year-v1';
let memory={},noSave=false,toastTimer,focusBefore=null;
try{
  // Account restoration may have populated the current key before this load.
  let raw=localStorage.getItem(SAVE);
  if(raw===null){
    raw=localStorage.getItem(LEGACY_SAVE);
    if(raw!==null){
      // A full browser store must not prevent the old story from opening.
      try{localStorage.setItem(SAVE,raw)}catch{noSave=true}
    }
  }
  if(raw!==null)memory=JSON.parse(raw)||{};
}catch{noSave=true}
const prefs={plMap:false,mini:false,muted:false,autoplay:true,music:true,musicLevel:.32,track:'auto',effects:true,rate:1,translations:true,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,...memory.prefs};
const slots=memory.slots||{},album=memory.album||[];
const yearbooks=memory.yearbooks||[];
for(const saved of Object.values(slots))archiveYear(yearbooks,saved);
let game=slots[memory.active]||null,picked=game?.me||'alex',wear=slots[picked]?.wear||0,pose=0,chosenVisit=0,fullLook=false;
function storeGame(){
  if(game)slots[game.me]=game;
  archiveYear(yearbooks,game);
  try{localStorage.setItem(SAVE,JSON.stringify({...memory,prefs,slots,active:game?.me||null,album,yearbooks}))}
  catch{noSave=true;}
}
function notice(msg){
  const area=document.getElementById('message');
  clearTimeout(toastTimer);
  area.textContent=localText(msg);area.className='shown';
  toastTimer=setTimeout(()=>area.className='',3200);
}
function round(doWhat,name,glyph,extra=''){
  return `<button class="round" data-do="${doWhat}" title="${name}" aria-label="${name}" ${extra}>${icon(glyph)}</button>`;
}
function button(doWhat,label,glyph='arrow',cl='primary',extra=''){
  return `<button class="${cl}" data-do="${doWhat}" ${extra}>${label}${glyph?icon(glyph):''}</button>`;
}
function avatar(id,pose=0){
  return `<span class="avatar ${id} ${NEIGHBOURS[id]?'palFace':''}" style="--base:${CITIZENS[id].color}"><img data-art="${NEIGHBOURS[id]?'walk-'+id:id+pose}" alt=""></span>`;
}
const star=()=>icon('sparkle');
function kicker(text){
  return `<div class="kicker"><i></i>${star()}<span>${text}</span>${star()}<i></i></div>`;
}
function tags(id){return '<div class="traits">'+CAST[id].traits.map(t=>'<span>'+t+'</span>').join('')+'</div>'}
function meter(f){
  return `<span class="meter bond" aria-label="${hearts(f)} hearts">${icon('heart','full')}${hearts(f)}</span>`;
}
function topbar(g){
  return `<header>${g?`<button class="profileTop" data-do="me" aria-label="Your profile and outfits">${avatar(g.me,outfitPose(g.wear,0))}<span><b>${CAST[g.me].name}</b><small>Day ${g.day}<span class="weekDay"> · ${DAY[weekday(g)]}</span><span class="shortDay"> · ${DAY[weekday(g)].slice(0,3)}</span></small></span>${icon('coat')}</button>`:signature()}
    <nav>${g?'':languageMenu(true)}${phoneButton(g)}${g?`${round('inventory','Backpack (B)','pack')}<button class="navBtn" data-do="relationships" aria-label="Relationships">${icon('people')}<span>Friends</span></button>
    <button class="navBtn" data-do="journal" aria-label="Polish phrasebook">${icon('book')}<span>Polish</span></button>`:(album.length||yearbooks.length)?button('album','<span>Memories</span>','heart','navBtn','aria-label="Memories"'):''}
    ${round('mute',prefs.muted?'Sound on':'Mute sound',prefs.muted?'muted':'sound')}${round('settings','Settings','gear')}</nav></header>`;
}
function intro(){
  const p=CAST[picked],existing=slots[picked];
  const showFull=fullLook||wear>=3;
  return `${topbar(null)}
  <main class="picker">
    <section class="showcase" aria-label="${p.name} in ${looks(picked)[wear]}">
      <button class="portrait ${showFull?'fullBody':''}" data-do="${showFull?'wear-next':'pose'}" aria-label="${showFull?'Next outfit':'See another expression'}"><img data-art="${showFull?bodyArt(picked,wear):picked+outfitPose(wear,pose)}" alt="${p.name} the ${p.animal.toLowerCase()}"></button>
      <div class="wardrobe">
        ${round('full-look',showFull?'Show portrait':'Show full body',showFull?'people':'coat','aria-pressed="'+showFull+'"')}
        ${round('wear-prev','Previous outfit','back')}
        <button data-do="wear-next" class="coatName">${icon('coat')}${looks(picked)[wear]}</button>
        ${round('wear-next','Next outfit','next')}
      </div>
    </section>
    <section class="selection">
      <div class="pickerTitle">${kicker('A year in Warsaw')}<h1>Choose your character</h1></div>
      <div class="roster" aria-label="Choose who to play">
        ${IDS.map(id=>`<button class="pick ${picked===id?'selected':''}" data-do="pick" data-id="${id}" aria-pressed="${picked===id}">${avatar(id)}${id===picked?'<b>'+icon('check')+'</b>':''}<span>${CAST[id].name}</span></button>`).join('')}
      </div>
      <div class="bio" aria-live="polite">
        <div class="nameRow"><h2>${p.name}</h2>${round('greet','Hear '+p.name+' in Polish','sound')}</div>
        <div class="byline">${icon(p.gender==='he'?'male':'female')}${p.animal}<i>·</i>${p.age}<i>·</i>${p.job}</div>
        ${tags(picked)}
        <p>${p.bio}</p>
      </div>
      <div class="goRow">${button('begin',existing?(existing.stage==='ending'?'View ending':'Resume as '+p.name):'Play as '+p.name)}
      ${existing?button('reset','New story','redo','quiet'):''}</div>
      <button class="introHelp" data-do="help">${icon('book')} How to play · 52 weeks of everyday Polish</button>
    </section>
  </main>`;
}
function hydrate(root){
  localizeView(root);
  for(const image of root.querySelectorAll('img[data-art]')){
    image.src=ASSETS[image.dataset.art]||ASSETS[image.dataset.art.replace(/\d+$/,'0')];
  }
}
function sceneArt(g){
  if(!g)return 'warsaw';
  if(g.stage==='festival')return festivalPhoto(g.festival.key);
  return seasonalArt(g,baseArt(g));
}
function baseArt(g){
  if(!g)return 'warsaw';
  if(['ending','ball'].includes(g.stage))return 'hall';
  if(g.stage==='town')return 'town';
  if(g.stage==='evening')return g.evening.late||g.evening.activity?'salon':g.evening.plan?PLACES[g.evening.plan.place][2]:'kitchen';
  if(g.stage==='work')return PLACES[g.shift.key][2];
  if(g.stage==='visit'||g.stage==='local')return PLACES[g.visit.key][2];
  if(g.stage==='result')return g.scene.visit===null?PLACES[STORIES[g.scene.id][g.friends[g.scene.id].n-1].place][2]:PLACES[outings(g.me,g.scene.id)[g.scene.visit].place][2];
  return PLACES[meeting(g).place][2];
}
function background(name){
  const land=document.getElementById('landscape');
  if(land.dataset.bg!==name){land.dataset.bg=name;land.style.backgroundImage='url('+ASSETS[name]+')'}
  const snow=document.getElementById('snow');
  if(!snow.childElementCount)for(let i=0;i<42;i++){
    const dot=document.createElement('i');
    dot.style.cssText='left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*25+'s;animation-duration:'+(9+Math.random()*14)+'s;--size:'+(2+Math.random()*3)+'px';
    snow.appendChild(dot);
  }
  snow.className=game?weatherClass(game):'winter';
  snow.hidden=!prefs.motion||!['warsaw','market','park','river','tram'].includes(name.split('-')[0]);
}
function redraw(voice=true,{save=true}={}){
  hush();
  const g=game;
  document.body.dataset.view=g?.stage||'intro';
  document.body.classList.toggle('still',!prefs.motion);
  background(sceneArt(g));
  soundtrack();
  app.innerHTML=!g?intro():g.stage==='evening'?eveningView(g):g.stage==='town'?town(g):g.stage==='festival'?festivalView(g):g.stage==='work'?workView(g):g.stage==='visit'?visitView(g):g.stage==='local'?dateView(g):g.stage==='ending'?ending(g):stage(g);
  hydrate(app);
  if(g?.stage==='town')centreMap(g.pos);
  if(save)storeGame();
  if(voice&&g&&['meeting','ball'].includes(g.stage))autoLine(g);
  if(voice&&g?.stage==='festival')festivalVoice(g);
  if(voice&&g?.stage==='evening')eveningVoice(g);
  if(voice&&g?.stage==='work'&&!g.shift.done)say(COACH,shiftTask(g).line,false,true);
  if(voice&&g?.stage==='local')say(...dateLine(g),false,true);
  if(voice&&g?.stage==='visit'){
    const v=g.visit;
    if(v.done&&v.chat)say(v.id,chatSpeech(v),false,true);
    else if(v.done&&v.greeting)say(v.id,v.greeting,false,true);
    else if(!v.done&&v.mode!=='reverse')say(COACH,v.line,false,true);
  }
  if(noSave&&!document.body.dataset.warned){
    notice('Saving is unavailable. Progress lasts until you close this tab.');
    document.body.dataset.warned='1';
  }
}

// Extra illustration packs register only in an explicitly illustrated build.
const storyPack={};
const app=document.getElementById('app'),sheet=document.getElementById('sheet');
const SAVE='p4b.hearts.1';
const LEGACY_SAVE='hearts-in-warsaw-year-v1';
let memory={},noSave=false,tooLargeForSync=false,toastTimer,focusBefore=null;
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
  if(raw!==null){
    memory=JSON.parse(raw)||{};
    tooLargeForSync=raw.length>900000;
  }
}catch{noSave=true}
const prefs={plMap:false,mini:false,muted:false,autoplay:true,music:true,musicLevel:.32,track:'auto',effects:true,rate:1,translations:true,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,...memory.prefs};
// Profile 1 stays at the released top-level paths. Profiles 2 and 3
// are independent, sparse additions in the same cloud-synced JSON value.
const PROFILE_NUMBERS=[1,2,3];
let profileNumber=PROFILE_NUMBERS.includes(memory.selectedProfile)?memory.selectedProfile:1;
let slots,album,yearbooks,game,picked,wear,pose=0,chosenVisit=0,fullLook=false;
function profileData(n){
  return n===1?memory:memory.extraProfiles?.[n];
}
function recentStory(data){
  const saves=data?.slots;
  if(!saves)return null;
  const id=[data.active,data.lastPlayed,...Object.keys(saves)].find(id=>IDS.includes(id)&&saves[id]?.me===id);
  return id?saves[id]:null;
}
function loadProfile(n){
  profileNumber=n;
  if(n!==1){
    memory.extraProfiles??={};
    memory.extraProfiles[n]??={};
  }
  const data=profileData(n);
  slots=data.slots??={};
  album=data.album??=[];
  yearbooks=data.yearbooks??=[];
  for(const saved of Object.values(slots)){
    if(!saved||!IDS.includes(saved.me))continue;
    if(typeof restoreContacts==='function')restoreContacts(saved);
    archiveYear(yearbooks,saved);
  }
  game=IDS.includes(data.active)?slots[data.active]||null:null;
  picked=game?.me||recentStory(data)?.me||'alex';
  wear=slots[picked]?.wear||0;
  pose=chosenVisit=0;fullLook=false;
}
loadProfile(profileNumber);
function storeGame(next=profileNumber){
  const data=profileData(profileNumber);
  if(game){
    slots[game.me]=game;
    data.lastPlayed=game.me;
  }
  data.active=game?.me||null;
  archiveYear(yearbooks,game);
  // Commit the source story and destination in a single write. A failed
  // switch must leave the current player in control of their live story.
  const destination=next===profileNumber?null:profileData(next);
  const oldActive=destination?.active;
  if(destination)destination.active=recentStory(destination)?.me||null;
  try{
    const value=JSON.stringify({...memory,prefs,selectedProfile:next});
    localStorage.setItem(SAVE,value);
    if(value.length>900000&&!tooLargeForSync)notice('This save is too large for account sync. It is saved in this browser.');
    tooLargeForSync=value.length>900000;
    noSave=false;
    return true;
  }catch{
    if(destination)destination.active=oldActive;
    noSave=true;
    return false;
  }
}
function selectProfile(n){
  if(!PROFILE_NUMBERS.includes(n))return;
  if(n===profileNumber){
    if(game)closeSheet();
    else if(recentStory(profileData(n))){
      picked=recentStory(profileData(n)).me;wear=slots[picked].wear;
      launch(false);
    }else closeSheet();
    return;
  }
  if(!storeGame(n)){
    modal('Could not switch profiles','<p>Your current progress could not be saved. Stay in this story and try again after freeing browser storage.</p>'+button('close','Back'));
    return;
  }
  closeSheet();
  loadProfile(n);
  review=null;savedOnly=false;activeStudy='daily';selectedCourse=-1;journalWeek=0;
  redraw(false,{save:false});window.scrollTo(0,0);
}
function profileStrip(){
  return `<div class="saveStrip" role="group" aria-label="Save profiles">
    ${button('profiles','Profiles','next','profileMenu')}
    ${PROFILE_NUMBERS.map(n=>{
      const g=recentStory(profileData(n)),name=g?CAST[g.me].name:'New';
      return button('profile-switch','<b>'+n+'</b><span>'+name+'</span>',null,'profileTab',
        'data-n="'+n+'" aria-pressed="'+(n===profileNumber)+'" aria-label="Profile '+n+' · '+name+(g?' · Day '+g.day:'')+'"');
    }).join('')}
  </div>`;
}
function profileLink(){
  return button('profiles',icon('people')+'<span>Save profiles</span><strong>Profile '+profileNumber+'</strong>','next','profileLink');
}
function profileMenu(){
  const cards=PROFILE_NUMBERS.map(n=>{
    const current=n===profileNumber;
    const g=current&&game?game:recentStory(profileData(n));
    const label='Profile '+n;
    const detail=g?CAST[g.me].name+' · Day '+g.day+' · '+g.coins+' zł':'Choose a character';
    const portrait=g?avatar(g.me):'<span class="blankPortrait">'+icon('people')+'</span>';
    return button('profile-switch',portrait+'<span><strong>'+label+'</strong><small>'+detail+'</small></span>'+
      (current?'<b>Current</b>':''),current?'check':'next','saveCard','data-n="'+n+'" aria-pressed="'+current+'"');
  });
  modal('Save profiles',`<div class="saveCards">${cards.join('')}</div>
    <p>Each profile saves every character separately. You can play the same character in more than one profile.</p>
    ${game?button('home','Switch character','people'):button('close','Back to characters')}
    <small>${noSave?'Storage unavailable in this browser.':tooLargeForSync?'Saved in this browser only. This save is too large for account sync.':'Progress saves automatically. Settings are shared.'}</small>`);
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
  return `<span class="avatar ${id} ${CITIZENS[id].arrival?'arrival':''} ${NEIGHBOURS[id]?'palFace':''}" style="--base:${CITIZENS[id].color}"><img data-art="${CITIZENS[id].arrival?'portraits-'+id+'-neutral':NEIGHBOURS[id]?'walk-'+id:id+pose}" alt=""></span>`;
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
  return `<header>${g?`<button class="profileTop" data-do="me" aria-label="Your profile and outfits · Profile ${profileNumber}">${avatar(g.me,outfitPose(g.wear,0))}<span class="playerLabel"><b>${CAST[g.me].name}<i class="profileNumber" aria-hidden="true">${profileNumber}</i></b><small>Day ${g.day}<span class="weekDay"> · ${DAY[weekday(g)]}</span><span class="shortDay"> · ${DAY[weekday(g)].slice(0,3)}</span></small></span>${icon('coat')}</button>`:signature()}
    <nav>${g?'':languageMenu(true)}${phoneButton(g)}${g?`${round('inventory','Backpack (B)','pack')}<button class="navBtn" data-do="relationships" aria-label="Relationships">${icon('people')}<span>Friends</span></button>
    <button class="navBtn" data-do="journal" aria-label="Polish phrasebook">${icon('book')}<span>Polish</span></button>`:(album.length||yearbooks.length)?button('album','<span>Memories</span>','heart','navBtn','aria-label="Memories"'):''}
    ${round('mute',prefs.muted?'Sound on':'Mute sound',prefs.muted?'muted':'sound')}${round('settings','Settings','gear')}</nav></header>`;
}
function intro(){
  const p=CAST[picked],existing=slots[picked];
  const showFull=p.arrival||fullLook||wear>=3;
  return `${topbar(null)}
  <main class="picker">
    <section class="showcase" aria-label="${p.name} in ${looks(picked)[wear]}">
      <button class="portrait ${showFull?'fullBody':''}" data-do="${showFull?'wear-next':'pose'}" aria-label="${showFull?'Next outfit':'See another expression'}"><img data-art="${showFull?bodyArt(picked,wear):picked+outfitPose(wear,pose)}" alt="${p.name} the ${p.animal.toLowerCase()}"></button>
      <div class="wardrobe">
        ${p.arrival?'':round('full-look',showFull?'Show portrait':'Show full body',showFull?'people':'coat','aria-pressed="'+showFull+'"')}
        ${round('wear-prev','Previous outfit','back')}
        <button data-do="wear-next" class="coatName">${icon('coat')}${looks(picked)[wear]}</button>
        ${round('wear-next','Next outfit','next')}
      </div>
    </section>
    <section class="selection">
      <div class="pickerTitle">${profileStrip()}<h1>Choose your character</h1></div>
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
  cityRefresh();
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

function scrapbookLink(g,id=''){
  const n=Object.entries(g.threads||{}).reduce((s,[key,h])=>s+(!id||id===key?h.history.length:0),0);
  return button('scrapbook',(id?CITIZENS[id].name+' · ':'')+'Photo album'+(n?' · '+n:''),'camera','soft albumLink','data-id="'+id+'"');
}
function projectPlaque(id){
  return button('scrapbook','<img data-art="snap-'+id+'" alt=""><span>'+PROJECTS[id][5]+'</span>','next','projectPlaque','data-id="'+id+'"');
}
function planTeaser(g,t){
  if(g.evening?.reply||g.evening?.resident||t.cue==='thanks')return '';
  if(t.cue==='recap')return '<small>'+t.title+' · About last night</small>';
  if(g.evening?.step&&g.evening.step!=='home')return '';
  const p=t.offer||nextPlan(g,t.id),active=!!phoneOptions(g).length;
  return `<div class="planTeaser">
    <div class="invitePhoto"><img data-art="${p.photo}" alt="">
      <div><small>${planName(p)}</small><b>${p.title}</b></div></div>
    <div class="voiceNote">${icon('sound')} Voice note</div>
    ${homeLine(t.id,p.intro)}
    ${active?button('join-plan',p.kind==='outing'?'Go out together':p.kind==='project'?'Help tonight':'Meet tonight','arrow','primary slim'):''}
    </div>`;
}
function planStory(p){
  if(p.kind==='thread'){
    const t=THREADS[p.id];
    return [t.setup,t.tension,t.memory[p.first]][p.part];
  }
  if(p.kind==='project')return PROJECTS[p.id][4];
  return p.page==='start'?(p.id==='zofia'?'She sends the address and offers to meet you at the door.':'The next tram leaves in a minute. You can make it, explain a delay or ask for help finding the way.'):
    (p.arrival===NOTES.later?'You catch the next tram. A familiar face is waiting for you. ':p.arrival===NOTES.askHelp?'Your friend walks you from the stop to the door. ':'')+PLANS[p.index][4];
}
function planAnswer(g,key,line,act='plan-answer',label='',data=''){
  const intents={date:'A date',friends:'As friends',time:'Come back another evening',later:'Explain a delay',come:'On time',askHelp:'Ask for help'};
  return `<div class="homeAnswer ${key==='date'?'roseAnswer':''}" data-selectable>
    <div>${(label||intents[key])?'<small class="intent">'+(label||intents[key])+'</small>':''}
    <strong lang="pl">${sentence(g.me,line)}</strong>${prefs.translations?'<small>'+en(line)+'</small>':''}</div>
    ${homeSound(g.me,line)}
    ${button(act,icon('arrow'),null,'answerArrow',(data||'data-id="'+key+'"')+' aria-label="'+en(line)+'"')}
  </div>`;
}
function planView(g){
  const e=g.evening,p=e.plan,id=p.id,name=CITIZENS[id].name,place=PLACES[p.place][0];
  const done=p.page==='done',closed=p.page==='close',date=planDateAllowed(g);
  const caption=done&&p.date?'Date with '+name:place+' · '+name;
  const image=p.kind==='outing'?
    `<div class="outingCast"><img data-art="${bodyArt(id,p.date?2:0)}" alt="${name}"></div>`:
    `<figure class="mountedPhoto"><img data-art="${p.photo}" alt="${p.kind==='project'?PROJECTS[id][5]:name+' · '+planName(p)}">
      <figcaption>${icon('pin')} ${caption}</figcaption></figure>`;
  const text=done?p.detail:closed?(date?'How do you want to spend this evening?':
    e.dated?'You’ve already had a date today. Enjoy the rest of the evening as friends.':'A little time together, just as friends.'):planStory(p);
  const tag=done?(p.date?'A date · '+g.friends[id].dates+' together':'Saved to photo album'):planName(p);
  return `${topbar(g)}<main class="nightRoom planRoom">
    ${image}
    <section class="nightPanel textbox planPanel" aria-live="polite">
      <div class="planPerson">${avatar(id)}<div><b>${name}</b><small>${g.pals[id]?'Friend only':status(g.friends[id])} · ${place}</small></div>
        <span>Day ${g.day}</span></div>
      ${homeHeader(g,tag,p.title)}
      <p>${text}</p>
      ${planRows(g).map(([who,l])=>homeLine(who,l)).join('')}
      ${done?'<div class="nightActions">'+scrapbookLink(g,id)+bedtime(g)+'</div>':
        planOptions(g).map(([key,l])=>planAnswer(g,key,l)).join('')}
    </section>
  </main>`;
}
function scrapbook(id=''){
  const g=game;
  const entries=Object.entries(g.threads||{}).filter(([key])=>!id||id===key).flatMap(([,h])=>h.history).sort((a,b)=>b.day-a.day);
  const projects=PAL_IDS.filter(k=>g.threads?.[k]?.project);
  const total=Object.values(g.threads||{}).filter(h=>h.step===3).length;
  const cards=entries.map(p=>`<button data-do="photo" class="photoTile" data-id="${p.id}" data-n="${p.day}">
    <img data-art="${p.photo}" alt=""><span><small>${CITIZENS[p.id].name} · Day ${p.day}${p.date?' · Date':''}</small>
    <b>${p.title}</b><small>${planName(p)}</small></span></button>`).join('');
  modal('Photo album',`<div class="sectionLine"><h3>${id?CITIZENS[id].name:'Warsaw evenings'}</h3>
    ${id?button('scrapbook','All photos','back','quiet'):'<small>'+total+'/5 stories · '+projects.length+'/6 projects</small>'}</div>
    ${entries.length?'<div class="photoGrid">'+cards+'</div>':'<p>The first photo appears here after an evening out. Open your phone before making cocoa.</p>'}
    <details><summary>How to collect photos</summary>
      <p>Finish a chapter with someone or meet a neighbour. Check your messages in the evening. After chapter two, watch for a three-part personal story. If you miss a plan, your friend can ask again. A gold star marks a completed project on the map.</p>
    </details>
    ${button('relationships','Friends','people','soft')}`);
}
function showPhoto(id,day){
  const p=game.threads?.[id]?.history.find(h=>h.day===day);
  if(!p)return;
  const intro=flash(id,p.intro),task=p.part===2?flash(id,THREADS[id].task):p.kind==='outing'?flash(COACH,PLANS[p.index][3]):'';
  modal(p.title,`<div class="photoReplay">
    <img data-art="${p.photo}" alt="${p.title}"><div><b>${CITIZENS[id].name} · Day ${day}</b>
    <small>${planName(p)}${p.date?' · Date':''}</small><p>${planStory(p)}</p></div></div>
    ${intro}${p.arrival?flash(game.me,p.arrival):''}${task}${flash(game.me,p.answer)}
    ${p.intent?flash(game.me,p.intent):''}${flash(id,p.reply)}
    <p>${p.detail}</p>${day<game.day&&p.recap!==p.reply?flash(id,p.recap,' · Next morning'):''}
    ${button('scrapbook','Photo album','back','soft')}`);
}
function planAction(act,el){
  const key=el.dataset.id;
  switch(act){
    case 'join-plan':if(startPlan(game))toTown();break;
    case 'plan-answer':if(choosePlan(game,key)){toTown();if(game.evening.step==='done')chime(1)}break;
    case 'scrapbook':scrapbook(key);break;
    case 'photo':showPhoto(key,Number(el.dataset.n));break;
  }
}

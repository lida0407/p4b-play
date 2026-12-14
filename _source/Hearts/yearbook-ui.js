// All pages also work from the title screen, with no active slot.
const YEAR_PAGES={photos:'Photos',friends:'People',work:'Work',polish:'Polish',replay:'Replay'};
function yearbookLink(g){
  return g?.stage==='ending'?button('yearbook','Year album','camera','primary slim'):'';
}
function yearbookShelf(){
  if(!yearbooks.length)return '';
  const row=(b,i)=>button('yearbook',avatar(b.me,11)+
    `<span><strong>${yearTitle(b)}</strong><small>${yearResult(b)} · Album ${i+1}</small></span>`,
    'camera','listRow','data-n="'+i+'"');
  return `<h3>Year albums</h3><div class="stack">${yearbooks.map(row).reverse().join('')}</div>${album.length?'<h3>Ball postcards</h3>':''}`;
}
function yearButton(page,n,label,glyph,cl='soft',data=''){
  return button('year-page',label,glyph,cl,`data-id="${page}" data-n="${n}" ${data}`);
}
function yearBookView(n,page='photos',pic=0){
  const b=yearbooks[n];
  if(!b||!Object.hasOwn(YEAR_PAGES,page))return;
  const items=Object.entries(YEAR_PAGES),i=items.findIndex(([k])=>k===page);
  const pager=(key,label,glyph)=>yearButton(key,n,label,glyph,'quiet');
  const pages={photos:yearPhotos,friends:yearPeople,work:yearWork,polish:yearPolish,replay:yearReplay};
  modal(yearTitle(b),`<section class="yearbook">
    <div class="ybTabs" role="group" aria-label="Album pages">
      ${items.map(([k,label])=>yearButton(k,n,label,null,'ybTab','aria-pressed="'+(k===page)+'"')).join('')}
    </div>
    ${page==='photos'?momentAlbumLink(b,n):''}
    ${pages[page](b,n,pic)}
    <div class="ybFloor">
      ${button('album','All memories','heart','quiet')}
      ${i===items.length-1?pager('photos','First page','back'):pager(items[i+1][0],items[i+1][1],'next')}
    </div>
  </section>`);
  const active=sheet.querySelector('.ybThumb[aria-pressed=true]');
  if(active){
    const strip=active.parentElement;
    strip.scrollLeft=active.offsetLeft+(active.offsetWidth-strip.clientWidth)/2;
  }
}
function yearPhotos(b,n,pic){
  const total=b.pictures.length+1,photo=yearPicture(b,b.pictures[pic-1]);
  const {day,art,id,voice}=photo;
  const turn=(dir,label)=>yearButton('photos',n,icon(dir),null,'round',
    `data-pic="${(pic+(dir==='back'?-1:1)+total)%total}" aria-label="${label} photo"`);
  return `<div class="ybSpread">
    <figure class="ybPrint">
      <div class="ybImage">
        <img class="ybScene" data-art="${art}" alt="${photo.title}">
        ${!pic?`<div class="ybPair">
          <img data-art="${bodyArt(b.me,2)}" alt="${CAST[b.me].name}">
          ${id?'<img data-art="'+bodyArt(id,2)+'" alt="'+CAST[id].name+'">':''}
        </div>`:''}
      </div>
      <figcaption>${season({day})[1]} · Day ${day}<span>${!pic&&id?yearTitle(b):id?CITIZENS[id].name:CAST[b.me].name}</span></figcaption>
    </figure>
    <div class="ybCaption" aria-live="polite">
      <small class="ybStamp">${!pic?'52 weeks in Warsaw':'From the album · '+(pic+1)}</small>
      <h3>${photo.title}</h3>
      <p>${photo.text}</p>
      ${total>1?`<div class="ybTurn">${turn('back','Previous')}<b>${pic+1} / ${total}</b>${turn('next','Next')}</div>`:''}
    </div>
  </div>
  ${voice?flash(...voice):''}
  ${total>1?`<div class="ybRoll" aria-label="Photo selection">
    ${[null,...b.pictures].map((p,i)=>{
      const x=yearPicture(b,p);
      return yearButton('photos',n,'<img data-art="'+x.art+'" alt="">',null,'ybThumb',
        `data-pic="${i}" aria-pressed="${i===pic}" aria-label="Day ${x.day} · ${x.title}"`);
    }).join('')}
  </div>`:''}
  ${b.keepsakes.length?`<div class="ybKeepsakes"><h3>${icon('gift')} Keepsakes</h3><p>${b.keepsakes.join(' · ')}</p></div>`:''}`;
}
function yearPeople(b){
  if(!b.people.length)return `<div class="ybEmpty"><img data-art="salon" alt="Living room"><h3>Time to yourself</h3>
    <p>You spent this year on your own. A visit from the map is enough to meet someone next time.</p></div>`;
  const row=p=>{
    const pal=NEIGHBOURS[p.id],c=CITIZENS[p.id],reply=STORIES[p.id]?.[0].answers[p.firstChoice];
    const impression=pal?.arc[0]||reply?.action;
    const line=pal?.lines[0]||reply?.reply;
    return `<details class="ybFriend" ${p.id===(b.id||b.people[0].id)?'open':''}>
      <summary>${avatar(p.id)}<span><strong>${c.name}</strong>
        <small>${[p.day?'Day '+p.day:'',PLACES[p.place]?.[0]].filter(Boolean).join(' · ')}</small></span>${icon('next')}</summary>
      <div class="ybReflection">
        <small>${p.id===b.id?yearResult(b):p.status}${p.dates?' · '+p.dates+(p.dates===1?' date':' dates'):''}</small>
        <p>${impression||'You crossed paths in the city.'}</p>
        ${line?flash(p.id,line,' · First conversation'):''}
      </div></details>`;
  };
  return `<div class="ybHeading"><h3>First meetings</h3><p>In the order you met around Warsaw.</p></div>
    <div class="ybPeople">${b.people.map(row).join('')}</div>`;
}
function yearWork(b){
  const shifts=b.jobs.reduce((s,j)=>s+j.count,0),pay=b.jobs.reduce((s,j)=>s+j.earnings,0);
  return `<div class="ybHeading"><h3>Work and home</h3>
    <p>${shifts?shifts+(shifts===1?' shift':' shifts')+' · '+pay+' zł earned.':'You finished the year without taking a paid shift.'}
    ${b.meals?b.meals+(b.meals===1?' dinner cooked.':' dinners cooked.'):''}</p></div>
    ${b.jobs.map(j=>`<div class="ybJob"><img data-art="${j.count?seasonalArt({day:j.first},PLACES[j.job][2]):'application'}" alt="">
      <div><small>${j.count?j.grade:'Interview complete'}</small><h3>${JOBS[j.job].title}</h3>
      ${j.count?`<p>First shift on day ${j.first} · ${j.count} ${j.count===1?'shift':'shifts'} · ${j.earnings} zł</p>`:''}
      ${j.certificate?'<p>'+icon('check')+' Certificate · Day '+j.certificate+'</p>':''}
      ${j.special?'<p>Special orders filled · '+j.special+'</p>':''}</div></div>`).join('')}
    ${!b.jobs.length?'<img class="ybInterior" data-art="salon" alt="Your apartment">':''}
    ${b.furnishings.length?`<div class="ybNotes"><h3>You brought home</h3>
      <p>${b.furnishings.map(k=>en(FURNITURE[k][0])).join(' · ')}</p></div>`:''}`;
}
function yearPolish(b){
  const s=b.study;
  const stat=(n,label)=>'<div><b>'+n+'</b><small>'+label+'</small></div>';
  return `<div class="ybHeading"><h3>Polish you practised</h3><p>At the end of day 364</p></div>
    <div class="ybStats">${stat(s.total,'Collected')}${stat(s.independent,'Answered unaided')}${stat(s.recalls,'Recalled later')}${stat(s.mastered,'Mastered')}</div>
    ${s.lines.length?`<p>Hear a line again or tap one Polish word to look it up.</p>
      <div class="ybExamples">${s.lines.map(t=>flash(t.id,t.line,' · '+t.level)).join('')}</div>`:
      '<p>You didn’t collect any phrases this year. Try one visit or shift next time.</p>'}
    ${s.words.length?`<div class="ybNotes"><h3>Saved words · ${s.words.length}</h3><div class="ybWords">
      ${s.words.filter(w=>DICT[w]).map(w=>'<span>'+words(w)+wordAudio(w)+'</span>').join('')}</div></div>`:''}`;
}
function yearReplay(b){
  const p=b.people.find(p=>p.id===b.id&&p.route!=null)||b.people.find(p=>p.route!=null);
  const next=Object.keys(FESTIVALS).find(k=>!b.pictures.some(p=>p.event===k));
  const route=p?STORIES[p.id][1]:null;
  const suggestion=route?`<p>In “${route.title}”, you told ${CAST[p.id].name} “${en(route.answers[p.route].line)}” Try the other reply and watch how the next meeting changes.</p>
      ${flash(b.me,route.answers[1-p.route].line,' · A different reply')}`:
    `<p>${next?'Look for “'+FESTIVALS[next].title+'” in '+SEASONS[FESTIVALS[next].season][1].toLowerCase()+'. You can go alone or with someone you know.':'Try a shared evening. Accept a phone invitation to see another side of a friend.'}</p>`;
  return `<div class="ybHeading"><h3>One choice to change</h3></div>${suggestion}
    <div class="ybHeading"><h3>Another story</h3><p>Start someone’s first day or return to their own save. To start over, open Character selection and choose New story. Your albums stay here.</p></div>
    <div class="ybRoster">${IDS.map(id=>{
      const slot=slots[id],label=!slot?'Start day 1':slot.stage==='ending'?'View ending':'Resume day '+slot.day;
      return button('year-switch',avatar(id)+'<span><strong>'+CAST[id].name+'</strong><small>'+label+'</small></span>','next','listRow','data-id="'+id+'"');
    }).join('')}</div>
    ${button('year-picker','Character selection','people','soft')}`;
}
function yearbookAction(act,el){
  const {n,id,pic}=el.dataset;
  switch(act){
    case 'yearbook':yearBookView(n===undefined?archiveYear(yearbooks,game):Number(n));return true;
    case 'year-page':yearBookView(Number(n),id,Number(pic||0));return true;
    case 'year-switch':
      if(!IDS.includes(id))return true;
      if(game)storeGame();
      // launch(false) uses the selected slot. Keep its saved outfit, even
      // when the previous character was dressed for the ball.
      picked=id;wear=slots[id]?.wear||0;pose=0;launch(false);
      return true;
    case 'year-picker':if(game)switchHome();else closeSheet();return true;
    default:return false;
  }
}

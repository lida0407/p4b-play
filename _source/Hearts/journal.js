let review=null;
function modal(title,content){
  stopSentence();
  hush();
  const open=sheet.open;
  if(open)window.warsawWalk?.leaveRoom();
  if(!open)focusBefore=document.activeElement;
  sheet.innerHTML=`<div class="modalTitle"><h2 id="modalHeading">${title}</h2>${round('close','Close','close')}</div><div class="modalBody">${content}</div>`;
  hydrate(sheet);
  if(!open)sheet.showModal();
  sheet.scrollTop=0;
  soundtrack();
}
function closeSheet(){
  if(!sheet.open)return;
  stopSentence();hush();sheet.close();soundtrack();
  if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});
  focusBefore=null;
}
function updateMusicLabel(){
  const el=sheet.querySelector('.playingTitle');
  if(el)el.textContent=localText(prefs.muted?'Sound muted':prefs.music?trackTitles[selectedTrack()]:'Music off');
}
function settings(){
  const controls=[['autoplay','Play Polish automatically'],['translations','English translations'],['mini','Use map figures during visits'],['plMap','Polish map labels'],['music','Background music'],['effects','Sound effects'],['motion','Weather and motion']];
  modal('Settings',profileLink()+languageMenu()+(storyPack.settings?.()||'')+controls.map(([k,label])=>`<label class="toggle">${label}<input type="checkbox" data-pref="${k}" ${prefs[k]?'checked':''}></label>`).join('')+
    `<div class="musicBox">
    <small>${icon('music')} <span class="playingTitle"></span></small>
    <label class="toggle">Track<select data-pref="track">${Object.entries({auto:'Follow the scene',...trackTitles}).map(([id,title])=>`<option value="${id}" ${id===prefs.track?'selected':''}>${title}</option>`).join('')}</select></label>
    <label class="toggle">Music volume<select data-pref="musicLevel">${[[.15,'Quiet'],[.32,'Soft'],[.55,'Full']].map(([value,label])=>`<option value="${value}" ${value===prefs.musicLevel?'selected':''}>${label}</option>`).join('')}</select></label>
    </div>
    <label class="toggle">Voice speed<select data-pref="rate">${[.8,.9,1,1.1,1.25].map(n=>'<option '+(prefs.rate===n?'selected':'')+' value="'+n+'">'+n+'×</option>').join('')}</select></label>
    <hr><small>${noSave?'Storage unavailable in this browser.':"Each character’s story saves automatically in this browser."}</small>
    <div class="actions">${button('help','How to play','help','soft')}${button('album','Memories','heart','soft')}</div>
    ${game?button('home','Switch character','people'):button('close','Back to characters')}`);
  updateMusicLabel();
}
function help(){
  modal('A year in Warsaw',`<h3>One round, one day</h3>
    <p>Pick any character. Tap a building to walk in, or use the arrow keys and Enter. The game decides who you meet. Monday to Friday you have one activity. On Saturday and Sunday, finish your first activity and tap Afternoon for a second. Choose work, a visit or a seasonal event. You can have one date per day.</p>
    <h3>Warsaw today</h3><p>Tap the clock or open Places. Follow a mission, meet a friend or practise two Polish replies. You can tap or speak. Free practice leaves your activity slots open.</p>
    <h3>Shops and errands</h3><p>Choose 3D to walk around, or tap the shop sign on either map. Try Find it, open Street words to review an order, or take a delivery. After work, practise giving change. At home, move your furniture in 3D. After a date, choose Walk together.</p>
    <h3>Backpack</h3><p>Tap the backpack or press B. Order items anywhere for 1 zł delivery, or buy at the local shop for the shelf price. Keep a map for one free delivery per day. Use a book before answering a visit question, or drink water before your first work task.</p>
    <p>Once per day, choose Use with and pick someone you’ve met. Read the clue first. This spends one item and changes their hearts by +1 or −1. You can still give your visitor a gift. Neither action takes an activity slot.</p>
    <h3>Four seasons</h3><p>Each season lasts 13 weeks. Open the event card on the map for two free outings per season. Go solo, as friends or on a date with someone you’re already seeing. Your answers shape the photo. The extra challenge and all eight events are optional.</p>
    <h3>After dark</h3><p>Choose Evening and open Activities to try a Polish phrase at home. Order cards, a TV, a record player or a pack of beer. Tea and stargazing are free. Use the phone first to invite a friend.</p>
    <p>Chapters and neighbour visits earn two hearts. At eight hearts someone you know well might ask to sleep on the sofa. You can say no. After a shared evening, choose One more talk and listen for what your guest needs. Your reply adds or costs two hearts. Chapters and dating commitments stay intact.</p>
    <h3>Morning to night</h3><p>Check your phone for a message from someone you know. After work or a visit, choose Evening to go home, or End day to skip straight to tomorrow. Choose Home on the map to visit your apartment. You can decorate, change clothes or stock up on groceries before work.</p>
    <p>Open the phone before cooking. Try a new outing, invite someone for cocoa or dinner, suggest tomorrow or say no. From chapter two, look for a personal story with three parts. Help neighbours with projects. Replay voice notes in Friends → Photo album. You can ignore a message and cook solo. Milk and cocoa are free. Only someone you’re already dating can share a date at home, once per day. Go to sleep to save both parts of the day in Goals.</p>
    <h3>Build & habits</h3><p>Open your profile or a friend’s profile to see Tadek’s sketches. A gym or pool visit counts as one active day. Choose Night snack after dinner or an evening activity for an extra helping. A guest may want to share a favourite. Only the people taking part get a mark on their chart.</p>
    <h3>At home</h3><p>Choose Kitchen for four recipes. Buy missing ingredients as a batch, or tap Groceries to buy one portion. Cook after starting the evening. Bread and butter is always free. Your wall holds gifts, photos and work certificates. After moving in, choose a print together and eat at home with your partner.</p>
    <h3>Solo work</h3><p>Choose Work on the map for a day on your own. Read orders, label products, fill a two-item order and check the total. The base wage rises after three shifts and again after eight at the same place. Each first try adds 1 zł. Promoted workers can earn another 3 zł by completing a special order on the payslip. Try an optional application and interview on the Work screen.</p>
    <h3>Learning journal</h3><p>Open Polish → Learning journal for four weeks of everyday situations. Try both settings or build a sentence. Revisit up to five suggestions a day without spending time or coins.</p><h3>Everyday Polish</h3><p>Tap an underlined word or a book on a word tile for its meaning, base form and pronunciation. Save it to My words for review. The book beside an answer lets you inspect words before you commit. Use the speaker or the slow button to listen. Retry as often as you like. Visit a place six times to collect all six phrases, then try the listening and missing-word exercises.</p>
    <h3>Speak and replay</h3><p>In Polish, try Listen and repeat or answer three new conversations. No microphone is needed. After day 364 open your Year album to see your photos, friends, work and Polish. Replay lets you start as someone new or return to an existing story.</p>
    <h3>Who’s who</h3><p>${IDS.length===6?'The other five main characters can become friends or romantic partners. Six neighbours have friendship stories and keepsakes.':'You can befriend or date any of the other '+(IDS.length-1)+' main characters. The '+PAL_IDS.length+' neighbours have friendship stories and keepsakes.'} Buy gifts in shops and give one to today’s visitor after the lesson.</p>
    <h3>Dating and vows</h3><p>Flirt or give a favourite gift to open a date in chapter four. After chapter five, you can ask for dates on outings. Once dating, try Date here to discover a short story in each of the 16 places. Share two dates and become partners from week 13. When you meet again, watch for the next step. Check Goals to track your path to a proposal or a wedding on day 364.</p>
    ${button('close','Got it','check')}`);
}
function ownProfile(){
  const c=CAST[game.me];
  modal(c.name+' · Your story',`${profileLink()}<p class="plot">${c.wish}</p>${tags(game.me)}
  ${buildLink(game,game.me)}
  <h3>Wardrobe</h3><div class="dress">${looks(game.me).map((a,i)=>button('change','<img data-art="'+bodyArt(game.me,i)+'" alt="">'+a,null,'','data-n="'+i+'" aria-pressed="'+(!game.autoWear&&game.wear===i)+'"')).join('')}</div>
  ${storyPack.sportLink?.(game.me,'gym','Gym & pool outfits')||''}
  ${wardrobeSeason(game)}
  <small>${c.arrival?'Your outfit changes in town. The map shows a miniature day, summer or ballroom look. The gym and pool have their own outfits.':'Your map outfit changes here. The gym, pool and ballroom have their own dress codes. Story close-ups use the three portrait outfits.'}</small>
  ${storyPack.storyPhotos?.(game.me)||''}
  <h3>Keepsakes</h3><p>${game.discoveries.length?game.discoveries.join(' · '):'Complete someone’s story to collect a keepsake.'}</p>
  <div class="actions">${button('calendar','Goals','calendar','soft')}${button('inventory','Backpack','pack','soft')}${button('album','Memories','heart','soft')}</div>`);
}
function relationships(){
  const group=(list,pal)=>'<div class="stack">'+Object.entries(list).map(([id,f])=>
    button('person',avatar(id)+'<span><strong>'+CITIZENS[id].name+'</strong><small>'+(pal?palStatus(f):status(f)+(f.dates?' · '+f.dates+' dates':''))+'</small></span>'+meter(f),'next','listRow','data-id="'+id+'"')).join('')+'</div>';
  modal('Friends in Warsaw',button('half-gallery','Halfway Love · 19','heart','soft momentLink')+
    momentAlbumLink(game)+scrapbookLink(game)+'<h3>Friends or dates</h3>'+group(game.friends,false)+'<h3>Neighbours · Friends only</h3>'+group(game.pals,true));
}
function profile(id){
  const c=CITIZENS[id],pal=game.pals[id],f=pal||game.friends[id];
  const history=pal?c.arc.slice(0,f.n).map((text,i)=>`<details><summary>${en(c.lines[i])}</summary>${flash(id,c.lines[i])}<p>${text}</p></details>`).join(''):
    f.history.map(h=>`<details><summary>Day ${h.day} · ${h.title}</summary>
    ${h.festival?flash(COACH,h.reply)+flash(game.me,h.line):h.local||h.homeVisit?flash(id,h.reply)+flash(game.me,h.line):flash(game.me,h.line)+flash(id,h.reply)}<p>${h.detail}</p>${h.echo?flash(id,h.echo):''}</details>`).reverse().join('');
  modal(c.name+' · '+(pal?palStatus(f):status(f)),`<img class="whole" data-art="${bodyArt(id,c.arrival?seasonalWear(game,id):pal?0:f.dating?2:1)}" alt="${c.name}">
    <div class="byline">${c.animal} · ${pal?'Friend only':c.age} · ${c.job}</div>
    ${pal?'':tags(id)}<p>${c.bio}</p>
    ${pal?meter(f)+'<b>'+Math.min(4,f.n)+' / 4 chapters · '+f.n+' visits</b>':(f.n>=2?'<p class="plot">'+c.secret+'</p>':'')+'<div class="layoutRow">'+meter(f)+'<small>'+f.n+' / 5 chapters · '+f.dates+' dates</small></div>'}
    ${buildLink(game,id)}
    ${storyPack.storyPhotos?.(id)||''}
    ${talkMemories(id,f)}
    ${f.given?'<p>Last gift · '+GOODS[f.given][0]+'</p>':''}
    ${f.n>=(pal?4:5)?'<p class="keepsake">Keepsake · '+(c.keepsake||c.reward)+'</p>':''}
    ${!pal&&f.dating?'<small>Local dates · '+new Set(f.history.filter(h=>h.local).map(h=>h.local)).size+' / 16 places</small>':''}
    ${pal?Object.values(game.festivals||{}).filter(a=>a.id===id).map(a=>button('season-photo',FESTIVALS[a.key].title,'camera','soft','data-id="'+a.key+'"')).join(''):''}
    ${game.threads?.[id]?scrapbookLink(game,id):''}
    ${history?'<h3>Shared memories</h3>'+history:''}
    ${button('relationships','All friends','people','quiet')}`);
}
function calendar(){
  const g=game,id=g.partner||Object.keys(g.friends).sort((a,b)=>g.friends[b].dates-g.friends[a].dates||g.friends[b].n-g.friends[a].n)[0],f=g.friends[id],w=roundName(g);
  const partner=g.partner||f.dates||f.n?CAST[id].name+' · '+f.dates+' date'+(f.dates===1?'':'s'):'Getting to know the city';
  const page=g.day-weekday(g);
  modal('Week '+w+' of 52',`<div class="yearGrid">${Array.from({length:52},(_,i)=>'<i class="'+(i+1<w?'passed':i+1===w?'current':'')+'"></i>').join('')}</div>
    ${seasonEntry(g)}
    <h3>${partner}</h3>
    <p>Day ${g.day} of 364 · ${Object.keys(g.progress).length} of 16 places visited</p>
    <div class="stack">
    <div class="layoutRow"><strong>Finish five chapters</strong><small>${f.n===5?'Complete':f.n+' / 5'}</small></div>
    ${GOALS.map(([k,week,dates,label])=>`<div class="layoutRow"><strong>${label}</strong><small>${g.together[k]?'Day '+g.together[k]:'Week '+week+'+ · '+dates+' dates'}</small></div>`).join('')}
    <div class="layoutRow"><strong>Engage or marry</strong><small>${f.vow?status(f):'Day 364 · 8 dates'}</small></div></div>
    <p>Flirt or give a favourite gift for a date in chapter four. Dates are also available on later outings. Choose each milestone when you meet. Dates add up with one person. You can stay friends, too.</p>
    ${weekSummary(g,w)}<h3>This week</h3>
    <div class="stack">${DAY.map((day,i)=>{
      return '<div class="layoutRow '+(weekday(g)===i?'today':'')+'"><strong>'+day+'</strong><small>'+workCalendar(g,page+i)+'</small></div>';
    }).join('')}</div>${button('close','Back',null,'quiet')}`);
}
function outing(id){
  const f=game.friends[id],choices=outings(game.me,id);
  modal('Time with '+CAST[id].name,`<p>Choose an outing for ${CAST[game.me].name} and ${CAST[id].name}.</p><div class="stack">${[4,0,1,2,3].map(i=>{
    const m=choices[i];
    return button('visit',icon(i===4?'sparkle':'pin')+'<span><strong>'+m.title+'</strong><small>'+(i===4?'Your shared story · '+(HALFWAY[pairKey(game.me,id)]?'Halfway Love · On a date · ':''):'')+PLACES[m.place][0]+(f.outings.includes(i)?' · Revisit':'')+'</small></span>',chosenVisit===i?'check':null,'listRow '+(chosenVisit===i?'activeTab':''),'data-id="'+id+'" data-n="'+i+'"');
  }).join('')}</div>
    ${!game.morning?.date&&openHeart(game,id)?button('plan-date',f.dating?'Go on a date':'Ask them on a date','heart','primary','data-id="'+id+'"'):''}
    ${button('plan','Hang out as friends','people','soft','data-id="'+id+'"')}`);
}
function memories(){
  modal('Memories',yearbookShelf()+(album.length?'<div class="stack">'+album.map((a,i)=>button('postcard',avatar(a.id,a.love?7:0)+'<span><strong>'+CAST[a.me].name+' &amp; '+CAST[a.id].name+'</strong><small>'+(a.love?(a.vow==='marry'?'Married':'Engaged'):'Friends for life')+'</small></span>',a.love?'heart':'people','listRow','data-n="'+i+'"')).join('')+'</div>':yearbooks.length?'':'<p>Finish the year to keep an album here. Memories stay with you when you begin another story.</p>'));
}
function postcard(a){
  const e=EXTRA.endings[a.id];
  modal(CAST[a.me].name+' &amp; '+CAST[a.id].name,`<div class="bighead">${avatar(a.me,11)}${avatar(a.id,a.love?7:0)}</div>
  ${kicker(a.love?(a.vow==='marry'?'Married':'Engaged'):'Friends for life')}<p>${e.echoes[a.route]}</p>${a.memory?'<p>'+a.memory+'</p>':''}<p>${e[a.love?'love':'friend']}</p>${flash(a.id,a.love?PROMISES[a.vow][1]:EXTRA.lines[6])}
  ${button('album','All memories','heart','soft')}`);
}
function flash(id,line,detail=''){
  return `<div class="flash"><div><small>${CITIZENS[id]?.name||(id==='word'?'Word':'Polish')}${detail}</small><strong lang="pl">${sentence(id,line)}</strong><small>${en(line)}</small></div>
    ${round('phrase','Play Polish','sound','data-id="'+id+'" data-line="'+encodeURIComponent(line)+'"')}
    ${round('phrase','Play slowly','slow','data-id="'+id+'" data-line="'+encodeURIComponent(line)+'" data-slow="yes"')}</div>`;
}
function showBook(){
  const g=game,total=g.lessons.length,known=g.lessons.filter(t=>recallLabel(t)==='Mastered').length;
  modal('Polish phrasebook',speakingLink(g)+studyEntry(g)+practiceEntry(g)+button('dictionary','Dictionary · '+vocabulary.length+' words','book','soft')+(total?`<p>${total} ${total===1?'phrase':'phrases'} · ${known} mastered. Recall on later days builds mastery.</p>
    ${button('review','Practice '+Math.min(5,total)+(total===1?' phrase':' phrases'),'book')}
    <input class="search" autocapitalize="off" autocomplete="off" autocorrect="off" enterkeyhint="search" aria-label="Find a phrase" placeholder="Search Polish or English…" type="search">
    <div class="stack" id="phrases"></div>`:'<p>Try a lesson or start a shift to collect your first phrase.</p>'));
  if(total)phraseList('');
}
function plain(x){return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').replaceAll('đ','d').replaceAll('ı','i')}
function phraseList(q){
  const rows=game.lessons.slice().reverse().filter(t=>plain(t.line+' '+localText(en(t.line))).includes(plain(q)));
  document.getElementById('phrases').innerHTML=rows.map(t=>'<div class="practicePhrase">'+flash(t.id,t.line,' · '+recallLabel(t))+button('practice-repeat','Listen and repeat','sound','quiet','data-line="'+encodeURIComponent(t.line)+'"')+'</div>').join('')||'<p>No phrases found.</p>';
  localizeView(document.getElementById('phrases'));
}
function practice(single=false){
  const rank=t=>t.rank*1000+Math.min(15,t.seen)-20*Math.min(10,t.misses);
  const items=shuffle(single?game.savedWords:game.lessons,Date.now()).sort((a,b)=>rank(a)-rank(b)).slice(0,5);
  review={items,single,i:0,correct:0,wrong:[],answered:false};
  question();
}
function question(){
  const r=review,t=r.items[r.i];
  if(!t){
    modal('Practice complete',`<p>${r.correct} of ${r.items.length} correct on your first try. Missed phrases come back sooner.</p>
      ${button(r.single?'my-words':'journal',r.single?'My words':'Back to phrases','book','soft')}${button(r.single?'review-words':'review','Practice again','redo')}`);
    chime(2);return;
  }
  const bank=r.single?vocabulary.map(vocabLine):game.lessons.map(a=>a.line),seed=t.day*131+r.i+t.seen;
  if(!r.wrong.length&&!r.answered){
    r.list=alternatives(t.line,seed,bank.length>=3?bank:null);
    r.reverse=r.i%2===1||prefs.muted;
  }
  modal('Practice · '+(r.i+1)+' / '+r.items.length,
    r.answered?`<p class="success">${words('Dobrze!')} · ${r.outcome}</p>${flash(t.id,t.line)}${button('review-next','Next')}`:
    `<p>${r.reverse?'How do you say this in Polish?':'Listen and choose the meaning.'}</p>
    ${r.reverse?'<h2>'+en(t.line)+'</h2>':playback()}
    <div class="multi">${r.list.map((line,i)=>choiceWithWords('review-guess',i,line,r.reverse,r.wrong.includes(i),r.single?'word':bank.length>=3?game.lessons.find(t=>t.line===line)?.id:'') ).join('')}</div>
    ${r.wrong.length?'<p class="try">Try again. '+(r.reverse?'Listen for the right answer.':sentence(t.id,t.line))+'</p>':''}`);
  if(!r.reverse||r.answered||r.wrong.length)say(t.id,t.line,false,true);
}

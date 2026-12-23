function confirmAction(title,text,action,label,id=''){
  modal(title,`<p>${text}</p>${button(action,label,'arrow','primary','data-id="'+id+'"')}${button('close','Cancel',null,'quiet')}`);
}
function answerTest(ok,index){
  const g=game,s=g.scene,t=learn(g,s.id,meeting(g).focus);
  if(!ok){
    s.wrong.push(index);s.built=[];recallRecord(g,t,false,false,meeting(g).place);
    chime(3);redraw(false);
    return;
  }
  recallRecord(g,t,true,s.usedHint||s.wrong.length,meeting(g).place);
  changeStep(g,'choose');chime(1);redraw(false);
}
function advanceScene(){
  const s=game.scene;
  const step={ask:'accept',accept:'start',start:'test',say:'response'}[s.step];
  if(!step)return;
  s.reveal=false;changeStep(game,step);redraw();
}
function toTown(){
  closeSheet();redraw();window.scrollTo(0,0);
}
function switchHome(){
  picked=game.me;wear=game.wear;pose=0;
  storeGame();game=null;toTown();
}
function launch(fresh){
  game=!fresh&&slots[picked]?slots[picked]:newGame(picked,wear);
  if(game.stage!=='ending'&&game.wear!==wear){game.wear=wear;game.autoWear=false}
  closeSheet();redraw();window.scrollTo(0,0);
  chime(1);
}
function visitBall(choice){
  if(!ballNext(game,choice))return;
  if(game.stage==='ending'){
    const {id,romance,vow}=game.scene,me=game.me,route=game.friends[id].route;
    if(!album.some(a=>a.id===id&&a.me===me&&a.vow===vow&&a.route===route))album.push({id,love:romance,me,route,vow,memory:yearMemory(game,id,romance)});
    chime(2);
  }
  redraw();window.scrollTo(0,0);
}
sheet.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
sheet.addEventListener('click',e=>{
  if(e.target!==sheet)return;
  const r=sheet.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeSheet();
});
sheet.addEventListener('input',e=>{
  if(!e.target.matches('.search'))return;
  if(e.target.id==='lexicon')dictionaryResults(e.target.value);
  else phraseList(e.target.value);
  keepSearchVisible(e.target);
});
sheet.addEventListener('change',e=>{
  const k=e.target.dataset.pref;
  if(!k)return;
  prefs[k]=k==='track'||k==='sceneArt'?e.target.value:['rate','musicLevel'].includes(k)?Number(e.target.value):e.target.checked;
  if(['music','track','musicLevel'].includes(k)){
    unlock();soundtrack();storeGame();updateMusicLabel();return;
  }
  redraw(false);
});
function handle(el){
  const {do:act,id,item,line,slow}=el.dataset,n=Number(el.dataset.n),g=game,s=g?.scene;
  unlock();
  if(act.startsWith('life-'))return lifeAction(act,id,el,n);
  if(act.startsWith('city-'))return cityAction(act,id,el);
  if(act.startsWith('speak-'))return speakingAction(act,id,el);
  if(storyPack.handle?.(el)||storyPack.stickerAction?.(el)||storyPack.sportAction?.(el)||storyPack.groupAction?.(el)||storyPack.photoAction?.(el))return;
  switch(act){
    case 'half-gallery':halfwayGallery();break;
    case 'half-preview':showHalfway(id,'preview');break;
    case 'half-date':showHalfway(id,'date');break;
    case 'half-keep':if(keepHalfway(g,id)){redraw(false);showHalfway(id,'date');chime(1)}break;
    case 'half-replay':showHalfway(id,'replay',n);break;
    case 'moment':showMoment(dateMoment(g));break;
    case 'moment-choose':{
      const m=keepMoment(g,id,n);
      if(m){redraw(false);showMoment(m);chime()}
      break;
    }
    case 'moment-replay':showMoment(savedMoment(n===-1?g:yearbooks[n],id,item),true,n);break;
    case 'moment-album':momentAlbum(n);break;
    case 'moment-zoom':{
      const zoom=el.closest('.momentScene').classList.toggle('zoom');
      el.setAttribute('aria-expanded',zoom);
      sheet.scrollTop=0;break;
    }
    case 'profiles':profileMenu();break;
    case 'profile-switch':selectProfile(n);break;
    case 'pick':picked=id;pose=0;wear=slots[picked]?.wear||0;redraw();chime();break;
    case 'full-look':fullLook=!(fullLook||wear>=3);if(!fullLook)wear=wear%3;redraw(false);break;
    case 'pose':pose=(pose+1)%4;redraw(false);break;
    case 'wear-next':case 'wear-prev':{const count=looks(picked).length;wear=(wear+count+(act==='wear-next'?1:-1))%count;}pose=0;redraw();chime();break;
    case 'greet':{
      const greet=STORIES[picked][0].start;
      say(picked,greet,false,false,el);
      notice(pl(greet)+' · '+en(greet));break;
    }
    case 'begin':launch(false);break;
    case 'reset':confirmAction('Start over as '+CAST[picked].name+'?', 'This replaces this character’s current story, backpack and phrasebook. Your memories and other characters’ progress will stay.','fresh','Start a new story');break;
    case 'fresh':launch(true);break;
    case 'help':help();break;
    case 'settings':settings();break;
    case 'mute':toggleMute(!prefs.muted);if(s?.step==='test'||g?.stage==='visit')redraw(false);break;
    case 'home':switchHome();break;
    case 'close':closeSheet();break;
    case 'me':ownProfile();break;
    case 'habits':habitsView(id);break;
    case 'extra-menu':extraMenu();break;
    case 'extra-eat':extraEat(id);break;
    case 'change':g.autoWear=false;g.wear=n;redraw(false);ownProfile();break;
    case 'relationships':relationships();break;
    case 'person':profile(id);break;
    case 'local-date':if(localDate(g))toTown();break;
    case 'date-choice':if(chooseDate(g,n)){chime(1);redraw()}break;
    case 'work-board':workBoard();break;
    case 'start-work':if(startShift(g,id))toTown();break;
    case 'work-help':g.shift.hint=!g.shift.hint;g.shift.usedHint=true;redraw(false);break;
    case 'work-pick':{
      const ok=tryWork(g,n);
      if(ok===null)break;
      redraw(false);chime(ok?1:3);
      if(g.shift.task!==3)say(COACH,labelLine(JOBS[g.shift.key],n),false,true);
      break;
    }
    case 'next-task':if(nextDuty(g)){redraw();if(g.shift.wage)chime(2)}break;
    case 'directory':directory();break;
    case 'walk':walk(n);break;
    case 'daily':{
      const ok=tryDaily(g,n);
      redraw(ok);chime(ok?1:3);break;
    }
    case 'chat-open':if(openChat(g))redraw();break;
    case 'chat-answer':if(answerChat(g,n)){redraw();chime()}break;
    case 'afternoon':if(nextSlot(g)){toTown();chime()}break;
    case 'shop':shop();break;
    case 'buy':if(buy(g,item)){redraw(false);shop(item);chime(1)}break;
    case 'inventory':inventory();break;
    case 'bag-errand':showErrand(item);break;
    case 'errand-answer':submitErrand(el,n);break;
    case 'bag-plant':
      if(plantSeeds(g)){redraw(false);inventory('bag');chime(1)}
      break;
    case 'bag-view':inventory(id,item);break;
    case 'bag-order':case 'bag-use':case 'bag-pick':case 'bag-confirm':
    case 'bag-book':case 'bag-water':bagAction(act,item,id);break;
    case 'dictionary':dictionary();break;
    case 'my-words':dictionary(true);break;
    case 'tile-info':showDefinition(id);break;
    case 'pronounce':say('word',id,!!slow,false,el);break;
    case 'save-term':toggleTerm(id,el);break;
    case 'review-words':if(g.savedWords?.length)practice(true);break;
    case 'inspect':if(g?.stage==='meeting'&&g.scene.step==='test'){g.scene.usedHint=true;storeGame()}inspect(decodeURIComponent(line),id);break;
    case 'word-close':lookup.close();break;
    case 'ask-promise':askPromise(item);break;
    case 'promise':if(promise(g,item,n)){redraw(false);accepted(item);chime(2)}break;
    case 'gift':giftPicker(id);break;
    case 'give':if(give(g,id,item)){redraw(false);giftReceived(id);chime(1)}break;
    case 'album':memories();break;
    case 'postcard':postcard(album[n]);break;
    case 'calendar':calendar();break;
    case 'rest':stayHome();break;
    case 'building-visit':if(g.stage==='town'){enter(g,'home');toTown()}break;
    case 'phone':phoneView();break;
    case 'start-evening':case 'evening-phone':
      if(startEvening(g)){toTown();if(act==='evening-phone')phoneView()}
      break;
    case 'text-follow-up':
      if(sendFollowUp(g,id)){
        redraw(false);phoneView(false);
        sheet.querySelector('.sentReply')?.scrollIntoView({block:'nearest'});
        say(g.me,FOLLOW_UPS[id][0],false,true);
      }
      break;
    case 'text-back':
      if(answerMessage(g,id)){redraw(false);phoneView();chime()}
      break;
    case 'cook-start':if(beginRecipe(g))toTown();break;
    case 'cook-hint':g.evening.hint=!g.evening.hint;g.evening.usedHint=true;redraw(false);break;
    case 'cook-pick':{
      const ok=cook(g,n);
      if(ok!==null){redraw(ok);chime(ok?1:3)}
      break;
    }
    case 'flavour':if(flavourChoice(g,id))redraw();break;
    case 'evening-talk':if(finishCocoa(g,id==='polite'?'friendly':id)){redraw();chime(1)}break;
    case 'sleep':if(bedtimeReady(g))finishDay(g,true);break;
    case 'end-day':case 'leave':finishDay(g,false);break;
    case 'meet':if(startMeeting(g,id))toTown();break;
    case 'outing':chosenVisit=suggestOuting(g,id);outing(id);break;
    case 'visit':chosenVisit=n;outing(id);break;
    case 'plan-date':case 'plan':if(startMeeting(g,id,chosenVisit,act==='plan-date'))toTown();break;
    case 'next':advanceScene();break;
    case 'reveal':s.reveal=true;redraw(false);break;
    case 'replay':case 'slow':{
      const t=sheet.open?review.items[review.i]:null;
      const [who,what]=t?[t.id,t.line]:currentLine(g);
      say(who,what,act==='slow',false,el);break;
    }
    case 'farewell':say(s.id,farewellLine(s),false,false,el);break;
    case 'hint':s.hint=!s.hint;s.usedHint=true;redraw(false);break;
    case 'guess':answerTest(taskOptions(g)[n]===meeting(g).focus,n);break;
    case 'word':{
      const {w}=puzzleWords(g);
      s.selectedWord=termKey(w[n]);
      if(!s.built.includes(n))s.built.push(n);
      if(s.built.length===w.length)answerTest(s.built.map(i=>w[i]).join(' ')===w.join(' '),-1);
      else{chime();redraw(false)}
      if(AUDIO['word|'+s.selectedWord])say('word',s.selectedWord,false,true);
      break;
    }
    case 'remove-word':s.built.splice(n,1);s.selectedWord=null;redraw(false);break;
    case 'sample':say(g.me,options(g)[n].line,false,false,el);break;
    case 'choose':if(chooseReply(g,n))redraw();break;
    case 'resolve':if(resolveMeeting(g)){redraw();chime(1);say(s.id,farewellLine(s),false,true)}break;
    case 'ball-next':visitBall(item);break;
    case 'journal':showBook();break;
    case 'phrase':say(id,decodeURIComponent(line),!!slow,false,el);break;
    case 'review':practice();break;
    default:if(!pastimeAction(act,el)&&!lessonAction(act,el)&&!apartmentAction(act,el)&&!careerAction(act,el)&&!seasonAction(act,el)&&!yearbookAction(act,el)&&!practiceAction(act,el))planAction(act,el);break;
    case 'review-guess':{
      const r=review,t=r.items[r.i];
      if(r.list[n]===t.line){
        r.outcome=recallRecord(g,t,true,r.usedHint||r.wrong.length,'practice');
        if(!r.wrong.length)r.correct++
        r.answered=true;
      }else{r.wrong.push(n);recallRecord(g,t,false,false,'practice')}
      storeGame();question();chime(r.answered?1:3);break;
    }
    case 'review-next':review.i++;review.wrong=[];review.answered=false;review.usedHint=false;question();break;
  }
}
document.addEventListener('click',e=>{
  const term=e.target.closest('[data-word]');
  if(term){openWord(term);return}
  const el=e.target.closest('button[data-do]')||e.target.closest('[data-selectable]')?.querySelector('.answerArrow');

  if(!el||el.disabled)return;
  const inside=sheet.open;
  handle(el);
  if(!sheet.open&&!inside&&!el.isConnected&&e.detail===0){
    const same=[...app.querySelectorAll('button[data-do]')].find(x=>x.dataset.do===el.dataset.do&&x.dataset.id===el.dataset.id&&x.dataset.n===el.dataset.n);
    (same||app.querySelector('main button:not(:disabled)'))?.focus({preventScroll:true});
  }
});
document.addEventListener('keydown',e=>{
  if(e.repeat||e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.target.matches('[data-word]')&&['Enter',' '].includes(e.key)){e.preventDefault();openWord(e.target);return}
  if(sheet.open||lookup.open||voiceLab.open)return;
  if(game&&e.key.toLowerCase()==='b'&&!e.target.closest('input,select,textarea')){e.preventDefault();inventory();return}
  if(game?.stage==='town'&&moveKey(e))return;
  if(!game&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    app.querySelector('[data-do="pick"][data-id="'+IDS[(IDS.indexOf(picked)+IDS.length+(e.key==='ArrowRight'?1:-1))%IDS.length]+'"]').click();
    app.querySelector('.pick.selected').focus();return;
  }
  if(e.key==='Escape'){settings();return;}
  if(game&&e.key.toLowerCase()==='r'){app.querySelector('[data-do="replay"]')?.click();return;}
  if(e.target.closest('button,input,select,[data-word]'))return;
  if(e.key==='Enter'||e.key===' '){
    const next=app.querySelector('[data-do="next"],[data-do="resolve"],[data-do="leave"],[data-do="begin"],[data-do="ball-next"]');
    if(next&&game?.scene?.step!==3){e.preventDefault();next.click()}
  }
});
// Rendering alone must not rewrite a migration or preempt a pending account restore.
redraw(false,{save:false});
document.getElementById("startup")?.remove();

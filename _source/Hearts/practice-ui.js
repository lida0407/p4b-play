// Word lookup and voice playback are always separate from choosing a reply.
function practiceEntry(g){
  const run=g.practice;
  const label=!run?'Try three conversations':practiceCurrent(g)?'Resume · '+(run.i+1)+' of 3':'See conversation results';
  return `<div class="practiceEntry">
    ${button('practice-repeat','Listen and repeat','sound','soft')}
    ${button('practice-start',label,'people','soft')}
  </div>`;
}
const practiceBack=()=>button('journal','Phrasebook','back','quiet');
function practiceRepeat(index=0,mode='listen',line=''){
  const deck=practiceDeck(game);
  if(line)index=Math.max(0,deck.findIndex(t=>t.line===line));
  index=(index+deck.length)%deck.length;
  const item=deck[index],who=CITIZENS[item.id]?.name||'Polish guide';
  const page=['listen','turn','compare'].indexOf(mode),next=['practice-turn','practice-compare','practice-next'][page];
  const instruction=[
    'Listen to the phrase. Try the slow version to catch each sound.',
    CITIZENS[item.id]?'Repeat '+who+'’s words aloud from memory. You might use a different form for yourself.':'Say the phrase aloud from memory. Take as much time as you need.',
    'Listen again. Did you stress the same syllables? Try matching the rhythm.'
  ][page];
  const cue=mode==='turn'?`<div class="repeatCue">${avatar(game.me,1)}<p>${en(item.line)}</p></div>`:
    `<div class="repeatText"><strong lang="pl">${sentence(item.id,item.line)}</strong>
      ${prefs.translations||mode==='compare'?'<p>'+en(item.line)+'</p>':''}</div>`;
  modal('Listen and repeat',`<section class="repeatLesson">
      <div class="repeatSpeaker">${CITIZENS[item.id]?avatar(item.id):icon('sound')}
        <div><small>${item.day?'Day '+item.day:'Practice'} · ${index+1} of ${deck.length}</small><strong>${who}</strong></div>
        ${round('practice-prev','Previous phrase','back','data-n="'+index+'"')}
        ${round('practice-next','Next phrase','next','data-n="'+index+'"')}
      </div>
      <ol class="repeatSteps">${['Listen','Your turn','Compare'].map((s,i)=>'<li '+(i===page?'aria-current="step"':'')+'>'+s+'</li>').join('')}</ol>
      <p>${instruction}</p>${cue}
      <div class="repeatPlay">${['Play','Slow'].map((label,i)=>button('phrase',label,i?'slow':'sound','soft','data-id="'+item.id+'" data-line="'+encodeURIComponent(item.line)+'"'+(i?' data-slow="yes"':''))).join('')}</div>
      ${button(next,['My turn','Compare','Next phrase'][page],page===1?'sound':'arrow','primary slim','data-n="'+index+'"')}
      <div class="actions">${page?button('practice-listen','Try again','redo','quiet','data-n="'+index+'"'):''}${practiceBack()}</div>
      <small>No microphone or recording. You decide when to move on.</small>
    </section>`);
  if(mode!=='turn')say(item.id,item.line,false,true,sheet.querySelector('.repeatPlay button'));
}
function practiceReason(c){
  if(c.independent)return 'Independent';
  const notes=[];
  if(c.lookups)notes.push(c.lookups+' lookup'+(c.lookups===1?'':'s'));
  if(c.hint)notes.push('Translation');
  if(c.tries.length>1)notes.push((c.tries.length-1)+(c.tries.length===2?' retry':' retries'));
  return notes.join(' · ');
}
function practiceChoices(item,c){
  return c.order.map(n=>{
    const missed=c.tries.includes(n),line=item.choices[n];
    const select=button('practice-answer',icon(missed?'redo':'arrow'),null,'answerArrow',
      'data-n="'+n+'" aria-label="Choose '+pl(line)+'" '+(missed?'disabled':''));
    return `<div class="practiceReply ${missed?'missed':''}" data-selectable>
       <div><strong lang="pl">${sentence(COACH,line)}</strong>${c.hint?'<small>'+en(line)+'</small>':''}</div>
       ${homeSound(COACH,line)}${select}
     </div>`;
  }).join('');
}
function practiceCheck(play=true){
  const g=game,c=practiceCurrent(g),run=g.practice;
  if(!c){practiceResults();return}
  const item=PRACTICE_CASES[run.i],reply=item.choices[item.right];
  const photo=seasonalArt(g,PLACES[item.place][2]);
  const solved=`<h3 class="studyResult">${icon('check')} ${c.independent?'Independent':'With help'}</h3>
    ${homeLine(COACH,reply,true)}
    <p>${tipText(item.explain)}</p>
    <small>What you hear next</small>${homeLine(COACH,item.close,true)}
    ${button('practice-forward',run.i===PRACTICE_CASES.length-1?'See results':'Next conversation','arrow','primary slim')}`;
  const ask=`<p>${item.goal}</p>
    ${homeLine(COACH,item.prompt,c.hint)}
    <div class="practiceInstructions"><b>Choose a reply</b>
      ${c.hint?'<small>Translation on</small>':button('practice-hint','Translate','light','quiet')}</div>
    ${c.tries.length?'<p role="status" class="try">'+item.miss+' Try another reply.</p>':''}
    ${practiceChoices(item,c)}
    <small>Tap a word for help. Using a translation, a definition or a retry is marked as help. Replay the audio as often as you like.</small>`;
  modal('Conversation '+(run.i+1)+' of '+PRACTICE_CASES.length,`<div class="practiceCheck">
    <div class="lessonHero"><img data-art="${photo}" alt=""><b>${item.title}</b></div>
    ${c.solved?solved:ask}
    ${practiceBack()}
  </div>`);
  if(play)say(COACH,c.solved?item.close:item.prompt,false,true);
}
function practiceResults(){
  const r=game.practice,first=practiceScore(r.first),now=practiceScore(r.cards),count=r.cards.length;
  const rows=cards=>cards.map((c,i)=>`<div class="layoutRow"><strong>${PRACTICE_CASES[i].title}</strong>
    <small>${practiceReason(c)}</small></div>`).join('');
  modal('Three conversations',`<div class="practiceResults">
    <div class="lessonTopRow"><div class="learnHeading"><small>Round ${r.round}</small>
      <h3>${now} of ${count} independent</h3></div>${icon('people')}</div>
    ${rows(r.cards)}
    ${r.round>1?'<details><summary>First round · '+first+' of '+count+' independent</summary>'+rows(r.first)+'</details>':''}
    <p>Independent means a correct first reply without a translation or dictionary lookup. Your first round stays saved when you try again.</p>
    <small>You can now practise all three replies aloud. These conversations leave your story and daily reviews unchanged.</small>
    ${button('practice-repeat','Listen and repeat','sound','primary slim','data-line="'+encodeURIComponent(PRACTICE_CASES[0].choices[PRACTICE_CASES[0].right])+'"')}
    <div class="actions">${button('practice-again','Try again','redo','soft')}${practiceBack()}</div>
  </div>`);
}
function practiceAction(act,el){
  const n=Number(el.dataset.n),g=game;
  switch(act){
    case 'practice-repeat':practiceRepeat(0,'listen',decodeURIComponent(el.dataset.line||''));return true;
    case 'practice-listen':practiceRepeat(n);return true;
    case 'practice-turn':practiceRepeat(n,'turn');return true;
    case 'practice-compare':practiceRepeat(n,'compare');return true;
    case 'practice-prev':practiceRepeat(n-1);return true;
    case 'practice-next':practiceRepeat(n+1);return true;
    case 'practice-start':case 'practice-again':
      practiceBegin(g,act==='practice-again');break;
    case 'practice-hint':
      if(practiceHelp(g,true)){storeGame();practiceCheck(false)}
      return true;
    case 'practice-answer':{
      const answer=practiceAnswer(g,n);
      if(answer!==null){chime(answer?1:3);storeGame();practiceCheck(answer)}
      return true;
    }
    case 'practice-forward':if(!practiceForward(g))return true;break;
    default:return false;
  }
  storeGame();practiceCheck();return true;
}

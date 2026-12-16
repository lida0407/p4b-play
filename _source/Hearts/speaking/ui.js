// Scores are daily bests in the active character slot. A learner can repeat
// any word, but only today's three can earn money. No audio enters a save.
const speakingWords=JOB_IDS.flatMap(job=>JOBS[job].stock.map(([word,,meaning],index)=>({word,meaning,job,index})));
const speakingBank=PolishSounds.unpack(SOUND_TEMPLATES);
const voiceLab=document.getElementById('voiceLab');
let voiceSession=null;
function speakingDaily(g){
  const cycle=Math.floor((g.day-1)/8),offset=((g.day-1)%8)*3;
  return shuffle(speakingWords,drawSeed(g,'spoken-'+cycle)).slice(offset,offset+3);
}
function speakingBest(g,w){
  const score=g.speaking?.day===g.day?g.speaking.best?.[w]:0;
  return [1,3].includes(score)?score:0;
}
const speakingTotal=g=>speakingDaily(g).reduce((n,t)=>n+speakingBest(g,t.word),0);
const speakingLive=g=>g&&!['ball','ending'].includes(g.stage);
function paySpeaking(g,w,kind){
  if(!speakingLive(g)||!speakingDaily(g).some(t=>t.word===w))return 0;
  const score=kind==='strong'?3:kind==='close'?1:0,delta=score-speakingBest(g,w);
  if(delta<=0)return 0;
  if(g.speaking?.day!==g.day)g.speaking={day:g.day,best:{}};
  (g.speaking.best??={})[w]=score;
  g.coins+=delta;
  return delta;
}
function speakingLink(g){
  if(!speakingLive(g))return '';
  return button('speak-open',icon('speak')+'<span>Speak Polish</span><strong>'+speakingTotal(g)+' / 9 zł</strong>','next','soft voiceLink');
}
function releaseVoice(){
  if(!voiceSession)return;
  const v=voiceSession;
  v.mic?.cancel();v.mic=null;v.stopPlayback?.();v.stopPlayback=null;
  v.clip=null;hush();
}
function exitVoice(){
  if(!voiceSession)return;
  const {paid}=voiceSession;
  releaseVoice();voiceSession=null;
  if(voiceLab.open)voiceLab.close();
  voiceLab.replaceChildren();
  if(paid){
    redraw(false,{save:false});
    for(const counter of sheet.querySelectorAll('.voiceLink strong'))counter.textContent=speakingTotal(game)+' / 9 zł';
  }
  soundtrack();
}
function openSpeaking(w){
  if(!speakingLive(game))return;
  const daily=speakingDaily(game);
  const target=speakingWords.find(t=>t.word===w)||daily.find(t=>speakingBest(game,t.word)<3)||daily[0];
  hush();
  voiceSession={owner:game,day:game.day,daily,target,paid:0};
  renderSpeaking();
  if(!voiceLab.open)voiceLab.showModal();
  soundtrack();
}
function chooseSpeaking(w){
  const target=speakingWords.find(t=>t.word===w);
  if(!target)return;
  releaseVoice();
  Object.assign(voiceSession,{target,result:null,error:null,mode:'',grid:false});
  renderSpeaking();
}
function renderSpeaking(){
  const v=voiceSession,{target:t,daily,result:r,mode}=v,w=t.word;
  const busy=['listening','waiting'].includes(mode),active=daily.includes(t);
  const line=mode==='listening'?'Listening… Say the word once.':mode==='waiting'?'Waiting for the microphone…':
    v.error||(!PolishMic.available()?'Microphone unavailable. Use the secure game website.':
    r?.kind==='strong'?'Great match!':r?.kind==='close'?'Close! Listen slowly and try again.':
    r?.kind==='different'?'That sounded more like…':r?'No clear match. Try a quieter spot.':
    'Listen, then say one word.');
  const chip=entry=>button('speak-word',`<img data-art="stock-${entry.job}${entry.index}" alt="">
    <span lang="pl">${entry.word}</span>${daily.includes(entry)?'<small>'+speakingBest(game,entry.word)+' / 3 zł</small>':''}`,
    null,'voiceChip','data-id="'+entry.word+'" aria-pressed="'+(entry===t)+'" '+(busy?'disabled':''));
  const close=round('speak-close','Close','close');
  const head=`<div class="modalTitle"><h2 id="voiceTitle">Speak Polish</h2>${close}</div>`;
  if(v.grid){
    voiceLab.innerHTML=head+`<div class="modalBody spoken"><div class="voiceBar"><b>All 24 words</b>${button('speak-grid','Back','back','soft slim')}</div>
      <div class="voiceWords">${speakingWords.map(chip).join('')}</div></div>`;
  }else{
    const coach=({cafe:'ola',bakery:'bruno',market:'alex',florist:'maja'})[t.job];
    const friend=game.me===coach?'kasia':coach;
    const gain=r?.gain||0;
    voiceLab.innerHTML=head+`<div class="modalBody spoken">
      <div class="voiceBar"><b>Daily words</b><strong>${speakingTotal(game)} / 9 zł</strong>
        ${button('speak-grid','All 24 words','book','soft slim',busy?'disabled':'')}</div>
      <div class="voiceWords">${daily.map(chip).join('')}</div>
      <div class="voiceTarget"><div><h3 lang="pl">${w}</h3><span>${t.meaning}</span></div>
        <div class="audio">${round('speak-listen','Hear Polish','sound',busy?'disabled':'')}
        ${round('speak-slow','Play slowly','slow',busy?'disabled':'')}</div></div>
      <div class="voiceReply" role="status">${avatar(friend,r?.kind==='strong'?1:r?.kind==='close'?3:0)}
        <div><small>${CAST[friend].name}</small><b>${line}</b>${r?.heard?'<b lang="pl">'+r.heard+'</b>':''}</div>
        ${gain?'<strong>+'+gain+' zł</strong>':''}</div>
      ${mode==='listening'?'<div class="voiceLevel"><i></i></div>':''}
      <div class="voiceControls">
        ${busy?button('speak-stop',mode==='waiting'?'Cancel':'Stop','close','primary slim'):
        button('speak-start',r||v.error?'Try again':'Record','speak','primary slim',PolishMic.available()?'':'disabled')}
        ${v.clip&&!busy?button('speak-replay',mode==='playing'?'Stop':'Hear yourself','sound','soft slim'):''}
      </div>
      <small>${active?'Best match per daily word · 3 zł for a strong match, 1 zł for close.':'Practice only. Choose a daily word to earn money.'}</small>
      <small>Sound matching is approximate. Audio stays on this device and clears when you retry, change words or close.</small>
    </div>`;
  }
  hydrate(voiceLab);voiceLab.scrollTop=0;
}
function captureWord(){
  const v=voiceSession;
  if(!v||v.mic||!PolishMic.available())return;
  releaseVoice();
  Object.assign(v,{mode:'waiting',result:null,error:null});
  renderSpeaking();
  const current=()=>v===voiceSession&&v.mic===take&&voiceLab.open&&game===v.owner&&v.day===game.day;
  const take=PolishMic.capture({
    onReady(){if(current()){v.mode='listening';renderSpeaking()}},
    onLevel(level){
      if(!current())return;
      const fill=voiceLab.querySelector('.voiceLevel i');
      if(fill)fill.style.transform='scaleX('+level+')';
    },
    onError(name){
      if(!current())return;
      v.mic=null;v.mode='';
      v.error=['NotAllowedError','SecurityError'].includes(name)?'Microphone blocked. Allow it in your browser or continue without it.':
        name==='TooShort'?'No clear match. Try a quieter spot.':'Could not start the microphone. Check your device and try again.';
      renderSpeaking();
    },
    onFinish(samples){
      if(!current())return;
      v.mic=null;v.mode='';v.clip=samples;
      const r=PolishSounds.check(samples,v.target.word,speakingBank);
      const old=game.speaking;
      if(old)game.speaking={...old,best:{...old.best}};
      r.gain=paySpeaking(game,v.target.word,r.kind);
      if(r.gain&&!storeGame()){
        game.coins-=r.gain;game.speaking=old;r.gain=0;
        v.error='Could not save your bonus. Free up space and try again.';
      }
      v.paid+=r.gain;v.result=r;
      renderSpeaking();
      if(r.gain)chime(r.gain===3?2:1);
    }
  });
  v.mic=take;
}
function speakingAction(act,id,el){
  if(act==='speak-open'){openSpeaking(id);return}
  const v=voiceSession;
  if(!v||!voiceLab.contains(el))return;
  if(act==='speak-close'){exitVoice();return}
  if(act==='speak-stop'){
    if(v.mode==='waiting'){releaseVoice();v.mode='';renderSpeaking()}
    else v.mic?.stop();
    return;
  }
  if(v.mic)return;
  const playing=v.mode==='playing';
  v.stopPlayback?.();v.stopPlayback=null;v.mode='';
  hush();
  switch(act){
    case 'speak-word':chooseSpeaking(id);break;
    case 'speak-grid':v.grid=!v.grid;renderSpeaking();break;
    case 'speak-start':captureWord();break;
    case 'speak-listen':case 'speak-slow':
      if(playing)renderSpeaking();
      say('word',v.target.word,act==='speak-slow',false,voiceLab.querySelector('[data-do="'+act+'"]'));
      break;
    case 'speak-replay':
      if(!playing&&v.clip){
        v.mode='playing';
        v.stopPlayback=PolishMic.playback(v.clip,()=>{
          if(voiceSession===v){v.mode='';v.stopPlayback=null;renderSpeaking()}
        });
      }
      renderSpeaking();break;
  }
}
voiceLab.addEventListener('cancel',e=>{e.preventDefault();exitVoice()});
voiceLab.addEventListener('close',()=>{if(!voiceLab.open)exitVoice()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)exitVoice()});
window.addEventListener('pagehide',exitVoice);

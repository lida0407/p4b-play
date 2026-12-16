// All voices are pre-rendered. A single playback channel prevents overlapping lines.
const speech=new Audio();
let context=null,musicOutput=null;
const trackTitles={city:'Morning Tram',home:'Two Cups at Home',date:'Lanterns on the Vistula'};
let currentTrack=null,requestedTrack='',loadingTrack='',musicDelay=0,ducking=false;
const positions={};
function mixVoice(playing){
  ducking=playing;
  if(!musicOutput)return;
  const gain=musicOutput.gain,now=context.currentTime;
  const level=prefs.music&&!prefs.muted&&!document.hidden?prefs.musicLevel:0;
  gain.setTargetAtTime(level*(playing ? .12:1),now,playing||!level ? .015:.32);
}
function hush(){speech.pause();mixVoice(false);document.querySelectorAll('.playing').forEach(el=>el.classList.remove('playing'))}
speech.onended=hush;
function say(id,line,slow=false,auto=false,el=null){
  hush();
  if(auto&&(!prefs.autoplay||prefs.muted))return;
  const uri=AUDIO[id+'|'+pl(line)];
  if(!uri){notice('Audio unavailable for this line.');return;}
  if(prefs.muted){toggleMute(false);}
  speech.src=uri;
  speech.playbackRate=slow ? .7 : prefs.rate;
  speech.preservesPitch=true;
  const target=el||document.querySelector('[data-do="replay"]');
  target?.classList.add('playing');
  mixVoice(true);
  speech.play().catch(e=>{if(e.name!=='AbortError'){hush();notice('Tap the speaker to hear this line.')}});
}
function unlock(){
  if(!window.AudioContext||prefs.muted)return;
  if(!context){
    context=new AudioContext();
    musicOutput=context.createGain();
    musicOutput.connect(context.destination);
    musicOutput.gain.value=0;
  }
  if(['suspended','interrupted'].includes(context.state))context.resume().catch(()=>{});
  soundtrack();
}
function tone(note,len,delay,level,bus){
  if(!context||prefs.muted)return;
  const when=context.currentTime+delay;
  const osc=context.createOscillator(),v=context.createGain();
  osc.type='sine';osc.frequency.value=440*2**((note-69)/12);
  v.gain.setValueAtTime(.00001,when);
  v.gain.exponentialRampToValueAtTime(level,when+.035);
  v.gain.exponentialRampToValueAtTime(.00001,when+len);
  osc.connect(v);v.connect(bus||context.destination);
  osc.start(when);osc.stop(when+len+.01);
}
function chime(kind=0){
  if(!prefs.effects)return;
  const notes=[[76],[72,79,84],[72,76,79,83,88],[64,60]][kind];
  notes.forEach((v,i)=>tone(v,kind ? .9 : .32,i*.084,.05));
}
function toggleMute(value){
  prefs.muted=value;
  if(value)hush();
  else unlock();
  soundtrack();storeGame();
  const b=document.querySelector('[data-do="mute"]');
  if(b){b.innerHTML=icon(value?'muted':'sound');b.title=localText(value?'Sound on':'Mute sound');b.setAttribute('aria-label',b.title)}
}

// Keep playback position across outings. A single decoder performs one job at
// a time. Rapid changes of scene never queue up a year's worth of tracks.
function sceneTrack(g){
  if(g?.stage==='evening')return 'home';
  if(g?.stage==='festival'&&(g.festival.kind==='date'||g.festival.key==='rehearsal'))return 'date';
  if(['ball','ending','local'].includes(g?.stage)||g?.stage==='visit'&&g.visit?.promise)return 'date';
  if(['meeting','result'].includes(g?.stage)&&g.scene?.date)return 'date';
  return 'city';
}
function selectedTrack(){
  if(Object.hasOwn(trackTitles,prefs.track))return prefs.track;
  if(sheet.open&&sheet.querySelector('.flatMain,.flatSub'))return 'home';
  return sceneTrack(game);
}
function fadeTrack(seconds){
  if(!currentTrack)return;
  const {node,volume,started,key}=currentTrack,now=context.currentTime;
  positions[key]=(now-started+seconds)%node.loopEnd;
  volume.gain.cancelScheduledValues(now);
  volume.gain.setTargetAtTime(0,now,seconds/5);
  node.onended=()=>{node.disconnect();volume.disconnect()};
  node.stop(now+seconds);
  currentTrack=null;
}
async function recordingData(uri){
  if(!uri.startsWith('data:')){
    const response=await fetch(uri);
    if(!response.ok)throw Error('Missing track');
    return response.arrayBuffer();
  }
  const raw=atob(uri.slice(uri.indexOf(',')+1)),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes.buffer;
}
let trackDecoder=null;
async function loadTrack(){
  const key=requestedTrack;
  if(!key||loadingTrack||key===currentTrack?.key)return;
  loadingTrack=key;
  try{
    // 24 kHz stereo limits the decoded working set on phones. The old
    // recording lives only for the short crossfade into the new one.
    trackDecoder??=new OfflineAudioContext(2,1,24000);
    const data=await recordingData(SCORE[key]);
    if(requestedTrack!==key)return;
    const buffer=await trackDecoder.decodeAudioData(data);
    if(requestedTrack!==key)return;
    const node=context.createBufferSource(),volume=context.createGain();
    node.buffer=buffer;node.loop=true;
    // Each performance has a composed cadence. Trim the silent export tail.
    node.loopEnd=buffer.duration-({city:1.9,home:1.3,date:.25})[key];
    const now=context.currentTime,offset=positions[key]||0;
    volume.gain.value=0;
    volume.gain.setTargetAtTime(1,now,.28);
    node.connect(volume);volume.connect(musicOutput);
    node.start(now,offset);
    fadeTrack(1.05);
    currentTrack={key,node,volume,started:now-offset};
  }catch{
    if(requestedTrack===key)notice('Music unavailable. Polish audio still works.');
  }finally{
    loadingTrack='';
    if(requestedTrack!==key)loadTrack();
  }
}
function soundtrack(){
  if(!context)return;
  const key=prefs.music&&!prefs.muted&&!document.hidden&&!document.getElementById('voiceLab').open?selectedTrack():'';
  mixVoice(ducking);
  if(key===requestedTrack)return;
  clearTimeout(musicDelay);
  requestedTrack=key;
  if(!key){fadeTrack(.09);return}
  if(key!==currentTrack?.key)musicDelay=setTimeout(loadTrack,180);
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){hush();context?.suspend().catch(()=>{})}
  else if(!prefs.muted)context?.resume().catch(()=>{});
  soundtrack();
});
window.addEventListener('pagehide',()=>{
  hush();clearTimeout(musicDelay);requestedTrack='';fadeTrack(.05);
});
window.addEventListener('pageshow',()=>soundtrack());

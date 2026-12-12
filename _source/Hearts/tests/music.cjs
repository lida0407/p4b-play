// Real decoding, mixing, user controls and persistence on both mobile engines.
const {chromium,webkit,devices}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const out=path.resolve(__dirname,'../../.qa/hearts/mobile');
const target=process.argv[2]||path.resolve(__dirname,'../../outputs/HeartsInWarsawYear.html');
const url=pathToFileURL(path.resolve(target)).href;
fs.mkdirSync(out,{recursive:true});
async function check(ios){
 const b=ios?await webkit.launch():await chromium.launch({executablePath:process.env.CHROME||undefined});
 const name=ios?'ios':'android';
 try{
  const p=await b.newPage({...devices[ios?'iPhone 13':'Pixel 7'],deviceScaleFactor:1,offline:!ios});
  const errors=[];
  p.setDefaultTimeout(11000);
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.message)});
  await p.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort()});
  await p.goto(url,{timeout:45000});
  const tap=act=>p.locator((act==='close'?'#sheet':'#app')+' [data-do="'+act+'"]').first().tap();
  const pref=k=>p.locator('[data-pref="'+k+'"]');
  const track=async key=>{
   await p.waitForFunction(k=>currentTrack?.key===k&&!loadingTrack&&context?.state==='running',key);
   const report=await p.evaluate(()=>{
     const {node,volume,started}=currentTrack;
     return [node.loop,node.loopEnd,node.buffer.sampleRate,node.buffer.numberOfChannels,
       node.buffer.getChannelData(0).some(x=>Math.abs(x)>.06),started];
   });
   assert.equal(report[0],true);assert.ok(report[1]>80&&report[1]<100);
   assert.deepEqual(report.slice(2,5),[24000,2,true]);
   return report.at(-1);
  };
  assert.equal(await p.evaluate(()=>currentTrack),null);
  await tap('settings');await track('city');
  for(const [width,height] of [[320,568],[568,320],[390,844]]){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>document.fonts.ready);
   assert.equal(await p.evaluate(()=>sheet.scrollWidth<=sheet.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1),true);
  }
  await pref('track').selectOption('date');await track('date');
  await pref('musicLevel').selectOption('0.15');
  await p.waitForFunction(()=>Math.abs(musicOutput.gain.value-.15)<.02);
  await p.screenshot({path:path.join(out,name+'-music.jpg'),quality:90});
  await pref('music').uncheck();
  assert.equal(await p.evaluate(()=>currentTrack===null&&!prefs.music),true);
  await pref('music').check();await track('date');
  await tap('close');await p.reload();
  assert.deepEqual(await p.evaluate(()=>[prefs.music,prefs.musicLevel,prefs.track]),[true,.15,'date']);
  await tap('begin');await track('date');
  await tap('settings');await pref('track').selectOption('auto');await tap('close');await track('city');
  await p.evaluate(()=>flatView());await track('home');
  await tap('close');await track('city');
  await p.evaluate(()=>say('guide',PRACTICE_CASES[0].prompt,true));
  await p.waitForFunction(()=>ducking&&!speech.paused&&speech.currentTime>0&&musicOutput.gain.value<.04);
  await p.waitForFunction(()=>!ducking&&musicOutput.gain.value>.12);
  await tap('mute');
  assert.equal(await p.evaluate(()=>currentTrack===null&&prefs.muted&&speech.paused),true);
  await tap('mute');await track('city');
  assert.deepEqual(await p.evaluate(()=>['ball','local','ending','work','evening'].map(stage=>sceneTrack({stage}))),['date','date','date','city','home']);
  await p.evaluate(()=>{for(let i=0;i<30;i++){prefs.track=['city','date','home'][i%3];soundtrack()}});
  const t=await track('home');
  await p.evaluate(()=>{soundtrack();soundtrack()});
  assert.equal(await track('home'),t);
  assert.deepEqual(errors,[]);
  console.log(name,'offline music, mix, transitions, settings, phone layout and reload passed');
 }finally{await b.close()}
}
(async()=>{for(const ios of [false,true])await check(ios)})().catch(err=>{console.error(err);process.exitCode=1});

// Start the optional launcher on loopback only. No user browser profile or
// network sharing is used during this check.
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium,webkit,devices}=require('playwright');
const {spawn}=require('node:child_process');
const appPath=path.resolve(__dirname,'../../outputs/HeartsInWarsawPhone/PlayOnPhone.command');
const server=spawn(appPath,['--local'],{stdio:['ignore','pipe','inherit']});
async function check(url,ios){
 const b=ios?await webkit.launch():await chromium.launch({executablePath:process.env.CHROME||undefined});
 try{
  const p=await b.newPage({...devices[ios?'iPhone 13':'Pixel 7'],deviceScaleFactor:1});
  p.setDefaultTimeout(15000);
  const errors=[],files=new Set();
  p.on('pageerror',err=>errors.push(err.message));
  p.on('response',resp=>{
    if(!resp.url().startsWith(url)||resp.status()>=400)errors.push([resp.url(),resp.status()]);
    files.add(resp.url());
  });
  await p.goto(url);
  const stats=await p.evaluate(async()=>{
    await Promise.all([...document.images].filter(el=>el.offsetWidth).map(el=>el.decode()));
    const files=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];
    return {start:files[0].encodedBodySize,total:files.reduce((t,f)=>t+f.encodedBodySize,0),mp3:Object.values(AUDIO)[0]};
  });
  assert.ok(files.size<60&&stats.total<6*1024*1024);
  const partial=await fetch(url+stats.mp3,{headers:{Range:'bytes=0-9'}});
  assert.equal(partial.status,206);assert.equal((await partial.arrayBuffer()).byteLength,10);
  const action=act=>p.locator('#app [data-do="'+act+'"]').first().tap();
  await action('greet');
  await p.waitForFunction(()=>speech.currentTime>0&&currentTrack?.key==='city');
  await action('begin');await action('dictionary');
  await p.locator('#lexicon').fill('kawe');
  await p.locator('#entries .term[data-word="kawę"]').first().tap();
  await p.waitForFunction(()=>lookup.open&&speech.currentTime>0);
  assert.equal(await p.locator('#wordTitle').innerText(),'kawę');
  await p.reload();assert.equal(await p.evaluate(()=>game.me),'alex');
  const script=await p.evaluate(()=>WALK_FILE);
  assert.match(script,/^media\/[a-f0-9]{24}\.js$/);
  assert.ok(!files.has(url+script),'3D is lazy until requested');
  await action('city-on');
  await p.waitForFunction(()=>window.warsawWalk?.visible());
  assert.ok(files.has(url+script),'loaded hashed script with integrity and nosniff');
  await p.locator('#cw [data-city=practice]').tap();
  await p.locator('#cw [data-city=close-find]').tap();
  await p.locator('#cw [data-city=flat]').tap();
  await action('rest');
  await p.waitForFunction(()=>currentTrack?.key==='home');
  assert.deepEqual(errors,[]);
  console.log(ios?'WebKit':'Chromium','phone build · lazy 3D, control, word, audio, home, reload, byte ranges OK · compressed KB',Math.ceil(stats.start/1024),'first screen KB',Math.ceil(stats.total/1024));
 }finally{await b.close()}
}
(async()=>{
  const url=await new Promise((resolve,reject)=>{
    server.once('error',reject);server.once('exit',()=>reject(Error('Launcher closed')));
    server.stdout.on('data',data=>{const m=String(data).match(/http:\/\/127\.0\.0\.1:\d+\/[\w-]+\//);if(m)resolve(m[0])});
  });
  for(const name of ['PlayOnPhone.command','README.md','media/not-in-manifest.mp3','media/000000000000000000000000.js','../'])assert.equal((await fetch(new URL(name,url))).status,404);
  assert.equal((await fetch(url,{method:'POST'})).status,405);
  await check(url,false);await check(url,true);
})().catch(err=>{console.error(err);process.exitCode=1}).finally(()=>server.kill());

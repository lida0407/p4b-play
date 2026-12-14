const {chromium}=require('playwright'),assert=require('node:assert/strict');
const course=require('../course.cjs');
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME || undefined});
 const problems=[];
 try{
  const p=await browser.newPage({viewport:{width:375,height:720}});
  p.on('pageerror',err=>problems.push(err.message));
  const requests=[];
  p.on('request',req=>requests.push(req.url()));
  let unblock;
  const wait=new Promise(resolve=>unblock=resolve);
  await p.route('**/beach.json*',async req=>{await wait;await req.continue()});
  await p.goto(process.argv[2]+'#map',{timeout:90000});
  const f=await p.locator('iframe').elementHandle().then(el=>el.contentFrame());
  await f.waitForFunction(()=>typeof prepareVoices==='function' && recordings['szafa']);
  const loaded=requests.filter(u=>u.includes('town-media/'));
  assert.equal(loaded.length,3,loaded.join(', '));
  console.log('Initial player requested only',loaded.map(url=>new URL(url).pathname));
  await f.locator('.wordTally').click();
  await f.locator('#wordSearch').fill('żaglówka');
  await f.locator('.mapEntry .lineSpeaker').click();
  assert(await f.evaluate(()=>nowSpeaking.pending));
  await f.locator('#wordSearch').fill('łóżko');
  await f.locator('.wordSlow').click();
  unblock();
  await f.waitForFunction(()=>recordings['żaglówka'] && speaker.src===recordings['łóżko'][1]);
  await f.locator('#modal .circle').click();
  await f.waitForFunction(()=>!nowSpeaking);
  const count=await f.evaluate(async()=>{
    for (const art of Object.keys(voicePacks)) await prepareVoices(art);
    for(const src of Object.values(ART)) {const img=new Image();img.src=src;await img.decode()}
    return Object.keys(recordings).filter(k=>recordings[k].every(v=>v.startsWith('data:audio/mpeg;base64,'))).length;
  });
  assert.equal(count,course.prompts.length);
  assert.deepEqual(problems,[]);
  console.log('Verified every audio pack, 25 illustrations and character images, and rapid speech switching with a slow request');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

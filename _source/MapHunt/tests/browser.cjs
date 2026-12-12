// Run from the MapHunt folder, with Playwright available on NODE_PATH.
// Passing a dashboard URL exercises a published copy in a fresh browser profile.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');

async function decodeAll(frame) {
  return frame.evaluate(async()=>{
    const ac=new OfflineAudioContext(1,1,22050);
    let count=0,minRatio=Infinity,maxPeak=0,minRms=Infinity;
    for(const [text,clips] of Object.entries(recordings)){
      const durations=[];
      for(const src of clips){
        const raw=Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0));
        const decoded=await ac.decodeAudioData(raw.buffer);
        const pcm=decoded.getChannelData(0);
        let sum=0,peak=0;
        for(const v of pcm){sum+=v*v;peak=Math.max(peak,Math.abs(v))}
        const rms=Math.sqrt(sum/pcm.length);
        if(!Number.isFinite(rms)||rms<.01||peak>1.08||decoded.duration<.25)throw Error('Check '+text+' '+[rms,peak,decoded.duration]);
        minRms=Math.min(minRms,rms);maxPeak=Math.max(maxPeak,peak);
        durations.push(decoded.duration);count++;
      }
      const ratio=durations[1]/durations[0];
      if(ratio<1.05)throw Error('Check pace of '+text);
      minRatio=Math.min(minRatio,ratio);
    }
    return {count,minRatio,minRms,maxPeak};
  });
}
async function pressAnswer(p,yes=true) {
  const pos=await p.evaluate(want=>choices.findIndex(i=>(i===clue.answer)===want),yes);
  const target=p.locator('.panorama button').nth(pos);
  await target.click();
  assert.equal(await p.evaluate(()=>solved),yes);
}
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME || undefined});
 const errors=[];
 try{
  const dashboard=process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href;
  const live=!!process.argv[2];
  const context=await browser.newContext({viewport:{width:390,height:844},offline:!live,hasTouch:true});
  const p=await context.newPage();
  p.setDefaultTimeout(15000);
  p.on('pageerror',err=>errors.push(err.message));
  if(!live){
    await p.goto(pathToFileURL(path.resolve('dist/MapHunt.html')).href);
    assert.equal(await p.locator('h1').textContent(),'łóżko');
    const qa=await decodeAll(p);
    console.log('Offline MP3 decode',qa);assert.equal(qa.count,2542);
    await p.evaluate(()=>localStorage.clear());
  }
  const started=Date.now();
  await p.goto(dashboard+'#map',{timeout:90000});
  const frame=await p.locator('iframe').elementHandle().then(el=>el.contentFrame());
  await frame.waitForSelector('#tripHear',{timeout:60000});
  console.log('Map frame',frame.url(),Date.now()-started,'ms');
  await frame.waitForFunction(()=>document.querySelector('.panorama img')?.naturalWidth>0);
  assert.equal(await frame.locator('h1').textContent(),'łóżko');
  assert.equal(await frame.evaluate(()=>mapWords.size),500);
  await frame.locator('#tripHear').tap();
  await frame.waitForFunction(()=>speaker && !speaker.paused && speaker.currentTime>0);
  assert(await frame.evaluate(()=>speaker.src===recordings[clue.pl][0]));
  const normal=await frame.evaluate(()=>speaker.duration);
  await frame.locator('#tripSlow').tap();
  await frame.waitForFunction(()=>!speaker.paused && speaker.currentTime>0);
  const slow=await frame.evaluate(()=>speaker.duration);
  assert(slow>normal);assert(await frame.evaluate(()=>speaker.src===recordings[clue.pl][1]&&speaker.playbackRate===1));
  console.log('Actual audio duration for łóżko',normal,slow);
  await frame.locator('.tripHelp button').tap();
  assert.equal(await frame.locator('#tripNote').textContent(),'bed');
  await pressAnswer(frame,false);
  assert.match(await frame.locator('#tripNote').innerText(),/Try again/);
  await pressAnswer(frame);
  await frame.locator('#tripNext').tap();
  assert.equal(await frame.locator('h1').textContent(),'szafa');
  await p.reload({timeout:90000});
  const game=await p.locator('iframe').elementHandle().then(el=>el.contentFrame());
  await game.waitForSelector('#tripHear',{timeout:60000});
  assert.equal(await game.locator('h1').textContent(),'szafa');
  await game.locator('#earMode').tap();
  assert.equal(await game.locator('h1').innerText(),'What do you hear?');
  await pressAnswer(game);
  assert.equal(await game.locator('h1').innerText(),'szafa');
  await game.locator('#tripNext').tap();
  await game.waitForFunction(()=>speaker.src===recordings['kapcie']?.[0] && !speaker.paused);
  await game.locator('.tripAudio [aria-pressed]').tap();
  assert(await game.evaluate(()=>!autoOn && !listenFirst && speaker.paused));
  for (let k=2;k<8;k++) {
    await pressAnswer(game);
    if(k<7) await game.locator('#tripNext').tap();
  }
  assert.equal(await game.locator('.dictRow').count(),8);
  assert.match(await game.locator('.stageBook').innerText(),/between/);
  await game.locator('.dictNext').tap();
  assert.equal(await game.locator('h1').innerText(),'wanna');
  await game.locator('.tripRoute .pill').tap();
  assert(await game.locator('.pictureList button:not(.openBook)').nth(2).isDisabled());
  assert.match(await game.locator('.pictureList button').first().innerText(),/Replay/);
  await game.locator('.mapTabs button').nth(1).tap();
  assert.equal(await game.locator('.topicRow button').count(),42);
  await game.locator('.topicRow button').first().tap();
  assert.equal(await game.locator('h1').innerText(),'poduszka');
  for(let i=0;i<4;i++){await pressAnswer(game);await game.locator('#tripNext').tap()}
  assert.equal(await game.locator('h1').innerText(),'spać');
  await pressAnswer(game,false);
  await pressAnswer(game);
  await game.locator('.wordTally').tap();
  await game.locator('#wordSearch').fill('lozko');
  assert.equal(await game.locator('.wordPlay b').innerText(),'łóżko');
  await game.locator('.wordSlow').tap();
  await game.waitForFunction(()=>speaker.src===recordings['łóżko'][1]&&!speaker.paused);
  await game.locator('#modal .circle').tap();
  await game.waitForFunction(()=>speaker.paused);
  if(await game.locator('#moreHunts').isVisible())await game.locator('#moreHunts').tap();
  await game.locator('#huntLinks button').first().tap();
  assert(await game.locator('.pictureList').isVisible());
  assert(await game.locator('#modal').getByRole('button',{name:'Town hunt',exact:true}).isVisible());
  await game.locator('#modal .circle').tap();
  await game.getByRole('button',{name:'Town hunt',exact:true}).tap();
  assert.match(await game.locator('.hunt .eyebrow').textContent(),/^Town hunt · /);
  assert.equal(await game.locator('h1 [lang="pl"]').innerText(),'most');
  await game.locator('.townAudio button').first().tap();
  await game.waitForFunction(()=>speaker.src===recordings['most'][0]&&!speaker.paused);
  await game.locator('[aria-label="Explore bridge"]').tap();
  await game.locator('.townAudio button').last().tap();
  await game.waitForFunction(()=>speaker.src===recordings['Idziemy przez most.']?.[1]&&!speaker.paused);
  console.log('Touch, retry, hint, clocks, unlock, reload, listen first, auto, word search and Town hunt passed');
  await p.setViewportSize({width:1280,height:840});
  await game.evaluate(()=>{
   const old=JSON.parse(localStorage.getItem(key));
   old.stages={at:11,counts:Array(12).fill(8)};
   localStorage.setItem(key,JSON.stringify(old));
  });
  await p.reload({timeout:90000});
  const updated=await p.locator('iframe').elementHandle().then(el=>el.contentFrame());
  await updated.waitForSelector('#tripHear',{timeout:60000});
  assert.equal(await updated.locator('h1').innerText(),'pociąg');
  assert.equal(await updated.evaluate(()=>foundWords.size),47);
  await updated.locator('#tripHear').click();
  await updated.waitForFunction(()=>speaker && speaker.src===recordings['pociąg']?.[0]&&!speaker.paused);
  await updated.locator('.wordTally').click();
  await updated.locator('#wordSearch').fill('klawiatura');
  await updated.locator('.wordSlow').click();
  await updated.waitForFunction(()=>speaker && speaker.src===recordings['klawiatura']?.[1]&&!speaker.paused);
  await updated.locator('#modal .circle').click();
  for(const [hash,title] of [['cat','Where Is My Cat?'],['recipes','Fox’s Little Café'],['shop','My Polish Shop']]){
   await p.evaluate(route=>{location.hash=route},hash);
   const other=p.frameLocator('iframe[title="'+title+'"]');
   await other.locator('h1').waitFor({timeout:60000});
   assert.equal(await other.locator('h1').first().textContent(),title);
   await other.locator('img.art').first().evaluate(img=>img.decode());
   console.log('#'+hash,title,'passed');
  }
  assert.deepEqual(errors,[]);
  console.log('Dashboard routes and legacy migration verified');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

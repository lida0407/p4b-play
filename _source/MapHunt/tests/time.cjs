// Run against the portable build or a dashboard URL in a fresh browser profile.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined});
 const url=process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href;
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,offline:!process.argv[2]});
  const errors=[],requested=[];
  p.setDefaultTimeout(20000);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('request',req=>{if(req.url().includes('town-media/'))requested.push(new URL(req.url()).pathname.split('/').pop())});
  let f;
  const load=async hash=>{
    if(hash) await p.goto(url+hash,{timeout:90000});else await p.reload({timeout:90000});
    const frame=await p.locator('iframe').elementHandle().then(el=>el.contentFrame());
    await frame.waitForSelector('#timeDial',{timeout:45000});
    f=frame;
  };
  const play=async(word,slow=false)=>{
    await f.waitForFunction(([s,k])=>speaker?.src===recordings[s]?.[k] && speaker.readyState>=2 && speaker.duration>0,[word,+slow]);
    return f.evaluate(()=>speaker.duration);
  };
  const tap=sel=>f.locator(sel).tap();
  const reading=()=>f.locator('#clockReading').textContent();
  const next=()=>tap('#tripNext');
  const menu=()=>tap('.tripRoute .pill');
  const start=n=>f.locator('.pictureList button:not(.openBook)').filter({hasText:n+'. '}).first().tap();
  const check=async ok=>{
    await tap('#checkTime');
    assert.equal(await f.evaluate(()=>solved),ok);
  };
  // Exercise physical touch and mouse input on the rendered SVG, including the frame offset.
  const touch=await p.context().newCDPSession(p);
  const drag=async(hour,tick,isTouch=false)=>{
    const pos=await f.locator('#timeDial').boundingBox();
    const angle=await f.evaluate(h=>h?clockValue%720/2:clockValue%60*6,hour);
    const point=a=>({
      x:pos.x+pos.width/2+pos.width*(hour?40:61)/240*Math.sin(a*Math.PI/180),
      y:pos.y+pos.height/2-pos.height*(hour?40:61)/240*Math.cos(a*Math.PI/180)
    });
    const from=point(angle),to=point(tick*30);
    if(isTouch){
      for(const [type,touchPoints] of [['touchStart',[from]],['touchMove',[to]],['touchEnd',[]]]){
        await touch.send('Input.dispatchTouchEvent',{type,touchPoints});
      }
    }else{
      await p.mouse.move(from.x,from.y);await p.mouse.down();
      await p.mouse.move(to.x,to.y,{steps:10});await p.mouse.up();
    }
  };
  await load('#time');
  assert.equal(await f.locator('h1').innerText(),'Jest siódma.');
  if(process.argv[2])assert.deepEqual(requested,['game.html','time-1.json']);
  assert.equal(await reading(),'10:00');
  await tap('#tripHear');const normal=await play('Jest siódma.');
  await tap('#tripSlow');assert((await play('Jest siódma.',true))>normal);
  await tap('#motionToggle');
  assert(await f.evaluate(()=>[...document.querySelectorAll('.motionArt')].every(s=>s.animationsPaused())));
  await tap('#motionToggle');
  await check(false);
  assert.match(await f.locator('#tripNote').innerText(),/minutes are right/);
  assert.equal(await f.evaluate(()=>trip.counts[stage]),0);
  await tap('[aria-label="Add five minutes"]');
  assert.equal(await reading(),'10:05');
  await f.locator('#checkTime').press('ArrowDown');assert.equal(await reading(),'10:00');
  await f.locator('#checkTime').press('ArrowRight');assert.equal(await reading(),'11:00');
  await tap('[aria-label="Subtract one hour"]');
  await drag(true,7,true);assert.equal(await reading(),'7:00');
  await tap('.tripHelp button');assert.match(await f.locator('#tripNote').innerText(),/7:00/);
  assert.equal(await reading(),'7:00');
  await check(true);assert.match(await f.locator('#tripNote').innerText(),/seven/);
  await load();
  assert.equal(await f.locator('h1').innerText(),'Jest trzecia.');
  await tap('#earMode');assert.equal(await f.locator('h1').innerText(),'What do you hear?');
  await play('Jest trzecia.');
  await drag(true,3);await check(true);await next();
  await play('Jest pierwsza.');
  await tap('.tripAudio [aria-pressed]');
  for(const n of [1,9,5,12]){
    await drag(true,n);assert.equal(await reading(),n+':00');await check(true);
    if(n!==12)await next();
  }
  assert.equal(await f.locator('.dictRow').count(),6);
  assert.match(await f.locator('.stageBook').innerText(),/o siódmej/);
  await tap('#review0');await play('Jest siódma.');
  await f.locator('.dictRow .wordSlow').first().tap();await play('Jest siódma.',true);
  await tap('.dictNext');
  assert.equal(await f.locator('h1').innerText(),'Jest wpół do ósmej.');
  await drag(false,6,true);assert.equal(await reading(),'10:30');
  await drag(true,7);assert.equal(await reading(),'7:30');await check(true);
  await menu();assert.equal(await f.locator('.mapTabs button').count(),12);
  assert.match(await f.locator('.mapTabs [aria-pressed=true]').innerText(),/1\/10/);
  await tap('[aria-label="Stage 89 dictionary"]');await tap('.dictNext');
  await start(94);
  await drag(true,7);await drag(false,0);assert.equal(await reading(),'07:00');
  await check(true);await next();await check(false);
  assert.match(await f.locator('#tripNote').innerText(),/AM and PM/);
  await tap('#timePM');assert.equal(await reading(),'19:00');await check(true);
  console.log('Both Polish speeds, drag, touch, keyboard, retries, auto, hints, dictionaries, AM/PM and reload passed');
  await load('#day');
  assert.equal(await f.locator('h1').innerText(),'Budzę się o wpół do siódmej rano.');
  await tap('#tripHear');await play('Budzę się o wpół do siódmej rano.');
  for(const [j,value] of ['06:30','07:45','09:10','13:15','17:30','22:00'].entries()){
    const [hour,minute]=value.split(':').map(Number);
    await drag(true,hour%12);await drag(false,minute/5);
    await tap(hour>=12?'#timePM':'#timeAM');
    assert.equal(await reading(),value);
    if(j===5)assert.equal(await f.locator('.timeShow').getAttribute('data-sky'),'night');
    await check(true);if(j<5)await next();
  }
  assert.equal(await f.locator('.dayAlbum div').count(),6);
  assert.match(await f.locator('.stageBook').innerText(),/dwudziestej drugiej/);
  await tap('.dictNext');
  assert.equal(await f.evaluate(()=>stage),89);
  assert.equal(await f.evaluate(()=>stepNo),1);
  assert.equal(await f.evaluate(()=>foundWords.size),0);
  await f.evaluate(()=>startStages(0));
  if(await f.locator('#moreHunts').isVisible())await f.locator('#moreHunts').tap();
  await tap('.timeJump');assert.equal(await f.evaluate(()=>stage),89);
  console.log('Fox day, album, return to unfinished time lesson and 500-word collection passed');
  for(const [width,height] of [[320,568],[390,844],[768,740],[1250,830]]){
    await p.setViewportSize({width,height});
    const issues=await f.evaluate(async()=>{
      await document.fonts.ready;
      const issues=[];
      for(let i=timeStart;i<miniStart;i++){
        startStages(i);
        for(let j=0;j<6;j++){
          stepNo=j;tripClue();
          const inspect=()=>{
            const nodes=[...document.querySelectorAll('#clockControls button,.timeUnit,.timeNumbers')];
            const d=document.querySelector('#timeDial').getBoundingClientRect();
            const btn=document.querySelector(solved?'#tripNext':'#checkTime').getBoundingClientRect();
            if(document.body.scrollWidth>innerWidth || Math.abs(d.width-d.height)>1 || d.width<150 ||
              nodes.some(n=>n.getBoundingClientRect().left<0 || n.getBoundingClientRect().right>innerWidth+1 ||
               n.clientWidth+1<n.scrollWidth || n.offsetWidth<38 || n.offsetHeight<38)) issues.push([i,j,solved,'layout']);
            if(innerHeight>=700 && btn.bottom>innerHeight+1) issues.push([i,j,solved,'check',btn.bottom,innerHeight]);
          };
          inspect();setDial(clue.answer);answerTrip(clockValue);inspect();
          if(modal.open){
            if(modal.scrollWidth>modal.clientWidth+1) issues.push(['dictionary',i]);
            modal.close();
          }
        }
      }
      return issues;
    });
    assert.deepEqual(issues,[]);
    console.log(width,'px passed all 60 clocks before and after a correct answer');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

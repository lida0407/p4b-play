// Pass a dashboard URL without its #hash, or run with no URL for the local edition.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME || undefined});
 const live=process.argv[2];
 const base=live||pathToFileURL(path.resolve('dist/index.html')).href;
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,offline:!live});
  const errors=[],requested=[];
  p.on('pageerror',err=>errors.push(err.message));
  p.on('request',req=>{if(req.url().includes('town-media/'))requested.push(new URL(req.url()).pathname.split('/').pop())});
  p.setDefaultTimeout(45000);
  const loaded=async()=>{
    const f=await p.locator('iframe').elementHandle().then(el=>el.contentFrame());
    await f.waitForSelector('.motionChoice');
    return f;
  };
  await p.goto(base+'#actions',{timeout:90000});
  let f=await loaded();
  assert.equal(await f.locator('h1').innerText(),'Kroję chleb.');
  assert.equal(await f.locator('.motionChoice').count(),3);
  assert.equal(await f.locator('.motionCaption').count(),0);
  assert(await f.evaluate(()=>document.querySelectorAll('animateTransform').length>5));
  if(live)assert.deepEqual(requested,['game.html','actions-1.json']);
  await f.locator('#motionToggle').tap();
  assert(await f.evaluate(()=>[...document.querySelectorAll('.motionArt')].every(s=>s.animationsPaused())));
  await f.locator('#motionToggle').tap();
  assert(await f.evaluate(()=>[...document.querySelectorAll('.motionArt')].every(s=>!s.animationsPaused())));
  const listen=async(slow=false)=>{
    await f.locator(slow?'#tripSlow':'#tripHear').tap();
    await f.waitForFunction(pace=>speaker?.src===recordings[clue.pl]?.[pace] && speaker.readyState>=2 && speaker.duration>0,+slow);
    return f.evaluate(()=>speaker.duration);
  };
  const normal=await listen(),slow=await listen(true);
  assert(slow>normal);
  const wrong=await f.evaluate(()=>choices.find(i=>i!==clue.answer));
  await f.locator('#scene'+wrong).tap();
  assert.match(await f.locator('#tripNote').innerText(),/Try again/);
  assert.equal(await f.evaluate(()=>trip.counts[stage]),0);
  await f.locator('#earMode').tap();
  assert.equal(await f.locator('h1').innerText(),'What do you hear?');
  await f.locator('.tripHelp button').tap();
  assert.match(await f.locator('#tripNote').innerText(),/cutting bread/);
  await f.locator('#scene'+await f.evaluate(()=>clue.answer)).tap();
  assert.match(await f.locator('#tripNote').innerText(),/kroić → kroję/);
  assert.equal(await f.locator('.motionCaption').count(),3);
  assert(await f.evaluate(()=>foundWords.size===1 && foundWords.has('kroić')));
  for(let n=0;n<3;n++){
    await f.locator('#scene'+n).tap();
    await f.waitForFunction(i=>speaker.src===recordings[clue.targets[i].pl][0] && speaker.readyState>=2,n);
  }
  await f.locator('#tripNext').tap();
  assert.equal(await f.locator('h1').innerText(),'What do you hear?');
  await f.waitForFunction(()=>speaker.src===recordings['Jem ser.'][0]);
  console.log('Action Hunt, retry, pause, replaying all 3 sentences and two paces',normal,slow);

  await p.emulateMedia({reducedMotion:'reduce'});
  await p.reload({timeout:90000});
  f=await loaded();
  assert.equal(await f.locator('h1').innerText(),'Jem ser.');
  assert(await f.evaluate(()=>foundWords.has('kroić') && document.querySelector('.motionArt').animationsPaused()));
  await f.locator('.tripRoute .pill').tap();
  assert.equal(await f.locator('.actionList button').count(),15);
  assert.match(await f.locator('.mapTabs button').nth(1).innerText(),/0\/42/);
  await f.locator('.actionList button').last().tap();
  assert.equal(await f.evaluate(()=>stage),77);
  await listen();
  if(await f.locator('#moreHunts').isVisible())await f.locator('#moreHunts').tap();
  await f.locator('.tripFoot button').filter({hasText:'Picture hunts'}).tap();
  await f.locator('.pictureList button').first().tap();
  if(await f.locator('#moreHunts').isVisible())await f.locator('#moreHunts').tap();
  await f.locator('.actionJump').tap();
  assert.equal(await f.locator('h1').innerText(),'Jem ser.');
  console.log('Resume, reduced motion and entering from a picture passed');
  for(const [w,h] of [[320,568],[390,844],[800,690],[1360,800]]){
    await p.setViewportSize({width:w,height:h});
    const result=await f.evaluate(async exhaustive=>{
      await document.fonts.ready;
      const issues=[];
      for(let i=actionStart;i<descriptionStart;i++){
        if(!exhaustive && ![63,69,71,74,77].includes(i)) continue;
        startStages(i);
        for(let j=0;j<stages[i].clues.length;j++){
          stepNo=j;tripClue();
          const check=()=>{
            const nodes=[...document.querySelectorAll('.motionChoice')];
            if(nodes.length!==3||document.body.scrollWidth>innerWidth||nodes.some(n=>{
              const rect=n.getBoundingClientRect();
              return rect.width<84 || rect.left<0 || rect.right>innerWidth+1 ||
                n.scrollWidth>n.clientWidth+1 || !n.querySelector('animateTransform');
            })) issues.push([innerWidth,stage,stepNo,solved]);
          };
          check();answerTrip(clue.answer);check();
        }
      }
      return issues;
    },w===320||w===390);
    assert.deepEqual(result,[]);
    console.log(w,'px layout passed');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

// Run through both branches in the dashboard and the portable game, using a fresh save.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined});
 const url=process.argv[2]||pathToFileURL(path.resolve('dist/MapHunt.html')).href;
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,offline:!process.argv[2]});
  const errors=[],requested=[];
  p.setDefaultTimeout(25000);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('response',resp=>{
    if(resp.url().includes('town-media/')){
      if(!resp.ok())errors.push(resp.url());
      requested.push(new URL(resp.url()).pathname.split('/').pop());
    }
  });
  let f;
  const load=async hash=>{
    if(hash)await p.goto(url+hash,{timeout:90000});else await p.reload({timeout:90000});
    f=process.argv[2]?await p.locator('iframe').elementHandle().then(el=>el.contentFrame()):p;
    await f.waitForSelector('.speechBalloon h1',{timeout:45000});
    await f.waitForFunction(()=>document.querySelector('.actor')?.naturalWidth>0 && document.querySelector('.storyBackdrop')?.naturalWidth>0);
  };
  const play=async(word,slow=false)=>{
    await f.waitForFunction(([s,k])=>speaker?.src===recordings[s]?.[k] && speaker.readyState>=2 && speaker.duration>0,[word,+slow]);
    return f.evaluate(()=>speaker.duration);
  };
  const tap=sel=>f.locator(sel).tap();
  const reply=n=>tap('.say[data-choice="'+n+'"]');
  const next=()=>tap('#tripNext');
  const prompt=()=>f.locator('h1').innerText();
  await load('#stories');
  assert.equal(await prompt(),'Co zrobimy na urodziny Meli?');
  await tap('#tripHear');
  const normal=await play('Co zrobimy na urodziny Meli?');
  await tap('#tripSlow');assert((await play('Co zrobimy na urodziny Meli?',true))>normal);
  if(process.argv[2])assert.deepEqual(requested.filter(x=>x.endsWith('.json')),['story-1.json']);
  await tap('#reply0');const fast=await play('Zróbmy piknik!');
  await tap('#reply0Slow');assert((await play('Zróbmy piknik!',true))>fast);
  assert.equal(await f.evaluate(()=>selected),-1);
  await reply(1);const retry=await play('W kinie nie rozłożymy koca.');
  await tap('#storyRetrySlow');assert((await play('W kinie nie rozłożymy koca.',true))>retry);
  assert.equal(await f.evaluate(()=>trip.counts[stage]),0);
  await tap('.answerBar .pill');
  assert.match(await f.locator('.speakerPaper').innerText(),/birthday/);
  assert.equal(await f.locator('.say small').count(),2);
  await reply(0);await play('Zróbmy piknik!');await next();
  await tap('#earMode');assert.equal(await prompt(),'What do you hear?');
  await play('Gdzie się spotkamy?');
  await f.locator('.say[data-choice="1"]').press('Enter');
  await play('Przy ławce.');
  await load();assert.equal(await prompt(),'Która ławka jest w cieniu?');
  assert.equal(await f.evaluate(()=>storyPath),1);
  await reply(0);await next();await reply(0);
  await play('Nie, to niespodzianka!');
  assert.equal(await f.locator('.dictRow').count(),8);
  assert.match(await f.locator('.storyPrize').innerText(),/Bench/);
  await tap('#review3');await play('Przy ławce.');
  await f.locator('.dictRow .wordSlow').nth(3).tap();await play('Przy ławce.',true);
  await tap('.dictNext');assert.equal(await f.evaluate(()=>stage),111);
  await tap('.storyTitle .picnicLink');
  assert.equal(await f.locator('.picnicCard').count(),10);
  await f.locator('.picnicCard').first().tap();assert.equal(await f.locator('#review3 + span b').innerText(),'Przy ławce.');
  await tap('.dictNext');
  assert.match(await f.locator('.mapTabs [aria-pressed=true]').innerText(),/Town Stories/);
  await f.locator('.pictureList button').first().tap();
  await reply(0);await next();await reply(0);await next();
  assert.equal(await prompt(),'Co pływa w stawie?');
  await reply(0);await next();await reply(0);
  assert.equal(await f.locator('#review3 + span b').innerText(),'Nad stawem.');
  assert.match(await f.locator('.storyPrize').innerText(),/Pond/);
  await tap('.dictNext');
  console.log('Normal and slow Polish, reply preview, retry, hint, keyboard, listening, saved branch and replay dictionary passed');
  const sizes=process.argv[2]?[[320,568],[390,844],[768,740],[1250,830]]:[[375,812]];
  for(const [width,height] of sizes){
    await p.setViewportSize({width,height});
    const result=await f.evaluate(async()=>{
      await document.fonts.ready;
      autoOn=listenFirst=false;
      const issues=[];
      let turns=0;
      const inspect=()=>{
        const nodes=[...document.querySelectorAll('.say,.playReply,.storyScene button,.speakerPaper h1,.answerBar button,.storyTitle .picnicLink,#storyRetry')];
        if(!nodes.length || document.body.scrollWidth>innerWidth+1)issues.push([stage,stepNo,'body']);
        if(innerWidth>=375 && innerHeight>700 && !solved && !translated &&
          document.querySelector('.answers').getBoundingClientRect().bottom>innerHeight+6)issues.push([stage,stepNo,'answers too low']);
        for(const b of nodes){
          const r=b.getBoundingClientRect();
          if(r.left<0 || r.right>innerWidth+1 || b.offsetWidth<40 || (b.tagName==='BUTTON' && b.offsetHeight<40) ||
              b.scrollWidth>b.clientWidth+2 || r.bottom>document.documentElement.scrollHeight+1)
            issues.push([stage,stepNo,b.className,r.width,r.height,b.clientWidth,b.scrollWidth]);
        }
      };
      for(let branch=0;branch<2;branch++){
        for(let i=storyStart;i<storyStart+storyStages.length;i++){
          startStages(i);
          for(let j=0;j<4;j++){
            inspect();
            if(j===2 && clue!==stages[i].clues[j].paths[branch])issues.push([i,'branch']);
            if(!clue.fork){
              answerTrip(1);stopLine();
              if(solved||!document.querySelector('#storyRetry'))issues.push([i,j,'retry']);
              translated=true;tripScreen();inspect();
            }
            answerTrip(clue.fork?branch:0);stopLine();
            if(!solved)issues.push([i,j,'unsolved']);
            if(j<3){inspect();nextTrip()}
            else{
              if(!modal.open||modal.scrollWidth>modal.clientWidth+1||dictionaryLines.length!==8||
                 !modal.textContent.includes(stages[i].keepsakes[branch]))issues.push([i,'dictionary']);
              modal.close();
            }
            turns++;
          }
        }
        nextTrip();
        if(!modal.open||!modal.querySelector(branch?'.memory.drawing':'.memory.photo')||
            modal.scrollWidth>modal.clientWidth+1||storyTotal()!==10)issues.push([branch,'picnic']);
        modal.close();
      }
      picnic();
      return {turns,issues:issues.slice(0,8)};
    });
    assert.equal(result.turns,80);
    assert.deepEqual(result.issues,[]);
    console.log(width,'px passed all 80 turns across both branches, retries, dictionaries and both picnic endings');
  }
  await load();
  await f.waitForSelector('.memory.drawing');
  assert.match(await f.locator('.caption').innerText(),/Przy ławce. O czwartej./);
  assert.equal(await f.evaluate(()=>storyTotal()),10);
  if(process.argv[2]){
    const covered=await f.evaluate(async()=>{
      for(const s of storyStages)await prepareVoices(s.pack);
      return storyStages.every(s=>s.clues.flatMap(clueSpeech).every(t=>recordings[t]?.length===2));
    });
    assert(covered);
  }
  assert.deepEqual(errors,[]);
  console.log('All 10 stories, personalized picnic after reload and both speeds verified');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

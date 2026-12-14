// Run with tests/serve.cjs, pass a Pages URL, or omit it for the standalone edition.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined});
 const remote=process.argv[2],url=remote||pathToFileURL(path.resolve('dist/MapHunt.html')).href;
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,offline:!remote});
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
    if(hash){
      if(!remote)await p.goto('about:blank');
      await p.goto(url+hash,{timeout:90000});
    }else await p.reload({timeout:90000});
    f=remote?await p.locator('iframe').elementHandle().then(el=>el.contentFrame()):p;
    await f.waitForSelector('#missionBoard',{timeout:45000});
    await f.waitForFunction(()=>[...document.querySelectorAll('#missionBoard img')].every(i=>i.naturalWidth>0));
  };
  const play=async(word,slow=false)=>{
    await f.waitForFunction(([s,k])=>speaker?.src===recordings[s]?.[k] && speaker.readyState>=2 && speaker.duration>0,[word,+slow]);
    return f.evaluate(()=>speaker.duration);
  };
  const tap=sel=>f.locator(sel).tap();
  const next=()=>tap('#tripNext');
  const get=fn=>f.evaluate(fn);
  const title=()=>f.locator('h1').innerText();
  await load('#detectives');
  assert.equal(await title(),'Moja torba jest niebieska.');
  assert(await f.locator('#confirmService').isDisabled());
  await tap('#tripHear');const normal=await play('Moja torba jest niebieska.');
  await tap('#tripSlow');assert((await play('Moja torba jest niebieska.',true))>normal);
  if(remote)assert.deepEqual(requested.filter(x=>x.endsWith('.json')),['cases-1.json']);
  await tap('#service1');const more=await play('W środku są dwie książki.');
  await tap('#proofSlow');assert((await play('W środku są dwie książki.',true))>more);
  await tap('#confirmService');await play('Tu jest mleko. Gdzie są moje książki?');
  await tap('#retrySlow');await play('Tu jest mleko. Gdzie są moje książki?',true);
  assert.equal(await get(()=>trip.counts[stage]),0);
  await tap('#service2');const label=await f.locator('#service2').innerText();
  await load();assert.equal(await get(()=>jobBoard.pick),2);
  assert.equal(await f.locator('#service2').innerText(),label);
  await tap('#confirmService');assert.match(await f.locator('#tripNote').innerText(),/first clue/);
  await tap('#service0');await tap('#confirmService');await next();
  await tap('#earMode');assert.equal(await title(),'What do you hear?');
  await tap('#service0');assert.match(await f.locator('.extraProof').innerText(),/Listen to clue two/);
  assert.equal(await f.locator('.extraProof .termLink').count(),0);
  await tap('.tripHelp button');assert.match(await f.locator('.extraProof').innerText(),/milk/);
  assert((await f.locator('.extraProof .termLink').count())>0);
  await tap('#confirmService');await next();await tap('#service0');await tap('#confirmService');
  assert.equal(await f.locator('.stageBook .dictRow').count(),6);
  await tap('#review1');await play('W środku są dwie książki.');
  await tap('.dictNext');await tap('.tripAudio button[aria-pressed]');
  assert.equal(await get(()=>stage),121);
  await tap('.tripRoute .pill');assert.equal(await f.locator('.mapTabs button').count(),12);
  await tap('[aria-label="Stage 121 dictionary"]');await tap('.dictNext');
  await f.locator('.mapTabs button').filter({hasText:'Tram Dispatcher'}).tap();
  await f.locator('.pictureList button').first().tap();
  assert.equal(await get(()=>stage),130);
  console.log('Witness, both clues, spoken retries, restored labels, Listen first, dictionary and menu passed');
  await load('#dispatcher');assert.equal(await get(()=>stage),130);
  await tap('#tripHear');await play(await get(()=>clue.pl));
  await f.locator('#service1').press('Enter');await load();assert.equal(await get(()=>jobBoard.pick),1);
  await tap('#confirmService');assert.match(await f.locator('#tripNote').innerText(),/destination/);
  await tap('#service0');await tap('#confirmService');await next();
  await get(()=>{startStages(139);chooseService(clue.answer);confirmService();nextTrip()});
  assert.equal(await get(()=>clue.change),435);
  assert(await f.locator('.delayed s').isVisible());
  const early=await get(()=>clue.rows.findIndex(r=>r.leave<clue.at&&r.stop===clue.dest));
  await tap('#service'+early);await tap('#confirmService');assert.match(await f.locator('#tripNote').innerText(),/five minutes/);
  await tap('#motionToggle');
  assert(await get(()=>document.querySelector('.stationView svg').animationsPaused()));
  await tap('#service'+await get(()=>clue.answer));await tap('#confirmService');
  assert(await get(()=>solved));await tap('#motionToggle');
  console.log('Timetables, delays, five-minute transfers, keyboard and platform selection passed');
  await load('#kitchen');assert.equal(await title(),'Umyj jabłko i gruszkę.');
  await tap('#tripSlow');await play(await get(()=>clue.pl),true);
  await tap('#food-banana');await tap('#tool-wash');
  assert.match(await f.locator('#tripNote').innerText(),/ingredient/);
  await tap('#tool-wash');await tap('#food-pear');
  await load();assert.equal(await get(()=>jobBoard.done.join()),'pear');
  assert(await f.locator('#food-pear').isDisabled());
  await tap('#food-apple');await tap('#tool-wash');await next();
  for(const id of ['apple','pear']){await tap('#food-'+id);await tap('#tool-cut')}
  await next();
  for(const [id,tool] of [['banana','cut'],['yogurt','add'],['dish','mix']]){
    await tap('#food-'+id);await tap('#tool-'+tool);
    if(tool!=='mix')await next();
  }
  assert.equal(await f.locator('.stageBook .dictRow').count(),5);
  assert.match(await f.locator('.missionReward').innerText(),/Recipes made/);
  await tap('.dictNext');assert.equal(await get(()=>stage),141);
  console.log('Ingredients, tools, either preparation order, partial recipe resume and recipe book passed');
  const sizes=remote?[[320,568],[390,844],[768,740],[1250,830]]:[[375,812]];
  for(const [width,height] of sizes){
    await p.setViewportSize({width,height});
    const result=await f.evaluate(async()=>{
      autoOn=listenFirst=false;stillActions=true;stopLine();await document.fonts.ready;
      const issues=[];
      let turns=0;
      const inspect=()=>{
        const nodes=[...document.querySelectorAll('#missionBoard button,#missionBoard .caseContents,.shiftGame .tripPrompt,.shiftGame .tripHelp')];
        if(!nodes.length||document.body.scrollWidth>innerWidth+1)issues.push([stage,stepNo,'body']);
        if(innerWidth>=375&&innerHeight>=700&&!solved&&!translated&&!jobBoard.miss&&
          document.querySelector('#missionBoard').getBoundingClientRect().bottom>innerHeight+8)issues.push([stage,stepNo,'height']);
        // At small heights, the prompt and help wrappers use display:contents.
        // Measure the actual grid items in that layout.
        for(const node of nodes.flatMap(n=>getComputedStyle(n).display==='contents'?[...n.children]:[n])){
          const r=node.getBoundingClientRect();
          if(r.left<0||r.right>innerWidth+1||node.offsetWidth<40||(node.tagName==='BUTTON'&&node.offsetHeight<40)||
             node.scrollWidth>node.clientWidth+2||r.bottom>document.documentElement.scrollHeight+1)
             issues.push([stage+1,stepNo,solved,node.className,node.clientWidth,node.scrollWidth]);
        }
      };
      for(let i=shiftStart;i<stages.length;i++){
        startStages(i);
        for(let j=0;j<stages[i].clues.length;j++){
          stepNo=j;tripClue();inspect();
          if(clue.mode==='kitchen'){
            const wrong=stages[i].pantry.find(x=>!clue.items.includes(x));
            cookChoice(wrong);cookChoice(clue.verb,true);
            if(solved||!jobBoard.miss)issues.push(['miss',i,j]);
            translated=true;tripScreen();inspect();
            for(const id of clue.items.slice().reverse()){cookChoice(id);cookChoice(clue.verb,true)}
          }else{
            for(const n of jobBoard.order.filter(n=>n!==clue.answer)){
              chooseService(n);confirmService();stopLine();
              if(solved||!jobBoard.miss)issues.push(['miss',i,j]);
            }
            translated=true;tripScreen();inspect();
            chooseService(clue.answer);confirmService();stopLine();
          }
          if(!solved)issues.push(['incomplete',i,j]);
          turns++;inspect();
          if(j+1===stages[i].clues.length){
            if(!modal.open||modal.scrollWidth>modal.clientWidth+1||!modal.innerText.includes(clue.why))issues.push(['book',i]);
            modal.close();
          }
        }
      }
      return {turns,issues:issues.slice(0,8),complete:trip.counts.slice(shiftStart).reduce((a,b)=>a+b,0)};
    });
    assert.equal(result.turns,120);assert.equal(result.complete,120);assert.deepEqual(result.issues,[]);
    console.log(width,'px passed all 120 challenges, retries, controls and dictionaries');
  }
  if(remote){
    const covered=await get(async()=>{
      for(const s of stages.slice(shiftStart))await prepareVoices(s.pack);
      return stages.slice(shiftStart).every(s=>s.clues.flatMap(clueSpeech).every(t=>recordings[t]?.length===2));
    });
    assert(covered);
  }
  assert.deepEqual(errors,[]);
  console.log('All 30 new missions verified');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

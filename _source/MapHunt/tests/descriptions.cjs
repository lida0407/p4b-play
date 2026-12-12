// Run against a local or published dashboard. Nothing is written to the user's save.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined});
 const url=process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href;
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,offline:!process.argv[2]});
  const errors=[],requested=[];
  p.setDefaultTimeout(30000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',req=>{if(req.url().includes('town-media/'))requested.push(new URL(req.url()).pathname.split('/').pop())});
  let f;
  const load=async hash=>{
    if(hash) await p.goto(url+hash,{timeout:90000});else await p.reload({timeout:90000});
    const frame=await p.locator('iframe').elementHandle().then(el=>el.contentFrame());
    await frame.waitForSelector('.describing');
    f=frame;
  };
  const play=async(word,slow=false)=>{
    await f.waitForFunction(([s,k])=>speaker?.src===recordings[s]?.[k] && speaker.readyState>=2 && speaker.duration>0,[word,+slow]);
    return f.evaluate(()=>speaker.duration);
  };
  const tap=sel=>f.locator(sel).tap();
  const next=()=>tap('#tripNext');
  const menu=()=>tap('.tripRoute .pill');
  const choose=async ok=>{
    const i=await f.evaluate(want=>choices.find(n=>(n===clue.answer)===want),ok);
    await tap('#look'+i);
    assert.equal(await f.evaluate(()=>solved),ok);
  };
  await load('#descriptions');
  assert.equal(await f.locator('h1').innerText(),'Czerwony kubek');
  assert.equal(await f.locator('.lookChoice').count(),3);
  assert.equal(await f.evaluate(()=>tripSize()),0);
  if(process.argv[2])assert.deepEqual(requested,['game.html','descriptions-1.json']);
  await tap('#tripHear');
  const normal=await play('Czerwony kubek');
  await tap('#tripSlow');
  assert((await play('Czerwony kubek',true))>normal);
  await choose(false);
  assert.match(await f.locator('#tripNote').innerText(),/Try again/);
  assert.equal(await f.evaluate(()=>foundWords.size),0);
  await choose(true);
  await play('Czerwony kubek');
  assert.equal(await f.locator('.motionCaption').count(),3);
  assert(await f.evaluate(()=>foundWords.has('czerwony')));
  await tap('#look1');
  await play('Niebieski kubek');
  for(let n=1;n<10;n++){await next();await choose(true)}
  assert.equal(await f.locator('.dictRow').count(),10);
  assert.match(await f.locator('#modal').innerText(),/masculine/);
  await tap('#review0');
  await play('Czerwony kubek');
  await f.locator('.dictRow .wordSlow').first().tap();
  await play('Czerwony kubek',true);
  await tap('.dictNext');
  assert.equal(await f.evaluate(()=>stage),79);
  assert.equal(await f.locator('.lookChoice').count(),2);
  await menu();
  assert.equal(await f.locator('.actionList button:not(.openBook)').count(),10);
  await tap('[aria-label="Stage 79 dictionary"]');
  assert.equal(await f.locator('.dictRow').count(),10);
  await tap('.dictNext');
  assert.equal(await f.evaluate(()=>trip.at),79);
  await f.locator('.actionList button:not(.openBook)').nth(8).tap();
  assert.equal(await f.evaluate(()=>stage),86);
  assert(!/żółte krzesło/i.test(await f.locator('body').innerText()));
  await tap('#tripSlow');
  await play('krzesło',true);
  await tap('#earMode');
  assert.equal(await f.locator('h1').innerText(),'What do you hear?');
  await play('krzesło');
  await choose(false);
  await tap('.tripHelp .pill');
  assert.match(await f.locator('#tripNote').innerText(),/neuter/);
  assert(!/żółte krzesło/i.test(await f.locator('body').innerText()));
  await f.getByRole('button',{name:'żółte',exact:true}).tap();
  assert.equal(await f.locator('h1').innerText(),'Żółte krzesło');
  await play('Żółte krzesło');
  console.log('Colours, auto dictionary, replay, two speeds and hidden endings passed');

  await load('#dress');
  assert.equal(await f.locator('h1').innerText(),'Załóż żółtą koszulę.');
  const drag=async(correct,drop)=>{
    const i=await f.evaluate(ok=>choices.find(k=>(k===clue.answer)===ok),correct);
    const a=await f.locator('#look'+i).boundingBox(), b=await f.locator('#dressedFox').boundingBox();
    await p.mouse.move(a.x+a.width/2,a.y+a.height/2);
    await p.mouse.down();
    await p.mouse.move(drop?b.x+b.width/2:b.x-8,b.y+b.height/2,{steps:10});
    await p.mouse.up();
    assert.equal(await f.locator('.carrying').count(),0);
  };
  await drag(true,false);
  assert.equal(await f.evaluate(()=>selected),-1);
  await drag(false,true);
  assert.equal(await f.evaluate(()=>solved),false);
  assert.equal(await f.evaluate(()=>trip.counts[dressingRoom]),0);
  await drag(true,true);
  assert.equal(await f.evaluate(()=>solved),true);
  assert.match(await f.locator('#tripNote').innerText(),/żółta koszula → żółtą koszulę/);
  await play('Załóż żółtą koszulę.');
  await load();
  assert.equal(await f.locator('h1').innerText(),'Załóż niebieski szalik.');
  assert(await f.evaluate(()=>document.querySelector('#dressedFox svg').innerHTML.includes('#ffda2e')));
  await tap('#motionToggle');
  assert(await f.evaluate(()=>document.querySelector('#dressedFox svg').animationsPaused()));
  for(let n=1;n<12;n++){
    await choose(true);
    if(n<11)await next();
  }
  assert.equal(await f.locator('.outfitShelf .foxOutfit').count(),4);
  assert.equal(await f.locator('.dictRow').count(),12);
  assert.match(await f.locator('.stageBook').innerText(),/żółta koszula → żółtą koszulę/);
  assert(await f.evaluate(()=>[...document.querySelectorAll('.outfitShelf svg')].every(s=>s.animationsPaused())));
  await tap('.dictBack');
  assert(await f.locator('#dressedFox').isVisible());
  console.log('Outfits, drag and drop, touch, reload, pause, case notes and stage review passed');
  for(const [w,h] of [[320,568],[390,844],[768,740],[1250,830]]){
    await p.setViewportSize({width:w,height:h});
    const problems=await f.evaluate(async()=>{
      await document.fonts.ready;
      const issues=[];
      for(let i=descriptionStart;i<timeStart;i++){
        startStages(i);
        for(let j=0;j<stages[i].clues.length;j++){
          stepNo=j;tripClue();
          const check=()=>{
            const nodes=[...document.querySelectorAll('.lookChoice,.endingChoice')];
            if(nodes.length!==clue.targets.length || document.body.scrollWidth>innerWidth ||
               nodes.some(n=>n.getBoundingClientRect().left<0 || n.getBoundingClientRect().right>innerWidth+1 ||
                 n.clientWidth+1<n.scrollWidth || n.offsetWidth<76)) issues.push([i,j,solved]);
          };
          check();answerTrip(clue.answer);check();stopLine();
          if(modal.open){
            if(modal.scrollWidth>modal.clientWidth+1) issues.push(['dictionary',i]);
            modal.close();
          }
        }
      }
      return issues;
    });
    assert.deepEqual(problems,[]);
    console.log(w,'px layout passed');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

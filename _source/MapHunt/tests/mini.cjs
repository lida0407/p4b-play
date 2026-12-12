// Exercise the actual dashboard in a separate, temporary browser context.
// With no URL, run the downloadable file locally with networking disabled.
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
    await frame.waitForSelector('#miniPlay',{timeout:45000});
    f=frame;
  };
  const play=async(word,slow=false)=>{
    await f.waitForFunction(([s,k])=>speaker?.src===recordings[s]?.[k] && speaker.readyState>=2 && speaker.duration>0,[word,+slow]);
    return f.evaluate(()=>speaker.duration);
  };
  const tap=sel=>f.locator(sel).tap();
  const next=()=>tap('#tripNext');
  const menu=()=>tap('.tripRoute .pill');
  const start=n=>f.locator('.pictureList button:not(.openBook)').filter({hasText:n+'. '}).first().tap();
  const tab=s=>f.locator('.mapTabs button').filter({hasText:s}).tap();
  const move=d=>tap('[data-dir="'+d+'"]');
  const solve=async()=>f.evaluate(()=>{
    if(clue.mode==='trails'){for(const d of clue.answer)miniPick(d)}
    else if(clue.mode==='orders'){
      for(const id of clue.goods.slice().reverse())
        for(let n=0;n<+clue.answer[clue.goods.indexOf(id)];n++)miniPick(id);
      answerTrip(miniEntry());
    }else for(const word of clue.tiles)miniPick(bank.indexOf(word));
  });
  const val=()=>f.evaluate(()=>miniEntry());
  const title=()=>f.locator('h1').innerText();
  const note=()=>f.locator('#tripNote').innerText();
  await load('#trails');
  assert.equal(await title(),'Idź w prawo.');
  if(process.argv[2])assert.deepEqual(requested,['game.html','mini-1.json']);
  await tap('#tripHear'); const normal=await play('Idź w prawo.');
  await tap('#tripSlow');assert((await play('Idź w prawo.',true))>normal);
  await tap('#motionToggle');
  assert(await f.evaluate(()=>[...document.querySelectorAll('.motionArt')].every(s=>s.animationsPaused())));
  await move('L');
  assert.match(await note(),/Check move 1/);
  assert.equal(await f.evaluate(()=>trip.counts[stage]),0);
  await tap('#miniRetry');await move('R');
  assert.match(await note(),/Go right/);
  await load();
  assert.equal(await title(),'Idź w górę.');
  await f.locator('#trailMap').press('ArrowUp');await next();
  for(const d of ['L','D']){await move(d);await next()}
  await move('L');await tap('.tripHelp button');assert.equal(await val(),'L');
  assert.match(await note(),/← ←/);
  await tap('.tripHelp button');
  await f.locator('#trailMap').press('Backspace');assert.equal(await val(),'');
  await move('L');await move('R');assert.match(await note(),/Check move 2/);
  await tap('#miniRetry');assert.equal(await val(),'L');
  await move('L');await next();
  await tap('#earMode');assert.equal(await title(),'What do you hear?');
  await play('Idź dwa pola w górę.');await move('U');await move('U');
  assert.equal(await f.locator('.dictRow').count(),6);
  assert.match(await f.locator('.stageBook').innerText(),/dwa pola/);
  await tap('#review0');await play('Idź w prawo.');
  await f.locator('.dictRow .wordSlow').first().tap();await play('Idź w prawo.',true);
  await tap('.dictNext');await play('Najpierw w górę, potem w prawo.');
  await tap('.tripAudio [aria-pressed]');await menu();
  assert.equal(await f.locator('.mapTabs button').count(),12);
  assert.match(await f.locator('.mapTabs [aria-pressed=true]').innerText(),/1\/4/);
  await tap('[aria-label="Stage 99 dictionary"]');await tap('.dictNext');
  await start(102);assert.match(await title(),/północ/);
  console.log('Fox Trails passed touch, keyboard, pause, auto speech, retry at first mismatch, saved progress and dictionary');
  await load('#orders');assert.equal(await title(),'Poproszę dwa jabłka.');
  await tap('#tripHear');await play('Poproszę dwa jabłka.');
  assert(await f.locator('#miniCheck').isDisabled());
  await tap('#add-apple');await tap('#add-apple');await tap('#add-pear');
  await tap('#miniCheck');assert.match(await note(),/pears/);
  await tap('#miniRetry');assert.equal(await val(),'2000');
  await tap('.packed');assert.equal(await val(),'1000');
  await tap('#miniCheck');assert.match(await note(),/apples/);
  await tap('#add-apple');await tap('#miniCheck');await next();
  await load();assert.equal(await title(),'Poproszę jedną gruszkę.');
  for(let n=1;n<6;n++){await solve();if(n<5)await next()}
  assert.match(await f.locator('.stageBook').innerText(),/genitive plural/);
  await tap('.dictNext');assert.match(await title(),/pomidor/);
  await tap('#add-carrot');await tap('#add-carrot');await tap('#add-tomato');
  await tap('#miniCheck');assert(await f.evaluate(()=>solved));
  await menu();await start(106);
  await tap('#add-apple');await tap('#add-pear');await tap('#add-roll');await tap('#add-roll');
  await tap('#miniCheck');assert(await f.evaluate(()=>solved));
  console.log('Market Day passed overpacking, missing items, removing one, any order, full basket and plural forms');
  await load('#sentences');
  assert.equal(await title(),'I eat fresh bread.');
  assert(!await f.locator('.miniGame').innerText().then(s=>s.includes('Jem świeży chleb.')));
  await tap('#tripHear');await play('Jem świeży chleb.');
  const tile=word=>f.locator('.loose').filter({hasText:new RegExp('^'+word+'$')}).tap();
  await tile('Jem');await tile('chleb');await tile('świeży');
  assert.match(await note(),/Word 2 differs/);
  await tap('#miniRetry');assert.equal(await val(),'Jem');
  await tap('.tripHelp button');assert.match(await note(),/świeży/);
  await tap('.tripHelp button');
  await tap('.placed');assert.equal(await val(),'');
  await tile('Jem');await tile('świeży');await tile('chleb');await play('Jem świeży chleb.');
  assert.equal(await title(),'Jem świeży chleb.');
  await load();assert.equal(await title(),'I drink warm tea.');
  await menu();await start(110);assert.equal(await f.locator('.loose').count(),6);
  for(let i=0;i<6;i++){await solve();if(i<5)await next()}
  assert.equal(await f.locator('.dictRow').count(),6);
  assert.match(await f.locator('.stageBook').innerText(),/dative/);
  await tap('.dictNext');assert.equal(await f.evaluate(()=>stage),106);
  assert.equal(await f.evaluate(()=>foundWords.size),0);
  await f.evaluate(()=>startStages(0));
  if(await f.locator('#moreHunts').isVisible())await f.locator('#moreHunts').tap();
  await tap('.miniJump');await tab('Market Day');await start(104);
  assert.equal(await f.evaluate(()=>stepNo),1);
  console.log('Sentence Builder passed shuffled tiles, word-by-word retry, listening, spare tiles, story finish and resume');
  await f.evaluate(()=>{stopLine();autoOn=listenFirst=false;stillActions=true;});
  for(const [width,height] of [[320,568],[390,844],[768,740],[1250,830]]){
    await p.setViewportSize({width,height});
    const issues=await f.evaluate(async()=>{
      await document.fonts.ready;
      const issues=[];
      for(let i=miniStart;i<storyStart;i++){
        startStages(i);
        for(let j=0;j<6;j++){
          stepNo=j;tripClue();
          const inspect=()=>{
            const nodes=[...document.querySelectorAll('#miniPlay button:enabled')];
            if(!nodes.length || document.body.scrollWidth>innerWidth+1) issues.push([i,j,solved,'layout']);
            for(const b of nodes){
              const r=b.getBoundingClientRect();
              if(r.left<0 || r.right>innerWidth+1 || b.offsetWidth<40 || b.offsetHeight<40 ||
                b.scrollWidth>b.clientWidth+2 || r.bottom>document.documentElement.scrollHeight+1)
                  issues.push([i,j,solved,b.className,r.width,r.height,b.clientWidth,b.scrollWidth]);
            }
            if(innerHeight>700 && innerWidth>380 && document.querySelector('#miniPlay').getBoundingClientRect().bottom>innerHeight+6)issues.push([i,j,solved,'tall',innerHeight]);
          };
          inspect();
          if(clue.mode==='trails'){for(const dir of clue.answer)miniPick(dir)}
          else if(clue.mode==='orders'){
            for(const [k,id] of clue.goods.entries())for(let n=0;n<+clue.answer[k];n++)miniPick(id);
            inspect();answerTrip(miniEntry());
          }else for(const [n,word] of clue.tiles.entries()){
            miniPick(bank.indexOf(word));if(n===clue.tiles.length-2)inspect();
          }
          if(!solved)issues.push(['unsolved',i,j]);
          inspect();stopLine();
          if(modal.open){
            if(modal.scrollWidth>modal.clientWidth+1)issues.push(['dictionary',i]);
            modal.close();
          }
        }
      }
      return issues.slice(0,12);
    });
    assert.deepEqual(issues,[]);
    console.log(width,'px passed all 72 mini game layouts and solutions');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});

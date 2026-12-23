const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const outDir=path.resolve(__dirname,'../../.qa/hearts/browser');
fs.mkdirSync(outDir,{recursive:true});
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
(async()=>{
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:390,height:844},hasTouch:true});
    p.setDefaultTimeout(9000);
    const errors=[];
    p.on('pageerror',err=>{errors.push(err.message);console.error(err.message)});
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await p.goto(url);
    // Amounts above the sixth tier must never index the six-item stock list.
    await p.evaluate(()=>{
      for(const key of JOB_IDS){
        const g=newGame('alex');startShift(g,key);g.shift.task=3;
        CASH_AMOUNTS.forEach(([n],i)=>{
          if(!workChoice(g,i).includes(n+' zł'))throw Error(key+' total '+n);
        });
      }
    });
    const shot=async label=>{
      await p.evaluate(()=>Promise.all([...document.images].filter(el=>el.offsetWidth).map(el=>el.decode())));
      await p.evaluate(()=>document.fonts.ready);
      await p.screenshot({path:path.join(outDir,label+'.jpg'),quality:92,fullPage:true});
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');
    };
    const click=async (action,extra='')=>{
      const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
      await p.locator(root+' [data-do="'+action+'"]'+extra).first().tap();
      assert.deepEqual(errors,[]);
    };
    await p.evaluate(()=>{
      // Year-edition save with existing progress and no work or vocabulary fields.
      game=newGame('alex',0,136);delete game.shift;delete game.savedWords;
      for(let d=0;d<14;d++)endDay(game);
      game.friends.ola.n=2;game.coins=37;prefs.music=false;prefs.motion=false;storeGame();
    });
    await p.reload();
    assert.equal(await p.evaluate(()=>game.day),15);
    const social=()=>p.evaluate(()=>JSON.stringify([game.friends,game.pals,game.together,game.partner]));
    const before=await social();
    await click('work-board');await shot('jobs');
    await click('start-work','[data-id="cafe"]');await shot('order');
    await p.locator('.orderText .term').first().tap();
    assert.equal(await p.locator('#wordTitle').innerText(),'Przygotuj');
    await click('save-term');await click('word-close');
    await p.locator('.orderText .term').last().tap();await shot('one-word');
    const w=await p.locator('#wordTitle').innerText();
    await click('pronounce','[data-slow]');await p.waitForFunction(()=>speech.currentTime>0&&!speech.paused);
    assert.ok(await p.evaluate(k=>speech.src===new URL(AUDIO['word|'+k],location.href).href&&speech.playbackRate===.7,w));
    await click('save-term');await click('word-close');
    const wrong=await p.evaluate(()=>{const t=shiftTask(game);return t.options.find(k=>!t.targets.includes(k))});
    await click('work-pick','[data-n="'+wrong+'"]');
    await p.reload();
    assert.equal(await p.evaluate(()=>game.shift.wrong.length),1);
    await click('work-help');
    for(let i=0;i<4;i++){
      assert.equal(await p.evaluate(()=>game.shift.task),i);
      const targets=await p.evaluate(()=>shiftTask(game).targets);
      if(i===1){
        await p.locator('.termOption .term').first().tap();
        assert.equal(await p.evaluate(()=>game.shift.done),false);
        await click('word-close');
      }
      if(i===2){await p.setViewportSize({width:1366,height:800});await shot('double')}
      for(const x of targets)await click('work-pick','[data-n="'+x+'"]');
      await click('next-task');
    }
    await shot('wage');
    assert.equal(await p.evaluate(()=>game.coins),52);
    await p.reload();assert.equal(await p.evaluate(()=>game.coins),52);
    assert.equal(await p.evaluate(()=>game.day),15);
    await click('me');await click('calendar');await shot('wage-log');await click('close');
    await click('end-day');
    assert.equal(await p.evaluate(()=>game.day),16);
    assert.equal(await p.evaluate(()=>game.diary[14].wage),15);
    assert.equal(await social(),before);
    await click('dictionary');await click('my-words');
    assert.equal(await p.locator('.entry').count(),2);await click('review-words');
    for(let i=0;i<2;i++){
      const n=await p.evaluate(()=>review.list.indexOf(review.items[review.i].line));
      await click('review-guess','[data-n="'+n+'"]');await click('review-next');
    }
    await click('my-words');
    assert.ok(await p.evaluate(()=>game.savedWords.every(w=>w.rank===1)));await click('close');
    await p.evaluate(()=>{
      while(encounter(game)!=='ola')game.seed++;
      enter(game,'cafe');const t=drill(game);tryDaily(game,t.list.indexOf(t.answer));
      startMeeting(game,'ola');changeStep(game,'test');redraw(false);
    });
    await click('tile-info','[data-id="boję"]');
    assert.ok((await p.locator('#lookup').innerText()).includes('bać się'));
    assert.equal(await p.evaluate(()=>game.scene.built.length),0);
    await click('word-close');await click('word','[data-n="0"]');await shot('tile');
    assert.equal(await p.evaluate(()=>game.scene.built.length),1);
    for(let i=1;i<4;i++)await click('word','[data-n="'+i+'"]');
    await p.setViewportSize({width:390,height:844});await shot('answer-dictionary');
    await p.locator('.replyCopy .term').first().tap();
    assert.equal(await p.evaluate(()=>game.scene.step),'choose');await click('word-close');
    await click('choose');assert.equal(await p.evaluate(()=>game.scene.step),'say');
    assert.deepEqual(errors,[]);console.log('Legacy save, solo work, retry, wages, offline word audio, review, puzzle and reply lookup passed');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});


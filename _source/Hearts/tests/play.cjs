const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const ios=process.argv.includes('--webkit'),phone=ios||process.argv.includes('--phone');
const outDir=path.resolve(__dirname,ios?'../../.qa/hearts/webkit-year':phone?'../../.qa/hearts/phone-year':'../../.qa/hearts/browser');
fs.mkdirSync(outDir,{recursive:true});
const url=pathToFileURL(path.resolve(process.argv.slice(2).find(a=>!a.startsWith('--'))||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
(async()=>{
  const browser=ios?await webkit.launch():await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:!ios,hasTouch:phone,isMobile:phone,viewport:phone?{width:390,height:844}:{width:1366,height:800}});
    p.setDefaultTimeout(12000);
    const errors=[];
    p.on('pageerror',err=>{errors.push(err.message);console.error(err.message)});
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    if(ios)await p.route(/^https?:/,r=>r.abort());
    await p.goto(url,{timeout:45000});
    const shot=async label=>{
      await p.evaluate(()=>Promise.all([...document.images].filter(el=>el.offsetWidth).map(el=>el.decode())));
      await p.evaluate(()=>document.fonts.ready);
      await p.screenshot({path:path.join(outDir,label+'.jpg'),quality:90,fullPage:true});
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows');
    };
    const sel=(k,o='')=>'[data-do="'+k+'"]'+o;
    const id=x=>'[data-id="'+x+'"]',num=x=>'[data-n="'+x+'"]';
    const click=async(k,extra='')=>{
      const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
      const target=p.locator(root+' '+sel(k,extra)).filter({visible:true}).first();
      if(phone)await target.tap();else await target.click();
      assert.equal(errors.length,0);
    };
    const idle=()=>p.waitForFunction(()=>speech.currentTime>0||speech.ended);
    await shot('picker');
    await click('pick',id('ola'));await click('greet');await idle();
    await click('pick',id('alex'));await click('full-look');await shot('full');
    for(let i=0;i<4;i++)await click('wear-next');
    assert.equal(await p.locator('.portrait img').getAttribute('data-art'),'body-alex4');
    await click('begin');
    await p.evaluate(()=>{while(encounter(game)!=='ola')game.seed=(game.seed+1)>>>0;storeGame()});
    await click('me');await click('change',num(5));await click('close');
    await shot('town');assert.equal(await p.locator('.landmark').count(),16);
    await click('dictionary');await p.locator('#lexicon').fill('cwicze');
    await p.locator('#entries .term').first().click();
    assert.equal(await p.locator('#wordTitle').innerText(),'ćwiczę');
    assert.match(await p.locator('#lookup').innerText(),/ćwiczyć/);
    await click('word-close');await click('close');
    await p.keyboard.press('ArrowRight');await p.waitForFunction(()=>game.pos===1);
    await p.keyboard.press('e');await p.waitForFunction(()=>game.stage==='visit');
    assert.equal(await p.evaluate(()=>game.visit.key),'cafe');await idle();
    await p.locator('.location .term').first().click();await click('word-close');
    await p.locator('.lineHead .term').first().click();await click('phrase','[data-slow]');await idle();
    assert.equal(await p.evaluate(()=>speech.playbackRate),.7);
    await click('word-close');await click('shop');await click('buy','[data-item="tea"]');
    assert.equal(await p.evaluate(()=>game.coins),16);await click('close');
    const correct=await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer));
    await click('daily',num((correct+1)%3));await p.reload();
    assert.equal(await p.evaluate(()=>game.visit.wrong.length),1);
    assert.equal(await p.evaluate(()=>game.visit.id),'ola');
    await click('daily',num(correct));await click('gift');await click('give');await click('close');
    assert.equal(await p.evaluate(()=>game.bag.tea),0);
    await click('meet');await shot('start');await click('next');
    await click('guess',num(await p.evaluate(()=>taskOptions(game).indexOf(meeting(game).focus))));
    await click('inspect');await p.locator('#lookup .term').first().click();await click('word-close');
    assert.equal(await p.evaluate(()=>game.scene.step),'choose');
    await click('sample');await idle();await click('choose',num(1));await click('next');await click('resolve');
    await click('leave');assert.equal(await p.evaluate(()=>game.day),2);
    if(!phone)await p.setViewportSize({width:390,height:844});await shot('map-mobile');
    await click('directory');await click('walk',num(12));await p.waitForFunction(()=>game.stage==='visit');
    await shot('visit-mobile');await click('daily',num(await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer))));
    await click('end-day');await click('calendar');await shot('goals-mobile');await click('close');
    await click('relationships');await click('person',id('iga'));await shot('neighbour');
    assert.equal(await p.locator('#sheet [data-do="meet"]').count(),0);
    await click('close');await click('journal');
    await p.locator('#phrases .term').first().click();await click('word-close');
    await click('review');
    for(let i=0;i<5;i++){
      const n=await p.evaluate(()=>review.list.indexOf(review.items[review.i].line));
      await click('review-guess',num(n));await click('review-next');
    }
    await click('close');await click('settings');await click('home');await click('pick',id('bruno'));
    await click('begin');await click('rest');await click('end-day');
    assert.equal(await p.evaluate(()=>game.day),2);
    await click('settings');await click('home');await click('pick',id('alex'));await click('begin');
    assert.equal(await p.evaluate(()=>game.day),3);
    if(!phone)await p.setViewportSize({width:1280,height:800});
    await p.evaluate(()=>{
      prefs.motion=false;prefs.autoplay=false;prefs.muted=true;
      storeGame();redraw(false);
    });
    // Drive the rest of the year through DOM actions. No calendar jumps or grants.
    for(let chunk=0;chunk<13;chunk++){
      const snapshot=await p.evaluate(async max=>{
        const fire=(act,extra='')=>{
          const root=sheet.open?sheet:app;
          const el=root.querySelector('[data-do="'+act+'"]'+extra);
          if(!el||el.disabled)throw Error('Missing '+act+' at day '+game.day+' '+game.stage+' '+root.innerText.slice(-250));
          el.click();
        };
        const pick=(act,n)=>fire(act,'[data-n="'+n+'"]');
        const resolveStory=()=>{
          if(game.scene.step==='ask'){fire('next');fire('next')}
          fire('next');
          if(practiceMode(game)==='build'){
            const n=puzzleWords(game).w.length;
            for(let i=0;i<n;i++)pick('word',i);
          }else pick('guess',taskOptions(game).indexOf(meeting(game).focus));
          pick('choose',1);fire('next');fire('resolve');
        };
        while(game.stage==='town'&&game.day<=max){
          const d=game.day;
          pick('walk',(d-1)%16);
          if((d-1)%16===0)fire('building-visit');
          if(game.stage!=='visit')throw Error('visit');
          const v=game.visit,p=game.pals[v.id],f=game.friends[v.id],task=drill(game);
          pick('daily',task.list.indexOf(task.answer));
          if(!v.done)throw Error('exercise');
          if(p&&app.querySelector('[data-do="meet"],[data-do="outing"],[data-do="local-date"]'))throw Error('neighbour dating');
          if(game.coins>=90&&!game.bag.rings&&v.key==='shop'){fire('shop');fire('buy','[data-item="rings"]');fire('close')}
          if(v.id==='ola'){
            if(f.n<5){fire('meet');resolveStory()}
            else if(!f.outings.length){fire('outing');fire('plan-date');resolveStory()}
            else {fire('local-date');pick('date-choice',d%2)}
            if(app.querySelector('[data-do="ask-promise"]')){fire('ask-promise');fire('promise');fire('close')}
          }
          if(d!==game.day)throw Error('unexpected time advance');
          fire(game.stage==='result'?'leave':'end-day');
          if(game.day!==Math.min(d+1,364))throw Error('clock');
          if(d%7===0)await new Promise(r=>setTimeout(r,4));
        }
        return [game.day,game.stage,game.partner,game.friends.ola.dates,game.lessons.length];
      },(chunk+1)*28);
      console.log(snapshot);
      assert.deepEqual(errors,[]);
      if(chunk===5||chunk===10)await p.reload();
    }
    assert.equal(await p.evaluate(()=>game.stage),'ball');
    for(let n=0;n<3;n++)await click('ball-next');
    await shot('vows');
    const saved=await p.evaluate(()=>JSON.stringify(game));
    for(const choice of ['marry','engage','friends']){
      if(choice!=='marry')await p.evaluate(s=>{game=JSON.parse(s);redraw(false)},saved);
      await click('ball-next','[data-item="'+choice+'"]');
      await click('ball-next');await click('ball-next');
      await shot(choice);assert.equal(await p.evaluate(()=>game.stage),'ending');
      assert.equal(await p.evaluate(()=>game.scene.vow||'friends'),choice);
      await click('album');await click('postcard');await click('close');
    }
    await p.reload();assert.deepEqual(await p.evaluate(()=>[album.length,yearbooks.length,game.day,game.diary.length]),[3,3,364,364]);
    await click('yearbook');await shot('year-photos');await click('year-page',id('polish'));await shot('year-polish');await click('close');
    assert.deepEqual(errors,[]);console.log('Offline year, all three endings and autosaves passed');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

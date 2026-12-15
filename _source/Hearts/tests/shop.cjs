// Two profiles created with the published 6fd601f build. Witek is at the pool on Saturday.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const released=fs.readFileSync(path.join(__dirname,'fixtures/released-6fd601f.json'),'utf8');
const build=path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawPhone/index.html'));

async function run(engine){
  const b=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.setDefaultTimeout(7500);
    const site='http://127.0.0.1:58447/play/heart/';
    await p.route('**/*',route=>{
      const url=route.request().url();
      if(!url.startsWith(site))return route.abort();
      const f=url.slice(site.length);
      if(f==='index.html')return route.fulfill({path:build,contentType:'text/html'});
      if(/^media\/[a-f0-9]{24}\.(webp|mp3)$/.test(f))return route.fulfill({path:path.join(path.dirname(build),f)});
      return route.fulfill({body:'<title>Test</title>',contentType:'text/html'});
    });
    const tap=async(sel)=>{
      const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
      await p.locator(root+' '+sel).first().tap();
      assert.deepEqual(errors,[]);
    };
    const act=(a,id='')=>tap('[data-do="'+a+'"]'+(id?'[data-id="'+id+'"]':''));
    const tile=k=>tap('.packTile[data-item="'+k+'"]');
    const bag=()=>tap('header [data-do=inventory]');
    const choose=async n=>{await act('settings');await act('profiles');await tap('[data-do=profile-switch][data-n="'+n+'"]')};
    const layout=async()=>assert.ok(await p.evaluate(()=>sheet.open&&sheet.scrollWidth<=sheet.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1));
    await p.goto(site+'start');
    await p.evaluate(s=>localStorage.setItem('p4b.hearts.1',s),released);
    await p.goto(site+'index.html');
    assert.equal(await p.evaluate(()=>localStorage.getItem('p4b.hearts.1')),released);
    assert.deepEqual(await p.evaluate(()=>[profileNumber,game.me,game.day,game.visit.key]),[2,'witek',6,'pool']);
    const money=await p.evaluate(()=>game.coins);
    await bag();await tile('seeds');await act('bag-plant');
    assert.deepEqual(await p.evaluate(()=>[game.harvestDay,game.bag.seeds]),[8,0]);
    const delivery=async()=>{await bag();await tile('tea');await act('bag-errand');await layout()};
    await act('close');await delivery();
    const first=await p.evaluate(()=>errandTask(game,'tea').answer);
    const answer=n=>tap('[data-do=errand-answer][data-n="'+n+'"]');
    await answer((first+1)%3);await layout();
    assert.deepEqual(await p.evaluate(()=>[game.bag.tea,game.coins,game.day,game.visit.done]),[1,money,6,false]);
    await answer(first);
    await tap('.errand .term');await act('word-close');await act('close');
    await choose(1);
    assert.deepEqual(await p.evaluate(()=>[game.me,game.errands,game.harvestDay]),['alex',undefined,undefined]);
    await choose(2);await p.reload();await delivery();
    assert.equal(await p.locator('.errand').getAttribute('data-step'),'1');
    await answer(await p.evaluate(()=>errandTask(game,'tea').answer));
    assert.deepEqual(await p.evaluate(()=>[game.coins,game.bag.tea,game.day,game.errands.paid,game.bagMoment]),[money+9,0,6,'tea',undefined]);
    await p.reload();
    await tap('[data-do=daily][data-n="'+await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer))+'"]');
    assert.deepEqual(await p.evaluate(()=>[game.coins,game.bag.goggles,game.visit.gogglesBonus]),[money+18,1,3]);
    await act('afternoon');
    assert.ok(await p.evaluate(()=>orderItem(game,'tea')&&!errandTask(game,'tea')&&endDay(game)&&!foodCount(game,'tomato')&&!!errandTask(game,'tea')&&endDay(game)));
    assert.deepEqual(await p.evaluate(()=>[game.day,foodCount(game,'tomato'),foodCount(game,'carrot'),game.harvestDay]),[8,3,2,undefined]);
    await p.evaluate(()=>{redraw(false)});await p.reload();await bag();
    assert.match(await p.locator('.packReceipt').innerText(),/3 tomatoes/);
    await act('close');
    await p.evaluate(()=>{
      const check=(v,m)=>{if(!v)throw Error(m)};
      for(const k of Object.keys(ERRANDS)){
        const g=newGame('alex',0,321);g.bag[k]=2;
        for(let i=0;i<2;i++){
          const t=errandTask(g,k);
          check(t.step===i&&t.list.length===3&&t.list.every(l=>AUDIO[COACH+'|'+pl(l)]),'audio '+k);
          check(answerErrand(g,k,2,i,t.answer)===null&&answerErrand(g,k,1,i,4)===null,'invalid '+k);
          check(answerErrand(g,k,1,i,t.answer)===true,'answer '+k);
          check(answerErrand(g,k,1,i,t.answer)===null,'stale '+k);
        }
        check(g.bag[k]===1&&g.coins===20+GOODS[k][3]+5&&g.lessons.length===2,'payout '+k);
        check(!errandTask(g,k)&&g.stage==='town'&&g.day===1,'limit '+k);
        g.friends.ola.n=2;check(useTogether(g,k,'ola'),'share '+k);
      }
      const g=newGame('maja');g.bag.seeds=2;g.day=362;
      check(plantSeeds(g)&&!plantSeeds(g)&&endDay(g)&&endDay(g),'plant');
      check(!plantSeeds(g)&&g.bag.seeds===1&&foodCount(g,'carrot')===2,'final day');
      for(const record of [0,1,2]){
        const v=newGame('alex');v.bag.record=record;apartment(v).owned.vinyl=1;
        check(startEvening(v)&&startPastime(v,'vinyl'),'vinyl');
        const q=nightQuestion(v);
        check(!tryPastime(v,(q.answer+1)%3)&&v.coins===20,'no early bonus');
        check(tryPastime(v,q.answer)&&tryPastime(v,q.answer)===null,'vinyl replay');
        check(v.coins===(record?24:20)&&v.bag.record===record,'vinyl pay');
      }
    });
    for(const [w,h] of [[320,568],[844,390],[1280,760]]){
      await p.setViewportSize({width:w,height:h});
      for(const lang of ['en','de','tr','vi','zh']){
        await p.evaluate(lang=>{
          prefs.language=lang;prepareLanguage();game=newGame('alex');game.coins=250;enter(game,'florist');redraw(false);shop();
        },lang);
        await layout();
        await tap('[data-do=buy][data-item=roses]');await act('bag-view','bag');await layout();
        await act('bag-errand');await layout();
        await answer(await p.evaluate(()=>errandTask(game,'roses').answer));await layout();await act('close');
      }
    }
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'released profiles, 9 errands, retries, weekend, garden, goggles, vinyl and five languages passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

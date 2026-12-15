// Isolated profiles. Local runs intercept every request, including media.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const released=fs.readFileSync(path.join(__dirname,'fixtures/released-a0fe750.json'),'utf8');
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
    const buy=async k=>{await act('bag-view','shop');await tile(k);await act('bag-order')};
    const layout=async()=>{
      assert.ok(await p.evaluate(()=>sheet.open&&sheet.scrollWidth<=sheet.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1));
    };
    await p.goto(site+'start');
    await p.evaluate(s=>localStorage.setItem('p4b.hearts.1',s),released);
    await p.goto(site+'index.html');
    await bag();await layout();
    await buy('map');await buy('tea');
    assert.deepEqual(await p.evaluate(()=>[game.coins,game.bag.map,game.bag.tea,game.mapDeliveryDay]),[86,1,1,6]);
    await act('bag-use');await act('bag-pick','ola');
    await act('bag-use'); // change your mind
    assert.ok(await p.evaluate(()=>!game.bagMoment&&game.bag.tea===1));
    await act('bag-pick','ola');
    await act('bag-confirm');await layout();
    assert.deepEqual(await p.evaluate(()=>[game.bag.tea,game.bagMoment.delta,hearts(game.friends.ola),game.shift.task]),[0,1,3,1]);
    await p.reload();await bag();
    assert.equal(await p.locator('#sheet [data-do=bag-use]').count(),0);
    assert.ok(await p.evaluate(()=>!useTogether(game,'map','ola')&&game.bag.map===1&&game.coins===86));
    const oldMaja=JSON.parse(released).slots.maja;
    const updatedMaja=await p.evaluate(()=>slots.maja);
    for(const field of ['friends','pals']){
      for(const id of Object.keys(oldMaja[field]))assert.deepEqual(updatedMaja[field][id],oldMaja[field][id]);
      updatedMaja[field]=oldMaja[field];
    }
    assert.deepEqual(updatedMaja,oldMaja);
    await act('close');

    // Negative choice for a neighbour. All actions use the current slot only.
    await p.evaluate(()=>{
      game=newGame('maja',0,119);game.pals.zofia.n=2;game.coins=120;redraw(false);
    });
    await p.setViewportSize({width:320,height:568});
    await bag();await act('bag-view','shop');await layout();await tile('goggles');await layout();
    await tap('.packName .term');await act('word-close');await act('bag-order');
    await act('bag-use');await act('bag-pick','zofia');await layout();await act('bag-confirm');
    assert.deepEqual(await p.evaluate(()=>[game.bagMoment.delta,hearts(game.pals.zofia),game.bag.goggles,game.pals.zofia.gifts,game.stage,game.day]),[-1,3,0,0,'town',1]);
    await act('close');
    await p.evaluate(()=>{endDay(game);enter(game,'library');redraw(false)});
    await bag();await buy('book');await act('bag-book');
    await p.reload();
    assert.equal(await p.locator('#app [data-do=daily]').count(),2);
    assert.ok(await p.evaluate(()=>{const v=game.visit,d=drill(game);return !v.wrong.length&&v.usedHint&&d.list[v.bookHint]!==d.answer&&game.bag.book===1&&!readBook(game)}));
    const correct=await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer));
    await tap('[data-do=daily][data-n="'+correct+'"]');
    await bag();await buy('cake');await act('bag-use');await act('bag-pick','zofia');await act('bag-confirm');
    await act('bag-view','bag');await act('give');
    assert.ok(await p.evaluate(()=>game.visit.gifted==='book'&&game.bag.book===0&&game.bagMoment.day===2&&hearts(game.pals.zofia)===4));
    await act('close');
    await p.evaluate(()=>{endDay(game);startShift(game,'cafe');redraw(false)});
    await bag();await buy('bottle');await act('bag-water');await p.reload();
    assert.deepEqual(await p.evaluate(()=>{
      const g=game,before=g.coins;
      if(drinkWater(g))throw Error('Two water breaks');
      while(!g.shift.wage){for(const i of shiftTask(g).targets)tryWork(g,i);nextDuty(g)}
      redraw(false);return [g.shift.wage,g.coins-before,g.bag.bottle];
    }),[24,24,0]);
    assert.match(await p.locator('.payHeading').innerText(),/8 zł water bonus/);

    // Check both outcomes, contacts, display cleanup and voiced Polish for all pairs.
    assert.equal(await p.evaluate(()=>{
      let count=0;
      for(const id of Object.keys(CITIZENS)){
        const outcomes=new Set();
        for(const [k,[,line]] of Object.entries(TOGETHER)){
          const g=newGame(id==='alex'?'ola':'alex'),f=g.friends[id]||g.pals[id];
          g.bag[k]=1;
          if(useTogether(g,k,g.me)||useTogether(g,k,id))throw Error('Unknown contact');
          f.n=3;apartment(g).display={key:'gift-'+k};
          const before=hearts(f);
          if(!useTogether(g,k,id)||g.bag[k]||g.flat.display||!AUDIO[COACH+'|'+pl(line)])throw Error(id+' '+k);
          const change=hearts(f)-before;
          if(Math.abs(change)!==1||f.dating||f.gifts||f.gift||f.n!==3)throw Error('Incorrect effect');
          outcomes.add(change);count++;
        }
        if(outcomes.size!==2)throw Error('No taste differences for '+id);
      }
      const g=newGame('alex');g.coins=0;
      if(orderItem(g,'book')||orderItem(g,'unknown'))throw Error('Invalid order');
      g.coins=250;g.friends.ola.n=2;
      if(!orderItem(g,'rings')||orderItem(g,'rings')||useTogether(g,'rings','ola'))throw Error('Bands');
      g.stage='ending';
      if(orderItem(g,'tea'))throw Error('Finished story');
      return count;
    }),420);
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'backpack, released save, 420 reactions, gifts, delivery, quiz and work passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

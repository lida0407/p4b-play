// Isolated profiles. Local runs intercept every request, including media.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const released=fs.readFileSync(path.join(__dirname,'fixtures/released-d3bfc63.json'),'utf8');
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
    // Captured from published d3bfc63 (heart/index.html SHA-256 3f22e9804ac6…)
    // after two sports visits and a café, just after Alex cooked a meal.
    await p.goto(site+'start');
    await p.evaluate(s=>localStorage.setItem('p4b.hearts.1',s),released);
    await p.goto(site+'index.html');
    const load=()=>p.evaluate(()=>localStorage.getItem('p4b.hearts.1'));
    const stats=()=>p.evaluate(()=>{
      const s=buildProfile(game,game.me);
      return [s.extras,s.active,s.size,s.tone,game.bag.cake,game.day];
    });
    const checkWidth=async()=>{
      assert.ok(await p.evaluate(()=>sheet.open&&sheet.scrollWidth<=sheet.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1));
    };
    assert.deepEqual(await stats(),[0,2,0,0,1,4]);
    await act('me');await act('habits','alex');await checkWidth();
    assert.equal(await p.locator('.sketchPair svg').count(),2);
    await act('close');
    assert.equal(await load(),released);
    await act('extra-menu');await checkWidth();await act('close');
    assert.equal(await load(),released);
    await p.setViewportSize({width:320,height:568});
    await act('extra-menu');await checkWidth();
    await tap('.extraChoice .term');await act('word-close');
    await act('extra-eat','cake');await checkWidth();await act('habits','alex');await checkWidth();
    await p.reload();
    assert.deepEqual(await stats(),[1,2,0,0,0,4]);
    assert.ok(await p.evaluate(()=>!haveExtra(game,'seconds')&&!haveExtra(game,'map')&&game.bag.map===1));
    await act('sleep');
    assert.deepEqual(await stats(),[1,2,0,0,0,5]);
    // Older slots gain the later neighbours, with all earlier progress untouched.
    const maja=JSON.parse(released).slots.maja,defaults=require('./fixtures/released-6b9805d.json').slots.alex;
    for(const key of ['friends','pals'])for(const [id,entry]of Object.entries(defaults[key])){
      if(id!==maja.me)maja[key][id]??=entry;
    }
    assert.deepEqual(JSON.parse(await load()).slots.maja,maja);
    assert.ok(await p.evaluate(()=>game.diary[3].evening.helping==='cake'&&game.diary[3].evening.dish==='bread'));
    // Play six evenings with a guest. Two sports visits on one Saturday
    // are still a single active day. Normal food is never an extra.
    const results=await p.evaluate(()=>{
      const g=game=newGame('alex',0,119),stages=[];
      const must=(ok,step)=>{if(!ok)throw Error(step)};
      const exercise=place=>{
        must(enter(g,place),'enter');
        const d=drill(g);must(tryDaily(g,d.list.indexOf(d.answer)),'daily');
      };
      for(let n=1;n<=6;n++){
        exercise('gym');
        if(n===6){must(nextSlot(g),'afternoon');exercise('pool')}
        must(startEvening(g),'evening');
        g.partner='bruno';g.friends.bruno.home=true;must(inviteResident(g),'invite');
        must(beginMeal(g,'bread'),'dinner');
        must(!haveExtra(g,'seconds'),'early');
        for(let i=0;i<3;i++)must(prepareFood(g,mealQuestion(g).answer),'cook');
        must(finishMeal(g,'friendly'),'eat');
        must(buildProfile(g,g.me).extras===n-1,'plain dinner');
        const h=hearts(g.friends.bruno);
        must(haveExtra(g,'seconds')&&g.evening.joined,'share');
        must(!haveExtra(g,'seconds')&&hearts(g.friends.bruno)===h,'daily limit and hearts');
        const a=buildProfile(g,g.me),b=buildProfile(g,'bruno');
        stages.push([a.extras,a.active,a.size,a.tone,b.size,buildProfile(g,'ola').extras]);
        must(endDay(g),'sleep');
      }
      while(g.day<15)must(endDay(g),'rest');
      const fading=buildProfile(g,g.me);
      while(g.day<21)must(endDay(g),'rest');
      const reset=buildProfile(g,g.me);
      must(startEvening(g)&&startPastime(g,'tea')&&tryPastime(g,nightQuestion(g).answer),'solo evening');
      g.bag.honey=1;apartment(g).display={key:'gift-honey'};
      must(!haveExtra(g,'seconds')&&!haveExtra(g,'cake')&&haveExtra(g,'honey'),'snack');
      must(!g.flat.display&&g.bag.honey===0&&!g.evening.joined,'stock');
      must(endDay(g),'end');
      return {stages,fading:[fading.extras,fading.size],reset:[reset.extras,reset.active,reset.size,reset.tone]};
    });
    assert.deepEqual(results.stages,Array.from({length:6},(_,j)=>{
      const count=j+1,level=count>=6?2:count>=3?1:0;
      return [count,count,level,level,level,0];
    }));
    assert.deepEqual(results.fading,[5,1]);
    assert.deepEqual(results.reset,[0,0,0,0]);
    const checks=await p.evaluate(()=>{
      const g=game=newGame('ola');g.day=364;g.diary=Array(363).fill(null);
      startEvening(g);g.partner='alex';g.friends.alex.home=true;inviteResident(g);
      beginMeal(g,'bread');for(let i=0;i<3;i++)prepareFood(g,mealQuestion(g).answer);
      if(!finishMeal(g,'friendly')||!haveExtra(g,'seconds')||g.evening.joined||!endDay(g))throw Error('last night');
      if(buildProfile(g,'alex').extras||buildProfile(g,'ola').extras!==1)throw Error('guest declined');
      redraw(false);
      for(const id of Object.keys(CITIZENS)){
        habitsView(id);
        if(!AUDIO[id+'|'+pl(TASTE[id][3])]||sheet.scrollWidth>sheet.clientWidth+1||sheet.innerHTML.includes('undefined'))throw Error(id);
      }
      return Object.keys(CITIZENS).length;
    });
    assert.equal(checks,28);assert.deepEqual(errors,[]);
    console.log(engine.name(),'released dinner, profile, dictionary, 28 sketches, 14 days, guests, sports, night 364 and reload passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

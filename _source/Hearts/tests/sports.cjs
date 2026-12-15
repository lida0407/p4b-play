// Run against the phone build in a fresh offline browser.
const {chromium,webkit}=require('playwright');
const path=require('node:path');
const assert=require('node:assert/strict');

const file=path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawPhone/index.html'));

async function run(engine){
  const b=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.setDefaultTimeout(7500);
    const base='http://127.0.0.1:58447/play/heart/';
    await p.route('**/*',route=>{
      const url=route.request().url();
      if(!url.startsWith(base))return route.abort();
      const f=url.slice(base.length);
      if(f==='index.html')return route.fulfill({path:file,contentType:'text/html'});
      if(/^media\/[a-f0-9]{24}\.(webp|mp3)$/.test(f))return route.fulfill({path:path.join(path.dirname(file),f)});
      return route.abort();
    });
    await p.goto(base+'index.html');
    await p.waitForFunction(()=>!document.getElementById('startup'));
    const tap=async sel=>{
      const root=await p.evaluate(()=>sheet.open?'#sheet':'#app');
      await p.locator(root+' '+sel).first().tap();
      assert.deepEqual(errors,[]);
    };
    const artwork=await p.evaluate(async()=>{
      const seen=new Set();
      prefs.muted=true;prefs.motion=false;prefs.music=false;
      for(const id of IDS)for(const key of ['gym','pool']){
        game=newGame(id,0,124);enter(game,key);
        game.visit.id=IDS[(IDS.indexOf(id)+1)%IDS.length];
        redraw(false,{save:false});
        const visitors=Array.from(app.querySelectorAll('.visitors img')).map(i=>i.dataset.art);
        if(visitors.join()!==[id,game.visit.id].map(w=>w+'-'+key+'-front').join())throw Error(visitors);
        for(const view of ['front','back']){
          const k=id+'-'+key+'-'+view,img=new Image();img.src=ASSETS[k];await img.decode();
          if(img.naturalHeight<650)throw Error(k);
          seen.add(k);
        }
      }
      return seen.size;
    });
    assert.equal(artwork,56);
    for(const [width,height] of [[320,568],[390,844],[1280,800]]){
      await p.setViewportSize({width,height});
      for(const key of ['gym','pool']){
        await p.evaluate(k=>{game=newGame('roza',0,124);enter(game,k);redraw(false)},key);
        await tap('[data-do=sport-view]');
        await tap('[aria-label="Next character"]');
        assert.equal(await p.locator('.sportNames strong').textContent(),'Nika');
        await tap('[aria-label="Previous character"]');
        for(let i=0;i<3;i++){
          await tap('[data-do=sport-try][data-n="'+i+'"]');
          assert.ok(await p.evaluate(i=>game.visit.sport===i&&game.lessons.some(t=>t.line===CITY_LINES[game.visit.key][sportSessions[game.visit.key][i][1]]),i));
        }
        assert.ok(await p.evaluate(()=>sheet.scrollWidth<=sheet.clientWidth+2&&document.documentElement.scrollWidth<=innerWidth+2));
        await tap('[data-do=close]');
        await p.reload();
        await p.waitForFunction(()=>!document.getElementById('startup'));
        assert.deepEqual(await p.evaluate(()=>[game.me,game.visit.sport,game.visit.key,game.visit.done,game.day]),['roza',2,key,false,1]);
        await tap('[data-do=me]');
        await tap('[data-do=sport-view]');
        await tap('[data-item=pool]');
        assert.equal(await p.locator('.sportPair img').last().getAttribute('data-art'),'roza-pool-back');
        await tap('[data-do=close]');
      }
    }
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'56 sports views, visiting pairs, activities, wardrobe, reload and three screen sizes passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

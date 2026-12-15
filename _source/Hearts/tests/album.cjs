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
    const album=require('../expansion/album/manifest.json');
    const total=await p.evaluate(async manifest=>{
      Object.assign(prefs,{music:false,motion:false,muted:true,autoplay:false});
      const seen=new Set(),check=(ok,m)=>{if(!ok)throw Error(m)};
      for(const [id,row] of Object.entries(manifest)){
        const lead=!!CAST[id],g=newGame('alex',0,1);
        for(const section of ['portraits','scenes','map','seasonal']){
          for(const [pose,path] of Object.entries(row[section])){
            const k=section+'-'+id+'-'+pose;
            check(ASSETS[k],path);
            const im=new Image();im.src=ASSETS[k];await im.decode();seen.add(k);
            if(section==='portraits')check(portraitKey(id,pose)===k,k);
            if(section==='map')check(ASSETS[walkArt(id,{day:0,summer:1,ball:2}[pose])]===ASSETS[k],k);
            if(section==='seasonal')check(ASSETS[bodyArt(id,{winter:5,summer:1,ball:2}[pose])]===ASSETS[k],k);
          }
        }
        check(avatar(id).includes('portraits-'+id+'-neutral'),'avatar '+id);
        check(storyPack.portraitLine(id,EXTRA.lines[13],'thinking').includes(id+'-thinking'),'chat '+id);
        for(const [i,look] of [0,1,0,5].entries()){
          g.day=1+i*91;check(seasonalWear(g,id)===look,'season '+id);
          const fresh=newGame(id,0,3);fresh.day=g.day;
          if(lead)check(playerWearFor(fresh)===look,'auto outfit '+id);
        }
        if(lead){
          check(looks(id).length===6,'wardrobe '+id);
          check(ASSETS[bodyArt(id,3)]===ASSETS[id+'-gym-front']&&ASSETS[bodyArt(id,4)]===ASSETS[id+'-pool-front'],'sports');
          for(const [i,kind] of ['work','warsaw','after-hours'].entries())
            check(ASSETS['snap-'+id+i]===ASSETS['scenes-'+id+'-'+kind],kind);
          g.day=1;enter(g,'park');g.visit.id=id;g.visit.done=true;
          startMeeting(g,id);check(actors(g).includes(id+'-neutral'),'story start '+id);
          g.scene.step='response';g.scene.choice=1;
          check(actors(g).includes(id+'-blush'),'story response '+id);
          g.friends[id].dating=true;
          check(actors(g).includes(id+'-affectionate'),'dating '+id);
          g.stage='ball';g.scene={id,step:0};
          check(actors(g).includes('body-'+id+'2'),'ball '+id);
        }else check(ASSETS['snap-'+id]===ASSETS['scenes-'+id+'-work'],'pal '+id);
        game=g;
        profile(id);
        const shots=sheet.querySelectorAll('.storyThumb');
        check(shots.length===(lead?3:2),'photos '+id);
        for(const shot of shots){
          shot.click();const full=sheet.querySelector('.storyPrint');await full.decode();
          check(!full.hidden&&full.src.endsWith(ASSETS['scenes-'+id+'-'+shot.dataset.item]),'print '+id);
        }
        closeSheet();
      }
      return seen.size;
    },album);
    assert.equal(total,208);
    for(const [width,height] of [[320,568],[390,844],[1280,800]]){
      await p.setViewportSize({width,height});
      await p.evaluate(()=>{game=newGame('witek',1,12);redraw(false)});
      await tap('[data-do=me]');
      await tap('[data-do=change][data-n="5"]');
      await tap('.storyThumb[data-item=work]');
      assert.ok(await p.locator('.storyPrint').isVisible());
      assert.ok(await p.evaluate(()=>sheet.scrollWidth<=sheet.clientWidth+1));
      await tap('[data-do=close]');await p.reload();
      assert.deepEqual(await p.evaluate(()=>[game.me,game.wear,game.autoWear,game.day]),['witek',5,false,1]);
      await p.evaluate(()=>{enter(game,'pool');redraw(false)});
      await tap('[data-do=group-open]');await tap('[data-do=group-next]');
      assert.equal(await p.locator('.groupCurrent img').count(),1);
      assert.ok(await p.evaluate(()=>sheet.scrollWidth<=sheet.clientWidth+1));
      await tap('[data-do=close]');
    }
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'208 images, chapters, outfits, profile prints, maps, three layouts and saved winter outfit passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

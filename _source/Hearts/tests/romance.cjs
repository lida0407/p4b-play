// Isolated profiles. Local runs intercept every request, including media.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const released=fs.readFileSync(path.join(__dirname,'fixtures/released-56cccc1.json'),'utf8');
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
    // Synthetic save from the released 56cccc1 concert date, before memories existed.
    await p.goto(site+'start');
    await p.evaluate(s=>localStorage.setItem('p4b.hearts.1',s),released);
    await p.goto(site+'index.html');
    const load=()=>p.evaluate(()=>localStorage.getItem('p4b.hearts.1'));
    const illustrated=await p.evaluate(()=>Object.hasOwn(ASSETS,'romance-bruno-kasia-summer'));
    assert.equal(illustrated,process.argv.includes('--local-art'));
    const pack=illustrated?fs.readdirSync(path.join(__dirname,'../art'))
      .filter(f=>/^romance-[a-z0-9-]+\.webp$/.test(f)).map(f=>f.slice(0,-5)).sort():[];
    assert.deepEqual(await p.evaluate(()=>Object.keys(ASSETS).filter(k=>k.startsWith('romance-')).sort()),pack);
    assert.equal(await load(),released);
    await act('moment');
    await tap('[data-word="pocałuj"]');
    assert.match(await p.locator('#lookup').innerText(),/pocałować/);
    await act('word-close');
    await act('close');
    assert.equal(await load(),released);
    await act('moment');
    if(illustrated){
      await act('moment-zoom');
      assert.ok(await p.locator('.momentScene.zoom').count());
      await act('moment-zoom');
    }
    await tap('[data-do="moment-choose"][data-n="1"]');
    const chosen=await load();
    const before=JSON.parse(released).slots.bruno,after=JSON.parse(chosen).slots.bruno;
    assert.deepEqual(after.romance,{'kasia-summer':[92,1]});
    for(const [id,f] of Object.entries(before.friends))assert.deepEqual(after.friends[id],f);
    assert.equal(Object.keys(after.friends).length,13);
    for(const k of ['day','diary','festival','stage','coins','partner','bag'])assert.deepEqual(before[k],after[k]);
    assert.ok(after.lessons.length>before.lessons.length);
    assert.ok(chosen.length<900000);
    await p.reload();
    assert.equal(await p.locator('[data-do=moment]').count(),0);
    await act('relationships');await act('moment-album');await act('moment-replay');
    assert.match(await p.locator('.momentScene').innerText(),/Przytul mnie/);
    assert.equal(await p.locator('.momentScene img[data-art=romance-bruno-kasia-hug]').count(),Number(illustrated));
    assert.equal(await p.locator('[data-do=moment-choose]').count(),0);
    assert.equal(await load(),chosen);
    await act('close');
    const checks=await p.evaluate(art=>{
      const require=(v,msg)=>{if(!v)throw Error(msg)};
      const images=new Set(),pairs=new Set();
      let total=0;
      const checkArt=m=>{
        const pair=pairKey(m.me,m.id),pic=momentArt(m);
        if(m.kind==='summer'){
          const scene=m.choice===undefined?'summer':['kiss','hug','quiet'][m.choice];
          const key='romance-'+pair+'-'+scene;
          require(pic===(m.choice!==2&&Object.hasOwn(ASSETS,key)?key:''),'wrong summer scene '+key);
        }
        if(pic){
          require(art&&pic.startsWith('romance-'+pair+'-')&&m.choice!==2,pic);
          images.add(pic);
        }else{
          const view=momentPicture(m);
          const sprites=[...view.matchAll(/data-art="([^"]+)"/g)].slice(1).map(match=>match[1]);
          for(const [i,id] of [m.me,m.id].entries()){
            const key=CAST[id].arrival?bodyArt(id,m.kind==='summer'?1:m.kind==='winter'?5:0):id;
            require(sprites[i]?.startsWith(key),'wrong sprite for '+id);
          }
          for(const [,key] of view.matchAll(/data-art="([^"]+)"/g))require(Object.hasOwn(ASSETS,key),'missing '+key);
        }
      };
      for(const me of IDS)for(const id of IDS)if(me!==id){
        const g=newGame(me),f=g.friends[id];pairs.add(pairKey(me,id));
        Object.assign(f,{n:5,dating:true,dates:1});
        for(const [kind,day] of [['spring',5],['summer',92],['autumn',183],['winter',274],['home',280]]){
          g.day=day;g.stage='local';g.scene={step:1,id,key:'cafe'};
          if(kind==='summer'){require(!dateMoment(g),'first date');f.dates=2}
          if(kind==='autumn'){require(!dateMoment(g),'before partner');f.steady=true;g.partner=id}
          if(kind==='winter'){require(!dateMoment(g),'before love');f.love=true}
          if(kind==='home'){
            g.stage='evening';g.scene=null;g.evening={guest:id,step:'talk',recipe:3,flavour:'plain'};
            require(!dateMoment(g),'before date');
            const friendly=structuredClone(g);finishCocoa(friendly,'friendly');
            require(!dateMoment(friendly),'friendly evening');
            require(finishCocoa(g,'date'),'finish date');
          }
          const m=dateMoment(g);require(m?.kind===kind,kind+' '+me+' '+id);
          const script=romanceScript(me,id,kind);
          require(script.choices.length===3&&script.question.includes('|'),'dialogue');
          if(kind==='summer')require(script.choices[0][0]===KISS_ME&&script.choices[1][0]===HUG_ME,'summer replies');
          require(momentDetails(m).every(Boolean),'missing frame');checkArt(m);
          for(const i of [0,1,2]){
            const copy=structuredClone(g),saved=keepMoment(copy,m.token,i);
            require(saved&&saved.choice===i&&!keepMoment(copy,m.token,i),'choice twice');
            require(JSON.stringify(g.friends)===JSON.stringify(copy.friends)&&g.day===copy.day,'progress');
            checkArt(saved);total++;
          }
          require(!keepMoment(g,'stale',0)&&!keepMoment(g,m.token,3),'stale');
          require(keepMoment(g,m.token,0)&&!dateMoment(g),'duplicate');
          if(kind==='home')require(startLateTalk(g)&&replyLate(g,0)&&bedtimeReady(g),'late talk');
        }
        require(collectedMoments(g).length===5,'album');
        require(!readyForVows(g),'early vow');
        g.day=364;f.dates=8;f.home=true;g.stage='town';delete g.evening;
        require(endDay(g)&&g.stage==='ball'&&readyForVows(g),'ball');
        for(let i=0;i<6;i++)require(ballNext(g,'marry'),'vow');
        const books=[];require(archiveYear(books,g)===0&&books[0].ending==='marry'&&collectedMoments(books[0]).length===5,'year');
      }
      const g=newGame('alex');g.day=94;g.stage='festival';g.festival={id:'bruno',kind:'friend',step:'done'};
      Object.assign(g.friends.bruno,{dating:true,dates:2});
      require(!dateMoment(g),'friend festival');
      g.festival.kind='date';g.partner='ola';require(!dateMoment(g),'other partner');
      g.partner=null;g.festival.id=PAL_IDS[0];require(!dateMoment(g),'neighbour');
      g.festival.id='bruno';g.festival.step='choose';require(!dateMoment(g),'unfinished');
      g.romance={'bruno-summer':[92,17]};g.festival.step='done';require(dateMoment(g),'invalid memory');
      g.stage='result';delete g.festival;g.scene={date:true,id:'bruno'};require(dateMoment(g),'outing');
      return [total,pairs.size,[...images].sort()];
    },illustrated);
    // Standalone invitations are covered by phase8.cjs. None of their images
    // should be reached through a seasonal or legacy home choice.
    const extra=illustrated?require('../phase8/scenes.json').map(s=>s.art):[];
    assert.deepEqual(pack.filter(k=>extra.includes(k)),[...extra].sort());
    assert.deepEqual(checks,[2730,91,pack.filter(k=>!extra.includes(k))]);
    for(const [width,height] of [[320,568],[844,390],[1280,760]]){
      await p.setViewportSize({width,height});
      await p.evaluate(()=>{
        const g=game=newGame('maja');g.day=300;g.partner='ola';g.stage='evening';
        Object.assign(g.friends.ola,{dating:true,love:true,steady:true,n:5,dates:7});
        g.evening={guest:'ola',recipe:3,flavour:'plain',step:'talk',daytime:null};
        finishCocoa(g,'date');redraw(false);
      });
      await act('moment');
      assert.ok(await p.evaluate(()=>sheet.scrollWidth<=sheet.clientWidth+1));
      await tap('[data-do="moment-choose"][data-n="2"]');
      await act('moment-album');await act('moment-replay');
      assert.ok(await p.evaluate(()=>sheet.scrollWidth<=sheet.clientWidth+1));
      await act('close');
      assert.equal(await p.locator('[data-do=late-open]').count(),1);
      assert.equal(await p.locator('[data-do=sleep]').count(),1);
    }
    await p.evaluate(()=>{
      game.day=364;game.stage='ending';game.scene={id:'ola',vow:'engage',romance:true};
      const n=archiveYear(yearbooks,game);game=null;redraw(false);yearBookView(n);
    });
    const archive=await load();
    await act('moment-album');await act('moment-replay');
    assert.match(await p.locator('#modalHeading').innerText(),/Maja & Ola/);
    assert.equal(await load(),archive);
    assert.deepEqual(errors,[]);
    console.log(engine.name(),illustrated?'local illustrations':'public sprites','released concert, 2730 choices, all 182 roles, album, vows, home & late talk, phone and replay passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

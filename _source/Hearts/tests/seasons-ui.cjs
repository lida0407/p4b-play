const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const out=path.resolve(__dirname,'../../.qa/hearts/seasons');
fs.mkdirSync(out,{recursive:true});
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
(async()=>{
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:390,height:844},hasTouch:true});
    p.setDefaultTimeout(8000);
    const errors=[];
    p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack)});
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await p.goto(url);
    const load=async data=>{
      await p.evaluate(g=>{game=g;Object.assign(prefs,{music:false,motion:false,autoplay:false});storeGame()},data);
      await p.reload();
    };
    const screen=async(width,height)=>{
      await p.setViewportSize({width,height});
      await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
      await p.waitForTimeout(140);
    };
    const shot=async label=>{
      await p.evaluate(()=>Promise.all([...document.images].filter(el=>el.offsetWidth).map(el=>el.decode())));
      await p.evaluate(()=>document.fonts.ready);
      await p.screenshot({path:path.join(out,label+'.jpg'),quality:92,fullPage:true});
      if(await p.locator('.cityMap').count()){
        const map=await p.locator('.mapWindow').boundingBox();
        assert.ok(map.width>=270&&map.height>=175,label+' collapsed map '+JSON.stringify(map));
      }
      const sizing=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,
        ...[...document.querySelectorAll('dialog[open],.nightPanel,.homeAnswer,.modalBody,.festivalPanel')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className)]);
      assert.equal(sizing[0],sizing[1],label+' overflow');assert.equal(sizing.length,2,label+' '+sizing);
    };
    const click=async (action,extra='')=>{
      const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
      await p.locator(root+' [data-do="'+action+'"]'+extra).first().tap();
      assert.deepEqual(errors,[]);
    };
    const info=()=>p.evaluate(()=>[game.day,game.diary.length,game.stage,game.coins]);
    const id=key=>'[data-id="'+key+'"]';
    const num=n=>'[data-n="'+n+'"]';
    const setDay=day=>p.evaluate(day=>{
      game=newGame('alex',0,13);while(game.day<day)endDay(game);
      Object.assign(prefs,{music:false,motion:false,autoplay:false,plMap:false});redraw(false);
    },day);
    await load(require('./fixtures/phase4-season.json'));
    assert.deepEqual(await p.evaluate(()=>[game.flat.display.key,game.flat.owned.pot,game.evening.guest,game.study.exercise.cards[0].key]),['city',91,'ola','kawę']);
    await p.evaluate(()=>{const e=game.evening;if(!e.guest||e.guest!=='ola')throw Error('guest');});
    await screen(1366,800);
    for(const [season,day] of [['spring',1],['summer',92],['autumn',183],['winter',274]]){
      await setDay(day);
      await shot(season);
      assert.equal(await p.locator('.townPainting').getAttribute('data-art'),'city-'+season);
      const invalid=await p.evaluate(()=>{
        const list=Array.from(document.querySelectorAll('.landmark span'));
        return list.filter((a,i)=>{const r=a.getBoundingClientRect();return list.slice(i+1).some(b=>{const s=b.getBoundingClientRect();return r.left<s.right&&r.right>s.left&&r.top<s.bottom&&r.bottom>s.top})}).map(x=>x.textContent);
      });
      assert.deepEqual(invalid,[]);
    }
    await screen(1024,720);
    await p.evaluate(()=>{prefs.plMap=true;redraw(false)});
    await shot('polish-streets');
    await screen(1366,800);await setDay(1);
    // Follow the painted street graph to one of the bridges.
    await p.evaluate(()=>{prefs.motion=true;redraw(false);window.tracks=[];const hero=app.querySelector('.walker'),animate=hero.animate.bind(hero);
      hero.animate=(frames,options)=>{tracks.push(...frames);return animate(frames,options)};
    });
    await click('walk',num(12));await p.waitForSelector('.travelLine');await shot('crossing');await p.waitForFunction(()=>game.stage==='visit');
    assert.equal(await p.evaluate(()=>game.visit.key),'gym');
    assert.equal(await p.evaluate(()=>tracks.some(f=>f.left==='75.5%'&&f.top==='43.6%')||tracks.some(f=>f.left==='80.5%'&&f.top==='63%')),true);
    await setDay(1);await screen(390,844);await shot('phone');await click('map-scale');await shot('overview');await click('map-scale');
    await click('season-board');await shot('events');await click('season-info',id('garden'));await shot('invites');
    await click('season-go',id('garden')+'[data-item=solo]');await shot('garden');await click('season-reply',id('1'));
    await click('season-listen');
    assert.equal(await p.locator('.festivalPanel .homeLine small').count(),0);
    await shot('listen');await p.locator('.festivalPanel .term').first().tap();await click('word-close');
    await click('season-guess',num(2));await p.reload();
    assert.deepEqual(await p.evaluate(()=>[game.festival.usedHint,game.festival.wrong]),[true,[2]]);
    await click('season-hint');await shot('challenge');await click('season-guess',num(1));await click('season-finish');
    await p.reload();await shot('garden-result');await click('start-evening');await click('sleep');
    assert.deepEqual(await info(),[2,1,'town',20]);await click('season-board');await click('season-photo',id('garden'));await click('hang',id('event-garden'));await click('close');
    await p.reload();assert.equal(await p.evaluate(()=>game.flat.display.art),'park-spring');
    await screen(320,680);await shot('phone-mini');await click('directory');await shot('directory');await click('close');
    await click('me');await click('change',num(4));await click('close');await p.reload();
    assert.equal(await p.locator('.walker img').getAttribute('data-art'),'walk-alex4');
    await click('me');await click('season-wear');await click('close');
    assert.equal(await p.locator('.walker img').getAttribute('data-art'),'walk-alex5');
    await screen(1366,800);await setDay(124);
    await p.evaluate(()=>{game.friends.ola.n=5;game.friends.ola.dating=true;game.friends.ola.dates=1;game.pals.iga.n=1;redraw(false)});
    await click('season-board');await click('season-info',id('concert'));await shot('concert-card');
    await click('season-go','[data-item=date]');await shot('concert');await click('season-reply',id(0));await click('season-finish');
    await click('ask-promise');await shot('exclusive');await click('promise',num(1));await click('close');
    await click('start-evening');await p.reload();assert.deepEqual(await p.evaluate(()=>[game.partner,game.evening.dated,game.friends.ola.decisions.steady,game.friends.ola.dates]),['ola',true,1,2]);
    await click('sleep');assert.equal(await p.evaluate(()=>game.diary.at(-1).festival),'concert');
    await setDay(222);await p.evaluate(()=>{game.pals.ewa.n=1;redraw(false)});
    await click('season-board');await click('season-info',id('film'));await click('season-go','[data-item=friend]');
    await shot('film');await click('season-reply',id('0'));await click('season-listen');
    await screen(320,680);await shot('long-mini');await click('season-finish');await click('end-day');
    assert.equal(await p.evaluate(()=>game.pals.ewa.festivals),1);
    await screen(390,844);await setDay(364);await p.evaluate(()=>{
      Object.assign(game.friends.ola,{n:5,dating:true,steady:true,love:true,decisions:{steady:1,love:0},dates:7});game.partner='ola';redraw(false);
    });
    await click('season-board');await click('season-info',id('rehearsal'));await click('season-go','[data-item=date]');
    await click('season-reply',id(1));await click('season-finish');await click('ask-promise');await shot('home-choice');await click('promise',num(1));await click('close');
    await click('end-day');await click('ball-next');await shot('echo');await click('ball-next');await click('ball-next');
    await click('ball-next','[data-item="engage"]');await click('ball-next');await click('ball-next');await p.reload();
    assert.deepEqual(await p.evaluate(()=>[game.stage,game.scene.vow,game.friends.ola.dates]),['ending','engage',8]);
    await shot('engaged');await click('yearbook');await shot('yearbook');await click('year-page',id('replay'));await shot('replay');
    assert.deepEqual(errors,[]);
    console.log('Offline maps, events, B1 reload, apartment, weather, last-day proposal and album passed');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

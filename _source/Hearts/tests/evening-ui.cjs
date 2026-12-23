const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const fixture=require('./fixtures/pre-evening.json');
const out=path.resolve(__dirname,'../../.qa/hearts/phase1');
fs.mkdirSync(out,{recursive:true});
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
(async()=>{
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:390,height:844},hasTouch:true});
    p.setDefaultTimeout(5800);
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
      const sizing=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,
        ...[...document.querySelectorAll('dialog[open],.nightPanel,.homeAnswer')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className)]);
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
    const cookStep=async()=>click('cook-pick',num(await p.evaluate(()=>recipeTask(game).target)));
    const home=async()=>{await click('rest');await click('start-evening')};
    // An actual pre-evening slot, one completed visit and a new day.
    await load(fixture.town);await shot('day2');
    await click('work-board');await click('start-work',id('cafe'));
    assert.equal(await p.evaluate(()=>shiftTask(game).line),fixture.paid.shift.report[0].line);
    for(let i=0;i<4;i++){
      for(const x of await p.evaluate(()=>shiftTask(game).targets))await click('work-pick',num(x));
      await click('next-task');
    }
    await shot('shift-pay');await click('start-evening');
    await shot('kitchen-mobile');await screen(1366,800);await shot('kitchen');
    assert.deepEqual(await info(),[2,1,'evening',46]);
    await screen(390,844);await click('phone');await shot('phone');
    await p.locator('#sheet .bubbles [data-word="czas"]').tap();
    assert.equal(await p.locator('#wordTitle').innerText(),'czas');await click('save-term');await click('word-close');
    await p.locator('.textChoices .homeAnswer [data-word="wpadnij"]').tap();await shot('text-word');
    await click('word-close');assert.equal(await p.evaluate(()=>game.evening.reply),null);
    await click('phrase','[data-slow]');await p.waitForFunction(()=>speech.currentTime>0&&!speech.paused);
    // Phone media uses a relative URL. The standalone game embeds a data URL.
    assert.ok(await p.evaluate(()=>speech.src===new URL(AUDIO['ola|Masz dziś czas?'],document.baseURI).href&&speech.playbackRate===.7));
    await click('text-back',id('invite'));await shot('sent');
    await p.reload();assert.equal(await p.evaluate(()=>game.evening.guest),'ola');
    await click('phone');assert.equal(await p.locator('#sheet .outgoing').count(),1);
    await click('cook-start');await shot('milk-mobile');await screen(1366,800);await shot('milk');
    await click('cook-pick',num(2));await click('cook-hint');await p.reload();
    assert.deepEqual(await p.evaluate(()=>game.evening.wrong),[2]);
    await cookStep();await shot('cocoa');await screen(390,844);await shot('cocoa-mobile');
    await p.locator('.kitchenPicks [data-word="kakao"]').tap();
    await click('word-close');assert.equal(await p.evaluate(()=>game.evening.recipe),1);
    await cookStep();await shot('whisk-mobile');await p.reload();await cookStep();
    await shot('sugar-mobile');await screen(1366,800);await shot('sugar');
    await click('flavour',id('plain'));await shot('talk');
    assert.equal(await p.locator('[data-do="evening-talk"][data-id="date"]').count(),0);
    await click('evening-talk',id('friendly'));await shot('night');
    await p.reload();await click('sleep');assert.deepEqual(await info(),[3,2,'town',46]);
    await shot('morning');await screen(390,844);await shot('morning-mobile');
    await click('phone');await shot('morning-text');
    assert.ok((await p.locator('.handset').innerText()).includes('bez cukru'));
    await click('close');await click('calendar');await shot('calendar');await click('close');
    // Day 3 solo, day 4 postponement, day 5 the reminder and a refusal.
    await home();await click('cook-start');for(let i=0;i<3;i++)await cookStep();
    await click('flavour',id('sweet'));await click('sleep');
    await home();await click('phone');await click('text-back',id('later'));await click('close');await click('sleep');
    await p.reload();assert.equal(await p.evaluate(()=>messageToday(game).cue),'again');
    await home();await click('phone');await shot('tomorrow');await click('text-back',id('pass'));await click('close');await click('sleep');
    // Day 6 rest, day 7 fast visit, day 8 ignore an invitation. No extra days.
    await click('rest');await click('end-day');
    await click('walk',num(5));await click('daily',num(await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer))));
    await click('end-day');await home();await click('sleep');
    assert.deepEqual(await info(),[9,8,'town',52]);
    const diary=await p.evaluate(()=>game.diary.slice(1));
    assert.deepEqual(diary.map(e=>e?.evening?.reply||null),['invite',null,'later','pass',null,null,null]);
    assert.equal(diary[0].wage,16);assert.equal(diary[0].evening.guest,'ola');assert.equal(diary[1].evening.recipe,'cocoa');
    assert.equal(await p.evaluate(()=>game.savedWords[0].key),'czas');
    // The final evening: one date, no tomorrow, then all the way to the ball.
    const save=JSON.parse(JSON.stringify(fixture.final));
    save.partner='ola';Object.assign(save.friends.ola,{dates:7,n:5,dating:true,steady:true,love:true,home:true});
    await load(save);await screen(360,780);await home();await click('phone');
    assert.equal(await p.locator('[data-do="text-back"][data-id="later"]').count(),0);
    await click('text-back',id('invite'));await click('cook-start');
    for(let i=0;i<3;i++)await cookStep();
    await click('flavour',id('sweet'));await shot('date-choice');await click('evening-talk',id('date'));
    await p.reload();await shot('date');await click('sleep');
    assert.deepEqual(await info(),[364,364,'ball',46]);assert.equal(await p.evaluate(()=>game.friends.ola.dates),8);
    for(let i=0;i<3;i++)await click('ball-next');
    await click('ball-next','[data-item="engage"]');await click('ball-next');await click('ball-next');
    assert.equal(await p.evaluate(()=>game.stage),'ending');
    // Fresh solo game with no previous contacts, then a completed neighbour story.
    await screen(320,670);await p.evaluate(()=>{game=newGame('maja');redraw(false)});
    await click('phone');await click('close');await click('walk',num(0));await shot('apartment-menu');
    await click('start-evening');await shot('alone-small');await click('cook-start');
    for(let i=0;i<3;i++)await cookStep();
    await click('flavour',id('plain'));await click('sleep');await shot('solo-map');
    await p.evaluate(()=>{game.pals.zofia.n=4;redraw(false)});
    await home();await click('phone');await shot('zofia');await click('text-back',id('formal'));await click('cook-start');
    for(let i=0;i<3;i++)await cookStep();
    await click('flavour',id('plain'));await shot('friend-only');await click('evening-talk',id('polite'));await click('sleep');
    assert.equal(await p.evaluate(()=>game.diary[1].evening.date),false);
    assert.deepEqual(errors,[]);
    console.log('Offline controls passed · 7 consecutive rounds, messages, words, voice, old slots, mid-evening restores, date 8, day 364, solo and friend-only nights');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

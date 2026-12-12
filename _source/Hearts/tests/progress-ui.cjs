const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const fixture=require('./fixtures/pre-evening.json');
const out=path.resolve(__dirname,'../../.qa/hearts/progress');
fs.mkdirSync(out,{recursive:true});
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
(async()=>{
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:390,height:844},hasTouch:true});
    p.setDefaultTimeout(9500);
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
        ...[...document.querySelectorAll('dialog[open],.nightPanel,.homeAnswer,.studyQuestion,.modalBody,.planTeaser,.pathRow')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className)]);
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
    const home=async()=>{await click('rest');await click('start-evening')};
    const phone=async()=>{await home();await click('phone')};
    const sleep=async()=>click('sleep');
    const reply=key=>click('plan-answer',id(key));
    const lesson=async()=>{await click('journal');await click('study')};
    const target=async()=>click('study-answer',num(await p.evaluate(()=>currentCard().target)));
    const build=async(from=0)=>{
      const length=await p.evaluate(()=>pl(currentCard().line).split(' ').length);
      for(let j=from;j<length;j++)await click('study-answer',num(j));
    };
    // Snapshot captured after one cooking step in the released Phase 1 HTML.
    await load(require('./fixtures/phase1-kitchen.json'));
    assert.equal(await p.evaluate(()=>game.evening.recipe),1);
    await click('journal');
    assert.ok(await p.evaluate(()=>sheet.innerText.includes('Earlier practice · 3/3')));
    await click('close');
    for(let i=1;i<3;i++)await click('cook-pick',num(await p.evaluate(()=>recipeTask(game).target)));
    await click('flavour',id('plain'));await click('evening-talk',id('friendly'));await sleep();
    assert.deepEqual(await info(),[3,2,'town',46]);
    assert.deepEqual(await p.evaluate(()=>[game.diary[1].evening.guest,game.diary[1].wage]),['ola',16]);
    // A previous slot should keep its diary, words and income.
    await load(fixture.town);await lesson();await shot('journal-mobile');
    await click('course',num(1));await shot('course');
    await click('lesson',id('kawę')+num(0));await shot('listen-mobile');
    await click('study-hint');await p.locator('#sheet .lineHead [data-word="kawę"]').tap();
    assert.ok(await p.locator('#lookup .wordRelatives [data-word="kawa"]').count());
    await click('save-term');await shot('forms');await click('word-close');await target();
    assert.equal(await p.evaluate(()=>currentCard().outcome),'With help');
    await click('study-forward');await click('lesson',id('kawę')+'[data-hard]');
    await click('study-answer',num(0));await shot('build');
    await p.reload();await lesson();await click('resume-exercise');
    assert.deepEqual(await p.evaluate(()=>currentCard().built),[0]);await build(1);
    await click('study-forward');await click('study');
    await click('course',num(2));await click('lesson',id('osiem')+num(1));
    await shot('budget');await target();await click('study-forward');await click('close');
    assert.deepEqual(await info(),[2,1,'town',fixture.town.coins]);
    // Same-day dictionary use can never mark a word as mastered.
    await p.evaluate(()=>{prefs.muted=true;redraw(false)});
    for(let i=0;i<3;i++){
      await click('dictionary');await click('my-words');await click('review-words');
      await p.locator('#sheet [data-word="kawę"]').first().tap();await click('word-close');
      await click('review-guess',num(await p.evaluate(()=>review.list.indexOf(review.items[0].line))));
      await click('close');
    }
    assert.deepEqual(await p.evaluate(()=>[game.savedWords[0].rank,game.savedWords[0].memory.level,recallLabel(game.savedWords[0])]),[0,0,'With help']);
    await p.evaluate(()=>{
      game=newGame('alex');learn(game,COACH,KITCHEN.steps[0]);redraw(false);
    });
    for(let i=0;i<3;i++){
      await click('journal');await click('review');
      await p.locator('#sheet [data-word="mleko"]').first().tap();await click('word-close');
      await click('review-guess',num(await p.evaluate(()=>review.list.indexOf(review.items[0].line))));
      await click('close');
    }
    await click('journal');await shot('assisted');
    assert.deepEqual(await p.evaluate(()=>[game.study.weeks[1].helped,game.study.weeks[1].hits,
      game.lessons[0].rank,recallLabel(game.lessons[0])]),[3,0,0,'With help']);
    await click('close');
    // Play a cafe shift, rest two days and use coffee in the kitchen.
    await p.evaluate(()=>{game=newGame('maja',0,0);prefs.muted=false;redraw(false)});
    await click('work-board');await click('start-work',id('cafe'));
    for(let task=0;task<4;task++){
      for(const i of await p.evaluate(()=>shiftTask(game).targets))await click('work-pick',num(i));
      await click('next-task');
    }
    await click('end-day');
    for(let j=0;j<2;j++){await click('rest');await click('end-day')}
    await lesson();await click('daily-review');
    assert.equal(await p.evaluate(()=>currentCard().key),'kawę');
    assert.equal(await p.locator('#sheet .lineHead .term').count(),0);
    await click('phrase');await p.waitForFunction(()=>speech.currentTime>0);
    assert.ok(await p.evaluate(()=>speech.src===AUDIO['guide|Masz ochotę na kawę?']));
    await target();await shot('transfer');
    assert.equal(await p.evaluate(()=>currentCard().outcome),'New setting');
    await click('study-forward');await p.reload();await lesson();
    await screen(1366,800);await shot('journal');await click('daily-review');
    assert.equal(await p.evaluate(()=>currentSession().i),1);
    await p.evaluate(()=>prefs.muted=true);
    for(let j=1;j<5;j++){
      if(await p.evaluate(()=>currentCard().kind==='build'))await build();
      else await target();
      await click('study-forward');
    }
    await click('close');assert.deepEqual(await info(),[4,3,'town',36]);
    // Play all three chapters and make a deliberate choice after a reload.
    const setup=async(id,n=5)=>p.evaluate(({id,n})=>{
      game=newGame('alex',0,119);
      if(game.friends[id])Object.assign(game.friends[id],{n,dating:n===5,route:1});
      else game.pals[id].n=1;
      Object.assign(prefs,{motion:false,music:false,muted:false,autoplay:false});
      redraw(false);
    },{id,n});
    await setup('ola');
    // Start the preview on a week where a couple could already be dating.
    await p.evaluate(()=>{while(game.day<57)endDay(game);redraw(false)});
    await phone();await shot('invitation');
    await click('join-plan');await shot('opening');
    await screen(390,844);await shot('opening-mobile');
    await p.locator('.planPanel [data-word]').first().tap();await click('word-close');
    await click('phone');await click('close');await reply('help');await p.reload();
    await sleep();await click('phone');
    assert.ok(await p.evaluate(()=>sheet.innerText.includes(pl(THREADS.ola.echo[1]))));
    await click('close');await home();await sleep();
    await phone();await click('join-plan');await shot('conflict-mobile');
    await reply('sorry');await sleep();await home();await sleep();
    await phone();await click('join-plan');await shot('return-mobile');
    await screen(1366,800);await shot('return');
    await reply('1');await p.reload();await shot('friends-date');await reply('date');
    await shot('date-night');await p.reload();await sleep();
    assert.deepEqual(await p.evaluate(()=>[game.friends.ola.dates,game.diary.length,game.threads.ola.history.length]),[1,61,3]);
    await click('phone');await shot('next-message');
    assert.ok(await p.evaluate(()=>sheet.innerText.includes(pl(AFTER.ola[1]))));
    await click('scrapbook');await shot('album');await click('photo');await shot('replay');await click('close');
    await screen(320,680);await setup('iga');await phone();await shot('project-phone');
    await click('join-plan');await shot('project-mini');await reply('0');await sleep();
    assert.equal(await p.locator('.landmark .projectStar').count(),1);
    await screen(1366,800);await shot('new-landmark');
    await click('walk',num(7));await p.waitForFunction(()=>game.stage==='visit');
    await click('scrapbook');await shot('project');await click('close');
    await setup('bruno',1);await phone();await click('join-plan');await reply('later');await shot('outing');
    await reply('0');await reply('friends');await sleep();
    assert.equal(await p.evaluate(()=>game.friends.bruno.dates),0);
    await screen(320,680);await lesson();await shot('journal-mini');
    await click('course',num(3));await shot('course-mini');
    await click('lesson',id('później')+'[data-hard]');await shot('build-mini');
    await p.locator('#sheet [data-do="tile-info"]').first().focus();await p.keyboard.press('Enter');
    assert.ok(await p.evaluate(()=>lookup.open));await p.keyboard.press('Escape');
    await build();await shot('review-mini');
    assert.deepEqual(errors,[]);
    console.log('Offline journal, word help, keyboard, paid work, review reload, three chapters, next-morning reply, album, project and outing passed');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

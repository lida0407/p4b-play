const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const fixture=require('./fixtures/pre-evening.json');
const out=path.resolve(__dirname,'../../.qa/hearts/home');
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
      const sizing=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,
        ...[...document.querySelectorAll('dialog[open],.nightPanel,.homeAnswer,.flatMain,.flatSide,.homeWorld,.modalBody,.jobOption,.furnRow,.prepChoices')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className)]);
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
    const mealPick=async()=>click('food-answer',num(await p.evaluate(()=>mealQuestion(game).answer)));
    const shift=async(key)=>{
      await click('work-board');await click('start-work',id(key));
      for(let j=0;j<4;j++){
        for(const n of await p.evaluate(()=>shiftTask(game).targets))await click('work-pick',num(n));
        await click('next-task');
      }
    };
    // A real Phase 3 save captured in the middle of Ola’s story.
    await load(require('./fixtures/phase3-evening.json'));
    await click('plan-answer',id('sorry'));await click('sleep');
    await click('rest');await click('display');await click('hang',id('photo-1'));await p.reload();
    assert.deepEqual(await p.evaluate(()=>[game.flat.display.art,game.threads.ola.step,game.day]),['snap-ola0',2,4]);
    // Finish a shift, spend some of its pay, make a dinner for two.
    await load(fixture.town);await click('rest');await shot('first-room');await click('close');
    await shift('cafe');await click('start-evening');await shot('evening');
    await click('flat');await click('furniture');await click('buy-decor',id('pot'));
    await shot('shop-mobile');await p.reload();
    assert.deepEqual(await info(),[2,1,'evening',38]);
    await click('flat');assert.equal(await p.locator('.placed.pot').count(),1);
    await click('dresser');await click('dress-home',num(5));await shot('outfits');
    await click('flat');await click('display');await click('hang',id('city'));
    await click('flat');await click('menu');await shot('menu');await click('groceries');
    await click('buy-food',id('apple'));await shot('groceries');await click('menu');await click('recipe-card',id('cakes'));
    await click('buy-batch',id('cakes'));await shot('delivery');await p.reload();
    assert.deepEqual(await info(),[2,1,'evening',29]);
    assert.deepEqual(await p.evaluate(()=>[game.wear,game.flat.stock.apple,game.flat.stock.flour]),[5,2,1]);
    await click('phone');await click('text-back',id('supper'));await click('menu');await click('recipe-card',id('cakes'));
    await click('begin-meal',id('cakes'));await shot('dinner-mobile');
    await click('food-help');await p.locator('.nightPanel .homeLine [data-word]').first().tap();await click('word-close');
    await click('food-answer',num(await p.evaluate(()=>(mealQuestion(game).answer+1)%3)));
    await p.reload();assert.equal(await p.evaluate(()=>game.evening.meal.wrong.length),1);
    await mealPick();await screen(1366,800);await shot('cooking');await mealPick();await mealPick();await shot('serve');
    await click('share-food',id('friendly'));await shot('favourite');await p.reload();
    assert.ok(await p.evaluate(()=>game.evening.meal.favourite&&game.evening.meal.room.line===TASTE.ola[2]));
    assert.deepEqual(await p.evaluate(()=>[game.flat.stock.apple,game.flat.stock.flour,game.flat.cooked.cakes]),[0,0,1]);
    await click('sleep');await click('phone');await shot('thanks');
    assert.equal(await p.evaluate(()=>messageToday(game).recap), 'Racuchy były świetne!|The fritters were great!');
    await click('close');await click('calendar');await shot('calendar');await click('close');
    assert.deepEqual(await info(),[3,2,'town',29]);
    // Practice, look up a word, restore an interview and display a certificate.
    await screen(390,844);await click('work-board');await shot('work');await click('careers');await shot('careers');
    await click('application',id('florist'));await shot('apply');
    assert.equal(await p.locator('.jobForm .homeLine small').count(),0);
    await p.locator('.jobOption .term').first().tap();await click('word-close');
    assert.ok(await p.evaluate(()=>game.applications.florist.usedHint&&!game.applications.florist.solved));
    for(let i=0;i<4;i++){
      if(i===2){
        await p.reload();await click('work-board');await click('careers');await click('application',id('florist'));
        assert.equal(await p.evaluate(()=>game.applications.florist.step),2);
        await shot('interview');await click('job-hint');await click('job-hint');
      }
      const n=await p.evaluate(()=>jobQuestion(game,'florist').answer);
      if(i===0)await click('submit-field',num((n+1)%4));
      await click('submit-field',num(n));await click('next-field');
    }
    await shot('badge');await click('display');await click('hang',id('job-florist'));await click('close');
    assert.deepEqual(await info(),[3,2,'town',29]);
    await p.evaluate(()=>{
      for(let i=0;i<3;i++){startShift(game,'florist');while(!game.shift.wage){
        for(const n of shiftTask(game).targets)tryWork(game,n);nextDuty(game)
      }endDay(game)}redraw(false)
    });
    await shift('florist');await shot('promoted');await click('special');await shot('task');
    assert.equal(await p.locator('.specialTask .homeLine small').count(),0);
    await click('job-hint');assert.ok(await p.locator('.specialTask .homeLine small').count());await click('job-hint');
    const correct=await p.evaluate(()=>specialQuestion(game).answer);
    await click('special-pick',num((correct+1)%3));await p.reload();await click('special');
    await click('special-pick',num(correct));await shot('extra');await click('close');await p.reload();
    assert.equal(await p.locator('[data-do="special"]').count(),0);
    assert.deepEqual(await info(),[6,5,'work',99]);await click('end-day');
    assert.equal(await p.evaluate(()=>game.diary[5].special),3);
    // A mature game with a partner, gifts, and an album photo.
    await p.evaluate(()=>{
      game=newGame('alex',5,119);Object.assign(game.friends.ola,{n:5,dating:true,steady:true,love:true,home:true,dates:7});
      game.partner='ola';game.coins=610;game.bag.tea=1;
      while(game.day<277)endDay(game);
      startEvening(game);startPlan(game);choosePlan(game,'listen');endDay(game);
      for(const k of Object.keys(FURNITURE))buyDecor(game,k);
      redraw(false);
    });
    await screen(1366,800);await click('rest');await click('display');await click('hang',id('photo-277'));
    await click('flat');await click('shared');await click('choose-print',id('river'));await shot('print');
    await click('flat');await shot('apartment');await click('furniture');await shot('furnishings');
    await click('toggle-decor',id('table'));await p.reload();await click('rest');
    assert.equal(await p.locator('.placed.table').count(),0);
    await click('furniture');await click('toggle-decor',id('table'));await click('flat');
    await screen(390,844);await shot('shared-mobile');await screen(320,680);await shot('room-mini');
    await click('start-evening');await click('resident');await shot('couple');
    await click('recipe-card',id('bread'));await click('begin-meal',id('bread'));
    for(let i=0;i<3;i++)await mealPick();
    await shot('table-mini');await click('share-food',id('date'));await p.reload();await shot('night-mini');
    assert.equal(await p.evaluate(()=>game.friends.ola.dates),8);
    await click('sleep');assert.equal(await p.evaluate(()=>game.diary[277].evening.resident),true);
    await click('work-board');await click('careers');await click('application',id('bakery'));await shot('apply-mini');await click('close');
    await p.evaluate(()=>{game=newGame('bruno');game.coins=0;redraw(false)});
    await click('rest');await click('menu');await click('recipe-card',id('pierogi'));
    assert.equal(await p.locator('[data-do="buy-batch"]').isDisabled(),true);
    await click('recipe-card',id('bread'));await click('recipe-evening');await click('begin-meal',id('bread'));
    for(let i=0;i<3;i++)await mealPick();await click('sleep');assert.deepEqual(await info(),[2,1,'town',0]);
    assert.deepEqual(errors,[]);
    console.log('Offline apartment, wardrobe, grocery delivery, cooking, ingredient reload, invitation, housemate, interview and specialist pay passed');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

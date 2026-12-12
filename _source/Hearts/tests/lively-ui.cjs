// Real buttons, a new isolated player, and reloading during both slots and at night.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const {pathToFileURL}=require('node:url');
const out=path.resolve(__dirname,'../../.qa/hearts/lively');
const ios=process.argv.includes('--webkit');
const file=process.argv.slice(2).find(a=>!a.startsWith('--'))||path.resolve(__dirname,'../../outputs/HeartsInWarsawYear.html');
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const b=ios?await webkit.launch():await chromium.launch({executablePath:process.env.CHROME||undefined});
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1});
  p.setDefaultTimeout(11000);
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  await p.route(/^https?:/,r=>r.abort());
  const go=async(action,other='')=>{
    const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
    await p.locator(root+' [data-do="'+action+'"]'+other).first().tap();
  };
  const id=k=>'[data-id="'+k+'"]',num=n=>'[data-n="'+n+'"]';
  let count=0;
  async function check(label,snapshot=true){
    await p.evaluate(async()=>{
      await document.fonts.ready;
      await Promise.all([...document.images].filter(el=>el.offsetWidth&&el.src).map(el=>el.decode()));
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    });
    const data=await p.evaluate(()=>{
      const view=sheet.open?sheet:app,issues=[],w=innerWidth;
      if(document.documentElement.scrollWidth>w+1)issues.push('page scroll '+document.documentElement.scrollWidth+'/'+w);
      for(const el of view.querySelectorAll('.nightPick,.nightTiles,.nightProduct,.nightActions,.stayCard,.quickReply,.nightOptions,.shortChat,.nightPanel,.nightResult,.nextSlot,.nightWord,.nightStart,.atStake,.lateBtn,.sleepBtn')){
        const box=el.getBoundingClientRect();
        if(!box.width)continue;
        if(box.left< -2||box.right>w+2||el.scrollWidth>el.clientWidth+3)issues.push(el.className+' '+[box.left,box.right,el.scrollWidth,el.clientWidth]);
      }
      return {issues,w};
    });
    if(snapshot&&!ios)await p.screenshot({path:path.join(out,'s'+data.w+'-'+label+'.jpg'),quality:90});
    assert.deepEqual(data.issues,[],data.w+' '+label+' '+data.issues);count++;
  }
  try{
    await p.goto(pathToFileURL(path.resolve(file)).href);
    await p.evaluate(()=>{
      Object.assign(prefs,{music:false,effects:false,autoplay:false,motion:false,muted:false});
      game=newGame('alex',0,119);game.day=6;game.diary=Array(5).fill(null);game.coins=250;
      enter(game,'market');redraw(false);
    });
    await go('shop');await go('buy-night',id('beer'));await go('close');
    await go('daily',num(await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer))));
    await check('chat');
    const before=await p.evaluate(()=>JSON.stringify(game.visit.chat));
    await p.locator('.quickReply [data-word]').first().tap();
    await p.waitForFunction(()=>lookup.open);
    await go('word-close');assert.equal(await p.evaluate(()=>JSON.stringify(game.visit.chat)),before);
    await go('chat-answer',num(1));await check('reaction');
    await go('afternoon');await p.reload();
    assert.deepEqual(await p.evaluate(()=>[game.day,game.morning.place,game.coins,nightStock(game,'beer')]),[6,'market',250,1]);
    await check('afternoon');await go('work-board');await go('start-work',id('cafe'));
    await p.evaluate(()=>{
      while(!game.shift.wage){
        for(const n of shiftTask(game).targets)if(!game.shift.done)tryWork(game,n);
        nextDuty(game);
      }
      redraw(false);
    });
    assert.equal(await p.locator('[data-do="afternoon"]').count(),0);
    await go('start-evening');await go('night-menu');await go('night-start',id('beer'));await p.reload();
    await check('beer');assert.equal(await p.evaluate(()=>nightStock(game,'beer')),0);
    await go('night-pick',num(await p.evaluate(()=>nightQuestion(game).answer)));
    await go('sleep');
    assert.deepEqual(await p.evaluate(()=>[game.day,game.diary.length,game.diary[5].place,game.diary[5].second.job,game.diary[5].evening.activity,!!document.querySelector('#daybreak')]),[7,6,'market','cafe','beer',false]);
    for(const [width,height] of [[320,568],[844,390],[1366,800],[390,844]]){
      await p.setViewportSize({width,height});
      await p.evaluate(()=>{
        const g=game=newGame('alex',0,0);g.day=49;g.diary=Array(48).fill(null);g.coins=300;
        Object.assign(g.friends.kasia,{n:5,dating:true,dates:2});
        while(drawSeed(g,'knock-'+g.day)%3)g.seed++;
        startEvening(g);redraw(false);
      });
      await check('visitor');
      await go('stay-yes');await check('stay');await go('night-shop');await check('shop');
      await go('buy-night',id('tv'));await go('buy-night',id('cards'));await go('buy-night',id('vinyl'));
      await go('night-menu');await check('menu');await go('night-start',id('vinyl'));await check('vinyl');
      await go('night-pick',num(await p.evaluate(()=>(nightQuestion(game).answer+1)%3)));
      await go('night-pick',num(await p.evaluate(()=>nightQuestion(game).answer)));
      await check('share');await go('night-share',num(1));await check('company');
      await go('late-open');await check('question');
      const q=await p.evaluate(()=>JSON.stringify(game.evening.late));
      if(width===390){await p.reload();assert.equal(await p.evaluate(()=>JSON.stringify(game.evening.late)),q)}
      const delta=width===320?-2:2;
      await go('late-answer',num(await p.evaluate(d=>game.evening.late.order.indexOf(d<0?1:0),delta)));
      await check('reply');
      assert.deepEqual(await p.evaluate(()=>[game.friends.kasia.dates,hearts(game.friends.kasia),game.evening.late.delta]),[3,13+delta,delta]);
      await p.evaluate(()=>{prefs.motion=true});
      await go('sleep');
      await p.waitForSelector('#daybreak');
      assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(SAVE)).slots.alex.day),50);
      if(!ios){
        for(const [key,ms] of [['dusk',720],['sunrise',2430]]){
          await p.evaluate(ms=>document.getElementById('daybreak').getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=ms}),ms);
          await p.screenshot({path:path.join(out,'s'+width+'-'+key+'.jpg'),quality:93});
        }
      }
      if(width===1366)await p.keyboard.press('Escape');
      else if(width===844)await p.waitForSelector('#daybreak',{state:'detached'});
      else await p.locator('#daybreak').tap();
      assert.deepEqual(await p.evaluate(()=>[game.day,app.inert,game.diary.at(-1).evening.hearts,messageToday(game).recap]),[50,false,delta,'Dzięki za nocleg!|Thanks for letting me stay!']);
      await p.evaluate(()=>{prefs.motion=false;redraw(false)});
    }
    await p.emulateMedia({reducedMotion:'reduce'});
    await p.evaluate(()=>{prefs.motion=true;finishDay(game,true)});
    assert.equal(await p.locator('#daybreak').count(),0);
    assert.deepEqual(errors,[]);
    console.log(ios?'WebKit':'Chrome',count,'views · both slots, day and night reloads, shop, dictionary, stay, date, hearts, animation, skip and reduced motion passed');
  }catch(e){await p.screenshot({path:path.join(out,'error-'+ios+'.jpg')}).catch(()=>{});throw e}
  finally{await b.close()}
})().catch(err=>{console.error(err.stack);process.exitCode=1});

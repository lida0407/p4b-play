// Mobile layout and touch checks. Uses an isolated, offline browser profile.
const {chromium}=require('playwright');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const out=path.resolve(__dirname,'../../.qa/hearts/mobile-life');
const file=process.argv.slice(2).find(a=>!a.startsWith('--'))||path.resolve(__dirname,'../../outputs/HeartsInWarsawYear.html');
const audit=process.argv.includes('--audit');
const views=['home','decor','dress','display','shared','menu','pantry','recipe','workboard','careers','apply','interview','work0','work1','work2','work3','wage','special','shop','bag','gifts','welcome','messages','invite','project','outing','cocoa','labels','talk','cook','serve','dinner'];
const screens=[[320,568],[375,667],[390,844],[430,932],[568,320],[667,375],[844,390],[932,430],[768,1024],[1024,768]];
const parseList=(key,list)=>process.env[key]?.split(',')||list;
const targets=parseList('LIFE_VIEWS',views);
const widths=parseList('LIFE_WIDTHS',screens.map(([w])=>String(w))).map(Number);
const captures=parseList('LIFE_SHOTS',['390-home','390-messages','390-apply','390-invite','390-dinner','320-cook','320-decor','568-work1','844-work2','844-serve','844-home','844-invite','430-shop']);
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    const errors=[];
    p.setDefaultTimeout(7500);
    p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack)});
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await p.goto(pathToFileURL(path.resolve(file)).href);
    const css=path.resolve(__dirname,'../phone-life.css');
    // Test the production cascade when built. Overlay only during local iteration.
    const source=fs.readFileSync(css,'utf8').trim();
    const bundled=await p.evaluate(text=>[...document.querySelectorAll('style')].some(s=>s.textContent.includes(text)),source);
    if(!bundled){
      console.log('Applying local phone-life.css over preview');
      await p.addStyleTag({path:css});
    }
    await p.evaluate(async()=>{
      Object.assign(prefs,{music:false,motion:false,autoplay:false,translations:true,muted:true});
      await document.fonts.ready;
      window.setLifeView=label=>{
        closeSheet();window.scrollTo(0,0);
        const g=game=newGame('alex',5,119);
        g.day=276;g.coins=2500;g.diary=Array.from({length:275},(_,i)=>i<8?{job:'florist',place:'florist',wage:19}:null);
        const id=label==='project'?'zofia':'ola';
        if(id==='ola'){
          Object.assign(g.friends[id],{n:label==='outing'?1:5,dating:true,steady:true,love:true,home:true,dates:7});
          g.partner=id;
        }else g.pals[id].n=2;
        for(const k of Object.keys(FURNITURE))buyDecor(g,k);
        choosePrint(g,'park');setDisplay(g,'city');
        for(const k of Object.keys(GOODS))g.bag[k]=2;
        if(['work0','work1','work2','work3','wage','special'].includes(label)){
          startShift(g,'florist');const stop=Number(label.slice(-1));
          while(!g.shift.wage){
            const s=g.shift;
            for(const i of shiftTask(g).targets)tryWork(g,i);
            if(stop===s.task)break;
            nextDuty(g);
          }
          redraw(false);
          if(label==='special'){startSpecial(g);specialView()}
          return;
        }
        if(['shop','gifts','bag'].includes(label)){
          enter(g,'shop');const d=drill(g);tryDaily(g,d.list.indexOf(d.answer));redraw(false);
          if(label==='shop')shop();else if(label==='bag')inventory();else giftPicker(g.visit.id);
          return;
        }
        if(['home','decor','dress','display','shared','menu','pantry','recipe','workboard','careers','apply','interview'].includes(label)){
          redraw(false);
          switch(label){
            case 'menu':menuView();break;
            case 'pantry':pantryView();break;
            case 'recipe':recipeView('pierogi');break;
            case 'workboard':workBoard();break;
            case 'careers':careers();break;
            case 'apply':case 'interview':
              applyJob(g,'bakery');
              if(label==='interview')for(let i=0;i<2;i++){submitField(g,'bakery',jobQuestion(g,'bakery').answer);nextField(g,'bakery')}
              g.applications.bakery.hint=true;jobForm('bakery');break;
            default:flatView(label==='home'?'room':label);
          }
          return;
        }
        startEvening(g);
        if(['invite','project','outing'].includes(label))startPlan(g);
        if(['cook','serve','dinner'].includes(label)){
          answerMessage(g,'supper');buyGroceries(g,'pierogi',true);beginMeal(g,'pierogi');
          for(let i=0;i<(label==='cook'?1:3);i++)prepareFood(g,mealQuestion(g).answer);
          if(label==='cook')g.evening.meal.hint=true;
          if(label==='dinner')finishMeal(g,'date');
        }
        if(['cocoa','labels','talk'].includes(label)){
          answerMessage(g,'invite');beginRecipe(g);
          for(let i=0;i<({cocoa:0,labels:1,talk:3})[label];i++)cook(g,recipeTask(g).target);
          if(label==='talk')flavourChoice(g,'sweet');
        }
        redraw(false);if(label==='messages')phoneView(false);
      };
      window.lifeMetrics=()=>{
        const panel=sheet.open?sheet:app.querySelector('.nightRoom,.workStage');
        if(!panel)throw Error('Missing activity');
        const overflow=[];
        if(document.documentElement.scrollWidth>innerWidth+1)overflow.push('page');
        for(const el of [panel,...panel.querySelectorAll('div,section,button,strong,.audio')]){
          if(!el.clientWidth||el.classList.contains('memoryList'))continue;
          if(el.scrollWidth>el.clientWidth+1)overflow.push((el.className||el.dataset.do||el.tagName)+'+'+(el.scrollWidth-el.clientWidth));
        }
        const controls=[...panel.querySelectorAll('button:not(:disabled)')].filter(el=>el.clientHeight&&!el.matches('.placed,.wallPrint,.modalTitle button'));
        const small=controls.filter(el=>Math.min(el.offsetWidth,el.offsetHeight)<38).map(el=>el.dataset.do);
        const blocked=[];
        for(const el of controls){
          const box=el.getBoundingClientRect(),x=box.x+box.width/2,y=box.y+box.height/2;
          const frame=panel.getBoundingClientRect(),bar=panel.querySelector('.modalTitle');
          if(y<(bar?.getBoundingClientRect().bottom||0)||y>=Math.min(innerHeight,frame.bottom-15))continue;
          if(!el.contains(document.elementFromPoint(x,y)))blocked.push(el.dataset.do);
        }
        return {overflow,blocked,small:[...new Set(small)],extra:sheet.open?sheet.scrollHeight-sheet.clientHeight:document.documentElement.scrollHeight-innerHeight};
      };
    });
    const resize=async(width,height)=>{
      await p.setViewportSize({width,height});
      await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    };
    let count=0;
    for(const [width,height] of screens.filter(([w])=>widths.includes(w))){
      await resize(width,height);
      const report={};
      for(const label of targets){
        const name=width+'-'+label;
        const metrics=await p.evaluate(view=>{window.setLifeView(view);return window.lifeMetrics()},label);
        if(captures.includes(name)||captures.includes('*')){
          await p.evaluate(async()=>{await Promise.all([...document.images].filter(el=>el.clientWidth).map(el=>el.decode()))});
          await p.screenshot({path:path.join(out,name+'.jpg'),quality:90});
        }
        const {blocked,small,overflow,extra}=metrics;
        if(overflow.length||blocked.length||small.length)report[label]=[overflow.join('/'),blocked.join('/'),small.join('/')].join('|');
        if(!audit){
          assert.deepEqual(overflow,[],name+' width');
          assert.deepEqual(blocked,[],name+' touch');
          assert.deepEqual(small,[],name+' control size');
        }
        if(audit&&extra>1)report[label]=(report[label]||'')+' '+extra;
        count++;
      }
      if(audit)console.log(width,JSON.stringify(report));
    }
    if(!audit){
      // Play a full evening with touch, including a rotation in the kitchen.
      await resize(320,568);
      await p.evaluate(()=>window.setLifeView('welcome'));
      const tap=selector=>p.locator(selector).first().tap();
      await tap('.nightRoom [data-do="phone"]');
      await tap('#sheet [data-do="text-back"][data-id="supper"]');
      await tap('#sheet [data-do="menu"]');
      await tap('#sheet [data-do="recipe-card"][data-id="pierogi"]');
      await tap('#sheet [data-do="buy-batch"]');
      await tap('#sheet [data-do="begin-meal"]');
      await resize(844,390);
      for(let i=0;i<3;i++){
        const answer=await p.evaluate(()=>mealQuestion(game).answer);
        await tap('#app [data-do="food-answer"][data-n="'+answer+'"]');
      }
      await tap('#app [data-do="share-food"][data-id="date"]');
      assert.equal(await p.evaluate(()=>game.friends.ola.dates),8);
      await tap('#app [data-do="sleep"]');
      assert.equal(await p.evaluate(()=>game.day),277);
      console.log('Touch invitation, groceries, cooking, date and next day verified');
    }
    assert.deepEqual(errors,[]);
    console.log('Offline mobile life views checked',count);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

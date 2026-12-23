// Playwright --webkit uses an iPhone emulation. Block HTTP(S) explicitly
// because WebKit offline emulation also blocks top-level file: navigation.
const {chromium,webkit,devices}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const useWebkit=process.argv.includes('--webkit');
const shots=process.argv.includes('--shots');
const out=path.resolve(__dirname,'../../.qa/hearts/mobile');
const target=process.argv.slice(2).find(a=>!a.startsWith('--'))||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html');
const url=pathToFileURL(path.resolve(target)).href;
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=useWebkit?await webkit.launch():await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
 try{
   const p=await browser.newPage({...devices[useWebkit?'iPhone 13':'Pixel 7'],deviceScaleFactor:1,offline:!useWebkit});
   p.setDefaultTimeout(12000);
   const errors=[];
   p.on('pageerror',err=>{errors.push(err.message);console.error(err.message)});
   await p.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort()});
   await p.goto(url,{timeout:45000});
   const tap=async(act,extra='')=>{
     const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
     await p.locator(root+' [data-do="'+act+'"]'+extra).first().tap();
     assert.deepEqual(errors,[]);
   };
   const show=async label=>{
     await p.evaluate(async()=>{
       await document.fonts.ready;
       await Promise.all([...document.images].filter(el=>el.offsetWidth).map(el=>el.decode()));
       await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
     });
     if(shots)await p.screenshot({path:path.join(out,(useWebkit?'ios-':'android-')+label+'.jpg'),quality:90});
   };
   const setView=async(w,h,insets=[])=>{
     await p.setViewportSize({width:w,height:h});
     await p.evaluate(arr=>['top','right','bottom','left'].forEach((side,i)=>document.documentElement.style.setProperty('--safe-'+side,(arr[i]||0)+'px')),insets);
     await p.waitForTimeout(100);
   };
   const measure=async(label,checkMap=true)=>{
     const stats=await p.evaluate(checkMap=>{
       const faults=[];
       const {width:w,height:h}=visualViewport;
       const inset=side=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe-'+side))||0;
       if(document.documentElement.scrollWidth>innerWidth+1)faults.push('body width');
       if(checkMap&&document.documentElement.scrollHeight>innerHeight+2)faults.push('body height '+document.documentElement.scrollHeight+' / '+innerHeight);
       const items=checkMap?'header button,.mapTools button,.cityLaunch button,.mapScale,.purse button,.festivalLink,.mapWindow,.atlasStops button':'header button';
       let rects=[];
       for(const el of document.querySelectorAll(items)){
         if(el.offsetWidth===0)continue;
         const r=el.getBoundingClientRect(),name=el.dataset.do||el.className;
         if(r.left<inset('left')-1||r.right>w-inset('right')+1||r.top<inset('top')-1||r.bottom>h-inset('bottom')+1)faults.push([name,r.x,r.y,r.width,r.height]);
         if(el.tagName==='BUTTON'){
           if(r.height<39||r.width<39)faults.push('tiny '+name);
           if(!el.contains(document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2)))faults.push('hidden '+name);
           if(rects.some(b=>r.left<b.right-1&&r.right>b.left+1&&r.top<b.bottom-1&&r.bottom>b.top+1))faults.push('overlap '+name);
           rects.push(r);
         }else if(r.height<155||r.width<260)faults.push('collapsed map');
       }
       if(checkMap){
         const frame=app.querySelector('.mapWindow').getBoundingClientRect(),hero=app.querySelector('.walker').getBoundingClientRect();
         if(hero.bottom<frame.top||hero.top>frame.bottom||hero.left>frame.right||hero.right<frame.left)faults.push('player outside map');
       }
       return faults;
     },checkMap);
     assert.deepEqual(stats,[],label+' '+JSON.stringify(stats));
   };
   await tap('begin');
   const sizes=[[320,568],[360,640],[375,667],[390,844],[393,852,[47,0,34,0]],[430,932,[59,0,34,0]],[568,320],[667,375],[844,390,[0,44,21,44]],[932,430,[0,59,21,59]],[768,1024]];
   for(const [w,h,safe] of sizes){
     await setView(w,h,safe);
     await p.evaluate(w=>{
       game=newGame('bruno',0,118);game.day=360;game.pos=w%2?13:0;
       game.pals.iga.n=1;
       Object.assign(prefs,{music:false,motion:false,autoplay:false,plMap:w%2!==0});
       redraw(false);
     },w);
     await show('map-'+w);await measure('map '+w);await tap('map-scale');await show('city-'+w);await measure('overview '+w);
     await tap('map-scale');
     assert.equal(await p.evaluate(()=>game.day),360);
   }
   await setView(390,844);await p.evaluate(()=>{game=newGame('alex',0,9);prefs.plMap=false;redraw(false)});
   await tap('map-scale');await tap('map-focus','.soft[data-n="11"]');
   assert.equal(await p.evaluate(()=>game.day===1&&game.stage==='town'&&app.querySelector('.mapWindow').scrollLeft>250),true);
   await tap('walk','[data-n="11"]');
   await p.waitForFunction(()=>game.stage==='visit');
   await tap('daily','[data-n="'+await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer))+'"]');
   await tap('end-day');await setView(844,390,[0,44,21,44]);await show('turned');await measure('turned');
   await tap('dictionary');assert.equal(await p.evaluate(()=>document.activeElement===sheet.querySelector('input.search')),false);
   await p.locator('#lexicon').fill('kawe');await p.locator('#entries .term').first().tap();
   await tap('pronounce');await p.waitForFunction(()=>speech.currentTime>0||speech.ended);
   await tap('save-term');await tap('word-close');await tap('close');
   await tap('season-board');await tap('season-info','[data-id="garden"]');await tap('season-go','[data-item=solo]');
   await show('garden-landscape');await tap('season-reply','[data-id="0"]');await tap('season-listen');
   await setView(375,667);await show('garden-lesson');await tap('season-hint');await tap('season-guess','[data-n="1"]');await tap('season-finish');
   await tap('end-day');await p.reload({timeout:45000});
   assert.deepEqual(await p.evaluate(()=>[game.day,game.festivals.garden.solved,game.savedWords[0].key]),[3,true,'kawę']);
   await tap('journal');await tap('practice-start');await show('conversations');
   await tap('close');await tap('rest');await show('home');
   assert.deepEqual(errors,[]);
   console.log(useWebkit?'WebKit':'Chromium',sizes.length,'phone + tablet sizes, zoom, day-safe taps, rotation, Polish word audio, save, event, album practice and home passed');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

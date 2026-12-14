const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
// Test each numbered challenge, each dictionary and both menus in an ephemeral
// mobile context. Use the existing test server or pass the dashboard URL.
(async()=>{
 const browser=await (process.env.WK?webkit:chromium).launch(process.env.WK?{}:{executablePath:process.env.CHROME||undefined});
 try{
 const errors=[];
 const p=await browser.newPage({viewport:{width:375,height:667},isMobile:true,hasTouch:true});
 p.on('pageerror',err=>errors.push(err.message));p.setDefaultTimeout(30000);
 await p.goto(process.argv[2]+'#map');const f=p.frames()[1]; await f.waitForSelector('h1');
 await f.evaluate(async()=>{await document.fonts.ready;stillActions=true;trip.counts.fill(0);for(let i=0;i<stages.length;i++)trip.counts[i]=stages[i].clues.length;});
 for(const v of (process.env.SIZES||'320x568 360x640 375x667 390x844 430x932 568x320 667x375 740x360 844x390 915x412').split(' ')){
   const [width,height]=v.split('x').map(Number);
   await p.setViewportSize({width,height});await p.waitForTimeout(100);
   const report=await f.evaluate(async()=>{
    const wide=[],tall={},small={},dict=[],layout=[],pins=[];
    const name=el=>el.id||el.classList[0]||el.tagName;
    let n=0;
    for(let i=0;i<stages.length;i++){
     startStages(i);
     for(let j=0;j<stages[i].clues.length;j++){
      if(j){stepNo=j;tripClue()} if(i>=98)await new Promise(r=>requestAnimationFrame(r));
      if(clue.mode==='detectives'||clue.mode==='dispatcher'){chooseService(clue.answer);stopLine();}
      const b=document.querySelector('.journey'),id=[i+1,j+1],m=clue.mode;
      const els=[...b.querySelectorAll('button,h1,#tripNote,.eyebrow,.wordTally,.tripRoute>div,.mapPin span,.prepGrid b,.caseContents,.railRow span')];
      const width=document.documentElement.scrollWidth;
      if(width>innerWidth+1)wide.push([id,width]);
      const lower=Math.ceil(scrollY+Math.max(...els.filter(e=>!e.closest('.tripFoot') && e.clientWidth>0).map(e=>e.getBoundingClientRect().bottom)));
      if(lower>innerHeight+1 && (!tall[m]||tall[m][0]<lower-innerHeight))tall[m]=[lower-innerHeight,id];
      for(const el of els){
       const r=el.getBoundingClientRect(); if(!r.width||!r.height)continue;
       if(el.tagName==='BUTTON'&&(r.width<39.9||r.height<39.9)&&!el.closest('.tripFoot'))small[name(el)]=[id,Math.round(r.width),Math.round(r.height)];
       if((el.scrollWidth>el.clientWidth+2&&el.clientWidth>0)||r.x<-1||r.right>innerWidth+1){
        if(!layout.some(ar=>ar[1]===name(el)))layout.push([id,name(el),el.textContent.trim().slice(0,40),el.clientWidth,el.scrollWidth,Math.round(r.right)]);
       }
      }
      if(m==='pin'){
       const boxes=[...b.querySelectorAll('.mapPin')].map(e=>e.getBoundingClientRect());
       const board=b.querySelector('.panorama').getBoundingClientRect();
       for(const a of boxes)if(a.left<board.left-4||a.right>board.right+4||a.top<board.top-4||a.bottom>board.bottom+4||boxes.some(b=>a!==b&&Math.hypot((a.left-b.left),(a.top-b.top))<36))pins.push(id);
      }
      n++;
     }
     stageDictionary(i);
     if(modal.scrollWidth>modal.clientWidth+1)dict.push([i+1,modal.scrollWidth,modal.clientWidth]);
     modal.close();
    }
    for(const id of [false,true,'descriptions','time','trails','stories','detectives','kitchen']){pickStage(id);if(modal.scrollWidth>modal.clientWidth+1)dict.push(['menu',id]);modal.close()}
    openMapWords();filterMapWords('all',termBook.size);if(modal.scrollWidth>modal.clientWidth+1)dict.push('words');modal.close();
    return {n,width:innerWidth,height:innerHeight,wide:wide.slice(0,5),layout,dict:dict.slice(0,5),pins:pins.slice(0,6),small,tall};
   });
   const {wide,layout,dict,pins,small,tall}=report;
   assert.equal(report.n,1047);
   assert.deepEqual({wide,layout,dict,pins,small,tall},{wide:[],layout:[],dict:[],pins:[],small:{},tall:{}},JSON.stringify(report));
   assert.deepEqual(errors,[]);
   console.log(v,report.n,'challenges, 150 dictionaries and phone menus passed');
 }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)})

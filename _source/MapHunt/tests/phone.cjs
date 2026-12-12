// Run via tests/serve.cjs or pass the deployed dashboard URL. Set WK=1 for WebKit.
// This uses a fresh mobile profile. Shrinking the viewport exercises keyboard layouts
// without making any assumptions about a particular phone's on-screen keyboard.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
async function run(){
 const remote=process.argv[2],wk=!!process.env.WK;
 const url=remote||pathToFileURL(path.resolve('dist/MapHunt.html')).href;
 const b=await (wk?webkit:chromium).launch(wk?{}:{executablePath:process.env.CHROME||undefined});
 try{
  const p=await b.newPage({viewport:{width:375,height:667},deviceScaleFactor:2,isMobile:true,hasTouch:true,offline:!remote&&!wk});
  p.setDefaultTimeout(16000);
  const errors=[];
  // Playwright's WebKit offline flag blocks even file:// navigation. Reject every
  // HTTP(S) request explicitly, and fail if the portable game attempts one.
  if(!remote&&wk)await p.route(/^https?:/,request=>{errors.push(request.request().url());return request.abort()});
  p.on('pageerror',err=>errors.push(err.message));
  p.on('response',resp=>{if(resp.url().includes('town-media/')&&!resp.ok())errors.push(resp.url())});
  let f;
  await p.goto(url+'#map',{timeout:90000});
  async function frame(){
    f=remote?await p.locator('iframe[title="Map Hunt"]').elementHandle().then(el=>el.contentFrame()):p;
    await f.waitForSelector('#tripHear');
    await f.evaluate(()=>document.fonts.ready.then(()=>true));
  }
  await frame();
  const tap=sel=>f.locator(sel).tap();
  async function size(width,height){
    await p.setViewportSize({width,height});
    const rail=remote&&width>=550&&height<width&&height<=510;
    const visible=[width-(rail?47:0),height-(remote&&!rail?45:0)];
    await f.waitForFunction(([w,h])=>Math.abs(innerWidth-w)<=1&&Math.abs(innerHeight-h)<=1,visible);
    await f.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));
    assert(await f.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  const go=async n=>{
    await tap('.tripRoute .pill');
    await f.locator('#stageNumber').fill(String(n));
    await tap('.stageFinder button');
    assert.equal(await f.evaluate(()=>stage+1),n);
  };
  const onscreen=async selector=>{
    const result=await f.locator(selector).evaluate(el=>{
      const r=el.getBoundingClientRect();
      return r.width>=39.9&&r.height>=39.9&&r.x>=-1&&r.right<=innerWidth+1&&r.y>=-1&&r.bottom<=innerHeight+1&&
        el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))?true:[el.id||el.className,r.x,r.y,r.width,r.height,innerWidth,innerHeight];
    });
    assert.equal(result,true,JSON.stringify(result));
  };
  async function drag(from,to){
    const cdp=await p.context().newCDPSession(p);
    const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    try{
      await send('touchStart',[from]);
      for(let n=1;n<=10;n++){
        await send('touchMove',[{x:from.x+(to.x-from.x)*n/10,y:from.y+(to.y-from.y)*n/10}]);
        await new Promise(done=>setTimeout(done,20));
      }
      await send('touchEnd',[]);
    }finally{await cdp.detach()}
  }
  await onscreen('.pictureZoom');
  await tap('.pictureZoom');
  assert(await f.evaluate(()=>{const el=document.querySelector('.pictureFrame');return el.scrollWidth>=1.75*el.clientWidth&&el.scrollLeft>0}));
  if(!wk){
    const box=await f.locator('.pictureFrame').boundingBox();
    const before=await f.locator('.pictureFrame').evaluate(el=>el.scrollLeft);
    await drag({x:box.x+box.width*.76,y:box.y+55},{x:box.x+box.width*.36,y:box.y+55});
    await f.waitForFunction(x=>document.querySelector('.pictureFrame').scrollLeft>x+30,before);
    assert(await f.evaluate(()=>!solved&&selected===-1));
  }
  await tap('.tripHelp button');
  assert.equal(await f.locator('.pictureZoom').getAttribute('aria-pressed'),'true');
  await size(667,375);
  await tap('.pictureZoom');
  await f.locator('.mapPin').nth(await f.evaluate(()=>choices.indexOf(clue.answer))).tap();
  assert(await f.evaluate(()=>solved));
  await tap('#tripNext');
  await size(375,667);
  assert.equal(await f.locator('h1').innerText(),'szafa');
  await tap('.tripRoute .pill');
  await f.locator('#stageNumber').fill('151');
  await f.locator('#stageNumber').press('Enter');
  assert.match(await f.locator('#jumpStatus').innerText(),/150/);
  await f.locator('#stageNumber').fill('2');
  await tap('.stageFinder button');
  assert.match(await f.locator('#jumpStatus').innerText(),/Finish picture 1/);
  await tap('#modal .circle');
  await tap('.wordTally');
  await f.locator('#wordSearch').fill('lozko');
  await size(375,374);
  await onscreen('#wordSearch');
  await f.locator('#wordSearch').press('Enter');
  await size(375,667);
  assert.equal(await f.locator('.wordPlay b').innerText(),'łóżko');
  await tap('#modal .circle');
  console.log('Zoom, rotation, pin, locked stage and phone word search passed');
  await tap('#moreHunts');
  await tap('.timeJump');
  await size(568,320);
  await go(98);
  await onscreen('#timeAM');await onscreen('#timePM');
  await tap('#timePM');
  const current=await f.evaluate(()=>clockValue);
  assert(current>=720);
  await size(320,568);
  assert.equal(await f.evaluate(()=>clockValue),current);
  await go(88);
  const piece=await f.locator('#look'+await f.evaluate(()=>clue.answer));
  if(!wk){
    const middle=async el=>{
      const r=await el.boundingBox();
      return {x:r.x+r.width/2,y:r.y+r.height/2};
    };
    await drag(await middle(piece),await middle(f.locator('#dressedFox')));
  }else await piece.tap();
  assert(await f.evaluate(()=>solved));
  await go(140);
  await tap('#service'+await f.evaluate(()=>clue.answer));
  await onscreen('#confirmService');
  await tap('#confirmService');await tap('#tripNext');
  await size(568,320);
  await tap('#service'+await f.evaluate(()=>clue.answer));await onscreen('#confirmService');
  await tap('#confirmService');
  assert(await f.evaluate(()=>solved));
  await size(390,844);
  await tap('.tripRoute .pill');
  await f.locator('#stageNumber').fill('150');
  await size(390,405);
  await onscreen('#stageNumber');
  await f.locator('#stageNumber').press('Enter');
  await size(390,844);
  assert.equal(await f.evaluate(()=>stage+1),150);
  console.log('AM/PM, a tram transfer, portrait and landscape controls and stage jump passed');
  for(let j=0;j<5;j++){
    if(j===1)await size(844,390);
    if(j===3)await size(360,640);
    if(j===4)await size(390,844);
    const [food,action]=await f.evaluate(()=>[clue.items,clue.verb]);
    for(const id of food){
      await tap('#food-'+id);
      await tap('#tool-'+action);
      if(id==='banana'&&j===2){
        await p.reload({timeout:90000});await frame();
        assert(await f.locator('#food-banana').isDisabled());
      }
    }
    if(j<4)await tap('#tripNext');
  }
  assert.equal(await f.locator('.stageBook .dictRow').count(),5);
  await onscreen('.dictNext');
  await size(844,390);
  await onscreen('.dictNext');
  await tap('#review4');
  await f.waitForFunction(()=>speaker?.src===recordings['Na koniec zetrzyj trochę czekolady.']?.[0]&&speaker.readyState>=2);
  await f.locator('.dictRow .wordSlow').last().tap();
  await f.waitForFunction(()=>speaker?.src===recordings['Na koniec zetrzyj trochę czekolady.']?.[1]&&speaker.readyState>=2);
  await tap('.dictNext');
  assert.equal(await f.evaluate(()=>stage+1),141);
  await size(375,667);
  await tap('.tripRoute .pill');
  await tap('[aria-label="Stage 150 dictionary"]');
  assert.match(await f.locator('#modal h2').innerText(),/Stage 150 dictionary/);
  await tap('.dictNext');
  assert.deepEqual(errors,[]);
  console.log(wk?'WebKit':'Chromium','touch play, saved partial recipe, dictionary, Polish audio and replay passed');
 }finally{await b.close()}
}
run().catch(err=>{console.error(err);process.exit(1)});

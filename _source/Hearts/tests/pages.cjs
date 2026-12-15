// Load the arcade's real iframe, in isolated browser profiles. The optional
// --previous file provides a synthetic save from the previous hosted game.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,webkit,devices}=require('playwright');
const address=process.argv[2]||'http://127.0.0.1:58643/';
const dir=process.env.HEARTS_QA_DIR||path.resolve(__dirname,'../../.qa/hearts/lively');
const previous=process.argv.includes('--previous')?process.argv[process.argv.indexOf('--previous')+1]:null;
const live=address.startsWith('https://');
fs.mkdirSync(dir,{recursive:true});
async function run(phone){
  const b=phone?await webkit.launch():await chromium.launch({executablePath:process.env.CHROME||undefined});
  const p=await b.newPage(phone?{...devices['iPhone 13'],deviceScaleFactor:1}:{viewport:{width:1366,height:850}});
  const failures=[],mp3=[];
  const label=(live?'live':'pages')+(phone?'-phone':'-desk');
  p.on('pageerror',e=>failures.push(e.message));
  p.on('response',r=>{
    if(r.url().includes('/heart/')&&r.status()>=400)failures.push(r.status()+' '+r.url());
    if(r.url().endsWith('.mp3')&&r.ok())mp3.push(r.url());
  });
  p.setDefaultTimeout(live?35000:12000);
  try{
    if(previous){
      const prev='**/heart/index.html?previous=1';
      await p.route(prev,route=>route.fulfill({path:path.resolve(previous),contentType:'text/html'}));
      await p.goto(new URL('heart/index.html?previous=1',address).href);
      await p.evaluate(()=>{
        game=newGame('alex',0,119);game.day=6;game.diary=Array(5).fill(null);game.coins=147;
        game.friends.ola.n=2;game.savedWords=['kot'];storeGame();
      });
      await p.unroute(prev);
    }
    await p.goto(address.split('#')[0]+'#heart',{waitUntil:'domcontentloaded'});
    const frame=await p.waitForSelector('iframe[title="Heart of Warsaw"]');
    const f=await frame.contentFrame();
    await f.waitForSelector(previous?'.district':'[data-do=begin]');
    const act=async(action,suffix='')=>f.locator((await f.evaluate(()=>sheet.open?'#sheet ':'#app '))+'[data-do="'+action+'"]'+suffix).first()[phone?'tap':'click']();
    if(previous){
      assert.deepEqual(await f.evaluate(()=>[game.me,game.day,game.coins,game.friends.ola.n,game.savedWords[0]]),['alex',6,147,2,'kot']);
    }else{
      assert.equal(await f.locator('[data-do=pick]').count(),14);
      await act('profile-switch','[data-n="2"]');
      await act('pick','[data-id="witek"]');
      await act('greet');
      await f.waitForFunction(()=>speech.currentTime>0);
      await act('begin');
    }
    await f.waitForFunction(()=>typeof dailySlots==='function'&&!!app.querySelector('.district'));
    const info=await f.evaluate(()=>[Object.keys(ASSETS).length,Object.keys(AUDIO).length,Object.keys(DICT).length,document.querySelectorAll('.landmark').length]);
    assert.deepEqual(info,[655,7355,2128,16]);
    await f.evaluate(async()=>{
      await document.fonts.ready;
      await Promise.all([...document.images].filter(el=>el.offsetWidth).map(el=>el.decode()));
      if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Horizontal page overflow');
    });
    await p.screenshot({path:path.join(dir,label+'.jpg'),quality:90});
    const seasonMaps=await f.evaluate(async()=>{
      const results=[];
      for(const season of ['spring','summer','autumn','winter']){
        const pic=new Image();pic.src=ASSETS['city-'+season];await pic.decode();
        results.push([season,pic.naturalWidth,pic.naturalHeight]);
      }return results;
    });
    assert.ok(seasonMaps.every(([,w,h])=>w>1200&&h>700));
    await act('rest');await act('start-evening');
    await act('night-shop');await act('buy-night','[data-id="beer"]');
    await act('night-menu');await act('night-start','[data-id="beer"]');
    await f.waitForFunction(()=>game.evening?.step==='pastime'&&speech.currentTime>0);
    await f.waitForFunction(()=>currentTrack?.key==='home');
    await act('night-pick','[data-n="'+await f.evaluate(()=>nightQuestion(game).answer)+'"]');
    await act('sleep');
    await f.waitForSelector('#daybreak');
    await f.locator('#daybreak')[phone?'tap':'click']();
    await p.reload({waitUntil:'domcontentloaded'});
    await p.frameLocator('iframe[title="Heart of Warsaw"]').locator('.district').waitFor();
    const again=p.frames().find(fr=>fr.url().includes('/heart/index.html'));
    assert.deepEqual(await again.evaluate(()=>[game.day,game.coins,game.diary.at(-1).evening.activity,nightStock(game,'beer')]),[previous?7:2,previous?141:14,'beer',0]);
    assert.deepEqual(await again.evaluate(()=>[profileNumber,game.me,IDS.length,PAL_IDS.length,Object.keys(PAIRS).length]),
      [previous?1:2,previous?'alex':'witek',14,14,91]);
    assert.ok(mp3.length);assert.deepEqual(failures,[]);
    console.log(label,again.url(),info,seasonMaps,'speech, music, shop, quiz, sleep and reload passed',previous?'from previous save':'from new game');
  }catch(e){
    console.error(label,e.message,failures.slice(0,5));
    await p.screenshot({path:path.join(dir,label+'-error.jpg')}).catch(()=>{});
    throw e;
  }finally{await b.close()}
}
(async()=>{for(const phone of [false,true])await run(phone)})().catch(err=>{console.error(err.stack);process.exitCode=1});

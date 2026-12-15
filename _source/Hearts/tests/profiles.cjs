// Real, synthetic two-slot save captured with the published heart/index.html
// at a0fe750 (SHA-256 a3376cbf8d221ea47f429e9a8df2499b9221e918a9f85ccab967feeebf1ed788).
// Alex is partway through a Saturday afternoon shift. Maja has a separate story.
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium,webkit}=require('playwright');
const legacy='hearts-in-warsaw-year-v1',current='p4b.hearts.1';
const fixture=fs.readFileSync(path.join(__dirname,'fixtures/released-a0fe750.json'),'utf8');
const original=JSON.parse(fixture);
const file=path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawPhone/index.html'));

async function run(engine){
  const browser=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME}:{});
  const errors=[];
  try{
    // Use a clean test origin. Neither the website nor its account service is contacted.
    const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
    p.setDefaultTimeout(10000);
    p.on('pageerror',err=>errors.push(err.message));
    const host='http://127.0.0.1:58447';
    await p.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(url.origin!==host)return route.abort();
      if(url.pathname==='/play/heart/index.html')return route.fulfill({path:file,contentType:'text/html'});
      if(/^\/play\/heart\/media\/[a-f0-9]{24}\.(mp3|webp)$/.test(url.pathname))
        return route.fulfill({path:path.join(path.dirname(file),'media',path.basename(url.pathname))});
      return route.fulfill({body:'<!doctype html><title>Fixture</title>',contentType:'text/html'});
    });
    await p.addInitScript(key=>{
      const set=Storage.prototype.setItem;
      window.writes=[];
      Storage.prototype.setItem=function(name,value){
        if(this===localStorage){
          window.writes.push(name);
          if(name===key&&location.search==='?full')throw new DOMException('Full','QuotaExceededError');
        }
        return set.call(this,name,value);
      };
      for(const op of ['removeItem','clear']){
        const original=Storage.prototype[op];
        Storage.prototype[op]=function(...args){
          if(this===localStorage)window.writes.push(op);
          return original.apply(this,args);
        };
      }
    },current);
    const open=async(suffix='')=>{
      await p.goto(host+'/play/heart/index.html'+suffix);
      await p.waitForFunction(()=>!document.getElementById('startup'));
    };
    const get=key=>p.evaluate(k=>localStorage.getItem(k),key);
    const put=(key,value)=>p.evaluate(([k,v])=>localStorage.setItem(k,v),[key,value]);
    const writes=()=>p.evaluate(()=>window.writes);
    const click=async act=>{
      const root=await p.evaluate(()=>sheet.open?'#sheet':'#app');
      await p.locator(root+' [data-do="'+act+'"]').first().tap();
    };
    const choose=async n=>{
      const root=await p.evaluate(()=>sheet.open?'#sheet':'#app');
      await p.locator(root+' [data-do=profile-switch][data-n="'+n+'"]').tap();
    };
    const switchTo=async n=>{await click('settings');await click('profiles');await choose(n)};
    const play=async id=>{await p.locator('[data-do=pick][data-id="'+id+'"]').tap();await click('begin')};
    const state=()=>p.evaluate(()=>[profileNumber,game?.me||null,game?.day||null,game?.coins||0,game?.stage||null]);
    const assertSize=async()=>{
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&
        (!sheet.open||sheet.scrollWidth<=sheet.clientWidth+1)&&
        ![...document.querySelectorAll('.saveStrip,.saveCard,.profileLink')].some(e=>e.scrollWidth>e.clientWidth+2)));
    };
    await open();
    await put(legacy,fixture);
    await open('?legacy');
    assert.equal(await get(current),fixture);
    assert.deepEqual(await state(),[1,'alex',6,99,'work']);
    // Leave the released save in the middle of Alex's second shift task.
    await switchTo(2);
    assert.deepEqual(await state(),[2,null,null,0,null]);
    await assertSize();
    await play('witek');
    await p.evaluate(()=>{
      game.coins=123;game.day=17;game.bag={tea:2};
      game.friends.pola.spark=4;game.friends.pola.dating=true;
      enter(game,'pool');advanceSportsGroup(game,'group-open');advanceSportsGroup(game,'group-next',0,0);
      album.push({me:'witek',id:'pola',vow:'friends',route:0});
      redraw(false);
    });
    const second=await p.evaluate(()=>JSON.stringify(game));
    await click('me');await click('profiles');await choose(3);
    await play('witek');
    assert.deepEqual(await state(),[3,'witek',1,20,'town']);
    assert.deepEqual(await p.evaluate(()=>[game.friends.pola.spark,album.length,yearbooks.length,game.lessons.length]),[0,0,0,0]);
    await p.evaluate(()=>{game.coins=51;game.day=9;storeGame()});
    const third=await p.evaluate(()=>JSON.stringify(game));
    await p.reload();
    assert.deepEqual(await state(),[3,'witek',9,51,'town']);
    assert.equal(await p.locator('.profileNumber').textContent(),'3');
    await click('settings');await click('home');await play('jagna');
    assert.deepEqual(await state(),[3,'jagna',1,20,'town']);
    assert.equal(await p.evaluate(()=>JSON.stringify(slots.witek)),third);
    await click('settings');await click('home');await choose(2);
    assert.equal(await p.evaluate(()=>JSON.stringify(game)),second);
    assert.equal(await p.evaluate(()=>album.length),1);
    await click('group-open');
    assert.equal(await p.locator('#sheet [data-do=group-reply]').count(),2);
    await click('close');
    await switchTo(1);
    assert.deepEqual(await state(),[1,'alex',6,99,'work']);
    assert.deepEqual(await p.evaluate(()=>[game.shift.task,slots.maja.day,album.length]),[1,2,0]);
    await switchTo(3);
    assert.deepEqual(await state(),[3,'jagna',1,20,'town']);
    await click('settings');await click('home');
    await p.locator('[data-do=pick][data-id=witek]').tap();
    await click('reset');await click('fresh');await p.reload();
    assert.deepEqual(await state(),[3,'witek',1,20,'town']);
    const all=JSON.parse(await get(current));
    assert.deepEqual(all.slots.alex.shift,original.slots.alex.shift);
    assert.deepEqual(all.extraProfiles['2'].slots.witek,JSON.parse(second));
    assert.equal(all.extraProfiles['3'].slots.jagna.day,1);
    assert.equal(await get(legacy),fixture);
    assert.ok((await writes()).every(k=>k===current));
    assert.deepEqual(await p.evaluate(()=>Object.keys(localStorage).sort()),[legacy,current].sort());
    // Unknown fields and independent profile selection survive an account restore.
    all.extraProfiles['2'].unknown={award:'Wisła'};all.selectedProfile=2;
    await put(current,JSON.stringify(all));await p.reload();
    assert.deepEqual(await writes(),[]);
    assert.equal(await p.evaluate(()=>JSON.stringify(game)),second);
    await switchTo(1);
    assert.deepEqual(JSON.parse(await get(current)).extraProfiles['2'].unknown,{award:'Wisła'});
    const prior=await get(current);
    await open('?full');await switchTo(3);
    assert.deepEqual(await state(),[1,'alex',6,99,'work']);
    assert.equal(await get(current),prior);
    await open();
    await click('settings');await click('home');
    for(const [width,height] of [[320,568],[844,390],[1366,800]]){
      await p.setViewportSize({width,height});
      for(const lang of ['en','tr','de','vi','zh']){
        await p.evaluate(l=>{prefs.language=l;prepareLanguage();redraw(false,{save:false})},lang);
        await assertSize();await click('profiles');await assertSize();await click('close');
      }
    }
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'3 profiles, same and different characters, mid-chat and shift, reload, reset, account restore, quota and 5 languages passed');
  }finally{await browser.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

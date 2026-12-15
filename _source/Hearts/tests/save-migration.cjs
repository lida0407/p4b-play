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
    await open();
    assert.equal(await get(current),null);
    assert.deepEqual(await writes(),[]);
    await put(legacy,fixture);
    await open('?full');
    assert.equal(await get(legacy),fixture);
    assert.equal(await get(current),null);
    assert.deepEqual(await p.evaluate(()=>[game.me,game.day,game.shift.task,noSave]),['alex',6,1,true]);
    await open();
    assert.deepEqual(await writes(),[current]);
    assert.equal(await get(current),fixture);
    assert.equal(await get(legacy),fixture);
    // An expanded build adds only fresh contacts. Compare every released
    // field, including the complete state of every pre-existing relationship.
    const expected=await p.evaluate(old=>{
      for(const saved of Object.values(old)){
        const fresh=newGame(saved.me,saved.wear,saved.seed);
        for(const key of ['friends','pals'])saved[key]={...fresh[key],...saved[key]};
      }
      return old;
    },original.slots);
    assert.deepEqual(await p.evaluate(()=>slots),expected);
    assert.deepEqual(await p.evaluate(()=>[game.me,game.stage,game.day,game.morning.job,game.shift.task,
      game.friends.ola.n,game.savedWords[0].key,game.coins]),['alex','work',6,'market',1,1,'kawę',99]);
    await click('work-help');
    const changed=await get(current);
    assert.ok(JSON.parse(changed).slots.alex.shift.usedHint);
    assert.equal(await get(legacy),fixture);
    assert.ok((await writes()).every(k=>k===current));
    await p.reload();
    assert.deepEqual(await writes(),[]);
    assert.equal(await get(current),changed);
    assert.equal(await p.evaluate(()=>game.shift.usedHint),true);

    // Simulate an account restore between loads, including a future save field.
    const restored=JSON.stringify({...original,active:'maja',future:{badge:'river'}},null,2);
    await put(current,restored);
    await p.reload();
    assert.deepEqual(await writes(),[]);
    assert.equal(await get(current),restored);
    assert.deepEqual(await p.evaluate(()=>[game.me,game.day]),['maja',2]);
    for(const action of ['settings','home','reset','fresh'])await click(action);
    const fresh=JSON.parse(await get(current));
    assert.deepEqual(fresh.future,{badge:'river'});
    assert.deepEqual(fresh.slots.alex,expected.alex);
    assert.equal(fresh.slots.maja.day,1);
    assert.equal(fresh.slots.maja.diary.length,0);
    assert.equal(await get(legacy),fixture);
    assert.ok((await writes()).every(k=>k===current));
    await p.reload();
    assert.deepEqual(await p.evaluate(()=>[game.me,game.day]),['maja',1]);
    // Presence is checked with === null. A present value never triggers fallback.
    await put(current,'');
    await p.reload();
    assert.deepEqual(await writes(),[]);
    assert.equal(await get(current),'');
    assert.equal(await get(legacy),fixture);
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'released save, exact copy, quota fallback, reload, restore precedence and reset passed');
  }finally{await browser.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

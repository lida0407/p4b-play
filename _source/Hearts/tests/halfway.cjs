// Two-profile save from public 2e359aa. Witek has finished a tea errand and planted seeds.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const released=fs.readFileSync(path.join(__dirname,'fixtures/released-2e359aa.json'),'utf8');
const build=path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawPhone/index.html'));

async function run(engine){
  const b=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.setDefaultTimeout(7500);
    const site='http://127.0.0.1:58447/play/heart/';
    await p.route('**/*',route=>{
      const url=route.request().url();
      if(!url.startsWith(site))return route.abort();
      const f=url.slice(site.length);
      if(f==='index.html')return route.fulfill({path:build,contentType:'text/html'});
      if(/^media\/[a-f0-9]{24}\.(webp|mp3)$/.test(f))return route.fulfill({path:path.join(path.dirname(build),f)});
      return route.fulfill({body:'<title>Test</title>',contentType:'text/html'});
    });
    const tap=async(sel)=>{
      const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
      await p.locator(root+' '+sel).first().tap();
      assert.deepEqual(errors,[]);
    };
    const act=(a,id='')=>tap('[data-do="'+a+'"]'+(id?'[data-id="'+id+'"]':''));
    const load=()=>p.evaluate(()=>localStorage.getItem('p4b.hearts.1'));
    const open=async data=>{
      await p.goto(site+'start');
      await p.evaluate(s=>localStorage.setItem('p4b.hearts.1',s),data);
      await p.goto(site+'index.html');
      assert.equal(await load(),data);
    };
    await open(released);
    const layout=async()=>assert.ok(await p.evaluate(()=>sheet.open&&sheet.scrollWidth<=sheet.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1));
    await act('relationships');await act('half-gallery');
    assert.equal(await p.locator('.halfTile').count(),19);
    await act('half-preview','pola-witek');
    await tap('[data-word=planetę]');assert.match(await p.locator('#lookup').innerText(),/planeta/);await act('word-close');
    await act('moment-zoom');await layout();await act('moment-zoom');
    await act('half-preview','leon-nika');
    assert.equal(await p.locator('[data-do=half-keep]').count(),0);
    await act('close');
    assert.equal(await load(),released);
    const total=await p.evaluate(async()=>{
      const check=(v,m)=>{if(!v)throw Error(m)};
      let count=0;
      for(const [key,s] of Object.entries(HALFWAY)){
        const pic=new Image();pic.src=ASSETS['halfway-'+key];await pic.decode();
        check(pic.naturalWidth>=700&&pic.naturalHeight>pic.naturalWidth,key);
        check(s.outing===PAIRS[key].title&&s.dialogue.length===2,'pair '+key);
        for(const [id,line] of [[COACH,s.title],...s.dialogue]){
          check(AUDIO[id+'|'+pl(line)],line);
          for(const token of pl(line).toLowerCase().match(/\p{L}+/gu))
            check(DICT[token]&&AUDIO['word|'+token],token);
        }
        for(const me of key.split('-')){
          const id=key.split('-').find(x=>x!==me);
          for(const [date,visit] of [[false,4],[true,1],[true,4]]){
            const g=newGame(me,0,234),f=g.friends[id];
            Object.assign(f,{n:5,dating:true,dates:2});
            enter(g,'cafe');g.visit.id=id;g.visit.done=true;
            check(startMeeting(g,id,visit,date),'start '+key);
            check(!keepHalfway(g,key),'unfinished');
            changeStep(g,'choose');check(chooseReply(g,1),'choice');
            changeStep(g,'response');check(resolveMeeting(g),'resolve');
            if(!date||visit!==4){
              check(!halfwayInvite(g)&&!keepHalfway(g,key),'unexpected '+key);
              continue;
            }
            const before=JSON.stringify([g.scene,g.friends,g.stage,g.day,g.coins,g.partner,g.romance]);
            check(halfwayDate(g)===key&&halfwayInvite(g)&&keepHalfway(g,key),'date '+key);
            check(!keepHalfway(g,key)&&halfwayCollected(g).length===1,'duplicate');
            check(JSON.stringify([g.scene,g.friends,g.stage,g.day,g.coins,g.partner,g.romance])===before,'changed date');
            const books=[];g.stage='ending';g.scene=null;
            check(archiveYear(books,g)===0&&halfwaySaved(books[0],key)===1,'archive '+key);
            count++;
          }
        }
      }
      return count;
    });
    assert.equal(total,38);
    for(const [width,height] of [[320,568],[844,390],[1340,820]]){
      await p.setViewportSize({width,height});
      for(const lang of ['en','de','tr','vi','zh']){
        await p.evaluate(lang=>{prefs.language=lang;prepareLanguage();halfwayGallery()},lang);
        await layout();
        await p.evaluate(()=>{
          for(const key of halfwayKeys){
            showHalfway(key,'preview');
            if(sheet.scrollWidth>sheet.clientWidth+1)throw Error('overflow '+key+' '+language());
            if(sheet.querySelectorAll('.momentSpeech').length!==2)throw Error(key);
          }
        });
        await act('close');
      }
    }
    await p.setViewportSize({width:390,height:844});
    await p.evaluate(()=>{
      prefs.language='en';prepareLanguage();
      game.visit.id='pola';game.visit.done=true;
      Object.assign(game.friends.pola,{n:5,dating:true,dates:2});
      redraw(false);
    });
    await act('outing');await tap('[data-do=visit][data-n="4"]');await act('plan-date');
    await act('next');
    const words=await p.evaluate(()=>puzzleWords(game).w.length);
    for(let i=0;i<words;i++)await tap('[data-do=word][data-n="'+i+'"]');
    await tap('[data-do=choose][data-n="0"]');await act('next');await act('resolve');
    const before=await load();
    await act('half-date');await act('close');assert.equal(await load(),before);
    await act('half-date');await act('half-keep');await act('moment-album');await act('half-replay','pola-witek');
    await act('close');
    const saved=await load();assert.ok(saved.length<900000);
    const old=JSON.parse(released),current=JSON.parse(saved);
    assert.deepEqual(current.slots,old.slots);
    const w=current.extraProfiles[2].slots.witek;
    assert.deepEqual(w.halfway,{'pola-witek':1});
    for(const key of ['bag','errands','harvestDay'])assert.deepEqual(w[key],old.extraProfiles[2].slots.witek[key]);
    await p.reload();await act('relationships');await act('moment-album');await act('half-replay','pola-witek');
    assert.equal(await load(),saved);
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'19 illustrations, 38 date routes, platonic and other outings, translations, zoom, released profiles, shop, album and reload passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

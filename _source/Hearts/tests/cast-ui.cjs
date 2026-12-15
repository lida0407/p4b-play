// Isolated profiles. Local runs intercept every request, including media.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const released=fs.readFileSync(path.join(__dirname,'fixtures/released-992b8a5.json'),'utf8');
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
    assert.deepEqual(await p.evaluate(()=>[game.me,game.visit.id,game.stage,Object.keys(game.friends).length,Object.keys(game.pals).length]),
      ['alex','bruno','local',13,14]);
    await p.evaluate(()=>{storeGame()});
    const updated=JSON.parse(await load()),old=JSON.parse(released).slots.alex;
    assert.deepEqual(updated.slots.alex.friends.bruno,old.friends.bruno);
    assert.deepEqual(updated.slots.alex.scene,old.scene);
    await open(JSON.stringify({prefs:{muted:true,music:false,motion:false,autoplay:false}}));
    const totals=await p.evaluate(async()=>{
      let images=0,lines=0,moments=0;
      const check=(ok,message)=>{if(!ok)throw Error(message)};
      function spoken(id,line){
        const key=id+'|'+pl(line);
        check(AUDIO[key],key);
        for(const word of pl(line).toLowerCase().match(/\p{L}+/gu))check(DICT[word]&&AUDIO['word|'+word],word);
        lines++;
      }
      for(const [id,c] of Object.entries(ARRIVALS)){
        const intro=chatEntry(id,'arrival');
        check(intro.question===bilingual(c.question),id);
        spoken(id,intro.question);
        for(const [i,[a,b]] of intro.answers.entries()){
          check(a===bilingual(c.choices[i].answer)&&b===bilingual(c.choices[i].reply),id);
          spoken(id,b);for(const me of IDS)if(me!==id)spoken(me,a);
        }
        for(const key of ['fullBody','summer','shock','panic','blush','laughter']){
          const img=new Image();img.src=ASSETS[id+'-'+key];await img.decode();
          check(img.naturalWidth>100,id);images++;
        }
        check(FRAMES[id]&&BAG_TASTES[id]&&CALL_DAYS[id]&&NIGHT_TASTE[id],id);
      }
      for(const me of IDS)for(const id of IDS)if(me!==id){
        for(const s of [...STORIES[id],outings(me,id)[4]]){
          spoken(id,s.focus);spoken(id,s.start);
          for(const a of s.answers){spoken(me,a.line);spoken(id,a.reply)}
        }
        for(const kind of ROMANCE_KINDS){
          const m={me,id,kind,day:100,choice:0},script=romanceScript(me,id,kind);
          check(momentDetails(m).every(Boolean),me+'/'+id);
          spoken(id,script.question);
          for(const [a,b] of script.choices){spoken(me,a);spoken(id,b)}
          const html=momentPicture(m);
          for(const [,key] of html.matchAll(/data-art="([^"]+)"/g))check(ASSETS[key],key);
          moments++;
        }
      }
      return {images,lines,moments};
    });
    const checkView=async()=>{
      const issues=await p.evaluate(async()=>{
        const bad=[];
        for(const el of app.querySelectorAll('img[data-art]')){
          try{await el.decode()}catch{bad.push(el.dataset.art)}
        }
        if(document.documentElement.scrollWidth>innerWidth+2)bad.push('horizontal overflow');
        if(app.textContent.includes('undefined'))bad.push('undefined');
        return bad;
      });
      assert.deepEqual(issues,[]);assert.deepEqual(errors,[]);
    };
    for(const [width,height] of [[390,844],[1366,800]]){
      await p.setViewportSize({width,height});
      await open(JSON.stringify({prefs:{muted:true,music:false,motion:false,autoplay:false}}));
      assert.equal(await p.locator('[data-do=pick]').count(),14);
      for(const id of ['pola','anka','felek','roza','nika','daria','jagna','witek']){
        await act('pick',id);await act('wear-next');
        assert.equal(await p.locator('.portrait img').getAttribute('data-art'),'body-'+id+'1');
        if(['roza','nika','daria','jagna'].includes(id)){
          await act('wear-next');await checkView();
          assert.equal(await p.locator('.portrait img').getAttribute('data-art'),'body-'+id+'2');
        }
        await act('wear-next');await checkView();
      }
      await act('begin');await checkView();await p.reload();
      assert.equal(await p.evaluate(()=>game.me),'witek');
      await checkView();
      for(const id of await p.evaluate(()=>Object.keys(ARRIVALS))){
        await p.evaluate(id=>{
          game=newGame(id==='witek'?'pola':'witek');
          enter(game,'cafe');game.visit.id=id;
          const d=drill(game);tryDaily(game,d.list.indexOf(d.answer));
          game.visit.chat={key:'arrival',choice:null};redraw(false);
        },id);
        await checkView();
        await act('chat-answer');await checkView();
        assert.equal(await p.locator('.comicCards .single').count(),1);
        if(await p.evaluate(id=>!!CAST[id],id)){
          await p.evaluate(id=>{startMeeting(game,id);changeStep(game,'choose');redraw(false)},id);
          await checkView();
        }
      }
    }
    console.log(engine.name(),totals,'phone, desktop, released save, new save and all 16 encounters passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

// Run against the phone build in a fresh offline browser.
const {chromium,webkit}=require('playwright');
const path=require('node:path');
const assert=require('node:assert/strict');

const file=path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawPhone/index.html'));

async function run(engine){
  const b=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.setDefaultTimeout(7500);
    const base='http://127.0.0.1:58447/play/heart/';
    await p.route('**/*',route=>{
      const url=route.request().url();
      if(!url.startsWith(base))return route.abort();
      const f=url.slice(base.length);
      if(f==='index.html')return route.fulfill({path:file,contentType:'text/html'});
      if(/^media\/[a-f0-9]{24}\.(webp|mp3)$/.test(f))return route.fulfill({path:path.join(path.dirname(file),f)});
      return route.abort();
    });
    await p.goto(base+'index.html');
    await p.waitForFunction(()=>!document.getElementById('startup'));
    const tap=async sel=>{
      const root=await p.evaluate(()=>sheet.open?'#sheet':'#app');
      await p.locator(root+' '+sel).first().tap();
      assert.deepEqual(errors,[]);
    };
    const routes=await p.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      let count=0;
      for(const me of IDS)for(const key of ['gym','pool'])for(let episode=0;episode<2;episode++){
        const topic=SPORT_TALKS[key][episode],size=topic.roles.length;
        for(let mask=0;mask<2**size;mask++){
          const g=newGame(me,0,9+mask);
          g.progress[key]=episode;enter(g,key);
          // Both sides of the daily exercise must offer exactly the same group.
          const team=sportsGroup(g).state;
          check(team.episode===episode&&new Set([me,...team.people]).size===size+1,'casting');
          if(mask%2){
            const d=drill(g);tryDaily(g,d.list.indexOf(d.answer));
            check(JSON.stringify(sportsGroup(g).state)===JSON.stringify(team),'group changed after exercise');
          }
          const snapshot=()=>JSON.stringify([g.coins,g.day,g.progress,g.friends,g.pals,g.visit.id,g.visit.done,g.diary,g.partner,g.stage]);
          const before=snapshot();
          check(advanceSportsGroup(g,'group-open'),'opening');
          let replies=0,last;
          for(let step=0;step<18;step++){
            const t=sportsGroup(g),row=t.lines[step];
            check(t.state.step===step&&row&&AUDIO[row.id+'|'+pl(row.line)],'voice at '+step);
            check(g.lessons.some(l=>pl(l.line)===pl(row.line)),'missing lesson');
            check(TRANSLATIONS[en(row.line)],en(row.line));
            for(const word of pl(row.line).toLowerCase().match(/\p{L}+/gu))check(DICT[word]&&AUDIO['word|'+word],word);
            if(t.done){last=row;break}
            if(row.options){
              check(row.id===team.people[replies],'wrong addressee');
              const choice=(mask>>replies)&1;
              check(!advanceSportsGroup(g,'group-next',0,step),'unanswered question skipped');
              check(advanceSportsGroup(g,'group-reply',choice,step),'reply blocked');
              check(!advanceSportsGroup(g,'group-reply',choice,step),'stale click');
              const branch=sportsGroup(g).lines;
              check(branch[step+1].id===me&&branch[step+1].line===row.options[choice]&&
                branch[step+2].id===row.id&&branch[step+2].line===topic.turns[replies][choice+1][1],'wrong response');
              replies++;
            }else check(advanceSportsGroup(g,'group-next',0,step),'next');
          }
          check(last&&replies===size&&snapshot()===before,'side effects or incomplete');
          const end=JSON.stringify(g);
          advanceSportsGroup(g,'group-open');check(JSON.stringify(g)===end,'replay changed game');
          count++;
        }
      }
      const g=newGame('alex');enter(g,'cafe');check(!sportsGroup(g),'other location');
      return count;
    });
    assert.equal(routes,336);
    const press=act=>tap('[data-do="'+act+'"]');
    for(const [w,h,key,episode] of [[320,568,'gym',0],[390,844,'pool',0],[844,390,'gym',1],[1366,800,'pool',1]]){
      await p.setViewportSize({width:w,height:h});
      const [person,expected]=await p.evaluate(({key,episode})=>{
        Object.assign(prefs,{muted:true,music:false,motion:false,autoplay:false});
        game=newGame('roza',0,124);
        if(episode){game.progress[key]=1;game.day=6}
        enter(game,key);redraw(false);
        return [game.visit.id,sportsGroup(game).state.people.length+1];
      },{key,episode});
      if(episode){
        await press('sport-view');await press('sport-try');
      }
      await press('group-open');
      assert.equal(await p.locator('.groupCast figure').count(),expected);
      await press('group-next');
      await tap('.groupCurrent [data-word]');
      assert.ok(await p.locator('#lookup').isVisible());
      await p.locator('#lookup [data-do=word-close]').first().tap();
      await tap('[data-do=group-reply][data-n="1"]');
      const saved=await p.evaluate(()=>game.visit.group);
      await p.reload();
      await p.waitForFunction(()=>!document.getElementById('startup'));
      assert.deepEqual(await p.evaluate(()=>game.visit.group),saved);
      await press('group-open');
      for(let i=0;i<15;i++){
        const result=await p.evaluate(async()=>{
          const {state,lines,done}=sportsGroup(game),row=lines[state.step];
          for(const img of sheet.querySelectorAll('img'))await img.decode();
          if(sheet.scrollWidth>sheet.clientWidth+2||document.documentElement.scrollWidth>innerWidth+2)throw Error('overflow');
          if(sheet.querySelector('.groupCurrent .groupPolish').textContent!==pl(row.line))throw Error('wrong text');
          if(sheet.querySelector('figure.speaking img').dataset.art!==row.id+'-'+game.visit.key+'-front')throw Error('speaker');
          return done?'close':row.options?'group-reply':'group-next';
        });
        if(result==='close')break;
        await press(result);
      }
      await tap('.groupBody [data-do=close]');
      assert.deepEqual(await p.evaluate(()=>[game.visit.id,game.visit.done,game.coins,sportsGroup(game).done]),[person,false,20,true]);
      const n=await p.evaluate(()=>{const d=drill(game);return d.list.indexOf(d.answer)});
      await tap('[data-do=daily][data-n="'+n+'"]');
      await press('group-open');await press('close');
      assert.deepEqual(await p.evaluate(()=>[game.visit.id,game.visit.done,game.coins,game.day]),[person,true,26,episode?6:1]);
      if(episode){
        await press('afternoon');
        assert.deepEqual(await p.evaluate(()=>[game.day,game.stage,game.morning.id]),[6,'town',person]);
      }else{
        await press('meet');assert.equal(await p.evaluate(()=>game.scene.id),person);
      }
    }
    assert.deepEqual(errors,[]);
    console.log(engine.name(),routes,'branches, four layouts, conversation, dictionary, reload, normal chapters and weekend slots passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

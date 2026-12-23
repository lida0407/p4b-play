// Isolated profiles. Local runs intercept every request, including media.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const released=fs.readFileSync(path.join(__dirname,'fixtures/released-9ecfc3f.json'),'utf8');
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
    await p.goto(site+'index.html');
    assert.equal(await load(),null);
    const chip=p.locator('#app select[data-language]');
    assert.equal(await chip.inputValue(),'en');
    await chip.selectOption('de');
    await p.reload();
    assert.equal(await chip.inputValue(),'de');
    assert.equal(JSON.parse(await load()).active,null);
    await act('begin');
    const markers=p.locator('.landmark span');
    const german=await markers.allTextContents();
    assert.equal(german.length,16);
    assert(german.includes('Zuhause'));
    await act('settings');
    await p.locator('#sheet [data-pref="plMap"]').check();
    await act('close');
    assert.deepEqual(await markers.allTextContents(),await p.evaluate(()=>PLACE_WORDS.map(pl)));
    assert.equal(JSON.parse(await load()).prefs.language,'de');
    // Cafe encounter captured on 9ecfc3f. Reading an old save must not rewrite it.
    const original=JSON.parse(released);
    await open(released);
    // The first deliberate save adds profiles and the expanded cast. Compare every
    // old field plus the known default contacts from the last release.
    const defaults=require('./fixtures/released-6b9805d.json').slots.alex;
    original.lastPlayed=original.active;original.selectedProfile=1;
    for(const key of ['friends','pals'])original.slots.alex[key]={...defaults[key],...original.slots.alex[key]};
    const polish=()=>p.locator('main [data-word]').allTextContents();
    const lesson=await polish();
    assert(lesson.join(' ').includes('Na miejscu czy na wynos'));
    const expected=[
      ['de','Hier oder zum Mitnehmen?','Kaffee','Tisch'],
      ['tr','Burada mı, paket mi?','kahve','masa'],
      ['vi','Dùng tại đây hay mang đi?','cà phê','ban nay'],
      ['zh','在这里喝还是带走？','咖啡','桌子'],
      ['en','For here or to go?','coffee','table']
    ];
    for(const [id,line,coffee,table] of expected){
      await act('settings');
      await p.locator('#sheet select[data-language]').selectOption(id);
      await act('close');
      assert.deepEqual(JSON.parse(await load()),{...original,prefs:{...original.prefs,language:id}});
      await p.reload();
      assert.equal(await p.locator('html').getAttribute('lang'),id==='zh'?'zh-Hans':id);
      assert((await p.locator('main').innerText()).includes(line),id+' dialogue');
      assert.deepEqual(await polish(),lesson);
      await act('journal');
      await p.fill('#sheet input.search',table);
      assert((await p.locator('#phrases').innerText()).includes('Czy ten stolik jest wolny'));
      await act('dictionary');
      await p.fill('#lexicon',coffee);
      await tap('#entries [data-word="kawę"]');
      assert.equal(await p.locator('#lookup h3').first().textContent(),coffee);
      assert.equal(await p.locator('#lookup [data-do=pronounce][data-id="kawę"]').count(),2);
      await act('word-close');
      await act('close');
      // A lookup counts as a hint in the released game. The answer remains in Polish.
      const after=JSON.parse(await load()).slots.alex;
      assert.equal(after.visit.usedHint,true);
      for(const field of ['coins','day','stage','friends','lessons','savedWords']){
        assert.deepEqual(after[field],original.slots.alex[field]);
      }
      // Restore just the original visit so the next switch also checks a pristine slot.
      await open(JSON.stringify({...original,prefs:{...original.prefs,language:id}}));
    }
    // Practice responses use the same Polish voices as the rest of the phone.
    // They never schedule the evening or take the place of a regular invitation.
    assert.deepEqual(await p.evaluate(()=>IDS.flatMap(id=>Object.values(FOLLOW_UPS)
      .filter(([line])=>!AUDIO[id+'|'+pl(line)]||!TRANSLATIONS[en(line)])
      .map(([line])=>[id,line]))),[]);
    for(const cue of ['thanks','recap','ask']){
      await p.evaluate(cue=>{
        game=newGame('alex',0,119);
        prefs.language='vi';prepareLanguage();
        game.friends.ola.n=1;
        game.day=2;
        game.diary=[{evening:cue==='ask'?{}:{sender:'ola',guest:'ola',flavour:'plain',stay:cue==='recap'}}];
        if(!startEvening(game)||game.inbox.cue!==cue)throw Error('Missing '+cue);
        redraw(false);
      },cue);
      const before=JSON.parse(await load()).slots.alex.friends;
      await act('phone');
      assert.equal(await p.locator('#modalHeading').textContent(),'Tin nhắn');
      assert.equal(await p.locator('[data-do="text-back"]').count(),cue==='ask'?5:0);
      assert.equal(await p.locator('#app .phoneLink').getAttribute('aria-label'),'Điện thoại');
      await act('close');
      assert.deepEqual(JSON.parse(await load()).slots.alex.friends,before);
      await act('phone');
      const replies=p.locator('#sheet [data-do="text-follow-up"]');
      assert.equal(await replies.count(),cue==='ask'?0:3);
      if(cue==='ask'){await act('close');continue}
      const choice=await p.evaluate(()=>{
        const choices=followUpChoices(game),picked=choices.find(c=>c.bonus)||choices[0];
        return {...picked,line:FOLLOW_UPS[picked.key][0]};
      });
      await tap('.followUps [data-word]');
      await act('word-close');
      assert.equal(await replies.count(),3);
      await act('text-follow-up',choice.key);
      assert.equal(await replies.count(),0);
      assert((await p.locator('#sheet .outgoing').innerText()).includes(choice.line.split('|')[0]));
      assert.equal((await p.locator('.sentReply').innerText()).includes('+1'),!!choice.bonus);
      const saved=JSON.parse(await load()).slots.alex;
      assert.equal(saved.evening.reply,null);assert.equal(saved.evening.guest,null);
      assert.equal(saved.friends.ola.heartChange||0,choice.bonus);
      assert(saved.lessons.some(t=>t.line===choice.line));
      await p.reload();await act('phone');
      assert.equal(await replies.count(),0);
      assert.equal(await p.locator('#sheet .sentReply').count(),1);
      assert.deepEqual(JSON.parse(await load()).slots.alex,saved);
      await act('close');
    }
    const concert=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/released-56cccc1.json')));
    concert.prefs.language='tr';
    await open(JSON.stringify(concert));
    await act('moment');
    assert.match(await p.locator('.momentScene').innerText(),/Pocałuj mnie/);
    assert.match(await p.locator('.momentScene').innerText(),/Beni öp/);
    await act('close');
    assert.deepEqual(JSON.parse(await load()),concert);
    const future={...original,moreData:[42],prefs:{...original.prefs,language:'unknown'}};
    await open(JSON.stringify(future));
    assert.equal(await p.locator('html').getAttribute('lang'),'en');
    await act('settings');
    await p.locator('#sheet select[data-language]').selectOption('zh');
    assert.deepEqual(JSON.parse(await load()).moreData,[42]);
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'5 languages, released visit, Polish answers, dictionary, phrase search, phone replies, preference and save compatibility passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

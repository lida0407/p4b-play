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
    await act('phone');
    const before=await load();
    await act('stickers');
    await act('sticker-with','ola');
    await tap('[data-word=ogórkiem]');await act('word-close');
    await tap('[data-do=sticker-pick][data-n="2"]');
    await tap('[data-word=wstyd]');await act('word-close');
    assert.equal(await load(),before);
    await act('sticker-send');
    const after=JSON.parse(await load()).slots.alex;
    for(const k of ['day','coins','stage','scene','partner','friends','pals','inbox','evening','morning','visit','diary','bag'])
      assert.deepEqual(after[k],JSON.parse(before).slots.alex[k],k);
    assert(after.lessons.some(t=>t.line.startsWith('Ale wstyd!|')));
    assert(after.lessons.some(t=>t.line.includes('ogórkiem')));
    await act('sticker-again');await act('sticker-next');await act('phone');await act('close');
    await p.reload();
    assert.deepEqual(JSON.parse(await load()).slots.alex,after);
    for(const [width,height] of [[320,568],[844,390],[1230,800]]){
      await p.setViewportSize({width,height});
      const result=await p.evaluate(async()=>{
        const seen=new Set(),messages=new Set(),check=async()=>{
          await document.fonts.ready;
          if(sheet.scrollWidth>sheet.clientWidth+1)throw Error('Horizontal scroll '+language());
          for(const img of sheet.querySelectorAll('.comicFace img')){
            await img.decode();
            const r=img.parentElement.getBoundingClientRect();
            if(r.width<42||Math.abs(r.height-r.width)>1||img.naturalWidth!==img.naturalHeight)throw Error('Sticker size');
            seen.add(img.dataset.art+img.parentElement.className);
          }
        };
        for(const [ix,me] of IDS.entries()){
          game=newGame(me);
          Object.assign(prefs,{language:Object.keys(LANGUAGE_NAMES)[ix%5],motion:false,autoplay:false});
          prepareLanguage();redraw(false);
          phoneView(false);sheet.querySelector('[data-do=stickers]').click();
          if(!sheet.querySelector('.comicRoom'))throw Error('Missing on empty phone');
          const id=IDS[(ix+1)%IDS.length];
          sheet.querySelector('[data-id="'+id+'"][data-do=sticker-with]').click();
          for(const [,line] of COMICS.jokes[id]){
            await check();
            const rendered=sheet.querySelector('.comicBubble div[lang=pl]').textContent;
            if(rendered!==pl(line))throw Error(rendered);
            messages.add(line);
            sheet.querySelector('[data-do=sticker-next]').click();
          }
          for(const who of [id,me])for(const [,line] of [...COMICS.reactions,...COMICS.jokes[who]]){
            if(!AUDIO[who+'|'+pl(line)]||!TRANSLATIONS[en(line)])throw Error(line);
            for(const word of pl(line).toLowerCase().match(/\p{L}+/gu))
              if(!DICT[word]||!AUDIO['word|'+word])throw Error(word);
          }
          for(let n=0;n<4;n++){
            sheet.querySelector('[data-do=sticker-pick][data-n="'+n+'"]').click();
            await check();
            sheet.querySelector('[data-do=sticker-send]').click();
            await check();
            sheet.querySelector('[data-do=sticker-again]').click();
          }
          closeSheet();
          let count=0;
          for(const row of CHATS[id])for(const choice of [null,0,1]){
            game.visit={id,chat:{key:row.key,choice}};
            const html=chatBox(game);
            if(html.includes('comicFace')){
              if(choice===null||!html.includes(CAST[id].arrival?id+'-':'sticker-'+id))throw Error('Wrong punchline');
              count++;
            }
          }
          if(count<2)throw Error('Missing chat stickers for '+id);
          game.visit=null;
          game.stage='evening';game.friends[id].n=2;
          game.evening={guest:id,step:'done',activity:{key:'cards',index:0,reply:NIGHT_TASTE[id][3]}};
          redraw(false);
          if(!app.querySelector('.comicCards')||!app.querySelector('[data-do=late-open]')||!app.querySelector('[data-do=sleep]'))throw Error('Card night');
          if(storyPack.cardJoke(id,{key:'tea'})||storyPack.cardJoke('zofia',game.evening.activity))throw Error('Unrelated activity');
        }
        return [seen.size,messages.size];
      });
      assert.deepEqual(result,[56,28]);
    }
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'released save, dictionary, 56 stickers, 28 messages, 5 languages, 3 layouts and card nights passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

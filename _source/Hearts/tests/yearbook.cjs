const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const scripts=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets','yearbook','yearbook-ui'];
const run=scripts.map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+`
const copy=x=>JSON.parse(JSON.stringify(x));
const yearbooks=[],album=[],slots={};
let game=null,picked='alex',wear=0,pose=0;
function storeGame(){slots[game.me]=game}
function launch(fresh){assert.equal(fresh,false);game=slots[picked]||newGame(picked,wear);storeGame()}
const present=g=>{
  const before=JSON.stringify(g),index=archiveYear(yearbooks,g);
  assert.equal(archiveYear(yearbooks,copy(g)),index);
  assert.equal(JSON.stringify(g),before);
  const book=copy(yearbooks[index]);
  assert.ok(book&&book.memory&&yearTitle(book)&&yearResult(book));
  assert.ok(JSON.stringify(book).length<12000);
  for(const p of [null,...book.pictures]){
    const photo=yearPicture(book,p);
    assert.ok(photo.art&&photo.text&&photo.title&&photo.day>=1&&photo.day<=YEAR_END);
    assert.ok(!photo.text.includes('undefined'));
  }
  return book;
};
const waitToDay=(g,day)=>{while(g.day<day){assert.ok(endDay(g));assert.equal(g.stage,'town')}};
const meet=g=>{
  const id=encounter(g);
  assert.ok(enter(g,'cafe'));
  const d=drill(g);assert.ok(tryDaily(g,d.list.indexOf(d.answer)));
  if(g.friends[id]){
    assert.ok(startMeeting(g,id));changeStep(g,'choose');assert.ok(chooseReply(g,0));
    changeStep(g,'response');assert.ok(resolveMeeting(g));
  }
  assert.ok(endDay(g));return id;
};
const work=g=>{
  assert.ok(startShift(g,'cafe'));
  while(!g.shift.wage){
    for(const n of shiftTask(g).targets)assert.ok(tryWork(g,n));
    assert.ok(nextDuty(g));
  }
  if(startSpecial(g))assert.ok(solveSpecial(g,specialQuestion(g).answer));
  assert.ok(endDay(g));
};
const unseen=newGame('alex');assert.equal(archiveYear(yearbooks,unseen),-1);
assert.equal(archiveYear(yearbooks,null),-1);
for(const me of IDS){
  const g=newGame(me,0,5);
  delete g.flat;delete g.festivals;delete g.threads;delete g.savedWords;
  waitToDay(g,YEAR_END);assert.ok(endDay(g));
  const b=present(g);
  assert.equal(b.ending,'solo');assert.equal(b.pictures.length,0);
  assert.equal(b.people.length+b.study.total+b.jobs.length,0);
}
assert.equal(yearbooks.length,6);
const g=newGame('alex',5,42);
g.savedWords=[{key:'kawę',id:'word'}];
assert.ok(applyJob(g,'florist'));
while(!g.certificates?.florist){
  assert.ok(submitField(g,'florist',jobQuestion(g,'florist').answer));assert.ok(nextField(g,'florist'));
}
for(let i=0;i<8;i++)work(g);
assert.ok(buyDecor(g,'pot'));
assert.ok(startEvening(g));assert.ok(beginMeal(g,'bread'));
for(let i=0;i<3;i++)assert.ok(prepareFood(g,mealQuestion(g).answer));
assert.ok(endDay(g));
const ids=Array.from({length:11},()=>meet(g));
const partner=ids[0],f=g.friends[partner],pal=ids.find(x=>NEIGHBOURS[x]);
assert.equal(new Set(ids).size,11);
const line=learn(g,COACH,CITY_LINES.market[0]);
for(const day of [21,25,32,46,60]){
  waitToDay(g,day);recallRecord(g,line,true,false,day===21?'market':'practice');
}
for(const [key,event] of Object.entries(FESTIVALS)){
  waitToDay(g,1+91*event.season);
  assert.ok(startFestival(g,key,'solo'));assert.ok(festivalReply(g,1));assert.ok(finishFestival(g));
  assert.ok(endDay(g));
}
g.threads={};
for(const id of [partner,pal]){
  const h=g.threads[id]={history:[],step:0};
  for(let i=0;i<4;i++){const p=nextPlan(g,id);h.history.push({...p,day:44+i});}
}
f.n=2;
for(let i=0;i<3;i++){
  const h=g.threads[partner];h.step=i;
  h.history.push({...nextPlan(g,partner),date:i===2,day:48+i});
}
waitToDay(g,YEAR_END);
g.partner=partner;
Object.assign(f,{n:5,dating:true,steady:true,love:true,home:true,decisions:{home:0},dates:8});
assert.ok(endDay(g));
for(let i=0;i<3;i++)assert.ok(ballNext(g));
assert.equal(archiveYear(yearbooks,g),-1);
for(const vow of ['marry','engage','friends']){
  const play=copy(g);assert.ok(ballNext(play,vow));assert.ok(ballNext(play));assert.ok(ballNext(play));
  const b=present(play);
  assert.equal(b.ending,vow);assert.equal(b.people.length,11);
  assert.equal(b.people[0].id,partner);assert.equal(b.people[0].place,'cafe');
  assert.equal(b.people[0].day,10);assert.equal(b.people[0].firstChoice,0);
  assert.equal(b.meals,1);assert.deepEqual(b.furnishings,['pot']);
  assert.equal(b.jobs[0].count,8);assert.equal(b.jobs[0].grade,'Specialist');
  assert.equal(b.jobs[0].special,5);assert.equal(b.jobs[0].earnings,3*16+5*22);
  assert.equal(b.jobs[1].certificate,1);assert.equal(b.jobs[1].count,0);
  assert.equal(b.study.mastered,1);assert.ok(b.study.recalls>=1);assert.ok(b.study.independent>=1);
  assert.deepEqual(b.study.words,['kawę']);assert.ok(b.study.lines.some(t=>t.line===line.line));
  assert.equal(b.pictures.filter(p=>p.event).length,8);
  assert.equal(b.pictures.filter(p=>p.kind==='thread').length,3);
  assert.ok(b.pictures.some(p=>p.kind==='project'));
  assert.ok(b.pictures.some(p=>p.dish==='bread'));
  assert.equal(b.pictures.filter(p=>p.kind==='outing').length,1);
  slots[play.me]=play;
}
assert.equal(yearbooks.length,9);
const before=JSON.stringify(yearbooks);
game=slots.alex;slots.ola=newGame('ola',4,41);assert.ok(startShift(slots.ola,'market'));
const old=JSON.stringify(slots);
const switchTo=id=>yearbookAction('year-switch',{dataset:{id}});
assert.ok(switchTo('ola'));assert.equal(game.stage,'work');assert.equal(wear,4);
assert.ok(switchTo('alex'));assert.equal(game.stage,'ending');assert.equal(wear,5);
assert.equal(JSON.stringify(slots),old);
assert.ok(switchTo('leon'));assert.equal(game.day,1);assert.equal(wear,0);
slots.alex=newGame('alex');assert.equal(JSON.stringify(yearbooks),before);
console.log('Year albums OK · six solo years, three shared endings, eleven first meetings, eight events, careers, Polish recall and separate replay saves');
`,{assert,console});

if(process.argv[2]==='--browser')checkAlbumUI().catch(e=>{console.error(e);process.exit(1)});
async function checkAlbumUI(){
  const {chromium}=require('playwright');
  const {pathToFileURL}=require('node:url');
  const url=pathToFileURL(path.resolve(process.argv[3]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
  const out=path.resolve(__dirname,'../../.qa/hearts/yearbook');
  fs.mkdirSync(out,{recursive:true});
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:1366,height:948},hasTouch:true});
    p.setDefaultTimeout(7500);
    const errors=[];
    p.on('pageerror',err=>{errors.push(err.message);console.error(err.stack)});
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await p.goto(url);
    const tap=async(act,attr='')=>{
      const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
      await p.locator(root+' [data-do="'+act+'"]'+attr).first().tap();
      assert.deepEqual(errors,[]);
    };
    const shot=async label=>{
      await p.evaluate(async()=>{
        await document.fonts.ready;
        await Promise.all([...sheet.querySelectorAll('img')].map(img=>img.decode()));
      });
      const overflow=await p.evaluate(()=>[...document.querySelectorAll('dialog[open],.modalBody,.yearbook,.ybTab,.ybPrint,.ybCaption,.ybFloor,.ybRoster,.ybJob,.ybStats,.ybPeople,.flash,.ybFriend,.ybHeading')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+1).map(el=>el.className));
      assert.deepEqual(overflow,[],label);
      await p.screenshot({path:path.join(out,label+'.jpg'),quality:92,fullPage:true});
      assert.deepEqual(errors,[]);
    };
    // Load completed slots as an older build would have left them, without
    // any archive property. Keep a second player's unfinished work intact.
    const system=await p.evaluate(()=>{
      Object.assign(prefs,{music:false,motion:false,autoplay:false});
      const g=newGame('alex',5,52),solo=newGame('kasia',2,901),worker=newGame('ola',4,409);
      startShift(worker,'market');tryWork(worker,shiftTask(worker).targets[0]);
      g.day=364;g.stage='ending';g.scene={id:'ola',vow:'marry',romance:true,step:6};g.partner='ola';
      Object.assign(g.friends.ola,{n:5,dating:true,steady:true,love:true,home:true,vow:'marry',decisions:{home:0},dates:8,
        history:[{day:5,title:'A seat by the window',detail:STORIES.ola[0].answers[0].action,choice:0,visit:null}]});
      g.diary=Object.keys(g.friends).concat(PAL_IDS).map(id=>({id,place:'cafe'}));
      for(const id of PAL_IDS)g.pals[id].n=3;
      g.diary.push(...[...JOB_IDS,...JOB_IDS].map(job=>({job,place:job,wage:16})));
      g.festivals=Object.fromEntries(Object.entries(FESTIVALS).map(([k,f])=>[k,{day:f.season*91+77,choice:1,id:'ola',kind:'date'}]));
      g.savedWords=[{key:'kawę'}];g.discoveries.push('A ticket with a coffee stain','A spare key');
      for(const line of [FESTIVALS.film.clue,FESTIVALS.paper.host,FESTIVALS.garden.clue,FESTIVALS.stalls.clue])learn(g,COACH,line);
      g.diary.length=364;
      while(solo.stage==='town')endDay(solo);
      localStorage.setItem(SAVE,JSON.stringify({prefs,slots:{alex:g,ola:worker,kasia:solo},active:'alex',album:[{me:'alex',id:'ola',love:true,vow:'marry',route:0}]}));
      return JSON.stringify(worker);
    });
    await p.reload();assert.equal(await p.evaluate(()=>yearbooks.length),2);
    await tap('yearbook');
    for(const [width,height] of [[1366,948],[390,844],[320,670]]){
      await p.setViewportSize({width,height});
      for(const page of ['photos','friends','work','polish','replay']){
        await tap('year-page','[data-id="'+page+'"]');
        await shot(page+'-'+width);
        if(page==='photos'){
          await tap('year-page','[data-pic="1"]');
          assert.match(await p.locator('.ybCaption').innerText(),/Station café/);
        }
        if(page==='polish'){
          const term=p.locator('.yearbook .term').first();
          const word=await term.innerText();
          await term.tap();assert.equal(await p.locator('#wordTitle').innerText(),word);
          await tap('word-close');
          await tap('phrase','[data-slow]');assert.equal(await p.evaluate(()=>speech.playbackRate),.7);
          await tap('pronounce');assert.equal(await p.evaluate(()=>speech.src===AUDIO['word|kawę']),true);
        }
      }
    }
    await tap('year-switch','[data-id="ola"]');await p.reload();
    assert.equal(await p.evaluate(()=>JSON.stringify(game)),system);
    await tap('settings');await tap('home');await tap('album');
    await tap('yearbook','[data-n="1"]');await shot('independent');
    await tap('year-page','[data-id="replay"]');await tap('year-switch','[data-id="bruno"]');
    assert.deepEqual(await p.evaluate(()=>[game.me,game.day,yearbooks.length]),['bruno',1,2]);
    await tap('settings');await tap('home');await tap('pick','[data-id="alex"]');
    await tap('reset');await tap('fresh');await p.reload();
    assert.deepEqual(await p.evaluate(()=>[game.me,game.day,yearbooks.length,slots.kasia.stage,JSON.stringify(slots.ola)]),['alex',1,2,'ending',system]);
    await tap('settings');await tap('home');await tap('album');
    await tap('postcard');await tap('album');await tap('yearbook','[data-n="0"]');
    assert.equal(await p.locator('.ybCaption h3').innerText(),'Married');
    assert.deepEqual(errors,[]);
    console.log('Offline albums OK · legacy slots, all five pages at 320, 390 and 1366 px, slow Polish, word lookup, interrupted shift, switching and archived reset');
  }finally{await browser.close()}
}

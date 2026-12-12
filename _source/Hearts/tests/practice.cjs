// Run node tests/practice.cjs for logic, or append --browser [path/to/game.html]
// to exercise the packaged controls and offline audio in an isolated browser.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
const parts=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets','practice'];
const words=new Set(read('words.txt').trim().split('\n').map(s=>s.split(/[ (]/)[0]));
const run=parts.map(k=>read(k+'.js')).join('\n');
vm.runInNewContext(run+`
const recordings=new Set(),copy=g=>JSON.parse(JSON.stringify(g));
practiceLines((id,lines)=>{
  assert.equal(id,COACH);
  for(const line of lines){
    assert.equal(line.split('|').length,2);
    assert.ok(pl(line)&&en(line));
    for(const word of pl(line).toLowerCase().match(/\\p{L}+/gu))assert.ok(words.has(word),word);
    recordings.add(pl(line));
  }
});
assert.equal(recordings.size,15);
assert.deepEqual(PRACTICE_CASES.map(v=>v.key),['order','plans','trust']);
assert.deepEqual(PRACTICE_CASES.map(v=>v.right),[1,2,0]);
const modes=['independent','retry','hint','lookup'];
let runs=0;
for(const a of modes)for(const b of modes)for(const c of modes){
  const modes=[a,b,c];
  let g=newGame(IDS[runs%IDS.length],1,100+runs);
  assert.equal(practiceDeck(g).length,3);
  assert.equal(practiceHelp(g),false);
  assert.equal(practiceAnswer(g,0),null);
  assert.equal(practiceForward(g),false);
  assert.ok(startShift(g,'cafe'));
  const line=g.lessons.at(-1).line;
  const before=JSON.stringify(g),deck=practiceDeck(g);
  assert.equal(deck[0].line,line);
  const started=practiceBegin(g);
  assert.equal(practiceBegin(g,true),started);
  for(const [i,p] of PRACTICE_CASES.entries()){
    const wrong=(p.right+1)%3;
    assert.equal(practiceForward(g),false);
    assert.equal(practiceAnswer(g,99),null);
    assert.equal(practiceAnswer(g,NaN),null);
    assert.equal(practiceCurrent(g).key,p.key);
    assert.equal(new Set(practiceCurrent(g).order).size,3);
    if(modes[i]==='retry'){
      assert.equal(practiceAnswer(g,wrong),false);
      assert.equal(practiceAnswer(g,wrong),null);
    }
    if(modes[i]==='hint')assert.equal(practiceHelp(g,true),true);
    if(modes[i]==='lookup')assert.equal(practiceHelp(g),true);
    g=copy(g);
    assert.equal(practiceBegin(g),g.practice);
    assert.equal(practiceAnswer(g,p.right),true);
    assert.equal(practiceCurrent(g).independent,modes[i]==='independent');
    assert.equal(practiceAnswer(g,p.right),null);
    assert.equal(practiceHelp(g),false);
    g=copy(g);
    assert.ok(practiceForward(g));
    assert.equal(practiceForward(g),false);
  }
  assert.equal(practiceCurrent(g),undefined);
  assert.equal(practiceDeck(g).length,deck.length+3);
  const first=copy(g.practice.first);
  assert.equal(practiceScore(first),modes.filter(v=>v==='independent').length);
  assert.equal(practiceBegin(g).round,1);
  assert.equal(practiceBegin(g,true).round,2);
  for(const item of PRACTICE_CASES){
    assert.equal(practiceAnswer(g,item.right),true);
    assert.ok(practiceForward(g));
  }
  assert.equal(practiceScore(g.practice.cards),3);
  assert.deepEqual(g.practice.first,first);
  delete g.practice;
  assert.equal(JSON.stringify(g),before);
  runs++;
}
console.log('Three conversations · '+runs+' help and retry combinations, reloads, untouched shifts and preserved first rounds passed');
`,{assert,console,words});

async function browserRun(){
  const {chromium}=require('playwright');
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const url=pathToFileURL(path.resolve(process.argv[3]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
    const p=await browser.newPage({offline:true,viewport:{width:320,height:680},hasTouch:true});
    const errors=[];
    p.setDefaultTimeout(8000);
    p.on('pageerror',err=>errors.push(err.message));
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await p.goto(url);
    const tap=async (act,extra='')=>{
      const root=await p.evaluate(()=>lookup.open?'#lookup':sheet.open?'#sheet':'#app');
      await p.locator(root+' [data-do="'+act+'"]'+extra).first().tap();
      assert.deepEqual(errors,[]);
    };
    const fit=async()=>{
      await p.evaluate(()=>document.fonts.ready);
      assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('dialog[open],.modalBody,.repeatLesson,.practiceCheck,.practiceReply,.practiceResults,.practiceEntry')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)),[]);
    };
    const answer=n=>tap('practice-answer','[data-n="'+n+'"]');
    const before=await p.evaluate(()=>{
      game=newGame('alex',0,592);Object.assign(prefs,{music:false,effects:false,autoplay:false,motion:false,translations:true});
      startShift(game,'cafe');redraw(false);
      return JSON.stringify(game);
    });
    await tap('journal');await fit();await tap('practice-repeat');await fit();
    assert.equal(await p.locator('.repeatText strong').innerText(),await p.evaluate(()=>pl(game.lessons.at(-1).line)));
    await p.locator('.repeatText .term').first().tap();await tap('word-close');
    assert.equal(await p.evaluate(()=>!!game.shift.usedHint),false);
    await p.locator('.repeatPlay button').last().tap();
    await p.waitForFunction(()=>speech.currentSrc.startsWith('data:audio/')&&speech.playbackRate===.7&&speech.duration>0);
    await tap('practice-turn');await fit();assert.equal(await p.locator('.repeatText').count(),0);
    await tap('practice-compare');await fit();await tap('practice-next');await tap('journal');await tap('practice-start');await fit();
    assert.equal(await p.locator('.practiceCheck .homeLine small').count(),0);
    assert.equal(await p.locator('.practiceReply small').count(),0);
    await p.locator('.practiceReply .term').first().tap();
    await tap('word-close');assert.equal(await p.evaluate(()=>practiceCurrent(game).lookups),1);
    assert.equal(await p.evaluate(()=>!!game.shift.usedHint),false);
    await answer(0);await p.reload();await tap('journal');await tap('practice-start');
    assert.equal(await p.locator('[data-do="practice-answer"][data-n="0"]').isDisabled(),true);
    await answer(1);await fit();await tap('practice-forward');await tap('practice-hint');await fit();
    assert.equal(await p.locator('.practiceReply small').count(),3);
    await answer(2);await tap('practice-forward');await fit();
    await answer(0);await tap('practice-forward');await fit();
    const first=await p.evaluate(()=>game.practice.first);
    assert.deepEqual(first.map(c=>c.independent),[false,false,true]);
    await p.setViewportSize({width:1366,height:840});
    await tap('practice-again');
    for(const n of [1,2,0]){await fit();await answer(n);await tap('practice-forward')}
    await fit();assert.deepEqual(await p.evaluate(()=>game.practice.first),first);
    assert.equal(await p.evaluate(()=>practiceScore(game.practice.cards)),3);
    await tap('practice-repeat');await fit();
    assert.equal(await p.locator('.repeatText strong').innerText(),await p.evaluate(()=>pl(PRACTICE_CASES[0].choices[1])));
    await tap('close');
    assert.equal(await p.evaluate(()=>{const {practice,...rest}=game;return JSON.stringify(rest)}),before);
    assert.deepEqual(errors,[]);
    console.log('Offline listen and repeat, audio, word help, translation, interrupted answers and first-round results passed at 320 and 1366 pixels');
  }finally{await browser.close()}
}
if(process.argv[2]==='--browser')browserRun().catch(err=>{console.error(err);process.exitCode=1});

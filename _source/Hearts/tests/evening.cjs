// The fixtures were captured with the shipping Jobs edition. They were
// generated from a fresh synthetic player slot (Alex, seed 119).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets'].map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
const old=require('./fixtures/pre-evening.json');
vm.runInNewContext(run+`
const restore=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
const social=g=>JSON.stringify([g.friends,g.pals,g.partner,g.together]);
const completeShift=g=>{
  while(!g.shift.wage){
    const t=shiftTask(g);
    for(const n of t.targets)if(!g.shift.done)tryWork(g,n);
    assert.ok(nextDuty(g));
  }
};
const prepare=g=>{
  assert.ok(beginRecipe(g));
  assert.equal(endDay(g),false);
  for(let i=0;i<3;i++){
    const t=recipeTask(g);
    assert.equal(g.evening.recipe,i);
    assert.equal(cook(g,t.choices.find(x=>x!==t.target)),false);
    g=restore(g);
    assert.equal(cook(g,t.target),true);
  }
  assert.equal(cook(g,0),null);
  return g;
};
let g=restore(old.story);
assert.equal(startEvening(g),false);
changeStep(g,'choose');chooseReply(g,0);changeStep(g,'response');resolveMeeting(g);
assert.ok(startEvening(g));assert.ok(endDay(g));assert.equal(g.day,2);assert.equal(g.diary[0].id,'ola');
g=restore(old.shift);assert.equal(startEvening(g),false);completeShift(g);same(g.shift,old.paid.shift);
g=restore(old.paid);
assert.equal(messageToday(g).id,'ola');
assert.equal(answerMessage(g,'invite'),false);
assert.ok(startEvening(g));assert.equal(startEvening(g),false);
assert.ok(answerMessage(g,'invite'));assert.equal(answerMessage(g,'pass'),false);
assert.equal(endDay(g),false);assert.equal(nextDuty(g),false);
g=prepare(g);assert.ok(flavourChoice(g,'plain'));assert.equal(finishCocoa(g,'date'),false);
assert.ok(finishCocoa(g,'friendly'));assert.equal(finishCocoa(g,'friendly'),false);
g=restore(g);assert.ok(endDay(g));
assert.equal(g.coins,old.paid.coins);assert.equal(g.diary.length,2);
assert.equal(g.diary[1].wage,16);assert.equal(g.diary[1].evening.flavour,'plain');
assert.equal(messageToday(g).cue,'thanks');assert.ok(messageLines(messageToday(g)).includes(TEXTS.plain));
assert.equal(jobStats(g,'cafe').count,1);
g=restore(old.town);const prev=social(g);
assert.ok(startEvening(g));answerMessage(g,'later');assert.ok(endDay(g));
assert.equal(messageToday(g).cue,'again');assert.equal(messageToday(g).id,'ola');
assert.ok(startEvening(g));answerMessage(g,'pass');endDay(g);
assert.equal(messageToday(g),null);assert.equal(social(g),prev);
g=restore(old.final);assert.ok(startEvening(g));assert.ok(!phoneOptions(g).includes('later'));
assert.equal(answerMessage(g,'later'),false);assert.ok(endDay(g));assert.equal(g.stage,'ball');
assert.equal(g.diary.length,364);assert.equal(g.day,364);assert.equal(endDay(g),false);
// Quick finishes must retain the previous diary and the exact same economy.
const week=restore(old.town);
for(let i=0;i<7;i++){
  const before=week.day;
  startShift(week,'cafe');completeShift(week);
  const a=restore(week);readMessage(a);endDay(a);
  endDay(week);
  same(a.diary,week.diary);
  assert.equal(week.day,before+1);
  assert.equal(week.coins,a.coins);
  assert.equal(week.diary.length,week.day-1);
  assert.equal(week.diary.at(-1).evening,undefined);
}
// Baseline values from playing the same seven shifts on the previous build.
assert.equal(week.coins,154);
same(week.diary.slice(-7).map(d=>d.wage),[16,16,16,19,19,19,19]);
// All player/guest permutations, including friends-only characters.
let dates=0,pals=0;
for(const me of IDS){
  g=newGame(me);assert.equal(messageToday(g),null);
  const alone=social(g);
  assert.ok(startEvening(g));g=prepare(g);assert.ok(flavourChoice(g,'plain'));assert.ok(endDay(g));
  assert.equal(social(g),alone);assert.equal(g.diary[0].evening.recipe,'cocoa');
  for(const id of Object.keys(CITIZENS).filter(id=>id!==me)){
    g=newGame(me);
    const f=g.friends[id];
    if(f){f.n=5;f.dating=true}else g.pals[id].n=1;
    assert.equal(messageToday(g).id,id);
    startEvening(g);assert.ok(answerMessage(g,id==='zofia'?'formal':'invite'));
    g=prepare(g);flavourChoice(g,'sweet');
    assert.equal(homeDateAllowed(g),!!f);
    if(f){assert.ok(finishCocoa(g,'date'));dates++;assert.equal(g.friends[id].dates,1)}
    else{assert.equal(finishCocoa(g,'date'),false);assert.ok(finishCocoa(g,'friendly'));pals++}
    assert.ok(!finishCocoa(g,'date'));endDay(g);
    assert.equal(messageToday(g).date,!!f);assert.ok(messageLines(messageToday(g)).includes(TEXTS.sweet));
  }
}
function setupVisit(chapter){
  g=newGame('alex',0,119);enter(g,'cafe');
  const t=drill(g);tryDaily(g,t.list.indexOf(t.answer));
  Object.assign(g.friends.ola,{n:chapter,spark:2,dating:chapter===5});
}
for(const type of ['chapter','local','outing']){
  setupVisit(type==='chapter'?3:5);
  if(type==='local'){assert.ok(localDate(g));chooseDate(g,0)}
  else{
    assert.ok(startMeeting(g,'ola',type==='chapter'?null:1,true));
    changeStep(g,'choose');assert.ok(chooseReply(g,1));changeStep(g,'response');assert.ok(resolveMeeting(g));
  }
  assert.equal(g.friends.ola.dates,1);
  startEvening(g);answerMessage(g,'invite');g=prepare(g);flavourChoice(g,'sweet');
  assert.equal(homeDateAllowed(g),false);assert.equal(finishCocoa(g,'date'),false);
  finishCocoa(g,'friendly');endDay(g);assert.equal(g.friends.ola.dates,1);
}
g=newGame('alex');for(let i=0;i<364;i++){startEvening(g);assert.ok(endDay(g))}
assert.equal(g.stage,'ending');assert.equal(g.diary.length,364);
console.log({preEveningSaves:Object.keys(old).length,dates,pals,soloDays:g.diary.length,daytimeDatesChecked:3});
`,{old,console,assert});

const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets'].map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+`
const copy=x=>JSON.parse(JSON.stringify(x));
const oldSave=copy(legacy);
const stepTo=(g,d)=>{while(g.day<d)assert.ok(endDay(g))};
const right=new Set(['bakery','bistro','gym','pool']);
const spans=new Set();
for(let i=0;i<16;i++){
  const reachable=new Set([i]);
  for(const n of reachable)for(const d of [[0,1],[0,-1],[1,0],[-1,0]])reachable.add(directionFrom(n,...d));
  assert.equal(reachable.size,16,VENUES[i]);
  for(let j=0;j<16;j++){
    const path=streetRoute(i,j);
    assert.equal(path[0],approach(i));assert.equal(path.at(-1),approach(j));
    let crossings=0;
    for(let n=1;n<path.length;n++){
      const a=path[n-1],b=path[n];assert.ok(streetGraph[a].includes(b));
      const bridge=BRIDGES.find(row=>row.includes(a)&&row.includes(b));
      if(bridge){crossings++;spans.add(bridge[0])}
    }
    assert.equal(crossings,Number(right.has(VENUES[i])!==right.has(VENUES[j])));
  }
}
assert.equal(spans.size,3);
assert.equal(directionFrom(0,1,0),1);
assert.ok(oldSave.evening.guest==='ola'&&oldSave.day===91);
assert.ok(beginMeal(oldSave,'bread'));
for(let i=0;i<3;i++)assert.ok(prepareFood(oldSave,mealQuestion(oldSave).answer));
assert.ok(finishMeal(oldSave,'friendly'));assert.ok(endDay(oldSave));
assert.equal(oldSave.diary[90].evening.guest,'ola');assert.equal(quarter(oldSave),1);
assert.equal(oldSave.flat.display.key,'city');assert.ok(onShow(oldSave,'pot'));
assert.equal(oldSave.study.exercise.cards[0].key,'kawę');assert.equal(playerWearFor(oldSave),5);
const first=newGame('alex');assert.ok(buyDecor(first,'pot'));
const pending=encounter(first);
assert.ok(!startFestival(first,'trip','solo'));assert.ok(!startFestival(first,'garden','friend'));
assert.ok(!startFestival(first,'garden','date'));assert.ok(startFestival(first,'garden','solo'));
assert.match(first.festival.detail,/teapot/);
assert.ok(festivalReply(first,0));assert.ok(finishFestival(first));
assert.ok(endDay(first));assert.equal(encounter(first),pending);assert.ok(setDisplay(first,'event-garden'));
for(const [i,d] of [1,92,183,274].entries()){
  for(const end of [0,90]){
    const g=copy(first);g.day=d+end;
    assert.equal(quarter(g),i);assert.equal(seasonalWear(g),[5,3,1,0][i]);assert.equal(currentEvents(g).length,2);
    assert.equal(g.flat.display.art,'park-spring');
    assert.equal(seasonalArt(g,'town'),'city-'+SEASONS[i][0]);
  }
}
let branches=0,steps=0;
for(const [key,f] of Object.entries(FESTIVALS)){
  for(const kind of ['solo','friend','date'])for(const i of [0,1]){
    let g=newGame('alex',0,8);g.coins=0;stepTo(g,f.season*91+1);
    g.pals.iga.n=1;Object.assign(g.friends.ola,{n:5,dating:true});
    const inbox=readMessage(g),before=JSON.stringify(inbox);
    assert.ok(startFestival(g,key,kind));assert.ok(!startFestival(g,key,kind));assert.ok(!endDay(g));assert.ok(!finishFestival(g));
    assert.equal(g.festival.id,kind==='solo'?null:kind==='friend'?'iga':'ola');
    assert.ok(!festivalReply(g,3));assert.ok(festivalReply(g,i));assert.ok(!festivalReply(g,i));
    g=copy(g);assert.ok(festivalChallenge(g));assert.ok(!startEvening(g));
    if(i===1){
      assert.ok(activeHelp(g));
      const n=(f.answer+1)%3;assert.ok(festivalGuess(g,n));g=copy(g);assert.ok(!festivalGuess(g,n));
    }
    assert.ok(festivalGuess(g,f.answer));
    assert.equal(learn(g,COACH,f.clue).memory.result,i?'With help':'Independent');
    assert.equal(before,JSON.stringify(g.inbox));
    assert.ok(finishFestival(g));assert.equal(g.coins,0);assert.ok(!finishFestival(g));
    assert.equal(g.friends.ola.dates,kind==='date'?1:0);assert.equal(g.pals.iga.festivals||0,kind==='friend'?1:0);
    assert.equal(g.pals.iga.n,1);assert.equal(g.friends.ola.spark,0);
    assert.ok(startEvening(g));assert.equal(g.evening.dated,kind==='date');assert.ok(endDay(g));
    assert.equal(g.diary.at(-1).festival,key);assert.ok(!startFestival(g,key,'solo'));
    assert.equal(g.diary.length,g.day-1);assert.ok(displayOptions(g).some(o=>o.key==='event-'+key));branches++;
  }
}
for(const me of IDS)for(const id of PAL_IDS){
  const g=newGame(me);g.pals[id].n=1;
  assert.ok(!startFestival(g,'paper','date'));assert.ok(startFestival(g,'paper','friend'));
  assert.ok(festivalReply(g,0));assert.ok(finishFestival(g));assert.ok(!promise(g,'steady'));
  assert.equal(g.friends[id],undefined);
}
for(const me of IDS)for(const id of IDS.filter(k=>k!==me)){
  for(const [n,[key,week,count]] of GOALS.entries())for(const when of [0,1,2]){
    const g=newGame(me),f=g.friends[id];
    Object.assign(f,{n:5,dating:true,dates:count-1,route:when%2});
    if(n){g.partner=id;f.steady=true}
    if(n===2)f.love=true;
    const day=week*7-6;
    g.day=day;assert.equal(milestone(g,id),null);f.dates++;g.day--;
    assert.equal(milestone(g,id),null);
    g.day=[day,day+48,364][when];g.stage='visit';g.visit={id,done:true,key:'street'};
    assert.equal(milestone(g,id)[0],key);assert.ok(!promise(g,key,2));assert.ok(promiseScene(g,id,key).includes(MOMENTS[id][key]));
    assert.ok(promise(g,key,when%2));assert.ok(!promise(g,key));assert.equal(f.decisions[key],when%2);assert.equal(g.together[key],g.day);
    if(n===2){assert.equal(readyForVows(g),false);f.dates=8;assert.ok(readyForVows(g));assert.ok(yearMemory(g,id,true).includes(MOMENTS[id].ball))}
    assert.ok(endDay(g));if(g.day<364&&n===2)assert.ok(dailyRitual(g).includes(CAST[id].name));
    steps++;
  }
}
// An eighth date can be an event on day 364. Stay in control of the
// proposal, with a second romantic action blocked throughout that evening.
let g=newGame('ola');stepTo(g,364);const f=g.friends.maja;
Object.assign(f,{n:5,dating:true,dates:7,steady:true,love:true});g.partner='maja';
assert.ok(startFestival(g,'rehearsal','date'));assert.ok(festivalReply(g,1));assert.ok(finishFestival(g));
assert.ok(promise(g,'home',1));assert.ok(readyForVows(g));assert.ok(startEvening(g));assert.ok(answerMessage(g,'invite'));
assert.ok(beginRecipe(g));for(let i=0;i<3;i++)assert.ok(cook(g,recipeTask(g).target));
assert.ok(flavourChoice(g,'plain'));assert.ok(!finishCocoa(g,'date'));assert.ok(finishCocoa(g,'friendly'));assert.ok(endDay(g));
assert.equal(f.dates,8);assert.ok(readyForVows(g));assert.equal(g.diary[363].promise,'home');
for(let i=0;i<3;i++)assert.ok(ballNext(g));assert.ok(ballNext(g,'marry'));ballNext(g);ballNext(g);assert.equal(g.scene.vow,'marry');
const calendars=[];
for(const me of IDS)for(const withEvents of [true,false]){
  const g=newGame(me,0,1033+IDS.indexOf(me)),id=IDS[(IDS.indexOf(me)+1)%IDS.length],f=g.friends[id];let jobs=0;
  for(let day=1;day<=364;day++){
    const k=withEvents&&currentEvents(g).find(key=>!g.festivals?.[key]);
    if(k){
      const mode=festivalOffer(g,k).date?'date':'solo';
      startFestival(g,k,mode);festivalReply(g,1);assert.ok(finishFestival(g));
    }else if(weekday(g)===1||weekday(g)===3){
      assert.ok(startShift(g,'cafe'));jobs++;
      while(!g.shift.wage){for(const i of shiftTask(g).targets)assert.ok(tryWork(g,i));assert.ok(nextDuty(g))}
    }else{
      enter(g,VENUES[day%16]);assert.ok(tryDaily(g,drill(g).list.indexOf(drill(g).answer)));
      if(g.visit.id===id){
        if(f.n<5){assert.ok(startMeeting(g,id));changeStep(g,'choose');assert.ok(chooseReply(g,1));changeStep(g,'response');assert.ok(resolveMeeting(g))}
        else{assert.ok(localDate(g));assert.ok(chooseDate(g,day%2))}
        const m=milestone(g,id);if(m)assert.ok(promise(g,m[0],day%2));
      }
    }
    assert.ok(endDay(g));assert.equal(g.diary.length,day);
  }
  assert.equal(g.stage,'ball');assert.ok(readyForVows(g));assert.ok(jobs>=100);
  assert.equal(Object.keys(g.festivals||{}).length,withEvents?8:0);
  for(let i=0;i<3;i++)assert.ok(ballNext(g));assert.ok(ballNext(g,'engage'));ballNext(g);ballNext(g);
  assert.equal(g.stage,'ending');assert.equal(g.scene.vow,'engage');calendars.push([jobs,f.dates]);
}
console.log({routes:256,bridges:spans.size,branches,steps,calendars});
`,{assert,console,legacy:require('./fixtures/phase4-season.json')});

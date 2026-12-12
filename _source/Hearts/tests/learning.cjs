const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets','yearbook'].map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+`
const restore=x=>JSON.parse(JSON.stringify(x));
let g=newGame('alex',0,8);
const until=day=>{while(g.day<day)assert.ok(endDay(g))};
const reviewDay=[];
for(let day=1;day<=28;day++){
  assert.equal(g.day,day);
  if(day===1){
    const c=makeSession(g,'kawę',0).cards[0];assert.ok(saveAnswer(g,c,true));assert.equal(c.next,2);
    assert.ok(!saveAnswer(g,c,true));
  }else{
    const s=makeSession(g);
    if(s.cards.length){
      assert.equal(s.cards.length,1);
      const c=s.cards[0];reviewDay.push(day);
      if(day===2){assert.equal(c.side,1);assert.equal(c.line,LESSONS[4].lines[1])}
      assert.equal(c.kind,[2,12].includes(day)?'picture':'build');
      assert.ok(saveAnswer(g,c,true));s.i++;
      if(day===2)assert.equal(c.outcome,'New setting');
      assert.equal(dailyCount(g),0);
    }
  }
  g=restore(g);assert.ok(endDay(g));
}
assert.deepEqual(reviewDay,[2,5,12,26]);
assert.equal(recallLabel(g.study.topics['kawę']),'Mastered');
assert.equal(g.study.topics['kawę'].memory.recalls,4);
assert.equal(g.study.weeks[1].transfer,1);
assert.equal(g.study.topics['kawę'].done,3);
assert.equal(g.diary.length,28);
g=newGame('leon');
for(const l of LESSONS){
  const c=makeSession(g,l.key).cards[0];
  assert.ok(saveAnswer(g,c,true));assert.equal(c.next,2);
}
until(9);
const delayed=makeSession(g);
assert.equal(delayed.cards.length,5);
const miss=delayed.cards[0];
assert.ok(saveAnswer(g,miss,false));miss.wrong.push(9);assert.ok(saveAnswer(g,miss,true));
assert.equal(miss.next,10);assert.equal(miss.outcome,'With help');delayed.i++;
g=restore(g);assert.equal(dailyCount(g),4);assert.equal(makeSession(g).i,1);
until(10);assert.equal(makeSession(g).cards[0].key,miss.key);
g=newGame('alex');
g.savedWords.push({id:'word',key:'kawę',day:1,line:'kawę|coffee',seen:0,rank:0,misses:0});
until(2);let word=makeSession(g).cards[0];assert.equal(word.source,'word');
word.usedHint=true;saveAnswer(g,word,true);
for(let i=0;i<4;i++)recallRecord(g,g.savedWords[0],true,false,'practice');
assert.equal(g.savedWords[0].rank,0);assert.equal(g.savedWords[0].memory.level,0);
until(3);assert.ok(saveAnswer(g,makeSession(g).cards[0],true));
assert.equal(g.savedWords[0].memory.level,1);
until(6);assert.equal(makeSession(g).cards[0].kind,'reverse');
// A genuine barista order leads into the optional kitchen invitation.
let seed=0;
do{g=newGame('maja',0,seed++);startShift(g,'cafe')}while(shiftTask(g).targets[0]!==0);
const shift=restore(g);
function completeShift(slot,help){
  while(!slot.shift.wage){
    if(help)activeHelp(slot);
    for(const i of shiftTask(slot).targets)assert.ok(tryWork(slot,i));
    assert.ok(nextDuty(slot));
  }
}
completeShift(g,false);completeShift(shift,true);
assert.equal(g.coins,shift.coins);assert.equal(shift.study.weeks[1].helped,4);
assert.equal(shift.study.weeks[1].hits,0);assert.equal(g.study.weeks[1].hits,4);
assert.equal(g.study.topics['kawę'].side,0);until(4);
const coffee=makeSession(g).cards.find(c=>c.key==='kawę');
assert.ok(coffee);assert.equal(coffee.context,'kitchen');assert.equal(coffee.line,PLANS[5][2]);
saveAnswer(g,coffee,true);assert.equal(coffee.outcome,'New setting');
const worked=encounter(g);
until(12);assert.equal(encounter(g),worked);
console.log({reviewDay,courses:COURSES.length,topics:LESSONS.length,workToInvitation:coffee.outcome,baristaSeed:seed-1});
// Check both choices for each player/contact, refusal, repair, date locks,
// a mid-story reload and the specific next-morning reply.
// Postponing a specific outing keeps it even if a chapter unlocks tomorrow.
g=newGame('bruno',0,2);g.friends.ola.n=1;
startEvening(g);answerMessage(g,'later');const offered=g.inbox.offer.title;
endDay(g);g.friends.ola.n=2;startEvening(g);assert.ok(startPlan(g));
assert.equal(g.evening.plan.title,offered);assert.ok(choosePlan(g,'askHelp'));
assert.ok(choosePlan(g,'1'));assert.ok(choosePlan(g,'friends'));
endDay(g);endDay(g);assert.equal(nextPlan(g,'ola').part,0);
// Earlier ranks survive migration. The old score remains visible as earlier practice.
g=newGame('leon');
g.lessons=[{id:COACH,day:1,line:KITCHEN.steps[0],rank:3,seen:3,misses:0}];
until(3);assert.equal(dailyCount(g),1);assert.equal(g.lessons[0].rank,3);
assert.equal(recallLabel(g.lessons[0]),'Earlier practice · 3/3');
assert.equal(makeSession(g).cards[0].line,'Poproszę mleko.|Milk, please.');
let endings=0,projects=0,nightOuts=0;
for(const me of IDS){
  for(const id of IDS.filter(x=>x!==me)){
    for(const route of [0,1])for(const romantic of [false,true]){
      g=newGame(me,0,9);
      Object.assign(g.friends[id],{n:5,dating:true,route});
      assert.ok(startEvening(g));assert.ok(answerMessage(g,'later'));endDay(g);
      assert.equal(messageToday(g).cue,'again');
      assert.ok(startEvening(g));assert.ok(startPlan(g));
      assert.ok(!startPlan(g));assert.ok(!endDay(g));
      assert.equal(g.evening.plan.intro,THREADS[id].route[route]);
      g=restore(g);
      assert.ok(choosePlan(g,route?'help':'listen'));assert.ok(!choosePlan(g,'help'));
      assert.equal(g.evening.plan.reply,THREADS[id].secret);endDay(g);
      assert.equal(messageToday(g).cue,'recap');assert.ok(startEvening(g));assert.ok(!startPlan(g));endDay(g);
      assert.ok(startEvening(g));assert.ok(startPlan(g));assert.ok(choosePlan(g,'time'));endDay(g);
      assert.equal(g.threads[id].step,1);endDay(g);
      assert.ok(startEvening(g));assert.ok(startPlan(g));
      assert.ok(choosePlan(g,route?'ask':'sorry'));
      assert.equal(g.threads[id].step,2);endDay(g);endDay(g);
      assert.ok(startEvening(g));assert.ok(startPlan(g));
      assert.equal(g.evening.plan.intro,THREADS[id].echo[route]);
      assert.ok(choosePlan(g,String(route)));g=restore(g);
      const dated=restore(g);dated.evening.dated=true;
      assert.ok(!choosePlan(dated,'date'));
      assert.ok(choosePlan(dated,'friends'));
      const other=restore(g);other.partner=IDS.find(x=>x!==me&&x!==id);
      assert.ok(!choosePlan(other,'date'));
      assert.ok(choosePlan(g,romantic?'date':'friends'));g=restore(g);
      assert.ok(!choosePlan(g,'date'));assert.equal(g.friends[id].dates,Number(romantic));
      assert.equal(g.threads[id].step,3);assert.equal(g.threads[id].history.length,4);
      assert.equal(g.evening.plan.detail,THREADS[id].ending[Number(romantic)]);
      assert.ok(endDay(g));assert.equal(messageLines(messageToday(g))[0],AFTER[id][route]);endings++;
    }
  }
  for(const id of PAL_IDS){
    g=newGame(me,0,10);g.pals[id].n=1;
    startEvening(g);assert.ok(answerMessage(g,'pass'));endDay(g);
    assert.equal(messageToday(g),null);endDay(g);
    startEvening(g);assert.ok(startPlan(g));assert.ok(!choosePlan(g,'date'));
    assert.ok(choosePlan(g,'0'));assert.ok(projectsAt(g,PROJECTS[id][1]).includes(id));
    assert.equal(g.evening.date,false);endDay(g);endDay(g);projects++;
    const seen=new Set();
    for(let n=0;n<6;n++){
      startEvening(g);assert.ok(startPlan(g));seen.add(g.evening.plan.index);
      assert.ok(choosePlan(g,id==='zofia'?'come':'later'));assert.ok(choosePlan(g,'1'));
      assert.ok(!choosePlan(g,'date'));assert.ok(!g.evening.date);endDay(g);endDay(g);nightOuts++;
    }
    assert.equal(seen.size,6);
  }
  g=newGame(me,0,46);
  for(const f of Object.values(g.friends))f.n=2;
  for(const f of Object.values(g.pals))f.n=1;
  const before=JSON.stringify([g.pals,g.friends]);
  const senders=new Set();
  for(let n=1;n<=YEAR_END;n++){
    const t=messageToday(g);senders.add(t.id);assert.ok(!t.read);
    assert.equal(messageToday(restore(g)).id,t.id);
    assert.ok(startEvening(g));assert.ok(!g.inbox.read);
    assert.ok(endDay(g));
  }
  assert.equal(senders.size,11);assert.equal(g.diary.length,364);
  assert.equal(JSON.stringify([g.pals,g.friends]),before);assert.equal(g.threads,undefined);
}
// Exercise a busy year and estimate the size of all six simultaneously stored slots.
const slots={};
for(const me of IDS){
  g=slots[me]=newGame(me,0,45);
  for(const f of Object.values(g.friends))Object.assign(f,{n:5,dating:true});
  for(const f of Object.values(g.pals))f.n=1;
  for(let n=1;n<=YEAR_END;n++){
    enter(g,VENUES[n%VENUES.length]);const q=drill(g);tryDaily(g,q.list.indexOf(q.answer));
    const r=makeSession(g);
    for(const c of r.cards){saveAnswer(g,c,true);r.i++}
    assert.ok(startEvening(g));
    if(startPlan(g)){
      while(g.evening.step==='plan'){
        const keys=planOptions(g).map(([k])=>k);
        assert.ok(choosePlan(g,keys.includes('date')?'date':keys[0]));
      }
    }
    assert.ok(endDay(g));
  }
  assert.equal(g.diary.length,364);
  assert.equal(g.day,364);assert.equal(messageToday(g),null);
  assert.equal(g.stage,'ball');
  assert.equal(Object.values(g.threads).filter(h=>h.project).length,6);
  assert.equal(Object.values(g.threads).filter(h=>h.step===3).length,5);
}
const books=[];
for(const g of Object.values(slots)){
  for(let i=0;i<6;i++)ballNext(g,i===3?'friends':undefined);
  assert.equal(g.stage,'ending');archiveYear(books,g);
}
assert.equal(books.length,6);
const slotBytes=JSON.stringify({slots,yearbooks:books}).length*2;
console.log({endings,projects,nightOuts,unansweredYears:IDS.length,fullSlots:IDS.length,books:books.length,slotBytes});
assert.ok(slotBytes<5*1024*1024);
`,{assert,console});

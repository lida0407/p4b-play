// Replays a fixed set of Phase 1 calendars. No browser, local storage, network
// requests, or edits to the game. Run with node reviews/phase1-pacing.cjs.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const files=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets'];
const source=files.map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
// Optional --legacy comparison restores the earlier calendar rule in memory.
// Keep the real day for the weekly partner visit, messages and milestone checks.
const proposed=!process.argv.includes('--legacy');
const start=source.indexOf('function encounter(g){');
const end=source.indexOf('function enter(g,key){',start);
assert.ok(start>0&&end>start);
const original=source.slice(start,end);
assert.ok(original.includes('const visits=Object.values'));
const alternate=original.replace('Object.values(g.progress).reduce((sum,n)=>sum+n,0)','(g.day-1)');
// The old invitation policy is also part of both historical comparisons.
const previousPhone=!proposed||process.argv.includes('--visit-clock');
const timed=proposed?source:source.replace(original,alternate);
const game=previousPhone?timed.replace('const id=selectSender(g,known,seed);',
  'const id=g.partner&&known.includes(g.partner)&&g.day%3===0?g.partner:shuffle(known,seed)[0];'):timed;
if(previousPhone)assert.notEqual(game,timed);
const model=vm.runInNewContext(game+'\n;({IDS,run:'+simulate.toString()+'})',{assert});

function simulate(me,target,seed,visits,accept){
  const g=newGame(me,0,seed),f=g.friends[target];
  let first=0,firstDate=0,homeDates=0,ready=0;
  for(let day=1;day<=YEAR_END;day++){
    if(visits.includes(weekday(g))){
      assert.ok(enter(g,'cafe'));
      const task=drill(g);assert.ok(tryDaily(g,task.list.indexOf(task.answer)));
      if(g.visit.id===target){
        if(!first)first=day;
        if(f.n<5){
          assert.ok(startMeeting(g,target));
          // Model a completed exercise and choose the romance branch, when offered.
          changeStep(g,'choose');assert.ok(chooseReply(g,1));
          changeStep(g,'response');assert.ok(resolveMeeting(g));
        }else{
          assert.ok(localDate(g));assert.ok(chooseDate(g,0));
        }
        const next=milestone(g,target);if(next)assert.ok(promise(g,next[0]));
      }
    }else{
      assert.ok(startShift(g,'cafe'));
      while(!g.shift.wage){
        for(const n of shiftTask(g).targets)assert.equal(tryWork(g,n),true);
        assert.ok(nextDuty(g));
      }
    }
    if(f.dating&&!firstDate)firstDate=day;
    if(accept&&f.dating){
      const msg=messageToday(g);
      if(msg?.id===target&&msg.cue!=='thanks'&&f.last!==day){
        assert.ok(startEvening(g));assert.ok(answerMessage(g,'invite'));assert.ok(beginRecipe(g));
        for(let i=0;i<3;i++)assert.ok(cook(g,recipeTask(g).target));
        assert.ok(flavourChoice(g,'plain'));assert.ok(finishCocoa(g,'date'));homeDates++;
      }
    }
    if(!ready&&readyForVows(g))ready=day;
    assert.ok(endDay(g));
  }
  assert.equal(g.diary.length,364);
  return {first,firstDate,homeDates,ready,steady:!!f.steady,love:!!f.love,home:!!f.home,dates:f.dates};
}

const samples=[];
for(const me of model.IDS)for(const id of model.IDS)if(id!==me)
  for(let i=0;i<20;i++)samples.push([me,id,Math.imul(samples.length+1,2654435761)>>>0]);
for(const [schedule,visits,accept] of [
  ['Sun',[6],false],['Sat+Sun',[5,6],false],['Sat+Sun and available home dates',[5,6],true],
  ['Wed+Sat+Sun',[2,5,6],false],['Every day',[0,1,2,3,4,5,6],false]
]){
  if((proposed||process.argv.includes('--weekends'))&&visits.length!==2)continue;
  const runs=samples.map(args=>model.run(...args,visits,accept));
  const count=key=>runs.filter(r=>r[key]).length;
  const median=key=>{
    const a=runs.map(r=>r[key]).sort((a,b)=>a-b);
    return (a[299]+a[300])/2;
  };
  console.log({visitClock:proposed,previousPhone,schedule,years:runs.length,everMet:count('first'),everDated:count('firstDate'),
    steady:count('steady'),love:count('love'),home:count('home'),vows:count('ready'),
    medianDates:median('dates'),medianHomeDates:median('homeDates')});
}

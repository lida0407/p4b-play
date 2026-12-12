const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets'].map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+`
const copy=x=>JSON.parse(JSON.stringify(x));
function checkStock(g,amounts){
  for(const key of Object.keys(GROCERIES))assert.equal(foodCount(g,key),amounts[key]||0);
}
function job(g,key,extra=true){
  const before=g.coins,stats=jobStats(g,key);
  assert.ok(startShift(g,key));assert.ok(!startSpecial(g));
  while(!g.shift.wage){
    for(const n of shiftTask(g).targets)assert.ok(tryWork(g,n));
    assert.ok(nextDuty(g));
  }
  assert.equal(g.coins,before+stats.grade.pay+4);
  if(!stats.level){assert.ok(!startSpecial(g));return g}
  if(!extra)return g;
  assert.ok(startSpecial(g));const q=specialQuestion(g);
  assert.equal(solveSpecial(g,(q.answer+1)%3),false);
  g=copy(g);assert.ok(startSpecial(g));
  assert.equal(solveSpecial(g,(q.answer+1)%3),null);
  assert.equal(solveSpecial(g,q.answer),true);
  g=copy(g);assert.equal(g.shift.special.result,'With help');
  assert.equal(solveSpecial(g,q.answer),null);assert.ok(!startSpecial(g));
  assert.equal(g.coins,before+stats.grade.pay+7);
  assert.equal(g.shift.wage,stats.grade.pay+7);
  return g;
}
function cookMeal(g,key,id,dating=false){
  const amounts={};
  for(const k in GROCERIES)amounts[k]=foodCount(g,k)-(DISHES[key].needs[k]||0);
  assert.ok(beginMeal(g,key));checkStock(g,amounts);
  assert.ok(!beginMeal(g,key));assert.ok(!buyGroceries(g,'apple'));assert.ok(!endDay(g));
  for(let i=0;i<3;i++){
    const q=mealQuestion(g),wrong=(q.answer+1)%3;
    assert.equal(prepareFood(g,wrong),false);
    g=copy(g);checkStock(g,amounts);assert.equal(prepareFood(g,wrong),null);
    assert.ok(prepareFood(g,q.answer));
  }
  if(id){
    assert.equal(g.evening.guest,id);
    if(!mealDateAllowed(g))assert.ok(!finishMeal(g,'date'));
    assert.ok(finishMeal(g,dating?'date':'friendly'));
  }
  assert.equal(g.evening.step,'done');assert.ok(!finishMeal(g,'date'));
  assert.ok(!beginMeal(g,key));checkStock(g,amounts);
  assert.equal(prepareFood(g,1),null);
  return copy(g);
}
// The first perfect shift can buy a teapot plus a shared meal.
let g=newGame('alex');g.coins=0;g.friends.ola.n=1;
assert.ok(!buyDecor(g,'pot'));assert.ok(!buyGroceries(g,'cakes',true));
g=job(g,'cafe');assert.ok(startEvening(g));assert.ok(buyDecor(g,'pot'));g=copy(g);
assert.equal(g.coins,8);assert.ok(!buyDecor(g,'pot'));assert.ok(onShow(g,'pot'));
assert.ok(toggleDecor(g,'pot'));assert.ok(!onShow(g,'pot'));assert.ok(toggleDecor(g,'pot'));
assert.ok(buyGroceries(g,'tomato'));assert.ok(buyGroceries(g,'soup',true));
assert.ok(!buyGroceries(g,'soup',true));assert.equal(g.coins,2);
assert.ok(answerMessage(g,'supper'));assert.ok(!beginRecipe(g));
g=cookMeal(g,'soup','ola');assert.equal(g.evening.meal.room.line,TASTE.ola[2]);
assert.ok(endDay(g));assert.equal(g.diary[0].wage,16);assert.equal(g.diary[0].evening.dish,'soup');
assert.equal(messageToday(g).recap,DISHES.soup.thanks);
// Photo/gift ownership, including a gift that leaves your bag.
g=newGame('alex',0,119);g.bag.tea=1;
assert.ok(setDisplay(g,'gift-tea'));assert.ok(!setDisplay(g,'photo-404'));assert.ok(enter(g,'cafe'));
const drill1=drill(g);tryDaily(g,drill1.list.indexOf(drill1.answer));assert.ok(give(g,g.visit.id,'tea'));
assert.equal(g.flat.display,null);endDay(g);
const applications=new Set(),orders=new Set();
for(const me of IDS){
  g=newGame(me);g.coins=0;
  for(const key of JOB_IDS){
    assert.ok(applyJob(g,key));
    for(let i=0;i<4;i++){
      const q=jobQuestion(g,key);
      assert.equal(q.list[q.answer],VACANCIES[key][i+1]);
      assert.equal(submitField(g,key,(q.answer+1)%4),false);
      g=copy(g);assert.ok(submitField(g,key,q.answer));assert.equal(submitField(g,key,q.answer),null);
      assert.ok(nextField(g,key));assert.ok(!nextField(g,key));
    }
    assert.ok(setDisplay(g,'job-'+key));assert.equal(g.certificates[key],1);
    applications.add(me+key);
  }
  assert.equal(g.coins,0);assert.equal(g.day,1);
  for(const key of JOB_IDS)for(let i=0;i<10;i++){
    g=job(g,key);
    if(i>=3)orders.add(specialQuestion(g).line);
    endDay(g);assert.equal(g.diary.at(-1).special,i>=3?3:undefined);
  }
}
assert.equal(orders.size,16);
let visits=0;
for(const me of IDS)for(const id of Object.keys(CITIZENS).filter(id=>id!==me)){
  g=newGame(me);g.coins=500;
  const f=g.friends[id];if(f)Object.assign(f,{n:5,dating:true});else g.pals[id].n=2;
  const [dish,item]=TASTE[id];assert.ok(buyDecor(g,item));
  if(dish!=='bread')assert.ok(buyGroceries(g,dish,true));
  assert.ok(startEvening(g));assert.ok(answerMessage(g,id==='zofia'?'formalSupper':'supper'));
  g=cookMeal(g,dish,id,!!f);
  assert.equal(g.evening.meal.favourite,true);assert.equal(g.evening.meal.room.line,TASTE[id][2]);
  assert.equal(g.evening.meal.reply,TASTE[id][3]);assert.equal(g.evening.date,!!f);
  assert.equal(g.friends[id]?.dates||0,Number(!!f));endDay(g);visits++;
  assert.equal(messageToday(g).recap,DISHES[dish].thanks);
}
// One date per day still applies when a housemate stays in on the final night.
g=newGame('alex');g.coins=0;
assert.ok(!choosePrint(g,'park'));
g.partner='ola';Object.assign(g.friends.ola,{n:5,dating:true,steady:true,love:true,home:true,dates:7});
while(g.day<364)endDay(g);
assert.ok(choosePrint(g,'river'));g=copy(g);assert.equal(g.flat.wall.answer,'approve');
assert.ok(choosePrint(g,'park'));assert.equal(g.flat.wall.answer,'other');
startEvening(g);assert.ok(inviteResident(g));assert.equal(phoneOptions(g).length,0);
const already=copy(g);already.evening.dated=true;
const capped=cookMeal(already,'bread','ola');assert.equal(capped.friends.ola.dates,7);
g=cookMeal(g,'bread','ola',true);endDay(g);assert.equal(g.stage,'ball');
assert.equal(g.diary.length,364);assert.equal(g.friends.ola.dates,8);assert.ok(readyForVows(g));
assert.equal(messageToday(g),null);
console.log({applications:applications.size,specialOrders:orders.size,guestDinners:visits,zeroBalanceFinal:g.coins});
// Four weeks with an independent wallet ledger. Start at 0 zł.
// Solo works every day, social visits every day, mixed works Monday to Friday.
for(const mode of ['solo','social','mixed']){
  let dinnerCount=0,partners=0;
  for(const me of IDS){
    g=newGame(me,0,882);g.coins=0;
    let wallet=0,spent=0;
    for(let day=1;day<=28;day++){
      const work=mode==='solo'||(mode==='mixed'&&weekday(g)<5);
      if(work){
        g=job(g,mode==='solo'?JOB_IDS[day%4]:'market');
        wallet+=g.shift.wage;
      }else{
        assert.ok(enter(g,'cafe'));const q=drill(g);assert.ok(tryDaily(g,q.list.indexOf(q.answer)));wallet+=6;
        const id=g.visit.id,f=g.friends[id];
        if(f&&f.n<5){assert.ok(startMeeting(g,id));changeStep(g,'choose');chooseReply(g,0);changeStep(g,'response');resolveMeeting(g);wallet+=4}
      }
      assert.equal(g.coins,wallet);assert.ok(startEvening(g));
      for(const k of ['pot','plant','lamp','vinyl','table','chair']){
        const cost=FURNITURE[k][1];
        if(wallet>=cost+6&&!g.flat?.owned[k]){
          assert.ok(buyDecor(g,k));wallet-=cost;spent+=cost;break;
        }
      }
      const proposed=['soup','cakes','bread','pierogi'][day%4];
      const cost=groceryCost(DISHES[proposed].needs);
      const meal=wallet>=cost?proposed:'bread';
      if(meal!=='bread'){assert.ok(buyGroceries(g,meal,true));wallet-=cost;spent+=cost}
      if(phoneOptions(g).length){
        const id=messageToday(g).id;
        assert.ok(answerMessage(g,id==='zofia'?'formalSupper':'supper'));partners++;
      }
      g=cookMeal(g,meal,g.evening.guest);dinnerCount++;
      assert.ok(endDay(g));g=copy(g);
      assert.equal(g.coins,wallet);assert.ok(wallet>=0);assert.equal(g.diary.length,day);
      assert.equal(g.flat.foodSpent+g.flat.decorSpent,spent);
      checkStock(g,{});
    }
    if(mode==='solo')assert.equal(messageToday(g),null);
    assert.ok(g.flat.owned.pot);
  }
  assert.equal(dinnerCount,168);assert.equal(partners>0,mode!=='solo');
  console.log({mode,daysPerPlayer:28,players:6,dinnerCount,shared:partners});
}
`,{assert,console});

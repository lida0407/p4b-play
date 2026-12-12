// Deterministic playthroughs with no renderer, server or stored user data.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets','practice','yearbook'].map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+'\n('+runChecks.toString()+')()', {assert,console});
function runChecks(){
  const restore=g=>JSON.parse(JSON.stringify(g));
  function visit(g,who,venue='park'){
    assert.ok(enter(g,venue));
    if(who)Object.assign(g.visit,{id:who,greeting:null,turn:g.pals[who]?.n});
    const d=drill(g);
    assert.ok(tryDaily(g,d.list.indexOf(d.answer)));return g.visit;
  }
  function work(g,key='cafe'){
    assert.ok(startShift(g,key));assert.equal(nextSlot(g),false);
    while(!g.shift.wage){
      for(const n of shiftTask(g).targets)if(!g.shift.done)tryWork(g,n);
      assert.ok(nextDuty(g));
    }
    return g.shift.wage;
  }
  const questions=new Set(),lastWords=new Set(),stories=new Set();
  for(const id of Object.keys(CITIZENS)){
    const g=newGame(id==='alex'?'ola':'alex',0,17),keys=CHATS[id].map(c=>c.key);
    let last;
    for(let i=0;i<3;i++){
      const rows=new Set();
      for(const key of keys){
        const v=visit(g,id),c=chatEntry(id,v.chat.key);
        assert.ok(keys.includes(v.chat.key));assert.notEqual(v.chat.key,last);
        questions.add(c.question);
        for(const n of [0,1]){
          const copy=restore(g),coins=copy.coins;
          assert.ok(!openChat(copy)&&answerChat(copy,n)&&!answerChat(copy,1-n));
          assert.ok(copy.lessons.some(t=>pl(t.line)===pl(c.answers[n][1])));
          assert.equal(coins,copy.coins);
        }
        rows.add(last=v.chat.key);endDay(g);
      }
      assert.equal(rows.size,keys.length);
    }
    if(!CAST[id])continue;
    const f=g.friends[id];f.n=5;f.dating=true;
    for(let d=0;d<6;d++){
      visit(g,id);
      assert.ok(localDate(g));
      const q=dateStory(g.scene);stories.add(q.question);
      assert.equal(!!g.scene.topic,d%3!==0);
      assert.ok(chooseDate(g,d%2));assert.equal(f.dates,d+1);
      assert.equal(f.history.at(-1).echo,q.answers[d%2].echo);endDay(g);
    }
    for(let d=0;d<10;d++){
      visit(g,id);const n=suggestOuting(g,id);
      assert.notEqual(n,f.outings.at(-1));
      assert.ok(startMeeting(g,id,n,false));
      if(d>=5)assert.ok(g.scene.encore);
      changeStep(g,'choose');chooseReply(g,1);changeStep(g,'response');resolveMeeting(g);
      lastWords.add(farewellLine(g.scene));endDay(g);
    }
  }
  assert.equal(questions.size,42);assert.equal(stories.size,13);assert.equal(lastWords.size,5);
  // 260 weekday slots and 208 weekend slots, including the final Sunday.
  let shifts=0,net=0,g=newGame('alex',0,89);
  for(let day=1;day<=YEAR_END;day++){
    assert.equal(g.day,day);assert.equal(g.morning,undefined);assert.equal(nextSlot(g),false);
    net+=work(g);shifts++;
    if((day-1)%7>=5){
      assert.ok(nextSlot(g));assert.ok(!nextSlot(g));g=restore(g);assert.equal(g.day,day);
      assert.equal(jobStats(g,'cafe').count,shifts);
      net+=work(g);shifts++;assert.equal(g.shift.number,shifts);
    }
    assert.ok(!nextSlot(g));assert.ok(startEvening(g));assert.ok(!nextSlot(g));
    assert.ok(endDay(g));assert.equal(g.diary.length,day);
    assert.equal(dayActivities(g.diary.at(-1)).length,(day-1)%7>=5?2:1);
  }
  assert.equal(g.day,YEAR_END);assert.equal(g.stage,'ending');
  assert.equal(shifts,468);assert.equal(g.coins,20+net);assert.equal(jobStats(g,'cafe').earnings,net);
  const album=[];archiveYear(album,g);assert.equal(album[0].jobs[0].count,468);
  assert.equal(album[0].jobs[0].earnings,net);
  for(const kind of ['local','festival','outing','chapter']){
    const g=newGame('alex',0,119);g.day=6;g.diary=Array(5).fill(null);
    const f=g.friends.ola;Object.assign(f,{n:kind==='chapter'?3:5,dating:kind!=='chapter',spark:2});
    if(kind==='festival'){
      assert.ok(startFestival(g,currentEvents(g)[0],'date'));festivalReply(g,0);finishFestival(g);
    }else{
      visit(g,'ola');
      if(kind==='local'){localDate(g);chooseDate(g,1)}
      else{assert.ok(startMeeting(g,'ola',kind==='chapter'?null:4,true));changeStep(g,'choose');chooseReply(g,1);changeStep(g,'response');resolveMeeting(g)}
    }
    assert.equal(f.dates,1);assert.ok(nextSlot(g));assert.ok(g.morning.date);
    const other=g.friends.maja;Object.assign(other,{n:5,dating:true});
    assert.notEqual(encounter(g),'ola');
    assert.ok(!startFestival(g,currentEvents(g)[1],'date'));
    visit(g,'maja');assert.ok(!localDate(g));assert.ok(!startMeeting(g,'maja',1,true));
    other.n=3;assert.ok(startMeeting(g,'maja'));changeStep(g,'choose');assert.ok(!chooseReply(g,1));
    chooseReply(g,0);changeStep(g,'response');resolveMeeting(g);
    g.inbox={day:6,id:'ola',cue:'ask'};startEvening(g);
    assert.ok(answerMessage(g,'hang'));assert.ok(startPastime(g,'tea'));
    assert.ok(tryPastime(g,nightQuestion(g).answer));
    assert.ok(!finishPastime(g,'date'));assert.ok(finishPastime(g,'friendly'));
    assert.equal(f.dates,1);assert.ok(endDay(g));assert.equal(g.diary[5].second.id,'maja');
  }
  let reactions=0,talks=0,stays=0;
  for(const id of Object.keys(CITIZENS)){
    const me=id==='alex'?'ola':'alex',g=newGame(me,0,45);
    const f=g.friends[id]||g.pals[id];f.n=4;
    if(g.friends[id])f.dating=true;
    for(const k of PASTIME_KEYS){
      const a=PASTIMES[k];
      if(a.price){
        g.coins=a.price-1;assert.ok(!buyNight(g,k));g.coins=a.price;
        const copy=restore(g);enter(copy,'home');assert.ok(!buyNight(copy,k));
        copy.visit.key=a.place;assert.ok(buyNight(copy,k));assert.equal(copy.coins,0);
        assert.ok(buyNight(g,k));assert.equal(g.coins,0);
        g.coins=250;if(k!=='beer')assert.ok(!buyNight(g,k));
      }
      g.inbox={day:g.day,id,cue:'ask'};
      assert.ok(startEvening(g));assert.ok(answerMessage(g,id==='zofia'?'formalHang':'hang'));
      assert.ok(!beginRecipe(g)&&!beginMeal(g,'bread'));assert.ok(startPastime(g,k));
      assert.ok(!startPastime(g,k)&&!endDay(g));
      const q=nightQuestion(g),wrong=(q.answer+1)%3;
      assert.equal(tryPastime(g,wrong),false);assert.equal(tryPastime(g,wrong),null);
      assert.equal(nightQuestion(restore(g)).line,q.line);assert.ok(tryPastime(g,q.answer));
      if(g.pals[id])assert.ok(!finishPastime(g,'date'));
      assert.ok(finishPastime(g,g.pals[id]?'friendly':'date'));assert.ok(!finishPastime(g,'friendly'));
      assert.equal(g.evening.activity.reply,NIGHT_TASTE[id][1+PASTIME_KEYS.indexOf(k)]);reactions++;
      assert.ok(startLateTalk(g));assert.ok(!endDay(g));
      for(const delta of [2,-2]){
        const test=restore(g),person=test.friends[id]||test.pals[id],l=test.evening.late;
        const score=hearts(person),dates=person.dates;
        assert.ok(replyLate(test,l.order.indexOf(Number(delta<0))));
        assert.equal(hearts(person),score+delta);assert.equal(person.dates,dates);
        assert.ok(!replyLate(test,0)&&!startLateTalk(test));assert.ok(endDay(test));
        assert.equal(test.diary.at(-1).evening.hearts,delta);talks++;
      }
      assert.ok(replyLate(g,0));assert.ok(endDay(g));
      assert.equal(messageToday(g).recap,NIGHT_TASTE[id].at(-1));
      if(k==='beer')assert.ok(!nightStock(g,k));else assert.ok(nightAvailable(g,k));
    }
    const seen=new Set();
    for(let n=0;n<36;n++){
      const home=newGame(me,0,n),person=home.friends[id]||home.pals[id];
      person.n=3;assert.ok(!stayCandidates(home).length);person.n=4;
      assert.equal(stayCandidates(home)[0],id);startEvening(home);seen.add(!!home.evening.visitor);
      if(!canHost(home))continue;
      const declined=restore(home);assert.ok(hostVisitor(declined,false));assert.ok(!canHost(declined));
      assert.equal(hearts(declined.friends[id]||declined.pals[id]),8);
      assert.ok(hostVisitor(home,true));assert.ok(!hostVisitor(home,true)&&!phoneOptions(home).length);
      assert.ok(!endDay(home)&&startPastime(home,'sky'));tryPastime(home,nightQuestion(home).answer);finishPastime(home,'friendly');
      assert.ok(startLateTalk(home));assert.ok(replyLate(home,home.evening.late.order.indexOf(1)));
      assert.ok(!stayCandidates(home).length);assert.ok(endDay(home));
      assert.ok(home.diary[0].evening.stay);assert.equal(messageToday(home).recap,STAY_MORNING);stays++;
    }
    assert.equal(seen.size,2);
  }
  console.log({questions:questions.size,personalDates:stories.size-1,shifts,net,reactions,talks,stays});
}

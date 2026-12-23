// Run 182 complete years with ordinary shuffled encounters and no forced dates.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
const files=JSON.parse(read('tools/build.cjs').match(/const scripts=(\[.*?\])\.map/)[1].replaceAll("'",'"'));
vm.runInNewContext(files.map(read).join('\n')+'\nconst ARRIVALS='+read('expansion/cast.json')+';\n'+read('expansion/register.js')+'\nconst CITY_WORDS='+read('walk/objects.json')+';\n'+read('walk/rules.js')+'\n('+test.toString()+')()',{console,assert});
function test(){
  assert.equal(IDS.length,14);assert.equal(PAL_IDS.length,14);
  assert.equal(Object.keys(PAIRS).length,91);
  const seen=new Set(),people=new Set();
  let years=0,largest=0;
  for(const me of IDS)for(const id of IDS)if(me!==id){
    const g=newGame(me,0,119+years),f=g.friends[id];
    assert.equal(outings(me,id).length,5);
    for(const place of VENUES)for(const word of CITY_WORDS[place])markStreetWord(g,place,word,true);
    assert.equal(streetTotal(g),60);
    for(let d=1;d<=364;d++){
      const who=encounter(g);
      assert.ok(enter(g,VENUES[d%VENUES.length]));
      const lesson=drill(g);
      assert.ok(tryDaily(g,lesson.list.indexOf(lesson.answer)));
      if(g.visit.key==='shop'&&g.coins>=90&&!g.bag.rings)assert.ok(buy(g,'rings'));
      if(g.pals[who]){
        assert.equal(startMeeting(g,who),false);assert.equal(milestone(g,who),null);
        if(g.pals[who].n===4)assert.ok(g.discoveries.includes(NEIGHBOURS[who].reward));
      }
      if(!g.visit.chat)openChat(g);
      if(g.visit.chat.key==='arrival')people.add(who);
      assert.ok(answerChat(g,d%2));
      if(who===id){
        const n=f.n,visit=n<5?null:f.outings.length%5;
        assert.ok(startMeeting(g,id,visit,n===5));
        if(visit===4){
          seen.add(pairKey(me,id));assert.equal(meeting(g).title,PAIRS[pairKey(me,id)].title);
        }
        changeStep(g,'test');changeStep(g,'choose');
        assert.ok(chooseReply(g,n===1?years%2:1));
        changeStep(g,'response');assert.ok(resolveMeeting(g));
        if(walkPartner(g)===id)for(const place of Object.keys(DATE_SPOTS))saveDateStamp(g,id,place,CHATS[id][0],1);
        const goal=milestone(g,id);
        if(goal)assert.ok(promise(g,goal[0]));
      }
      assert.ok(endDay(g));
    }
    assert.equal(f.route,years%2);
    assert.ok(readyForVows(g),me+' / '+id);
    assert.ok(g.discoveries.includes(CAST[id].keepsake));
    assert.ok(PAL_IDS.every(p=>g.discoveries.includes(NEIGHBOURS[p].reward)));
    const vow=years%2?'engage':'marry';
    for(let step=0;step<6;step++){
      assert.ok(ballLines(g)[step][1]);assert.ok(ballNext(g,step===3?vow:undefined));
    }
    assert.equal(g.stage,'ending');assert.equal(g.scene.vow,vow);
    const books=[];assert.equal(archiveYear(books,g),0);assert.ok(JSON.stringify({slots:{[me]:g},yearbooks:books}).length<900000);
    assert.equal(Object.keys(g.dateWalks[id]).length,15);
    largest=Math.max(largest,JSON.stringify({slots:{[me]:g},yearbooks:books}).length);
    years++;
  }
  assert.ok(largest*3+1000<900000);
  console.log('Largest completed story including all words and 15 walks:',largest,'characters, three such profiles fit the account copy.');
  assert.equal(people.size,16);assert.equal(seen.size,91);
  for(const id of Object.keys(ARRIVALS)){
    const g=newGame('alex');if(g.friends[id])g.friends[id].n=2;
    const steps=CAST[id]?[['listen'],['sorry'],['0','friends']]:[['0']];
    for(const keys of steps){
      const plan=nextPlan(g,id);
      assert.equal(plan.kind,CAST[id]?'thread':'project');
      g.stage='evening';g.evening={guest:id,step:'plan',plan:{...plan,page:'start'},date:false};
      teachPlan(g);
      for(const key of keys)assert.ok(choosePlan(g,key));
      assert.equal(g.evening.plan.page,'done');g.day+=3;
    }
  }
  console.log(years+' full years, 91 pairings both ways, fifth outings, 14 friendship arcs and 16 new message stories passed');
}

const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets'].map(file=>fs.readFileSync(path.join(__dirname,'..',file+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+`
const duties=new Set(),simulations=[];
for(const me of IDS){
  let g=newGame(me,1,IDSeed(me));
  delete g.shift;delete g.savedWords; // legacy year edition
  const social=()=>JSON.stringify([g.pals,g.friends,g.partner,g.together]);
  const before=social();
  assert.equal(startShift(g,'cinema'),false);
  for(let d=0;d<364;d++){
    const job=JOB_IDS[d%4],count=Math.floor(d/4),wallet=g.coins;
    assert.equal(g.day,d+1);
    assert.ok(startShift(g,job));
    assert.equal(g.visit,null);assert.equal(g.scene,null);
    assert.equal(g.shift.number,count+1);
    assert.equal(startShift(g,job),false);
    assert.equal(enter(g,job),false);
    assert.equal(endDay(g),false);
    let extras=0;
    for(let i=0;i<4;i++){
      const task=shiftTask(g),s=g.shift;
      assert.equal(s.task,i);
      assert.equal(nextDuty(g),false);
      assert.equal(tryWork(g,42),null);
      assert.equal(task.options.length,new Set(task.options).size);
      assert.equal(task.options.length,i===2?4:3);
      assert.ok(task.targets.every(x=>task.options.includes(x)));
      duties.add(task.line);
      if(i===1)duties.add(labelLine(JOBS[job],task.product));
      if((d+i)%3===0){
        const n=task.options.find(x=>!task.targets.includes(x));
        assert.equal(tryWork(g,n),false);
        assert.equal(tryWork(g,n),null);
      }else extras++;
      for(const correct of task.targets.slice().reverse()){
        assert.equal(tryWork(g,correct),true);
        assert.equal(tryWork(g,correct),null);
        assert.equal(g.coins,wallet);assert.equal(endDay(g),false);
      }
      g=JSON.parse(JSON.stringify(g));
      assert.ok(nextDuty(g));assert.equal(nextDuty(g),false);
    }
    const wage=(count<3?12:count<8?15:18)+extras;
    assert.equal(g.coins,wallet+wage);
    assert.equal(g.shift.wage,wage);
    assert.equal(tryWork(g,0),null);
    assert.equal(g.day,d+1);
    assert.ok(endDay(g));
    assert.equal(g.diary[d].job,job);assert.equal(g.diary[d].wage,wage);
    assert.equal(g.diary.length,d+1);
    assert.equal(social(),before);
  }
  assert.equal(g.stage,'ending');assert.equal(g.scene,null);assert.equal(g.day,364);
  assert.equal(g.coins,20+g.diary.reduce((s,d)=>s+d.wage,0));
  simulations.push([me,g.diary.length,g.coins]);
}
function IDSeed(me){return 17591*(IDS.indexOf(me)+5)}
for(const line of WORK_LINES)assert.ok(duties.has(line),line);
console.log(simulations, duties.size,'unique instructions and labels');
`,{console,assert});


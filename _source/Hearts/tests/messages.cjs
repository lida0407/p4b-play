// Deterministic playthroughs with no renderer, server or stored user data.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets','practice','yearbook'].map(k=>fs.readFileSync(path.join(__dirname,'..',k+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+'\n('+runChecks.toString()+')()', {assert,console});
function runChecks(){
  const restore=g=>JSON.parse(JSON.stringify(g));
  const tried=new Set(),modes=['cocoa','date','stay','plan','dinner'];
  let heartsEarned=0,messages=0;
  for(const me of IDS)for(const id of Object.keys(CITIZENS)){
    if(me===id)continue;
    for(let seed=1;seed<=40;seed++){
      const g=newGame(me,0,seed),f=g.friends[id]||g.pals[id],mode=modes[seed%modes.length];
      f.n=2;
      if(mode==='date'&&g.friends[id])f.dating=true;
      const yesterday={sender:id,guest:id,flavour:'plain',date:!!f.dating};
      if(mode==='plan')yesterday.plan={title:'By the river',recap:TEXTS.closer};
      if(mode==='dinner')yesterday.dish=Object.keys(DISHES)[0];
      if(mode==='stay')yesterday.stay=true;
      g.day=2;g.diary=[{evening:yesterday}];
      const before=hearts(f);
      readMessage(g);
      // Old open messages do not have a followUp property. Reading, closing
      // or ignoring them never costs time or changes a relationship.
      const options=followUpChoices(g);
      assert.equal(options.length,3);
      assert.equal(new Set(options.map(o=>o.key)).size,3);
      assert.deepEqual(options,followUpChoices(restore(g)));
      assert(!sendFollowUp(g,'invite'));
      assert(!sendFollowUp(g,'__proto__'));
      assert.equal(hearts(f),before);
      assert.equal(g.stage,'town');
      if(!f.dating)assert(!options.some(c=>['special','care','close','day'].includes(c.key)));
      if(id==='zofia')assert(options.every(c=>['glad','chat','coffee','again'].includes(c.key)));
      const skipped=restore(g);
      assert(startEvening(skipped));assert(endDay(skipped));
      assert.equal(hearts(skipped.friends[id]||skipped.pals[id]),before);
      assert.equal(followUpChoices(skipped).length,0);
      assert(startEvening(g));
      assert.deepEqual(options,followUpChoices(g));
      assert.equal(phoneOptions(g).length,0);
      messages++;
      assert(options.filter(c=>c.bonus).length<=1);
      for(const {key,bonus} of options){
        tried.add(key);
        const copy=restore(g);
        assert(sendFollowUp(copy,key));
        assert([0,1].includes(bonus));
        heartsEarned+=bonus;
        const after=restore(copy),person=after.friends[id]||after.pals[id];
        assert.equal(hearts(person),before+bonus);
        if(bonus)delete person.heartChange;
        assert.deepEqual(person,restore(f));
        assert.equal(after.inbox.followUp.key,key);
        assert.equal(after.inbox.followUp.bonus,bonus);
        assert(after.lessons.some(t=>t.id===me&&t.line===FOLLOW_UPS[key][0]));
        assert.deepEqual(after.evening,restore(g.evening));
        assert.equal(after.coins,g.coins);assert.equal(after.day,g.day);
        const snap=JSON.stringify(copy);
        for(const other of options)assert(!sendFollowUp(copy,other.key));
        assert(!sendFollowUp(restore(copy),key));
        assert.equal(JSON.stringify(copy),snap);
      }
    }
  }
  assert.equal(tried.size,Object.keys(FOLLOW_UPS).length);
  assert(heartsEarned/messages>.28&&heartsEarned/messages<.38);
  console.log(messages,'follow-ups,',tried.size,'replies,',heartsEarned,'heart opportunities. All players, friends, skips and reloads passed.');
}

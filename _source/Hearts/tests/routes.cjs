const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const run=['cast','stories','extras','pairs','city','talk','work','engine','evening','paths','letters','learning','plans','domestic','career','flat','pastimes','seasons','streets'].map(file=>fs.readFileSync(path.join(__dirname,'..',file+'.js'),'utf8')).join('\n');
vm.runInNewContext(run+`
const solve=g=>{
  const d=drill(g);
  assert.equal(d.list.length,3);
  assert.equal(new Set(d.list).size,3);
  assert.ok(d.list.includes(d.answer));
  const ok=d.list.indexOf(d.answer),before=g.coins;
  assert.equal(tryDaily(g,(ok+1)%3),false);
  assert.ok(tryDaily(g,ok));
  assert.equal(tryDaily(g,ok),false);
  assert.equal(g.coins,before+6);
};
function finish(g,i){
  const f=g.friends[g.visit.id];
  assert.ok(meeting(g).focus);assert.ok(practiceMode(g));
  assert.equal(endDay(g),false);
  changeStep(g,'test');changeStep(g,'choose');
  if(options(g)[i].locked){assert.equal(chooseReply(g,i),false);i=0}
  assert.ok(chooseReply(g,i));changeStep(g,'response');
  assert.ok(resolveMeeting(g));assert.equal(resolveMeeting(g),false);
  assert.equal(f.last,g.day);
}
let years=0,days=0,branches=0;
for(const me of IDS){
  const sample=new Set();
  for(let i=0;i<64;i++){
    const g=newGame(me,0,i),seen=new Set();sample.add(encounter(g));
    assert.ok(g.friends[encounter(g)]);
    for(let d=0;d<11;d++){seen.add(encounter(g));enter(g,'cafe');solve(g);endDay(g)}
    assert.equal(seen.size,11);
  }
  assert.equal(sample.size,5);
  for(const id of IDS.filter(x=>x!==me)){
    for(let path=0;path<32;path++){
      const g=newGame(me,path%6,70321+path),f=g.friends[id];
      while(f.n<5){
        assert.ok(g.day<70);
        if(encounter(g)===id){
          enter(g,'gym');solve(g);
          assert.equal(startMeeting(g,me),false);
          assert.ok(startMeeting(g,id));
          assert.equal(meeting(g),STORIES[id][f.n]);
          finish(g,(path>>f.n)&1);
          assert.equal(f.history.length,f.n);
        }else{enter(g,'gym');solve(g)}
        endDay(g);
      }
      assert.equal(f.route,(path>>1)&1);
      assert.equal(f.dating,!!((path&5)&&(path&8)));
      assert.ok(g.discoveries.includes(CAST[id].keepsake));branches++;
    }
    for(const outcome of ['friends','engage','marry']){
      const g=newGame(me,years%6,9377317*(years+1)),f=g.friends[id];
      const modes=new Set(),places=new Set(),romantic=outcome!=='friends';
      assert.equal(Object.keys(g.friends).length,5);
      assert.equal(Object.keys(g.pals).length,6);
      for(let d=1;d<=YEAR_END;d++){
        assert.equal(g.day,d);assert.equal(g.stage,'town');
        assert.equal(roundName(g),Math.ceil(d/7));assert.equal(g.diary.length,d-1);
        assert.equal(ballNext(g,'marry'),false);
        const who=encounter(g),where=VENUES[(d-1)%16];
        const copy=JSON.parse(JSON.stringify(g));
        assert.ok(enter(copy,'bistro'));assert.equal(copy.visit.id,who);
        assert.ok(enter(g,where));assert.equal(enter(g,'cafe'),false);
        assert.equal(g.visit.id,who);assert.equal(endDay(g),false);
        modes.add(g.visit.mode);places.add(where);
        assert.equal(buy(g,where==='cafe'?'seeds':'tea'),false);
        solve(g);
        if(where==='shop'&&g.coins>=90&&!g.bag.rings){assert.ok(buy(g,'rings'));assert.equal(buy(g,'rings'),false)}
        if(where==='florist'){
          assert.ok(buy(g,'seeds'));assert.ok(give(g,who,'seeds'));assert.equal(give(g,who,'seeds'),false);
          assert.equal(g.bag.seeds,0);
        }
        if(g.pals[who]){
          assert.equal(startMeeting(g,who),false);assert.equal(milestone(g,who),null);
          assert.equal(promise(g,'steady'),false);assert.equal(g.friends[who],undefined);
        }else if(who===id){
          const n=f.n;
          assert.ok(startMeeting(g,id,n<5?null:f.outings.length%5,romantic&&n>=5));
          finish(g,romantic?1:0);
          const m=milestone(g,id);
          if(m){
            assert.ok(d>(m[1]-1)*7);assert.ok(f.dates>=m[2]);
            assert.ok(promise(g,m[0]));assert.equal(promise(g,m[0]),false);
            assert.equal(g.partner,id);
          }
        }else if(g.partner){
          assert.equal(startMeeting(g,who,0,true),false);
          if(g.friends[who].n<5){assert.ok(startMeeting(g,who));finish(g,1)}
        }
        assert.equal(g.day,d);assert.ok(endDay(g));days++;
      }
      assert.equal(g.stage,'ball');assert.equal(g.day,364);assert.equal(g.diary.length,364);
      assert.equal(g.scene.id,id);assert.equal(endDay(g),false);
      assert.equal(readyForVows(g),romantic);assert.ok(g.bag.rings);
      assert.equal(places.size,16);assert.equal(modes.size,4);
      assert.ok(PAL_IDS.every(p=>g.discoveries.includes(NEIGHBOURS[p].reward)));
      for(let j=0;j<6;j++){
        assert.ok(ballLines(g)[j][1]);
        if(j===3&&!romantic)assert.equal(ballNext(g,'marry'),false);
        assert.ok(ballNext(g,j===3?outcome:undefined));
      }
      assert.equal(g.stage,'ending');assert.equal(g.scene.romance,romantic);
      assert.equal(g.scene.vow,romantic?outcome:undefined);
      assert.equal(ballNext(g),false);assert.equal(endDay(g),false);years++;
    }
  }
}
let locals=0;
for(const place of VENUES)for(const choice of [0,1]){
  const g=newGame('alex',4,17);
  enter(g,place);solve(g);
  assert.equal(localDate(g),false);
  const f=g.friends[g.visit.id];
  f.n=5;f.dating=true;f.dates=7;
  assert.ok(localDate(g));assert.equal(endDay(g),false);
  assert.ok(chooseDate(g,choice));assert.equal(chooseDate(g,choice),false);
  assert.equal(f.dates,8);assert.equal(f.history.at(-1).local,place);
  assert.ok(endDay(g));assert.equal(g.day,2);locals++;
}
const solo=newGame('alex');for(let i=0;i<364;i++)endDay(solo);
assert.equal(solo.stage,'ending');assert.equal(solo.scene,null);assert.equal(solo.day,364);
console.log({branches,years,days,locals,solo:solo.stage});
`,{console,assert});

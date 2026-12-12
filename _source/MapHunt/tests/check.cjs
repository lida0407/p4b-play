const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const elems={},mem=new Map(),localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)};
const node=()=>({style:{},open:false,setAttribute(){},close(){this.open=false},showModal(){this.open=true},append(){},scrollIntoView(){},remove(){}});
const document={addEventListener(){},querySelector(q){return elems[q]??=node()},createElement:node,body:{dataset:{}}}
const offline = true;
const file = process.argv[2] || require('path').join(__dirname,'../dist/town.html');
const src=[...fs.readFileSync(file,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const run=tests=>vm.runInNewContext(src+'\n'+tests,{offline,console,document,location:{hash:""},window:{addEventListener(){},scrollTo(){}},innerWidth:390,localStorage,assert,fs,setTimeout:f=>f()})
run(String.raw`
assert.equal(words.length,525);assert.equal(pocket.length,60);assert.equal(rooms.length,20);
function check(s){if(offline){for(const img of s.matchAll(/<img [^>]+src="([^"]+)/g))assert(img[1].startsWith('data:image/webp;base64,UklGR'));s=s.replace(/data:image[^"]+/g,'illustration')}assert(!/undefined|NaN|\bnull\b/.test(s));for(const m of s.matchAll(/onclick="([^"]+)"/g))new Function('event',m[1]);for(const m of s.matchAll(/src="(art[^"]+)"/g))assert(fs.existsSync('dist/'+m[1]))}
check(app.innerHTML);let sentences=new Set();
for(let i=0;i<60;i++){
 play(Math.floor(i/20),i%20);
 check(app.innerHTML);assert(r.why);assert.equal(pocket[i].words.length,5);levelList();check(modal.innerHTML);modal.close();
 for(let [pl,en] of lines()){assert(pl&&en);sentences.add(pl)}
 if(!g){hint();for(let j=1;j<=7;j++){searchSpot(j);check(app.innerHTML)}}
 else{
 const shelf=stock();assert.equal(unique(shelf).length,6);assert(r.ids.every(k=>shelf.includes(k)));
 pick(shelf.find(k=>!r.ids.includes(k)));assert.equal(state.pack.length,0);
 pick(r.ids[0]);undo();assert.equal(state.pack.length,0);
 r.ids.forEach(id=>{pick(id);check(app.innerHTML)});assert(ready());finish(g===1?'':i%2?'card':'cash');
 }
 assert(state.done);check(app.innerHTML);assert.equal(S.done.length,i+1);lesson();check(modal.innerHTML);modal.close();
 home();play(Math.floor(i/20));assert(state.done);assert.equal(N,i);
}
journal('all');filterWords('lozko');assert($('#results').innerHTML.includes('łóżko'));modal.close();
assert.equal(S.done.length,60);assert.equal(S.seen.length,520);
play(1,0,true);pick('milk');console.log(S.done.length,'activities,',S.seen.length,'words,',sentences.size,'distinct paired lines passed');
`);
run("play(1);assert.equal(state.pack.join(),'milk');pick('coffee');assert(ready());finish();assert.equal(S.done.length,60);console.log('Resume and replay passed')");
mem.set('p4b.miasteczko.v1','broken');run("assert.equal(S.done.length,60);console.log('Backup load passed')");

// Test old save migration, hints, incorrect answers, interruption and replay.
const oldSave=JSON.parse(mem.get('p4b.miasteczko.v1'));delete oldSave.found;
mem.set('p4b.miasteczko.v1',JSON.stringify(oldSave));
run(`
assert.equal(earned().length,60);
startHunt();
assert(app.innerHTML.includes('Town hunt · 1 of 12'));assert.equal(route[0],1);assert.equal(new Set(route).size,12);
tapPin(0);assert(!hit);assert.equal(S.found.length,0);
revealHint();assert(app.innerHTML.includes("bridge"));assert(hintOn);
tapPainting({currentTarget:{getBoundingClientRect:()=>({width:360,height:203,left:0,top:0})},clientX:173,clientY:148});assert(hit);tapPin(1);assert.equal(S.found.length,1);home();
`);
run(`
assert.equal(earned().length,61);
startHunt();assert.equal(route.length,11);assert(!route.includes(1));
for(let t=0;t<11;t++){
 const w=landmarks[route[t]];
 assert.equal((app.innerHTML.match(/class="mapPin /g)||[]).length,3);
 assert(app.innerHTML.includes(w.pl));assert(!hintOn);assert(!hit);
 tapPin(route[t]);assert(hit);assert(app.innerHTML.includes(w.phrase));assert(app.innerHTML.includes(w.meaning));
 assert.equal(earned().length,62+t);advanceHunt();
}
assert(modal.innerHTML.includes("Town hunt complete!"));assert.equal(S.seen.length,525);assert.equal(S.done.length,60);
startHunt(true);
for(let t=0;t<12;t++){tapPin(route[t]);advanceHunt()}
assert.equal(new Set(earned()).size,72);assert.equal(earned().length,72);
for(let group=-1;group<=3;group++){
 album(group);let expected=group<0?72:group===3?12:20;
 assert.equal((modal.innerHTML.match(/onclick="openCard/g)||[]).length,expected);
 review(group);assert.equal(queue.length,expected);
 let first=queue[0];flipCard();rate(false);assert.equal(queue.at(-1),first);
 assert.equal(mastered,0);assert.equal(queue.length,expected);
 while(queue.length){
   const k=queue[0],c=getCard(k);
   assert(c.label&&c.pl&&c.en);assert(modal.innerHTML.includes(c.pl));
   assert(modal.innerHTML.includes('Show English'));assert(!modal.innerHTML.includes('undefined'));
   flipCard();assert(modal.innerHTML.includes(c.en));
   const markup=modal.innerHTML.replace(/data:image[^"]+/g,'illustration');
   for(const action of markup.matchAll(/onclick="([^"]+)"/g))new Function('event',action[1]);
   for(const m of modal.innerHTML.matchAll(/<img [^>]+src="([^"]+)/g))assert(offline?m[1].startsWith('data:image/webp;base64,UklGR'):fs.existsSync('dist/'+m[1]));
   rate(true);
 }
 assert.equal(mastered,expected);assert(modal.innerHTML.includes('Practice complete'));
}
console.log("12 map words, 72 cards, 5 practice options, legacy saves and replay passed");
`)

mem.clear();
run(`
album();assert(modal.innerHTML.includes('>Town hunt</button>'));assert.equal(decks[3],'Town hunt');
help();assert(modal.innerHTML.includes('<b>Town hunt</b>'));modal.close();
startHunt();assert.equal(earned().length,0);home();visitFriend(0);assert.equal(n,0);
searchSpot(r.target);home();visitFriend(0);assert.equal(n,1);
home();visitFriend(0);assert.equal(n,1);
console.log('New player, first reward and automatic continuation passed');
`);
mem.clear();
run(`
startStages();startStages(3);assert.equal(stage,0);answerTrip(clue.answer);nextTrip();assert.equal(stepNo,1);
`);
run(`
startStages();assert.equal(stepNo,1);
assert.equal(stages.length,150);
assert.equal(mapWords.size,500);
assert.equal(dayTrip.length,21);
assert.equal(foundWords.size,1);
const allPrompts=new Set([...stages.flatMap(s=>s.clues.flatMap(clueSpeech)), ...landmarks.flatMap(l=>[l.pl,l.phrase])]);
assert.equal(allPrompts.size,1271);
assert.equal(entryClass.size,500);
for(const {pl,en} of wordIndex){
  assert(entryClass.has(pl),pl);
  assert(wordNote(pl)&&!wordNote(pl).includes('undefined'),pl);
  if(en.startsWith('to '))assert(firstPerson[pl],pl);
}
for(const [noun,g] of Object.values(descriptionNouns)) assert.equal(entryClass.get(noun),descriptionGenders[g],noun);
assert.equal(Object.keys(recordings).length,allPrompts.size);
for (const name of allPrompts) {
  const clips=recordings[name];
  assert.equal(clips.length,2);
  assert(clips[0].startsWith('data:audio/mpeg;base64,'));
  assert(clips[1].length > clips[0].length);
}
let nClues=1,pinQuestions=1;
for(let s=0;s<stages.length;s++){
 const entry=stages[s];
 assert.equal(stage,s);
 assert(ART[entry.art]);
 for(let j=s?0:1;j<entry.clues.length;j++){
  const {answer:i,mode,targets,pl,en,word}=clue;
  if(entry.story){
    const was=trip.counts[s],total=foundWords.size,path=(s-storyStart)%2;
    assert.equal(stageTab(s),'stories');assert.equal(mode,'talk');
    assert.equal(stepNo,j);assert.equal(entry.clues.length,4);
    assert.equal(choices.length,2);assert.equal(new Set(choices).size,2);
    assert.equal(clue.fork,j===1);
    assert.equal(clue.replies.length,2);assert(clue.why.length>25);
    for(const text of [clue,...clue.replies]){
      assert(text.pl&&text.en);assert(recordings[text.pl]);assert(app.innerHTML.includes(text.pl));
    }
    if(j===2)assert.equal(clue,entry.clues[j].paths[path]);
    answerTrip(2);assert(!solved);assert.equal(trip.counts[s],was);
    if(!clue.fork){
      answerTrip(1);
      assert(!solved);assert.equal(trip.counts[s],was);
      assert(app.innerHTML.includes(clue.retry.pl)&&app.innerHTML.includes(clue.retry.en));
    }
    translated=true;tripScreen();assert(app.innerHTML.includes(clue.en));
    for(const a of app.innerHTML.matchAll(/onclick="([^"]+)"/g))new Function('event',a[1]);
    answerTrip(clue.fork?path:0);assert(solved);
    assert.equal(trip.counts[s],j+1);assert.equal(foundWords.size,total);
    if(j===3){
      assert(modal.open);
      assert.equal(savedPath(s),path);
      assert.equal(dictionaryLines.length,8);
      for(const [k,q] of entry.clues.entries()){
        const v=q.paths?q.paths[path]:q;
        assert(modal.innerHTML.includes(v.why));assert.equal(dictionaryLines[k*2],v.pl);
        assert.equal(dictionaryLines[k*2+1],v.replies[v.fork?path:0].pl);
      }
      assert(modal.innerHTML.includes(entry.keepsakes[path]));modal.close();
    }
    nClues++;nextTrip();
    if(s===shiftStart-1&&j===3){
      assert(modal.innerHTML.includes('Mela’s birthday picnic'));startStages(trip.at);
    }
    continue;
  }
  if(entry.shift){
    assert.equal(stageTab(s),mode);assert.equal(stepNo,j);
    assert.equal(choices.length,0);assert(clue.why.length>25);
    assert.equal(new Set(jobBoard.order).size,jobBoard.order.length);
    assert(!/NaN|undefined/.test(app.innerHTML.replace(/data:image[^"]+/g,'art')),s+':'+j);
    for(const a of app.innerHTML.matchAll(/onclick="([^"]+)"/g))new Function('event',a[1]);
    const was=trip.counts[s];
    answerTrip(i);assert(!solved);
    if(mode==='kitchen'){
      assert.equal(clue.tools.length,4);assert(clue.tools.includes(i));
      assert(clue.items.every(id=>id==='dish'||entry.pantry.includes(id)));
      const wrong=entry.pantry.find(id=>!clue.items.includes(id));
      cookChoice(wrong);cookChoice(i,true);assert(jobBoard.miss&&!solved);
      cookChoice(clue.items[0]);cookChoice(clue.tools[2],true);
      assert(jobBoard.miss&&!solved);assert.equal(jobBoard.pick,clue.items[0]);
      cookChoice(clue.items[0]);assert.equal(jobBoard.pick,null);
      for(const [k,id] of clue.items.slice().reverse().entries()){
        cookChoice(i,true);cookChoice(id);
        if(k<clue.items.length-1){
          assert(!solved);assert.equal(was,trip.counts[s]);assert.equal(jobBoard.done[0],id);
          const before=jobBoard.done.length;
          cookChoice(id);assert.equal(jobBoard.done.length,before);
        }
      }
    }else{
      const items=clue.rows||clue.options;
      if(mode==='detectives'){
        const good=items[i];
        assert.equal(items.filter(o=>o[0]===good[0]&&o[3]===good[3]).length,1);
        assert(items.some(o=>o[0]===good[0]&&o[3]!==good[3]));
        assert(items.some(o=>o[0]!==good[0]&&o[3]===good[3]));
      }else{
        assert.equal(new Set(items.map(x=>x.platform)).size,items.length);
        const good=items[i];assert.equal(good.stop,clue.dest);assert.equal(good.leave,good.plan+good.delay);
        const same=items.filter(o=>o.stop===clue.dest);
        if(clue.rule==='transfer'){
          const prev=entry.clues[j-1];assert.equal(clue.rider,prev.rider);
          assert.equal(clue.change,prev.rows[prev.answer].arrive);assert.equal(clue.origin,prev.dest);
          assert.equal(good.leave,Math.min(...same.map(x=>x.leave).filter(x=>x>=clue.change+5)));
        }
        if(clue.rule==='last')assert.equal(good.leave,Math.max(...same.map(x=>x.leave).filter(x=>x<clue.at)));
        if(clue.rule==='after')assert.equal(good.leave,Math.min(...same.map(x=>x.leave).filter(x=>x>clue.at)));
        if(clue.rule==='arrive')assert.deepEqual(same.filter(x=>x.arrive<clue.at),[good]);
        if(clue.rule==='exact')assert.deepEqual(same.filter(x=>x.leave===clue.at),[good]);
        if(clue.rule==='line')assert.deepEqual(same.filter(x=>x.line===clue.number),[good]);
        if(clue.rule==='soon')assert.equal(good.leave,Math.min(...same.map(x=>x.leave)));
      }
      confirmService();assert(!solved);
      for(const k of jobBoard.order.filter(k=>k!==i)){
        chooseService(k);confirmService();assert(!solved);assert(jobBoard.miss);
        assert.equal(trip.counts[s],was);
      }
      chooseService(i);translated=true;tripScreen();assert(app.innerHTML.includes(en));
      if(clue.more)assert(app.innerHTML.includes(clue.translation));
      confirmService();
    }
    assert(solved);assert.equal(trip.counts[s],j+1);
    assert.equal(S.missions[s],undefined);
    assert.equal(foundWords.size,500);
    assert(!/NaN|undefined/.test(app.innerHTML.replace(/data:image[^"]+/g,'art')),s+':'+j);
    if(j+1===entry.clues.length){
      assert(modal.open);assert.equal(dictionaryLines.length,entry.clues.length*(clue.options?2:1));
      for(const c of entry.clues){
        assert(modal.innerHTML.includes(c.why));assert(modal.innerHTML.includes(c.result));
        assert(modal.innerHTML.includes(c.en));assert(dictionaryLines.includes(c.pl));
        if(c.more)assert(dictionaryLines.includes(c.more));
      }
      modal.close();
    }
    nClues++;nextTrip();
    if(j===entry.clues.length-1&&s+1<stages.length&&stages[s+1].shift!==mode){
      assert(modal.innerHTML.includes(shiftGroup(mode).name+' complete!'));startStages(trip.at);
    }
    continue;
  }
  if(entry.mini){
    const was=trip.counts[s],total=foundWords.size;
    assert.equal(stageTab(s),mode);
    assert.equal(choices.length,0);assert.equal(entry.clues.length,6);
    assert(!miniReady());assert(!solved);assert(clue.why.length>=24);
    assert(!/NaN|undefined/.test(app.innerHTML));
    for(const a of app.innerHTML.matchAll(/onclick="([^"]+)"/g))new Function('event',a[1]);
    assert.notEqual(miniEntry(),i);
    answerTrip(i);assert(!solved);
    if(mode==='trails'){
      const prev=entry.clues[j-1];
      assert.equal(clue.from,j?[...prev.answer].reduce(followTrail,prev.from):trailLegs[s-miniStart][2]);
      let pos=clue.from;
      for(const d of i){pos=followTrail(pos,d);assert(pos>=0&&pos<20)}
      assert.notEqual(pos,clue.from);
      for(const d of i.slice(0,-1))miniPick(d);
      miniPick(Object.keys(trailStep).find(d=>d!==i.at(-1)&&followTrail(trailPosition(),d)!==-1));
    }else if(mode==='orders'){
      assert.equal(clue.goods.length,i.length);
      assert(clue.goods.every(k=>food[k]&&stallGoods[k]));
      const bad=clue.goods[[...i].indexOf('0')];
      assert(bad);miniPick(bad);answerTrip(miniEntry());
    }else{
      assert.equal(mode,'sentences');
      assert(!app.innerHTML.includes(pl));
      assert.equal(bank.length,new Set(bank).size);
      assert.notEqual(bank.slice(0,clue.tiles.length).join(' '),i);
      assert(!/undefined|NaN/.test(illustrateAction(...clue.scene.split(' '),'test')));
      for(const token of clue.tiles.slice().reverse())miniPick(bank.indexOf(token));
    }
    assert(!solved);assert(!!app.innerHTML.includes('Try again'),pl);
    assert.equal(trip.counts[s],was);
    const wrong=miniEntry();
    translated=true;tripScreen();assert.equal(miniEntry(),wrong);
    assert(app.innerHTML.includes(en));translated=false;
    miniRetry();assert.equal(selected,-1);assert(!solved);
    if(mode==='trails'){
      assert.equal(draft.length,i.length-1);miniPick(i.at(-1));
    }else if(mode==='orders'){
      miniClear();assert.equal(draft.length,0);
      for(const id of clue.goods.slice().reverse()){
        for(let n=0;n<+i[clue.goods.indexOf(id)];n++)miniPick(id);
      }
      assert.equal(miniEntry(),i);answerTrip(miniEntry());
    }else{
      for(const word of clue.tiles)miniPick(bank.indexOf(word));
    }
    assert.equal(miniEntry(),i);assert(solved);
    assert.equal(trip.counts[s],j+1);assert.equal(foundWords.size,total);
    assert(app.innerHTML.includes(pl)&&app.innerHTML.includes(en));
    miniRemove(0);miniClear();miniPick('L');assert.equal(miniEntry(),i);
    if(j===5){
      assert(modal.open);
      assert.equal(dictionaryLines.length,6);
      for(const c of entry.clues){
        assert(modal.innerHTML.includes(c.why));assert(modal.innerHTML.includes(c.pl));
        assert(modal.innerHTML.includes(c.en));assert(recordings[c.pl]);
      }
      modal.close();
    }
    nClues++;nextTrip();
    if(j===5&&s<stages.length-1&&stages[s+1].mini!==mode){
      assert(modal.innerHTML.includes(miniNames[mode]+' complete!'));startStages(trip.at);
    }
    continue;
  }
  const expected=entry.time?0:entry.description?targets.length:3;
  assert.equal(stepNo,j);assert.equal(choices.length,expected);assert.equal(new Set(choices).size,expected);
  if(entry.time){
    assert.equal(mode,'setTime');assert(i>=0 && i<entry.cycle*60 && i%5===0);
    assert.notEqual(clockValue,i);assert.equal(entry.clues.length,6);
    assert(app.innerHTML.includes('id="timeDial"'));assert(clue.why.length>25);
    assert.equal(stageTab(s),'time');assert.equal(!!app.innerHTML.includes('id="timePM"'),entry.cycle===24);
    assert(!/NaN|undefined/.test(app.innerHTML));
    for(const a of app.innerHTML.matchAll(/onclick="([^"]+)"/g)) new Function('event',a[1]);
  }else assert(choices.includes(i));
  assert(pl&&en);
  if(mode==='endings')assert(!app.innerHTML.includes(pl));
  else assert(app.innerHTML.includes(pl));
  assert(!app.innerHTML.includes('undefined'), [s,j,pl].join(' '));
  if(word)assert(/^[a-ząćęłńóśźż]+$/u.test(pl),pl);
  if(mode==='meaning')assert.equal(new Set(targets.map(w=>w[1])).size,targets.length);
  const old=trip.counts[s],wordsBefore=foundWords.size;
  nextTrip();answerTrip(-1);assert(!solved);assert.equal(stepNo,j);
  answerTrip(entry.time?clockValue:choices.find(k=>k!==i));assert(!solved);assert.equal(trip.counts[s],old);
  assert.equal(foundWords.size,wordsBefore);
  assert(app.innerHTML.includes('Try again'));
  translated=true;tripScreen();assert(app.innerHTML.includes(en));
  translated=false;
  if(mode==='pin'){
   const [,,x,y]=targets[i];
   assert(x>=5&&x<=95&&y>0&&y<100);
   assert(spacedPins(targets,i).length,pl);
   for(const set of spacedPins(targets,i)){
    assert.equal(new Set(set).size,3);assert(set.includes(i));
    for(const width of [300,348,366,768,1100]){
     const d=width<320?36:width<715?40:Math.max(44,Math.min(66,width*.054));
     const centres=set.map(k=>[width*targets[k][2]/100,width*9/16*targets[k][3]/100+(targets[k][3]<25?1:-1)*d*.42]);
     for(const [a,pt] of centres.entries()){
      assert(pt[0]>.37*d&&pt[0]<width-.37*d&&pt[1]>.37*d&&pt[1]<width*9/16-.37*d,pl);
      for(const q of centres.slice(a+1))assert(Math.hypot(pt[0]-q[0],pt[1]-q[1])>=d,pl);
     }
    }
   }
   assert.equal((app.innerHTML.match(/class="mapPin /g)||[]).length,3);
   tripPoint({currentTarget:{getBoundingClientRect:()=>({width:346,height:195,left:0,top:0})},clientX:x*3.46,clientY:y*1.95});
   pinQuestions++
  } else if(entry.time){
    const original=clockValue;setDial(-5);setDial(2);setDial(1440);setDial(NaN);
    assert.equal(clockValue,original);assert.equal(selected,original);
    answerTrip(i);assert(!solved);setDial(i);assert.equal(selected,-1);answerTrip(clockValue);
    assert.equal(foundWords.size,wordsBefore);
    assert(app.innerHTML.includes(timeLabel(i,entry.cycle)));
    assert(app.innerHTML.includes('timeShine'));assert(!app.innerHTML.includes('id="checkTime"'));
  } else if(mode==='motion'){
    assert.equal(targets.length,3);assert.equal(new Set(targets.map(t=>t.verb)).size,3);
    assert(mapWords.has(clue.noun));assert.equal(targets[i].pl,clue.pl);
    assert.equal((app.innerHTML.match(/class="motionChoice /g)||[]).length,3);
    assert.equal((app.innerHTML.match(/class="motionArt"/g)||[]).length,3);
    for(const t of targets){
      assert(mapWords.has(t.verb),t.verb);
      assert(recordings[t.pl],t.pl);
      const art=illustrateAction(clue.item,t.motion,0);
      assert(art.includes('animateTransform'));assert(!/undefined|NaN/.test(art));
    }
    answerTrip(i);
    for(const t of targets)assert(app.innerHTML.includes(t.pl));
  } else if(entry.description){
    assert(clue.spoken.every(text=>recordings[text]));
    assert(mapWords.has(clue.noun));assert(clue.adjectives.every(w=>mapWords.has(w)));
    if(mode==='endings'){
      assert.equal(clue.spoken[0],clue.noun);
      assert.equal(clue.answer,clue.gender);assert.equal(new Set(targets.map(t=>t.label)).size,expected);
      assert(!app.innerHTML.includes(pl));
    }else{
      assert.equal(new Set(targets.map(t=>t.pl)).size,expected);
      assert.equal(targets[i].pl,clue.pl);
      const art=targets.map(t=>descriptionArt.scene(clue.item,t.adjectives));
      assert.equal(new Set(art).size,expected);
      assert(art.every(a=>!/undefined|NaN/.test(a)));
    }
    answerTrip(i);assert(clue.adjectives.every(w=>foundWords.has(w)));
  } else {
    assert.equal((app.innerHTML.match(mode==='clock'?/class="dial /g:/class="meaningChoice /g)||[]).length,3);
    answerTrip(i);
  }
  assert(solved);assert(app.innerHTML.includes(en));assert.equal(trip.counts[s],j+1);
  assert.equal(foundWords.has(pl),word);answerTrip(i);assert.equal(trip.counts[s],j+1);
  if(j===entry.clues.length-1){
    assert(modal.open);
    assert(modal.innerHTML.includes('Stage '+(s+1)+' complete!'));
    assert.equal((modal.innerHTML.match(/class="dictRow"/g)||[]).length,entry.clues.length);
    assert(!/undefined|NaN/.test(modal.innerHTML));
    for(const c of entry.clues){
      assert(modal.innerHTML.includes(c.pl));assert(modal.innerHTML.includes(c.en));
      assert(recordings[c.pl]);
      if(entry.time){
        assert(modal.innerHTML.includes(c.why));assert(modal.innerHTML.includes(timeLabel(c.answer,entry.cycle)));
      }
    }
    assert.equal(dictionaryLines.length,entry.clues.length);
    modal.close();
  } else assert(!modal.open);
  nClues++;nextTrip();
  if(s===miniStart-1 && j===entry.clues.length-1){
    assert(modal.innerHTML.includes('Time Hunt complete!'));startStages(trip.at);
  }
  if(s===timeStart-1 && j===entry.clues.length-1){
    assert(modal.innerHTML.includes('Description Hunt complete!'));startStages(trip.at);
  }
  if(s===descriptionStart-1 && j===entry.clues.length-1){
    assert(modal.innerHTML.includes('Action Hunt complete!'));startStages(trip.at);
  }
 }
 assert.equal(tripSize(),s+1)
}
assert.equal(nClues,1047);assert.equal(foundWords.size,500);
assert(modal.innerHTML.includes('1047 clues solved'));pickStage();assert(modal.innerHTML.includes('Replay'));
startStages(0);assert.equal(stepNo,0);assert.equal(tripSize(),150);answerTrip(0);assert.equal(foundWords.size,500);
assert.equal(earned().length,0);
console.log(nClues,'clues,',pinQuestions,'pin challenges, all clocks, meanings, retries, replays, 500 words and both recordings passed')
`);
const storageKey='p4b.miasteczko.v1';
const legacy=JSON.parse(mem.get(storageKey));
for(const [counts,at,expected,j,seen] of [
  [[8,8,2],2,2,2,10],
  [Array(12).fill(8),11,12,0,47],
  [[8,8,7],8,2,7,12],
  [[8,8,8,8,8,8,8,8],7,7,0,31],
  [[8,99,-2,null],22,22,0,4],
  [[],999,0,0,0]
]){
  mem.set(storageKey,JSON.stringify({...legacy, stages:{at,counts}}));
  run('startStages();assert.equal(stage,'+expected+');assert.equal(stepNo,'+j+');assert.equal(foundWords.size,'+seen+');');
}
mem.clear();
run(`
 startStages(pictureCount);assert.equal(stage,21);answerTrip(clue.answer);nextTrip();
 startStages(2);assert.equal(stage,21);assert.equal(firstPicture(),0);
`);
run(`
 startStages();assert.equal(stage,21);assert.equal(stepNo,1);assert.equal(foundWords.size,1);
 startStages(0);assert.equal(firstPicture(),0);assert.equal(foundWords.size,1);
 console.log('Legacy beach, partial/invalid saves and word stage resume passed');
`);
mem.clear();
run(`
 assert.equal(actionStart,63);assert.equal(actionLessons.length,15);
 const motionLines=stages.slice(actionStart,descriptionStart).flatMap(s=>s.clues.map(c=>c.pl));
 assert.equal(motionLines.length,90);assert.equal(new Set(motionLines).size,90);
 assert.equal(Object.keys(actionVerbs).length,34);
 startActions();assert.equal(stage,63);assert.equal(clue.pl,'Kroję chleb.');
 answerTrip(clue.answer);nextTrip();
 assert.equal(foundWords.size,1);assert(foundWords.has('kroić'));
`);
run(`
 startStages();assert.equal(stage,63);assert.equal(stepNo,1);
 assert.equal(foundWords.size,1);assert(foundWords.has('kroić'));startStages(0);
 startActions();assert.equal(stage,63);assert.equal(stepNo,1);
 S.stages={at:62,counts:stages.slice(0,63).map(s=>s.clues.length)};save();
`);
run(`
 startStages();assert.equal(stage,63);assert.equal(stepNo,0);
 assert.equal(foundWords.size,500);assert.equal(tripSize(),63);
 startStages(77);assert.equal(stage,77);
 console.log('90 action prompts, 34 verbs, motion art, resume and 63-stage migration passed');
`);
mem.clear();
run(`
 startActions();
 for(let i=actionStart;i<descriptionStart;i++){
   for(let j=0;j<6;j++){
     assert.equal(stage,i);assert.equal(stepNo,j);
     answerTrip(clue.answer);nextTrip();
   }
 }
 assert.equal(foundWords.size,34);assert.equal(tripSize(),15);
 assert.equal(firstPicture(),0);
 assert(modal.innerHTML.includes("Action Hunt complete!"));
 startActions();assert.equal(stage,actionStart);assert.equal(stepNo,0);
 console.log('Action-only path, unique infinitives, finish and replay passed');
`);

mem.clear();
run(`
  assert.equal(stages[78].title,'Colours');assert.equal(descriptionStages.length,10);
  assert.equal(descriptionStages.flatMap(s=>s.clues).length,80);
  assert.equal(knownAdjectives.size,22);
  assert.equal(descriptionText('chair',['żółty']).pl,'Żółte krzesło');
  assert.equal(descriptionText('bucket',['niebieski']).pl,'Niebieskie wiaderko');
  assert.equal(descriptionText('shirt',['żółty'],true).pl,'Załóż żółtą koszulę.');
  startDescriptions();assert.equal(stage,78);stageDictionary(stage);assert(!modal.open);
  for(let i=descriptionStart;i<=dressingRoom;i++){
    for(let j=0;j<stages[i].clues.length;j++){
      assert.equal(stage,i);assert.equal(stepNo,j);
      answerTrip(clue.answer);nextTrip();
    }
  }
  assert(modal.innerHTML.includes('Description Hunt complete!'));
  assert.equal(foundWords.size,22);assert.equal(tripSize(),10);
  assert.equal(firstPicture(),0);
  stageDictionary(87);assert(modal.innerHTML.includes('żółta koszula'));
  assert(modal.innerHTML.includes('żółtą koszulę'));
  assert.equal((modal.innerHTML.match(/foxOutfit/g)||[]).length,4);
  townDictionary();assert.equal(dictionaryLines.length,24);
  startDescriptions();assert.equal(stage,78);
  S.stages={at:77,counts:stages.slice(0,78).map(s=>s.clues.length)};save();
`);
run(`
  startStages();assert.equal(stage,78);assert.equal(tripSize(),78);
  assert.equal(foundWords.size,500);
  stageDictionary(0);assert(modal.innerHTML.includes('między')||modal.innerHTML.includes('Między'));
  stageDictionary(63);assert(modal.innerHTML.includes('kroić'));
  assert.equal(trip.at,78);
  console.log('Description dictionaries, 22 adjectives, 80 clues, four outfits, old saves and replay passed');
`);

mem.clear();
run(`
  assert.equal(timeStart,88);
  assert.equal(dressingRoom,87);
  assert.equal(timeStages.length,10);
  assert.equal(new Set(timeStages.flatMap(s=>s.clues.map(c=>c.pl))).size,60);
  assert.equal(stages[89].clues[0].pl,'Jest wpół do ósmej.');
  assert.equal(stages[89].clues[0].answer,450);
  assert.equal(timeLabel(0,12),'12:00');assert.equal(timeLabel(0,24),'00:00');
  startStages(97);answerTrip(clockValue);assert(!solved);
  setDial(clue.answer);answerTrip(clockValue);
  assert.equal(trip.counts[97],1);assert.equal(tripSize(),0);
`);
run(`
  startTimes();assert.equal(stage,97);assert.equal(stepNo,1);
  assert.equal(clockValue,390);
  assert.equal(stages[97].clues.map(c=>c.answer).join(','),'390,465,550,795,1050,1320');
  for(const s of [97,88,89,90,91,92,93,94,95,96]){
    assert.equal(stage,s);
    for(let n=stepNo;n<6;n++){
      setDial(clue.answer);answerTrip(clockValue);assert.equal(stepNo,n);
      if(n===5){
        assert(modal.open);
        if(s===97)assert(modal.innerHTML.includes('dayAlbum'));
        modal.close();
      }
      nextTrip();
    }
  }
  assert(modal.innerHTML.includes('Time Hunt complete!'));
  assert.equal(foundWords.size,0);assert.equal(tripSize(),10);
  startTimes();assert.equal(stage,88);assert.equal(stepNo,0);
  S.stages={at:87,counts:stages.slice(0,88).map(s=>s.clues.length)};save();
`);
run(`
  startStages();assert.equal(trip.at,88);assert.equal(stage,88);
  assert.equal(tripSize(),88);assert.equal(foundWords.size,500);
  stageDictionary(87);assert(modal.innerHTML.includes('żółtą koszulę'));
  console.log('60 time clues, midnight, out-of-order progress, 88-stage migration and 98 dictionaries passed');
`);

mem.clear();
run(`
  assert.equal(miniStart,98);
  assert.equal(miniStages.length,12);
  assert.equal(new Set(miniStages.flatMap(s=>s.clues.map(c=>c.pl))).size,72);
  for(const g of miniGroups){
    assert.equal(g.end-g.first,4);
    assert(stages.slice(g.first,g.end).every(s=>s.mini===g.id));
  }
  assert.equal(followTrail(4,'R'),-1);assert.equal(followTrail(15,'L'),-1);
  assert.equal(followTrail(0,'U'),-1);assert.equal(followTrail(18,'D'),-1);
  startStages(101);
  for(let n=0;n<6;n++){
    for(const dir of clue.answer)miniPick(dir);
    if(modal.open)modal.close();nextTrip();
  }
  assert.equal(stage,98);assert.equal(tripSize(),1);
  startMini('orders');miniPick('apple');miniPick('apple');answerTrip(miniEntry());
  startMini('sentences');
  for(const word of clue.tiles)miniPick(bank.indexOf(word));
  assert.equal(foundWords.size,0);
`);
run(`
  startStages();assert.equal(stage,106);assert.equal(stepNo,1);
  startMini('orders');assert.equal(stage,102);assert.equal(stepNo,1);
  S.stages={at:97,counts:stages.slice(0,98).map(s=>s.clues.length)};save();
`);
run(`
  startStages();assert.equal(stage,98);assert.equal(tripSize(),98);
  assert.equal(foundWords.size,500);
  stageDictionary(97);assert.equal(dictionaryLines.length,6);
  assert(modal.innerHTML.includes('dayAlbum'));
  console.log('98-stage migration, mini dictionaries, out-of-order trails, packing and sentence resume passed');
`);

mem.clear();
run(`
  assert.equal(storyStart,110);assert.equal(storyStages.length,10);
  S.stages={at:109,counts:stages.slice(0,110).map(s=>s.clues.length)};save();
`);
run(`
  startStages();assert.equal(stage,110);assert.equal(tripSize(),110);
  assert.equal(foundWords.size,500);assert.equal(stepNo,0);
  answerTrip(0);nextTrip();answerTrip(1);
`);
run(`
  startStories();assert.equal(stepNo,2);assert.equal(clue.pl,'Która ławka jest w cieniu?');
  answerTrip(0);nextTrip();answerTrip(0);assert(modal.open);
  startStages(110);answerTrip(0);nextTrip();answerTrip(0);nextTrip();
  assert.equal(clue.pl,'Co pływa w stawie?');
  stageDictionary(110);assert.equal(dictionaryLines[3],'Przy ławce.');
  modal.close();answerTrip(0);nextTrip();answerTrip(0);
  assert.equal(dictionaryLines[3],'Nad stawem.');assert.equal(tripSize(),111);
  assert.equal(trip.at,111);assert.equal(foundWords.size,500);
  console.log('110-stage save, dialogue branches, replay isolation and updated dictionary passed');
`);
mem.clear();
run(`
  startStages(119);
  for(let n=0;n<10;n++){
    assert.equal(stage,storyStart+(9+n)%10);
    for(let j=0;j<4;j++){
      answerTrip(clue.fork?1:0);assert(solved);
      if(modal.open)modal.close();nextTrip();
    }
  }
  assert.equal(storyTotal(),10);assert.equal(foundWords.size,0);
  assert(modal.open&&modal.innerHTML.includes('Mela’s birthday picnic'));
  assert(modal.innerHTML.includes('memory drawing'));
  assert(modal.innerHTML.includes('Przy ławce. O czwartej.'));
  assert(modal.innerHTML.includes('Continue Map Hunt'));
  assert(!stages[trip.at].story);
  for(const [n,s] of storyStages.entries()){
    assert(modal.innerHTML.includes(s.keepsakes[1]));
    const fork=s.clues[1],paths=s.clues[2].paths;
    assert.notEqual(fork.replies[0].pl,fork.replies[1].pl);
    assert.notEqual(paths[0].replies[0].pl,paths[1].replies[0].pl);
    for(const p of paths)for(const text of [p,p.retry,...p.replies]){
      assert(text.pl&&text.en);assert(s.clues[2].spoken.includes(text.pl));
    }
  }
  startStories();assert(modal.open);assert.equal(tripSize(),10);
  console.log('Out-of-order stories, 10 story rewards, picnic and the original 120 dictionaries passed');
`);

mem.clear();
run(`
  assert.equal(shiftStart,120);assert.equal(shiftGroups.length,3);
  assert(shiftGroups.every(g=>g.end-g.first===10));
  S.picnic[2]=1;
  S.stages={at:119,counts:stages.slice(0,120).map(s=>s.clues.length)};save();
`);
run(`
  startStages();assert.equal(stage,120);assert.equal(tripSize(),120);
  assert.equal(foundWords.size,500);assert.equal(S.picnic[2],1);
  chooseService(1);chooseService(2);
`);
run(`
  startShift('detectives');assert.equal(jobBoard.pick,2);
  assert.equal(jobBoard.opened.length,2);
  startShift('dispatcher');chooseService(1);
  startShift('kitchen');cookChoice('pear');cookChoice('wash',true);
  assert.equal(trip.counts[stage],0);
`);
run(`
  startStages();assert.equal(stage,140);assert.equal(stepNo,0);
  assert.equal(jobBoard.done.join(),'pear');cookChoice('apple');cookChoice('wash',true);assert(solved);
  startShift('dispatcher');assert.equal(jobBoard.pick,1);
  startShift('detectives');assert.equal(jobBoard.pick,2);
  startStages(149);
  for(let n=0;n<5;n++){
    for(const id of clue.items){cookChoice(id);cookChoice(clue.verb,true)}
    if(modal.open)modal.close();nextTrip();
  }
  assert.equal(stage,140);assert.equal(stepNo,1);
  console.log('120-stage migration, picnic choices, inspected items, tram selection and partial recipes survived reload');
`);

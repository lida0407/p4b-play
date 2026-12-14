// The fixture was captured after playing six clues in the released 9c72c9aae6 game.
// Use an isolated browser context. Pass a dashboard URL or test the offline game.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fixture=require('./fixtures/map-9c72c9aae6.json');
const key='p4b.miasteczko.v1';
(async()=>{
  const wk=!!process.env.WK,host=process.argv[2];
  const browser=await (wk?webkit:chromium).launch(wk?{}:{executablePath:process.env.CHROME||undefined});
  try{
    const p=await browser.newPage({viewport:{width:375,height:720},hasTouch:true,isMobile:true});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.setDefaultTimeout(12000);
    await p.addInitScript(({key,fixture})=>{
      if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(fixture));
    },{key,fixture});
    const url=host||pathToFileURL(path.resolve('dist/MapHunt.html')).href;
    await p.goto(url+'#map',{timeout:90000});
    const f=host?await p.locator('iframe[title="Map Hunt"]').elementHandle().then(el=>el.contentFrame()):p;
    const find=sel=>f.locator(sel),tap=sel=>find(sel).tap();
    const saved=()=>f.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
    await find('#tripHear').waitFor();
    assert.equal(await find('h1').innerText(),'Co stoi między krzesłem a szafką nocną?');
    assert.deepEqual(await saved(),fixture);
    const report=await f.evaluate(()=>{
      const missing=[],lines=new Set([...speechLines,...stages.map(s=>s.pl),...Object.values(singularForms),
        ...Object.values(firstPerson),'Centrum']);
      for(const s of stages){
        for(const c of s.clues){
          if(c.extra)lines.add(c.extra);
          if(c.options)for(const [tag,,,goods] of c.options){
            lines.add(tag);
            lines.add(caseItem(goods).label);
          }
          if(c.mode==='endings')for(const target of c.targets)lines.add(target.label);
        }
        if(s.pantry)for(const id of s.pantry)lines.add(id==='cream'?'śmietana':id==='cookie'?'ciastka':id==='strawberry'?'truskawki':food[id].pl);
      }
      for(const [stop] of tramStops)lines.add(stop);
      for(const line of lines){
        if(lineTerms(line).some(t=>!t?.en||!t.lemma))missing.push(line);
      }
      for(const {form,en,lemma} of termBook.values())if(!en||!lemma||en.includes('undefined'))missing.push(form);
      return {missing,forms:termBook.size,recorded:speechLines.size,core:mapWords.size};
    });
    assert.deepEqual(report.missing,[]);
    assert.equal(report.core,500);
    assert(report.recorded>=1271);
    console.log(report);
    const senses=await f.evaluate(()=>['Jest południe.','Na południe.','Za kwadrans ósma.','Za drzewem.','Zadzwoń do mamy.','Ciasto już mamy.','Jest wpół do ósmej.'].map((s,i)=>{
      const t=lineTerms(s)[[1,1,0,0,2,2,3][i]];
      return i===6?t.note:t.en;
    }));
    assert.deepEqual(senses.slice(0,6),['noon','south','to (the next hour)','behind','mum','we have']);
    assert.match(senses[6],/7:30/);
    const expected=['what','stands / is standing','between','chair','and','cabinet / bedside table','bedside / night-time'];
    const prompt=find('h1 .termLink');
    assert.equal(await prompt.count(),7);
    for(let i=0;i<7;i++){
      await prompt.nth(i).tap();
      assert.equal(await find('.termDetail strong').innerText(),expected[i]);
      assert.equal(await find('.termList button').count(),7);
      await tap('#wordCard .circle');
    }
    await prompt.nth(3).press('Enter');
    assert.equal(await find('.termBase b').innerText(),'krzesło');
    await find('.termContext .termLink').nth(5).tap();
    assert.equal(await find('.termBase b').innerText(),'szafka');
    assert.match(await find('.termDetail p').innerText(),/bedside table/);
    await tap('.termContext .slowTerm');
    await f.waitForFunction(()=>speaker&&speaker.src===recordings[clue.pl][1]&&!speaker.paused);
    await p.keyboard.press('Escape');
    await find('#wordCard').waitFor({state:'hidden'});
    assert.deepEqual(await saved(),fixture);
    await tap('.wordTally');
    await tap('#wordScreen');
    await find('#wordSearch').fill('krzeslem');
    await tap('.wordPlay');
    assert.equal(await find('#termTitle').innerText(),'krzesłem');
    await tap('#wordCard .circle');
    assert.equal(await find('#wordSearch').inputValue(),'krzeslem');
    await tap('#wordAll');
    await find('#wordSearch').fill('lozko');
    await tap('.wordPlay');
    assert.equal(await find('#termTitle').innerText(),'łóżko');
    await tap('.termDetail .hearTerm');
    await f.waitForFunction(()=>speaker.src===recordings['łóżko'][0]);
    await tap('#wordCard .circle');
    await find('#wordSearch').fill('');
    await tap('#wordFound');
    assert.equal(await find('.mapEntry').count(),4);
    await tap('#modal .circle');
    await tap('#earMode');
    assert.equal(await prompt.count(),0);
    await tap('.wordTally');
    await tap('#wordScreen');
    assert(!/krzesłem/.test(await find('#mapResults').innerText()));
    await tap('#modal .circle');
    await tap('#earMode');
    assert.deepEqual(await saved(),fixture);
    await f.evaluate(()=>{answerTrip(clue.answer);nextTrip();answerTrip(clue.answer)});
    await find('.stageBook .dictListen .termLink').filter({hasText:'krzesłem'}).tap();
    assert.equal(await find('.termDetail strong').innerText(),'chair');
    await tap('#wordCard .circle');
    assert(await find('#modal').isVisible());
    await tap('#modal .circle');
    await f.evaluate(()=>startStages(storyStart));
    const reply=await find('.say b').first().innerText();
    await tap('.wordTally'); await tap('#wordScreen');
    assert(await f.evaluate(reply=>visibleTerms.some(t=>t.line===reply),reply));
    await tap('#modal .circle');
    assert.equal(await f.evaluate(()=>selected),-1);
    await f.evaluate(()=>startHunt());
    await tap('.mapTitle h1 .termLink');
    await tap('#wordCard .circle');
    await f.evaluate(()=>tapPin(route[turn]));
    await find('.huntFeedback .termLink').first().tap();
    for(const [width,height] of [[320,568],[568,320],[390,844],[1280,840]]){
      await p.setViewportSize({width,height});await p.waitForTimeout(100);
      assert(await f.evaluate(()=>wordCard.open&&wordCard.scrollWidth<=wordCard.clientWidth+1&&
        wordCard.getBoundingClientRect().bottom<=innerHeight+1&&wordCard.querySelector('.circle').getBoundingClientRect().top>=0));
    }
    assert.deepEqual(errors,[]);
    console.log('Passed word taps, spoken clues, saves, hidden clues, dictionary, replies and Town Hunt',wk?'WebKit':'Chromium');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

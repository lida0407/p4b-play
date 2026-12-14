function stageLink(i, thumbnail) {
  const {title, art, clues} = stages[i];
  const locked = !available(i);
  const label = locked ? 'Locked' : completed(i) ? 'Replay' : i === stage ? 'Playing' : trip.counts[i] ? 'Resume' : 'Start';
  const button=`<button ${locked?'disabled':''} ${stage===i?'aria-current="step"':''} onclick="startStages(${i})">
    ${thumbnail?pic(art):stages[i].shift?shiftIcon(stages[i].shift):stages[i].story?storyIcon:stages[i].mini?miniIcon(stages[i].mini):stages[i].time?timeIcon:stages[i].description?descriptionIcon:stages[i].action?actionIcon:''}<span><b>${i+1}. ${title}</b><small>${label}${locked||completed(i)?'':' · '+trip.counts[i]+'/'+clues.length}</small></span>
    ${completed(i)?icon('ok'):locked?'':icon('arrow')}</button>`;
  if(!completed(i)) return button;
  return `<div class="wonStage">${button}<button class="openBook" aria-label="Stage ${i+1} dictionary" title="Stage dictionary" onclick="stageDictionary(${i})">${icon('book')}</button></div>`;
}
function goToStage(form) {
  const number=form.elements.stageNumber.value.trim();
  const index=Number(number)-1;
  if(/^\d+$/.test(number)&&available(index)){
    form.elements.stageNumber.blur();
    startStages(index);
    return;
  }
  $('#jumpStatus').textContent=stages[index] && !available(index) ?
    'Finish picture '+(firstPicture()+1)+' to open the next picture.' :
    'Enter a stage from 1 to '+stages.length+'.';
  form.elements.stageNumber.select();
}
function pickStage(tab = stageTab(stage)) {
  stopLine();
  const topics = [
    [false, 'Pictures', 0, pictureCount, 'Finish eight clues to open the next picture. Replay any completed picture.'],
    [true, 'Word hunts', pictureCount, actionStart, 'Choose any topic. Find extra objects and match Polish words to their meanings.'],
    ['actions', 'Action Hunt', actionStart, descriptionStart, 'Match the Polish sentence to the fox’s action. Tap any scene after a correct answer to hear it.'],
    ['descriptions', 'Description Hunt', descriptionStart, timeStart, 'Match pictures, choose adjective endings and dress the fox. Start any stage.'],
    ['time', 'Time Hunt', timeStart, miniStart, 'Listen and set the clock. Drag either hand or use the buttons. Finish a day with the fox in stage 98.'],
    ...miniGroups.map(({id,first,end})=>[id,miniNames[id],first,end,miniHelp[id]]),
    ['stories', 'Town Stories', storyStart, storyStart+storyStages.length, 'Plan a surprise picnic for Mela. Tap the speaker to hear a reply, then tap the words to say it. When you see “Your choice”, both replies work.'],
    ...shiftGroups.map(({id,name,first,end})=>[id,name,first,end,shiftHelp[id]])
  ];
  const tabs = `<div class="mapTabs">${topics.map(([id,label,first,end])=>{
    const done = stages.slice(first,end).filter((_,i)=>completed(first+i)).length;
    return `<button aria-pressed="${tab===id}" onclick="pickStage(${typeof id==='string'?"'"+id+"'":id})">${label} <b>${done}/${end-first}</b></button>`;
  }).join('')}</div>`;
  const [,,start,limit,lead] = topics.find(([id])=>id===tab);
  const list = tab === true ? dayTrip.map(([art,,name], i) => {
    const first = pictureCount + 2*i;
    return `<div class="topicRow"><div>${pic(art)}<small>${name}</small></div>
      <div>${stageLink(first,false)}${stageLink(first+1,false)}</div></div>`;
  }).join('') : stages.slice(start,limit).map((_,i)=>stageLink(start+i,tab===false)).join('');
  const resume = stages.findIndex((_,i) => i>=start && i<limit && !completed(i));
  const jump = resume >= 0 && resume !== stage ? `<button class="continueHunt" onclick="startStages(${resume})">
      ${trip.counts[resume] ? 'Resume' : 'Play'} ${stages[resume].title}${icon('arrow')}</button>` : '';
  const bookHelp=stages.slice(start,limit).some((_,i)=>completed(start+i))?
    '<p class="bookHelp">'+icon('book')+' Tap the book to review a completed stage.</p>':'';
  dialog(`Stages · ${tripSize()}/${stages.length}`, `<div class="huntMenu">
    <form class="stageFinder" onsubmit="event.preventDefault();goToStage(this)">
      <label for="stageNumber">Go to stage</label>
      <input id="stageNumber" name="stageNumber" type="text" inputmode="numeric" enterkeyhint="go" autocomplete="off" placeholder="1–${stages.length}">
      <button type="submit">Go ${icon('arrow')}</button>
      <div id="jumpStatus" role="status"></div>
    </form>
    ${tabs}<p>${lead}</p>${jump}${tab==='stories'?picnicLink():''}${bookHelp}
    <div class="${tab===true?'topicList':tab?'pictureList actionList':'pictureList'}">${list}</div>
    <button class="soft" onclick="startHunt()">Town hunt</button></div>`);
}

// Answer buttons must keep their original action. Collect only visible Polish,
// including tiles and reply options, without revealing Listen first prompts.
let visibleTerms=[],wordResults=[];
function screenTerms(){
  const seen=new Set(),rows=[];
  for(const el of app.querySelectorAll('[lang="pl"]')){
    if(!el.getClientRects().length||el.closest('.used')||el.matches('.blank'))continue;
    const copy=el.cloneNode(true);
    copy.querySelectorAll('small,.blank').forEach(x=>x.remove());
    const line=copy.textContent.trim();
    lineTerms(line).forEach((item,index)=>{
      if(!item)return;
      const key=item.word+'|'+item.en;
      if(seen.has(key))return;
      seen.add(key);
      rows.push({...termBook.get(item.word),...item,line,position:index});
    });
  }
  return rows;
}
function openMapWords(){
  stopLine();
  visibleTerms=screenTerms();
  dialog('Map Hunt words',`<div class="wordBook">
    <div class="mapTabs">
      <button id="wordAll" data-list="all" onclick="filterMapWords('all')">All words</button>
      <button id="wordScreen" data-list="screen" onclick="filterMapWords('screen')">On screen</button>
      <button id="wordFound" data-list="found" onclick="filterMapWords('found')">Found ${foundWords.size}</button>
    </div>
    <input id="wordSearch" type="search" enterkeyhint="search" autocapitalize="off" spellcheck="false" onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur()}" autocomplete="off" placeholder="Search Polish or English" aria-label="Search Polish or English" oninput="filterMapWords()">
    <p id="voiceStatus" role="status"></p><div id="mapResults"></div></div>`);
  filterMapWords('all');
}
function openResult(i){
  const t=wordResults[i];
  openTerm(t.line||t.form,t.position||0);
}
function filterMapWords(tab=$('.wordBook [aria-pressed=true]').dataset.list,limit=30){
  stopLine();
  for(const el of modal.querySelectorAll('[data-list]'))el.setAttribute('aria-pressed',String(tab===el.dataset.list));
  const query=norm($('#wordSearch').value.trim());
  const source=tab==='screen'?visibleTerms:alphaTerms;
  wordResults=source.filter(t=>(tab!=='found'||foundWords.has(t.form))&&
    norm(t.form+' '+t.en+' '+t.lemma).includes(query));
  // Prefer an exact spelling over related forms.
  if(query)wordResults.sort((a,b)=>Number(norm(b.form)===query)-Number(norm(a.form)===query));
  const rows=wordResults.slice(0,limit).map(({form,en,lemma,index},i)=>{
    const text=spokenForms.get(form);
    const audio=text?`<button class="lineSpeaker" onclick="readPL(spokenForms.get(wordResults[${i}].form),this)" aria-label="Listen to ${form}">${soundIcon}</button>
      <button class="wordSlow" onclick="readPL(spokenForms.get(wordResults[${i}].form),this,true)" aria-label="Slow pronunciation of ${form}">Slow</button>`:'';
    const meta=index!==undefined?'Stage '+(index+1)+' · '+stages[index].title+(foundWords.has(form)?' · Found':''):
      lemma!==form?'Base form · '+lemma:'';
    return `<div class="mapEntry"><button class="wordPlay" onclick="openResult(${i})" aria-haspopup="dialog">
      <span><b lang="pl">${form}</b> · ${en}${meta?'<small>'+meta+'</small>':''}</span>${icon('arrow')}</button>${audio}</div>`;
  }).join('');
  const more=wordResults.length>limit?`<button class="soft" onclick="filterMapWords('${tab}',${limit+30})">Show more · ${wordResults.length-limit} left</button>`:'';
  const empty=tab==='found'&&!foundWords.size?'Solve a word clue to add it here.':'Try a different spelling. Polish accents are optional.';
  $('#voiceStatus').textContent=tab==='screen'?'Look up visible words without choosing an answer.':
    tab==='found'?'Your finds from the 500 core words.':'Tap a word for its base form. On screen includes answer choices.';
  $('#mapResults').innerHTML=rows?rows+more:`<p>${empty}</p>`;
}

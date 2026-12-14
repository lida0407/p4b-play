let stage, stepNo, clue, choices, selected, solved, translated;
let listenFirst = false;

function startStages(index = trip.at) {
  if (!available(index)) return;
  if (modal.open) modal.close();
  document.body.dataset.game = 'hunt';
  g = -2;
  trip.at = stage = index;
  stepNo = completed(stage) ? 0 : trip.counts[stage];
  if (stages[stage].story) storyPath = savedPath(stage);
  save();
  bar();
  tripClue();
}

// Keep every possible set of pins legible on a 300px-wide painting, even
// after rotating the phone. Near the top, the bubble sits below its target.
function spacedPins(targets, answer) {
  const centre = ([,,x,y]) => [x * 3, y * 3 * 9/16 + (y < 25 ? 16.8 : -16.8)];
  const sets = targets.map((_, omit) => targets.map((_,i) => i).filter(i => i !== omit));
  return sets.filter(set => set.includes(answer) && set.every(i => {
    const [x,y] = centre(targets[i]);
    return set.every(j => {
      if (i === j) return true;
      const [a,b] = centre(targets[j]);
      return Math.hypot(x-a,y-b) >= 42;
    });
  }));
}

function tripClue() {
  stopLine();
  selected = -1;
  translated = solved = false;
  clue = stages[stage].clues[stepNo];
  if (clue.paths) clue = clue.paths[storyPath];
  const {answer, targets, mode} = clue;
  if (stages[stage].shift) {
    choices = [];
    resetShift();
  } else if (mode === 'talk') {
    choices = shuffle([0,1]);
  } else if (stages[stage].mini) {
    choices = [];
    resetMini();
  } else if (mode === 'setTime') {
    choices = [];
    resetDial();
  } else {
    const others = mode === 'clock' ? [answer-15, answer+15, answer+30, answer-60]
      : targets.map((_,i) => i).filter(i => i !== answer);
    const layouts = mode === 'pin' ? spacedPins(targets, answer) : [];
    const group = layouts.length ? shuffle(layouts)[0] : [answer, ...shuffle(others).slice(0,2)];
    choices = shuffle(group);
  }
  tripScreen();
  window.scrollTo(0,0);
  if (autoOn || listenFirst) listenTrip();
}
function listenTrip(slow = false) {
  readPL(!solved&&clue.mode==='endings' ? clue.noun : clue.pl, $(slow ? '#tripSlow' : '#tripHear'), slow);
}
function tripAuto() {
  autoOn = !autoOn;
  if (!autoOn) listenFirst = false;
  tripScreen();
  if (autoOn) listenTrip();
  else stopLine();
}
function toggleListenFirst() {
  listenFirst = !listenFirst;
  if (listenFirst) autoOn = true;
  translated = false;
  tripScreen();
  if (listenFirst) listenTrip();
}
function tripPoint(e) {
  if (solved || clue.mode !== 'pin') return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = e.clientX-box.left, y = e.clientY-box.top;
  const distance = i => {
    const [,,px,py] = clue.targets[i];
    return Math.hypot(x-px*box.width/100,y-py*box.height/100);
  };
  const nearest = choices.slice().sort((i,j) => distance(i)-distance(j))[0];
  if (distance(nearest) < Math.max(28,.095*box.width)) answerTrip(nearest);
  else $('#tripNote').textContent = 'Try one of the three numbered pins.';
}
function answerTrip(i) {
  const mini=stages[stage].mini;
  if (solved || (stages[stage].shift ? !preparedShift(i) : mini ? !miniReady() || i!==miniEntry() :
      clue.mode==='setTime' ? i!==clockValue : !choices.includes(i))) return;
  selected = i;
  if (i === clue.answer || clue.fork) {
    if (clue.mode === 'talk') saveStoryReply(i);
    solved = true;
    ping(true);
    if(stages[stage].shift) delete S.missions[stage];
    collectTripWord(clue);
    trip.counts[stage] = Math.max(trip.counts[stage], stepNo+1);
    if (stepNo+1 === stages[stage].clues.length) {
      const next = followingStage(stage);
      if (next >= 0) trip.at = next;
    }
    save();
  }
  tripScreen();
  $('#announce').textContent = $('#tripNote').textContent;
  $(solved ? '#tripNext' : mini ? '#miniRetry' : clue.mode==='setTime' ? '#checkTime' : '.journey .miss')?.focus?.({preventScroll:true});
  if(solved && stepNo+1===stages[stage].clues.length) stageDictionary(stage,true);
  else if(clue.mode==='talk') speakReply(solved?i:-1);
  else if(solved && (stages[stage].description || mini==='sentences')) listenTrip();
}
function nextTrip() {
  if (!solved) return;
  if (stepNo+1 < stages[stage].clues.length) {
    stepNo++;
    tripClue();
    $('#tripHear')?.focus?.({preventScroll:true});
    return;
  }
  const next = followingStage(stage);
  if (next>=0 && stages[stage].shift && stages[next].shift!==stages[stage].shift)
    return finishShift(next);
  if (stages[stage].story && !stages[next]?.story) return picnic(next);
  if (next >= 0 && stages[stage].mini && stages[next].mini!==stages[stage].mini) {
    finishMini(next);
    return;
  }
  if (next >= 0 && stages[stage].time && !stages[next].time) {
    stopLine();
    dialog('Time Hunt complete!', `<div class="tripEnd">
      <h3>Brawo! You kept the fox on time all day.</h3>
      <p>You solved ${timeStages.reduce((sum,s)=>sum+s.clues.length,0)} clock clues. Tap the book beside a stage to practise its times again.</p>
      <button class="primary" onclick="pickStage('time')">Review times</button>
      <button class="soft" onclick="startStages(${next})">Continue Map Hunt</button></div>`);
    return;
  }
  if (next >= 0 && stages[stage].description && !stages[next].description) {
    stopLine();
    dialog('Description Hunt complete!', `<div class="tripEnd">
      <h3>Brawo! You dressed the fox in four outfits.</h3>
      <p>You practised ${knownAdjectives.size} adjectives. Reopen any stage dictionary using the book beside its title.</p>
      <button class="primary" onclick="pickStage('descriptions')">Review stages</button>
      <button class="soft" onclick="startStages(${next})">Continue Map Hunt</button></div>`);
    return;
  }
  if (next >= 0 && stages[stage].action && !stages[next].action) {
    stopLine();
    dialog('Action Hunt complete!', `<div class="tripEnd">
      <h3>Brawo! You matched all ${actionLessons.length * 6} sentences.</h3>
      <p>You practised ${Object.keys(actionVerbs).length} verbs. Find them in Words to hear their dictionary forms.</p>
      <button class="primary" onclick="openMapWords()">Review my words</button>
      <button class="soft" onclick="pickStage('actions')">Replay an action hunt</button>
      <button class="soft" onclick="startStages(${next})">Continue Map Hunt</button></div>`);
    return;
  }
  if (next >= 0) return startStages(next);
  stopLine();
  dialog('Brawo! All stages complete', `<div class="tripEnd">${pic('town')}
    <h3>${foundWords.size} words found · ${clueCount} clues solved</h3>
    <p>You finished all ${stages.length} stages. Listen again or replay a favourite hunt.</p>
    <button class="primary" onclick="openMapWords()">Review my words</button>
    <button class="soft" onclick="pickStage()">Choose a stage</button></div>`);
}

function nextLabel() {
  if (stepNo+1 < stages[stage].clues.length && stages[stage].shift) return shiftNext[clue.mode];
  if (stepNo+1 < stages[stage].clues.length) return stages[stage].story?'Continue':'Next clue';
  const next = followingStage(stage);
  if (stages[stage].shift && stages[next]?.shift!==stages[stage].shift) return 'Finish';
  if (stages[stage].story) return stages[next]?.story?'Next story':'See picnic';
  if (next < 0 || (stages[stage].mini && stages[stage].mini!==stages[next].mini) ||
      (stages[stage].action && !stages[next].action) ||
      (stages[stage].description && !stages[next].description) ||
      (stages[stage].time && !stages[next].time)) return 'Finish';
  if (stages[next].time || stages[next].mini || stages[next].story || stages[next].shift) return 'Next stage';
  if (stages[next].description) return next===dressingRoom?'Dressing room':'Next description';
  if (stages[next].action) return 'Next action hunt';
  return stages[next].picture ? 'Next picture' : 'Next word hunt';
}

function clueFeedback() {
  if (stages[stage].shift) return shiftFeedback();
  if (stages[stage].mini) return miniFeedback();
  if (clue.mode==='setTime') return timeFeedback();
  if (stages[stage].description) return lookFeedback();
  if (clue.mode === 'motion') return motionFeedback();
  if (solved) return `<b>Brawo!</b> ${clue.en}`;
  const {mode, targets} = clue;
  let retry = '';
  if (selected !== -1) {
    const chosen = mode === 'clock' ? digital(selected) :
      `<span lang="pl">${targets[selected][0]}</span> means ${targets[selected][1]}`;
    retry = `<b>${chosen}. Try again.</b> `;
  }
  if (translated) return retry + clue.en;
  if (retry) return retry;
  if (mode === 'clock') return 'Choose the matching clock.';
  if (mode === 'meaning') return 'Choose the English meaning.';
  if (clue.kind === 'Action') return 'Tap what you need for this action.';
  if (clue.kind === 'Position') return 'Tap the object in this position.';
  return 'Tap the matching object or its pin.';
}

const coloursPL = {biały:'#fffdf7',czarny:'#201e1c',żółty:'#ffda2e',niebieski:'#2979d6',
  czerwony:'#d93431',zielony:'#3f983e',brązowy:'#95532a',różowy:'#ff91bf',szary:'#969698',fioletowy:'#884abb'};
const numbersPL = ['','jeden','dwa','trzy','cztery','pięć','sześć','siedem','osiem','dziewięć','dziesięć'];
function meaningMark(i, position) {
  const pl = clue.targets[i][0];
  if (coloursPL[pl]) return `<i class="swatch" style="background:${coloursPL[pl]}"></i>`;
  if (numbersPL.includes(pl)) return `<b class="numeral">${numbersPL.indexOf(pl)}</b>`;
  const ingredients = clue.targets.map(([word]) => Object.values(food).find(f => f.pl === word));
  if (ingredients.every(Boolean)) return draw(ingredients[i].id);
  return `<i class="letter">${'ABC'[position]}</i>`;
}

function choiceButton(i, position) {
  const mark = selected === i ? (solved ? 'right' : 'miss') : '';
  const state = mark ? icon(solved ? 'ok' : 'close') : '';
  const attrs = `${solved?'disabled':''} onclick="event.stopPropagation();answerTrip(${i})"`;
  if (clue.mode === 'clock') {
    return `<button class="dial ${mark}" ${attrs}>${watchFace(i)}</button>`;
  }
  if (stages[stage].description) return lookChoice(i, position, mark, state);
  if (clue.mode === 'motion') return motionButton(i, position, mark, state);
  const [, en, x, y] = clue.targets[i];
  if (clue.mode === 'meaning') {
    return `<button class="meaningChoice ${mark}" ${attrs}>
      <span aria-hidden="true">${state || meaningMark(i, position)}</span>${en}</button>`;
  }
  // Point down from above except near the top edge of the painting.
  return `<button class="mapPin ${mark} ${y<25?'under':''}" ${attrs}
    style="left:clamp(22px,${x}%,100% - 22px);top:${y}%" aria-label="Pin ${position+1}, ${en}">
    <span>${state || position+1}</span></button>`;
}

// Enlarge the painting and its pin coordinates together. The original tap handler
// always receives the visible painting's bounding rectangle, even after panning.
function pictureZoomButton(){
  return `<button type="button" class="pictureZoom" aria-pressed="false" title="Zoom in and swipe across the picture" onclick="zoomPicture(this)">
    <svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
      <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6"/><path class="plus" d="M10 7v6"/>
    </svg><span>Zoom</span></button>`;
}
function zoomPicture(button,position){
  const frame=$('.pictureFrame');
  const enlarged=frame.classList.toggle('enlarged');
  button.setAttribute('aria-pressed',String(enlarged));
  button.querySelector('span').textContent=enlarged?'Fit':'Zoom';
  if(enlarged){
    frame.scrollLeft=position?.[0]??(frame.scrollWidth-frame.clientWidth)/2;
    frame.scrollTop=position?.[1]??(frame.scrollHeight-frame.clientHeight)/2;
  }
}
function toggleHunts(button){
  const open=button.getAttribute('aria-expanded')!=='true';
  button.setAttribute('aria-expanded',String(open));
  if(open)$('#huntLinks').scrollIntoView({block:'nearest'});
}
function tripScreen() {
  cancelCarry?.();
  const {art,pl,title,picture,clues,action:isMotion,description,time,mini,story,shift} = stages[stage];
  const animated=isMotion||description||time||!!mini||!!shift;
  const buttons = story?'':choices.map(choiceButton).join('');
  const meaning = clue.mode === 'meaning';
  const pictureClue=clue.mode==='pin';
  const enlarged=pictureClue && $('.pictureFrame.enlarged');
  const position=enlarged?.dataset?.question===stage+'-'+stepNo ? [enlarged.scrollLeft,enlarged.scrollTop] : null;
  const meter = clues.map((_,i) => `<i class="${i<stepNo || (i===stepNo && solved) ? 'done' : i===stepNo?'current':''}"></i>`).join('');
  const hidden = listenFirst && !solved && !translated;
  const wordsToShow=clue.mode==='endings'&&!solved ? '<span class="blank">___</span> '+clue.noun : clue.pl;
  const prompt = hidden ? '<h1>What do you hear?</h1>' :
    mini==='sentences'&&!solved ? `<h1>${clue.en}</h1>` : `<h1 lang="pl">${wordsToShow}</h1>`;
  const action = solved ? `<button id="tripNext" class="huntStart" onclick="nextTrip()">${nextLabel()}${icon('arrow')}</button>`
    : `<button class="pill" aria-pressed="${translated}" onclick="translated=!translated;tripScreen()">${translated?'Hide hint':'Hint'}</button>`;
  const options = clue.mode === 'clock' ? `<div class="clockRow">${buttons}</div>`
    : meaning ? `<div class="meaningRow">${buttons}</div>` : buttons;
  const audioControls = `<div class="tripAudio">
        <button id="tripHear" onclick="listenTrip()">${soundIcon} Listen</button>
        <button id="tripSlow" onclick="listenTrip(true)">Slow</button>
        <button aria-pressed="${autoOn}" onclick="tripAuto()">Auto ${autoOn?'on':'off'}</button>
      </div>`;
  const board = shift ? shiftBoard() : story ? storyBoard(prompt,audioControls,action) : mini ? miniBoard(action) : time ? timeBoard(action) : description ? descriptionBoard(buttons) : isMotion ? `<div class="motionRow">${buttons}</div>` :
    `<div class="panorama ${meaning?'meaningBoard':''}" onclick="tripPoint(event)">
      ${pic(art,'townArt')}${options}
    </div>`;
  const scene=pictureClue?`<div class="pictureFrame" data-question="${stage}-${stepNo}">${board}</div>`:board;
  app.innerHTML = `<section data-round="${clue.mode}" data-solved="${solved}" class="atlas journey${animated?' withMotion':''}${description?' describing':''}${time?' timing':''}${mini?' miniGame '+mini:''}${story?' storyGame':''}${shift?' shiftGame '+shift:''}">
    <div class="tripIntro">
    <div class="tripRoute">
      <button class="pill" onclick="pickStage()">${icon('grid')}Stages</button>
      <div><b lang="pl">${pl}</b> <span>${clue.mode==='dress'?'Dressing room':title}</span></div>
      <button class="wordTally" onclick="openMapWords()" aria-label="Words, ${foundWords.size} of ${mapWords.size} found">${icon('book')}<span>Words</span> ${foundWords.size}/${mapWords.size}</button>
    </div>
    <div class="tripMeter" aria-hidden="true">${meter}</div>
    ${story?'':`<div class="tripPrompt"><div class="promptText">
      ${description&&clue.mode!=='dress'?descriptionArt.guide():''}
      <div class="eyebrow">Stage ${stage+1}/${stages.length} · ${shift?shiftUnit[shift]:'Clue'} ${stepNo+1}/${clues.length} · ${clue.kind}</div>${prompt}</div>
      ${audioControls}
    </div>
    <div class="tripHelp"><div role="status" id="tripNote">${clueFeedback()}</div>${(time||mini) && solved ? "" : action}</div>`}
    </div>
    ${scene}
    <div class="tripFoot">
      <div class="phoneTools">
        <button id="earMode" aria-pressed="${listenFirst}" onclick="toggleListenFirst()" title="Hide Polish until you answer or use Hint"><i></i> Listen first</button>
        ${animated ? motionToggle() : pictureClue ? pictureZoomButton() : ''}
        <button type="button" id="moreHunts" aria-controls="huntLinks" aria-expanded="false" onclick="toggleHunts(this)">Quick links ${icon('arrow')}</button>
      </div>
      <nav id="huntLinks" aria-label="Quick links">
      ${shift?shiftLinks():story?storyLinks():mini?miniLinks():`<button onclick="pickStage(${picture})">${icon('grid')} ${picture?'Word hunts':'Picture hunts'}</button>
      ${animated ? '<button onclick="pickStage(true)">'+icon('grid')+' Word hunts</button>' : ''}
      ${isMotion?'':'<button class="actionJump" onclick="startActions()">'+actionIcon+' Action Hunt</button>'}
      ${description?'':'<button class="descriptionJump" onclick="startDescriptions()">'+descriptionIcon+' Description Hunt</button>'}
      ${time?'':'<button class="timeJump" onclick="startTimes()">'+timeIcon+' Time Hunt</button>'}
      <button class="miniJump" onclick="openMinis()">${miniIcon('trails')} Mini games</button>`}
      ${story?'':`<button class="storyJump" onclick="startStories()">${storyIcon} Town Stories</button>`}
      ${shift?'':`<button class="missionJump" onclick="openMissions()">${shiftIcon('detectives')} Missions</button>`}
      <button onclick="startHunt()">${icon('cards')} Town hunt</button><button onclick="home()">${icon('home')}Town</button>
      </nav>
      <span class="tripTotal">${saved?tripSize()+' of '+stages.length+' stages complete':'Progress cannot be saved'}</span>
    </div>
  </section>`;
  linkPolish(app);
  if(position && !solved)zoomPicture($('.pictureZoom'),position);
  if (time && !solved) bindDial();
  if (animated && stillActions) syncMotion();
  // Preserve the speaking indicator when a hint or an answer refreshes the screen.
  if (nowSpeaking?.el?.id) {
    nowSpeaking.el = $('#'+nowSpeaking.el.id);
    nowSpeaking.el?.classList.add('voicing');
  }
}

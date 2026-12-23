// Word clips are recorded separately from complete sentences. The stored key
// is the form in the dialogue, including any inflection and Polish accents.
const termKey=text=>text.toLowerCase().match(/\p{L}+/u)?.[0];
const vocabLine=w=>w+'|'+DICT[w][1];
function wordAudio(w,slow=false){
  return round('pronounce',(slow?'Hear slowly · ':'Hear word only · ')+w,slow?'slow':'sound','data-id="'+w+'"'+(slow?' data-slow="yes"':''));
}
function openWord(el){
  stopSentence(true);
  if(document.activeElement?.matches('input.search'))document.activeElement.blur();
  const w=el.dataset.word;
  showDefinition(w,el.textContent.trim()||w,decodeURIComponent(el.dataset.line||''),el.dataset.id);
}
function showDefinition(w,label=w,line='',id=''){
  if(!DICT[w])return;
  registerLookup();
  const [lemma,meaning,who,example]=DICT[w];
  if(!line||id==='word'||!AUDIO[id+'|'+pl(line)]||pl(line).toLowerCase()===w){id=who;line=example}
  if(line&&pl(line).toLowerCase()===w)line='';
  hush();
  const saved=game?.savedWords?.some(x=>x.key===w);
  lookup.innerHTML=`<div class="modalTitle"><h2 id="wordTitle" lang="pl">${label}</h2>${round('word-close','Close dictionary entry','close')}</div>
    <div class="modalBody wordCard">
      <div class="wordOnly"><div><h3>${meaning}</h3><small>Base form &nbsp;<b lang="pl">${lemma}</b></small></div>
        <span class="audio">${wordAudio(w)}${wordAudio(w,true)}</span></div>
      ${w==='w'||w==='z'?'<small>On its own you hear the letter name. Hear the sentence below for how it joins the next word.</small>':''}
      ${game?button('save-term',saved?'Saved to My words':'Save to My words',saved?'check':'book','soft','data-id="'+w+'" aria-pressed="'+!!saved+'"'):''}
      ${speakingLive(game)&&Object.hasOwn(SOUND_TEMPLATES,w)?button('speak-open','Speak Polish','speak','soft','data-id="'+w+'"'):''}
      ${wordFamily(w,lemma)}
      ${line?flash(id,line,' · In context'):''}
    </div>`;
  localizeView(lookup);
  lookup.scrollTop=0;
  if(!lookup.open)lookup.showModal();
  else lookup.querySelector('button').focus({preventScroll:true});
  if(AUDIO['word|'+w])say('word',w,false,true,lookup.querySelector('[data-do="pronounce"]'));
}
function toggleTerm(w,el){
  if(!game||!DICT[w])return;
  const cards=game.savedWords??=[];
  const i=cards.findIndex(t=>t.key===w);
  if(i>=0)cards.splice(i,1);
  else cards.push({key:w,id:'word',line:vocabLine(w),day:game.day,rank:0,seen:0,misses:0});
  el.setAttribute('aria-pressed',String(i<0));
  el.classList.toggle('savedPulse',i<0);
  if(i<0)chime();
  el.innerHTML=localText(i<0?'Saved to My words':'Save to My words')+icon(i<0?'check':'book');
  storeGame();
  if(sheet.open&&sheet.querySelector('#lexicon'))dictionaryResults(sheet.querySelector('#lexicon').value);
}
let savedOnly=false;
function dictionary(only=false){
  savedOnly=only;
  modal('Polish dictionary',`<div class="vocabNav">
      ${button('dictionary','All words',null,'soft','aria-pressed="'+!only+'"')}
      ${button('my-words','My words',null,'soft','aria-pressed="'+only+'"')}
    </div>
    <input type="search" autocapitalize="off" autocomplete="off" autocorrect="off" enterkeyhint="search" class="search" id="lexicon" placeholder="Polish, English or base form…" aria-label="Search dictionary">
    <div id="vocabTools"></div><div id="entries"></div>`);
  dictionaryResults('');
  if(!only&&window.innerWidth>700&&matchMedia('(hover:hover) and (pointer:fine)').matches)document.getElementById('lexicon').focus({preventScroll:true});
}
function dictionaryResults(q){
  const key=plain(q.trim()),saved=game?.savedWords||[],keys=new Set(saved.map(t=>t.key));
  const list=vocabulary.filter(w=>(!savedOnly||keys.has(w))&&plain([w,...DICT[w].slice(0,2),localText(DICT[w][1])].join(' ')).includes(key))
    .sort((a,b)=>Number(plain(b)===key)-Number(plain(a)===key)||Number(plain(b).startsWith(key))-Number(plain(a).startsWith(key)));
  document.getElementById('vocabTools').innerHTML=savedOnly?
    saved.length?button('review-words','Practise '+Math.min(saved.length,5)+' word'+(saved.length===1?'':'s'),'book','primary slim'):'<p>Open a word and tap “Save to My words” to practise it here.</p>':
    `<small>${vocabulary.length} word forms · ${saved.length} saved. You can type without Polish accents.</small>`;
  document.getElementById('entries').innerHTML=list.map(w=>`<div class="entry">${words(w)}<span>${DICT[w][1]}</span>${wordAudio(w)}</div>`).join('')||(savedOnly&&!saved.length?'':'<p>No matching entries.</p>');
  localizeView(document.getElementById('vocabTools'));
  localizeView(document.getElementById('entries'));
}
function puzzleChip(part,index,built,disabled=false){
  const w=termKey(part);
  return `<div class="wordTile">${button(built?'remove-word':'word',part,null,'chip','data-n="'+index+'" '+(disabled?'disabled':''))}
    ${round('tile-info','Look up '+w,'book','data-id="'+w+'"')}</div>`;
}
function selectedWord(g){
  const w=g.scene.selectedWord;
  if(!w||!DICT[w])return '';
  return `<div class="selectedGloss">${words(w)} <span>${DICT[w][1]}</span>${wordAudio(w)}</div>`;
}

// Keep answers and lookup targets separate, so choosing a definition never
// submits a guess, spends money or changes a relationship.
function answerArrow(act,n,label,locked=false,state=''){
  const glyph=locked?(state==='rightPick'?'check':state==='wrongPick'?'close':'lock'):'arrow';
  return button(act,icon(glyph),null,'answerArrow','data-n="'+n+'" aria-label="Choose '+label.replaceAll('"','&quot;')+'" '+(locked?'disabled':''));
}
function polishOption(act,i,line,id,disabled,state=''){
  if(!state&&disabled)state='wrongPick';
  return `<div class="termOption ${state}" data-selectable>
    <strong lang="pl">${sentence(id,line)}</strong>
    ${answerArrow(act,i,pl(line),disabled,state)}
  </div>`;
}
function replyOption(act,i,line,id,label,hint,locked){
  const romantic=label==='Flirt'||label==='Date';
  const sound=act==='choose'?round('sample','Listen to option '+(i+1),'sound','data-n="'+i+'"'):speakBtn(id,line);
  return `<div class="replyBox ${locked?'locked':''}" data-selectable>
    <div class="replyCopy">
      <small>${romantic?icon('heart','full'):star()}${label}</small>
      <strong lang="pl">${sentence(id,line)}</strong>
      ${locked?'<span>'+hint+'</span>':prefs.translations?'<span>'+en(line)+'</span>':''}
    </div>
    <div class="replyActions">
      <div>${inspectBtn(line,id)}${locked?'':sound}</div>
      ${answerArrow(act,i,label+' · '+pl(line),locked)}
    </div>
  </div>`;
}

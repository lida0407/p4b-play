// Lookups are read-only. The original 500-word collection still drives progress.
const termBook=new Map();
const termTokens=text=>text.match(/\p{L}+/gu)||[];
function addTerm(form,lemma,en){
  if(termBook.has(form))throw Error('Repeated Polish word: '+form);
  termBook.set(form,{form,lemma,en});
}
for(const {pl,en,index} of wordIndex){
  addTerm(pl,singularForms[pl]||pl,en);
  termBook.get(pl).index=index;
}
for(const row of huntForms.trim().split('\n')){
  const [forms,lemma,en]=row.split('|');
  for(const form of forms.split(' '))addTerm(form,lemma,en);
}
for(const [lemma,form] of Object.entries(firstPerson)){
  if(!termBook.has(form)){
    const gloss={pomóc:'will help',móc:'can'}[lemma]||mapWords.get(lemma).en.replace(/^to /,'');
    addTerm(form,lemma,'I '+gloss);
  }
}
for(const [base,kind] of entryClass){
  if(kind==='adjective')for(const gender of [1,2]){
    const form=adjectiveForm(base,gender);
    if(!termBook.has(form))addTerm(form,base,mapWords.get(base).en);
  }
}
const spokenForms=new Map();
const speechLines=new Set([...stages.flatMap(s=>s.clues.flatMap(clueSpeech)),...landmarks.flatMap(l=>[l.pl,l.phrase])]);
for(const line of speechLines){
  const tokens=termTokens(line);
  for(const token of tokens){
    const key=token.toLowerCase(),term=termBook.get(key);
    if(!term)continue;
    if(tokens.length===1)spokenForms.set(key,line);
    else if(!term.example)term.example=line;
  }
}
const alphaTerms=[...termBook.values()].sort((a,b)=>a.form.localeCompare(b.form,'pl'));

// Use neighbouring words for ambiguous prepositions, e.g. two different uses
// of "po" in "Jest kwadrans po pierwszej po południu."
function termSense(word,words,text,i){
  const prev=words[i-1],next=words[i+1];
  let {en,lemma}=termBook.get(word),note='';
  switch(word){
    case 'stoi':note='Stać means “to stand”. Stoi describes one person or thing.';break;
    case 'między':case 'a':
      if(words.includes('między')){
        en=word==='a'?'and':'between';
        note='Między … a … means “between … and …”. Both nouns take the instrumental case.';
      }else if(word==='a')en='and / but';
      break;
    case 'krzesłem':note='After między, krzesło becomes krzesłem.';break;
    case 'szafką':case 'nocną':
      if(text.includes('szafką nocną')){
        en=word==='szafką'?'cabinet / bedside table':'bedside / night-time';
        note='Szafka nocna means “bedside table”. Both words change after między … a … to szafką nocną.';
      }
      break;
    case 'dół':if(prev==='wykop')en='hole';break;
    case 'południe':if(prev==='na')en='south';break;
    case 'leśna':if(prev==='ul'){en='Leśna Street';lemma='Leśna'}break;
    case 'wiadomości':if(prev==='słucham')en='a message';break;
    case 'godziny':if(prev==='pełne')en='hours';break;
    case 'schowasz':if(prev==='się'){en='you’ll hide yourself';lemma='schować się'}break;
    case 'północ':if(prev==='na')en='north';break;
    case 'reszta':if(prev==='gdzie')en='the rest';break;
    case 'mamy':if(['do','dla'].includes(prev)){lemma='mama';en='mum'}break;
    case 'książki':if(['szukam','potrzebuję'].includes(prev))en='book';break;
    case 'ciasta':en=prev==='słodkie'?'cakes':'cake';break;
    case 'cytryny':if(['z','plasterek'].includes(prev))en='lemon';break;
    case 'drugi':if(next==='brzeg')en='other';break;
    case 'czy':if(!i)en='starts a yes/no question';break;
    case 'ma':if(['padać','być'].includes(next))en='is supposed to';else if(prev==='nie')en='there is (no)';break;
    case 'to':if(prev==='marchewki')en='are';else if(prev==='zamówienie')en='is';break;
    case 'przed':if(next?.endsWith('ą'))en='before';break;
    case 'pod':if(next==='numer')en='at';break;
    case 'nad':en=next==='siedzeniami'?'above':'by / beside';break;
    case 'o':
      en=['morzu','górach','czym'].includes(next)?'about':prev==='proszę'?'for':next?.startsWith('jedn')?'by':'at';
      break;
    case 'z':
      en=['piasku','dyni','czego','białego','ziemniaków','cytryny','obu','biblioteki','tramwaju','pociągu','pierwszego','godziny'].includes(next)?'from / out of':'with';
      break;
    case 'za':
      if(['kwadrans','pięć','dziesięć','dwadzieścia'].includes(next))en='to (the next hour)';
      else if(['dużo','późno','gorąco'].includes(next))en='too';
      else if(['dziękuję','przepraszam'].includes(prev))en='for';
      break;
    case 'po':
      if(['prawej','lewej'].includes(next))en='on';
      else if(['plaży','lesie','rzece','torach'].includes(next))en='along / through';
      else if(next==='południu')en='after';
      else if(['pięć','dziesięć','dwadzieścia','kwadrans'].includes(prev))en='past';
      break;
    case 'do':
      if(['kawy','bukietu'].includes(next))en='for';
      else if(prev==='wpół')en='to (the next hour)';
      else if(next==='mamy')en='to';
      break;
    case 'w':
      if(['prawo','lewo','górę','dół'].includes(next))en='towards';
      else if(['nocy','południe'].includes(next))en='at';
      else if(['cienkie','plasterki'].includes(next))en='into';
      else if(['piłkę','chowanego','co'].includes(next))en='introduces the game you play';
      else en='in';
      break;
    case 'na':
      if(['śniadanie','obiad','prezent','wynos','przesiadkę','pamiątkę','urodziny','spacer','odbiór'].includes(next))en='for';
      else if(next==='deser')en=prev==='czekoladę'?'onto':'for';
      else if(['północ','południe','wschód','zachód','dół'].includes(next))en='towards';
      else if(['dworzec','rynek','plażę','drabinę','drugi','most','leśną','polną'].includes(next))en='to';
      else if(next==='pół')en='in';
      else if(['miejscu','targu','koniec'].includes(next)||prev==='spójrz')en='at';
      else if(next==='zdjęciu')en='in';
      else en='on';
      break;
    case 'się':note='This belongs with the verb. In English it often needs no separate word.';break;
  }
  const half=words.indexOf('wpół');
  if(half>=0&&i>=half&&i<=half+2&&words[half+1]==='do'){
    const hour=hourAt.indexOf(words[half+2]);
    const previousHour=(hour+11)%12||12;
    note='Wpół do counts halfway to the next hour.'+(hour<0?'':' Here it means '+previousHour+':30.');
  }
  if(text.includes('białego sera'))note='Biały ser means “curd cheese” or “quark”.';
  if(text.includes('na wynos'))note='Na wynos means “to take away”.';
  if(text.includes('na miejscu'))note='Na miejscu means “to have here”.';
  if((word==='po'&&next==='południu')||word==='południu')note='Po południu means “in the afternoon”.';
  if((word==='w'&&next==='środku')||word==='środku')note='W środku means “inside”.';
  if(text.includes('nie ma za co'))note='Nie ma za co means “You’re welcome”.';
  if(text.includes('wszystkiego najlepszego'))note='Wszystkiego najlepszego means “Happy birthday!” here.';
  if(text.includes('plac zabaw')||text.includes('placu zabaw'))note='Plac zabaw means “playground”.';
  return {en,lemma,note};
}

function lineTerms(line){
  const labels=termTokens(line),words=labels.map(w=>w.toLowerCase()),text=words.join(' ');
  return labels.map((label,i)=>{
    const word=words[i];
    return termBook.has(word)?{label,word,...termSense(word,words,text,i)}:null;
  });
}

// Decorate text after rendering so the original string, punctuation, and
// speech lookups stay intact. Never put a control inside an answer button.
function linkPolish(root){
  for(const el of root.querySelectorAll?.('[lang="pl"]')||[]){
    if(el.closest('button')||el.querySelector('.termLink')||el.textContent.startsWith('-'))continue;
    for(const node of [...el.childNodes]){
      if(node.nodeType!==3)continue;
      const line=node.data,parts=[],terms=lineTerms(line);
      let offset=0,i=0;
      for(const match of line.matchAll(/\p{L}+/gu)){
        const index=i++;
        if(!terms[index])continue;
        const link=document.createElement('u');
        link.className='termLink';
        link.textContent=match[0];
        link.setAttribute('role','button');
        link.setAttribute('aria-haspopup','dialog');
        link.tabIndex=0;
        link.title='Look up '+match[0];
        link.dataset.index=index;
        link.onclick=()=>root.closest('#wordCard')&&line===cardLine?showTerm(index):openTerm(line,index);
        link.onkeydown=e=>{
          if(e.key==='Enter'||e.key===' '){e.preventDefault();link.click()}
        };
        parts.push(line.slice(offset,match.index),link);
        offset=match.index+match[0].length;
      }
      if(parts.length)node.replaceWith(...parts,line.slice(offset));
    }
  }
}

const wordCard=$('#wordCard');
let cardLine='',cardTerms=[];
function openTerm(line,index=0){
  cardLine=line;
  cardTerms=lineTerms(line);
  if(!cardTerms[index])return;
  showTerm(index,true);
  if(!wordCard.open)wordCard.showModal();
  wordCard.scrollTop=0;
}
function closeTerm(){
  stopLine();
  wordCard.close();
}
function showTerm(index,newLine=false){
  stopLine();
  const {word,label,lemma,en,note}=cardTerms[index];
  const single=spokenForms.get(word);
  const voice=window.speechSynthesis;
  const canSpeak=single||(voice&&window.SpeechSynthesisUtterance&&
    (!voice.getVoices().length||voice.getVoices().some(v=>/^pl([-_]|$)/i.test(v.lang))));
  const many=cardTerms.length>1;
  const line=many?cardLine:termBook.get(word).example;
  function playButtons(available,title){
    if(!available)return '';
    return `<div class="termAudio"><button type="button" class="hearTerm">${soundIcon}${title}</button>
      <button type="button" class="slowTerm" aria-label="Slow pronunciation · ${title}">Slow</button></div>`;
  }
  const heading=wordCard.querySelector('.termDetail');
  heading.innerHTML=`<h2 id="termTitle" lang="pl">${label}</h2><strong lang="en">${en}</strong>
    <div class="termBase">Base form <b lang="pl">${lemma}</b></div>
    ${note?`<p>${note}</p>`:''}
    ${playButtons(canSpeak,'Hear word')}`;
  function bindAudio(root,text){
    if(!root.querySelector('.hearTerm'))return;
    for(const button of root.querySelectorAll('.termAudio button')){
      button.onclick=()=>readPL(text,button,button.classList.contains('slowTerm'));
    }
  }
  bindAudio(heading,single||word);
  const context=wordCard.querySelector('.termContext');
  if(newLine){
    context.innerHTML=line?`<p lang="pl"></p>${playButtons(speechLines.has(line),'Hear sentence')}`:'';
    if(line){
      context.querySelector('p').textContent=line;
      bindAudio(context,line);
      linkPolish(context);
    }
    const list=wordCard.querySelector('.termList');
    list.innerHTML=many?cardTerms.map((t,i)=>!t?'':`<button data-index="${i}"><b lang="pl">${t.label}</b><span>${t.en}</span></button>`).join(''):'';
    for(const row of list.children)row.onclick=()=>showTerm(+row.dataset.index);
  }
  if(many){
    for(const link of context.querySelectorAll('.termLink')){
      link.classList.toggle('currentWord',+link.dataset.index===index);
    }
    for(const row of wordCard.querySelectorAll('.termList button'))row.setAttribute('aria-pressed',String(+row.dataset.index===index));
  }
  $('#termStatus').textContent='';
  wordCard.scrollTop=0;
}
wordCard.oncancel=()=>stopLine();
wordCard.onclick=e=>{
  if(e.target!==wordCard)return;
  const b=wordCard.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeTerm();
};

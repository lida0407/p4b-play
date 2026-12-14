// English stays canonical for game logic, quiz keys and previously saved lines.
// Apply translations only to rendered text and accessible labels.
const LANGUAGE_NAMES={en:'English',de:'Deutsch',tr:'Türkçe',vi:'Tiếng Việt',zh:'简体中文'};
const language=()=>typeof prefs.language==='string'&&Object.hasOwn(LANGUAGE_NAMES,prefs.language)?prefs.language:'en';
function languageMenu(short=false){
  const current=language();
  const select=`<select aria-label="Language" data-language>${Object.entries(LANGUAGE_NAMES).map(([id,name])=>
    `<option lang="${id}" value="${id}" ${current===id?'selected':''}>${name}</option>`).join('')}</select>`;
  if(!short)return `<label class="toggle localeMenu"><span>Language${current==='en'?'':'<small>Translation preview</small>'}</span> ${select}</label>`;
  return `<label class="languageChip"><span aria-hidden="true">${current==='zh'?'中文':current.toUpperCase()} ▾</span>${select}</label>`;
}
let localeColumn=-1;
const phraseStarts=new Map(),namedPhrases=new Map();
function prepareLanguage(){
  const current=language();
  document.documentElement.lang=current==='zh'?'zh-Hans':current;
  localeColumn=Object.keys(LANGUAGE_NAMES).indexOf(current)-1;
  if(localeColumn<0||phraseStarts.size)return;
  // Dynamic counters, character names and recorded story fragments can share a text node.
  for(const key of Object.keys(TRANSLATIONS)){
    if(key.includes('{name}')||key.includes('%')){
      for(const {name} of Object.values(CITIZENS)){
        const concrete=key.replace(/%|\{name\}/g,name);
        namedPhrases.set(concrete,{key,name});
      }
      continue;
    }
    const start=key.match(/^[\p{L}\d]+|^\S/u)?.[0];
    if(!start)continue;
    if(!phraseStarts.has(start))phraseStarts.set(start,[]);
    phraseStarts.get(start).push(key);
  }
  for(const text of namedPhrases.keys()){
    const start=text.match(/^[\p{L}\d]+/u)?.[0];
    if(start){
      if(!phraseStarts.has(start))phraseStarts.set(start,[]);
      phraseStarts.get(start).push(text);
    }
  }
  for(const list of phraseStarts.values())list.sort((a,b)=>b.length-a.length);
}
function localText(source){
  if(localeColumn<0||!source||!/[A-Za-z]/.test(source))return source;
  const text=source.trim().replace(/\s+/g,' ');
  if(!text)return source;
  const get=key=>{
    const row=namedPhrases.get(key);
    if(row)return TRANSLATIONS[row.key][localeColumn].replace(/%|\{name\}/g,row.name);
    return Object.hasOwn(TRANSLATIONS,key)?TRANSLATIONS[key][localeColumn]:null;
  };
  let result=get(text);
  if(!result&&text.includes(' · ')){
    result=text.split(' · ').map(localText).join(' · ');
  }
  if(!result&&language()==='zh'){
    const date=text.match(/^(Day|Week) (\d+)(\+)?(?: of (\d+))?$/);
    if(date){
      const unit=date[1]==='Day'?'天':'周';
      result='第'+date[2]+unit+(date[3]?'起':'')+(date[4]?' / 共'+date[4]+unit:'');
    }
  }
  const dates=!result&&text.match(/^(\d+) dates together$/);
  if(dates)result=dates[1]+' '+get('dates together');
  if(!result){
    const words=/[\p{L}\d]+|\S/gu;
    let m,at=0;
    result='';
    while((m=words.exec(text))){
      const match=phraseStarts.get(m[0])?.find(s=>text.startsWith(s,m.index)&&
        !/[\p{L}\d]/u.test(text[m.index+s.length]||''));
      if(match){
        result+=text.slice(at,m.index)+(get(match)||match);
        words.lastIndex=at=m.index+match.length;
      }
    }
    result+=text.slice(at);
  }
  return source.replace(source.trim(),()=>result);
}
function localizeView(root){
  if(localeColumn<0)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
    const parent=node.parentElement;
    if(parent.matches('.chips.built > span[lang=en]')){node.data=localText(node.data);continue}
    if(!node.data.trim()||parent.closest('[lang="pl"],[data-language],.languageChip,.signature,.cartography,svg,[translate=no]'))continue;
    const next=localText(node.data);
    if(next!==node.data)node.data=next;
  }
  for(const el of root.querySelectorAll('[title],[aria-label],[placeholder],[alt]')){
    for(const k of ['title','aria-label','placeholder','alt']){
      const value=el.getAttribute(k);
      if(!value)continue;
      // A word like “to” is Polish in a prompt, even if it is also a glossary key.
      let next;
      if(el.hasAttribute('data-word')&&k==='aria-label')next=localText('Look up')+' '+el.textContent;
      else if(el.classList.contains('answerArrow')&&value.startsWith('Choose ')){
        const [lead,polish]=value.slice(7).split(' · ');
        next=localText('Choose')+' '+(polish?localText(lead)+' · '+polish:lead);
      }else if(el.dataset.do==='pronounce'){
        next=localText(el.dataset.slow?'Hear slowly':'Hear word only')+' · '+el.dataset.id;
      }else if((el.dataset.do==='tile-info'||el.dataset.do==='inspect')&&value.startsWith('Look up ')&&!value.slice(8).includes(' ')){
        next=localText('Look up')+' '+value.slice(8);
      }else next=localText(value);
      if(next!==value)el.setAttribute(k,next);
    }
  }
  for(const el of root.querySelectorAll('[lang="en"]'))el.lang=document.documentElement.lang;
}
document.addEventListener('change',e=>{
  if(!e.target.matches('select[data-language]'))return;
  const key=e.target.value;
  if(!Object.hasOwn(LANGUAGE_NAMES,key)||language()===key)return;
  prefs.language=key;
  prepareLanguage();
  redraw(false);
  if(sheet.open)settings();
  (sheet.open?sheet:app).querySelector('select[data-language]')?.focus({preventScroll:true});
});
prepareLanguage();

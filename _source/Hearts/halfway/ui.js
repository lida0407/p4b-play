// A gallery preview never touches the current story. The only write is an
// explicit keepsake after completing this pair's shared outing as a date.
const halfwayKeys=Object.keys(HALFWAY);
const halfwayNames=key=>HALFWAY[key].dialogue.map(([id])=>CAST[id].name).join(' &amp; ');
function halfwaySaved(book,key){
  const day=book?.halfway?.[key];
  return key.split('-').includes(book?.me)&&Number.isInteger(day)&&day>0&&day<=YEAR_END?day:0;
}
const halfwayCollected=book=>halfwayKeys.filter(key=>halfwaySaved(book,key));
function halfwayDate(g){
  const s=g?.scene;
  if(g?.stage!=='result'||s?.visit!==4||!s.date||!g.friends[s.id]?.dating||!openHeart(g,s.id))return '';
  const key=pairKey(g.me,s.id);
  return HALFWAY[key]&&meeting(g).title===HALFWAY[key].outing?key:'';
}
function keepHalfway(g,key){
  if(!key||key!==halfwayDate(g)||halfwaySaved(g,key))return false;
  (g.halfway??={})[key]=g.day;
  const scene=HALFWAY[key];
  learn(g,COACH,scene.title);
  for(const [id,line] of scene.dialogue)learn(g,id,line);
  return true;
}
function halfwayInvite(g){
  const key=halfwayDate(g);
  return key?button('half-date','Halfway Love','heart','soft momentInvite','data-id="'+key+'"'):'';
}
function halfwayTile(book,key,n){
  const s=HALFWAY[key],day=halfwaySaved(book,key),album=n!==undefined;
  return button(album?'half-replay':'half-preview',
    `<img loading="lazy" decoding="async" data-art="halfway-${key}" alt="">
     <span><b>${en(s.title)}</b><small>${halfwayNames(key)}</small>${day?'<em>'+icon('heart')+' Day '+day+'</em>':''}</span>`,
     null,'halfTile','data-id="'+key+'"'+(album?' data-n="'+n+'"':''));
}
function halfwayGallery(){
  modal('Halfway Love',`<section class="halfGallery"><p>Browse all 19 scenes. Previews leave your story unchanged.</p>
    <p>To keep a scene, choose the shared outing as a date after five chapters.</p>
    <div class="halfGrid">${halfwayKeys.map(key=>halfwayTile(game,key)).join('')}</div>
    ${button('relationships','Friends in Warsaw','people','quiet')}</section>`);
}
function halfwayRoll(book,n){
  const keys=halfwayCollected(book);
  return keys.length?`<section class="momentGroup"><h3>Halfway Love</h3>
    <div class="halfGrid">${keys.map(key=>halfwayTile(book,key,n)).join('')}</div></section>`:'';
}
function showHalfway(key,mode,n=-1){
  if(!halfwayKeys.includes(key))return;
  const book=n===-1?game:yearbooks[n],s=HALFWAY[key],day=halfwaySaved(book,key);
  const preview=mode==='preview',date=mode==='date';
  if(date&&halfwayDate(game)!==key||mode==='replay'&&!day)return;
  const i=halfwayKeys.indexOf(key),len=halfwayKeys.length;
  const step=(d,label)=>button('half-preview',label,null,'soft slim',
    'data-id="'+halfwayKeys[(i+d+len)%len]+'" aria-label="'+label+'"');
  const footer=preview?
    step(-1,'←')+button('half-gallery','All scenes · '+(i+1)+' / '+len,null,'soft slim')+step(1,'→'):
    date&&!day?button('half-keep','Keep this moment','heart','primary slim','data-id="'+key+'"')+button('close','Back',null,'soft slim'):
    button('moment-album','Moments together','camera','soft slim','data-n="'+n+'"');
  modal(halfwayNames(key),`<section class="momentScene halfView">
    <div class="momentImage"><button class="momentPrint" data-do="moment-zoom" aria-expanded="false" aria-label="View full picture of ${halfwayNames(key)}">
      <img data-art="halfway-${key}" alt="${halfwayNames(key)} · ${en(s.title)}"><span>${icon('camera')}</span></button></div>
    <div class="momentText"><div class="momentTitle"><small>Halfway Love · ${preview?'Preview':'Day '+(day||game.day)}</small>
      <h3><span lang="pl">${sentence(COACH,s.title)}</span>${speakBtn(COACH,s.title)}</h3>
      <p>${prefs.translations?en(s.title)+' · ':''}${s.outing}</p></div>
      ${s.dialogue.map(([id,line])=>'<div class="momentSpeech"><b>'+CAST[id].name+'</b>'+homeLine(id,line)+'</div>').join('')}
      <div class="momentFoot">${footer}</div></div></section>`);
  if(date&&!day)say(...s.dialogue[0],false,true);
}

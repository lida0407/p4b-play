// Images are keyed by both identities and the chosen action. A missing picture
// always falls back to the same two characters, never to another couple.
const MOMENT_LABELS={spring:'Spring',summer:'Summer',autumn:'Autumn',winter:'Winter',home:'At home'};
const MOMENT_FRAMES={
 'alex-ola':['Under the cherry blossoms, you balance a camera on the park wall.','A lantern flickers on in the Old Town. The first raindrops hit the camera strap.','There’s one umbrella between you, and two ways back through Śródmieście.','By the light of the fireworks, the frame counter clicks to one.','Rain runs down the window. The camera is on the shelf, out of reach for once.'],
 'bruno-kasia':['A spoon taps the mixing bowl in waltz time. A puff of flour interrupts the music.','Down by the Vistula, the last notes of a slow waltz fade into the river traffic.','The applause carries through the backstage door. Kasia lays her bow down.','The bakery lights go out one by one. You have the floor to yourselves.','A blanket slips off the sofa. There’s still time before the next batch of bread.'],
 'leon-maja':['A daisy rolls along the bench between you. Maja catches it by the stem.','Outside the flower shop, a poem on a tram ticket is missing its last line.','An old daisy falls out of the notebook as the tram rounds the corner.','A pot of snowdrops stands between you on the frozen garden path.','The room goes quiet. Neither of you has turned the page for a while.']
};
const MOMENT_TITLES={
 'alex-ola':['First frame','The last frame','The long way','Our first print','Rain check'],
 'bruno-kasia':['Flour and honey','Vistula waltz','The encore','Midnight waltz','Five more minutes'],
 'leon-maja':['The first daisy','A poem in bloom','Pressed flowers','Snowdrops','The last page']
};
const PAIR_DETAILS={
 'alex-bruno':['a paper bag with two little bread animals','a photograph of a flour-covered smile'],
 'alex-kasia':['a violin bow with a light at the tip','a photograph of a heart drawn in light'],
 'alex-leon':['a strip of film from the tram depot','an old tram number traced in pencil'],
 'alex-maja':['a red tulip in a window box','a postcard of the courtyard'],
 'bruno-leon':['a bread bag with a poem on it','a rhyme about a roll'],
 'bruno-maja':['a jar of rose petal jam','a pressed rose from the market'],
 'bruno-ola':['a breakfast box with two napkins','a sketch of the first morning train'],
 'kasia-leon':['a poem on a tram ticket','a waltz written on the back of a ticket'],
 'kasia-maja':['a hand-drawn map of the garden','a melody in the shape of a garden path'],
 'kasia-ola':['a little brass café bell','a poster from the open mic'],
 'leon-ola':['a thermos with a note tied to it','a two-line poem about the last tram'],
 'maja-ola':['a box of candied violets','a drawing of a bouquet you can eat']
};
function momentDetails(m){
  const pair=pairKey(m.me,m.id),k=ROMANCE_KINDS.indexOf(m.kind),story=PAIRS[pair];
  if(MOMENT_FRAMES[pair])return [MOMENT_TITLES[pair][k],MOMENT_FRAMES[pair][k]];
  if(!PAIR_DETAILS[pair]){
    const seasons=['Under the new leaves','By the water','An unexpected shower','Between snowflakes','The lights at home'];
    const frames=['You take the long way home under the first green leaves.',story.frame,
      'Rain drums on the awning. You wait together for the street to empty.',
      'In the fresh snow you trace a little picture of your day together.',
      'You leave the city lights outside and put the kettle on.'];
    return [k===1?story.title:seasons[k]+' · '+story.title,frames[k]];
  }
  const [first,second]=PAIR_DETAILS[pair];
  const frames=[`On the way back you stop at a bench. Between you sits ${first}. Neither of you is ready to leave.`,
    SUMMER_LINES[pair][0],`The wind whips round the corner. You duck into a doorway, carefully sheltering ${first}.`,
    `On the last page of this year’s notebook you find ${second}. It brings the whole day back.`,
    `The kettle clicks off. On the table by the sofa there’s ${second}. You both reach for it and laugh.`];
  return [['Plans for two',story.title,'Out of the wind','The last page','Five quiet minutes'][k],frames[k]];
}
function momentArt(m){
  const {me,id,kind,choice}=m,pair=pairKey(me,id);
  if(choice===2)return '';
  let key=kind;
  if(kind==='summer')key=['kiss','hug'][choice]||'summer';
  else if(choice===undefined)return '';
  else if(kind==='home'&&choice!==0)return '';
  else if(kind==='spring'&&choice===1&&!(pair==='leon-maja'&&id==='maja'))return '';
  else if(kind==='autumn'&&pair==='bruno-kasia'&&choice!==(id==='kasia'?1:0))return '';
  else if(kind==='autumn'&&pair==='leon-maja'&&choice!==0)return '';
  const name='romance-'+pair+'-'+key;
  return Object.hasOwn(ASSETS,name)?name:'';
}
function momentPicture(m,thumb=false){
  const art=momentArt(m),{me,id,kind,choice}=m;
  const names=CAST[me].name+' & '+CAST[id].name;
  if(art){
    const alt=names+' · '+({kiss:'Kiss',hug:'Hug'}[art.split('-').pop()]||momentDetails(m)[0]);
    const img=`<img data-art="${art}" alt="${alt}">`;
    return thumb?img:`<button class="momentPrint" data-do="moment-zoom" aria-expanded="false" aria-label="View full picture of ${names}">${img}<span>${icon('camera')}</span></button>`;
  }
  const place=kind==='home'?'salon':seasonalArt(m,kind==='summer'?PLACES[PAIRS[pairKey(me,id)].place][2]:{spring:'park',autumn:'tram',winter:'warsaw'}[kind]);
  const look=kind==='winter'?0:kind==='summer'?2:1;
  const pose=outfitPose(look,choice===undefined||choice===2?0:choice===1&&look===2?1:3);
  const portrait=who=>CAST[who].arrival?bodyArt(who,kind==='summer'?1:kind==='winter'?5:0):who+pose;
  return `<span class="momentCast" role="img" aria-label="${names}">
    <img data-art="${place}" alt=""><img data-art="${portrait(me)}" alt="">
    <img data-art="${portrait(id)}" alt=""></span>`;
}
function momentButton(g){
  const m=dateMoment(g);
  const extra=storyPack.offer?.(g)||'';
  return dateWalkLink(g)+halfwayInvite(g)+extra+(m?button('moment',m.kind==='home'?'Just us at home':MOMENT_LABELS[m.kind]+' moment','heart','soft momentInvite'):'');
}
function momentChoices(m,script){
  return script.choices.map(([line],i)=>`<div class="homeAnswer" data-selectable>
    <div><strong lang="pl">${sentence(m.me,line)}</strong>${prefs.translations?'<small>'+en(line)+'</small>':''}</div>
    ${homeSound(m.me,line)}${button('moment-choose',icon('arrow'),null,'answerArrow',
    `data-id="${m.token}" data-n="${i}" aria-label="Choose · ${en(line)}"`)}</div>`).join('');
}
function momentEnding(m){
  if(momentArt(m))return '';
  const {kind,choice,id}=m,who=CAST[id].name;
  let text='';
  if(choice===2)text='You let the silence last. There’s no need to rush.';
  else if(kind==='summer')text=choice?'You lean into a long hug. For once, neither of you is watching the clock.':who+' smiles and leans in. You share a kiss.';
  else if(kind==='home'&&choice===0)text=({'alex-ola':'You share a kiss as the rain drums on the window.','leon-maja':'Maja rests her head in Leon’s lap. Together you read the last page.'})[pairKey(m.me,id)]||'You curl up under the blanket together.';
  return text?'<p class="momentAfter">'+text+'</p>':'';
}
function showMoment(m,replay=false,n=-1){
  if(!m)return;
  const {me,id,kind,choice,day}=m,script=romanceScript(me,id,kind);
  const [title,frame]=momentDetails(m),done=choice!==undefined;
  const talk=(who,line)=>`<div class="momentSpeech"><b>${CAST[who].name}</b>${homeLine(who,line)}</div>`;
  const caption=kind==='summer'&&done?['A kiss','A hug','A quiet moment'][choice]:MOMENT_LABELS[kind];
  modal(CAST[me].name+' & '+CAST[id].name,`<section class="momentScene">
    <div class="momentImage">${momentPicture(m)}</div>
    <div class="momentText"><div class="momentTitle"><small>Day ${day} · ${caption}</small><h3>${title}</h3></div>
    <p>${frame}</p>${talk(id,script.question)}
    ${done?talk(me,script.choices[choice][0])+talk(id,script.choices[choice][1])+momentEnding(m):
      '<b>Your reply</b>'+momentChoices(m,script)}
    <div class="momentFoot">${done?button('moment-album',replay?'Back to album':'Saved to album','camera','soft','data-n="'+n+'"'):''}
      ${button('close',done?'Close':'Skip for now',done?'check':null,'quiet')}</div></div></section>`);
  if(!replay)say(id,done?script.choices[choice][1]:script.question,false,true);
}
function momentAlbumLink(book,n=-1){
  const count=halfwayCollected(book).length+collectedMoments(book).length+(storyPack.count?.(book)||0);
  return count||n===-1?button('moment-album','Moments together · '+count,'camera','soft momentLink','data-n="'+n+'"'):'';
}
function momentAlbum(n){
  const book=n===-1?game:yearbooks[n];
  if(!book)return;
  const rows=collectedMoments(book);
  const groups=IDS.map(id=>{
    const list=rows.filter(m=>m.id===id);
    if(!list.length)return '';
    const count=list.filter(m=>m.kind!=='home').length;
    return `<section class="momentGroup"><h3>${CAST[book.me].name} & ${CAST[id].name}
      <small>${count===4?'✦ Four seasons':count+' / 4 seasons'}</small></h3>
      <div class="momentRoll">${list.map(m=>`<button data-do="moment-replay" data-id="${id}" data-item="${m.kind}" data-n="${n}">
        <span class="momentThumb">${momentPicture(m,true)}</span><b>${MOMENT_LABELS[m.kind]}</b>
        <small>Day ${m.day} · ${m.kind==='summer'?['Kiss','Hug','Quiet'][m.choice]:momentDetails(m)[0]}</small></button>`).join('')}</div></section>`;
  }).join('');
  const extra=halfwayRoll(book,n)+(storyPack.shelf?.(book,n)||'');
  modal('Moments together',`<div class="momentShelf">${extra}${groups}${groups||extra?'':'<p>Your first memory starts with a date. Look for the heart before leaving.</p>'}
    ${n===-1?'<p>Spring opens when you’re dating, summer from your second date, autumn as partners and winter once you’re in love. Try a date at home after saying “I love you”.</p>':''}
    ${n===-1?button('relationships','Friends in Warsaw','people','quiet'):button('yearbook','Year album','back','quiet','data-n="'+n+'"')}</div>`);
}

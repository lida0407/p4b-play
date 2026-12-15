// All lookups are derived at display time. Old invitations and project
// memories still resolve their original snap-* keys through the media bank.
function portraitKey(id,mood){
  if(!CITIZENS[id]?.arrival)return null;
  const key='portraits-'+id+'-'+mood;
  return Object.hasOwn(ASSETS,key)?key:'portraits-'+id+'-neutral';
}
function faceBadge(id,mood){
  const key=portraitKey(id,mood);
  if(!key)return avatar(id,({neutral:0,laugh:1,thinking:6,surprised:7})[mood]||0);
  return `<span class="albumFace ${id}" style="--coat:${CITIZENS[id].color}"><img data-art="${key}" alt="${CITIZENS[id].name}"></span>`;
}
storyPack.actorArt=(g,id,mood)=>{
  if(!CAST[id]?.arrival)return null;
  if(g.stage==='ball'||g.stage==='ending')return bodyArt(id,2);
  const s=g.scene,f=g.friends[s.id],player=id===g.me;
  if(s.step==='ask'||s.step==='accept')return portraitKey(id,'blush');
  if(s.step==='response'||g.stage==='result'){
    if(mood===3)return portraitKey(id,f.dating||s.date?'affectionate':'blush');
    return portraitKey(id,s.choice===1?'laugh':'neutral');
  }
  if(s.step==='say'&&player)return portraitKey(id,mood===3?'blush':'neutral');
  if(s.visit===null&&f.n===2)return portraitKey(id,player?'surprised':'sad');
  if(s.step==='test'||s.step==='choose')return portraitKey(id,player?'thinking':f.dating?'affectionate':'neutral');
  return portraitKey(id,'neutral');
};
storyPack.portraitLine=(id,line,mood)=>{
  if(!CITIZENS[id]?.arrival)return homeLine(id,line);
  return `<div class="faceLine">${faceBadge(id,mood)}${homeLine(id,line)}</div>`;
};
storyPack.groupFace=(g,row,index)=>{
  const choices=g.visit.group.choices;
  let mood='neutral';
  if(index===0)mood='surprised';
  else if(row.options||row.turn!==undefined)mood='thinking';
  else if(row.id===g.me)mood='neutral';
  else if(row.line.includes('!'))mood='laugh';
  else if(choices.length)mood='thinking';
  return faceBadge(row.id,mood);
};
storyPack.storyPhotos=id=>{
  if(!CITIZENS[id].arrival)return '';
  const c=CITIZENS[id],scenes=[['work',c.job],['warsaw','Warsaw']];
  if(CAST[id])scenes.push(['after-hours','After hours']);
  return `<section class="storyPhotos">
    <h3>${c.name} · Warsaw</h3>
    <div>${scenes.map(([part,caption])=>button('story-photo',
      `<img data-art="scenes-${id}-${part}" alt="${c.name} · ${caption}"><span>${caption}</span>`,
      null,'storyThumb','data-item="'+part+'" aria-expanded="false"')).join('')}</div>
    <img hidden class="storyPrint" alt="">
  </section>`;
};
storyPack.photoAction=el=>{
  if(el.dataset.do!=='story-photo')return false;
  const parent=el.closest('.storyPhotos'),photo=parent.querySelector('.storyPrint'),image=el.querySelector('img');
  const expand=el.getAttribute('aria-expanded')!=='true';
  for(const btn of parent.querySelectorAll('button'))btn.setAttribute('aria-expanded',String(btn===el&&expand));
  photo.hidden=!expand;
  if(expand){
    photo.src=image.src;photo.alt=image.alt;
    photo.scrollIntoView({block:'center'});
  }
  return true;
};

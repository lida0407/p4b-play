// The venue lesson remains underneath the conversation. Only the current
// branch is replayable on this visit. Reading earlier lines never changes it.
storyPack.groupLink=g=>{
  const talk=sportsGroup(g);
  if(!talk)return '';
  const label=talk.done?'Review group chat':g.visit.group?'Resume group chat':'Group chat';
  return button('group-open',icon('people')+'<b>'+label+'</b><span>'+talk.state.people.map(id=>CAST[id].name).join(' · ')+'</span>','next','groupInvite');
};
function showSportsGroup(g){
  const {lines,title,state,done}=sportsGroup(g);
  const now=lines[state.step],key=g.visit.key;
  const members=[g.me,...state.people];
  const roster=members.map(id=>{
    const active=id===now.id;
    return `<figure class="${active?'speaking':''}" ${active?'aria-current="true"':''}>
      <img data-art="${storyPack.venueArt(id,key)}" alt="">
      <figcaption>${id===g.me?'You':CAST[id].name}</figcaption></figure>`;
  }).join('');
  const utterance=({id,line})=>`<div class="groupSpeech">
    <strong>${CAST[id].name}${g.me===id?' · You':''}</strong>
    <div class="groupPolish" lang="pl">${sentence(id,line)}</div>
    ${prefs.translations?'<small>'+en(line)+'</small>':''}
    ${homeSound(id,line)}</div>`;
  const action=now.options?
    '<div class="groupAnswers"><b>Reply to '+CAST[now.id].name+'</b>'+now.options.map((line,i)=>
      `<div data-selectable><div><strong lang="pl">${sentence(g.me,line)}</strong>
        ${prefs.translations?'<small>'+en(line)+'</small>':''}</div>
        ${speakBtn(g.me,line)}${button('group-reply',icon('arrow'),null,'answerArrow',
          'data-n="'+i+'" data-step="'+state.step+'" aria-label="'+en(line)+'"')}</div>`).join('')+'</div>':
    done?button('close','Back to '+PLACES[key][0],'back','primary'):
      button('group-next','Next','arrow','primary','data-step="'+state.step+'"');
  const past=lines.slice(0,state.step);
  const history=past.length?'<details><summary>Conversation so far</summary>'+past.map(utterance).join('')+'</details>':'';
  modal(title,`<div class="groupRoom">
    <div class="groupCast"><img class="groupVenue" data-art="${PLACES[key][2]}" alt="">${roster}</div>
    <div class="groupBody">
      <div class="groupMeta"><span>${PLACES[key][0]} · Group chat</span>
      <span>${done?'Complete':state.choices.length+' / '+state.people.length+' replies'}</span></div>
      <div class="groupCurrent" aria-live="polite">${storyPack.groupFace(g,now,state.step)}${utterance(now)}</div>
      ${action}${history}
    </div></div>`);
  sheet.querySelector('.groupBody [data-do="group-next"],.groupBody [data-do="group-reply"],.groupBody [data-do="close"]')?.focus({preventScroll:true});
  say(now.id,now.line,false,true,sheet.querySelector('.groupCurrent [data-do=phrase]'));
}
storyPack.groupAction=el=>{
  const {do:act,n,step}=el.dataset;
  if(!['group-open','group-next','group-reply'].includes(act))return false;
  if(advanceSportsGroup(game,act,Number(n),Number(step))){
    storeGame();
    const old=app.querySelector('.groupInvite');
    if(old){
      const updated=document.createElement('template');
      updated.innerHTML=storyPack.groupLink(game);
      old.innerHTML=updated.content.firstElementChild.innerHTML;
      localizeView(old);
    }
    showSportsGroup(game);
  }
  return true;
};

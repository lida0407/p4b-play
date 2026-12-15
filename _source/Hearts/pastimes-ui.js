// Separate reply arrows from pronunciation and dictionary targets.
function quickReply(act,i,line){
  return `<div class="quickReply" data-selectable><div><strong lang="pl">${sentence(game.me,line)}</strong>
    ${prefs.translations?'<small>'+en(line)+'</small>':''}</div>
    ${speakBtn(game.me,line)}${answerArrow(act,i,pl(line),false)}</div>`;
}
function chatSpeech(v){
  const c=chatEntry(v.id,v.chat.key);
  return v.chat.choice===null?c.question:c.answers[v.chat.choice][1];
}
function chatBox(g){
  const v=g.visit,c=v.chat;
  if(!c)return button('chat-open','Chat with '+CITIZENS[v.id].name,'people','soft slim');
  const talk=chatEntry(v.id,c.key);
  return `<div class="shortChat ${c.choice===null?'':'answered'}">
    ${c.choice===null?'':'<div class="said">'+star()+'<b>You</b> '+sentence(g.me,talk.answers[c.choice][0])+'</div>'}
    ${storyPack.chatJoke?.(v)||storyPack.portraitLine?.(v.id,chatSpeech(v),c.choice===null?'thinking':c.choice?'surprised':'laugh')||homeLine(v.id,chatSpeech(v))}
    ${c.choice===null?'<div class="quickPair">'+talk.answers.map(([line],i)=>quickReply('chat-answer',i,line)).join('')+'</div>':''}
    </div>`;
}
const heartLabel=n=>(n>0?'+2':'−2')+' hearts';
function talkMemories(id,f){
  const c=f.lastChat,l=f.lastNight;
  let html='';
  if(c){
    const row=chatEntry(id,c.key),[line,echo]=row.answers[c.choice];
    html+=`<details><summary>Day ${c.day} · Last chat</summary>${flash(id,row.question)}${flash(game.me,line)}${flash(id,echo)}</details>`;
  }
  if(l){
    const row=LATE_TALKS[id][l.index];
    html+=`<details><summary>Night ${l.day} · ${heartLabel(l.delta)}</summary>${flash(id,row[1])}${flash(game.me,LATE_OPTIONS[row[0]][l.choice])}${flash(id,row[2+l.choice])}</details>`;
  }
  return `<small>${id===housemate(game)?'At home together':hearts(f)>=STAY_AT&&f.n>=2?'May ask to stay over':'Surprise visits from '+STAY_AT+' hearts'}</small>`+html;
}
function nightPhoto(k,cl=''){
  return `<img class="nightPhoto ${cl}" data-art="night-${k}" alt="${PASTIMES[k].title}">`;
}
function nightProducts(g,keys){
  if(!keys.length)return '';
  return `<div class="nightGoods">${keys.map(k=>{
    const a=PASTIMES[k],count=nightStock(g,k),owned=count&&k!=='beer';
    return `<div class="nightProduct">${nightPhoto(k)}
      <div><small>${a.title}</small><b lang="pl">${sentence(COACH,a.label)}</b><small>${en(a.label)} · ${k==='beer'?count+' left':'Keep forever'}</small></div>
      ${speakBtn(COACH,a.label)}
      ${button('buy-night',owned?'Owned':a.price+' zł',null,'soft costBtn','data-id="'+k+'" '+(owned||a.price>g.coins?'disabled':'')+' aria-label="'+(owned?'Owned · ':'Buy ')+en(a.label)+' · '+a.price+' zł"')}
    </div>`;
  }).join('')}</div>`;
}
function nightInventory(g){
  const list=PASTIME_KEYS.filter(k=>nightStock(g,k)).map(k=>en(PASTIMES[k].label)+(k==='beer'?' × '+nightStock(g,k):''));
  return `<div class="nightOwned"><b>At home</b><p>${list.join(' · ')||'You can always have tea or watch the stars.'}</p>
    ${atHome(g)?button('night-shop','Evening shop','moon','soft slim'):''}</div>`;
}
function nightShop(bought=''){
  const g=game;
  if(!atHome(g))return;
  modal('Evening shop · '+g.coins+' zł',`<p role="status">${bought?PASTIMES[bought].title+' is ready at home.':'Delivered to your flat. One pack of beer lasts one evening.'}</p>
    ${nightProducts(g,PASTIME_KEYS.filter(k=>PASTIMES[k].price))}
    <div class="actions">${button('flat','Apartment','house','soft')}${nightOpen(g)?button('night-menu','Activities','moon','primary slim'):button('close','Back','arrow','soft')}</div>`);
}
function nightMenu(){
  const g=game;
  if(!nightOpen(g))return;
  const id=g.evening.guest,featured=suggestedNight(g);
  modal('Activities',`<p>${id?'With '+CITIZENS[id].name+' · ':''}Choose one for tonight. Listen to a short line in Polish and act it out.</p>
    <div class="nightTiles">${[featured,...PASTIME_KEYS.filter(k=>k!==featured)].map(k=>{
      const a=PASTIMES[k],have=nightAvailable(g,k);
      return button(have?'night-start':'night-shop',nightPhoto(k)+'<span><b>'+a.title+'</b><small>'+
        (!have?'Shop · '+a.price+' zł':k===featured?'Tonight’s idea':k==='beer'?nightStock(g,k)+' left':a.price?'At home':'Free')+'</small></span>',
        have?'next':'gift',have?'':'toShop','data-id="'+k+'"');
    }).join('')}</div>
    <div class="actions">${button('night-shop','Shop · '+g.coins+' zł','gift','soft slim')+button('close','Back','back','quiet')}</div>`);
}
function nightIdea(g){
  const k=suggestedNight(g),a=PASTIMES[k];
  return `<div class="nightPick">${nightPhoto(k)}
    <div><small>Tonight’s idea</small><h3>${a.title}</h3>
    <div class="nightWord">${sentence(COACH,a.label)}${speakBtn(COACH,a.label)}</div>
    <div class="nightStart">${button('night-start',k==='beer'?'Use 1 pack':'Start','arrow','primary slim','data-id="'+k+'"')}
    ${button('night-menu','Activities','moon','soft slim')}</div></div></div>`;
}
function stayCard(g){
  if(!canHost(g))return '';
  const id=g.evening.visitor,f=g.friends[id]||g.pals[id];
  return `<div class="stayCard"><div class="visitorTag">${avatar(id)}<div><small>Someone’s at the door</small><b>${CITIZENS[id].name}</b></div>${meter(f)}</div>
    ${homeLine(id,STAY)}
    <div class="nightStart">${button('stay-no','Not tonight',null,'quiet slim')}${button('stay-yes','Offer the sofa','moon','primary slim')}</div></div>`;
}
function pastimePanel(g){
  const e=g.evening,a=e.activity,item=PASTIMES[a.key],id=e.guest,name=id?CITIZENS[id].name:'';
  const head=homeHeader(g,(name||'At home')+' · '+(e.step==='done'?'Night':'Evening'),item.title);
  const moment=`<div class="nightMoment">${nightPhoto(a.key)}<p>${item.moments[a.index]}
    ${a.recordBonus?'<b class="packBonus"> · Vinyl record · +4 zł</b>':''}</p></div>`;
  if(e.step==='pastime'){
    const q=nightQuestion(g);
    return `${head}<div class="nightScene">${nightPhoto(a.key)}</div>
      ${homeLine(COACH,q.line,false)}
      <small class="${a.wrong.length?'try':''}">${a.wrong.length?'Listen again or tap a word for help.':'What do you do? Tap a Polish word for help.'}</small>
      <div class="nightOptions">${q.choices.map((l,i)=>button('night-pick',en(l),a.wrong.includes(i)?'close':null,'choice','data-n="'+i+'" '+(a.wrong.includes(i)?'disabled':''))).join('')}</div>`;
  }
  if(e.step==='share'){
    return `${head}${moment}<p>How would you like to spend the evening with ${name}?</p>
      ${quickReply('night-share',0,SEND.opinion)}
      ${pastimeDateAllowed(g)?quickReply('night-share',1,SEND.date):e.dated&&g.friends[id]?.dating?'<small>One date today. Tonight is for friendship.</small>':''}`;
  }
  return `${head}${moment}${a.room?homeLine(id,a.room.line):''}
    ${e.date?homeLine(id,DATE_YES):''}
    ${a.favourite?'<b class="fond">'+star()+' One of '+name+'’s favourites</b>':''}
    ${storyPack.cardJoke?.(id,a)||(id?homeLine(id,a.reply):homeLine(COACH,KITCHEN.night))}
    <div class="nightActions"><small>${e.stay?name+' is staying over':id?(e.date?'Date with ':'With ')+name:'A night to yourself'}</small>${bedtime(g)}</div>`;
}
function latePanel(g){
  const e=g.evening,id=e.guest,l=e.late,f=g.friends[id]||g.pals[id],row=LATE_TALKS[id][l.index],name=CITIZENS[id].name;
  const header=homeHeader(g,name+' · '+(g.pals[id]?'Friend only':status(f)),'One more talk');
  if(!l.delta)return `${header}${storyPack.portraitLine?.(id,row[1],'thinking')||homeLine(id,row[1])}
    <div class="atStake">${meter(f)}<small>Listen for what ${name} needs. Your reply is worth +2 or −2 hearts.</small></div>
    ${l.order.map((n,i)=>quickReply('late-answer',i,LATE_OPTIONS[row[0]][n])).join('')}`;
  return `${header}<div class="nightResult ${l.delta>0?'warm':'hurt'}" role="status">
    ${avatar(id,l.delta>0?1:6)}<b>${heartLabel(l.delta)}</b><span>${hearts(f)} total</span>${icon('heart','full')}</div>
    <small>You</small>${homeLine(g.me,LATE_OPTIONS[row[0]][l.choice])}
    <small>${name}</small>${storyPack.portraitLine?.(id,row[2+l.choice],l.delta>0?(f.dating?'affectionate':'laugh'):g.pals[id]?'surprised':l.index?'annoyed':'sad')||homeLine(id,row[2+l.choice])}
    <p>${e.stay?'You leave a blanket on the sofa for '+name+'.':l.delta>0?'You sit a little closer as the city goes quiet.':'The room goes quiet for a moment.'}</p>
    <div class="nightActions">${button('person',name+'’s profile','heart','quiet')+bedtime(g)}</div>`;
}
function pastimeVoice(g){
  const e=g.evening,l=e.late;
  if(l)return say(e.guest,LATE_TALKS[e.guest][l.index][l.delta?2+l.choice:1],false,true);
  if(e.step==='pastime')say(COACH,nightQuestion(g).line,false,true);
  else if(e.step==='done')say(e.guest||COACH,e.activity.reply||KITCHEN.night,false,true);
}
function pastimeAction(act,el){
  const g=game,{id}=el.dataset,n=Number(el.dataset.n);
  switch(act){
    case 'night-menu':nightMenu();break;
    case 'night-shop':nightShop();break;
    case 'buy-night':
      if(buyNight(g,id)){
        redraw(false);chime(1);
        if(g.stage==='visit')shop('',id);
        else nightShop(id);
      }
      break;
    case 'stay-no':case 'stay-yes':{
      const who=g.evening.visitor,accept=act==='stay-yes';
      if(hostVisitor(g,accept)){redraw(false);say(who,accept?TEXTS.yes:TEXTS.no,false,true)}
      break;
    }
    case 'night-resident':
      if(inviteResident(g)){g.evening.relax=true;redraw(false);nightMenu()}
      break;
    case 'night-start':if(startPastime(g,id))toTown();break;
    case 'night-pick':{
      const ok=tryPastime(g,n);
      if(ok!==null){redraw(ok);chime(ok?1:3)}
      break;
    }
    case 'night-share':if(finishPastime(g,n===0?'friendly':'date')){redraw();chime(1)}break;
    case 'late-open':if(startLateTalk(g))toTown();break;
    case 'late-answer':if(replyLate(g,n)){redraw();chime(g.evening.late.delta>0?2:3)}break;
    default:return false;
  }
  return true;
}

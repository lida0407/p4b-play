// The phone is a view of the same saved conversation everywhere in the game.
function phoneButton(g){
  if(!g||['ending','ball'].includes(g.stage))return '';
  const m=messageToday(g),unread=m&&!m.read;
  return button('phone','', 'phone','round phoneLink'+(unread?' unread':''),
    'aria-label="Phone'+(unread?' · New message from '+CITIZENS[m.id].name:'')+'" title="Phone"');
}
function mapMessage(g){
  const m=messageToday(g);
  if(!m||m.read||!['thanks','again','recap'].includes(m.cue))return '';
  return button('phone',avatar(m.id)+'<b>'+CITIZENS[m.id].name+'</b> · '+
    (m.cue!=='again'?'About last night':'About tonight'),'next','morningMsg');
}
function eveningButtons(g,exit='end-day',prominent=false){
  return momentButton(g)+(canAfternoon(g)?button('afternoon','Afternoon · 2/2','sun','primary slim nextSlot'):'')+
    button(exit,endLabel(g),'moon','quiet quickEnd')+
    button('start-evening','Evening','house',prominent&&!canAfternoon(g)?'primary slim':'soft goNight');
}
function stayHome(){if(game.stage==='town')flatView()}
function homeSound(id,line){
  return `<span class="audio">${speakBtn(id,line)}${speakBtn(id,line,true)}</span>`;
}
function homeLine(id,line,show=prefs.translations){
  return `<div class="orderText homeLine"><div><strong lang="pl">${sentence(id,line)}</strong>
    ${show?'<small>'+en(line)+'</small>':''}</div>${homeSound(id,line)}</div>`;
}
function homeAnswer(g,action,key,title='',line=SEND[key]){
  return `<div class="homeAnswer ${key==='date'?'roseAnswer':''}" ${action==='text-back'||action==='text-follow-up'||action.startsWith('interlude-')?'':'data-selectable'}>
    <div>${title?'<small class="intent">'+title+'</small>':''}<strong lang="pl">${sentence(g.me,line)}</strong>
      ${prefs.translations?'<small>'+en(line)+'</small>':''}</div>
    ${homeSound(g.me,line)}${button(action,icon('arrow'),null,'answerArrow','data-id="'+key+'" aria-label="'+en(line)+'"')}
  </div>`;
}
function phoneView(play=true){
  const g=game,t=readMessage(g),e=g.evening;
  if(!t){
    modal('Messages',`<div class="noMail">${icon('phone')}<h3>A quiet moment</h3></div>
      <p>${Object.values({...g.friends,...g.pals}).some(f=>f.n)?'No new plans today. Enjoy a little time to yourself.':'Finish a chapter or meet a neighbour in town. Someone you know may text you about coming over.'}</p>
      ${cityLettersLink(g)}${storyPack.stickers?.(g)||''}${scrapbookLink(g)}${button('close','Back','back','soft')}`);
    return;
  }
  storeGame();
  for(const el of app.querySelectorAll('.phoneLink.unread,.inboxPreview.unread')){
    el.classList.remove('unread');el.setAttribute('aria-label',localText('Phone'));
  }
  app.querySelector('.morningMsg')?.remove();
  const id=t.id, c=CITIZENS[id],options=phoneOptions(g),lines=messageLines(t);
  let rows=lines.map(l=>homeLine(id,l)).join(''),foot='';
  if(e?.plan){
    rows=planRows(g).map(([who,line])=>homeLine(who,line)).join('');
    foot=button('close','Back to '+e.plan.title,'back','soft');
  }else if(e?.reply){
    rows+=`<div class="outgoing">${homeLine(g.me,SEND[e.reply])}</div>${homeLine(id,acknowledgement(e.reply))}`;
    foot=e.guest&&e.step==='home'?(nightOpen(g)?button('night-menu','Choose an activity','moon','primary slim'):supperGuest(e)?button(e.selectedDish?'dinner-choice':'menu','Choose dinner','cup','primary slim'):button('cook-start','Make cocoa for two','cup','primary slim')):
      button('close','Back to the kitchen','back','soft');
  }else if(options.length){
    foot=`<div class="textChoices"><small>Tap a word for help. Use the arrow to send.</small>
      ${options.map(k=>homeAnswer(g,'text-back',k)).join('')}</div>`;
  }else if(['thanks','recap'].includes(t.cue)){
    const sent=t.followUp,choices=followUpChoices(g);
    if(sent&&Object.hasOwn(FOLLOW_UPS,sent.key)){
      rows+='<div class="outgoing">'+homeLine(g.me,FOLLOW_UPS[sent.key][0])+'</div>';
      foot='<small class="sentReply">'+(sent.bonus?icon('heart','full')+' '+c.name+' · +1 heart':'Reply sent')+'</small>';
    }else if(choices.length){
      foot=`<div class="textChoices followUps"><b>How would you reply?</b>
        <small>Optional practice. Listen or tap a word, then send with the arrow. A personal reply can earn a heart.</small>
        ${choices.map(({key})=>homeAnswer(g,'text-follow-up',key,FOLLOW_UPS[key][1],FOLLOW_UPS[key][0])).join('')}</div>`;
    }
    foot+=button('close','Back','back','soft');
  }else if(e){
    foot=button('close','Back','back','soft');
  }else if(g.stage==='town'){
    foot=`<p>Reply from home this evening, after a shift or a visit.</p><div class="actions">
      ${button('rest','Stay home today','house','soft')}${button('close','Plan my day','arrow','primary slim')}</div>`;
  }else if(daytimeReady(g)){
    foot=`<p>Head home to answer. This finishes your daytime activity.</p>
      ${button('evening-phone','Go home to reply','house','primary slim')}`;
  }else foot='<p>Finish your daytime activity to reply this evening.</p>';
  modal('Messages',`<div class="handset">
    <div class="contact">${avatar(id)}<div><h3>${c.name}</h3>
      <small>${g.pals[id]?'Friend only':status(g.friends[id])}</small></div>
      <span>Day ${g.day}<br>${e?'Evening':g.stage==='town'?CITY_HOURS[cityHour(g)][1]:g.morning?'Afternoon':'Daytime'}</span>
    </div><div class="bubbles">${rows}</div>
    ${planTeaser(g,t)}${foot}${cityLettersLink(g)}${storyPack.stickers?.(g)||''}${scrapbookLink(g)}</div>`);
  if(play&&e?.plan)say(...planRows(g)[0],false,true);
  else if(play)say(id,e?.reply?acknowledgement(e.reply):lines[0],false,true);
}
function nightPortrait(g){
  const e=g.evening,id=e.guest,company=id&&(e.recipe===3||e.meal?.index===3||e.activity||e.stay||e.late),mini=prefs.mini||company&&NEIGHBOURS[id],art=mini?walkArt:bodyArt;
  const hero=art(g.me,playerWearFor(g)),room=e.activity||e.late?ROOM_PL:KITCHEN.name;
  const marker=onShow(g,'pot')?'<img class="teaPot" data-art="decor-pot" alt="Cobalt teapot">':icon('house');
  return `<div class="kitchenCast ${company?'company':''} ${mini?'tiny':''}">
    <div class="roomLabel">${marker} <div><small>My apartment</small>
      <strong>${sentence(COACH,room)}</strong></div>${speakBtn(COACH,room)}</div>
    <img data-art="${hero}" alt="${CAST[g.me].name}">
    ${company?'<img data-art="'+art(id,e.date?2:CITIZENS[id].arrival?0:e.meal?['alex','kasia'].includes(id)?1:5:0)+'" alt="'+CITIZENS[id].name+'">':''}
  </div>`;
}
function recipePicture(i,cl=''){
  const descriptions=['A bottle of milk and a bowl of cocoa','Milk warming in a copper saucepan','A whisk swirling cocoa into the milk','A steaming red mug of cocoa'];
  return `<div class="recipePicture ${cl}"><img data-art="recipe${i}" alt="${descriptions[i]}"></div>`;
}
function homeHeader(g,subtitle,title){
  return `<div class="nightTitle"><div><small>${subtitle}</small><h2>${title}</h2></div></div>`;
}
function bedtime(g){
  const e=g.evening;
  return momentButton(g)+extraButton(g)+(e.step==='done'&&e.guest&&!e.late?button('late-open','One more talk','heart','primary slim lateBtn'):'')+button('sleep',g.day===YEAR_END?'Finish the year':'Go to sleep',g.day===YEAR_END?'sparkle':'moon','soft sleepBtn');
}
function kitchenWelcome(g){
  const e=g.evening,t=messageToday(g),guest=e.guest,invite=phoneOptions(g).length;
  const name=t?CITIZENS[t.id].name:'',dinner=supperGuest(e),partner=housemate(g);
  const statusText=e.reply==='later'?'Plans for tomorrow':e.reply==='pass'?'Another time':guest?'On the way':['thanks','recap'].includes(t?.cue)?'About last night':t?.cue==='again'?'About tonight':'Message about tonight';
  const phone=t&&!e.resident&&!e.stay?`<button class="inboxPreview ${t.read?'':'unread'}" data-do="phone">
    ${avatar(t.id)}<span><b>${name}</b><small>${invite?(t.offer||nextPlan(g,t.id)).title:statusText}</small></span>${icon('phone')}${icon('next')}</button>`:'';
  const open=nightOpen(g),together=guest?CITIZENS[guest].name:'';
  const copy=dinner?together+' loves '+en(DISHES[TASTE[guest][0]].label).toLowerCase()+'. What will you cook?':
    e.stay?together+' is staying on the sofa tonight. Choose something to do together.':
    guest?open?'Pick something to do with '+together+'.':together+' is coming over. There’s just enough milk for two.':
    e.reply==='later'?name+' will text again tomorrow. Tonight is yours.':
    invite&&!canHost(g)?'Open your message first if you’d like company.':'';
  return `${homeHeader(g,'Day '+g.day+' · Evening',dinner?'Dinner for two':guest?'With '+together:'An evening at home')}
    ${stayCard(g)}${copy?'<p>'+copy+'</p>':''}${phone}
    ${dinner?'<div class="dinnerPreview"><img data-art="'+DISHES[TASTE[guest][0]].art+'" alt="">'+homeLine(COACH,DISHES[TASTE[guest][0]].label,true)+'</div>':
    open?nightIdea(g):'<div class="pantryCard">'+recipePicture(0)+'<div><h3>Hot cocoa</h3>'+homeLine(COACH,KITCHEN.ingredients)+'</div></div>'}
    <div class="flatLinks">${flatTool('flat','Apartment','house')+flatTool('menu',dinner?'Recipes':!guest||e.stay?'Cook dinner':'Pantry','cup')}
    ${open?flatTool('night-shop','Shop · '+g.coins+' zł','gift'):''}</div>
    ${partner&&!e.reply&&!guest?'<div class="flatLinks">'+flatTool('resident','Eat with '+CAST[partner].name,'heart')+flatTool('night-resident','Relax with '+CAST[partner].name,'moon')+'</div>':''}
    <div class="nightActions">${guest?'':bedtime(g)}
      ${dinner?button('menu','Choose dinner','cup','primary slim'):
        ['hang','formalHang'].includes(e.reply)?'':button('cook-start',guest?'Make cocoa for two':'Make cocoa','cup',open?'quiet slim':'primary slim')}</div>`;
}
function cooking(g){
  const e=g.evening,i=e.recipe,t=recipeTask(g);
  const pictures=i===0,labels=i===1;
  const opts=t.choices.map(j=>{
    const missed=e.wrong.includes(j),data='data-n="'+j+'" '+(missed?'disabled':'');
    if(pictures)return button('cook-pick',stockArt('cafe',j),null,'stockArt',data+' aria-label="'+JOBS.cafe.stock[j][2]+'"');
    if(labels)return polishOption('cook-pick',j,labelLine(JOBS.cafe,j),COACH,missed);
    return button('cook-pick',KITCHEN.verbs[j],null,'choice',data);
  }).join('');
  const hint=['Pick the ingredient to heat.','Choose the jar. Tap a word to look it up.','What should you do now?'][i];
  const feedback=e.wrong.length?'Try again. Tap Help for a translation.':hint;
  return `${homeHeader(g,'Recipe · Step '+(i+1)+' of 3',['At the stove','A spoonful of cocoa','The finishing touch'][i])}
    ${recipePicture(i)}${homeLine(COACH,t.line,e.hint)}
    <div class="kitchenPicks ${labels?'labels':''}">${opts}</div>
    <div class="shiftFeedback"><span class="${e.wrong.length?'try':''}">${feedback}</span>
      ${button('cook-hint',e.hint?'Hide help':'Help','light','quiet')}</div>`;
}
function cocoaConversation(g){
  const e=g.evening,id=e.guest,name=id?CITIZENS[id].name:'',guest=id||COACH;
  if(e.step==='taste'){
    return `${homeHeader(g,id?name+' · At your door':'Evening · In the kitchen',id?'Two warm mugs':'A moment to yourself')}
      ${recipePicture(3,'cupPicture')}
      <p>${id?name+' holds up the sugar bowl. How do you like yours?':'The cocoa is ready. How do you like it?'}</p>
      ${homeLine(guest,KITCHEN.sugar)}${['sweet','plain'].map(k=>homeAnswer(g,'flavour',k)).join('')}`;
  }
  if(e.step==='talk'){
    const date=homeDateAllowed(g);
    return `${homeHeader(g,name+' · '+(g.pals[id]?'Friend only':status(g.friends[id])),'By the window')}
      <p>${e.flavour==='plain'?name+' puts the sugar away.':'The sugar disappears into a little whirlpool.'} A tram glides past the window.</p>
      ${homeLine(g.me,SEND[e.flavour])}
      ${homeAnswer(g,'evening-talk',id==='zofia'?'polite':'friendly',date?'Just chat':'Ask about today')}
      ${date?homeAnswer(g,'evening-talk','date','Make it a date'):
        e.dated&&g.friends[id]?.dating?'<small>You already had a date today. Enjoy a quiet chat together.</small>':''}`;
  }
  const lines=id?visitLines(g):null;
  const drawing={alex:'a camera',ola:'a paper boat',bruno:'a loaf of bread',kasia:'a treble clef',leon:'a tram',maja:'a tulip',zofia:'a postage stamp',iga:'an open book',franek:'a wave',bolek:'a little train',ewa:'a film reel',tadek:'a scarf'};
  const copy=id?(e.date?'You hold hands while the last tram disappears around the corner.':'You talk until the windows steam up. '+name+' draws '+(drawing[id]||CITIZENS[id].drawing)+' in the mist.'):'You sit by the window until the last lights go out across the street.';
  return `${homeHeader(g,'Day '+g.day+' · Night',!id?'Sweet dreams':e.date?'A date at home':'One last sip')}
    ${id?'':recipePicture(3,'cupPicture')}<p>${e.room?e.room.text+' ':''}${copy}</p>
    ${e.room?homeLine(id,e.room.line):''}
    ${id?homeLine(id,lines[1]):homeLine(g.me,SEND[e.flavour])}
    ${homeLine(guest,id?TEXTS.closer:KITCHEN.night)}
    <div class="nightActions"><small>${e.date?name+' · '+g.friends[id].dates+' dates together':id?'An evening with '+name:'Cocoa for one'}</small>${bedtime(g)}</div>`;
}
function eveningView(g){
  if(g.evening.plan&&!g.evening.late)return planView(g);
  const step=g.evening.step;
  return `${topbar(g)}<main class="nightRoom">
    ${nightPortrait(g)}
    <section class="nightPanel textbox ${step}" aria-live="polite">
      ${g.evening.late?latePanel(g):g.evening.activity?pastimePanel(g):g.evening.meal?mealPanel(g):step==='home'?kitchenWelcome(g):step==='cook'?cooking(g):cocoaConversation(g)}
    </section>
  </main>`;
}
function eveningVoice(g){
  const e=g.evening;
  if(e.late||e.activity){pastimeVoice(g);return}
  if(e.step==='home'&&canHost(g)){say(e.visitor,STAY,false,true);return}
  if(e.meal){
    if(e.step==='prepare')say(COACH,mealQuestion(g).line,false,true);
    else if(e.step==='done'&&e.guest)say(e.guest,e.meal.reply,false,true);
    else say(COACH,DINNER.serve,false,true);
    return;
  }
  if(e.plan)say(...planRows(g)[0],false,true);
  else if(e.step==='cook')say(COACH,recipeTask(g).line,false,true);
  else if(e.step==='taste')say(e.guest||COACH,KITCHEN.sugar,false,true);
  else if(e.step==='talk')say(g.me,SEND[e.flavour],false,true);
  else if(e.step==='done')say(e.guest||COACH,e.guest?visitLines(g)[1]:KITCHEN.night,false,true);
}
function calendarEvening(e){
  if(!e)return '';
  const extra=e.helping==='seconds'?'Seconds':helpingItems.includes(e.helping)?GOODS[e.helping][0]:'';
  return calendarActivity(e)+(extra?'<br><span class="calendarNight">'+extra+(e.joined?' · Shared':'')+'</span>':'')+((e.stay||e.hearts)?'<br><span class="calendarNight">'+[e.stay?'Stayed over':'',e.hearts?heartLabel(e.hearts):''].filter(Boolean).join(' · ')+'</span>':'');
}
function calendarActivity(e){
  if(!e)return '';
  const who=e.sender?CITIZENS[e.sender].name:'';
  if(e.activity)return '<br><span class="calendarNight">'+PASTIMES[e.activity].title+(e.guest?(e.date?' · Date with ':' · With ')+CITIZENS[e.guest].name:' · Solo')+'</span>';
  if(e.dish)return '<br><span class="calendarNight">'+en(DISHES[e.dish].label)+(e.guest?(e.date?' · Date with ':' · With ')+CITIZENS[e.guest].name:' · Solo')+'</span>';
  if(e.plan)return '<br><span class="calendarNight">'+who+' · '+e.plan.title+(e.date?' · Date':'')+'</span>';
  const response=e.reply==='later'?'Tomorrow with '+who:e.reply==='pass'?'Declined · '+who:'';
  const drink=e.recipe?'Cocoa'+(e.guest?(e.date?' date with ':' with ')+who:' solo'):'';
  return '<br><span class="calendarNight">'+[response,drink].filter(Boolean).join(' · ').replace(/^$/,'Night at home')+'</span>';
}

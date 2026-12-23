// The flat is a view over the current day. Opening a drawer never ends it.
const flatTool=(act,label,glyph,extra='')=>button(act,label,glyph,'soft flatTool',extra);
function roomPicture(g,tab){
  const a=apartment(g),partner=housemate(g),photo=a.display,wall=a.wall;
  const furnishing=key=>onShow(g,key)?`<button class="placed ${key}" data-do="furniture" data-id="${key}" title="${en(FURNITURE[key][0])}">
      <img data-art="decor-${key}" alt="${en(FURNITURE[key][0])}"></button>`:'';
  const character=(id,other=false)=>`<img class="resident ${other?'other':''}" data-art="${bodyArt(id,other?seasonalWear(g,id):playerWearFor(g))}" alt="${CAST[id].name}">`;
  return `<div class="homeWorld ${tab==='decor'?'fitting':''}">
    <img class="roomImage" data-art="salon" alt="Living room overlooking Warsaw">
    ${wall?'<button class="wallPrint" data-do="shared" title="Choose a view together"><img data-art="'+PLACES[wall.key][2]+'" alt="'+PLACES[wall.key][0]+'"></button>':''}
    <button class="wallPrint memoryPrint ${photo?'':'emptyFrame'}" data-do="display" title="${photo?.caption||'Display a photo or gift'}">
      ${photo?'<img data-art="'+photo.art+'" alt="'+photo.caption+'">':icon('camera')+'<span>+</span>'}</button>
    ${['pot','lamp','vinyl','plant','chair'].map(furnishing).join('')}
    ${character(g.me)}${partner?character(partner,true):''}
    ${furnishing('table')}
  </div>`;
}
function flatView(tab='room',selected=''){
  const g=game;
  if(!atHome(g))return;
  const a=apartment(g),partner=housemate(g),am=g.stage==='town',e=g.evening;
  const titles={room:partner?'Our apartment':'My apartment',decor:'Furniture',dress:'Choose an outfit',display:'On the wall',shared:'Choose together'};
  const back=button('flat','Living room','back','quiet');
  const top=`<div class="flatTime"><small>Day ${g.day} · ${am?g.morning?'Afternoon':'Morning':'Evening'}</small><b>${g.coins} zł</b></div>`;
  let content='';
  if(tab==='room'){
    content=`<div class="flatIntro"><small>${partner?'At home with '+CAST[partner].name:'Day '+g.day+' · '+DAY[weekday(g)]}</small>
      <h3>${am?g.morning?'An afternoon at home':'A morning at home':'After sunset'}</h3>
      <p>${dailyRitual(g)|| (am?'Take your time. You can still go to work or visit the city.':e.guest?CITIZENS[e.guest].name+' is joining you tonight.':'Check your messages before cooking if you want to invite a friend.')}</p></div>
      <div class="flatLinks">
      ${flatTool('city-room','3D apartment','house')+flatTool('furniture','Furniture','house')+flatTool('dresser','Wardrobe','coat')+flatTool('display','Display','camera')+flatTool('menu','Kitchen','cup')+flatTool('night-shop','Evening shop','moon')}
      </div>
      ${partner?flatTool('shared','Pick a print with '+CAST[partner].name,'heart'):''}
      ${am?button('start-evening','Start evening','moon','primary slim')+
        '<div class="flatChoices">'+button('building-visit','Daytime visit','people','quiet')+button('end-day',g.day===YEAR_END?'Final evening':'Rest until tomorrow','moon','quiet')+'</div>':
        button('close','Back to kitchen','back','primary slim')}`;
  }else if(tab==='decor'){
    content=`<div class="flatSub">${back}<small>${Object.keys(a.owned).length}/6 owned</small></div>
      <div class="furnList">${Object.entries(FURNITURE).map(([k,[line,price,desc]])=>{
        const have=a.owned[k],shown=onShow(g,k);
        return `<div class="furnRow ${selected===k?'focusItem':''}"><img data-art="decor-${k}" alt="">
          <div><b>${sentence(COACH,line)}</b><small>${en(line)}</small></div>${speakBtn(COACH,line)}
          ${button(have?'toggle-decor':'buy-decor',have?shown?'Store':'Place':price+' zł',null,'soft costBtn','data-id="'+k+'" '+(!have&&price>g.coins?'disabled':'')+' aria-label="'+(have?shown?'Store ':'Place ':'Buy ')+en(line)+'"')}</div>`
      }).join('')}</div>
      <small class="shopNote" role="status">${selected?FURNITURE[selected][2]+(a.hidden[selected]?' · In storage':' · In the room'):'Pay once. Store or bring back owned furniture for free.'}</small>`;
  }else if(tab==='dress'){
    content=`${back}<div class="flatOutfits">${looks(g.me).map((name,i)=>
      button('dress-home','<img data-art="'+bodyArt(g.me,i)+'" alt="">'+name,null,'','data-n="'+i+'" aria-pressed="'+(!g.autoWear&&i===g.wear)+'"')).join('')}</div>
      ${wardrobeSeason(g,true)}<small>Changes your map outfit and how you look at home.</small>`;
  }else if(tab==='display'){
    content=`${back}<p>Choose an album photo, a work certificate or a gift in your bag.</p>
      <div class="memoryList">${displayOptions(g).map(item=>button('hang','<img data-art="'+item.art+'" alt=""><span>'+item.caption+'</span>',a.display?.key===item.key?'check':'next','framePick','data-id="'+item.key+'" aria-pressed="'+(a.display?.key===item.key)+'"')).join('')}</div>
      ${a.display?flatTool('hang','Clear frame','close','data-id="empty"'):''}`;
  }else if(tab==='shared'&&partner){
    content=`${back}<h3>${CAST[partner].name}</h3>${homeLine(partner,DINNER.wall)}
      ${['park','river'].map(key=>planAnswer(g,key,DINNER[key],'choose-print')).join('')}
      ${a.wall?homeLine(partner,DINNER[a.wall.answer]):'<small>A free print for the home you share. Change it together any time.</small>'}`;
  }
  modal(titles[tab],`<div class="flatMain">
    <div class="roomStage">${roomPicture(g,tab)}
      <div class="roomFoot"><div>${sentence(COACH,ROOM_PL)}${homeSound(COACH,ROOM_PL)}</div>
        <small>${a.display?.caption||'Tap the empty frame to add a picture'}</small></div>
    </div>
    <div class="flatSide">${top}${content}</div>
    </div>`);
  storeGame();
}
function foodTag(k,n){
  const [line,,art]=GROCERIES[k],qty=foodCount(game,k);
  return `<div class="foodTag"><img data-art="${art}" alt="">
    <div><b>${sentence(COACH,line)}</b><small>${en(line)}</small></div>${speakBtn(COACH,line)}
    <strong class="${qty>=n?'enough':''}">${qty} / ${n}</strong></div>`;
}
function menuView(){
  const g=game;
  if(!atHome(g))return;
  const e=g.evening,id=e?.guest,tip=id&&!supperGuest(e)?CITIZENS[id].name+' is coming for cocoa. You can shop now for another evening.':id?CITIZENS[id].name+' loves '+en(DISHES[TASTE[id][0]].label).toLowerCase()+'.':
    'One batch serves one or two. Stock up now and cook this evening.';
  modal('Kitchen',`<div class="flatSub"><b>${g.coins} zł · Pantry</b>${flatTool('groceries','Groceries','gift')}</div>
    ${e?.resident?homeLine(g.me,DINNER.together):''}<p>${tip}</p>
    <div class="dishGrid">${Object.entries(DISHES).map(([k,d])=>{
      const price=groceryCost(missingFood(g,k));
      return `<button data-do="recipe-card" data-id="${k}" class="dishPick">
        <img data-art="${d.art}" alt=""><b>${en(d.label)}</b>
        <small>${price?'Need '+price+' zł':k==='bread'?'Always free':'Ready to cook'}</small></button>`
    }).join('')}</div>
    <div class="flatSub">${flatTool('flat','Apartment','house')}
      ${e&&!supperGuest(e)?button('cook-start','Free cocoa','cup','soft'):g.stage==='town'?button('start-evening','Start evening','moon','primary slim'):button('close','Back','back','soft')}</div>`);
}
function recipeView(k,paid=0){
  const g=game,d=DISHES[k];
  if(!atHome(g)||!d)return;
  const cost=groceryCost(missingFood(g,k)),can=canMakeMeal(g),guest=g.evening?.guest;
  const left=Object.entries(d.needs);
  modal(en(d.label),`<div class="flatSub">${button('menu','All recipes','back','quiet')}<b>${g.coins} zł</b></div>
    <div class="recipeIntro"><img data-art="${d.art}" alt="">${homeLine(COACH,d.label,true)}</div>
    <div class="flatSub"><strong>Ingredients</strong>${left.length?'<small>Have / need</small>':''}</div>
    ${left.length?'<div class="furnList">'+left.map(([id,n])=>foodTag(id,n)).join('')+'</div>':''}
    <small>${d.base} · Free</small>
    ${paid?'<strong class="shopNote" role="status">Delivered · −'+paid+' zł</strong>':''}
    ${cost?button('buy-batch','Buy missing ingredients · '+cost+' zł','gift','primary slim','data-id="'+k+'" '+(cost>g.coins?'disabled':''))+
      (cost>g.coins?'<small>Short by '+(cost-g.coins)+' zł. Bread and butter is always free.</small>'+flatTool('recipe-card','Free recipe','cup','data-id="bread"'):''):
      can?button('begin-meal',guest?'Cook for two':'Cook solo','cup','primary slim','data-id="'+k+'"'):
      g.stage==='town'?button('recipe-evening','Start evening to cook','moon','primary slim','data-id="'+k+'"'):
        '<p>A friend is coming for cocoa. Save this recipe for another night.</p>'}
    ${can&&!guest&&phoneOptions(g).length?flatTool('phone','Invite a guest first','phone'):''}`);
}
function pantryView(changed=''){
  const g=game;
  if(!atHome(g))return;
  modal('Groceries',`<div class="flatSub">${button('menu','Kitchen','back','quiet')}<b>${g.coins} zł</b></div>
    <div class="groceryHeader"><img data-art="dish5" alt=""><p>Tap a price to buy one portion. Your groceries stay in the pantry until you cook.</p></div>
    <div class="furnList">${Object.entries(GROCERIES).map(([k,[l,cost,art]])=>`<div class="furnRow ${changed===k?'focusItem':''}">
      <img data-art="${art}" alt=""><div><b>${sentence(COACH,l)}</b><small>${en(l)} · ${foodCount(g,k)} in stock</small></div>${speakBtn(COACH,l)}
      ${button('buy-food',cost+' zł',null,'soft costBtn','data-id="'+k+'" aria-label="Buy '+en(l)+'" '+(g.coins<cost?'disabled':''))}</div>`).join('')}</div>
    ${button('menu','Choose a recipe','cup','primary slim')}`);
}
function mealPanel(g){
  const e=g.evening,m=e.meal,d=DISHES[m.key],id=e.guest,name=id?CITIZENS[id].name:'';
  const picture=`<div class="platePhoto"><img data-art="${d.art}" alt="${en(d.label)}">
    <div><span>${sentence(COACH,d.label)}</span>${homeSound(COACH,d.label)}</div></div>`;
  if(e.step==='prepare'){
    const q=mealQuestion(g);
    return `${homeHeader(g,'Recipe · Step '+(m.index+1)+' of 3',en(d.label))}
      ${picture}${homeLine(COACH,q.line,m.hint)}
      <div class="prepChoices">${q.choices.map((label,i)=>button('food-answer',label,null,'choice','data-n="'+i+'" '+(m.wrong.includes(i)?'disabled':''))).join('')}</div>
      <div class="shiftFeedback"><small>${m.wrong.length?'Try again. Your ingredients are safe.':m.result||'Follow the instruction in Polish.'}</small>
      ${button('food-help',m.hint?'Hide help':'Help','light','quiet')}</div>`;
  }
  if(e.step==='serve'){
    const date=mealDateAllowed(g);
    return `${homeHeader(g,name+' · '+(g.pals[id]?'Friend only':status(g.friends[id])),'Dinner is ready')}
      ${picture}${homeLine(COACH,DINNER.serve)}
      <p>${e.resident?'You set two places in the home you share.':name+' hangs up a coat and joins you at the table.'}</p>
      ${planAnswer(g,'friendly',DINNER.talk,'share-food',date?'Just dinner':'Ask about the day')}
      ${date?planAnswer(g,'date',SEND.date,'share-food','Make it a date'):''}`;
  }
  return `${homeHeader(g,'Day '+g.day+' · Night',!id?'A quiet dinner':e.date?'A dinner date':m.favourite?name+'’s favourite':'Supper for two')}
    ${picture}
    <p>${id?m.detail:'You take a seat by the window. Across the courtyard another light turns on, then another.'}</p>
    ${m.room?homeLine(id,m.room.line):''}
    ${id?homeLine(id,m.reply):homeLine(COACH,KITCHEN.night)}
    <div class="nightActions"><small>${e.date?name+' · '+g.friends[id].dates+' dates together':id?'Supper with '+name:'Dinner for one'}</small>${bedtime(g)}</div>`;
}
function apartmentAction(act,el){
  const g=game,k=el.dataset.id,n=Number(el.dataset.n);
  switch(act){
    case 'flat':flatView();break;
    case 'furniture':flatView('decor',k);break;
    case 'buy-decor':if(buyDecor(g,k)){flatView('decor',k);chime(1);say(COACH,FURNITURE[k][0],false,true)}break;
    case 'toggle-decor':if(toggleDecor(g,k)){flatView('decor',k);chime()}break;
    case 'dresser':flatView('dress');break;
    case 'dress-home':if(atHome(g)&&looks(g.me)[n]){g.autoWear=false;g.wear=n;redraw(false);flatView('dress');chime()}break;
    case 'display':flatView('display');break;
    case 'hang':if(setDisplay(g,k)){flatView('display');chime()}break;
    case 'shared':flatView('shared');say(g.partner,DINNER.wall,false,true);break;
    case 'choose-print':if(choosePrint(g,k)){flatView('shared');chime(1);say(g.partner,DINNER[g.flat.wall.answer],false,true)}break;
    case 'recipe-evening':if(g.stage==='town'&&startEvening(g)){g.evening.selectedDish=k;toTown();recipeView(k)}break;
    case 'dinner-choice':g.evening?.selectedDish?recipeView(g.evening.selectedDish):menuView();break;
    case 'menu':menuView();break;
    case 'groceries':pantryView();break;
    case 'buy-food':if(buyGroceries(g,k)){storeGame();pantryView(k);chime();say(COACH,GROCERIES[k][0],false,true)}break;
    case 'recipe-card':recipeView(k);say(COACH,DISHES[k].label,false,true);break;
    case 'buy-batch':{
      const before=g.coins;
      if(buyGroceries(g,k,true)){storeGame();recipeView(k,before-g.coins);chime(1)}
      break;
    }
    case 'resident':if(inviteResident(g)){redraw(false);menuView();say(g.me,DINNER.together,false,true)}break;
    case 'begin-meal':if(beginMeal(g,k))toTown();break;
    case 'food-answer':{
      const ok=prepareFood(g,n);
      if(ok!==null){redraw(ok);chime(ok?1:3)}
      break;
    }
    case 'food-help':{
      const m=g.evening.meal;m.usedHint=true;m.hint=!m.hint;redraw(false);break;
    }
    case 'share-food':if(finishMeal(g,k)){toTown();chime(1)}break;
    default:return false;
  }
  return true;
}

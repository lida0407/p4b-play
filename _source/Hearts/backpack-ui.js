// Illustrated tiles share the café, florist and bakery art with solo shifts.
const BAG_ART={cake:'stock-bakery4',tea:'stock-cafe1',roses:'stock-florist0'};
const BAG_DRAWINGS={
  bottle:'<g transform="rotate(12 32 32)"><path fill="#d2f3ed" d="M24 10h16v6q8 6 8 11v26q0 6-7 6H23q-7 0-7-6V27q0-5 8-11z"/><path fill="#63bace" d="M17 29q9-5 15 0t15 0v24q0 5-6 5H23q-6 0-6-5z"/><rect x="22" y="4" width="20" height="9" rx="3" fill="#ec7963"/><path fill="#f3ffdc" d="M32 33q-13 16 0 17 13-1 0-17Z"/><path d="M22 30v14" stroke="#fdf1d5" stroke-width="3"/></g>',
  book:'<g transform="rotate(-13 32 32)"><path fill="#fff0bd" d="M12 9h40v47H12z"/><path fill="#70bcab" d="M12 6h40v41H15q-6 2-3 8V8z"/><path fill="#338b83" d="M12 6h8v41h-8z"/><path fill="#ffda82" d="m36 13 3 10 9 3-9 3-3 10-3-10-9-3 9-3z"/><path fill="#ed6961" d="M25 47v14l5-4 5 4V47z"/></g>',
  map:'<path fill="#ffdfa1" d="m4 14 18-7 20 7 18-7v43l-18 7-20-7-18 7z"/><path fill="#92c8a4" d="m5 15 16-6v15L5 36zm38 24 16-13v23l-16 6z"/><path fill="none" stroke="#54acbf" stroke-width="5" d="M6 48Q26 20 37 41"/><path d="M22 8v41M42 14v41" opacity=".4"/><path fill="#f37161" d="M41 43S16 17 41 11q23 3 0 32Z"/><circle fill="#fff4cc" cx="41" cy="22" r="5"/>',
  postcard:'<g transform="rotate(10 32 32)"><rect x="4" y="12" width="56" height="41" rx="3" fill="#ffe5ab"/><path fill="#9ad0ce" d="M9 17h21v30H9z"/><path fill="#ee8463" d="m9 35 6-7 4 5 6-13 5 10v17H9z"/><path fill="#bda3db" d="M45 17h10v11H45z"/><path d="M35 35h19m-19 6h15"/></g>',
  film:'<path fill="#635460" d="M26 26h34v27H26z"/><path fill="#f3bf85" d="M42 31h12v15H42z"/><rect x="14" y="5" width="16" height="9" rx="3" fill="#8d7e81"/><rect x="5" y="11" width="34" height="47" rx="6" fill="#ffbb4a"/><path fill="#e7684f" d="M6 28h32v16H6z"/><path d="M6 19h32M6 51h32"/>',
  honey:'<rect x="10" y="17" width="44" height="40" rx="10" fill="#f1a338"/><rect x="13" y="8" width="38" height="12" rx="3" fill="#ec7661"/><path fill="#ffe894" d="M11 22h42v8q-8 9-11 0-5-3-6 10-5 8-8 0l-2-9q-7 9-15 0z"/><path d="M18 42v6h6" fill="none" stroke="#fff1bc" stroke-width="4"/>',
  record:'<circle cx="32" cy="32" r="27" fill="#343049"/><path d="M13 32a19 19 0 0 1 19-19m19 19a19 19 0 0 1-19 19" fill="none" stroke="#a398be" stroke-width="4"/><circle cx="32" cy="32" r="12" fill="#ee7764"/><circle cx="32" cy="32" r="3" fill="#ffe9ae"/>',
  ink:'<path fill="#97d7e1" d="M11 28h26v6l7 6v17H4V40l7-6z"/><path fill="#735cb0" d="M5 43q12-6 24 0t14 0v13H5z"/><path fill="#f6af57" d="M10 22h28v8H10z"/><path fill="#fce2a8" d="M35 44Q31 10 59 4 60 39 35 44Z"/><path d="M27 53 53 15"/>',
  seeds:'<rect x="10" y="6" width="44" height="52" rx="4" fill="#ffd383"/><path d="M10 15h44M10 50h44M32 46V30"/><path fill="#67ab77" d="M32 40Q14 38 16 24q16 0 16 16Zm0-6q1-17 16-15-2 17-16 15Z"/>',
  goggles:'<path d="M7 34Q8 9 32 15q21-5 25 19" fill="none" stroke="#e56c6c" stroke-width="6"/><path fill="#84d2dd" stroke-width="4" d="M30 33C30 19 4 20 4 33s23 25 26 0h4c1 24 26 13 26 0s-26-14-26 0z"/><path stroke="#fff5c3" d="m11 34 7-5m23 5 7-5"/>',
  ribbon:'<path fill="#ec6865" d="M28 31 9 53l10-1 6 8 7-26 8 26 6-8 10 1-21-22Z"/><path fill="#ff9b94" d="M32 27C5-6 0 22 9 39l23-9 23 9C64 20 56-3 32 27Z"/><circle cx="32" cy="29" r="8" fill="#ffda85"/>',
  dinner:'<path fill="#efb855" d="M8 42a24 24 0 0 1 48 0zM4 42h56l-6 8H10z"/><circle fill="#fff0c1" cx="32" cy="13" r="5"/><path fill="none" stroke="#fff1c8" stroke-width="4" d="M16 35q2-7 9-10"/>',
  rings:'<g fill="none" stroke="#eba347" stroke-width="8"><circle cx="23" cy="35" r="16"/><circle cx="41" cy="35" r="16"/></g><path fill="#ffefb0" d="m41 24-11-12 5-6h12l5 6z"/><path fill="none" stroke="#fff4c4" d="M10 34q1-10 12-12m7 13q1 10 12 13"/>'
};
function bagArt(k){
  if(BAG_ART[k])return `<img data-art="${BAG_ART[k]}" alt="">`;
  return `<svg aria-hidden="true" viewBox="0 0 64 64" stroke="#623749" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${BAG_DRAWINGS[k]}</svg>`;
}
const bagData=(k,id='')=>'data-item="'+k+'" data-id="'+id+'"';
const bagTab=(id,k='')=>bagData(k,id);
const ERRAND_TITLES={
  postcard:'Mail a postcard',film:'Photograph the river',ink:'Label library shelves',
  cake:'Deliver a birthday cake',honey:'Stock the honey stall',tea:'Serve afternoon tea',
  dinner:'Cater a dinner for two',ribbon:'Wrap a parcel',roses:'Deliver a bouquet'
};
function bagBenefit(g,k){
  switch(k){
    case 'book':return g.bookDay===g.day?'Book hint used today. Try again tomorrow.':'Rule out a wrong answer once a day. Open your bag before answering a visit quiz.';
    case 'map':return g.mapDeliveryDay===g.day?'Free delivery used today. It returns tomorrow.':'Keep for one free delivery per day, starting with your next order.';
    case 'bottle':return 'Drink before task 1 at work for +2 zł per first-try task this shift.';
    case 'seeds':return 'Plant one packet. In two days the kitchen gets 3 tomatoes and 2 carrots.';
    case 'goggles':return 'Keep for an extra 3 zł on every pool lesson.';
    case 'record':return 'Keep for an extra 4 zł on every vinyl night. Requires a record player.';
    case 'rings':return 'Keep for the final dance. Wedding bands are optional for vows.';
    default:return ERRAND_TITLES[k]+' · +'+errandPay(k)+' zł · '+
      (errandDone(g)?'Next errand tomorrow.':'One delivery a day. No activity slot needed.')+
      (helpingItems.includes(k)?' '+TOGETHER[k][0]+' or have a night snack after an evening activity.':'');
  }
}
function bagHome(g){
  const pantry=Object.keys(GROCERIES).filter(k=>foodCount(g,k)>0);
  return `${nightInventory(g)}
    <div class="packPantry"><h3>Pantry</h3><p>${pantry.map(k=>sentence(COACH,GROCERIES[k][0])+' × '+foodCount(g,k)).join(' · ')||'Bread and butter are always free.'}</p>
    ${atHome(g)?button('menu','Kitchen','cup','soft'):''}</div>
    ${atHome(g)?'':'<small>Shop for groceries and evening activities on the map or at home before dinner.</small>'}`;
}
function bagDetail(g,k,shop){
  const [name,polish,,base,place]=GOODS[k],line=polish+'|'+name,qty=g.bag?.[k]||0;
  let actions='',note='';
  if(shop){
    const price=orderPrice(g,k),owned=k==='rings'&&qty;
    note=PLACES[place][0]+' · '+base+' zł'+(localStock(g,k)?' · In store':price>base?' + 1 zł delivery':' · Free delivery with map');
    actions=button('bag-order',owned?'Owned':g.coins<price?'Need '+(price-g.coins)+' zł more':'Buy · '+price+' zł',null,'primary slim',bagData(k)+(owned||g.coins<price?' disabled':''));
  }else if(bagOpen(g)&&k!=='rings'){
    const id=g.visit?.id;
    if(errandTask(g,k))actions+=button('bag-errand','Paid errand · +'+errandPay(k)+' zł','briefcase','primary slim',bagData(k));
    if(canPlant(g)&&k==='seeds')actions+=button('bag-plant','Plant 1 packet','leaf','primary slim',bagData(k));
    if(k==='seeds'&&g.day>YEAR_END-2)note='Too late to harvest this year.';
    if(helpingItems.includes(k)&&canHaveExtra(g))actions+=button('extra-menu','Night snack','cup','primary slim');
    if(k==='book'&&canReadBook(g))actions+=button('bag-book','Use hint','book','primary slim',bagData(k));
    if(k==='bottle'&&canDrink(g))actions+=button('bag-water','Drink','cup','primary slim',bagData(k));
    if(g.bagMoment?.day!==g.day)actions+=button('bag-use','Use with…','people','soft',bagData(k));
    else note+=' Shared an item today. Try again tomorrow.';
    if(canGive(g,id))actions+=button('give','Gift to '+CITIZENS[id].name,'gift','soft',bagData(k,id));
  }
  return `<div class="packDetail">
    <div class="packName"><div class="packArt">${bagArt(k)}</div>
      <div><h3>${name}</h3><strong lang="pl">${sentence(COACH,line)}</strong></div>${speakBtn(COACH,line)}</div>
    <p>${bagBenefit(g,k)}</p>
    ${note?'<small>'+note+'</small>':''}
    ${actions?'<div class="packActions">'+actions+'</div>':''}</div>`;
}

function inventory(tab='bag',selected='',message=''){
  const g=game,shop=tab==='shop',active=bagOpen(g);
  if(shop&&!active)return;
  const owned=BAG_ITEMS.filter(k=>g.bag?.[k]>0),list=shop?BAG_ITEMS:owned;
  const k=list.includes(selected)?selected:!shop&&canDrink(g)?'bottle':list[0];
  const tabs=[['bag','My bag'],...(active?[['shop','Shop']]:[]),['home','At home']];
  let content='';
  if(tab==='home')content=bagHome(g);
  else if(!k)content=`<div class="packEmpty">
      <img class="packMarket" data-art="${seasonalArt(g,'market')}" alt="">
      <img class="packWalker" data-art="${walkArt(g.me,playerWearFor(g))}" alt="">
      <h3>${CAST[g.me].name}’s bag is empty</h3>
      ${active?'<p>Order from the city shops. Your day stays open.</p>'+button('bag-view','Browse shops','next','primary slim',bagTab('shop')):''}</div>`;
  else content=bagDetail(g,k,shop)+
    `<div class="packGrid" aria-label="${shop?'Items to buy':'Your items'}">${list.map(item=>{
      const qty=g.bag?.[item]||0,price=orderPrice(g,item);
      return button('bag-view',bagArt(item)+'<span>'+GOODS[item][0]+'</span>'+
        (shop?'<small>'+(item==='rings'&&qty?'Owned':price+' zł')+'</small>':'')+
        (qty?'<b>×'+qty+'</b>':''),null,'packTile',bagTab(tab,item)+' aria-pressed="'+(k===item)+'"');
    }).join('')}</div>`;
  const m=g.bagMoment;
  modal('Backpack <small class="packCoins">'+g.coins+' zł</small>',`<div class="pack">
    <div class="packTabs">${tabs.map(([id,label])=>button('bag-view',label,null,'',bagTab(id,k||'')+' aria-pressed="'+(tab===id)+'"')).join('')}</div>
    ${message?'<div role="status" class="packReceipt">'+icon('check')+message+'</div>':''}
    ${g.harvestDay>g.day?'<div class="packReceipt">'+icon('leaf')+'Harvest · Day '+g.harvestDay+'</div>':
        g.lastHarvest===g.day?'<div class="packReceipt">'+icon('leaf')+'In the kitchen · 3 tomatoes and 2 carrots</div>':''}
    ${content}
    ${tab==='bag'&&m&&TOGETHER[m.k]&&CITIZENS[m.id]?'<small class="packLast">Day '+m.day+' · '+CITIZENS[m.id].name+' · '+GOODS[m.k][0]+' · '+bagDelta(m.delta)+'</small>':''}
    ${tab==='bag'&&active?'<small>Use one item with a friend per day for +1 or −1 heart. You can also give a gift after a visit lesson.</small>':''}
    ${tab!=='home'&&g.stage==='town'?button('work-board','Earn money at work','briefcase','quiet'):''}
    ${tab==='bag'&&g.stage==='visit'&&(itemsHere(g.visit.key).length||nightStore(g.visit.key).length)?button('shop','Shop here','gift','soft'):''}
    </div>`);
}
const bagDelta=delta=>(delta>0?'+1':'−1')+' heart';
function bagPeople(k){
  const g=game,ids=bagContacts(g);
  const rows=ids.map(id=>{
    const f=g.friends[id]||g.pals[id];
    return button('bag-pick',avatar(id)+'<span><b>'+CITIZENS[id].name+'</b><small>'+BAG_TASTES[id][1]+'</small></span>'+meter(f),'next','listRow',bagData(k,id));
  });
  modal('Use with whom?',`<p><b>${TOGETHER[k][0]}.</b> One item per day. Their tastes decide whether you gain or lose a heart.</p>
    ${ids.length?'<div class="stack packPeople">'+rows.join('')+'</div>':'<p>Complete a visit lesson to meet someone first. Your item stays in your bag.</p>'}
    ${button('bag-view','Back to bag','back','soft',bagTab('bag',k))}`);
}
function bagScene(k,id,delta=0){
  const [action,line]=TOGETHER[k],name=CITIZENS[id].name,taste=BAG_TASTES[id];
  const f=game.friends[id]||game.pals[id];
  modal(delta?name+' · '+bagDelta(delta):action+'?',`<div class="packScene">
    <div class="packPair">${avatar(game.me)}<div class="packArt">${bagArt(k)}</div>${avatar(id,delta>0?1:delta<0?6:0)}</div>
    <h3>${name} ${meter(f)}</h3>
    ${delta?'<p role="status">“'+taste[delta>0?2:3]+'”</p>':'<p>'+taste[1]+'</p>'}
    </div>${flash(COACH,line,delta?' · '+action:'')}
    ${delta?button('bag-view','Back to bag','pack','soft',bagTab('bag',k)):
      '<small>Spend 1 × '+GOODS[k][0]+' for +1 or −1 heart. Once a day. You can still give a gift and finish your activity.</small>'+
      button('bag-confirm','Use with '+name,'heart','primary slim',bagData(k,id))+
      button('bag-use','Choose someone else','back','quiet',bagData(k))}`);
}
function bagAction(act,k,id){
  const g=game;
  if(!g||!bagOpen(g)||!BAG_ITEMS.includes(k))return;
  if(act==='bag-order'){
    const cost=orderPrice(g,k);
    if(!orderItem(g,k))return;
    redraw(false);inventory('bag',k,GOODS[k][0]+' added · −'+cost+' zł');chime(1);
    say(COACH,GOODS[k][1]+'|'+GOODS[k][0],false,true);
    return;
  }
  if(!g.bag?.[k]||!TOGETHER[k])return;
  if(act==='bag-book'||act==='bag-water'){
    if(!(act==='bag-book'?k==='book'&&readBook(g):k==='bottle'&&drinkWater(g)))return;
    closeSheet();redraw(false);chime(1);
    notice(k==='book'?'One option ruled out. Your book stays in your bag.':'Water break · +2 zł for each first-try task this shift.');
    return;
  }
  if(g.bagMoment?.day===g.day)return;
  if(act==='bag-use')return bagPeople(k);
  if(act==='bag-pick'&&bagContacts(g).includes(id))return bagScene(k,id);
  if(act==='bag-confirm'&&useTogether(g,k,id)){
    const delta=g.bagMoment.delta;
    redraw(false);bagScene(k,id,delta);chime(delta>0?1:3);
  }
}

function showErrand(k,miss=false){
  const g=game,t=errandTask(g,k);
  if(!t)return;
  const line=t.line;
  const recipient=atRecipient(g,k)?activeDelivery(g):null;
  const choices=t.list.map((l,i)=>choiceWithWords('errand-answer',i,l,!!t.step,t.wrong.includes(i),COACH)).join('');
  modal('Paid errand · '+PLACES[t.place][0],`<div class="pack errand" data-item="${k}" data-day="${g.day}" data-step="${t.step}">
    ${recipient?'<div class="cityRow">'+avatar(recipient.who)+'<b>'+CITIZENS[recipient.who].name+' · '+PLACES[recipient.to][0]+'</b></div>':''}
    <div class="errandTicket"><div class="packArt">${bagArt(k)}</div>
      <div><b>${ERRAND_TITLES[k]}</b><small>−1 × ${GOODS[k][0]} · +${errandPay(k)} zł</small><small>Only spent on delivery. Free retries.</small></div></div>
    <div><b>${t.step+1}/2 · ${t.step?'Choose the Polish translation':'What does this mean?'}</b>
      <div class="errandPrompt">${t.step?'<strong>'+en(line)+'</strong>':'<strong lang="pl">'+sentence(COACH,line)+'</strong>'+speakBtn(COACH,line)+speakBtn(COACH,line,true)}</div>
    </div>
    ${miss?'<small role="status" class="try">Try again. Tap a word for help.</small>':''}
    <div class="multi">${choices}</div>
    ${button('bag-view','Back to bag','back','soft',bagTab('bag',k))}
  </div>`);
  if(!t.step&&!miss)say(COACH,line,false,true);
}
function submitErrand(el,n){
  const row=el.closest('.errand');
  if(!row||!sheet.contains(row))return;
  const {item:k,day,step}=row.dataset,t=errandTask(game,k);
  const ok=answerErrand(game,k,+day,+step,n);
  if(ok===null)return;
  if(!errandDone(game)){
    storeGame();showErrand(k,!ok);chime(ok?1:3);
    return;
  }
  redraw(false);
  modal('Delivered · +'+errandPay(k)+' zł',`<div class="pack">
    <div class="packReceipt" role="status">${icon('check')}−1 × ${GOODS[k][0]} · ${game.coins} zł</div>
    ${flash(COACH,t.line)}
    <small>Next errand tomorrow.</small>
    ${button('bag-view','Back to bag','pack','primary slim',bagTab('bag',k))}
  </div>`);
  chime(2);say(COACH,t.line,false,true);
}

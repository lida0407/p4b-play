// Item uses are distinct from the visitor's daily gift. Keep only the most
// recent choice per story. The existing bond score also handles neighbours.
const TOGETHER={
  book:['Read a page together',CITY_LINES.library[5]],
  bottle:['Take a water break',CITY_LINES.gym[4]],
  map:['Plot a walk through the city',CITY_LINES.park[0]],
  cake:['Split a slice of cake',CITY_LINES.bakery[3]],
  tea:['Brew tea for two',CITY_LINES.cafe[3]],
  postcard:['Write a postcard together',CITY_LINES.street[4]],
  film:['Take a portrait',CITY_LINES.river[3]],
  honey:['Taste honey on warm bread',CITY_LINES.bistro[4]],
  record:['Dance to a record',CITY_LINES.hall[4]],
  ink:['Write a line of poetry',CITY_LINES.library[2]],
  seeds:['Start a balcony garden',CITY_LINES.park[1]],
  goggles:['Race a length of the pool',CITY_LINES.pool[2]],
  ribbon:['Make matching bracelets',CITY_LINES.shop[4]],
  dinner:['Share a bistro meal',CITY_LINES.bistro[0]],
  roses:['Arrange a bouquet',CITY_LINES.florist[1]]
};
const BAG_ITEMS=[...Object.keys(TOGETHER),'rings'];
// Each person has several good matches. The clue is visible before committing.
const BAG_TASTES={
  alex:['film map postcard bottle goggles roses','Always looking for a new view or an excuse to get outside.',
    'Wait, stay there. This is exactly the light I was hoping for.','I kept looking out the window. We missed the golden hour.'],
  ola:['map postcard tea cake dinner film','Collects travel ideas and café treats between trains.',
    'Let’s do that again in Gdańsk. I know just the spot.','I was hoping for a little trip, even if it was only for tea.'],
  bruno:['honey cake tea dinner seeds book','Loves the bakery, quiet stories and growing ingredients.',
    'Gran and I used to do this on Sundays. I’d nearly forgotten.','Sorry, I’m worn out from the night shift. Something quieter next time?'],
  kasia:['record ribbon roses cake ink dinner','Likes music, poetry and little celebrations after a show.',
    'I can hear a new waltz in my head already!','My mind went straight back to rehearsal. I needed a celebration.'],
  leon:['ink book postcard map tea record','Writes poems on tram tickets and puts old records on after work.',
    'That’s going in my notebook. Under today’s date.','I was hoping we’d find a quiet corner and trade a few lines.'],
  maja:['seeds roses ribbon honey tea bottle','Grows herbs, arranges bouquets and makes her own garden tea.',
    'Come by the courtyard tomorrow. I’ll save you a place in the sun.','I kept thinking about the seedlings waiting on my windowsill.'],
  zofia:['postcard ink book tea cake roses','Misses handwritten letters and tea in the rose garden.',
    'You’ve made an old postmistress feel remembered.','A few words in your own handwriting would have meant more to me.'],
  iga:['book ink postcard seeds tea ribbon','Makes bookmarks and reads about forests over a cup of tea.',
    'I’ll have to tell the reading circle about this.','I think I’d rather get back to my little library.'],
  franek:['goggles bottle map film postcard dinner','Trains in the pool and takes photos on long river walks.',
    'You know what? I’d make time for that even on training days.','I wanted to stretch my legs down by the water.'],
  bolek:['honey seeds ribbon ink cake bottle','Builds things by hand and likes a sweet workshop break.',
    'That hit the spot. My little tram can wait another minute.','I’m itching to get back to making things with my paws.'],
  ewa:['film record postcard book dinner cake','Collects old films, soundtracks and stories. Loves a meal after a screening.',
    'That felt like the last scene of a very good film.','I think we like different kinds of stories.'],
  tadek:['ribbon roses film ink tea map','Sketches outfits, styles portraits and looks for patterns around town.',
    'You’ve just given me an idea for the scarf!','I was hoping for a bit of colour and a new design.']
};
const bagOpen=g=>!['ball','ending'].includes(g.stage);
const mapReady=g=>g.bag?.map>0&&g.mapDeliveryDay!==g.day;
const localStock=(g,k)=>g.stage==='visit'&&g.visit?.key===GOODS[k][4];
const orderPrice=(g,k)=>GOODS[k][3]+(localStock(g,k)||mapReady(g)?0:1);
function orderItem(g,k){
  if(!bagOpen(g)||!BAG_ITEMS.includes(k))return false;
  const free=!localStock(g,k)&&mapReady(g);
  if(!purchaseGoods(g,k,orderPrice(g,k)))return false;
  if(free)g.mapDeliveryDay=g.day;
  return true;
}
function bagContacts(g){
  const met=new Set(loggedActivities(g).map(a=>a.id));
  if(g.visit?.done)met.add(g.visit.id);
  if(g.evening?.daytime)met.add(g.evening.daytime.id);
  if(g.evening?.guest)met.add(g.evening.guest);
  if(g.bagMoment)met.add(g.bagMoment.id);
  return Object.keys(BAG_TASTES).filter(id=>{
    const f=g.friends[id]||g.pals[id];
    return id!==g.me&&f&&(met.has(id)||f.n||f.last||f.festivals||f.lastChat||f.gift);
  });
}
function useTogether(g,k,id){
  if(!bagOpen(g)||!Object.hasOwn(TOGETHER,k)||g.bagMoment?.day===g.day||
    !bagContacts(g).includes(id)||!takeGood(g,k))return false;
  const f=g.friends[id]||g.pals[id],delta=BAG_TASTES[id][0].split(' ').includes(k)?1:-1;
  f.heartChange=(f.heartChange||0)+delta;
  g.bagMoment={id,k,day:g.day,delta};
  learn(g,COACH,TOGETHER[k][1]);
  return true;
}
function canReadBook(g){
  return g.bag?.book>0&&g.stage==='visit'&&!g.visit.done&&!g.visit.wrong.length&&g.bookDay!==g.day&&
    drill(g).list.length>=3&&g.visit.bookHint==null;
}
function readBook(g){
  if(!canReadBook(g))return false;
  const d=drill(g);
  g.visit.bookHint=shuffle(d.list.map((_,i)=>i),g.seed+g.day).find(i=>d.list[i]!==d.answer);
  g.visit.usedHint=true;g.bookDay=g.day;
  return true;
}
function canDrink(g){
  return g.bag?.bottle>0&&g.stage==='work'&&!g.shift.task&&!g.shift.done&&!g.shift.wrong.length&&!g.shift.water;
}
function drinkWater(g){
  if(!canDrink(g)||!takeGood(g,'bottle'))return false;
  g.shift.water=true;return true;
}

// The delivery pays the shelf price plus a fee. The one daily payout is
// independent of friendship, daytime slots and the daily shared item.
const ERRANDS={
  postcard:'street',film:'river',ink:'library',cake:'bakery',honey:'market',
  tea:'cafe',dinner:'bistro',ribbon:'shop',roses:'florist'
};
const errandPay=k=>GOODS[k][3]+5;
const errandDone=g=>g.errands?.day===g.day&&!!g.errands.paid;
function errandTask(g,k){
  if(!Object.hasOwn(ERRANDS,k)||!bagOpen(g)||!(g.bag?.[k]>0)||errandDone(g))return null;
  const state=g.errands?.day===g.day?g.errands.tasks?.[k]:null;
  const step=state?.step===1?1:0,wrong=Array.isArray(state?.wrong)?state.wrong:[];
  const place=ERRANDS[k],bank=CITY_LINES[place],seed=drawSeed(g,'errand-'+k+'-'+g.day);
  const line=shuffle(bank,seed)[step],list=alternatives(line,seed+step,bank);
  return {place,step,wrong,line,list,answer:list.indexOf(line)};
}
function answerErrand(g,k,day,step,n){
  const task=errandTask(g,k);
  if(!task||g.day!==day||task.step!==step||![0,1,2].includes(n)||task.wrong.includes(n))return null;
  const ok=task.answer===n;
  if(ok&&step===1&&!takeGood(g,k))return null;
  if(g.errands?.day!==day)g.errands={day,tasks:{}};
  const e=g.errands;
  (e.tasks??={})[k]={step,wrong:task.wrong};
  recallRecord(g,learn(g,COACH,task.line),ok,task.wrong.length>0,task.place);
  if(!ok)e.tasks[k].wrong.push(n);
  else if(step===0)e.tasks[k]={step:1,wrong:[]};
  else{
    e.paid=k;e.tasks={};
    g.coins+=errandPay(k);
  }
  return ok;
}
const canPlant=g=>bagOpen(g)&&g.bag?.seeds>0&&g.day<=YEAR_END-2&&!(g.harvestDay>g.day);
function plantSeeds(g){
  if(!canPlant(g)||!takeGood(g,'seeds'))return false;
  g.harvestDay=g.day+2;
  return true;
}
function harvestGarden(g){
  if(g.harvestDay!==g.day)return;
  const a=apartment(g);
  for(const [k,n] of [['tomato',3],['carrot',2]]){
    a.stock[k]=foodCount(g,k)+n;
    learn(g,COACH,GROCERIES[k][0]);
  }
  delete g.harvestDay;
  g.lastHarvest=g.day;
}

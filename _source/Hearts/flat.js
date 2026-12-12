// A character's own purchases and routines travel with that browser slot.
function apartment(g){
  return g.flat??={owned:{},hidden:{},stock:{},display:null,wall:null,foodSpent:0,decorSpent:0,cooked:{}};
}
const atHome=g=>g.stage==='town'||(g.stage==='evening'&&g.evening?.step==='home');
const housemate=g=>g.partner&&g.friends[g.partner]?.home?g.partner:null;
const onShow=(g,k)=>!!(g.flat?.owned[k]&&!g.flat.hidden[k]);
const foodCount=(g,k)=>g.flat?.stock[k]||0;
function buyDecor(g,k){
  if(!Object.hasOwn(FURNITURE,k)||g.flat?.owned[k])return false;
  if(!atHome(g)&&!(g.stage==='visit'&&nightStore(g.visit.key).includes(k)))return false;
  const [line,price]=FURNITURE[k];
  if(g.coins<price)return false;
  const a=apartment(g);
  g.coins-=price;a.decorSpent+=price;a.owned[k]=g.day;a.last=k;
  learn(g,COACH,line);return true;
}
function toggleDecor(g,k){
  if(!atHome(g)||!Object.hasOwn(FURNITURE,k)||!g.flat?.owned[k])return false;
  const a=g.flat;
  a.hidden[k]=!a.hidden[k];if(!a.hidden[k])a.last=k;
  return true;
}
function displayOptions(g){
  const items=[
    {key:'city',art:'warsaw',caption:'Warsaw at dusk'},
    ...Object.entries(g.certificates||{}).map(([k,day])=>({key:'job-'+k,caption:JOBS[k].title+' · Day '+day,art:'application'})),
    ...Object.keys(GOODS).filter(k=>g.bag[k]>0).map(k=>({key:'gift-'+k,caption:GOODS[k][0],art:'parcel'}))
  ];
  for(const [key,a] of Object.entries(g.festivals||{})){
    items.push({key:'event-'+key,art:festivalPhoto(key),caption:FESTIVALS[key].title+' · Day '+a.day,day:a.day});
  }
  for(const [id,h] of Object.entries(g.threads||{})){
    for(const p of h.history)items.push({key:'photo-'+p.day,art:p.photo,caption:CITIZENS[id].name+' · '+p.title+' · Day '+p.day,day:p.day});
  }
  return items.sort((a,b)=>(b.day||0)-(a.day||0));
}
function setDisplay(g,key){
  if(!atHome(g))return false;
  const item=key==='empty'?null:displayOptions(g).find(p=>p.key===key);
  if(item===undefined)return false;
  apartment(g).display=item;return true;
}
function choosePrint(g,key){
  const id=housemate(g);
  if(!atHome(g)||!id||!['park','river'].includes(key))return false;
  const preferred=['ola','leon','alex'].includes(id)?'river':'park';
  apartment(g).wall={key,id,day:g.day,answer:preferred===key?'approve':'other'};
  learn(g,id,DINNER.wall);learn(g,g.me,DINNER[key]);learn(g,id,DINNER[g.flat.wall.answer]);
  return true;
}
function missingFood(g,key){
  const need={};
  for(const [k,n] of Object.entries(DISHES[key].needs)){
    const missing=n-foodCount(g,k);
    if(missing>0)need[k]=missing;
  }
  return need;
}
const groceryCost=basket=>Object.entries(basket).reduce((sum,[k,n])=>sum+GROCERIES[k][1]*n,0);
function buyGroceries(g,key,batch=false){
  if(!atHome(g)||!Object.hasOwn(batch?DISHES:GROCERIES,key))return false;
  const basket=batch?missingFood(g,key):{[key]:1},price=groceryCost(basket);
  if(!price||g.coins<price)return false;
  const a=apartment(g);
  g.coins-=price;a.foodSpent+=price;
  for(const [k,n] of Object.entries(basket)){
    a.stock[k]=foodCount(g,k)+n;learn(g,COACH,GROCERIES[k][0]);
  }
  return true;
}
const supperGuest=e=>e?.resident&&!e?.relax||['supper','formalSupper'].includes(e?.reply);
function inviteResident(g){
  const e=g.evening,id=housemate(g);
  if(g.stage!=='evening'||e.step!=='home'||!id||e.guest||e.reply)return false;
  e.guest=id;e.resident=true;learn(g,g.me,DINNER.together);
  return true;
}
function reaction(g,id){
  const a=g.flat;
  if(!id||!a)return null;
  const fav=TASTE[id][1];
  if(onShow(g,fav))return {line:TASTE[id][2],text:CITIZENS[id].name+' makes a beeline for the '+en(FURNITURE[fav][0])+'.'};
  if(a.display?.key.startsWith('gift-'))return {line:DINNER.good,text:'You tell '+CITIZENS[id].name+' where you found the '+a.display.caption.toLowerCase()+' on display.'};
  if(a.display?.key.startsWith('job-'))return {line:DINNER.newRoom,text:'Your certificate starts a conversation about your first shift.'};
  if(a.display||a.wall)return {line:DINNER.photo,text:'You linger by the photograph in the living room.'};
  const item=onShow(g,a.last)?a.last:Object.keys(a.owned).find(k=>onShow(g,k));
  if(item)return {line:DINNER.newRoom,text:CITIZENS[id].name+' notices the '+en(FURNITURE[item][0])+' straight away.'};
  return null;
}
function canMakeMeal(g){
  const e=g.evening;
  return g.stage==='evening'&&e.step==='home'&&(!e.guest||e.stay||supperGuest(e));
}
function beginMeal(g,key){
  if(!canMakeMeal(g)||!Object.hasOwn(DISHES,key)||groceryCost(missingFood(g,key)))return false;
  const d=DISHES[key],a=apartment(g),e=g.evening;
  for(const [k,n] of Object.entries(d.needs))a.stock[k]-=n;
  e.meal={key,index:0,wrong:[],mistakes:0};
  e.step='prepare';
  learn(g,COACH,d.label);learn(g,COACH,d.steps[0][0]);
  return true;
}
function mealQuestion(g){
  const m=g.evening.meal,row=DISHES[m.key].steps[m.index];
  const order=shuffle([1,2,3],g.seed+g.day*59+m.index*267);
  return {line:row[0],choices:order.map(i=>row[i]),answer:order.indexOf(1)};
}
function prepareFood(g,n){
  const e=g.evening,m=e?.meal;
  if(g.stage!=='evening'||e.step!=='prepare'||![0,1,2].includes(n)||m.wrong.includes(n))return null;
  const t=mealQuestion(g),ok=t.answer===n;
  m.result=recallRecord(g,learn(g,COACH,t.line),ok,m.usedHint||m.wrong.length,'kitchen');
  if(!ok){m.mistakes++;m.wrong.push(n);return false}
  m.index++;m.wrong=[];m.hint=false;m.usedHint=false;
  if(m.index<3)learn(g,COACH,mealQuestion(g).line);
  else{
    e.step='serve';learn(g,COACH,DINNER.serve);
    if(!e.guest)finishMeal(g,'solo');
  }
  return true;
}
function mealDateAllowed(g){
  const e=g.evening,id=e?.guest;
  return !!(g.stage==='evening'&&e.step==='serve'&&g.friends[id]?.dating&&openHeart(g,id)&&!e.dated);
}
function finishMeal(g,choice){
  const e=g.evening,id=e?.guest,m=e?.meal;
  if(g.stage!=='evening'||e.step!=='serve'||!m||m.index!==3)return false;
  if(!id?choice!=='solo':choice!=='friendly'&&!(choice==='date'&&mealDateAllowed(g)))return false;
  const d=DISHES[m.key],a=apartment(g);
  a.cooked[m.key]=(a.cooked[m.key]||0)+1;
  e.date=choice==='date';e.step='done';
  if(!id){learn(g,COACH,KITCHEN.night);return true}
  const name=CITIZENS[id].name,f=g.friends[id],favourite=TASTE[id][0]===m.key;
  m.line=e.date?SEND.date:DINNER.talk;m.reply=favourite?TASTE[id][3]:d.thanks;
  m.room=reaction(g,id);m.favourite=favourite;
  m.detail=(m.room?m.room.text+' ':'')+(favourite?'By the last bite, you’re writing down the recipe for '+name+' on the back of a receipt.':
    'Together you clear the table as the last tram rattles past.');
  if(e.date)m.detail+=' You leave the dishes to soak and dance by the window.';
  learn(g,g.me,m.line);learn(g,id,m.reply);
  if(m.room)learn(g,id,m.room.line);
  if(f){
    f.last=g.day;if(e.date)f.dates++;
    f.history.push({day:g.day,homeVisit:true,title:en(d.label)+(e.date?' · Date':' · Supper'),line:m.line,reply:m.reply,detail:m.detail});
  }else g.pals[id].last=g.day;
  return true;
}

// Character design, not health data. Widths are drawing coordinates only.
// Baseline frame, shoulder radius, waist radius, coat, fur, ear style.
const FRAMES={
  alex:  ['Lean',     23,18,'#267777','#e98943','fox'],
  ola:   ['Petite',   21,17,'#b74558','#df975b','cat'],
  bruno: ['Broad',    29,26,'#865038','#ae704b','bear'],
  kasia: ['Slender',  22,16,'#805598','#e3cfc5','rabbit'],
  leon:  ['Tall',     24,19,'#385888','#494356','cat'],
  maja:  ['Willowy',  21,18,'#417658','#c48454','deer'],
  zofia: ['Soft',     22,23,'#8b536d','#aaa2aa','cat'],
  iga:   ['Petite',   20,17,'#825086','#ce7044','squirrel'],
  franek:['Athletic', 27,19,'#27758b','#95614d','otter'],
  bolek: ['Stocky',   27,25,'#99632a','#946040','beaver'],
  ewa:   ['Round',    24,24,'#675087','#a56c4f','owl'],
  tadek: ['Compact',  23,21,'#456852','#cb8954','spaniel']
};
const HABIT_DAYS=14;
const helpingItems=['cake','honey'];
const helpingLine=(g,key)=>key==='seconds'?DISHES[g.evening.meal.key].label:GOODS[key][1]+'|'+GOODS[key][0];
function canHaveExtra(g){
  return g.stage==='evening'&&g.evening.step==='done'&&!g.evening.helping;
}
function guestJoins(g,key){
  const e=g.evening,id=e.guest;
  if(!id)return false;
  return key==='seconds'?TASTE[id]?.[0]===e.meal?.key:!!BAG_TASTES[id]?.[0].split(' ').includes(key);
}
function haveExtra(g,key){
  if(!canHaveExtra(g))return false;
  const e=g.evening;
  if(key==='seconds'){
    if(e.meal?.index!==3||!Object.hasOwn(DISHES,e.meal.key))return false;
  }else if(!helpingItems.includes(key)||!takeGood(g,key))return false;
  e.helping=key;
  if(guestJoins(g,key))e.joined=true;
  learn(g,COACH,helpingLine(g,key));
  return true;
}
// Read existing dates and companions directly from the diary, including both
// weekend slots. Today's actions preview what will be recorded at bedtime.
function habitWindow(g,id){
  const self=id===g.me,days=[];
  for(let day=Math.max(1,g.day-HABIT_DAYS+1);day<=g.day;day++){
    const d=g.diary[day-1];
    let entries=dayActivities(d),e=d?.evening;
    if(day===g.day&&!d&&!['ending','ball'].includes(g.stage)){
      e=g.evening;
      const visit=g.visit?.done?{place:g.visit.key,id:g.visit.id}:null;
      entries=[g.morning,e?.daytime||visit];
    }
    const active=entries.some(a=>a&&!a.festival&&['gym','pool'].includes(a.place)&&(self||a.id===id));
    const together=self||(e?.guest===id&&e.joined===true);
    const extra=!!(together&&(e?.helping==='seconds'||helpingItems.includes(e?.helping)));
    days.push({day,active,extra});
  }
  return days;
}
function buildProfile(g,id){
  const days=habitWindow(g,id),frame=FRAMES[id],extras=days.filter(d=>d.extra).length,active=days.filter(d=>d.active).length;
  const size=Number(extras>=3)+Number(extras>=6),tone=Number(active>=3)+Number(active>=6);
  return {days,extras,active,size,tone,base:frame[0],shape:[frame[0],'Fuller','Rounder'][size],
    strength:['Everyday','Toned','Muscular'][tone]};
}

// The first column is the shelf label. The second keeps the form used after
// the verb. Paired orders are voiced as complete sentences.
const JOBS={
  cafe:{title:'Barista',action:['Przygotuj','Prepare'],pair:['Podaj','Serve'],attire:1,
    stock:[
      ['kawa','kawę','coffee'],['herbata','herbatę','tea'],['woda','wodę','water'],
      ['sok','sok','juice'],['mleko','mleko','milk'],['kakao','kakao','hot cocoa']
    ]},
  bakery:{title:'Bakery assistant',action:['Zapakuj','Pack'],pair:['Odłóż','Set aside'],attire:1,
    stock:[
      ['chleb','chleb','a loaf of bread'],['bułka','bułkę','a bread roll'],['pączek','pączek','a jam doughnut'],
      ['rogalik','rogalik','a croissant'],['ciasto','ciasto','a slice of cake'],['ciastko','ciastko','a cookie']
    ]},
  florist:{title:'Florist',action:['Wybierz','Choose'],pair:['Połącz','Combine'],attire:1,
    stock:[
      ['róże','róże','roses'],['tulipany','tulipany','tulips'],['słonecznik','słonecznik','a sunflower'],
      ['lilia','lilię','a lily'],['lawenda','lawendę','lavender'],['stokrotki','stokrotki','daisies']
    ]},
  market:{title:'Market packer',action:['Zważ','Weigh'],pair:['Zapakuj','Pack'],attire:5,
    stock:[
      ['jabłko','jabłko','an apple'],['banan','banana','a banana'],['marchewka','marchewkę','a carrot'],
      ['gruszka','gruszkę','a pear'],['pomidor','pomidora','a tomato'],['cytryna','cytrynę','a lemon']
    ]}
};
const JOB_IDS=Object.keys(JOBS);
const LABEL_REQUEST='Wybierz właściwą etykietę.|Choose the right label.';
const CASH_AMOUNTS=[
  [2,'dwa złote'],[3,'trzy złote'],[4,'cztery złote'],[5,'pięć złotych'],[6,'sześć złotych'],
  [7,'siedem złotych'],[8,'osiem złotych'],[9,'dziewięć złotych'],[10,'dziesięć złotych'],
  [11,'jedenaście złotych'],[12,'dwanaście złotych'],[15,'piętnaście złotych'],[20,'dwadzieścia złotych'],
  [22,'dwadzieścia dwa złote'],[25,'dwadzieścia pięć złotych'],[30,'trzydzieści złotych'],
  [40,'czterdzieści złotych'],[50,'pięćdziesiąt złotych']
];
const priceLine=i=>'Razem '+CASH_AMOUNTS[i][1]+'.|Total · '+CASH_AMOUNTS[i][0]+' zł';
const labelLine=(job,i)=>job.stock[i][0]+'|'+job.stock[i][2];
function stockOrder(job,i,double=false){
  const [pl,en]=double?job.pair:job.action,a=job.stock[i],b=job.stock[(i+1)%6];
  return pl+' '+a[1]+(double?' i '+b[1]:'')+'.|'+en+' '+a[2]+(double?' and '+b[2]:'')+'.';
}
const WORK_LINES=[LABEL_REQUEST,...CASH_AMOUNTS.map((_,i)=>priceLine(i)),
  ...Object.values(JOBS).flatMap(job=>job.stock.flatMap((_,i)=>[labelLine(job,i),stockOrder(job,i),stockOrder(job,i,true)]))];

// Shift statistics are derived from the existing day-by-day journal so that
// older saves work immediately and completing a day is the only way to rank up.
const PAY_GRADES=[
  {name:'Trainee',after:0,pay:12},
  {name:'Regular',after:3,pay:15},
  {name:'Specialist',after:8,pay:18}
];
const DUTIES=['Pick the item','Label the product','Fill the order','Check the total'];
function jobStats(g,key){
  const entries=loggedActivities(g).filter(d=>d.job===key);
  const count=entries.length;
  const level=count>=8?2:count>=3?1:0;
  return {count,level,grade:PAY_GRADES[level],next:PAY_GRADES[level+1],earnings:entries.reduce((sum,d)=>sum+d.wage,0)};
}
function startShift(g,key){
  if(g.stage!=='town'||!JOB_IDS.includes(key))return false;
  const stats=jobStats(g,key);
  g.stage='work';g.pos=VENUES.indexOf(key);
  g.shift={key,number:stats.count+1,level:stats.level,task:0,correct:[],wrong:[],report:[],hint:false,wage:0};
  learn(g,COACH,PLACE_WORDS[g.pos]);
  saveInstruction(g);
  return true;
}
function shiftTask(g){
  const s=g.shift,{key,task,number,level}=s,job=JOBS[key];
  const seed=g.seed+JOB_IDS.indexOf(key)*5519;
  // Each set of six shifts cycles through every product, even with days off.
  const deck=shuffle([0,1,2,3,4,5],seed+Math.floor((number-1)/6)*971);
  const pos=(number-1)%6;
  const orderSeed=seed+number*673+task*2647;
  const goods=(targets,count)=>{
    const extras=shuffle(deck.filter(i=>!targets.includes(i)),orderSeed+7).slice(0,count-targets.length);
    return shuffle(targets.concat(extras),orderSeed);
  };
  if(task===3){
    const tier=shuffle(Array.from({length:6},(_,i)=>i),seed+11+Math.floor((number-1)/6)*321);
    const i=tier[pos]+(level===2?12:level===1?6:0);
    const others=shuffle(CASH_AMOUNTS.map((_,j)=>j).filter(j=>j!==i&&Math.abs(i-j)<=5),orderSeed+21).slice(0,2);
    return {line:priceLine(i),targets:[i],options:shuffle([i,...others],orderSeed)};
  }
  if(task===1){
    const i=deck[(pos+3)%6];
    return {line:LABEL_REQUEST,targets:[i],options:goods([i],3),product:i};
  }
  const i=deck[(pos+(task===2?1:0))%6];
  const targets=task===2?[i,(i+1)%6]:[i];
  return {line:stockOrder(job,i,task===2),targets,options:goods(targets,task===2?4:3)};
}
function saveInstruction(g){
  const t=shiftTask(g),s=g.shift;
  learn(g,COACH,t.line);
  if(s.task===1)learn(g,COACH,labelLine(JOBS[s.key],t.product));
}
function tryWork(g,index){
  const s=g.shift;
  if(g.stage!=='work'||!s||s.wage||s.done||s.wrong.includes(index)||s.correct.includes(index))return null;
  const t=shiftTask(g);
  if(!t.options.includes(index))return null;
  const studied=learn(g,COACH,s.task===1?labelLine(JOBS[s.key],t.product):t.line);
  if(!t.targets.includes(index)){
    s.wrong.push(index);recallRecord(g,studied,false,false,s.key);return false;
  }
  s.correct.push(index);
  if(s.correct.length===t.targets.length){
    const clean=!s.wrong.length;
    s.learning=recallRecord(g,studied,true,!clean||s.usedHint||s.hint,s.key);
    if(s.task!==3)for(const i of t.targets)learn(g,COACH,labelLine(JOBS[s.key],i));
    s.done=true;
    s.report.push({line:t.line,product:t.product,clean});
  }
  return true;
}
function nextDuty(g){
  const s=g.shift;
  if(g.stage!=='work'||!s?.done||s.wage)return false;
  if(s.task===3){
    s.wage=PAY_GRADES[s.level].pay+s.report.filter(t=>t.clean).length*(s.water?3:1);
    g.coins+=s.wage;
    delete s.learning;delete s.usedHint;
  }else{
    s.task++;
    s.done=false;s.correct=[];s.wrong=[];s.hint=false;s.usedHint=false;s.learning=null;
    saveInstruction(g);
  }
  return true;
}
function workLog(g){
  const s=g.shift;
  return {job:s.key,place:s.key,wage:s.wage,...(s.till?.tip?{tip:s.till.tip}:{}),...(s.special?.paid?{special:s.special.paid}:{}),clean:s.report.filter(t=>t.clean).length};
}

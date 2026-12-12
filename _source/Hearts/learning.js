// A day is the unit of spacing. A hint never changes wages, dates or gifts.
// Existing slots retain their rank and the original words and phrases.
const SPACING=[1,3,7,14];
function studies(g){
  if(!g.study){
    g.study={topics:{},weeks:{},daily:null,exercise:null};
    for(const t of g.lessons)noteExposure(g,t.line,t.day);
  }
  return g.study;
}
const pathFor=k=>LESSONS.find(x=>x.key===k);
const dayWeek=g=>Math.ceil(g.day/7);
function pathItem(g,key,day=g.day){
  const book=studies(g).topics;
  return book[key]??={key,day,rank:0,seen:0,misses:0};
}
const topicsByLine=new Map(LESSONS.flatMap(t=>t.lines.map(line=>[pl(line).toLowerCase(),t])));
const drinks=LESSONS.filter(l=>l.w===1);
function linkedTopic(line){
  if(!line)return null;
  if(!topicsByLine.has(line)){
    const raw=pl(line).toLowerCase();
    const parts=raw.split(/[^\p{L}]+/u);
    topicsByLine.set(line,topicsByLine.get(raw)||drinks.find(l=>parts.includes(l.key))||null);
  }
  return topicsByLine.get(line);
}
function noteExposure(g,line,day=g.day){
  const l=linkedTopic(line);
  if(l){
    const t=pathItem(g,l.key,day);
    if(t.side===undefined)t.side=pl(l.lines[1])===pl(line)?1:0;
  }
}
function recallRecord(g,t,correct,help,place,link=true){
  if(!t)return;
  const p=t.memory??={due:t.day+1,level:0,hits:0,helped:0,recalls:0,transfer:0,places:[]};
  const day=g.day,week=studies(g).weeks;
  const w=week[dayWeek(g)]??={hits:0,helped:0,recalls:0,transfer:0,misses:0};
  let result='';
  if(!correct){
    p.due=day+1;p.lastMiss=day;
    if(link){mark(t,false);w.misses++}
    result='Try again';
  }else if(help){
    p.due=day+1;p.helped++;p.lastHelp=day;
    if(link){w.helped++;t.seen++}
    result='With help';
  }else{
    if(link)w.hits++;
    p.hits++;
    const fresh=p.lastHit!==day&&p.lastMiss!==day&&p.lastHelp!==day;
    const recalled=day>=p.due&&fresh;
    const changed=place&&place!=='practice'&&p.places.some(x=>x!=='practice')&&!p.places.includes(place);
    if(fresh){
      if(link)mark(t,true);
      if(recalled){
        p.level=Math.min(4,p.level+1);p.recalls++;
        if(link)w.recalls++;
        if(changed){p.transfer++;if(link)w.transfer++}
      }
      p.due=day+SPACING[Math.min(3,p.level)];
      p.lastHit=day;
      if(place&&!p.places.includes(place))p.places.push(place);
    }
    result=recalled?(changed?'New setting':'Recalled later'):fresh?'Independent':'Extra practice';
  }
  p.last=day;p.result=result;
  if(link&&t.line&&t.id!=='word'){
    const l=linkedTopic(t.line);
    if(l){
      const topic=pathItem(g,l.key,t.day);
      const side=l.lines.findIndex(x=>pl(x)===pl(t.line));
      if(side>=0){
        topic.side=side;
        if(correct)topic.done=(topic.done||0)|(1<<side);
      }
      const linked=recallRecord(g,topic,correct,help,place,false);
      if(['Recalled later','New setting'].includes(linked)&&!['Recalled later','New setting'].includes(result)){
        w.recalls++;if(linked==='New setting')w.transfer++;
        result=linked;
      }else if(linked==='New setting'&&result==='Recalled later'){w.transfer++;result=linked}
    }
  }
  return result;
}
function recallLabel(t){
  const m=t.memory;
  if(!m)return t.rank?'Earlier practice · '+t.rank+'/3':'New';
  if(m.lastMiss===m.last||m.lastHelp===m.last)return m.lastHelp===m.last?'With help':'Try again';
  if(m.level===4)return 'Mastered';
  if(m.transfer)return 'New setting';
  if(m.recalls)return 'Recalled later';
  return m.hits?'Independent':'New';
}
function dueList(g){
  const s=studies(g);
  const items=[];
  function add(t,key,kind,weight){
    const m=t.memory,due=m?.due??t.day+1;
    if(!Number.isFinite(due)||due>g.day)return;
    const difficult=m&&(m.last===m.lastMiss||m.last===m.lastHelp);
    const priority=g.day-due+(difficult?20:0)+weight;
    items.push({key,kind,priority,due});
  }
  for(const t of Object.values(s.topics))if(pathFor(t.key))add(t,t.key,'topic',7);
  for(const t of g.savedWords||[])add(t,t.key,'word',6);
  for(const t of g.lessons)if(!linkedTopic(t.line))add(t,pl(t.line),'phrase',0);
  return items.sort((a,b)=>b.priority-a.priority||a.due-b.due);
}
function dailyCount(g){
  const d=g.study?.daily;
  return d?.day===g.day?d.cards.length-d.i:Math.min(5,dueList(g).length);
}
function questionItem(g,c){
  if(c.kind==='topic')return pathItem(g,c.key);
  if(c.kind==='word')return g.savedWords?.find(x=>x.key===c.key);
  return g.lessons.find(t=>pl(t.line)===c.key);
}
function studyCard(g,item,side,build=false){
  const t=questionItem(g,item);
  const l=item.kind==='topic'?pathFor(item.key):null;
  const i=side??(t.side===1?0:1);
  const line=l?l.lines[i]:t.line;
  const options=l?COURSES[l.w].items.map(a=>a[1+i]):[];
  const context=l?COURSES[l.w].places[i]:'practice';
  const askBuild=(build||(!l&&item.kind==='phrase'&&t.memory?.level===2))&&pl(line).split(' ').length>1;
  const kind=askBuild?'build':l&&l.image!==undefined?'picture':l?.w===2?'price':
    item.kind==='word'&&t.memory?.level%2?'reverse':(t.seen+g.day)%2?'listen':'meaning';
  const seed=g.seed+g.day*47+line.length*127;
  const chunks=pl(line).split(' ');
  const order=shuffle(chunks.map((_,j)=>j),seed);
  if(order.length>1&&order.every((n,j)=>j===n))order.push(order.shift());
  const pictures=kind==='picture'?shuffle([l.image,...shuffle([0,1,2,3,4,5].filter(n=>n!==l.image),seed).slice(0,2)],seed+51):[];
  return {kind,key:item.key,source:item.kind,line,side:i,context,options,seed,order,pictures,who:l?COACH:t.id,wrong:[],built:[],hint:false};
}
function makeSession(g,key=null,side=0,hard=false){
  const s=studies(g);
  if(!key&&s.daily?.day===g.day)return s.daily;
  const cards=(key?[{key,kind:'topic'}]:dueList(g).slice(0,5)).map((item,i)=>{
    const l=item.kind==='topic'&&pathFor(item.key);
    const t=questionItem(g,item);
    const build=key?hard:l&&t.memory?.level>=1&&t.memory.level%2===1;
    return studyCard(g,item,key?side:undefined,build);
  });
  const session={day:g.day,cards,i:0};
  if(key)s.exercise=session;
  else if(cards.length)s.daily=session;
  return session;
}
function saveAnswer(g,c,ok){
  if(c.solved)return false;
  const t=questionItem(g,{key:c.key,kind:c.source});
  if(!t)return false;
  const helped=!!(c.usedHint||c.wrong.length);
  if(c.source==='topic'){
    t.side=c.side;
    if(ok)t.done=(t.done||0)|(1<<c.side);
    // Keep an exact phrase record and a shared goal, with just one journal entry.
    const phrase=learn(g,COACH,c.line);
    recallRecord(g,phrase,ok,helped,c.context,false);
  }
  c.outcome=recallRecord(g,t,ok,helped,c.context);
  if(ok){c.solved=true;c.next=t.memory.due}
  return true;
}
function activeHelp(g){
  if(!g)return false;
  const e=g.evening,s=g.scene;
  if(g.stage==='festival'&&g.festival.step==='listen')g.festival.usedHint=true;
  else if(g.stage==='work'&&!g.shift.done)g.shift.usedHint=true;
  else if(g.stage==='evening'&&e.step==='prepare')e.meal.usedHint=true;
  else if(g.stage==='evening'&&e.step==='pastime')e.activity.usedHint=true;
  else if(g.stage==='evening'&&e.step==='cook')e.usedHint=true;
  else if(g.stage==='visit'&&!g.visit.done)g.visit.usedHint=true;
  else if(g.stage==='meeting'&&s.step==='test')s.usedHint=true;
  else return false;
  return true;
}

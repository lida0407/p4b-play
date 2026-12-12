// Each contact has a preferred pair of weekdays. Rotate within a seeded
// week, favour personal invitations and make room for neglected threads.
const CALL_DAYS={
  alex:[5,6],ola:[1,4],bruno:[0,3],kasia:[2,6],leon:[1,5],maja:[0,4],
  zofia:[2,5],iga:[0,6],franek:[1,4],bolek:[3,5],ewa:[4,6],tadek:[1,2]
};
function nextPlan(g,id){
  const h=g.threads?.[id]||{},f=g.friends[id],t=THREADS[id];
  const again=h.step===3&&!h.romantic&&h.revisit&&f?.dating&&openHeart(g,id);
  if(t&&f.n>=2&&(!h.next||h.next<=g.day)&&((h.step||0)<3||again)){
    const part=again?2:h.step||0,first=h.first||0,route=f.route||0;
    return {kind:'thread',id,part,title:t.title,place:t.place,photo:'snap-'+id+part,first,route,
      intro:[t.route[route],t.conflict,t.echo[first]][part]};
  }
  if(!f&&!h.project){
    const [title,place,intro]=PROJECTS[id];
    return {kind:'project',id,title,place,intro,photo:'snap-'+id};
  }
  const i=(g.seed%6+Object.keys(CITIZENS).indexOf(id)+(h.outings||0))%6;
  const [title,place,intro]=PLANS[i];
  return {kind:'outing',id,index:i,title,place,intro,photo:PLACES[place][2]};
}
function selectSender(g,known,seed){
  if(known.length===1)return known[0];
  const recent=new Map();
  for(let i=g.day-2;i>=Math.max(0,g.day-24);i--){
    const id=g.diary[i]?.evening?.sender;
    if(id&&!recent.has(id))recent.set(id,i+1);
  }
  const rank=id=>{
    const age=g.day-(recent.get(id)||Math.max(0,g.day-24));
    const special=nextPlan(g,id).kind!=='outing';
    return age+(special?6:0)+(CALL_DAYS[id].includes(weekday(g))?5:0)+(g.partner===id?4:0);
  };
  return shuffle(known,seed).sort((a,b)=>rank(b)-rank(a))[0];
}
function planName(p){
  return p.kind==='thread'?['A secret','A disagreement','Together again'][p.part]+' · '+(p.part+1)+'/3':
    p.kind==='project'?'Neighbourhood project':'An invitation';
}
function planDateAllowed(g){
  const e=g.evening,id=e?.plan?.id;
  return !!(g.stage==='evening'&&e.step==='plan'&&e.plan.page==='close'&&g.friends[id]?.dating&&openHeart(g,id)&&!e.dated);
}
function planRows(g){
  const p=g.evening.plan,{kind,id,part,page}=p,t=THREADS[id];
  if(page==='done')return [[id,p.reply]];
  if(page==='close')return [[g.me,p.answer]];
  if(page==='task')return [[COACH,PLANS[p.index][3]]];
  return kind==='thread'&&part===2?[[id,p.intro],[id,t.task]]:[[id,p.intro]];
}
function planOptions(g){
  const e=g.evening;
  if(g.stage!=='evening'||e?.step!=='plan')return [];
  const p=e.plan;
  const notes=keys=>keys.map(k=>[k,k==='friends'&&CAST[g.me].gender==='she'&&CITIZENS[p.id].gender==='she'?NOTES.femaleFriends:NOTES[k]]);
  if(p.page==='close')return notes(planDateAllowed(g)?['friends','date']:['friends']);
  if(p.page==='start'){
    if(p.kind==='outing')return notes(p.id==='zofia'?['come']:['come','later','askHelp']);
    if(p.kind==='thread'&&p.part===0)return notes(['listen','help']);
    if(p.kind==='thread'&&p.part===1)return notes(['sorry','ask','time']);
  }
  return REPLIES[p.index??p.id].map((line,i)=>[String(i),line]);
}
function teachPlan(g){
  for(const [who,line] of planRows(g))learn(g,who,line);
}
function startPlan(g){
  if(!phoneOptions(g).length)return false;
  const e=g.evening,t=readMessage(g),p=t.offer||nextPlan(g,t.id);
  e.reply='plan';e.step='plan';e.guest=t.id;
  e.plan={...p,page:'start'};
  teachPlan(g);return true;
}
function choosePlan(g,key){
  const option=planOptions(g).find(([k])=>k===key);
  if(!option)return false;
  const e=g.evening,p=e.plan,{id,part,index,kind}=p,f=g.friends[id];
  const t=THREADS[id],project=PROJECTS[id],out=PLANS[index];
  const line=option[1];
  learn(g,g.me,line);
  if(kind==='outing'&&p.page==='start'){
    p.arrival=line;p.page='task';teachPlan(g);return true;
  }
  if(p.page!=='close'){
    p.choice=key;p.answer=line;
    if(f&&(part===2||kind==='outing')){
      p.page='close';return true;
    }
  }else{
    e.date=key==='date';
    p.intent=line;
  }
  const book=g.threads??={};
  const h=book[id]??={step:0,history:[]};
  const romantic=Number(e.date);
  if(kind==='thread'){
    h.next=g.day+2;
    if(part===0){
      h.first=Number(key==='help');h.step=1;
      p.detail=h.first?'You offered a hand.':'You made room to listen.';
      p.reply=t.secret;p.recap=t.echo[h.first];
    }else if(part===1){
      if(key==='time'){
        p.detail='You agree to take a little time. You can pick this up together another evening.';
        p.reply=TEXTS.no;p.recap=TEXTS.closer;
      }else{
        h.step=2;p.detail=t.fix;p.reply=t.repair;p.recap=t.repair;
      }
    }else{
      h.step=3;h.romantic=e.date;
      // A friend who finished before dating can return to this decision.
      h.revisit=!f.dating||e.dated;
      p.detail=t.ending[romantic];p.reply=e.date?t.love:t.friends;
      p.recap=AFTER[id][Number(p.choice)];
      if(!g.discoveries.includes(t.object))g.discoveries.push(t.object);
    }
  }else if(kind==='project'){
    h.project=true;
    p.reply=project[3];p.recap=project[3];p.detail=PROJECT_RESULT[id][Number(p.choice)]+' '+project[5]+' now marks the spot.';
    g.discoveries.push(project[5]);
  }else{
    h.outings=(h.outings||0)+1;
    p.reply=e.date?DATE_YES:TEXTS.closer;
    p.recap=e.date?TEXTS.date:GOODNIGHT[id];
    p.detail=OUTING_RESULT[index][Number(p.choice)]+' '+out[5+romantic];
  }
  e.step='done';p.page='done';p.date=e.date;p.day=g.day;
  teachPlan(g);
  h.history.push(p);
  if(f){
    if(e.date)f.dates++;
    f.last=g.day;
    f.history.push({day:g.day,homeVisit:true,title:p.title,line:p.answer,reply:p.reply,detail:p.detail});
  }else g.pals[id].last=g.day;
  return true;
}
function projectsAt(g,place){
  return PAL_IDS.filter(id=>g.threads?.[id]?.project&&PROJECTS[id][1]===place);
}

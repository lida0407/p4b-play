// An album is a small, read-only record of the year at the final curtain.
// Store references to the original art and dialogue rather than another save.
function archiveYear(books,g){
  if(g?.stage!=='ending')return -1;
  const id=g.scene?.id||null,ending=g.scene?.vow||(id?'friends':'solo');
  const key=[g.me,g.seed,id,ending,g.friends[id]?.route].join('/');
  const found=books.findIndex(b=>b.key===key);
  if(found>=0)return found;

  const people=[];
  for(const person of Object.keys(CITIZENS)){
    if(person===g.me)continue;
    const f=g.friends[person],pal=g.pals[person];
    const first=g.diary.findIndex(d=>dayActivities(d).some(a=>a.id===person));
    const chapter=f?.history.find(h=>h.visit===null);
    if(first<0&&!pal?.n&&!f?.n)continue;
    people.push({id:person,day:first>=0?first+1:chapter?.day,place:dayActivities(g.diary[first]).find(a=>a.id===person)?.place,
      status:f?(f.n?status(f):'Met in passing'):palStatus(pal),dates:f?.dates,
      firstChoice:chapter?.choice,route:f?.n>=2?f.route:undefined});
  }
  people.sort((a,b)=>(a.day||Infinity)-(b.day||Infinity));
  const jobs=JOB_IDS.map(job=>{
    const {count,earnings,grade}=jobStats(g,job);
    return {job,count,earnings,grade:grade.name,certificate:g.certificates?.[job],
      first:g.diary.findIndex(d=>dayActivities(d).some(a=>a.job===job))+1,
      special:loggedActivities(g).filter(d=>d.job===job&&d.special).length};
  }).filter(j=>j.count||j.certificate).sort((a,b)=>b.count-a.count);
  const pictures=[];
  for(const [event,a] of Object.entries(g.festivals||{})){
    pictures.push({event,day:a.day,id:a.id,kind:a.kind,choice:a.choice});
  }
  // An invitation can repeat many times. Keep the final version of each
  // chapter photograph and one of each different everyday outing.
  const seen=new Map();
  for(const [person,h] of Object.entries(g.threads||{})){
    for(const p of h.history){
      seen.set([person,p.kind,p.part,p.index].join('/'),
        {id:person,day:p.day,kind:p.kind,part:p.part,index:p.index,photo:p.photo,date:p.date});
    }
  }
  pictures.push(...seen.values());
  const first=g.diary.findIndex(d=>dayActivities(d).some(a=>a.place&&!a.festival));
  if(first>=0){
    const {place,id,job}=dayActivities(g.diary[first]).find(a=>a.place&&!a.festival);
    pictures.push({day:first+1,place,id,job});
  }
  const meal=g.diary.findIndex(d=>d?.evening?.dish);
  if(meal>=0)pictures.push({day:meal+1,dish:g.diary[meal].evening.dish,id:g.diary[meal].evening.guest});
  pictures.sort((a,b)=>a.day-b.day);
  const memory=yearMemory(g,id,!!g.scene?.romance);
  const study=yearLearning(g);
  const promise=g.friends[id]?.decisions?.home;
  return books.push({key,me:g.me,id,ending,people,jobs,pictures,memory,study,promise,
    ...(g.romance?{romance:{...g.romance}}:{}),
    ...(g.halfway?{halfway:{...g.halfway}}:{}),
    keepsakes:[...(g.discoveries||[])],meals:Object.values(g.flat?.cooked||{}).reduce((a,b)=>a+b,0),
    furnishings:Object.keys(g.flat?.owned||{}),places:Object.keys(g.progress||{}).length})-1;
}
function yearLearning(g){
  // A phrase merely seen never earns a recall. Use the same mastery rule as
  // the live phrasebook and keep saved single words separate from phrases.
  const rows=g.lessons;
  const remembered=rows.filter(t=>t.memory?.recalls);
  const independent=rows.filter(t=>t.memory?.hits);
  const score=t=>t.memory?(t.memory.transfer*20+t.memory.level*4+t.memory.recalls+Number(!!t.memory.hits)):0;
  const ranked=[...rows].sort((a,b)=>score(b)-score(a)||b.day-a.day);
  const highlights=ranked.filter(t=>pl(t.line).includes(' ')).slice(0,6);
  if(!highlights.length&&rows.length)highlights.push(ranked[0]);
  return {total:rows.length,independent:independent.length,recalls:remembered.length,
    mastered:rows.filter(t=>recallLabel(t)==='Mastered').length,
    words:(g.savedWords||[]).map(t=>t.key),
    lines:highlights.map(t=>({id:t.id,line:t.line,day:t.day,level:recallLabel(t)}))};
}
function yearTitle(b){
  return CAST[b.me].name+(b.id?' & '+CAST[b.id].name:' in Warsaw');
}
function yearResult(b){
  return {marry:'Married',engage:'Engaged',friends:'Friends for life',solo:'A year of your own'}[b.ending];
}
function yearPicture(b,p){
  if(!p)return {art:b.id?'hall':'warsaw',title:yearResult(b),day:YEAR_END,id:b.id,
    text:b.memory,voice:b.promise!==undefined&&['marry','engage'].includes(b.ending)?[b.me,SEASON_REPLIES.home[b.promise]]:null};
  const {day,id}=p,name=CITIZENS[id]?.name;
  if(p.event){
    const f=FESTIVALS[p.event];
    return {day,id,art:festivalPhoto(p.event),title:f.title,text:festivalText({...p,key:p.event}),voice:[b.me,f.replies[p.choice]]};
  }
  if(p.dish){
    const d=DISHES[p.dish];
    return {day,id,art:d.art,title:en(d.label),text:'Your first home-cooked dinner'+(id?' with '+name:'')+'.',voice:[COACH,d.label]};
  }
  if(p.place){
    return {day,id,title:PLACES[p.place][0],art:seasonalArt({day},PLACES[p.place][2]),
      text:p.job?'Your first shift as a '+JOBS[p.job].title.toLowerCase()+'.':name?'You ran into '+name+' here.':'Your first stop in Warsaw.',
      voice:[COACH,PLACE_WORDS[VENUES.indexOf(p.place)]]};
  }
  if(p.kind==='thread'){
    const story=THREADS[id];
    return {day,id,art:p.photo,title:story.title,
      text:[story.setup,story.tension,story.ending[Number(!!p.date)]][p.part]};
  }
  if(p.kind==='project')return {day,id,art:p.photo,title:PROJECTS[id][0],text:PROJECTS[id][5]+' now marks the spot.'};
  const outing=PLANS[p.index];
  return {day,id,art:seasonalArt({day},p.photo),title:outing[0],text:outing[5+Number(!!p.date)]};
}

const DAY=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function newGame(me,wear=0,seed=Math.floor(Math.random()*4294967296)){
  return {
    me, wear, autoWear:wear===0, seed, day:1, stage:'town', scene:null, visit:null, shift:null, savedWords:[], pos:0, coins:20, bag:{},
    progress:{}, diary:[], lessons:[], discoveries:[], partner:null, together:{},
    pals:Object.fromEntries(PAL_IDS.map(id=>[id,{n:0,gifts:0,last:0}])),
    friends:Object.fromEntries(IDS.filter(id=>id!==me).map(id=>[id,{
      n:0,spark:0,dating:false,dates:0,last:0,history:[],gift:null,outings:[],route:0
    }]))
  };
}
const pl=line=>line.split('|')[0], en=line=>line.split('|')[1];
const weekday=g=>(g.day-1)%7;
function status(f){
  if(f.vow)return f.vow==='marry'?'Married':'Engaged';
  if(f.home)return 'Living together';
  if(f.love)return 'In love';
  if(f.steady)return 'Partners';
  if(f.dating)return 'Dating';
  if(f.n>=2 && f.spark)return 'Crush';
  if(f.n>=4)return 'Close friends';
  return ['Strangers','Acquaintances','Friends','Friends'][f.n];
}
function palStatus(f){
  const visits=f.n+(f.festivals||0);
  return !visits?'Neighbours':visits+f.gifts>=8?'Best friends':visits>=4?'Close friends':visits>=2?'Friends':'Acquaintances';
}
const canDate=f=>f.n>=3 && (f.spark>0 || f.gift==='favourite' || f.outings.length>0 || f.n>=5);
const openHeart=(g,id)=>!g.partner||g.partner===id;
const available=(g,id)=>g.stage==='visit'&&g.visit?.id===id&&g.visit.done&&g.friends[id]&&g.friends[id].last<g.day;
// The lookup cache is specific to this in-memory slot, never part of a save.
const phraseIndex=new WeakMap();
function learn(g,id,line){
  if(!phraseIndex.has(g.lessons))phraseIndex.set(g.lessons,new Map(g.lessons.map(t=>[pl(t.line),t])));
  const index=phraseIndex.get(g.lessons),key=pl(line),found=index.get(key);
  if(found){noteExposure(g,line,found.day);return found}
  const entry={id,line,day:g.day,rank:0,seen:0,misses:0};
  index.set(key,entry);g.lessons.push(entry);noteExposure(g,line);
  return entry;
}
function mark(t,correct){
  t.seen++;
  if(correct)t.rank=Math.min(t.rank+1,3);
  else {t.rank=0;t.misses++;}
}
function shuffle(items,seed){
  const a=items.slice();
  for(let i=a.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=seed%(i+1);
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function meeting(g){
  const s=g.scene;
  if(s.visit===null)return STORIES[s.id][g.friends[s.id].n];
  const m=outings(g.me,s.id)[s.visit];
  if(!s.encore)return m;
  const c=chatEntry(s.id,s.encore);
  return {...m,frame:'Back at a familiar spot, '+CAST[s.id].name+' has another question for you.',
    focus:c.question,tip:'Listen for what '+CAST[s.id].name+' wants to know.',
    answers:c.answers.map(([a,b])=>answer(a,b,en(b)))};
}
function startMeeting(g,id,visit=null,date=false){
  if(!available(g,id)||(date&&(g.morning?.date||!openHeart(g,id)||!canDate(g.friends[id]))))return false;
  const f=g.friends[id], outing=visit!==null;
  if((f.n===5)!==outing || (outing&&!outings(g.me,id)[visit]))return false;
  g.scene={id,visit,date:outing&&date,step:outing&&date&&!f.dating?'ask':'start',choice:null,wrong:[],built:[],hint:false};
  if(outing&&f.outings.includes(visit))g.scene.encore=drawChat(g,id);
  g.stage='meeting';
  learn(g,g.scene.step==='ask'?g.me:id,g.scene.step==='ask'?EXTRA.lines[11]:meeting(g).start);
  return true;
}
function practiceMode(g){
  const n=g.friends[g.scene.id].n;
  const index=n===5?g.scene.visit:n;
  return ['meaning','listen','build','listen','build'][index];
}
function alternatives(line,seed,bank){
  const pool=bank||IDS.flatMap(id=>STORIES[id].map(s=>s.focus)).concat(EXTRA.visits.map(s=>s.focus));
  const others=pool.filter(x=>pl(x)!==pl(line)&&en(x)!==en(line));
  const similar=others.filter(x=>pl(x).endsWith('?')===pl(line).endsWith('?'));
  return shuffle([line,...shuffle(similar.length>=2?similar:others,seed+7).slice(0,2)],seed*397);
}
function options(g){
  const {id,visit}=g.scene, f=g.friends[id];
  const types=visit!==null?['Choose','Choose']:[['Friendly','Flirt'],['Choose','Choose'],['Support','Flirt'],['As friends','Date'],['Choose','Choose']][f.n];
  return meeting(g).answers.map((a,i)=>({...a,type:types[i],locked:types[i]==='Date'&&(!canDate(f)||!!g.morning?.date)||(['Flirt','Date'].includes(types[i])&&!openHeart(g,id))}));
}
function changeStep(g,step){
  const s=g.scene;
  s.step=step;
  const lines=EXTRA.lines;
  if(step==='accept')learn(g,s.id,lines[12]);
  if(step==='start')learn(g,s.id,meeting(g).start);
  if(step==='test')learn(g,s.id,meeting(g).focus);
  if(step==='response')learn(g,s.id,options(g)[s.choice].reply);
  if(step==='choose')for(const a of options(g))if(!a.locked)learn(g,g.me,a.line);
}
function chooseReply(g,i){
  if(g.stage!=='meeting'||g.scene.step!=='choose')return false;
  const a=options(g)[i];
  if(!a||a.locked)return false;
  g.scene.choice=i;
  changeStep(g,'say');
  return true;
}
function resolveMeeting(g){
  if(g.stage!=='meeting'||g.scene.step!=='response')return false;
  const s=g.scene,f=g.friends[s.id],a=options(g)[s.choice],m=meeting(g);
  s.before=status(f);
  if(s.visit===null){
    if(f.n===1)f.route=s.choice;
    if(a.type==='Flirt')f.spark++;
    if(a.type==='Date'){f.dating=true;f.dates++;f.spark++;}
    f.n++;
  }else{
    f.outings.push(s.visit);
    if(s.date){f.dating=true;f.dates++;f.spark++;}
  }
  f.last=g.day;
  f.history.push({day:g.day,title:m.title,line:a.line,reply:a.reply,detail:a.action,visit:s.visit,choice:s.choice});
  if(f.n===5&&s.visit===null)g.discoveries.push(CAST[s.id].keepsake);
  g.coins+=4;
  s.farewell=status(f)==='Crush'&&s.before!=='Crush'?7:13;
  if(s.farewell===13)s.parting=deal(g,'bye-'+s.id,GOODBYES);
  learn(g,s.id,farewellLine(s));
  g.stage='result';
  return true;
}

// A shuffle bag prevents long droughts. The encounter only depends on the save
// and completed visits. Rest and work never consume a position in the bag.
function encounter(g){
  const pool=Object.keys(g.friends).concat(PAL_IDS);
  const visits=Object.values(g.progress).reduce((sum,n)=>sum+n,0);
  const batch=Math.floor(visits/pool.length);
  const bag=shuffle(pool,g.seed+Math.imul(batch,2654435761));
  if(!batch&&!g.friends[bag[0]]){
    const first=bag.findIndex(id=>g.friends[id]);
    [bag[0],bag[first]]=[bag[first],bag[0]];
  }
  if(g.partner&&g.morning?.id!==g.partner&&weekday(g)===shuffle([0,1,2,3,4,5,6],g.seed+roundName(g)*131)[0])return g.partner;
  const i=visits%pool.length;
  return bag[i]===g.morning?.id?bag[(i+1)%bag.length]:bag[i];
}
function enter(g,key,invited=null){
  if(g.stage!=='town'||!VENUES.includes(key))return false;
  if(invited&&(typeof cityDateReady!=='function'||!cityDateReady(g,invited)||appointment(g)?.id!==invited||
    appointment(g).at!==key||appointment(g).day!==g.day||appointment(g).state!=='kept'||!appointment(g).date))return false;
  const id=invited||encounter(g), n=g.progress[key]||0, lines=CITY_LINES[key];
  const line=lines[shuffle([0,1,2,3,4,5],g.seed+VENUES.indexOf(key)*401+Math.floor(n/6))[n%6]];
  const mode=['read','reverse','listen','gap'][Math.floor(n/6)%4];
  const pal=NEIGHBOURS[id], turn=g.pals[id]?.n;
  const greeting=pal&&turn<4?pal.lines[turn]:null;
  g.visit={id,key,line,mode,turn,greeting,done:false,wrong:[],gifted:false};
  g.pos=VENUES.indexOf(key);
  g.stage='visit';
  learn(g,COACH,PLACE_WORDS[g.pos]);
  learn(g,COACH,line);
  if(greeting)learn(g,id,greeting);
  return true;
}
function drill(g){
  const v=g.visit,seed=g.day*71+g.seed;
  if(v.mode==='gap'){
    const w=pl(v.line).match(/\p{L}+/gu),i=shuffle(w.map((_,j)=>j),seed)[0];
    const others=[...new Set(CITY_LINES[v.key].flatMap(a=>pl(a).match(/\p{L}+/gu)))].filter(t=>t.toLowerCase()!==w[i].toLowerCase());
    let j=0;
    return {answer:w[i],back:pl(v.line).replace(/\p{L}+/gu,t=>j++===i?'_____':t),list:shuffle([w[i],...shuffle(others,seed+21).slice(0,2)],seed+77)};
  }
  return {answer:v.line,list:alternatives(v.line,seed,CITY_LINES[v.key])};
}
function tryDaily(g,i){
  const v=g.visit;
  if(g.stage!=='visit'||v.done||v.bookHint===i||v.wrong.includes(i))return false;
  const {answer,list}=drill(g), t=learn(g,COACH,v.line);
  if(list[i]!==answer){v.wrong.push(i);recallRecord(g,t,false,false,v.key);return false}
  recallRecord(g,t,true,v.usedHint||v.wrong.length,v.key);
  v.done=true;
  if(v.key==='pool'&&g.bag?.goggles>0)v.gogglesBonus=3;
  g.coins+=6+(v.gogglesBonus||0);
  g.progress[v.key]=(g.progress[v.key]||0)+1;
  const p=g.pals[v.id];
  if(!p||!v.greeting)openChat(g);
  if(p){
    p.n++;p.last=g.day;
    if(p.n===4)g.discoveries.push(NEIGHBOURS[v.id].reward);
  }
  return true;
}
function buy(g,item){
  const product=GOODS[item];
  if(!product||g.stage!=='visit'||product[4]!==g.visit.key)return false;
  return purchaseGoods(g,item,product[3]);
}
function purchaseGoods(g,item,price){
  if(!Object.hasOwn(GOODS,item)||!Number.isFinite(price)||price<GOODS[item][3]||
    g.coins<price||(item==='rings'&&g.bag?.rings))return false;
  const product=GOODS[item];
  g.bag??={};
  g.coins-=price;g.bag[item]=(g.bag[item]||0)+1;
  learn(g,COACH,product[1]+'|'+product[0]);
  return true;
}
function takeGood(g,item){
  if(!Object.hasOwn(GOODS,item)||item==='rings'||!(g.bag?.[item]>0))return false;
  g.bag[item]--;
  if(!g.bag[item]&&g.flat?.display?.key==='gift-'+item)g.flat.display=null;
  return true;
}
function canGive(g,id){
  const v=g.visit;
  return ['visit','result','local'].includes(g.stage)&&(g.stage!=='local'||g.scene.step===1)&&v?.done&&!v.gifted&&v.id===id;
}
function give(g,id,item){
  const v=g.visit;
  if(!canGive(g,id)||!takeGood(g,item))return false;
  v.gifted=item;
  const f=g.friends[id],c=CITIZENS[id];
  learn(g,g.me,EXTRA.lines[8]);
  if(f){
    f.given=item;
    const fav=c.gift===item;
    if(fav||!f.gift)f.gift=fav?'favourite':'kind';
    if(fav&&openHeart(g,id))f.spark++;
    learn(g,id,EXTRA.lines[fav?9:10]);
  }else g.pals[id].gifts+=c.favourite===item?2:1;
  return true;
}
const GOALS=[
  ['steady',13,2,'Become partners'],['love',26,4,'Say “I love you”'],['home',39,6,'Move in together']
];
function milestone(g,id){
  const f=g.friends[id];
  if(!f||!openHeart(g,id)||!f.dating||f.n<5)return null;
  const next=GOALS.find(([k])=>!f[k]);
  return next&&roundName(g)>=next[1]&&f.dates>=next[2]?next:null;
}
function promiseVisit(g){
  if(g.stage==='festival')return g.festival?.step==='done'&&g.festival.kind==='date'?g.festival:null;
  if(!['visit','result','local'].includes(g.stage)||(g.stage==='local'&&g.scene.step!==1))return null;
  return g.visit?.done?g.visit:null;
}
function promise(g,key,choice=0){
  const v=promiseVisit(g);
  if(![0,1].includes(choice)||!v||v.promise||milestone(g,v.id)?.[0]!==key)return false;
  const f=g.friends[v.id];v.promise=key;g.partner=v.id;
  for(const [id,other] of Object.entries(g.friends))if(id!==v.id){other.dating=false;other.spark=0}
  g.together[key]=g.day;f[key]=true;
  (f.decisions??={})[key]=choice;
  learn(g,g.me,SEASON_REPLIES[key][choice]);learn(g,v.id,SEASON_ECHO[key][choice]);
  learn(g,g.me,PROMISES[key][0]);learn(g,v.id,PROMISES[key][1]);
  return true;
}
const readyForVows=g=>!!(g.partner&&g.friends[g.partner].home&&g.friends[g.partner].dates>=8);
function daytimeReady(g){
  return g.stage==='town'||(g.stage==='festival'&&g.festival?.step==='done')||g.stage==='result'||(g.stage==='visit'&&g.visit.done)||
    (g.stage==='local'&&g.scene.step===1)||(g.stage==='work'&&!!g.shift?.wage);
}
function daytimeLog(g){
  if(g.stage==='festival')return festivalLog(g);
  const v=g.visit;
  return g.stage==='work'?workLog(g):v?{id:v.id,place:v.key,promise:v.promise,gift:v.gifted}:null;
}
function daytimeDate(g){
  const s=g.scene;
  return !!(g.festival?.kind==='date'||g.stage==='local'||(g.stage==='result'&&
    (s.date||s.visit===null&&g.friends[s.id].n===4&&s.choice===1&&g.friends[s.id].dating)));
}
const dailySlots=g=>weekday(g)>=5?2:1;
const canAfternoon=g=>dailySlots(g)===2&&!g.morning&&g.stage!=='town'&&daytimeReady(g);
function nextSlot(g){
  if(!canAfternoon(g))return false;
  g.morning={...daytimeLog(g),date:daytimeDate(g)};
  g.stage='town';g.visit=null;g.shift=null;g.scene=null;delete g.festival;
  return true;
}
const dayActivities=d=>d?.second?[d,d.second]:d?[d]:[];
function loggedActivities(g){
  const entries=g.diary.flatMap(dayActivities);
  if(g.morning)entries.push(g.morning);
  return entries;
}
function dayRecord(g,entry){
  if(!g.morning)return entry;
  const {evening,...second}=entry||{};
  return {...g.morning,...(second.place?{second}:{}),...(evening?{evening}:{})};
}
function endDay(g){
  const night=g.stage==='evening';
  if(night?!bedtimeReady(g):!daytimeReady(g))return false;
  g.diary.push(dayRecord(g,night?eveningLog(g):daytimeLog(g)));
  delete g.morning;
  delete g.evening;
  delete g.festival;
  delete g.inbox;
  g.scene=null;g.visit=null;g.shift=null;
  if(g.day<YEAR_END){
    g.day++;g.stage='town';
    if(g.harvestDay===g.day)harvestGarden(g);
    return true;
  }
  // The final day is played in full. Only a mutually chosen partner can propose.
  const id=g.partner||Object.keys(g.friends).filter(id=>g.friends[id].n).sort((a,b)=>g.friends[b].history.length-g.friends[a].history.length)[0];
  if(!id){g.stage='ending';return true}
  g.stage='ball';g.scene={id,step:0,romance:false};
  learn(g,g.me,EXTRA.lines[0]);return true;
}
function ballLines(g){
  const {id,vow}=g.scene, a=EXTRA.lines;
  const last=PROMISES[vow]||[a[3],a[6]];
  return [[g.me,a[0]],[id,a[1]],[id,EXTRA.endings[id].lines[0]],[id,readyForVows(g)?a[2]:a[14]],[g.me,last[0]],[id,last[1]]];
}
function ballNext(g,choice){
  if(g.stage!=='ball'||g.day!==YEAR_END)return false;
  const s=g.scene,f=g.friends[s.id];
  if(s.step===3){
    if(!['friends','marry','engage'].includes(choice)||(choice!=='friends'&&(!readyForVows(g)||s.id!==g.partner)))return false;
    s.romance=choice!=='friends';
    if(s.romance)f.vow=s.vow=choice;
    else {g.partner=null;f.dating=f.steady=f.love=f.home=false;f.spark=0}
  }
  s.step++;
  if(s.step===6){g.stage='ending';return true}
  learn(g,...ballLines(g)[s.step]);return true;
}
function outfitPose(outfit,mood){
  return [[0,1,6,7],[8,2,3,9],[11,10,4,5]][outfit%3][mood];
}
function canGoOut(g){
  const v=g.visit,f=g.friends[v?.id];
  return !!(!g.morning?.date&&v&&available(g,v.id)&&f.dating&&f.n===5&&openHeart(g,v.id));
}
function localDate(g){
  if(!canGoOut(g))return false;
  const {id,key}=g.visit;
  g.scene={id,key,step:0};
  // Every new venue keeps its own date. Return visits alternate personal
  // questions with a chance to take the other path through the local scene.
  const repeats=g.friends[id].history.filter(h=>h.local===key).length;
  if(repeats%3)g.scene.topic=deal(g,'date-'+id,QUIET_DATES[id].map(row=>row[2].key));
  g.stage='local';
  learn(g,id,dateStory(g.scene).question);return true;
}
function chooseDate(g,i){
  if(g.stage!=='local'||g.scene.step!==0||![0,1].includes(i))return false;
  const s=g.scene,f=g.friends[s.id],{title,question,answers}=dateStory(s);
  const {line,echo,detail}=answers[i];
  if(echo)learn(g,s.id,echo);
  s.step=1;s.choice=i;s.before=status(f);
  learn(g,g.me,line);
  f.last=g.day;f.dates++;g.coins+=4;
  if(g.visit?.appointment&&typeof afterCityDate==='function')afterCityDate(g,s.id);
  f.history.push({day:g.day,title,line,reply:question,detail,...(echo?{echo}:{}),local:s.key,choice:i});
  return true;
}

// Phase 1. The phone belongs to the current player slot. An evening is
// optional and shares one diary entry with the completed daytime activity.
const KITCHEN={
  name:'Kuchnia|Kitchen',
  ingredients:'Mleko i kakao.|Milk and cocoa.',
  steps:['Podgrzej mleko.|Heat the milk.','Dodaj kakao.|Add the cocoa.','Zamieszaj.|Stir.'],
  verbs:['Stir','Boil','Pour'],
  finish:'Kakao jest gotowe.|The cocoa is ready.',
  night:'Dobranoc!|Good night!',
  sugar:'Z cukrem czy bez?|With sugar or without?'
};
const TEXTS={
  ask:'Masz dziś czas?|Do you have time today?',
  alt:'Masz chwilę wieczorem?|Do you have a moment this evening?',
  again:'A może dziś?|How about today?',
  yes:'Jasne, zaraz będę!|Sure, I’ll be right there!',
  wait:'Jutro też mi pasuje.|Tomorrow works for me too.',
  no:'Jasne, innym razem.|Sure, another time.',
  thanks:'Dzięki za kakao!|Thanks for the cocoa!',
  sweet:'Pamiętam, z cukrem!|I remember, with sugar!',
  plain:'Pamiętam, bez cukru!|I remember, no sugar!',
  date:'Ale to była piękna randka!|What a lovely date that was!',
  closer:'Dobranoc. Do zobaczenia!|Good night. See you!'
};
const SEND={
  invite:'Wpadnij na kakao.|Come over for cocoa.',
  formal:'Zapraszam na kakao.|Please come over for cocoa.',
  later:'Może jutro?|Maybe tomorrow?',
  pass:'Dziś nie mogę.|I can’t today.',
  sweet:'Z cukrem, proszę.|With sugar, please.',
  plain:'Bez cukru, proszę.|No sugar, please.',
  friendly:'Opowiedz mi o swoim dniu.|Tell me about your day.',
  polite:'Jak minął pani dzień?|How was your day? (formal)',
  date:'To nasza randka, prawda?|This is our date, right?'
};
const GOODNIGHT={
  alex:'Zrobię nam zdjęcie.|I’ll take a picture of us.',
  ola:'Na dworcu pachniało dziś cynamonem.|The station smelled of cinnamon today.',
  bruno:'Chleb wyszedł idealnie.|The bread came out perfectly.',
  kasia:'Mam nową melodię.|I have a new tune.',
  leon:'W tramwaju powstał dziś wiersz.|A poem came to life on the tram today.',
  maja:'W ogrodzie rośnie już mięta.|Mint is already growing in the garden.',
  zofia:'Dziś przyszedł list z Gdańska.|A letter arrived from Gdańsk today.',
  iga:'Mam dla ciebie książkę.|I have a book for you.',
  franek:'Nad rzeką było cicho.|It was quiet by the river.',
  bolek:'Mój drewniany tramwaj już jeździ.|My wooden tram is running now.',
  ewa:'W kinie była pełna sala.|We had a full house at the cinema.',
  tadek:'Szalik ma już trzy metry.|The scarf is already three metres long.'
};
const DATE_YES='Tak. Tylko ty i ja.|Yes. Just you and me.';
function eveningLines(speak){
  for(const id of Object.keys(CITIZENS)){
    speak(id,[...Object.values(TEXTS).filter(l=>id in CAST||l!==TEXTS.date),GOODNIGHT[id],KITCHEN.sugar]);
    if(id in CAST)speak(id,[...Object.values(SEND),DATE_YES]);
  }
  speak(COACH,[KITCHEN.name,KITCHEN.ingredients,...KITCHEN.steps,KITCHEN.finish,KITCHEN.night,KITCHEN.sugar]);
}

// No contact picker. Postponements and memories take priority. Nobody
// initiates a conversation before their first completed encounter.
function messageToday(g){
  if(g.inbox?.day===g.day)return g.inbox;
  if(['ending','ball'].includes(g.stage))return null;
  const last=g.diary[g.day-2]?.evening;
  const from=last?.sender;
  if(from&&last.reply==='later')return {day:g.day,id:from,cue:'again',offer:last.deferred};
  if(last?.stay&&last.guest)return {day:g.day,id:last.guest,cue:'recap',title:'A night at your place',
    recap:STAY_MORNING,extra:last.activity?NIGHT_TASTE[last.guest].at(-1):last.dish?DISHES[last.dish].thanks:TEXTS.thanks,date:last.date};
  if(last?.guest&&last.activity)return {day:g.day,id:last.guest,cue:'recap',title:PASTIMES[last.activity].title,recap:NIGHT_TASTE[last.guest].at(-1),date:last.date};
  if(from&&last.dish)return {day:g.day,id:from,cue:'recap',title:en(DISHES[last.dish].label),recap:DISHES[last.dish].thanks,date:last.date};
  if(from&&last.plan)return {day:g.day,id:from,cue:'recap',recap:last.plan.recap,title:last.plan.title};
  if(from&&last.guest)return {day:g.day,id:from,cue:'thanks',flavour:last.flavour,date:last.date};
  const known=Object.keys(CITIZENS).filter(id=>id!==g.me&&(g.friends[id]?.n||g.pals[id]?.n)&&
    !(last?.reply==='pass'&&from===id));
  if(!known.length)return null;
  const seed=g.seed+Math.imul(g.day,9629);
  const id=selectSender(g,known,seed);
  return {day:g.day,id,cue:g.day%2||g.day===2?'ask':'alt'};
}
function messageLines(t){
  if(!t)return [];
  if(t.cue==='recap')return [t.recap,...(t.extra?[t.extra]:[]),...(t.date?[TEXTS.date]:[])];
  return t.cue==='thanks'?[TEXTS.thanks,TEXTS[t.flavour],...(t.date?[TEXTS.date]:[])]:[TEXTS[t.cue]];
}
function readMessage(g){
  const t=messageToday(g);
  if(!t)return null;
  if(!t.read)for(const l of messageLines(t))learn(g,t.id,l);
  if(!['thanks','recap'].includes(t.cue)&&!t.offer)t.offer=nextPlan(g,t.id);
  if(t.offer&&!t.read)learn(g,t.id,t.offer.intro);
  t.read=true;
  return g.inbox=t;
}
function startEvening(g){
  if(!daytimeReady(g))return false;
  const dated=g.morning?.date||daytimeDate(g);
  const msg=messageToday(g);
  if(msg)g.inbox=msg;
  g.evening={daytime:daytimeLog(g),dated:!!dated,step:'home',reply:null,guest:null,
    recipe:0,wrong:[],mistakes:0,hint:false,flavour:null,date:false};
  delete g.festival;
  g.stage='evening';g.pos=VENUES.indexOf('home');g.visit=null;g.scene=null;g.shift=null;
  offerStay(g);
  learn(g,COACH,KITCHEN.name);
  return true;
}
function phoneOptions(g){
  const t=messageToday(g),e=g.evening;
  if(g.stage!=='evening'||!t||['thanks','recap'].includes(t.cue)||e.step!=='home'||e.reply||e.guest)return [];
  return [t.id==='zofia'?'formal':'invite',t.id==='zofia'?'formalHang':'hang',t.id==='zofia'?'formalSupper':'supper',...(g.day<YEAR_END?['later']:[]),'pass'];
}
const acknowledgement=reply=>TEXTS[reply==='pass'?'no':reply==='later'?'wait':'yes'];
function answerMessage(g,reply){
  if(!phoneOptions(g).includes(reply))return false;
  const e=g.evening,t=readMessage(g);
  e.reply=reply;
  if(['invite','formal','hang','formalHang','supper','formalSupper'].includes(reply))e.guest=t.id;
  learn(g,g.me,SEND[reply]);learn(g,t.id,acknowledgement(reply));
  return true;
}
// Follow-ups are small talk about yesterday. They never accept an invitation,
// consume time, or set evening.reply (which schedules tonight's plans).
// Every line has a recording for each of the six player characters.
const FOLLOW_UPS={
  glad:['Cieszę się, że się znamy.|I’m glad we know each other.','Show appreciation'],
  friend:['Dziękuję za twoją przyjaźń.|Thank you for your friendship.','Thank a friend'],
  count:['Możesz na mnie liczyć.|You can count on me.','Offer support'],
  listen:['Kiedy mnie słuchasz, łatwiej mi mówić o sobie.|When you listen to me, it’s easier to talk about myself.','Open up'],
  believe:['Wierzę w ciebie.|I believe in you.','Encourage them'],
  close:['Tak mi dobrze przy tobie.|I feel so good next to you.','Show affection'],
  special:['Dzięki tobie nawet zwykły dzień jest wyjątkowy.|Thanks to you, even an ordinary day is special.','Show appreciation'],
  care:['Zależy mi na tobie.|I care about you.','Show affection'],
  chat:['Miło było pogadać.|It was nice to chat.','Look back'],
  day:['To był nasz dzień.|It was our day.','Look back'],
  again:['Do następnego razu!|Until next time!','Say goodbye'],
  bye:['Trzymaj się!|Take care!','Say goodbye'],
  write:['Piszmy do siebie przed snem.|Let’s write to each other before bed.','Keep in touch'],
  cocoa:['Chodźmy na gorącą czekoladę.|Let’s go for hot chocolate.','Suggest an idea'],
  park:['Pokażę ci mój ulubiony park.|I’ll show you my favourite park.','Suggest an idea'],
  coffee:['Znam małą kawiarnię za rogiem.|I know a little café around the corner.','Suggest an idea']
};
function followUpChoices(g){
  const t=g.inbox;
  if(!t||t.day!==g.day||t.followUp||!['thanks','recap'].includes(t.cue)||
     ['ball','ending'].includes(g.stage)||!(g.friends[t.id]||g.pals[t.id]))return [];
  const last=g.diary[g.day-2]?.evening;
  const formal=t.id==='zofia';
  const date=(t.date||last?.plan&&last.date)&&g.friends[t.id]?.dating&&openHeart(g,t.id);
  const seed=kind=>drawSeed(g,'follow-'+kind+'-'+t.id+'-'+g.day);
  const pick=(kind,items)=>items[seed(kind)%items.length];
  const personal=formal?'glad':date?pick('date',['close','care','special']):
    last?.stay?pick('stay',['count','listen']):last?.plan?pick('plan',['believe','count','friend']):
    pick('friend',['glad','friend']);
  const memory=date?pick('memory',['day','chat']):formal?pick('memory',['chat','coffee']):
    pick('memory',['chat',t.cue==='thanks'?'cocoa':last?.dish?'coffee':last?.plan?'park':'write']);
  const goodbye=formal?'again':pick('bye',['bye','again']);
  return shuffle([personal,memory,goodbye].map(key=>({key,
    bonus:key===personal&&seed('heart')%3===0?1:0})),seed('order'));
}
function sendFollowUp(g,key){
  const choice=followUpChoices(g).find(c=>c.key===key);
  if(!choice)return false;
  const t=g.inbox,f=g.friends[t.id]||g.pals[t.id];
  t.followUp=choice;
  if(choice.bonus)f.heartChange=(f.heartChange||0)+choice.bonus;
  learn(g,g.me,FOLLOW_UPS[key][0]);
  return true;
}


function beginRecipe(g){
  const e=g.evening;
  if(g.stage!=='evening'||e.step!=='home'||supperGuest(e)||['hang','formalHang'].includes(e.reply))return false;
  e.step='cook';
  learn(g,COACH,KITCHEN.ingredients);
  learn(g,COACH,KITCHEN.steps[0]);
  return true;
}
// The first choice is a picture, the second is a label, the last is a verb.
function recipeTask(g){
  const i=g.evening.recipe, bank=[[4,2,3],[5,0,1],[0,1,2]][i];
  return {line:KITCHEN.steps[i],target:bank[0],choices:shuffle(bank,g.seed+g.day*47+i*151)};
}
function cook(g,choice){
  const e=g.evening;
  if(g.stage!=='evening'||e.step!=='cook'||e.wrong.includes(choice))return null;
  const t=recipeTask(g);
  if(!t.choices.includes(choice))return null;
  const card=learn(g,COACH,t.line);
  if(choice!==t.target){
    e.wrong.push(choice);e.mistakes++;recallRecord(g,card,false,false,'kitchen');return false;
  }
  recallRecord(g,card,true,e.usedHint||e.wrong.length,'kitchen');
  if(e.recipe<2)learn(g,COACH,labelLine(JOBS.cafe,choice));
  e.recipe++;e.wrong=[];e.hint=false;e.usedHint=false;
  if(e.recipe<3)learn(g,COACH,KITCHEN.steps[e.recipe]);
  else{
    e.step='taste';
    learn(g,COACH,KITCHEN.finish);
    learn(g,e.guest||COACH,KITCHEN.sugar);
  }
  return true;
}
function flavourChoice(g,key){
  const e=g.evening;
  if(g.stage!=='evening'||e.step!=='taste'||!['plain','sweet'].includes(key))return false;
  e.flavour=key;learn(g,g.me,SEND[key]);
  e.step=e.guest?'talk':'done';
  if(!e.guest)learn(g,COACH,KITCHEN.night);
  return true;
}
function homeDateAllowed(g){
  const e=g.evening,id=e?.guest;
  return !!(g.stage==='evening'&&e.step==='talk'&&g.friends[id]?.dating&&openHeart(g,id)&&!e.dated);
}
function visitLines(g){
  const e=g.evening;
  return [SEND[e.date?'date':e.guest==='zofia'?'polite':'friendly'],e.date?DATE_YES:GOODNIGHT[e.guest]];
}
function finishCocoa(g,choice){
  const e=g.evening;
  if(g.stage!=='evening'||e.step!=='talk'||!e.guest||
    (choice!=='friendly'&&!(choice==='date'&&homeDateAllowed(g))))return false;
  e.date=choice==='date';e.step='done';
  const id=e.guest,f=g.friends[id], [line,reply]=visitLines(g);
  const visit=reaction(g,id);
  if(visit){e.room=visit;learn(g,id,visit.line)}
  learn(g,g.me,line);learn(g,id,reply);learn(g,id,TEXTS.closer);
  if(f){
    if(e.date)f.dates++;
    f.last=g.day;
    f.history.push({day:g.day,homeVisit:true,title:e.date?'A cocoa date':'Cocoa at home',line,reply,
      detail:(e.room?e.room.text+' ':'')+'You shared cocoa by the window. Your cup was '+(e.flavour==='sweet'?'sweet.':'unsweetened.')});
  }else g.pals[id].last=g.day;
  return true;
}
function bedtimeReady(g){
  const e=g.evening;
  return g.stage==='evening'&&(e.step==='done'||(e.step==='home'&&!e.guest));
}
function eveningLog(g){
  const e=g.evening;
  return {...e.daytime,evening:{sender:e.resident||e.stay?e.guest:e.reply?g.inbox.id:null,reply:e.reply,guest:e.guest,
    ...(e.reply==='later'&&g.inbox.offer?{deferred:g.inbox.offer}:{}),
    ...(e.activity?{activity:e.activity.key}:{}),...(e.stay?{stay:true}:{}),
    ...(e.late?.delta?{hearts:e.late.delta,topic:e.late.index}:{}),
    ...(e.helping?{helping:e.helping,...(e.joined?{joined:true}:{})}:{}),
    ...(e.meal?{dish:e.meal.key,resident:!!e.resident,favourite:!!e.meal.favourite}:{}),
    ...(e.plan?{plan:{kind:e.plan.kind,title:e.plan.title,recap:e.plan.recap}}:{}),
    date:e.date,flavour:e.flavour,recipe:e.recipe===3?'cocoa':null,mistakes:e.meal?.mistakes??e.mistakes}};
}

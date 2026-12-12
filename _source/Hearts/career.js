// A vacancy, two application fields and two interview answers for each role.
// Speakers are distinct. The interviewer is the guide, the replies use the player.
const JOB_PROMPTS=[
  ['Gdzie chcesz pracować?|Where do you want to work?','Choose the workplace named in the listing.'],
  ['Kiedy możesz pracować?|When can you work?','Match the shift in the listing.'],
  ['Dlaczego chcesz tu pracować?|Why do you want to work here?','Give a reason connected to the job.'],
  ['Co zrobisz, jeśli zabraknie czasu?|What will you do if you run out of time?','Offer a practical solution.']
];
const VACANCIES={
  cafe:[
    'Kawiarnia szuka kogoś na poranną zmianę.|The café needs someone for the morning shift.',
    'Szukam pracy w kawiarni.|I’m looking for work in a café.',
    'Mogę pracować rano.|I can work in the mornings.',
    'Lubię rozmawiać z ludźmi i parzyć kawę.|I like talking to people and brewing coffee.',
    'Poproszę o pomoc przy zamówieniach.|I’ll ask for help with the orders.'
  ],
  bakery:[
    'Piekarnia szuka kogoś do pracy w nocy.|The bakery is looking for a night worker.',
    'Szukam pracy w piekarni.|I’m looking for work in a bakery.',
    'Mogę pracować w nocy.|I can work at night.',
    'Chcę się nauczyć piec chleb.|I want to learn to bake bread.',
    'Poproszę o pomoc przy pakowaniu chleba.|I’ll ask for help packing the bread.'
  ],
  florist:[
    'Kwiaciarnia szuka kogoś na weekendy.|The florist is looking for someone for weekends.',
    'Szukam pracy w kwiaciarni.|I’m looking for work at a florist’s.',
    'Mogę pracować w soboty i niedziele.|I can work on Saturdays and Sundays.',
    'Lubię układać bukiety, bo kocham kwiaty.|I like arranging bouquets because I love flowers.',
    'Poproszę o pomoc przy bukietach.|I’ll ask for help with the bouquets.'
  ],
  market:[
    'Szukamy pomocy na targu po południu.|We need help at the market in the afternoon.',
    'Szukam pracy na targu.|I’m looking for work at the market.',
    'Mogę pracować po południu.|I can work in the afternoons.',
    'Znam się na warzywach i owocach.|I know a lot about fruit and vegetables.',
    'Poproszę o pomoc przy ważeniu warzyw.|I’ll ask for help weighing vegetables.'
  ]
};
// One optional special order on a promoted shift. The first option is the
// answer before the seeded shuffle. Café options use the same shelf IDs as the barista shift.
const SPECIAL={
  cafe:['Correct the order','Which drink goes on the tray?',[
    ['Zamiast kawy poproszę herbatę.|Instead of coffee, I’d like tea.',1,0,3],
    ['Przepraszam, jednak wolę sok niż wodę.|Sorry, I prefer juice to water after all.',3,2,1],
    ['Kakao jest za słodkie. Poproszę samo mleko.|The cocoa is too sweet. Just milk, please.',4,5,0],
    ['Można zamienić herbatę na kawę?|Can I change the tea to coffee?',0,1,2]
  ]],
  bakery:['Finish the recipe','Choose the next ingredient.',[
    ['Najpierw wsyp mąkę, potem dodaj mleko.|First pour in the flour, then add milk.','Milk','Flour','Water','Flour is already in the bowl.'],
    ['Po dodaniu jajek dodaj trochę masła.|After adding the eggs, add a little butter.','Butter','Eggs','Milk','The eggs are in.'],
    ['Zanim dodasz jabłka, posyp ciasto cynamonem.|Before adding the apples, sprinkle cinnamon on the dough.','Cinnamon','Apples','Sugar','The dough is ready.'],
    ['Na koniec polej ciasto miodem.|Finally, drizzle the cake with honey.','Honey','Butter','Milk','The cake has just cooled.']
  ]],
  florist:['Fill a bouquet order','Choose the bouquet that fits.',[
    ['Poproszę trzy róże za mniej niż dwadzieścia złotych.|Three roses for less than 20 zł, please.','3 roses · 18 zł','3 roses · 21 zł','2 roses · 12 zł'],
    ['Mam tylko piętnaście złotych. Chcę pięć tulipanów.|I only have 15 zł. I want five tulips.','5 tulips · 15 zł','5 tulips · 20 zł','4 tulips · 12 zł'],
    ['Wolę tańszy bukiet z róż.|I prefer the cheaper bouquet of roses.','Roses · 22 zł','Roses · 28 zł','Tulips · 18 zł'],
    ['Szukam większego bukietu za najwyżej trzydzieści złotych.|I want the larger bouquet for at most 30 zł.','7 stems · 28 zł','5 stems · 20 zł','9 stems · 36 zł']
  ]],
  market:['Count the change','How much change should you give?',[
    ['Zakupy kosztują dwanaście złotych. Płacę dwadzieścia.|The shopping costs 12 zł. I’m paying with 20.','8 zł','12 zł','6 zł'],
    ['Razem trzydzieści pięć złotych. Proszę, pięćdziesiąt.|The total is 35 zł. Here’s 50.','15 zł','25 zł','35 zł'],
    ['Dwa jabłka po trzy złote. Płacę dziesięć złotych.|Two apples at 3 zł each. I’m paying with 10 zł.','4 zł','7 zł','6 zł'],
    ['Trzy gruszki po dwa złote. Proszę, dwadzieścia złotych.|Three pears at 2 zł each. Here’s 20 zł.','14 zł','16 zł','6 zł']
  ]]
};
function careerLines(speak){
  speak(COACH,JOB_PROMPTS.map(r=>r[0]));
  for(const key of JOB_IDS){
    speak(COACH,[VACANCIES[key][0],...SPECIAL[key][2].map(r=>r[0])]);
    for(const id of IDS)speak(id,VACANCIES[key].slice(1));
  }
}

// A career rehearsal costs no time or money. The vacancy stays visible, just
// like the listing a candidate can refer to while filling out the form.
function applyJob(g,key){
  if(g.stage!=='town'||!JOB_IDS.includes(key))return false;
  const forms=g.applications??={};
  if(!forms[key]||forms[key].complete)forms[key]={step:0,wrong:[],answers:[],start:g.day};
  learn(g,COACH,VACANCIES[key][0]);learn(g,COACH,JOB_PROMPTS[forms[key].step][0]);
  return true;
}
function jobQuestion(g,key){
  const form=g.applications[key],i=form.step;
  const answers=JOB_IDS.map(k=>VACANCIES[k][i+1]);
  const order=shuffle(answers,g.seed+form.start*37+i*59+JOB_IDS.indexOf(key)*13);
  return {line:JOB_PROMPTS[i][0],list:order,answer:order.indexOf(VACANCIES[key][i+1]),hint:JOB_PROMPTS[i][1]};
}
function submitField(g,key,n){
  const form=g.applications?.[key];
  if(g.stage!=='town'||!form||form.complete||form.solved||form.wrong.includes(n))return null;
  const q=jobQuestion(g,key);
  if(!q.list[n])return null;
  const ok=n===q.answer;
  const card=learn(g,g.me,q.list[q.answer]);
  form.result=recallRecord(g,card,ok,form.usedHint||form.wrong.length,'interview');
  if(!ok){form.wrong.push(n);return false}
  form.solved=true;form.answers.push(q.list[n]);
  return true;
}
function nextField(g,key){
  const form=g.applications?.[key];
  if(g.stage!=='town'||!form?.solved||form.complete)return false;
  form.solved=false;form.step++;form.wrong=[];form.usedHint=false;form.hint=false;
  if(form.step===JOB_PROMPTS.length){
    form.complete=true;
    const badges=g.certificates??={};
    badges[key]??=g.day;
  }else learn(g,COACH,JOB_PROMPTS[form.step][0]);
  return true;
}
const SPECIAL_PAY=3;
function promoted(g){return g.stage==='work'&&!!g.shift?.wage&&g.shift.level>0}
function specialQuestion(g){
  const s=g.shift,[title,tip,rows]=SPECIAL[s.key];
  const row=rows[(s.number-4)%rows.length],order=shuffle([0,1,2],g.seed+s.number*103);
  return {title,tip,line:row[0],list:order.map(n=>row[n+1]),context:row[4],answer:order.indexOf(0)};
}
function startSpecial(g){
  if(!promoted(g)||g.shift.special?.paid)return false;
  g.shift.special??={wrong:[]};
  learn(g,COACH,specialQuestion(g).line);return true;
}
function solveSpecial(g,n){
  const s=g.shift,r=s?.special;
  if(!promoted(g)||!r||r.paid||r.wrong.includes(n)||![0,1,2].includes(n))return null;
  const q=specialQuestion(g),ok=n===q.answer;
  r.result=recallRecord(g,learn(g,COACH,q.line),ok,r.usedHint||r.wrong.length,s.key);
  if(!ok){r.wrong.push(n);return false}
  r.paid=SPECIAL_PAY;s.wage+=SPECIAL_PAY;g.coins+=SPECIAL_PAY;
  return true;
}

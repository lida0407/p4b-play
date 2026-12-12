// The three prompts are reserved for a first attempt. Only the neutral
// narrator voices them so a change of player never reveals a different clue.
const PRACTICE_CASES=[
  {
    key:'order',title:'At the bakery',place:'bakery',
    goal:'Pick up two rolls for the train. You want both in one bag.',
    prompt:'Spakować bułki razem czy osobno?|Shall I pack the rolls together or separately?',
    choices:[
      'Dwie bułki, każdą osobno, proszę.|Two rolls, each packed separately, please.',
      'Poproszę obie bułki w jednej torbie.|Both rolls in one bag, please.',
      'Poproszę tylko jedną bułkę.|Just one roll, please.'
    ],
    right:1,miss:'Check how many rolls go in each bag.',explain:'[Obie] means both. [W jednej torbie] puts the two rolls in a single bag.',
    close:'Proszę bardzo, obie są w środku.|Here you go, both are inside.'
  },{
    key:'plans',title:'A later train',place:'tram',
    goal:'You are free any time today. Accept your friend’s new plan.',
    prompt:'Pociąg ma opóźnienie. Możemy się spotkać pół godziny później przy kasie?|The train is delayed. Can we meet half an hour later by the ticket office?',
    choices:[
      'Dobrze, będę przy kasie pół godziny wcześniej.|Okay, I’ll be by the ticket office half an hour earlier.',
      'Spotkajmy się jutro przy kasie.|Let’s meet by the ticket office tomorrow.',
      'Jasne, przyjdę pół godziny później.|Sure, I’ll come half an hour later.'
    ],
    right:2,miss:'Listen again for the change in time.',explain:'[Później] moves the meeting later. [Wcześniej] would bring it forward.',
    close:'Dzięki, napiszę, kiedy dojadę.|Thanks, I’ll text you when I arrive.'
  },{
    key:'trust',title:'Just between us',place:'park',
    goal:'A friend has shared something personal. Respect their request and offer to listen.',
    prompt:'Jeszcze nie chcę o tym mówić innym. Zostanie to między nami?|I don’t want to tell anyone else yet. Will this stay between us?',
    choices:[
      'Oczywiście, nikomu nie powiem. Słucham cię.|Of course, I won’t tell anyone. I’m listening.',
      'Może porozmawiamy o tym z innymi teraz?|Maybe we could talk about this with the others now?',
      'Zachowam to dla siebie, ale teraz nie mam czasu.|I’ll keep it to myself, but I don’t have time right now.'
    ],
    right:0,miss:'Your friend wants privacy and someone to listen.',explain:'[Nikomu nie powiem] promises privacy. [Słucham cię] also offers a listening ear.',
    close:'Dobrze, że mogę ci zaufać.|I’m glad I can trust you.'
  }
];
function practiceLines(speak){
  for(const item of PRACTICE_CASES)speak('guide',[item.prompt,...item.choices,item.close]);
}

// A side activity stays completely separate from the current game scene,
// the phrasebook's spaced recalls and the daily record. Only the current
// run and the first completed run need to be retained per character.
function practiceBegin(g,retry=false){
  const old=g.practice;
  if(old&&(!retry||old.i<PRACTICE_CASES.length))return old;
  const round=(old?.round||0)+1;
  return g.practice={
    round,first:old?.first||null,i:0,
    cards:PRACTICE_CASES.map((item,i)=>({
      key:item.key,order:shuffle([0,1,2],g.seed+round*101+i*709),
      tries:[],lookups:0,hint:false,solved:false
    }))
  };
}
function practiceCurrent(g){
  const run=g.practice;
  return run?.cards[run.i];
}
function practiceHelp(g,translation=false){
  const card=practiceCurrent(g);
  if(!card||card.solved)return false;
  if(translation)card.hint=true;
  else card.lookups++;
  return true;
}
function practiceAnswer(g,index){
  const card=practiceCurrent(g);
  if(!card||card.solved||!card.order.includes(index)||card.tries.includes(index))return null;
  const item=PRACTICE_CASES[g.practice.i];
  card.tries.push(index);
  if(index!==item.right)return false;
  card.solved=true;
  card.independent=card.tries.length===1&&!card.lookups&&!card.hint;
  return true;
}
function practiceForward(g){
  const run=g.practice;
  if(!practiceCurrent(g)?.solved)return false;
  run.i++;
  if(run.i===PRACTICE_CASES.length&&!run.first){
    run.first=run.cards.map(({key,tries,lookups,hint,independent})=>({key,tries:[...tries],lookups,hint,independent}));
  }
  return true;
}
const practiceScore=cards=>cards.filter(c=>c.independent).length;
function practiceDeck(g){
  const lines=g.lessons.slice().reverse().map(({id,line,day})=>({id,line,day}));
  if(g.practice?.first){
    for(const item of PRACTICE_CASES)lines.push({id:COACH,line:item.choices[item.right]});
  }
  if(!lines.length){
    for(const line of [CITY_LINES.cafe[0],CITY_LINES.tram[0],CITY_LINES.park[0]])lines.push({id:COACH,line});
  }
  return lines;
}

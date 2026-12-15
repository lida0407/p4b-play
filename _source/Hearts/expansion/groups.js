// Each role has two alternate actors so even the usual speaker can be
// the player. A choice is [player line, speaker's answer, optional closing line
// from the first speaker]. Only the visit's small cursor and choices are saved.
const SPORT_TALKS={
  gym:[
    {title:'The runaway beat',roles:[['roza','kasia'],['witek','nika']],
     opening:'Ta muzyka jest za szybka!|This music is too fast!',
     turns:[
      ['Zwolnimy czy zmienimy piosenkę?|Shall we slow down or change the song?',
       ['Trochę wolniej, proszę.|A little slower, please.','Teraz nadążam!|Now I can keep up!'],
       ['Może tango?|How about a tango?','Tango na siłowni? Czemu nie!|Tango at the gym? Why not!']],
      ['Teraz słychać kroki. Kto liczy?|Now we can hear the footsteps. Who’s counting?',
       ['Ja liczę.|I’ll count.','Dobrze, a ja tańczę!|Good, and I’ll dance!','Raz, dwa… Zaraz, to moja noga!|One, two… Wait, that’s my foot!'],
       ['Liczmy razem.|Let’s count together.','Raz, dwa, trzy, cztery!|One, two, three, four!','Wreszcie mamy wspólny rytm.|We’ve finally found our rhythm.']]
     ]},
    {title:'One mat short',roles:[['anka','leon'],['jagna','maja'],['bruno','felek']],
     opening:'Są trzy maty, a nas jest czworo.|There are three mats and four of us.',
     turns:[
      ['Gdzie jest jeszcze jedna mata?|Where’s another mat?',
       ['Za ławką.|Behind the bench.','Jest! Ale cała mokra.|Found it! But it’s soaking wet.'],
       ['Zapytajmy w recepcji.|Let’s ask at reception.','Niestety, wszystkie są zajęte.|Unfortunately, they’re all taken.']],
      ['Mam pomysł. Kto zacznie bez maty?|I have an idea. Who’ll start without a mat?',
       ['Ja mogę.|I can.','Dzięki! Potem się zamienimy.|Thanks! We’ll swap later.'],
       ['Zacznijmy w parach.|Let’s start in pairs.','Dobra, dwie osoby na każdej macie.|Okay, two people on each mat.']],
      ['A co zrobimy na stojąco?|And what shall we do standing up?',
       ['Może kilka kroków w bok?|How about a few steps sideways?','W lewo czy w prawo?|Left or right?','W lewo! Uwaga na ławkę!|Left! Watch out for the bench!'],
       ['Zatańczmy!|Let’s dance!','To ja włączę muzykę.|I’ll put some music on.','I po co nam były maty?|So what did we need the mats for?']]
     ]}
  ],
  pool:[
    {title:'The quiet lane',roles:[['daria','anka'],['alex','pola'],['ola','nika']],
     opening:'Ale tu dziś tłoczno!|It’s so crowded here today!',
     turns:[
      ['Który tor wybieramy?|Which lane shall we choose?',
       ['Ten przy ścianie.|The one by the wall.','Świetnie, tu jest spokojnie.|Great, it’s quiet here.'],
       ['Może ten na środku?|How about the one in the middle?','Już się zwalnia!|It’s clearing up already!']],
      ['Mamy cały tor! Kto płynie pierwszy?|We have the whole lane! Who’s going first?',
       ['Ja zacznę.|I’ll start.','Poczekam przy schodkach.|I’ll wait by the steps.'],
       ['Płyń, proszę.|You go ahead, please.','Dzięki! Płynę powoli.|Thanks! I’m going slowly.']],
      ['Ile długości płyniemy?|How many lengths shall we swim?',
       ['Dwie na początek.|Two to start with.','Tam i z powrotem. Jasne!|There and back. Got it!','Spotykamy się przy schodkach!|Meet you by the steps!'],
       ['Jedną, potem przerwa.|One, then a break.','To mi pasuje.|That suits me.','Po przerwie zamienimy się miejscami.|After the break we’ll swap places.']]
     ]},
    {title:'The blue goggles',roles:[['felek','bruno'],['pola','jagna']],
     opening:'Chyba coś leży na dnie.|I think there’s something on the bottom.',
     turns:[
      ['Widzisz te niebieskie okularki?|Can you see those blue goggles?',
       ['Tak, przy drabince.|Yes, by the ladder.','Masz rację. Już je mam!|You’re right. I’ve got them!'],
       ['Nie, gdzie są?|No, where are they?','Tu, pod wodą. Już je mam!|Here, underwater. I’ve got them!']],
      ['Zaraz, to nie moje. Co teraz?|Wait, they’re not mine. What now?',
       ['Zapytajmy ratownika.|Let’s ask the lifeguard.','Dobrze, już tu idzie.|Good, he’s coming over.','Patrzcie, ma takie same!|Look, he has an identical pair!'],
       ['Zanieśmy je do recepcji.|Let’s take them to reception.','Chodźmy, wiem gdzie.|Let’s go, I know where it is.','Tam już ktoś na nie czeka!|Someone’s already waiting for them there!']]
     ]}
  ]
};

// Subtract today's solved exercise so the preview, before/after-lesson
// invitations and saved conversation always agree. No RNG state is consumed.
function sportsGroup(g){
  const v=g?.visit,topics=SPORT_TALKS[v?.key];
  if(g?.stage!=='visit'||!Array.isArray(topics))return null;
  const visit=Math.max(0,(g.progress[v.key]||0)-Number(v.done));
  const saved=v.group;
  const topic=topics[saved?.episode]||topics[visit%topics.length];
  const people=topic.roles.map((pool,i)=>{
    const who=saved?.people?.[i];
    if(pool.includes(who)&&who!==g.me)return who;
    const available=pool.filter(id=>id!==g.me);
    // Keep the scheduled visitor where that person has a role in this story.
    if(available.includes(v.id))return v.id;
    return available[(g.seed+i+Math.floor(visit/topics.length))%available.length];
  });
  const choices=[],lines=[{id:people[1],line:topic.opening}];
  for(const [i,[question,...answers]] of topic.turns.entries()){
    const n=saved?.choices?.[i];
    const row={id:people[i],line:question,turn:i};
    lines.push(row);
    if(n!==0&&n!==1){row.options=answers.map(a=>a[0]);break}
    choices.push(n);
    const [line,response,last]=answers[n];
    lines.push({id:g.me,line},{id:people[i],line:response});
    if(last)lines.push({id:people[0],line:last});
  }
  const step=Math.min(Number.isInteger(saved?.step)?Math.max(0,saved.step):0,lines.length-1);
  const state={episode:topics.indexOf(topic),people,choices,step};
  return {state,lines,title:topic.title,done:step===lines.length-1&&choices.length===people.length};
}
function advanceSportsGroup(g,act,answer,step){
  const talk=sportsGroup(g);
  if(!talk)return false;
  const {state,lines,done}=talk,row=lines[state.step];
  if(act!=='group-open'){
    if(step!==state.step||done)return false;
    if(act==='group-reply'){
      if(!row.options||![0,1].includes(answer))return false;
      state.choices.push(answer);
    }else if(act!=='group-next'||row.options)return false;
    state.step++;
  }else if(g.visit.group)return true;
  g.visit.group=state;
  const current=sportsGroup(g).lines[state.step];
  learn(g,current.id,current.line);
  return true;
}

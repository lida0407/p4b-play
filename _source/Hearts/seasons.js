// The booking, evening and journal use the same event IDs. Polish dialogue
// stays paired with translations, including the optional listening tasks.
const SEASONS=[
 ['spring','Spring','Wiosna','Blossom drift','April rain'],
 ['summer','Summer','Lato','Sunshine','Summer shower'],
 ['autumn','Autumn','Jesień','Falling leaves','Light rain'],
 ['winter','Winter','Zima','Snow flurries','Frost']
];
const FESTIVALS={
 garden:{
  season:0,venue:'park',title:'A garden in a cup',keepsake:'A seed envelope',task:'Solving a problem',
  intro:'At the Łazienki seed exchange there’s a long table of chipped teacups. A volunteer hands you the very last packet of sunflower seeds.',
  host:'Co zrobimy z nasionami, jeśli zabraknie doniczek?|What will we do with the seeds if we run out of pots?',
  replies:['Posadźmy je w starych filiżankach.|Let’s plant them in old teacups.','Podzielmy się nimi z sąsiadami.|Let’s share them with the neighbours.'],
  outcomes:['You pick a blue cup with a fine gold crack and fill it with soil.','One seed per envelope. By noon the whole street has a reason to compare windowsills.'],
  solo:'You draw the leaves you hope to see on the empty packet and put it in your wallet.',
  friend:'% stamps a crooked sun on your packet. You agree to measure the tallest plant with a wooden spoon.',
  date:'% draws two little chairs under the tallest sunflower on the packet. “Room for two, even on a windowsill.”',
  clue:'Nie podlewaj nasion, dopóki ziemia jest mokra. Postaw je przy oknie, żeby miały dużo światła.|Don’t water the seeds while the soil is wet. Put them by the window so they get plenty of light.',
  ask:'The soil still feels damp. What should you do now?',options:['Water the seeds again.','Move them to a bright window and wait.','Put them in a dark cupboard.'],answer:1
 },
 paper:{
  season:0,venue:'street',title:'The missing street',keepsake:'A hand-drawn lane',task:'Explaining a decision',
  intro:'A printmaker on Castle Square is binding a tiny book of walks. Rain has washed one lane off the last page. What belongs in the gap?',
  host:'Którą drogę wybierasz i dlaczego?|Which way do you choose and why?',
  replies:['Wolę boczną ulicę, bo jest tam ciszej.|I prefer the side street because it’s quieter there.','Pójdę przez plac, żeby zobaczyć zamek.|I’ll go through the square to see the castle.'],
  outcomes:['Your pen follows a narrow lane right up to a sleeping pigeon.','You sketch the clock tower. There’s barely room at the top for the weather vane.'],
  solo:'You press a violet between the pages to mark the spot where you stopped to look up.',
  friend:'% adds the sound of each doorstep in tiny letters. You try the squeakiest ones on the way back.',
  date:'% draws a dotted line that curls back to your starting point. Neither of you wants a shortcut today.',
  clue:'Chociaż przez plac jest bliżej, wybieram boczną ulicę, ponieważ na placu trwa remont.|Although it’s shorter across the square, I’m choosing the side street because work is going on in the square.',
  ask:'Why is the speaker taking the longer route?',options:['To avoid the construction work.','To get there faster.','To see the castle clock.'],answer:0
 },
 concert:{
  season:1,venue:'river',title:'Music on the steps',keepsake:'A blue wristband',task:'Solving a problem',
  intro:'A cellist is tuning up on the Vistula steps. The first notes vanish under the sound of a passing boat. Beyond the stage someone is waving a blue wristband.',
  host:'Tutaj prawie nic nie słychać. Gdzie możemy usiąść?|You can hardly hear anything here. Where can we sit?',
  replies:['Usiądźmy bliżej sceny.|Let’s sit closer to the stage.','Spróbujmy po drugiej stronie schodów.|Let’s try the other side of the steps.'],
  outcomes:['Right up front, you can hear the bow touch the strings.','On the far steps the bridge gives every note a second, softer ending.'],
  solo:'You tap the rhythm onto the blue paper band and stay for the encore.',
  friend:'% teaches you a clapping pattern. You both miss the same beat and start over, laughing.',
  date:'A slow waltz begins. % offers a hand. For three minutes the steps are a ballroom.',
  clue:'Jeśli zacznie padać, koncert odbędzie się pod mostem, ale godzina rozpoczęcia się nie zmieni.|If it starts to rain, the concert will take place under the bridge, but the start time won’t change.',
  ask:'The first drops fall. What changes?',options:['The concert is cancelled.','It starts an hour later.','Only the location changes.'],answer:2
 },
 trip:{
  season:1,venue:'tram',title:'Last tram to Praga',keepsake:'A punched ticket',task:'Planning a trip',
  intro:'For one day a vintage tram is giving free rides across the river. Its conductor has two routes left on a paper roll.',
  host:'Chcesz jechać prosto na Pragę czy po drodze zobaczyć Wisłę?|Do you want to go straight to Praga or see the Vistula on the way?',
  replies:['Pojedźmy od razu na Pragę.|Let’s go straight to Praga.','Wysiądźmy przy moście i pójdźmy pieszo.|Let’s get off by the bridge and walk.'],
  outcomes:['The tram bell rings twice. In a brick courtyard in Praga you find a piano anyone can play.','Halfway across the bridge, a white sail lines up perfectly with the castle.'],
  solo:'You ask for a second punch in your ticket and watch Warsaw through the two tiny windows.',
  friend:'% folds a ticket into a tram. You draw the driver and leave it for the conductor.',
  date:'% writes a return time on your ticket, thinks for a moment and crosses it out. There’s still plenty of daylight.',
  clue:'Żeby zdążyć na ostatni tramwaj o ósmej, musimy wyjść kwadrans wcześniej, nawet jeśli skończymy kolację późno.|To catch the last tram at eight, we have to leave a quarter of an hour earlier, even if we finish dinner late.',
  ask:'It’s evening. By what time do you need to leave?',options:['8.15 pm','7.45 pm','8.00 pm'],answer:1
 },
 film:{
  season:2,venue:'cinema',title:'A reel in the dark',keepsake:'A strip of film',task:'Solving a problem',
  intro:'The lights dim for a screening of old Warsaw home movies. The picture stops on a dog in mid-leap. A voice calls down from the projection booth.',
  host:'Projektor nie działa. Co możemy zrobić, zanim wróci technik?|The projector isn’t working. What can we do before the technician gets back?',
  replies:['Opowiedzmy, co będzie dalej.|Let’s tell the story of what happens next.','Zagrajmy muzykę do filmu.|Let’s play music for the film.'],
  outcomes:['You invent a landing on the back of a passing tram. Someone in the front row applauds.','You drum on a paper cup and a dozen pairs of shoes supply the gallop.'],
  solo:'The dog finally lands. You take a scrap of blank film home to draw your own ending.',
  friend:'% gives the dog a grand opera voice. Your squeaky tram reply brings down the house.',
  date:'% slides a strip of film into your palm. Two frames show the same bench, a little closer the second time.',
  clue:'Gdyby naprawa trwała dłużej niż godzinę, zwrócimy pieniądze za bilety albo zaprosimy państwa na inny seans.|If the repair took longer than an hour, we’d refund the tickets or invite you to another screening.',
  ask:'After seventy minutes, what can the audience choose?',options:['A refund or another screening.','Only another screening.','A free snack and a refund.'],answer:0
 },
 book:{
  season:2,venue:'cafe',title:'The borrowed page',keepsake:'A maple bookmark',task:'Explaining a decision',
  intro:'At a book swap a maple leaf slips out of a battered Warsaw cookbook. Inside the cover, three generations have changed the same apple cake recipe.',
  host:'Dlaczego warto zachować tę starą książkę?|Why is this old book worth keeping?',
  replies:['Bo ktoś zapisał na marginesie rodzinny przepis.|Because someone wrote a family recipe in the margin.','Bo chcę przekazać ją dalej.|Because I want to pass it on.'],
  outcomes:['You copy all three versions. The smallest handwriting calls for the most cinnamon.','You add a slip asking the next reader to write down the smell of their kitchen.'],
  solo:'The leaf dries between the pages of your own notebook. You leave a little room for a fourth recipe.',
  friend:'% votes for sour apples. You write the shopping list on the back of a napkin.',
  date:'% suggests baking on a rainy Sunday. You tuck the leaf into the page for two small cakes.',
  clue:'Zamiast kupować nowe książki, wymieniam się nimi z sąsiadami, dzięki czemu oszczędzam pieniądze i poznaję ludzi.|Instead of buying new books, I swap them with my neighbours, which saves me money and helps me meet people.',
  ask:'What are both benefits of the swap?',options:['Selling books and learning to cook.','Free coffee and more space.','Saving money and meeting people.'],answer:2
 },
 stalls:{
  season:3,venue:'market',title:'Lantern market',keepsake:'A paper star',task:'Planning a trip',
  intro:'Snow has settled on the market awnings. The stallholders are passing out paper stars for a lantern walk, but the parade has two starting points.',
  host:'Gdzie się spotkamy, żeby nikt się nie zgubił?|Where shall we meet so that no one gets lost?',
  replies:['Poczekajmy przy wejściu na targ.|Let’s wait at the market entrance.','Spotkajmy się pod wielką choinką.|Let’s meet under the big Christmas tree.'],
  outcomes:['You hold your star high enough for the late arrivals to find the gate.','Your star catches on a low branch. It looks so at home you almost leave it there.'],
  solo:'Back in your pocket, the star smells faintly of cloves and wood smoke.',
  friend:'% makes shadow animals with a lantern. Your paper star gives each one a crown.',
  date:'% slips a hand into yours. The two stars cast a single pointed shadow all the way home.',
  clue:'Najpierw odbierz lampion przy wejściu, a potem idź pod choinkę. Pochód ruszy stamtąd za dziesięć minut.|First collect a lantern at the entrance, then go to the Christmas tree. The parade will set off from there in ten minutes.',
  ask:'Where will the parade actually start?',options:['At the entrance.','By the tree.','Outside the market.'],answer:1
 },
 rehearsal:{
  season:3,venue:'hall',title:'A borrowed waltz',keepsake:'Three notes in ink',task:'Explaining a decision',
  intro:'Behind the glass of the winter garden the pianist is testing the ballroom acoustics. She asks for someone to try the opening bars.',
  host:'Od czego zaczniemy próbę i dlaczego?|What shall we start the rehearsal with and why?',
  replies:['Zacznijmy powoli, żeby zapamiętać kroki.|Let’s start slowly to remember the steps.','Najpierw posłuchajmy, bo rytm się zmienia.|Let’s listen first because the rhythm changes.'],
  outcomes:['You trace a slow triangle in the dust. On the fourth try the floor seems to help.','There’s a little pause just before the turn. You count it on your fingers.'],
  solo:'You ask the pianist for the first three notes and practise the turn all the way to the cloakroom.',
  friend:'% insists on a bow after every mistake. By the end you have perfected the bow.',
  date:'% waits for the pause. You make the turn together and the pianist plays it again, just for you.',
  clue:'Wolę przećwiczyć zakończenie, ponieważ początek już znam, a ostatni obrót wciąż sprawia mi trudność.|I’d rather practise the ending because I already know the beginning and the last turn is still difficult for me.',
  ask:'What does the dancer want to practise, and why?',options:['The opening because it is new.','All the steps because the tempo changed.','The ending because the final turn is hard.'],answer:2
 }
};
const SEASON_REPLIES={
 steady:['Zarezerwujmy dla siebie niedzielne poranki.|Let’s keep Sunday mornings for each other.','Piszmy do siebie przed snem.|Let’s write to each other before bed.'],
 love:['Kiedy mnie słuchasz, łatwiej mi mówić o sobie.|When you listen to me, it’s easier to talk about myself.','Dzięki tobie nawet zwykły dzień jest wyjątkowy.|Thanks to you, even an ordinary day is special.'],
 home:['Będę robić śniadanie, a ty wybierzesz muzykę.|I’ll make breakfast and you’ll choose the music.','Po kolacji chodźmy razem na spacer.|Let’s go for a walk together after dinner.']
};
const SEASON_ECHO={
 steady:['Niedziela jest nasza.|Sunday is ours.','Dziś napiszę pierwszą wiadomość.|I’ll write the first message tonight.'],
 love:['Chcę usłyszeć całą historię.|I want to hear the whole story.','To był nasz dzień.|It was our day.'],
 home:['Mam już płytę na jutro.|I already have a record for tomorrow.','Będę czekać przy drzwiach.|I’ll be waiting by the door.']
};
function seasonLines(speak){
 for(const f of Object.values(FESTIVALS)){
   speak('guide',[f.host,f.clue]);
   for(const id of IDS)speak(id,f.replies);
 }
 for(const id of IDS)speak(id,[Object.values(SEASON_REPLIES),Object.values(SEASON_ECHO)]);
 speak('guide',['Wiosna|Spring','Lato|Summer','Jesień|Autumn','Zima|Winter','Wisła|Vistula','Praga|Praga district','Wola|Wola district','Śródmieście|City centre','Powiśle|Powiśle district','Łazienki Królewskie|Royal Łazienki Park','Saska Kępa|Saska Kępa neighbourhood','Ogród Saski|Saxon Garden']);
}

// A quarter of 364 days. Time is read directly from the slot, so an old
// save needs no migration and a half-finished day keeps its season.
const quarter=g=>Math.floor((g.day-1)/91);
const season=g=>SEASONS[quarter(g)];
const wetDay=g=>g.day%7===4||g.day%13===6;
const weather=g=>season(g)[wetDay(g)?4:3];
const weatherClass=g=>wetDay(g)?(quarter(g)===3?'frost':'rain'):season(g)[0];
const seasonalWear=(g,id=g.me)=>(CITIZENS[id]?.arrival?[0,1,0,5]:[5,3,1,0])[quarter(g)];
const playerWearFor=g=>g.autoWear?seasonalWear(g):g.wear;
const OUTDOORS=['park','warsaw','river','tram','market','cafe'];
function seasonalArt(g,art){
  if(art==='town')return 'city-'+season(g)[0];
  return quarter(g)<3&&OUTDOORS.includes(art)?art+'-'+season(g)[0]:art;
}
const currentEvents=g=>Object.keys(FESTIVALS).filter(k=>FESTIVALS[k].season===quarter(g));
const festivalPhoto=key=>{
  const f=FESTIVALS[key];
  return seasonalArt({day:1+91*f.season},PLACES[f.venue][2]);
};
function festivalOffer(g,key){
  const n=Object.keys(FESTIVALS).indexOf(key);
  if(n<0||g.stage!=='town'||!currentEvents(g).includes(key)||g.festivals?.[key])return null;
  const known=Object.keys(CITIZENS).filter(id=>id!==g.me&&(g.friends[id]?.n||g.pals[id]?.n));
  const options=shuffle(known,g.seed+g.day*61+n*211);
  const date=g.morning?.date?undefined:options.find(id=>g.friends[id]?.dating&&openHeart(g,id));
  return {solo:null,friend:options.find(id=>id!==date)||options[0],date};
}
function festivalDetail(g,key){
  if(key==='garden'){
    if(onShow(g,'plant'))return 'There’s a sunny spot beside the plant you put in the living room.';
    if(onShow(g,'pot'))return 'The blue glaze reminds you of the teapot you put out at home.';
    if(g.flat?.display)return 'You picture the first green shoots beside “'+g.flat.display.caption+'” at home.';
    return 'You measure your bare windowsill in the air with both hands.';
  }
  if(key==='book'&&Object.keys(g.flat?.cooked||{}).length)return 'You know just where to find a spare page in the recipe book at home.';
  if(key==='rehearsal'&&onShow(g,'vinyl'))return 'You recognise the opening bars from a record in your living room.';
  return '';
}
function startFestival(g,key,kind){
  const offer=festivalOffer(g,key);
  if(!offer||!Object.hasOwn(offer,kind)||offer[kind]===undefined)return false;
  const event=FESTIVALS[key];
  g.festival={key,kind,id:offer[kind],day:g.day,step:'choose',detail:festivalDetail(g,key),wrong:[]};
  g.stage='festival';g.pos=VENUES.indexOf(event.venue);
  learn(g,COACH,event.host);
  return true;
}
function festivalReply(g,i){
  const a=g.festival;
  if(g.stage!=='festival'||a?.step!=='choose'||![0,1].includes(i))return false;
  a.choice=i;a.step='story';
  learn(g,g.me,FESTIVALS[a.key].replies[i]);
  return true;
}
function festivalChallenge(g){
  const a=g.festival;
  if(g.stage!=='festival'||a?.step!=='story')return false;
  a.step='listen';learn(g,COACH,FESTIVALS[a.key].clue);
  return true;
}
function festivalGuess(g,i){
  const a=g.festival;
  if(g.stage!=='festival'||a?.step!=='listen'||![0,1,2].includes(i)||a.wrong.includes(i))return false;
  const ev=FESTIVALS[a.key],right=i===ev.answer;
  recallRecord(g,learn(g,COACH,ev.clue),right,!!(a.usedHint||a.wrong.length),ev.venue);
  if(right){a.step='solved';a.solved=true}
  else a.wrong.push(i);
  return true;
}
function festivalText(a){
  const f=FESTIVALS[a.key];
  return f.outcomes[a.choice]+' '+f[a.kind].replace('%',CITIZENS[a.id]?.name);
}
function finishFestival(g){
  const a=g.festival;
  if(g.stage!=='festival'||!['story','listen','solved'].includes(a?.step)||g.festivals?.[a.key])return false;
  const {id,key,kind,choice}=a,ev=FESTIVALS[key];
  if(kind==='date'&&(g.morning?.date||!g.friends[id]?.dating||!openHeart(g,id)))return false;
  if(id){
    const f=g.friends[id];
    if(f){
      f.last=g.day;
      if(kind==='date')f.dates++;
      f.history.push({festival:key,day:g.day,title:ev.title,line:ev.replies[choice],reply:ev.host,detail:festivalText(a)});
    }else{
      // The festival is a side story. Do not skip a neighbour's next greeting.
      const pal=g.pals[id];
      pal.last=g.day;pal.festivals=(pal.festivals||0)+1;
    }
  }
  a.step='done';
  (g.festivals??={})[key]={...a};
  return true;
}
function festivalLog(g){
  const a=g.festival;
  return {id:a.id,place:FESTIVALS[a.key].venue,festival:a.key,promise:a.promise,date:a.kind==='date'};
}


// These objects follow the two choices made in chapter two. The last three
// beats happen even if no optional outings or home invitations were taken.
const MOMENTS={
 alex:{
   first:['Alex brings a photograph of the river bridge. A second shadow runs beside his on the railing.','Alex uncovers the print of the park pond. There you are in the reflection, just out of frame.'],
   steady:'He puts the camera down. “Could the next picture be just us?”',
   love:'That first afternoon he hid behind the lens. Today he sets the timer and comes to stand beside you.',
   home:'Alex holds a print against each wall in turn. The only place with good morning light is right beside your chair.',
   ball:'Alex turns the old print over. Two names, in two different inks.'
 },
 ola:{
   first:['Ola smooths the creases in the ticket she saved. The departure time is almost rubbed away.','Ola pulls up the fare alert. The little bell beside it is still blue.'],
   steady:'She looks past the timetable at you. “Shall we keep some time for just the two of us?”',
   love:'Once she was afraid to board the train. Today she tells you where she wants to go before she even checks the price.',
   home:'Ola marks a spot by the door for two travel bags. “Can we make coming home as lovely as leaving?”',
   ball:'Ola has folded a little paper train for the table. Your names are in adjoining windows.'
 },
 bruno:{
   first:['Bruno opens the ginger tin you chose together. A sharp, familiar warmth fills the air.','Bruno curls a strip of orange peel into the same spiral you picked for the cake.'],
   steady:'He sets aside two slices before he unlocks the bakery. “Can this bit of the day belong to us?”',
   love:'The recipe used to stop at the edge of the page. Bruno has added a line in the margin for your version.',
   home:'Bruno measures the kitchen counter with a piece of string. There is just enough space for two boards.',
   ball:'Bruno has tucked a much-folded recipe into his pocket. The bottom line reads “serve two”.'
 },
 kasia:{
   first:['Kasia taps the rhythm you found at the market against the rim of a cup.','Kasia plays the slow opening you imagined together, each note light as a snowflake.'],
   steady:'She leaves a bar of silence for your answer. “Could we try this as a duet?”',
   love:'She used to stop at the hard part and start again. Now she plays straight through, watching your face.',
   home:'Kasia tests the echo in the empty kitchen. It will take a rug and an agreement about practice hours.',
   ball:'The orchestra opens with eight familiar bars. Kasia counts you in with a tiny nod.'
 },
 leon:{
   first:['Leon slides the café receipt across the table. The first words of your conversation run along one edge.','Leon has copied the reply to your message onto a spare ticket. He knows every word by heart.'],
   steady:'For once he lets a tram go by without checking the time. “Just you and me from here?”',
   love:'He used to keep every draft folded out of sight. Today he reads you the unfinished last line.',
   home:'Leon sticks two timetables to the fridge. He circles the hours that belong to both of you.',
   ball:'Leon finds the signed tram ticket in his wallet. He has written tonight’s date on the back.'
 },
 maja:{
   first:['Maja crushes a leaf from the herbs you chose. Your fingers smell of mint again.','Maja brushes a few leaves from your old garden bench. The wood is warm from the sun.'],
   steady:'She puts a second pair of gloves on the bench. “Will you keep this patch with me?”',
   love:'On the first day she watched your hands around the seedlings. Now she closes her eyes and lets you lead her down the path.',
   home:'Maja has drawn a floor plan on a seed packet. Somehow every room has a window full of leaves.',
   ball:'Maja ties the spare garden key to your place card with a stem of thyme.'
 }
};
function promiseScene(g,id,key){
  const f=g.friends[id],m=MOMENTS[id];
  const before=key==='home'?f.decisions?.love:key==='love'?f.decisions?.steady:undefined;
  const echo=key==='home'?['You pull two chairs together for a long talk.','You put an ordinary Tuesday on the calendar as moving day.']:['You think of the Sundays you set aside for each other.','The last goodnight message is still open on your phone.'];
  return (echo[before]||m.first[f.route])+' '+m[key];
}
function dailyRitual(g){
  const id=housemate(g),n=g.friends[id]?.decisions?.home;
  if(n===undefined||g.evening?.guest)return '';
  const c=CAST[id].name;
  if(g.stage==='town')return n?c+' has marked a new turn on your after-dinner walk.':c+' picks a record while you slice bread for two.';
  return n?c+' is lacing up for your walk after dinner.':'You set out two cups. '+c+' chooses a record for breakfast.';
}
function yearMemory(g,id=null,ball=false){
  const f=g.friends[id],choices=f?.decisions;
  if(ball&&choices?.home!=null){
    const justMoved=g.together.home===g.day;
    const echo=choices.home?(justMoved?'Tonight you’ll take the long way home.':'You still take the long way home after dinner.'):
      (justMoved?'You pick out the tune for your first breakfast together.':'You recognise a tune from one of your breakfasts together.');
    return MOMENTS[id].ball+' '+echo;
  }
  const events=Object.values(g.festivals||{}).filter(a=>!id||a.id===id);
  if(events.length){
    const a=events.at(-1),ev=FESTIVALS[a.key];
    return 'Day '+a.day+' · '+ev.keepsake+'. '+ev[a.kind].replace('%',CITIZENS[a.id]?.name);
  }
  if(f){
    if(choices&&ball)return MOMENTS[id].ball;
    const h=f.history.find(x=>x.visit===4)||f.history[0];
    if(h)return 'Day '+h.day+' · '+h.title+'. '+h.detail;
    return f.n>=2?MOMENTS[id].first[f.route]:STORIES[id][0].title+' was where it began.';
  }
  const guest=g.diary.findIndex(x=>x?.evening?.guest);
  if(guest>=0){
    const e=g.diary[guest].evening;
    return 'Day '+(guest+1)+' · You find a second cup at the back of the shelf and remember '+CITIZENS[e.guest].name+' coming over for '+(e.dish?en(DISHES[e.dish].label).toLowerCase():e.plan?e.plan.title:e.activity?PASTIMES[e.activity].title.toLowerCase():'cocoa')+'.';
  }
  const pal=PAL_IDS.filter(p=>g.pals[p].n).sort((a,b)=>g.pals[b].n-g.pals[a].n)[0];
  if(pal)return NEIGHBOURS[pal].name+' comes to mind. '+NEIGHBOURS[pal].arc[Math.min(g.pals[pal].n-1,NEIGHBOURS[pal].arc.length-1)];
  const job=g.diary.findIndex(x=>dayActivities(x).some(a=>a.job));
  if(job>=0){
    const slip=dayActivities(g.diary[job]).find(a=>a.job),k=slip.job,shifts=jobStats(g,k).count;
    return 'You kept your first pay slip from the '+PLACES[k][0].toLowerCase()+'. Day '+(job+1)+', '+slip.wage+' zł. You worked '+shifts+(shifts===1?' shift':' shifts')+' there this year.';
  }
  if(g.flat?.display)return 'On your wall, “'+g.flat.display.caption+'” catches the last light of the year.';
  return {alex:'You set the camera timer on the windowsill. This time you step into the picture.',ola:'You fold the last page of the calendar into a boat and set it on the windowsill.',bruno:'You cut the smallest loaf while it’s still warm. The crust crackles in the quiet kitchen.',kasia:'You open the window and play eight bars for the city. A light comes on across the street.',leon:'A tram chimes twice below your window. You write the last line of the year on the back of a ticket.',maja:'You plant a single bulb in a cup by the window. It will be the first to flower next year.'}[g.me]||CAST[g.me].role;
}

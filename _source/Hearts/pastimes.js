// Four things to buy, two free alternatives and the cocoa and dinner recipes.
// A pack is a single evening's supply. The other purchases stay in the flat.
const PASTIMES={
  tv:{title:'Movie night',label:'telewizor|television',place:'shop',price:96,icon:'tv',
    actions:['Włącz telewizor.|Turn on the TV.','Włącz napisy.|Turn on subtitles.','Podaj mi pilota.|Pass me the remote.'],
    moments:['A tiny rocket lands on a moon made of cheese.','You catch a joke in Polish just before the subtitles appear.','The remote turns up under the only cushion you didn’t check.']},
  beer:{title:'Balcony beers',label:'piwo|beer',place:'market',price:6,icon:'beer',
    actions:['Otwórz butelkę.|Open the bottle.','Podaj szklankę.|Pass a glass.','Przynieś wodę.|Bring some water.'],
    moments:['A bottle cap skips twice across the balcony tiles.','The foam stops just short of the rim.','You set a cold jug of water next to the pretzels.']},
  cards:{title:'A game of cards',label:'karty do gry|playing cards',place:'library',price:14,icon:'cards',
    actions:['Potasuj karty.|Shuffle the cards.','Rozdaj karty.|Deal the cards.','Policz punkty.|Count the points.'],
    moments:['One stubborn ace lands face up on the rug.','A queen of hearts slips out of the deck.','You pencil the score on the back of a receipt.']},
  vinyl:{title:'Vinyl night',label:FURNITURE.vinyl[0],place:'hall',price:FURNITURE.vinyl[1],icon:'music',
    actions:['Wybierz płytę.|Choose a record.','Odwróć płytę.|Turn the record over.','Ścisz muzykę.|Turn the music down.'],
    moments:['The first note makes the window rattle.','Someone has drawn a little star next to the first song on side B.','In the quiet part you hear somebody in the studio laughing.']},
  tea:{title:'Tea by the window',label:'herbata z miętą|mint tea',icon:'cup',
    actions:['Zagotuj wodę.|Boil some water.','Dodaj miętę.|Add mint.','Pokrój cytrynę.|Slice the lemon.'],
    moments:['The kettle whistles just as the last tram goes by.','Crushing one leaf fills the room with the scent of mint.','A single curl of lemon peel hangs over the rim of the cup.']},
  sky:{title:'Watching the stars',label:'nocne niebo|night sky',icon:'moon',
    actions:['Zgaś światło.|Turn off the light.','Spójrz w górę.|Look up.','Otwórz okno, proszę.|Open the window, please.'],
    moments:['As the room goes dark, another dozen stars appear.','A single bright dot moves slowly between the stars. A satellite!','The city sounds much softer from up here.']}
};
const PASTIME_KEYS=Object.keys(PASTIMES);
// In each row the first key is the guest's favourite. Other entries follow
// tv, beer, cards, vinyl, tea and sky. The last line is their morning message.
const NIGHT_TASTE={
  alex:['sky',
    'Zobacz, jakie światło!|Look at that light!',
    'Zrobię zdjęcie piany.|I’ll take a picture of the foam.',
    'Widzę twoje karty w oknie!|I can see your cards reflected in the window!',
    'Znam to zdjęcie na okładce.|I know that cover photo.',
    'Para zasłania mi obiektyw.|The steam is fogging up my lens.',
    'Wreszcie mam zdjęcie księżyca!|At last I’ve got a photo of the moon!',
    'Mam dla ciebie odbitkę.|I have a print for you.'],
  ola:['beer',
    'Pojedziemy tam kiedyś?|Shall we go there someday?',
    'Takie piwo piją nad morzem!|They drink this kind of beer by the sea!',
    'Przegrany robi kawę!|The loser makes coffee!',
    'Ta piosenka przypomina mi lato.|This song reminds me of summer.',
    'Jutro podam taką w kawiarni.|I’ll serve tea like this at the café tomorrow.',
    'Tam na północy jest morze.|The sea is up there to the north.',
    'Następnym razem u mnie!|My place next time!'],
  bruno:['tea',
    'Kto ma ochotę na ciasto?|Who wants cake?',
    'Wolę wodę i precle.|I prefer water and pretzels.',
    'Mam same króle!|I’ve got nothing but kings!',
    'Przy tym dobrze się piecze.|This is good baking music.',
    'Babcia też dodawała miętę.|Gran used to add mint too.',
    'Z piekarni widać tę samą gwiazdę.|I see the same star from the bakery.',
    'Zostawiłem ci świeże bułki.|I left you fresh rolls.'],
  kasia:['vinyl',
    'Słyszysz te skrzypce w tle?|Can you hear the violin in the background?',
    'Przed próbą wolę wodę.|I prefer water before rehearsal.',
    'Tasujesz w rytmie walca!|You shuffle in waltz time!',
    'Znam każdą nutę na tej płycie!|I know every note on this record!',
    'Po herbacie lepiej mi się śpiewa.|I sing better after tea.',
    'Jak cicho! Nawet ja milczę.|So quiet! Even I’ve stopped talking.',
    'Mam już pomysł na nowy utwór.|I have an idea for a new piece.'],
  leon:['cards',
    'Napisy są jak krótkie wiersze.|Subtitles are like short poems.',
    'Za ostatni tramwaj!|To the last tram!',
    'Uwaga, mam asa w rękawie!|Watch out, I have an ace up my sleeve!',
    'Pamiętam słowa tej piosenki.|I remember the words to this song.',
    'Napiszę wiersz o tej herbacie.|I’ll write a poem about this tea.',
    'Jedna gwiazda na każdy przystanek.|One star for each stop.',
    'Rano skończyłem wiersz.|I finished the poem this morning.'],
  maja:['sky',
    'Ale piękny ogród!|What a lovely garden!',
    'Spróbuj z listkiem mięty.|Try it with a mint leaf.',
    'Moje karty pachną różami.|My cards smell of roses.',
    'Moje kwiaty lubią muzykę.|My flowers like music.',
    'Mięta jest z mojego balkonu.|The mint comes from my balcony.',
    'Patrz, nawet nocą kwitną!|Look, they bloom even at night!',
    'Mam dla ciebie nasiona.|I’ve got seeds for you.'],
  zofia:['tea',
    'Znam ten film z młodości.|I remember this film from my youth.',
    'Dla mnie woda, dziękuję.|Water for me, thanks.',
    'Na poczcie zawsze wygrywałam.|I always won at the post office.',
    'Kiedyś tańczyłam przy tej płycie.|I used to dance to this record.',
    'Taką herbatę piłam na poczcie.|I drank tea like this at the post office.',
    'Księżyc wygląda jak znaczek.|The moon looks like a postage stamp.',
    'Miło było wpaść.|It was lovely to drop by.'],
  iga:['cards',
    'Książka była lepsza.|The book was better.',
    'Podkładka będzie dobrą zakładką.|The coaster will make a good bookmark.',
    'Znam jeszcze jedną grę!|I know another game!',
    'Czy na okładce jest tekst?|Are the lyrics on the sleeve?',
    'Brakuje tylko książki.|All that’s missing is a book.',
    'Przyniosę atlas nieba.|I’ll bring a star atlas.',
    'Mam nową książkę dla ciebie.|I’ve got a new book for you.'],
  franek:['beer',
    'Ten most znam z wody!|I know that bridge from the water!',
    'Smakuje jak wakacje nad jeziorem.|It tastes like a holiday by the lake.',
    'Rewanż jutro na basenie?|A rematch at the pool tomorrow?',
    'Idealny rytm do pływania.|The perfect rhythm for swimming.',
    'Tego mi brakowało po treningu.|Just what I needed after training.',
    'W wodzie widać dwa księżyce.|You can see two moons in the water.',
    'Dziś zabieram cię nad wodę.|Today I’m taking you down to the water.'],
  bolek:['cards',
    'Zrobię ci półkę pod telewizor.|I’ll make you a shelf for the TV.',
    'Stół się chwieje, podłożę podkładkę.|The table wobbles. I’ll put a coaster under it.',
    'Zrobię pudełko na te karty!|I’ll make a box for these cards!',
    'Drewno pięknie brzmi.|Wood sounds beautiful.',
    'Przyda się drewniana taca.|A wooden tray would come in handy.',
    'Zbudujemy własny teleskop?|Shall we build our own telescope?',
    'Już mam nowy projekt.|I’ve got a new project already.'],
  ewa:['tv',
    'Zostań do końca napisów!|Stay until the credits end!',
    'W kinie też mamy takie precle.|We have pretzels like these at the cinema.',
    'To jak scena z filmu!|It’s like a scene from a film!',
    'Znam tę muzykę z kina.|I know this music from the cinema.',
    'Herbata i stary film, idealnie.|Tea and an old film, perfect.',
    'Niebo jak ekran w kinie.|The sky is like a cinema screen.',
    'Mam dla nas dwa bilety do kina.|I’ve got us two cinema tickets.'],
  tadek:['vinyl',
    'Zobacz ten płaszcz!|Look at that coat!',
    'Piana zostawiła mi białe wąsy.|The foam gave me a white moustache.',
    'Te kolory pasują do szalika.|Those colours match the scarf.',
    'Do tej muzyki najlepiej się szyje.|That’s the best music to sew to.',
    'Uważaj na nowy obrus!|Watch out for the new tablecloth!',
    'Wyszyję gwiazdy na szaliku.|I’ll embroider stars on the scarf.',
    'Dzięki za inspirację!|Thanks for the inspiration!']
};
Object.assign(SEND,{opinion:'Jak ci się podoba?|How do you like it?',hang:'Wpadniesz dziś wieczorem?|Can you come over this evening?',formalHang:'Zapraszam dziś wieczorem.|Please come over this evening.'});
function pastimeLines(speak){
  for(const a of Object.values(PASTIMES))speak(COACH,[a.label,...a.actions]);
  for(const id of Object.keys(CITIZENS)){
    speak(id,NIGHT_TASTE[id].slice(1));
    if(CAST[id])speak(id,[SEND.opinion,SEND.hang,SEND.formalHang]);
  }
}

// The first reply fits the wish or boundary in the question. The presentation
// order is shuffled separately, so a warm answer isn't always on the left.
const LATE_OPTIONS={
  private:['To zostanie między nami.|This stays between us.','Jutro wszystkim opowiem!|I’ll tell everyone tomorrow!'],
  listen:['Jasne, słucham.|Of course, I’m listening.','Tylko krótko.|Make it quick.'],
  quiet:['Posiedźmy w ciszy.|Let’s sit in silence.','Włączę muzykę!|I’ll put some music on!'],
  help:['Zróbmy to razem.|Let’s do it together.','To twój problem.|That’s your problem.'],
  keep:['Zachowaj to na pamiątkę.|Keep it as a souvenir.','Wyrzuć to.|Throw it away.'],
  time:['Mamy czas.|We have time.','Szybciej, proszę.|Hurry up, please.'],
  brave:['Wierzę w ciebie.|I believe in you.','Może lepiej nie.|Maybe it’s best not to.'],
  music:['Włączę muzykę!|I’ll put some music on!','Posiedźmy w ciszy.|Let’s sit in silence.']
};
const LATE_TALKS={
  alex:[
    ['private','To jedyne zdjęcie taty. Zostanie między nami?|It’s my only photo of Dad. Can we keep this between us?','Ufam ci.|I trust you.','Schowam zdjęcie.|I’ll put the photo away.'],
    ['time','Jeszcze chwila na ostatnie zdjęcie?|A little longer for one last photo?','O, idealne światło!|Oh, perfect light!','Już za późno.|Too late now.']],
  ola:[
    ['brave','Boję się podróży. Myślisz, że dam radę?|I’m scared of the journey. Do you think I can do it?','Jutro kupię bilet.|I’ll buy a ticket tomorrow.','Chyba zostanę w domu.|I guess I’ll stay home.'],
    ['quiet','Cały dzień w kawiarni był hałas. Odpoczniemy?|The café was noisy all day. Can we rest?','Wreszcie cisza.|Quiet at last.','Znowu hałas…|More noise…']],
  bruno:[
    ['help','Mam jutro sto bułek do zrobienia. Pomożesz?|I have a hundred rolls to make tomorrow. Will you help?','Zostawię ci fartuch.|I’ll leave you an apron.','Czeka mnie długa noc.|I have a long night ahead.'],
    ['keep','Mam jeszcze stary przepis babci. Co z nim zrobić?|I still have Gran’s old recipe. What should I do with it?','Oprawię go w ramkę.|I’ll frame it.','To przecież pamiątka!|But it’s a keepsake!']],
  kasia:[
    ['music','Chcę jeszcze chwilę potańczyć. A ty?|I want to dance a little longer. What about you?','To nasz walc!|It’s our waltz!','Może jutro zatańczę.|Maybe I’ll dance tomorrow.'],
    ['brave','Jutro gram solo. Dam radę?|I’m playing a solo tomorrow. Can I do it?','Już mniej się boję.|I’m less afraid now.','Teraz boję się bardziej.|Now I’m even more scared.']],
  leon:[
    ['listen','Przeczytać ci mój najdłuższy wiersz?|Shall I read you my longest poem?','Pierwszy wers jest o tobie.|The first line is about you.','To tylko tytuł…|Just the title then…'],
    ['private','Nikt nie zna końca wiersza. Dochowasz tajemnicy?|Nobody knows how the poem ends. Can you keep a secret?','Tylko ty znasz ostatni wers.|Only you know the last line.','To jeszcze poczekam.|I’ll wait a bit longer then.']],
  maja:[
    ['quiet','Słyszysz nocne ptaki? Posłuchamy razem?|Can you hear the night birds? Shall we listen together?','To słowik!|That’s a nightingale!','Już nic nie słyszę.|I can’t hear anything now.'],
    ['help','Kto mi pomoże jutro posadzić róże?|Who’ll help me plant roses tomorrow?','Mam dwie łopaty!|I have two shovels!','Tyle pracy…|So much work…']],
  zofia:[
    ['listen','Opowiedzieć historię mojej pierwszej pocztówki?|Shall I tell you the story of my first postcard?','To było w Gdańsku.|It was in Gdańsk.','To długa historia.|It’s a long story.'],
    ['time','Mogę jeszcze spokojnie dokończyć list?|Can I take my time finishing this letter?','Dopiszę pozdrowienia.|I’ll add my regards.','Znowu błąd!|Another mistake!']],
  iga:[
    ['keep','W książce jest mój pierwszy rysunek. Co z nim zrobić?|My first drawing is in the book. What should I do with it?','Zrobię z niego zakładkę.|I’ll make it into a bookmark.','Ale to mój pierwszy kot!|But it’s the first cat I drew!'],
    ['private','Piszę książkę. To nasz sekret, dobrze?|I’m writing a book. Our secret, okay?','Dostaniesz pierwszy egzemplarz.|You’ll get the first copy.','Jeszcze nie teraz!|Not yet!']],
  franek:[
    ['brave','Jutro mój pierwszy wyścig. Spróbować?|My first race is tomorrow. Should I give it a go?','To płynę!|Then I’m in!','Teraz mam wątpliwości.|Now I’m having doubts.'],
    ['time','Mogę chwilę odpocząć po treningu?|Can I rest a moment after training?','Już mi lepiej.|I feel better already.','Jeszcze nie mam siły.|I still have no energy.']],
  bolek:[
    ['help','Tramwaj się zepsuł. Naprawimy go razem?|The tram broke. Shall we fix it together?','Podaj mi klej!|Pass me the glue!','Sam nie dam rady.|I can’t manage alone.'],
    ['listen','Opowiedzieć ci, jak powstał mój pierwszy model?|Shall I tell you how my first model came to be?','Wszystko zaczęło się od pudełka.|It all started with a box.','To może kiedy indziej.|Maybe another time then.']],
  ewa:[
    ['music','Zatańczymy jak w tym filmie?|Shall we dance like in that film?','Pokażę ci pierwszy krok.|I’ll show you the first step.','Koniec filmu…|End of the film…'],
    ['private','Znam koniec nowego filmu. Umiesz milczeć?|I know how the new film ends. Can you keep quiet?','To posłuchaj…|Then listen…','Nic nie powiem.|I won’t say anything.']],
  tadek:[
    ['keep','To mój pierwszy szalik. Co z nim zrobić?|It’s my first scarf. What should I do with it?','Zawiśnie nad stołem.|I’ll hang it over the table.','Tyle godzin pracy!|All those hours of work!'],
    ['quiet','Potrzebuję ciszy, żeby szyć. Możemy?|I need quiet to sew. Is that okay?','Słyszę nawet nitkę!|I can even hear the thread!','Znowu krzywo…|Crooked again…']]
};
const STAY='Mogę dziś u ciebie przenocować?|Can I stay over tonight?';
const STAY_YES='Jasne, masz tu koc.|Sure, here’s a blanket.';
const STAY_MORNING='Dzięki za nocleg!|Thanks for letting me stay!';
function lateLines(speak){
  for(const [id,rows] of Object.entries(LATE_TALKS)){
    speak(id,[STAY,STAY_MORNING]);
    for(const [,q,warm,cold] of rows)speak(id,[q,warm,cold]);
    if(CAST[id])speak(id,[STAY_YES,...Object.values(LATE_OPTIONS).flat()]);
  }
}

// Permanent purchases share the apartment save. Only beer is consumed.
const nightStock=(g,key)=>key==='vinyl'?Number(!!g.flat?.owned.vinyl):g.flat?.leisure?.[key]||0;
const nightAvailable=(g,key)=>Object.hasOwn(PASTIMES,key)&&(!PASTIMES[key].price||nightStock(g,key)>0);
const nightStore=place=>PASTIME_KEYS.filter(k=>PASTIMES[k].place===place);
function buyNight(g,key){
  if(!Object.hasOwn(PASTIMES,key))return false;
  const {place,price,label}=PASTIMES[key];
  if(!price||g.coins<price||(nightStock(g,key)&&key!=='beer'))return false;
  if(!atHome(g)&&!(g.stage==='visit'&&g.visit?.key===place))return false;
  if(key==='vinyl')return buyDecor(g,key);
  const a=apartment(g);
  (a.leisure??={})[key]=nightStock(g,key)+1;
  g.coins-=price;
  learn(g,COACH,label);
  return true;
}
function suggestedNight(g){
  const last=g.diary[g.day-2]?.evening?.activity;
  const keys=PASTIME_KEYS.filter(k=>nightAvailable(g,k)&&k!==last);
  return keys[drawSeed(g,'night-'+g.day)%keys.length];
}
const nightOpen=g=>g.stage==='evening'&&g.evening.step==='home'&&!supperGuest(g.evening)&&
  !['invite','formal'].includes(g.evening.reply);
function startPastime(g,key){
  if(!nightOpen(g)||!nightAvailable(g,key))return false;
  const e=g.evening,item=PASTIMES[key];
  if(key==='beer')g.flat.leisure.beer--;
  const index=deal(g,'do-'+key,[0,1,2]);
  e.activity={key,index,wrong:[]};e.step='pastime';
  learn(g,COACH,item.label);learn(g,COACH,item.actions[index]);
  return true;
}
function nightQuestion(g){
  const {key,index}=g.evening.activity,actions=PASTIMES[key].actions;
  const choices=shuffle(actions,drawSeed(g,'prompt-'+g.day+key));
  return {line:actions[index],choices,answer:choices.indexOf(actions[index])};
}
function tryPastime(g,n){
  const e=g.evening,a=e?.activity;
  if(g.stage!=='evening'||e.step!=='pastime'||![0,1,2].includes(n)||a.wrong.includes(n))return null;
  const t=nightQuestion(g),ok=n===t.answer;
  recallRecord(g,learn(g,COACH,t.line),ok,!!(a.usedHint||a.wrong.length),'kitchen');
  if(!ok){a.wrong.push(n);e.mistakes++;return false}
  if(a.key==='vinyl'&&g.bag?.record>0){a.recordBonus=4;g.coins+=a.recordBonus}
  e.step='share';
  if(!e.guest)finishPastime(g,'solo');
  return true;
}
function pastimeDateAllowed(g){
  const e=g.evening,id=e?.guest;
  return !!(g.stage==='evening'&&e.step==='share'&&g.friends[id]?.dating&&openHeart(g,id)&&!e.dated);
}
function finishPastime(g,choice){
  const e=g.evening,id=e?.guest,a=e?.activity;
  if(g.stage!=='evening'||!a||e.step!=='share')return false;
  if(!id?choice!=='solo':choice!=='friendly'&&!(choice==='date'&&pastimeDateAllowed(g)))return false;
  e.step='done';e.date=choice==='date';
  if(!id){learn(g,COACH,KITCHEN.night);return true}
  const item=PASTIMES[a.key],f=g.friends[id];
  a.favourite=NIGHT_TASTE[id][0]===a.key;
  a.reply=NIGHT_TASTE[id][PASTIME_KEYS.indexOf(a.key)+1];
  a.line=e.date?SEND.date:SEND.opinion;
  a.room=reaction(g,id);
  learn(g,g.me,a.line);learn(g,id,a.reply);
  if(a.room)learn(g,id,a.room.line);
  if(e.date){f.dates++;learn(g,id,DATE_YES)}
  (f||g.pals[id]).last=g.day;
  if(f)f.history.push({day:g.day,homeVisit:true,title:item.title+(e.date?' · Date':''),
    line:a.line,reply:a.reply,detail:item.moments[a.index]+(a.room?' '+a.room.text:'')});
  return true;
}

// Chapters and dates are never revoked. Hearts track how comfortable
// someone feels staying over, including friendship-only neighbours.
const hearts=f=>2*f.n+(f.dates||0)+(f.festivals||0)+(f.gifts||0)+(f.gift?1:0)+(f.heartChange||0);
const STAY_AT=8;
function stayCandidates(g){
  return Object.keys(CITIZENS).filter(id=>{
    const f=g.friends[id]||g.pals[id];
    return f&&f.n>=2&&hearts(f)>=STAY_AT&&id!==housemate(g);
  });
}
function offerStay(g){
  if(g.day===YEAR_END||g.diary[g.day-2]?.evening?.stay||g.inbox?.cue==='again')return;
  const eligible=stayCandidates(g);
  if(!eligible.length||drawSeed(g,'knock-'+g.day)%3)return;
  g.evening.visitor=eligible[drawSeed(g,'visitor-'+g.day)%eligible.length];
  learn(g,g.evening.visitor,STAY);
}
function canHost(g){
  const e=g.evening;
  return !!(g.stage==='evening'&&e.step==='home'&&e.visitor&&!e.guest&&!e.reply&&stayCandidates(g).includes(e.visitor));
}
function hostVisitor(g,accept){
  if(!canHost(g))return false;
  const e=g.evening,id=e.visitor;
  delete e.visitor;
  if(accept){
    e.guest=id;e.stay=true;
    learn(g,g.me,STAY_YES);learn(g,id,TEXTS.yes);
  }else{
    learn(g,g.me,SEND.pass);learn(g,id,TEXTS.no);
  }
  return true;
}
function startLateTalk(g){
  const e=g.evening,id=e?.guest;
  if(g.stage!=='evening'||!id||e.step!=='done'||e.late)return false;
  const index=deal(g,'late-'+id,[0,1]);
  e.late={index,order:shuffle([0,1],drawSeed(g,'replies-'+id+g.day))};
  e.step='late';learn(g,id,LATE_TALKS[id][index][1]);return true;
}
function replyLate(g,n){
  const e=g.evening,l=e?.late,id=e?.guest;
  if(g.stage!=='evening'||e.step!=='late'||!id||!l||l.delta||![0,1].includes(n))return false;
  const row=LATE_TALKS[id][l.index],f=g.friends[id]||g.pals[id];
  l.choice=l.order[n];l.delta=l.choice===0?2:-2;
  f.heartChange=(f.heartChange||0)+l.delta;
  f.lastNight={day:g.day,index:l.index,choice:l.choice,delta:l.delta};
  e.step='done';
  learn(g,g.me,LATE_OPTIONS[row[0]][l.choice]);learn(g,id,row[2+l.choice]);
  return true;
}

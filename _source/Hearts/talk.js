// A regular chat is free and has no right answer. The first field of each
// response is spoken by the player. The second belongs to the person asking.
function chat(key,question,a,echoA,b,echoB){
  return {key,question,answers:[[a,echoA],[b,echoB]]};
}
const CHATS={
  alex:[
    chat('camera','Wolisz robić zdjęcia czy pozować?|Would you rather take pictures or pose?',
      'Wolę robić zdjęcia.|I’d rather take pictures.','To ty trzymaj aparat!|Then you hold the camera!',
      'Mogę pozować.|I can pose.','Tylko bez sztucznego uśmiechu!|Just no fake smiles!'),
    chat('light','O której porze miasto jest najpiękniejsze?|When is the city at its most beautiful?',
      'O świcie.|At dawn.','Wtedy ulice są puste.|The streets are empty then.',
      'Po zmroku.|After dark.','Uwielbiam światła w oknach.|I love the lights in the windows.'),
    chat('album','Gdzie trzymasz stare zdjęcia?|Where do you keep old photos?',
      'W albumie.|In an album.','Mój tata też tak robi.|My dad does that too.',
      'W telefonie.|On my phone.','Ja ciągle je gubię.|I keep losing mine.'),
    chat('focus','Co mam sfotografować z bliska?|What should I photograph up close?',
      'Moje oczy.|My eyes.','Widzę w nich całe niebo.|I can see the whole sky in them.',
      'Moje buty.|My shoes.','Widać, że dużo chodzisz.|I can tell you walk a lot.')
  ],
  ola:[
    chat('train','W pociągu wolisz siedzieć przy oknie czy przy przejściu?|On a train, do you prefer a window or an aisle seat?',
      'Przy oknie.|By the window.','To będziemy się zmieniać.|Then we’ll take turns.',
      'Przy przejściu.|By the aisle.','Świetnie, okno jest moje!|Great, the window is mine!'),
    chat('foam','Co mam narysować na piance?|What should I draw in the foam?',
      'Serce.|A heart.','To akurat umiem!|I can actually do that!',
      'Kota.|A cat.','Wąsy robię wykałaczką.|I use a toothpick for the whiskers.'),
    chat('coast','Co zabierasz na plażę?|What do you take to the beach?',
      'Książkę.|A book.','Moje książki są pełne piasku.|My books are full of sand.',
      'Tylko ręcznik.|Just a towel.','A co z kanapkami?|What about sandwiches?'),
    chat('rush','Co cię rano budzi?|What wakes you up in the morning?',
      'Zapach kawy.|The smell of coffee.','U mnie pachnie już o piątej.|My place smells of coffee by five.',
      'Budzik.|An alarm clock.','Jeden wystarczy?|Is one enough?')
  ],
  bruno:[
    chat('crust','Co lubisz najbardziej w świeżym chlebie?|What do you like most about fresh bread?',
      'Chrupiącą skórkę.|The crunchy crust.','Słyszysz, jak chrupie?|Do you hear that crunch?',
      'Zapach.|The smell.','Tak pachniało u babci.|That’s how my gran’s place smelled.'),
    chat('filling','Z czym lubisz pączki?|What filling do you like in doughnuts?',
      'Z różą.|With rose jam.','To był pierwszy smak w naszej piekarni.|That was our bakery’s first flavour.',
      'Z czekoladą.|With chocolate.','Wtedy daję mniej cukru.|I use less sugar then.'),
    chat('bake','Co najpierw upieczemy?|What shall we bake first?',
      'Bułki.|Bread rolls.','Zrobię jedną w kształcie misia.|I’ll make one shaped like a little bear.',
      'Ciasto.|A cake.','Ty rozbijasz jajka.|You get to crack the eggs.'),
    chat('midnight','Co jesz w środku nocy?|What do you eat in the middle of the night?',
      'Kanapkę.|A sandwich.','To jak ja po pracy.|Just like me after work.',
      'Nic, wtedy śpię.|Nothing, I’m asleep then.','Zazdroszczę ci trochę.|I’m a little jealous.')
  ],
  kasia:[
    chat('tempo','Jak mam zagrać ten fragment?|How should I play this part?',
      'Trochę wolniej.|A little slower.','Teraz słychać każdą nutę.|Now you can hear every note.',
      'Jeszcze szybciej!|Even faster!','Moje palce ledwo nadążają!|My fingers can barely keep up!'),
    chat('audience','Gdzie usiądziesz na koncercie?|Where will you sit at the concert?',
      'W pierwszym rzędzie.|In the front row.','Będę na ciebie patrzeć.|I’ll be looking at you.',
      'Z tyłu.|At the back.','Stamtąd najlepiej słychać skrzypce.|That’s where the violin sounds best.'),
    chat('song','Śpiewasz czasem pod prysznicem?|Do you ever sing in the shower?',
      'Codziennie!|Every day!','Czyli też masz swoje próby!|So you have rehearsals too!',
      'Tylko w myślach.|Only in my head.','Sąsiedzi mają szczęście.|Your neighbours are lucky.'),
    chat('noise','Jak brzmi dla ciebie Warszawa?|What does Warsaw sound like to you?',
      'Jak tramwaj.|Like a tram.','Ten pisk na zakręcie!|That squeal on the bend!',
      'Jak deszcz.|Like rain.','Już słyszę rytm.|I can hear the rhythm already.')
  ],
  leon:[
    chat('paper','Na czym najlepiej pisać wiersze?|What’s best for writing poems on?',
      'Na bilecie.|On a ticket.','Mało miejsca, mało słów.|Little space, few words.',
      'Na dłoni.|On your hand.','Byle nie padało.|As long as it doesn’t rain.'),
    chat('last','Co robisz, gdy ucieknie ci ostatni tramwaj?|What do you do if you miss the last tram?',
      'Wracam pieszo.|I walk home.','Znam skrót przez park.|I know a shortcut through the park.',
      'Dzwonię po taksówkę.|I call a taxi.','Ja dzwonię do mamy.|I call my mum.'),
    chat('rhyme','Co się rymuje ze słowem „kot”?|What rhymes with the word “kot” (cat)?',
      'Płot.|Fence.','Kot wskoczył na płot.|The cat jumped onto the fence.',
      'Lot.|Flight.','Kot wykupił lot do Rzymu.|The cat booked a flight to Rome.'),
    chat('silence','Czy w tramwaju lubisz rozmawiać?|Do you like talking on the tram?',
      'Zależy z kim.|It depends who with.','Dobra odpowiedź.|Good answer.',
      'Wolę słuchać.|I prefer to listen.','Tak właśnie zbieram pomysły.|That’s how I collect ideas.')
  ],
  maja:[
    chat('mint','Co posadzimy na balkonie?|What shall we plant on the balcony?',
      'Miętę.|Mint.','Będzie do herbaty.|We’ll have some for tea.',
      'Pomidory.|Tomatoes.','Potrzebujemy dużej doniczki.|We need a big pot.'),
    chat('colour','Jaki kolor ma mieć bukiet?|What colour should the bouquet be?',
      'Żółty.|Yellow.','Jak małe słońce!|Like a little sun!',
      'Biały.|White.','Dodam gałązkę mięty.|I’ll add a sprig of mint.'),
    chat('plant','Rozmawiasz ze swoimi roślinami?|Do you talk to your plants?',
      'Codziennie!|Every day!','Moje znają wszystkie plotki.|Mine know all the gossip.',
      'Tylko w myślach.|Only in my head.','Ciekawe, czy cię słyszą.|I wonder if they can hear you.'),
    chat('berry','Co zrobimy z pierwszą truskawką?|What shall we do with the first strawberry?',
      'Podzielimy się.|We’ll share it.','Kroję ją na pół.|I’m cutting it in half.',
      'Jest dla ciebie.|It’s for you.','Następna jest twoja.|The next one is yours.')
  ],

  zofia:[
    chat('mail','Wolisz listy czy pocztówki?|Do you prefer letters or postcards?',
      'Listy.|Letters.','Mieszczą więcej tajemnic.|They hold more secrets.',
      'Pocztówki.|Postcards.','Mam jedną sprzed wojny.|I have one from before the war.'),
    chat('stamp','Który znaczek nakleić?|Which stamp should I put on?',
      'Ten z kotem.|The one with the cat.','Ma wąsy jak mój dziadek.|It has whiskers like my grandad.',
      'Ten z mostem.|The one with the bridge.','To mój ulubiony most.|That’s my favourite bridge.'),
    chat('ink','Czym podpisujesz kartki?|What do you use to sign cards?',
      'Ołówkiem.|A pencil.','Łatwo poprawić błąd.|It’s easy to fix a mistake.',
      'Piórem.|A fountain pen.','Poczekaj, aż atrament wyschnie.|Wait for the ink to dry.')
  ],
  iga:[
    chat('page','Czego używasz jako zakładki?|What do you use as a bookmark?',
      'Biletu.|A ticket.','Wiem już, dokąd jeździsz!|Now I know where you travel!',
      'Liścia.|A leaf.','Mam dla ciebie liść dębu.|I have an oak leaf for you.'),
    chat('books','Co czytasz przed snem?|What do you read before bed?',
      'Wiersze.|Poems.','Znam jeden na pamięć.|I know one by heart.',
      'Kryminały.|Crime novels.','I możesz potem zasnąć?|And you can fall asleep afterwards?'),
    chat('cover','Po czym poznajesz dobrą książkę?|How do you recognise a good book?',
      'Po okładce.|By the cover.','To czasem pułapka!|Sometimes that’s a trap!',
      'Po pierwszym zdaniu.|By the first sentence.','Przeczytam ci jedno.|I’ll read you one.')
  ],
  franek:[
    chat('swim','Gdzie najchętniej pływasz?|Where do you most enjoy swimming?',
      'W jeziorze.|In a lake.','Też lubię ciszę nad wodą.|I like the quiet by the water too.',
      'Na basenie.|At the pool.','Rano jest pusty.|It’s empty in the morning.'),
    chat('ferry','Co zabieramy na prom?|What shall we bring on the ferry?',
      'Aparat.|A camera.','Zrobimy zdjęcie z pokładu.|We’ll take a picture from the deck.',
      'Kanapki.|Sandwiches.','Tylko uważaj na mewy!|Just watch out for the seagulls!'),
    chat('water','Jak wchodzisz do zimnej wody?|How do you get into cold water?',
      'Powoli.|Slowly.','Ja zaczynam od jednej łapy.|I start with one paw.',
      'Od razu!|All at once!','To się nazywa odwaga!|Now that’s courage!')
  ],
  bolek:[
    chat('toy','Co mam zrobić z resztek drewna?|What should I make from the wood scraps?',
      'Mały tramwaj.|A little tram.','Mam już koła!|I already have the wheels!',
      'Półkę.|A shelf.','Przyda się Idze.|Iga could use it.'),
    chat('paint','Jak pomalujemy dach modelu?|How shall we paint the roof of the model?',
      'W paski.|Striped.','Przyda się taśma.|We’ll need tape.',
      'W kropki.|Polka dots.','Będzie jak biedronka!|It’ll look like a ladybird!'),
    chat('creak','Słyszysz, jak coś skrzypi?|Can you hear something creaking?',
      'To drzwi.|It’s the door.','Mam trochę oleju.|I have a little oil.',
      'To chyba moje buty.|I think it’s my shoes.','A ja już szukam młotka!|And here I am looking for a hammer!')
  ],
  ewa:[
    chat('film','Co puścić w piątek w kinie?|What should I show at the cinema on Friday?',
      'Komedię.|A comedy.','Przyda nam się trochę śmiechu.|We could use a laugh.',
      'Horror.|A horror film.','Dobrze, ale zostawiam światło.|All right, but I’m leaving a light on.'),
    chat('subtitles','Wolisz film z napisami czy z dubbingiem?|Do you prefer subtitles or dubbing?',
      'Z napisami.|With subtitles.','Lubię słyszeć prawdziwe głosy.|I like hearing the original voices.',
      'Z dubbingiem.|Dubbed.','Wtedy widać każdy gest.|Then you can catch every gesture.'),
    chat('credit','Zostajesz do końca napisów?|Do you stay until the credits end?',
      'Zawsze.|Always.','Czasem jest jeszcze jedna scena.|Sometimes there’s one more scene.',
      'Zależy z kim.|It depends who with.','Ze mną do końca!|With me, right to the end!')
  ],
  tadek:[
    chat('sew','Co wszyjemy do płaszcza?|What shall we sew into the coat?',
      'Dużą kieszeń.|A big pocket.','Zmieści się cała książka.|A whole book will fit.',
      'Małą kieszonkę.|A tiny pocket.','W sam raz na klucz.|Just right for a key.'),
    chat('scarf','Jaki szalik ci się marzy?|What’s your dream scarf like?',
      'W paski.|Striped.','Zacznę od zielonego paska.|I’ll start with a green stripe.',
      'W kropki.|Polka dots.','Mam taki sam!|I have one just like that!'),
    chat('thread','Umiesz przyszyć guzik?|Can you sew on a button?',
      'Jasne!|Of course!','To ja nawlekę igłę.|I’ll thread the needle then.',
      'Pokażesz mi?|Will you show me?','Zaczniemy od supełka.|We’ll start with a little knot.')
  ]
};

// Private questions for established couples. Keep them out of friendship
// dialogue, including when two people have previously dated.
const QUIET_DATES={
  alex:[
    ['A frame for two','Alex props the camera on his bag. The little red light starts blinking.',
      chat('timer','Jak pozujemy do wspólnego zdjęcia?|How shall we pose for our photo together?',
      'Przytul mnie.|Give me a hug.','Jeszcze chwila, nie puszczaj.|One more moment, don’t let go.',
      'Zróbmy śmieszne miny.|Let’s make silly faces.','To zdjęcie idzie na lodówkę!|This one’s going on the fridge!')],
    ['One print','Two tiny prints slide out of a paper sleeve. Alex turns one over and hands you a pen.',
      chat('caption','Co napiszemy z tyłu zdjęcia?|What shall we write on the back of the photo?',
      'Nasze imiona.|Our names.','I małe serce między nimi.|And a little heart between them.',
      'Dzisiejszą datę.|Today’s date.','Za rok zrobimy drugie.|In a year we’ll take another one.')]
  ],
  ola:[
    ['A paper boat','Ola pulls a folded timetable from her coat. She’s circled two trains to the coast.',
      chat('seaside','Którym pociągiem pojedziemy nad morze?|Which train shall we take to the seaside?',
      'Pierwszym.|The first one.','Zrobię kawę na drogę.|I’ll make coffee for the trip.',
      'Nocnym.|The night train.','Obudzimy się nad morzem.|We’ll wake up by the sea.')],
    ['One free morning','Ola has traded her early shift. She slips the pencil from behind her ear and opens her calendar.',
      chat('sunday','Jak spędzimy wolny poranek?|How shall we spend a free morning?',
      'Śniadanie w łóżku.|Breakfast in bed.','Tym razem ty robisz kawę.|This time you make the coffee.',
      'Chodźmy na spacer.|Let’s go for a walk.','Bez mapy i bez planu!|No map and no plan!')]
  ],
  bruno:[
    ['A recipe for two','Bruno has brought a paper bag with a little heart drawn over a grease spot.',
      chat('heart','Zgadniesz, co dla ciebie upiekłem?|Can you guess what I baked for you?',
      'Ciasto.|A cake.','Tak, z twoimi ulubionymi owocami.|Yes, with your favourite fruit.',
      'Bułki.|Bread rolls.','Prawie! To małe ciasto w kształcie bułki.|Almost! It’s a tiny cake shaped like a roll.')],
    ['The night shift','Tomorrow Bruno finishes baking just as the first tram comes over the bridge.',
      chat('early','Spotkamy się po mojej zmianie?|Shall we meet after my shift?',
      'O świcie.|At dawn.','Pokażę ci, jak budzi się miasto.|I’ll show you how the city wakes up.',
      'Najpierw się wyśpij.|Get some sleep first.','Dobrze, zadzwonię po obiedzie.|Okay, I’ll call after lunch.')]
  ],
  kasia:[
    ['A private encore','Kasia taps three notes against your palm. They sound oddly familiar.',
      chat('duet','Zatańczymy do mojej melodii?|Shall we dance to my tune?',
      'Tylko z tobą.|Only with you.','Poprowadzę cię.|I’ll lead you.',
      'Może innym razem.|Maybe another time.','To dziś tylko posłuchaj.|Then just listen today.')],
    ['A title in pencil','Kasia has written a piece for the two of you. Above the first bar she’s left a blank.',
      chat('title','Jak nazwiemy nasz walc?|What shall we call our waltz?',
      'Pierwszy śnieg.|First Snow.','Tak cicho się zaczyna.|It starts so quietly.',
      'Ostatni tramwaj.|The Last Tram.','Na końcu dodam dzwonek!|I’ll put a bell at the end!')]
  ],
  leon:[
    ['An extra stop','Leon folds a ticket into a heart. One sentence is still visible along the crease.',
      chat('poem','Mam przeczytać ci mój nowy wiersz?|Shall I read you my new poem?',
      'Tak, ale po cichu.|Yes, but quietly.','Tylko ty mnie usłyszysz.|Only you will hear me.',
      'Wolę przeczytać go w domu.|I’d rather read it at home.','Zostawię go w twojej kieszeni.|I’ll leave it in your pocket.')],
    ['A long way home','For once, Leon has an evening off and no timetable in his pocket.',
      chat('walk','Którędy wracamy dziś do domu?|Which way shall we go home today?',
      'Przez park.|Through the park.','Tam mogę wziąć cię za rękę.|I can hold your hand there.',
      'Nad Wisłą.|Along the Vistula.','Policzymy światła na moście.|We’ll count the lights on the bridge.')]
  ],
  maja:[
    ['A pocket garden','Maja shows you a tiny envelope. On the front she’s drawn a balcony with two chairs.',
      chat('seeds','Co będzie rosło pod naszym oknem?|What will grow under our window?',
      'Róże.|Roses.','Wybiorę takie bez kolców.|I’ll choose some without thorns.',
      'Słoneczniki.|Sunflowers.','Będą wyższe od nas!|They’ll be taller than us!')],
    ['A small promise','Maja takes a flower out of her notebook. The stem is bent but every petal is in place.',
      chat('petal','Gdzie schowamy ten kwiat na pamiątkę?|Where shall we keep this flower as a memento?',
      'W albumie.|In an album.','Obok naszego zdjęcia.|Next to our photo.',
      'W książce.|In a book.','Będzie na nas czekał między stronami.|It’ll wait for us between the pages.')]
  ]
};
const GOODBYES=[
  EXTRA.lines[13],
  'Do następnego razu!|Until next time!',
  'Daj znać, jak dotrzesz do domu.|Let me know when you get home.',
  'Miło było pogadać.|It was nice to chat.',
  'Trzymaj się!|Take care!'
];
function talkLines(speak){
  for(const [id,lines] of Object.entries(CHATS)){
    for(const entry of [...lines,...(QUIET_DATES[id]||[]).map(row=>row[2])]){
      speak(id,entry.question);
      for(const [line,reply] of entry.answers){
        speak(id,reply);
        for(const me of IDS)if(me!==id)speak(me,line);
      }
    }
    if(CAST[id])speak(id,GOODBYES);
  }
}

// Mix the save seed with a named stream. Opening a drawer or restoring a
// save must never deal another question or change tonight's visitor.
function drawSeed(g,key){
  let h=g.seed>>>0;
  for(const c of key)h=Math.imul(h^c.charCodeAt(0),16777619);
  h=Math.imul(h^(h>>>16),0x7feb352d);
  h=Math.imul(h^(h>>>15),0x846ca68b);
  return (h^(h>>>16))>>>0;
}
function deal(g,stream,keys){
  const decks=g.decks??={};
  const bag=decks[stream]??={left:[],round:0};
  if(!bag.left.length){
    bag.left=shuffle(keys,drawSeed(g,stream+':'+bag.round++));
    if(bag.left[0]===bag.last&&bag.left.length>1)bag.left.push(bag.left.shift());
  }
  return bag.last=bag.left.shift();
}
const drawChat=(g,id)=>deal(g,'chat-'+id,CHATS[id].map(c=>c.key));
const chatEntry=(id,key)=>CHATS[id].find(c=>c.key===key);
function openChat(g){
  const v=g.visit;
  if(g.stage!=='visit'||!v?.done||v.chat||!CHATS[v.id])return false;
  v.chat={key:drawChat(g,v.id),choice:null};
  learn(g,v.id,chatEntry(v.id,v.chat.key).question);
  return true;
}
function answerChat(g,n){
  const v=g.visit;
  if(g.stage!=='visit'||!v?.done||v.chat?.choice!==null||![0,1].includes(n))return false;
  v.chat.choice=n;
  const [a,b]=chatEntry(v.id,v.chat.key).answers[n];
  learn(g,g.me,a);learn(g,v.id,b);
  (g.pals[v.id]||g.friends[v.id]).lastChat={...v.chat,day:g.day};
  return true;
}
function suggestOuting(g,id){
  const seen=g.friends[id].outings;
  if(!seen.includes(4))return 4;
  const pool=shuffle([0,1,2,3,4],drawSeed(g,'outing-'+id+':'+seen.length));
  return pool.find(i=>!seen.includes(i))??pool.find(i=>i!==seen.at(-1));
}
function dateStory(s){
  const extra=QUIET_DATES[s.id]?.find(row=>row[2].key===s.topic);
  if(extra){
    const [title,frame,{question,answers}]=extra;
    return {title,frame,question,answers:answers.map(([line,echo])=>({line,echo,detail:frame}))};
  }
  const [title,question,frame,...raw]=LOCAL_DATES[s.key];
  return {title,question,frame,answers:raw.map(([index,detail])=>({line:DATE_REPLIES[index],detail}))};
}
const farewellLine=s=>s.parting||EXTRA.lines[s.farewell];

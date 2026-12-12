// Each personal thread is tied to a route chosen in chapter two. The
// recipient's first decision in the thread is remembered at the reunion.
const NOTES={
  come:'Chętnie!|I’d love to!',
  time:'Potrzebuję trochę czasu.|I need a little time.',
  listen:'Słucham cię.|I’m listening.',
  help:'Mogę pomóc?|Can I help?',
  sorry:'Przepraszam. To moja wina.|I’m sorry. It’s my fault.',
  ask:'Porozmawiajmy o tym.|Let’s talk about it.',
  later:'Spóźnię się. Zaczekasz?|I’ll be late. Will you wait?',
  pass:'Nie dam dziś rady.|I can’t make it today.',
  askHelp:'Pomożesz mi?|Will you help me?',
  femaleFriends:'Spędźmy ten wieczór jako przyjaciółki.|Let’s spend this evening as friends.',
  friends:'Spędźmy ten wieczór jako przyjaciele.|Let’s spend this evening as friends.',
  date:'Chcę iść z tobą na randkę.|I want to go on a date with you.',
  leave:'Nie dzisiaj, dziękuję.|Not today, thanks.'
};
const THREADS={
  alex:{
    title:'The missing photographer',place:'river',
    route:['Pamiętasz ten most nad Wisłą?|Remember that bridge over the Vistula?','Pamiętasz ten staw w parku?|Remember that pond in the park?'],
    secret:'Tata bał się aparatu tak jak ja.|Dad was as afraid of the camera as I am.',
    conflict:'To zdjęcie miało zostać między nami.|That photo was meant to stay between us.',
    repair:'Wystarczy, że zapytasz.|You just need to ask.',
    task:'Mogę zrobić nam zdjęcie?|May I take a picture of us?',
    echo:['Teraz moja kolej, żeby słuchać.|Now it’s my turn to listen.','Statyw już stoi.|The tripod is ready.'],
    friends:'Wyślę ci odbitkę.|I’ll send you a print.',
    love:'Chcę mieć to zdjęcie przy sobie.|I want to keep this photo close.',
    setup:'Alex slides a contact sheet over. His father is missing from every birthday photo except the one reflected in a teaspoon.',
    tension:'You put a proof in the café display. He takes it down and smooths the bent corner with a paw.',
    fix:'The print goes back into its envelope. Together you mark a small pile of pictures that can go on the wall.',
    memory:['You listened until the room went quiet. Now he waits for your nod before touching the shutter.','You volunteered to carry the tripod. He has fixed its short leg with a folded tram ticket.'],
    ending:['You trade prints. A pigeon occupies the best spot in both.','When the timer clicks, he is looking at you instead of the lens.'],
    object:'Two prints'
  },
  ola:{
    title:'A seat by the sea',place:'tram',
    route:['Mam jeszcze ten papierowy bilet.|I still have that paper ticket.','Przyszło powiadomienie o zniżce.|The discount alert came through.'],
    secret:'Kiedyś wysiadłam przed odjazdem.|Once I got off before the train left.',
    conflict:'Nie chcę, żeby ktoś decydował za mnie.|I don’t want someone else deciding for me.',
    repair:'Sama wybiorę godzinę.|I’ll choose the time myself.',
    task:'Czy mogę zmienić rezerwację?|Can I change my reservation?',
    echo:['Dziękuję, że mam czas do namysłu.|Thanks for giving me time to think.','Sprawdzimy razem rozkład?|Shall we check the timetable together?'],
    friends:'Przywiozę ci muszelkę.|I’ll bring you a seashell.',
    love:'Następnym razem jedziemy razem.|Next time we’re going together.',
    setup:'Ola sends a photo of a tiny tin. Under her tips is a list of the stops between Warsaw and the sea, each ticked off in pencil.',
    tension:'You wrote an early train on her calendar. A red circle appears around the hour, then a question mark.',
    fix:'You rub out the time. Ola picks a slower train with a full hour in a town where her aunt used to live.',
    memory:['You gave her time. She has picked a window seat and a morning to herself.','You offered to help. She hands you a timetable with two trains circled for a second opinion.'],
    ending:['From the platform she throws you a paper boat folded from a spare timetable.','Two seat numbers appear on your phone. The second ticket is for a trip you will plan together.'],
    object:'A folded boat'
  },
  bruno:{
    title:'The stain on the recipe',place:'bakery',
    route:['Czuję zapach imbiru.|I can smell the ginger.','Została skórka z pomarańczy.|There’s some orange peel left.'],
    secret:'To ja rozlałem mleko na przepis.|I was the one who spilled milk on the recipe.',
    conflict:'To nie jest przepis na sprzedaż.|This recipe isn’t for sale.',
    repair:'Najpierw zapytajmy moją siostrę.|Let’s ask my sister first.',
    task:'Ile łyżek miodu dodamy?|How many spoonfuls of honey shall we add?',
    echo:['Siostra też chce opowiedzieć swoją wersję.|My sister wants to tell her side too.','Mam dla ciebie drugi fartuch.|I have a second apron for you.'],
    friends:'Ten kawałek jest dla ciebie.|This slice is for you.',
    love:'Zostań ze mną do rana.|Stay with me until morning.',
    setup:'Bruno holds the stained card up to the oven light. Someone has traced a tiny outline of the missing line on the back.',
    tension:'You sketch a price tag for the cake. Bruno puts the card in his apron pocket and turns the sign to closed.',
    fix:'His sister pencils in the missing measure. You agree to keep the cake for Sunday breakfast.',
    memory:['Your patience made room for his sister. She brings a photo of their first burnt loaf.','You volunteered for kitchen duty. The flour on your apron already looks like a map of Poland.'],
    ending:['You all leave one slice on the blue plate for the neighbour downstairs.','A night of baking ends with a sleepy dance between the flour sacks.'],
    object:'The family recipe'
  },
  kasia:{
    title:'A private rehearsal',place:'hall',
    route:['Wciąż słyszę rytm tej łyżki.|I still hear the rhythm of that spoon.','Śnieg pada w rytmie walca.|Snow is falling in waltz time.'],
    secret:'Po przesłuchaniu schowałam skrzypce na rok.|After the audition I put my violin away for a year.',
    conflict:'To miała być próba bez publiczności.|This was supposed to be a rehearsal without an audience.',
    repair:'Zagrajmy tylko dla siebie.|Let’s play just for ourselves.',
    task:'Zostaniesz do ostatniej nuty?|Will you stay until the last note?',
    echo:['Ta cisza bardzo mi pomogła.|That silence really helped me.','Możesz odwracać strony?|Can you turn the pages?'],
    friends:'To były najlepsze brawa.|That was the best applause.',
    love:'Zatańczysz ze mną?|Will you dance with me?',
    setup:'Kasia sends a voice note. First a breath, then a tuning peg squeaks. A single clear note lasts until the recording cuts out.',
    tension:'Two friends arrive with flowers after you mentioned the rehearsal. Kasia lowers her bow.',
    fix:'The flowers wait outside with the audience. She nods once, draws the bow and starts again.',
    memory:['You sat in silence that night. She saves you the chair nearest the music stand.','You offered a spare pair of paws. The sheet music has a tiny star where you should turn the page.'],
    ending:['Only one pair of paws claps. She takes an enormous bow anyway.','She sets the violin down and hums the waltz, guiding you around the empty hall.'],
    object:'An eight-bar waltz'
  },
  leon:{
    title:'A poem on the night tram',place:'tram',
    route:['W kawiarni pamiętają naszą rozmowę.|They remember our conversation at the café.','Mam odpowiedź na naszą wiadomość.|I have a reply to our message.'],
    secret:'Pisałem te wiersze w szpitalu.|I wrote those poems in the hospital.',
    conflict:'Nie chcę czytać tego przez mikrofon.|I don’t want to read this into a microphone.',
    repair:'Usiądźmy na ostatnim siedzeniu.|Let’s sit in the back seat.',
    task:'Na którym przystanku się spotkamy?|Which stop shall we meet at?',
    echo:['Dziś mogę przeczytać ci cały wiersz.|Today I can read you the whole poem.','Bilety są już w kolejności.|The tickets are in order now.'],
    friends:'Ten wiersz jest o przyjaźni.|This poem is about friendship.',
    love:'Ostatni wers jest o tobie.|The last line is about you.',
    setup:'A strip of old tickets fans out across the dashboard. Each poem starts with the number of his mother’s room.',
    tension:'You booked him a slot at an open mic without asking. Leon folds the flyer into a square smaller than a fare ticket.',
    fix:'You cancel the slot. The tram at the terminus is empty except for the two of you and the squeak of the doors.',
    memory:['You let him talk at his own pace. This time he brings the whole poem.','You offered to sort the tickets. They are numbered in the corner in your handwriting.'],
    ending:['He signs the last ticket and tucks it into your book as a bookmark.','When he reaches the last line, your reflection in the window is holding his paw.'],
    object:'A signed ticket'
  },
  maja:{
    title:'The spare garden key',place:'florist',
    route:['Zioła już pachną.|The herbs already smell good.','Na ławce jest miejsce dla nas.|There’s room for us on the bench.'],
    secret:'Pierwsza roślina od mamy uschła.|The first plant Mum gave me dried up.',
    conflict:'Nie mogę podlewać wszystkiego sama.|I can’t water everything on my own.',
    repair:'Ułóżmy razem plan.|Let’s make a plan together.',
    task:'Kto podleje kwiaty w sobotę?|Who will water the flowers on Saturday?',
    echo:['Dobrze, że wtedy mogłam się wygadać.|I’m glad I could talk it out then.','Zostawiłam dla ciebie klucz.|I left a key for you.'],
    friends:'Teraz każdy ma swój dzień.|Now everyone has their own day.',
    love:'Niedziela jest tylko dla nas.|Sunday is just for us.',
    setup:'Maja sends a picture of two pots. The empty one still has her mother’s handwriting on a tiny wooden label.',
    tension:'You added more seedlings to the shared garden. When Maja asks whose turn it is to water them, everyone looks at her.',
    fix:'You take the first shift. One by one, the neighbours write their names on a calendar by the gate.',
    memory:['You gave her time to talk. She trusts you to hand out the new keys.','You offered to help. A key on a green ribbon is ready for you.'],
    ending:['The watering rota fills up. Maja gets her first Saturday off.','The two of you sit on the back step, sharing the first cup of mint tea.'],
    object:'A spare key'
  }
};
const PROJECTS={
  zofia:['Letters to the neighbourhood','street','Pomożesz mi roznieść listy?|Will you help me deliver the letters?','Wszystkie listy dotarły!|All the letters arrived!','A mail slot in the café will reunite lost letters with their owners.','A small blue letter box with a mermaid stamp'],
  iga:['One more shelf','library','Gdzie postawimy biblioteczkę?|Where shall we put the little library?','Ktoś już wypożyczył książkę!|Someone has already borrowed a book!','There’s just enough room for a book box beneath the oak beside a bench. Iga has brought the books.','A violet lending library under an oak tree'],
  franek:['A gallery afloat','river','Pomożesz mi wybrać zdjęcia?|Will you help me choose the photos?','Wystawa jest otwarta!|The exhibition is open!','The river gallery needs a second exhibition. The windows are wide enough for a row of portraits.','A glowing photo exhibition on the ferry'],
  bolek:['Next stop, the toy shop','shop','Czy ten wagon pasuje?|Does this carriage fit?','Tramwaj rusza!|The tram is setting off!','Bolek is adding a second carriage to his father’s little tram.','A red wooden tram with its new carriage'],
  ewa:['A wedding on the river','cinema','Urządzimy pokaz pod gwiazdami?|Shall we hold a screening under the stars?','Film już się zaczyna.|The film is starting.','The couple from the wedding reel would love a screening on the riverbank.','An outdoor film screen beside the Vistula'],
  tadek:['One long winter','shop','Możesz przytrzymać koniec szalika?|Can you hold the end of the scarf?','To nasz wspólny rekord!|It’s our record together!','Tadek wants the scarf to reach the next square. Help him stitch the final section.','A bright striped scarf that wraps around the square']
};
const PLANS=[
 ['A night walk','river','Przejdziemy się nad Wisłą?|Shall we walk along the Vistula?','O której wracamy?|What time are we going back?','The lights of the bridge break into pieces on the dark water.','You take turns skipping stones until the streetlights flicker on.','You walk home the long way, paw in paw.'],
 ['An old film','cinema','Idziemy do kina?|Shall we go to the cinema?','Gdzie usiądziemy?|Where shall we sit?','Someone has left a box of vintage film posters in the foyer.','You compete to invent a funnier title for each poster.','Two paws meet in the popcorn tub just as the lights go down.'],
 ['The last tram','tram','Przejedziemy się tramwajem?|Shall we take a tram ride?','Którędy wracamy?|Which way are we going home?','An almost empty tram arrives just as the clock strikes eight.','You race to spot the strangest shop sign along the route.','You draw a heart in the mist on the glass. A second heart appears beside it.'],
 ['A table for two','bistro','Zjemy razem kolację?|Shall we have dinner together?','Co zamawiamy?|What are we ordering?','The bistro has one free table near the kitchen. The smell of fresh dill fills the room.','You trade a taste of each dish and try to guess the secret ingredient.','Two spoons meet over the last bite of dessert.'],
 ['A book exchange','library','Spotkamy się w bibliotece?|Shall we meet in the library?','Co dziś czytamy?|What are we reading today?','Each of you hides a favourite book behind your back.','The books turn out to be different editions of the same story.','There is a pressed flower tucked inside the dedication.'],
 ['By the café window','cafe','Masz ochotę na kawę?|Would you like some coffee?','Kawa czy herbata?|Coffee or tea?','By the time you arrive, the last train has gone. The café is almost yours.','You decide to learn the names of all the cakes.','The barista leaves you two tiny heart-shaped biscuits.']
];
function personalLines(speak){
  for(const [id,t] of Object.entries(THREADS)){
    speak(id,[t.route,t.secret,t.conflict,t.repair,t.task,t.echo,t.friends,t.love]);
    speak(id,Object.values(NOTES));
  }
  for(const [id,p] of Object.entries(PROJECTS))speak(id,p.slice(2,4));
  for(const id of Object.keys(CITIZENS))speak(id,PLANS.map(p=>p[2]));
  for(const p of PLANS)speak(COACH,p[3]);
}
// Spoken responses belong to the playable character. Pair indices are also
// saved with the memory, so a later message can refer to the exact decision.
const REPLIES={
  alex:['Tak, ale bez lampy.|Yes, but without flash.','Ustawmy aparat na moście.|Let’s set up the camera on the bridge.'],
  ola:['Tak, w kasie na dworcu.|Yes, at the station ticket office.','Spróbuj przez internet.|Try online.'],
  bruno:['Dodajmy dwie łyżki.|Let’s add two spoonfuls.','Jedna łyżka wystarczy.|One spoonful is enough.'],
  kasia:['Tak, wierzę w ciebie.|Yes, I believe in you.','Zostanę do końca.|I’ll stay until the end.'],
  leon:['Przy moście, o szóstej.|By the bridge at six.','Przy parku, o siódmej.|By the park at seven.'],
  maja:['Ja podleję kwiaty.|I’ll water the flowers.','Zróbmy to razem.|Let’s do it together.'],
  zofia:['Zacznę od kawiarni.|I’ll start with the café.','Pójdę na rynek.|I’ll go to the square.'],
  iga:['Pod drzewem.|Under the tree.','Obok ławki.|By the bench.'],
  franek:['Zacznijmy od zdjęcia mostu.|Let’s start with the bridge photo.','Pokażmy zdjęcie promu.|Let’s show the ferry photo.'],
  bolek:['Tak, pasuje idealnie.|Yes, it fits perfectly.','Sprawdźmy jeszcze raz.|Let’s check again.'],
  ewa:['Tak, nad rzeką.|Yes, by the river.','Zaproszę sąsiadów.|I’ll invite the neighbours.'],
  tadek:['Tak, już trzymam.|Yes, I’ve got it.','Pomożesz mi?|Will you help me?'],
  0:['O dziewiątej.|At nine.','Za pół godziny.|In half an hour.'],
  1:['W pierwszym rzędzie.|In the front row.','Może z tyłu?|How about the back?'],
  2:['Przez park.|Through the park.','Nad rzeką.|Along the river.'],
  3:['Poproszę pierogi.|Dumplings, please.','Może zupę?|How about soup?'],
  4:['Wiersze o Warszawie.|Poems about Warsaw.','Coś o podróżach.|Something about travel.'],
  5:['Poproszę kawę.|Coffee, please.','Herbatę bez cukru.|Tea without sugar.']
};
const AFTER={
  alex:['Ta fotografia nie potrzebowała lampy.|That photo didn’t need a flash.','Most wygląda pięknie na zdjęciu.|The bridge looks beautiful in the picture.'],
  ola:['W kasie nie było kolejki.|There was no queue at the ticket office.','Nowy bilet mam w telefonie.|The new ticket is on my phone.'],
  bruno:['Dwie łyżki to dobry pomysł.|Two spoonfuls worked well.','Jedna łyżka naprawdę wystarczyła.|One spoonful really was enough.'],
  kasia:['Twoje słowa dały mi odwagę.|Your words gave me courage.','Dziękuję za ten ostatni bis.|Thank you for that last encore.'],
  leon:['Na moście był piękny zachód słońca.|The sunset on the bridge was beautiful.','O siódmej park był pusty.|At seven the park was empty.'],
  maja:['Dziękuję za podlanie kwiatów.|Thank you for watering the flowers.','Razem poszło nam szybciej.|It went faster together.']
};
function responseLines(speak){
  for(const me of IDS)for(const [id,lines] of Object.entries(REPLIES))if(me!==id)speak(me,lines);
  for(const [id,lines] of Object.entries(AFTER))speak(id,lines);
}

// The answer also changes what happens in the scene, even for an outing
// without a romantic path.
const PROJECT_RESULT={
  zofia:['The barista recognises three of the addresses.','A stallholder runs after you with a missing envelope.'],
  iga:['You bolt the shelf to the oak, low enough for small paws.','Readers can turn a page without getting up from the bench.'],
  franek:['The shape of the bridge frames the exhibition entrance.','Passengers spot their own reflections in the ferry window.'],
  bolek:['The new carriage runs smoothly over the first bend.','You straighten one little wheel before the test run.'],
  ewa:['The closing credits ripple in the water.','Neighbours bring blankets for the whole front row.'],
  tadek:['You keep the end steady as he ties the last knot.','Tadek shows you how to finish the last row together.']
};
const OUTING_RESULT=[
  ['You set an alarm for nine.','You have half an hour before the tram.'],
  ['The screen fills your whole world from the first row.','You find the last empty seats at the back.'],
  ['The tram loops past the empty park.','The lights of the opposite bank race alongside you.'],
  ['A bowl of dumplings arrives in a cloud of steam.','The day’s soup is bright beetroot red.'],
  ['A familiar street name jumps out of the poem.','A train ticket falls out of the travel book.'],
  ['Your coffee comes with a biscuit.','The lemon in your tea floats like a tiny sun.']
];

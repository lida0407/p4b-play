// VENUES indices are permanent save IDs. Layout and paths live in streets.js.
Object.assign(PLACES,{
  home:['Apartment','Mieszkanie','home'], florist:['Flower shop','Kwiaciarnia','florist'],
  bakery:['Bakery','Piekarnia','bakery'], library:['Library','Biblioteka','library'],
  shop:['Boutique','Butik','shop'], cinema:['Cinema','Kino','cinema'],
  bistro:['Bistro','Restauracja','bistro'],gym:['Gym','Siłownia','gym'],pool:['Pool','Basen','pool']
});
const VENUES=['home','cafe','street','hall','florist','market','bakery','library','shop','park','cinema','bistro','gym','pool','tram','river'];
const CITY_LINES={
 home:[
 'Dzień dobry!|Good morning!',
 'Gdzie są klucze?|Where are the keys?',
 'Otwórz okno, proszę.|Open the window, please.',
 'Dzisiaj robię pranie.|I’m doing laundry today.',
 'Czy mogę wejść?|May I come in?',
 'Wracam do domu.|I’m going home.'],
 cafe:[
 'Poproszę małą kawę.|A small coffee, please.',
 'Czy ten stolik jest wolny?|Is this table free?',
 'Na miejscu czy na wynos?|For here or to go?',
 'Wolę herbatę niż kawę.|I prefer tea to coffee.',
 'Bez cukru, proszę.|No sugar, please.',
 'Czy mogę prosić o wodę?|Could I have some water?'],
 street:[
 'Czy to daleko?|Is it far?',
 'Szukam tego adresu.|I’m looking for this address.',
 'Prosto, a potem w lewo.|Straight ahead, then left.',
 'Proszę mówić wolniej.|Please speak more slowly.',
 'Gdzie jest poczta?|Where is the post office?',
 'Nie znam jeszcze miasta.|I don’t know the city yet.'],
 hall:[
 'Jak się masz?|How are you?',
 'Miło cię poznać.|Nice to meet you.',
 'Dziękuję za zaproszenie.|Thank you for the invitation.',
 'Pięknie tu jest.|It’s beautiful here.',
 'Zatańczysz ze mną?|Will you dance with me?',
 'Dobranoc, do jutra!|Goodnight, see you tomorrow!'],
 florist:[
 'Poproszę trzy róże.|Three roses, please.',
 'Które kwiaty lubisz najbardziej?|Which flowers do you like best?',
 'To prezent dla mamy.|It’s a gift for my mum.',
 'Ile kosztuje bukiet?|How much is a bouquet?',
 'Lubię żółte tulipany.|I like yellow tulips.',
 'Proszę je zapakować.|Please wrap them.'],
 market:[
 'Ile to kosztuje?|How much does it cost?',
 'Poproszę kilo jabłek.|A kilo of apples, please.',
 'Czy mogę zapłacić kartą?|Can I pay by card?',
 'Mam własną torbę.|I have my own bag.',
 'Czy to wszystko?|Is that everything?',
 'Poproszę paragon.|A receipt, please.'],
 bakery:[
 'Poproszę chleb i bułkę.|Bread and a roll, please.',
 'Czy ten chleb jest świeży?|Is this bread fresh?',
 'Pół bochenka, proszę.|Half a loaf, please.',
 'Co jest w środku?|What’s inside?',
 'Jeszcze dwa pączki.|Two more doughnuts.',
 'Do której jest otwarte?|Until what time is it open?'],
 library:[
 'Szukam książki.|I’m looking for a book.',
 'Czy mogę tu usiąść?|May I sit here?',
 'Uczę się polskiego.|I’m learning Polish.',
 'Proszę o ciszę.|Quiet, please.',
 'Kiedy mam oddać książkę?|When should I return the book?',
 'Co znaczy to słowo?|What does this word mean?'],
 shop:[
 'Tylko oglądam.|I’m just looking.',
 'Czy mogę to przymierzyć?|Can I try this on?',
 'Gdzie jest przymierzalnia?|Where is the fitting room?',
 'To jest za duże.|This is too big.',
 'Pasuje idealnie.|It fits perfectly.',
 'Czy jest mniejszy rozmiar?|Is there a smaller size?'],
 park:[
 'Chodźmy na spacer.|Let’s go for a walk.',
 'Jaka będzie jutro pogoda?|What will the weather be like tomorrow?',
 'Świeci słońce.|The sun is shining.',
 'Możemy odpocząć na ławce.|We can rest on the bench.',
 'Zaczyna padać.|It’s starting to rain.',
 'Masz parasol?|Do you have an umbrella?'],
 cinema:[
 'Na jaki film chcesz iść?|What film do you want to see?',
 'Poproszę dwa bilety normalne.|Two regular tickets, please.',
 'O której zaczyna się film?|What time does the film start?',
 'Czy są napisy?|Are there subtitles?',
 'To nasze miejsca.|These are our seats.',
 'Jak ci się podobało?|How did you like it?'],
 bistro:[
 'Stolik dla dwóch osób, proszę.|A table for two, please.',
 'Czy mogę prosić o menu?|May I have a menu?',
 'Co polecasz?|What do you recommend?',
 'Poproszę zupę pomidorową.|Tomato soup, please.',
 'Smacznego!|Enjoy your meal!',
 'Rachunek, proszę.|The bill, please.'],
 gym:[
 'Gdzie jest szatnia?|Where is the changing room?',
 'Zacznijmy od rozgrzewki.|Let’s start with a warm-up.',
 'Ćwiczę trzy razy w tygodniu.|I work out three times a week.',
 'Czy ten sprzęt jest wolny?|Is this equipment free?',
 'Zróbmy przerwę.|Let’s take a break.',
 'Potrzebuję ręcznika.|I need a towel.'],
 pool:[
 'Lubię pływać.|I like swimming.',
 'Gdzie jest prysznic?|Where is the shower?',
 'Czy woda jest ciepła?|Is the water warm?',
 'Mam czepek i okulary.|I have a swim cap and goggles.',
 'Poproszę bilet na godzinę.|A one-hour ticket, please.',
 'Jeszcze jeden raz!|One more time!'],
 tram:[
 'Gdzie mogę kupić bilet?|Where can I buy a ticket?',
 'Czy ten tramwaj jedzie do centrum?|Does this tram go to the centre?',
 'Na którym przystanku wysiadamy?|Which stop do we get off at?',
 'Musimy się przesiąść.|We have to change lines.',
 'Następny przystanek.|Next stop.',
 'Proszę otworzyć drzwi.|Please open the doors.'],
 river:[
 'Masz czas po pracy?|Do you have time after work?',
 'Spotkajmy się nad Wisłą.|Let’s meet by the Vistula.',
 'O której godzinie się spotkamy?|What time shall we meet?',
 'Mogę zrobić zdjęcie?|Can I take a photo?',
 'Jaki piękny widok!|What a lovely view!',
 'Wracamy na piechotę?|Shall we walk back?']
};
const COACH='guide';
const PROMISES={
 steady:['Chcesz ze mną być?|Would you like to be with me?','Tak, chcę z tobą być.|Yes, I want to be with you.'],
 love:['Kocham cię.|I love you.','Ja ciebie też kocham.|I love you too.'],
 home:['Zamieszkamy razem?|Shall we move in together?','Tak, znajdźmy wspólny dom.|Yes, let’s find a home together.'],
 engage:['Zaręczymy się?|Shall we get engaged?','Tak, z całego serca!|Yes, with all my heart!'],
 marry:['Weźmy ślub.|Let’s get married.','Tak, chcę spędzić z tobą życie.|Yes, I want to spend my life with you.']
};
// Townspeople have their own friendship tracks and no romance flags.
const NEIGHBOURS={
 zofia:{name:'Pani Zofia',job:'Retired postmistress',animal:'Silver cat',voice:'F3',color:'#fca997',
  bio:'Her neighbours still bring her letters with impossible addresses. One is addressed simply to “My favourite window”.',
  lines:['To list do sąsiadki.|It’s a letter for a neighbour.','Znasz ten adres?|Do you know this address?','To okno nad kawiarnią!|It’s the window above the café!','Na kopercie jest twoje imię.|Your name is on the envelope.','Poczta dla ciebie!|Mail for you!'],
  arc:['She shows you a stamp with a mermaid on it.','You notice the outline of a striped awning on the back of the letter.','You find the window together. A long-lost pen pal is there, waving down.','The return envelope holds a drawing of you both, searching every window in the street.'],
  reward:'Mermaid stamp',favourite:'postcard'},
 iga:{name:'Iga',job:'Librarian',animal:'Red squirrel',voice:'F2',color:'#c7b3db',
  bio:'Iga is putting together a lending library so small it could fit in a hollow tree.',
  lines:['Masz coś do czytania?|Do you have something to read?','Potrzebuję małej półki.|I need a small shelf.','To książka o lesie.|It’s a book about the forest.','Wybierz coś dla siebie.|Pick something for yourself.','Co teraz czytasz?|What are you reading now?'],
  arc:['You lend her a paperback. She gives it a number. One.','A spare fruit crate will do. You help her paint it violet.','The first borrowed book comes back with a pressed oak leaf inside.','You get the first library card, complete with a tiny acorn stamp.'],
  reward:'Acorn library card',favourite:'book'},
 franek:{name:'Franek',job:'Swimming coach',animal:'River otter',voice:'M3',color:'#83bcdd',
  bio:'Franek knows every bend in the Vistula. He wants to put a floating photo exhibition on the river.',
  lines:['Chodźmy nad wodę.|Let’s go down to the water.','Masz zdjęcie mostu?|Do you have a photo of the bridge?','Wystawa jest jutro.|The exhibition is tomorrow.','Dziękuję za pomoc.|Thanks for your help.','Do zobaczenia na basenie!|See you at the pool!'],
  arc:['He shows you an old picture of a ferry. His grandad is steering.','You hold the prints up to the light and choose the sharpest one.','The prints are ready. You help him hang them inside a little ferry.','You’re the first visitor. He gives you a ticket good for a lifetime.'],
  reward:'Ferry pass',favourite:'goggles'},
 bolek:{name:'Bolek',job:'Carpenter',animal:'Beaver',voice:'M5',color:'#caa479',
  bio:'Bolek restores wooden toys. He is missing a carriage from the miniature tram his father built.',
  lines:['Tu brakuje koła.|A wheel is missing here.','Potrzebuję kawałka drewna.|I need a piece of wood.','Jaki kolor wybierasz?|Which colour do you choose?','Wszystko już działa.|Everything works now.','Miło cię widzieć!|Good to see you!'],
  arc:['He finds two old wheels in the bottom of a biscuit tin.','You find an offcut just long enough for a carriage.','You both reach for the red paint.','The tiny tram takes its first trip around the table. Your name is painted on the front.'],
  reward:'Miniature tram',favourite:'honey'},
 ewa:{name:'Ewa',job:'Film projectionist',animal:'Owl',voice:'F4',color:'#e4b7a4',
  bio:'Ewa keeps a box of home movies rescued from the flea market. One shows a wedding on a boat.',
  lines:['Zobacz, co mam!|Look what I have!','Kto jest na filmie?|Who’s in the film?','Znam tę ulicę.|I know this street.','Mamy pełną salę!|We have a full house!','Co dzisiaj oglądamy?|What are we watching today?'],
  arc:['An old reel flickers. You recognise the bridge in the background.','Someone waves a bouquet at the camera. The florist remembers making it.','You deliver a pair of invitations to the couple in the film.','The couple sit in the front row, still holding hands fifty years later.'],
  reward:'Strip of film',favourite:'film'},
 tadek:{name:'Tadek',job:'Tailor',animal:'Spaniel',voice:'M2',color:'#a8d5b9',
  bio:'Tadek can cut a perfect suit, but his real ambition is to make the longest scarf in Warsaw.',
  lines:['Jest trochę za krótki.|It’s a little too short.','Podaj mi nożyczki.|Pass me the scissors.','Został tylko jeden metr.|Only one metre left.','To nasz wspólny rekord!|It’s our record together!','Pasuje jak ulał!|It fits like a glove!'],
  arc:['His scarf is already out of the shop and halfway down the street.','You cut a length of yarn and add a tassel.','People from every building come out to hold the ends.','The scarf circles the whole square. He saves a tiny piece for you.'],
  reward:'Golden tassel',favourite:'ribbon'}
};
const PAL_IDS=Object.keys(NEIGHBOURS);
const CITIZENS={...CAST,...NEIGHBOURS};
const YEAR_END=52*7;
const EXTRA_LOOKS=['Gym kit','Swim kit','Weekend'];
const looks=id=>CAST[id].arrival?CAST[id].coats:CAST[id].coats.concat(EXTRA_LOOKS);
const roundName=g=>Math.ceil(g.day/7);
const PLACE_WORDS=VENUES.map(k=>PLACES[k][1]+'|'+PLACES[k][0]);
const GOODS={
  postcard:['Postcard','pocztówka','pen',5,'street'], film:['Film','film','camera',12,'cinema'],
  map:['City map','mapa miasta','map',8,'tram'], honey:['Honey','miód','honey',8,'market'],
  record:['Vinyl record','płyta','music',12,'hall'], ink:['Ink','atrament','pen',12,'library'],
  seeds:['Seeds','nasiona','leaf',6,'florist'],book:['Book','książka','book',10,'library'],
  goggles:['Swim goggles','okulary pływackie','sun',9,'pool'],ribbon:['Ribbon','wstążka','gift',5,'shop'],
  cake:['Cake','ciasto','gift',6,'bakery'],tea:['Tea','herbata','honey',4,'cafe'],
  dinner:['Dinner for two','kolacja dla dwojga','heart',16,'bistro'],bottle:['Water bottle','butelka wody','honey',4,'gym'],
  roses:['Red roses','czerwone róże','heart',15,'florist'],rings:['Wedding bands','obrączki','sparkle',90,'shop']
};
const ITEM_WORDS=Object.values(GOODS).map(([en,pl])=>pl+'|'+en);

// Short, place-specific dates are unlocked after the main story. The two
// replies each create a different memory on the relationship page.
const DATE_REPLIES=[
  EXTRA.lines[1], EXTRA.lines[12], EXTRA.lines[6], EXTRA.lines[8],
  'Świetny pomysł!|Great idea!', 'Dzisiaj ja płacę.|I’m paying today.',
  'Wolę zostać tutaj.|I’d rather stay here.', 'Może innym razem.|Maybe another time.',
  'Tylko z tobą.|Only with you.', 'Spróbujmy razem.|Let’s try together.'
];
const LOCAL_DATES={
  home:['A spare key','Zrobimy razem śniadanie?|Shall we make breakfast together?',
    'There’s flour on the counter and a little brass key between two blue mugs.',
    [9,'You flip the first pancake together. The key goes on your keyring.'],[7,'You make tea instead. There’s time to talk about what an extra key would mean.']],
  cafe:['The last table','Usiądziemy na zewnątrz?|Shall we sit outside?',
    'There’s a free table on the terrace and a big blue blanket folded over a chair.',
    [0,'You share the blanket. By the time the drinks come, your hands are warm.'],[6,'You stay by the window, writing silly messages in the steam.']],
  street:['After the bells','Pokażesz mi swoje ulubione miejsce?|Will you show me your favourite place?',
    'The last bell rings and the crowd in the square clears.',
    [1,'You lead the way to a high window with a view over the chimney pots.'],[7,'You keep your secret for another day and let your date lead the way.']],
  hall:['Two left feet','Nauczysz mnie tańczyć?|Will you teach me to dance?',
    'An old gramophone starts up. Neither of you quite knows what to do with your feet.',
    [9,'Three steps, a stumble, a turn. You’ve invented a dance.'],[2,'You count out the steps, keeping a steady hand at your partner’s back.']],
  florist:['A little wild','Wybierzemy kwiaty razem?|Shall we choose the flowers together?',
    'A tiny bunch of crooked daisies sits between two magnificent arrangements.',
    [0,'You each choose a flower with a bent stem. They fit together.'],[3,'You pick up the daisies and present them with a bow.']],
  market:['A second-hand song','Posłuchamy tej płyty?|Shall we listen to this record?',
    'A vendor lets you try a hand-cranked record player.',
    [4,'The song is far too fast. You slow the handle until it sounds like a lullaby.'],[7,'You decide to save the first listen for a rainy afternoon at home.']],
  bakery:['One more roll','Kupimy coś na jutro?|Shall we buy something for tomorrow?',
    'You stop at the bread counter just before the shutters come down.',
    [5,'You tuck two warm rolls into the same bag and make breakfast plans.'],[4,'The baker adds a third roll. It barely lasts until the corner.']],
  library:['Between the lines','Poczytasz mi trochę?|Will you read to me for a bit?',
    'The reading room is empty. Someone has left a volume of poems open on a chair.',
    [0,'You read very quietly. A little closer and the words are only for one person.'],[9,'You take turns reading every other line. The poem becomes a conversation.']],
  shop:['Silk and satin','Przymierzymy te kapelusze?|Shall we try on these hats?',
    'An enormous blue hat and a tiny red one are on sale as a pair.',
    [8,'The mirror catches you laughing. The shopkeeper takes a photo.'],[7,'You pick matching ribbons instead. One goes around each wrist.']],
  park:['A path through the trees','Pójdziemy nad staw?|Shall we go to the pond?',
    'The path forks. The pond is down one way, a bench under a willow just here.',
    [1,'You stand on the little bridge until a family of ducks has passed beneath it.'],[6,'You sit on the bench, shoulders touching as the branches sway around you.']],
  cinema:['The back row','Obejrzymy komedię?|Shall we watch a comedy?',
    'The late screening is an old silent film with a live piano score.',
    [4,'You both start laughing one beat before everyone else.'],[5,'You buy the tickets. Halfway through the film a paw finds yours.']],
  bistro:['Something sweet','Zamówimy jeden deser na pół?|Shall we order a dessert to share?',
    'The waiter points out the last slice of cherry cake.',
    [1,'Two forks move carefully towards the cherry. You cut it in half.'],[7,'You leave just enough time to walk home under the first stars.']],
  gym:['One more song','Poćwiczymy jeszcze trochę?|Shall we work out a bit longer?',
    'A song you both love comes on just as you’re about to leave.',
    [8,'You invent an exercise for each chorus and finish the song breathless.'],[7,'You take a well-earned rest, tapping the beat on the bench together.']],
  pool:['The slow lane','Popłyniemy razem?|Shall we swim together?',
    'The pool is almost empty. The late light throws gold lines across the bottom.',
    [0,'You swim side by side, turning at the wall in perfect time.'],[6,'You sit at the edge dangling your feet and compare plans for the summer.']],
  tram:['The end of the line','Jedziemy do końca?|Shall we ride all the way to the end?',
    'Your usual stop is next, but you have the tram to yourselves.',
    [4,'An unfamiliar neighbourhood waits at the terminus. You find a second favourite café.'],[7,'You get off at your stop and stay on the platform talking until the next tram.']],
  river:['A quiet crossing','Popłyniemy promem?|Shall we take the ferry?',
    'There are two seats left on the little ferry across the Vistula.',
    [8,'You take the seats nearest the water. A wave splashes you both at exactly the wrong moment.'],[6,'You wave goodbye to the passengers and settle down to watch the water.']]
};

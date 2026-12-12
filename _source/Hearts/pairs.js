// The fifth outing depends on both identities. Each line is recorded twice
// so either participant can take the lead, with no gendered first-person forms.
const PAIRS={};
function pairKey(a,b){return [a,b].sort().join('-')}
function pair(a,b,...args){PAIRS[pairKey(a,b)]=scene(...args)}
function outings(me,id){return [...EXTRA.visits,PAIRS[pairKey(me,id)]]}

pair('alex','ola','cafe','A menu in pictures',
  'The café wants a picture menu. A camera, a pot of espresso and a lot of practice foam occupy the only table with good light.',
  'Kawa stygnie!|The coffee is getting cold!','Co będzie na pierwszej stronie?|What will be on the first page?',
  '[Na pierwszej stronie] can mean on the first page or on the front page.',
  answer('Dwie kawy na wynos.|Two coffees to go.','Jak w starych czasach.|Just like old times.','Two cups in a cardboard carrier become the new cover. There’s a tiny heart on each lid.'),
  answer('Może coś słodkiego?|Maybe something sweet?','Tylko nie jedz dekoracji.|Just don’t eat the decorations.','The icing collapses. The new cover is a picture of two paws trying to catch it.'));
pair('alex','bruno','market','Steam and flour',
  'An early batch of rolls has come out shaped like little animals. You try to photograph them before the queue reaches the counter.',
  'Który jest mój?|Which one is mine?','Ile czasu nam zostało?|How much time do we have left?',
  '[Ile czasu] asks about a length of time. [Która godzina] asks what time it is.',
  answer('Jeszcze dwie minuty.|Two more minutes.','To wystarczy.|That’ll be enough.','You get a portrait of a bread fox peering over a bread bear. It goes straight in the window.'),
  answer('Ani sekundy!|Not a second!','Szybko, rób zdjęcie!|Quick, take a picture!','The blur of a vanishing bear bun is an unexpected hit with the first customers.'));
pair('alex','kasia','park','Music in motion',
  'A new poster needs to capture the sound of a violin. You set the shutter for a long exposure and tie a light to the bow.',
  'Światło już działa.|The light works now.','Możemy spróbować jeszcze raz?|Can we try one more time?',
  '[Spróbować] means to give something a try, or to taste food.',
  answer('Tak, ale wolniej.|Yes, but more slowly.','Patrz, to serce!|Look, it’s a heart!','The light leaves a lopsided heart on the print. No one will ever know how many takes it took.'),
  answer('Teraz bez światła.|Now without the light.','Zaufam ci.|I’ll trust you.','The lights in the distance look like notes on a staff. You add the concert date in silver ink.'));
pair('alex','leon','tram','The lost negative',
  'In the depot window you recognise a tram from the old roll of film. Its number has faded, but the driver’s badge is clear.',
  'Znam ten numer.|I know that number.','O której odjeżdża ostatni tramwaj?|What time does the last tram leave?',
  '[O której] is short for [o której godzinie], at what time.',
  answer('O jedenastej.|At eleven.','Zdążymy!|We’ll make it!','You reach the driver just in time. He remembers the fox with the camera and his terrible jokes.'),
  answer('Już odjechał.|It’s already gone.','Poczekamy do rana.|We’ll wait until morning.','By first light the two of you have filled the back of a timetable with a plan for a photo book.'));
pair('alex','maja','market','A flower for every window',
  'You make postcards to pay for the courtyard plants. The first shot catches a tulip reflected in the glass of a camera lens.',
  'Potrzebujemy więcej pocztówek.|We need more postcards.','Ile kosztuje jedna sztuka?|How much is one item?',
  '[Sztuka] is a single item when counting goods. In another context it means art.',
  answer('Pięć złotych.|Five złoty.','To dobra cena.|That’s a good price.','The first five złoty buy enough seeds to fill two pots. You label one with each of your names.'),
  answer('Pierwsza jest za darmo.|The first one is free.','To poproszę jedną.|Then I’ll take one.','An hour later the very first card comes through your letter box with a thank-you on the back.'));
pair('ola','bruno','cafe','Breakfast before six',
  'The first train arrives before the baker usually wakes up. The café and the bakery have agreed to test a breakfast box for commuters.',
  'Mamy chleb i kawę.|We have bread and coffee.','Co jeszcze dodamy?|What else shall we add?',
  '[Jeszcze] often means still. [Co jeszcze]? means what else?',
  answer('Dżem truskawkowy.|Strawberry jam.','Mam cały słoik.|I have a whole jar.','The last spoonful goes into a tiny box for the two of you, labelled “second breakfast”.'),
  answer('Masło i miód.|Butter and honey.','Podaj mi nóż.|Pass me the knife.','You cut the toast into train carriages. Someone eating breakfast on the platform waves back.'));
pair('ola','kasia','cafe','The open mic',
  'The first café concert is tonight. A little bell on the counter keeps ringing in exactly the wrong key.',
  'Już prawie wszystko gotowe.|Almost everything is ready.','Czy tu jest za głośno?|Is it too loud here?',
  '[Za] before [głośno] means too. [Za cicho] means too quiet.',
  answer('Trochę. Zamknę drzwi.|A little. I’ll close the door.','Teraz jest idealnie.|Now it’s perfect.','The first song is so quiet that even the spoons stop clinking.'),
  answer('Nie, lubię ten gwar.|No, I like the bustle.','To zaczynamy!|Let’s get started!','The espresso machine hisses in time with the violin. Your first duet earns a standing ovation.'));
pair('ola','leon','tram','A cup on the last tram',
  'The café has a new delivery route, one thermos for the driver of the last tram. There’s a fresh two-line poem tied to the handle.',
  'Ale ładnie pachnie!|That smells so good!','Z mlekiem czy bez?|With milk or without?',
  '[Z mlekiem] means with milk. Without milk is [bez mleka].',
  answer('Z odrobiną mleka.|With a little milk.','Proszę bardzo.|Here you go.','The little poem turns out to be about a white cloud swirling into coffee.'),
  answer('Bez mleka i bez cukru.|Without milk or sugar.','Tak jak lubisz.|Just the way you like it.','Under the cap you find a single sugar cube wrapped in a message. “For emergencies.”'));
pair('ola','maja','market','An edible bouquet',
  'An order for flowers and coffee arrives with just one instruction. Everything in the bouquet has to be edible.',
  'Mam pomysł.|I have an idea.','Czy masz świeżą miętę?|Do you have fresh mint?',
  '[Świeżą] describes a feminine noun here. With bread you would say [świeży chleb].',
  answer('Tak, rośnie w doniczce.|Yes, it’s growing in a pot.','Zerwij kilka listków.|Pick a few leaves.','A bright green sprig goes into each cup. The regulars come back asking for more.'),
  answer('Nie, ale mam rozmaryn.|No, but I have rosemary.','Spróbujmy czegoś nowego.|Let’s try something new.','You tie the rosemary around a parcel of lemon biscuits. The customer orders six more.'));
pair('bruno','kasia','street','A kitchen orchestra',
  'A street concert needs percussion. The bakery can lend two wooden spoons, a mixing bowl and a very dented pan.',
  'Słyszysz różnicę?|Can you hear the difference?','Czego potrzebujemy?|What do we need?',
  '[Potrzebujemy] means we need. It goes with the genitive, as in [potrzebujemy czasu].',
  answer('Dwóch łyżek.|Two spoons.','Jedna dla mnie, druga dla ciebie.|One for me, the other for you.','Your spoon duet draws a bigger crowd than the main act.'),
  answer('Większej miski.|A bigger bowl.','Zaraz ją przyniosę.|I’ll bring it right away.','The bowl has a fine deep note. It also has a little dough left inside.'));
pair('bruno','leon','market','Poems by the kilo',
  'You start writing poems on the paper bags at the bread stall. A regular wants a rhyme about a roll.',
  'To trudniejsze, niż myślisz.|It’s harder than you think.','Jak to się pisze?|How do you spell it?',
  '[Jak to się pisze]? asks how something is written. For pronunciation ask [Jak to się wymawia]?',
  answer('Przez zwykłe u.|With a regular u.','Bułka i koszulka!|A roll and a little shirt!','The bear bun gets a little paper shirt. Its new owner is delighted.'),
  answer('Pokażę ci.|I’ll show you.','Masz piękne pismo.|You have beautiful handwriting.','The queue begins requesting handwritten dedications. You both stay until the ink runs out.'));
pair('bruno','maja','market','Rose and sugar',
  'You make a small batch of doughnuts filled with rose petal jam. A breeze tugs at the tablecloth as you finish the last one.',
  'Jeden pączek został.|There’s one doughnut left.','Dla kogo jest ten pączek?|Who is this doughnut for?',
  '[Dla kogo] means for whom. You can answer [dla mnie] or [dla ciebie].',
  answer('Dla nas.|For us.','To podzielmy się.|Then let’s share.','One half is all jam. You swap after every bite.'),
  answer('Dla naszej sąsiadki.|For our neighbour.','Bardzo się ucieszy.|She’ll be very happy.','She returns the plate with a rose cutting wrapped in a damp napkin.'));
pair('kasia','leon','tram','A song on the night line',
  'You are trying to fit a tram-ticket poem to a waltz. The last line has one syllable too many.',
  'Tu jest za dużo słów.|There are too many words here.','Co możemy zmienić?|What can we change?',
  '[Możemy zmienić] means we can change. [Co] at the front turns it into a question.',
  answer('Usuńmy ostatnie słowo.|Let’s remove the last word.','Teraz pasuje!|Now it fits!','The last word was “home”. The tram bell sings it for you instead.'),
  answer('Zmieńmy melodię.|Let’s change the melody.','Mam lepszy pomysł.|I have a better idea.','You hold the last syllable all the way to the next stop.'));
pair('kasia','maja','park','The first sign of spring',
  'For the garden opening, you want a tune that lasts as long as it takes to walk along the flower beds. You pace it out together.',
  'Jeszcze kawałek.|Just a little farther.','Ile kroków zostało?|How many steps are left?',
  '[Krok] means a step. After [ile], it changes to [kroków].',
  answer('Jeszcze dziesięć.|Ten more.','Policzmy razem.|Let’s count together.','You mark each step with a fallen twig. From above they look like a little keyboard.'),
  answer('Już jesteśmy na miejscu.|We’re already here.','Ale szybko!|That was quick!','A small patch of green interrupts the rehearsal. You both kneel for a closer look.'));
pair('leon','maja','river','Letters to spring',
  'An old ticket and a paper flower fit neatly inside the last page of a notebook. You decide to write a message to open in spring.',
  'Musimy wybrać datę.|We have to choose a date.','Kiedy się tu spotkamy?|When shall we meet here?',
  '[Kiedy] asks when. To name a day of the week, try [w sobotę] or [w niedzielę].',
  answer('W pierwszą sobotę maja.|On the first Saturday in May.','Zapiszę to.|I’ll write that down.','You draw a little tram beside the date. Its windows are full of leaves.'),
  answer('Kiedy zakwitną drzewa.|When the trees blossom.','Będę czekać.|I’ll be waiting.','The notebook smells of pressed flowers long after the snow has melted.'));

// Two extra hunts per painting. The first opens with four more real pin targets.
// Each remaining row is a small pool of related meanings, so distractors make sense.
// Format is Polish=English, with @x,y for pins. English glosses are intentionally short.
const wordHunts = {
 bedroom: [
  'Waking up', 'poduszka=pillow@41,43|budzik=alarm clock@73,42|sweter=sweater@6,58|obraz=painting@48,18',
  'spać=to sleep|wstawać=to get up|śnić=to dream',
  'kołdra=duvet|materac=mattress|piżama=pyjamas',
  'Time of day', 'rano=in the morning|południe=noon|wieczór=evening|noc=night|północ=midnight',
  'wczoraj=yesterday|dzisiaj=today|jutro=tomorrow|wcześnie=early|późno=late'
 ],
 bathroom: [
  'Getting ready', 'lustro=mirror@49,29|prysznic=shower@18,21|mydło=soap@90,35|toaleta=toilet@72,65',
  'myć=to wash|suszyć=to dry|czesać=to comb',
  'szampon=shampoo|pasta=toothpaste|szczotka=brush',
  'The body', 'głowa=head|włosy=hair|oko=eye|ucho=ear|nos=nose',
  'usta=mouth|zęby=teeth|ręka=arm|palec=finger|stopa=foot'
 ],
 kitchen: [
  'Cooking', 'zlew=kitchen sink@39,41|wazon=vase@49,58|piekarnik=oven@76,56|czajnik=kettle@17,20',
  'gotować=to cook|kroić=to cut|mieszać=to stir',
  'nóż=knife|widelec=fork|łyżka=spoon',
  'Breakfast', 'mleko=milk|jajko=egg|masło=butter|ser=cheese|jogurt=yoghurt',
  'miód=honey|dżem=jam|cukier=sugar|sól=salt|pieprz=pepper'
 ],
 tram: [
  'The tram ride', 'podłoga=floor@23,83|uchwyt=hand strap@44,16|drzewo=tree@66,29|ulica=street@51,42',
  'wsiadać=to get on|jechać=to travel by vehicle|wysiadać=to get off',
  'tramwaj=tram|przystanek=stop|bilet=ticket',
  'Directions', 'lewo=left|prawo=right|prosto=straight ahead|blisko=near|daleko=far',
  'przed=in front of|za=behind|obok=next to|między=between|naprzeciwko=opposite'
 ],
 town: [
  'Around town', 'kawiarnia=café@47,30|sklep=shop@83,39|słonecznik=sunflower@7,48|rzeka=river@36,91',
  'iść=to go on foot|skręcać=to turn|wracać=to come back',
  'miasto=city|wieś=village|rynek=market square',
  'People to meet', 'sąsiad=male neighbour|sąsiadka=female neighbour|przyjaciel=male friend|przyjaciółka=female friend|gość=guest',
  'cześć=hi or bye|proszę=please|dziękuję=thank you|przepraszam=excuse me|witam=welcome'
 ],
 market: [
  'Shopping', 'pomidory=tomatoes@15,66|ziemniaki=potatoes@32,65|koszyk=basket@50,46|torba=bag@31,43',
  'ważyć=to weigh|wybierać=to choose|kupować=to buy',
  'owoc=fruit|warzywo=vegetable|stragan=stall',
  'Fruit stall', 'gruszka=pear|banan=banana|pomarańcza=orange|cytryna=lemon|brzoskwinia=peach',
  'truskawka=strawberry|malina=raspberry|śliwka=plum|wiśnia=sour cherry|winogrono=grape'
 ],
 bakery: [
  'Fresh bread', 'chleb=bread@27,10|rogaliki=crescent rolls@24,51|bułki=bread rolls@93,43|lada=counter@61,72',
  'piec=to bake|smarować=to spread|pachnieć=to smell fragrant',
  'mąka=flour|drożdże=yeast|bochenek=loaf',
  'At the till', 'karta=card|gotówka=cash|moneta=coin|banknot=banknote|portfel=wallet',
  'cena=price|paragon=receipt|reszta=change|złoty=Polish currency unit|pieniądze=money'
 ],
 coffee: [
  'Coffee break', 'roślina=plant@28,33|stolik=café table@74,78|półka=shelf@91,39|kawa=coffee@21,70',
  'pić=to drink|zamawiać=to order|podawać=to serve',
  'szklanka=drinking glass|łyżeczka=teaspoon|serwetka=napkin',
  'Dessert menu', 'czekolada=chocolate|lody=ice cream|sernik=cheesecake|szarlotka=apple pie|ciastko=biscuit',
  'słodki=sweet|kwaśny=sour|gorzki=bitter|słony=salty|ostry=spicy'
 ],
 library: [
  'Quiet reading', 'lampka=desk lamp@59,56|pieczątka=stamp@90,41|wózek=cart@88,77|donica=large planter@25,57',
  'czytać=to read|szukać=to look for|wypożyczać=to borrow',
  'tytuł=title|strona=page|autor=author',
  'Learning Polish', 'słowo=word|zdanie=sentence|litera=letter of the alphabet|pytanie=question|odpowiedź=answer',
  'rozumieć=to understand|mówić=to speak|słuchać=to listen|powtarzać=to repeat|pamiętać=to remember'
 ],
 park: [
  'A walk outside', 'staw=pond@79,63|pałac=palace@43,29|latarnia=street lamp@7,21|ścieżka=path@50,83',
  'spacerować=to take a walk|karmić=to feed|siedzieć=to sit',
  'liść=leaf|trawa=grass|cień=shade',
  'The seasons', 'wiosna=spring|lato=summer|jesień=autumn|zima=winter|rok=year',
  'ciepły=warm|zimny=cold|gorący=hot|mokry=wet|suchy=dry'
 ],
 playground: [
  'In the sandbox', 'piaskownica=sandbox@61,84|łopatka=small shovel@80,75|drabinki=climbing frame@83,43|kosz=bin@26,50',
  'grać=to play a game|biegać=to run|skakać=to jump',
  'dziecko=child|zabawa=play|kolega=male classmate',
  'Counting', 'jeden=one|dwa=two|trzy=three|cztery=four|pięć=five',
  'sześć=six|siedem=seven|osiem=eight|dziewięć=nine|dziesięć=ten'
 ],
 beach: [
  'By the sea', 'molo=pier@54,34|muszla=seashell@74,87|parawan=windbreak@14,65|słońce=sun@68,9',
  'pływać=to swim|zbierać=to collect|nurkować=to dive',
  'plaża=beach|piasek=sand|morze=sea',
  'Weather', 'wiatr=wind|chmura=cloud|deszcz=rain|śnieg=snow|mgła=fog',
  'burza=storm|tęcza=rainbow|niebo=sky|pogoda=weather|fala=wave'
 ],
 train: [
  'At the station', 'peron=platform@31,78|drzwi=door@83,49|lampa=lamp@42,14|wieża=tower@18,23',
  'czekać=to wait|podróżować=to travel|odjeżdżać=to depart',
  'dworzec=station|walizka=suitcase|rozkład=timetable',
  'Time to leave', 'godzina=hour|minuta=minute|kwadrans=quarter of an hour|sekunda=second|dzień=day',
  'teraz=now|zaraz=in a moment|później=later|zawsze=always|nigdy=never'
 ],
 restaurant: [
  'Dinner service', 'dzbanek=jug@46,48|patelnia=frying pan@84,30|miska=bowl@91,42|ściana=wall@13,61',
  'jeść=to eat|płacić=to pay|przynosić=to bring',
  'kelner=waiter|kelnerka=waitress|rachunek=bill',
  'On the menu', 'śniadanie=breakfast|obiad=main daytime meal|kolacja=evening meal|deser=dessert|przekąska=snack',
  'zupa=soup|sałatka=salad|pierogi=dumplings|ryba=fish|mięso=meat'
 ],
 cinema: [
  'Movie night', 'kurtyna=stage curtain@47,30|projektor=projector@77,27|miejsce=seat in a cinema@13,73|słomka=drinking straw@66,61',
  'oglądać=to watch|widzieć=to see|słyszeć=to hear',
  'film=film|aktor=actor|aktorka=actress',
  'Colours', 'biały=white|czarny=black|żółty=yellow|niebieski=blue|czerwony=red',
  'zielony=green|brązowy=brown|różowy=pink|szary=grey|fioletowy=purple'
 ],
 'living-room': [
  'At home', 'kubek=mug@42,68|ramka=picture frame@11,14|szafka=cabinet@33,58|doniczka=flowerpot@77,59',
  'rozmawiać=to talk|zapraszać=to invite|mieszkać=to live somewhere',
  'salon=living room|kuchnia=kitchen|sypialnia=bedroom',
  'Family', 'mama=mum|tata=dad|siostra=sister|brat=brother|rodzina=family',
  'babcia=grandmother|dziadek=grandfather|córka=daughter|syn=son|rodzice=parents'
 ],
 balcony: [
  'Hanging laundry', 'balustrada=railing@52,44|blok=apartment block@17,26|koło=wheel@88,68|pranie=laundry@66,13',
  'prać=to wash clothes|wieszać=to hang up|prasować=to iron',
  'spodnie=trousers|sukienka=dress|koszula=shirt',
  'What to wear', 'kurtka=jacket|płaszcz=coat|czapka=winter hat|szalik=scarf|rękawiczki=gloves',
  'mały=small|duży=large|długi=long|krótki=short|szeroki=wide'
 ],
 allotment: [
  'Growing things', 'furtka=gate@56,36|krasnal=garden gnome@88,79|grządka=garden bed@24,86|beczka=barrel@19,45',
  'sadzić=to plant|kopać=to dig|podlewać=to water',
  'ogród=garden|ziemia=soil|nasiono=seed',
  'Vegetable patch', 'cebula=onion|czosnek=garlic|pietruszka=parsley|koper=dill|sałata=lettuce',
  'papryka=bell pepper|dynia=pumpkin|fasola=beans|groszek=peas|burak=beetroot'
 ],
 'work-desk': [
  'At the desk', 'biurko=desk@42,66|kalendarz=calendar@74,25|myszka=computer mouse@60,59|długopis=pen@76,61',
  'pisać=to write|dzwonić=to phone|pracować=to work',
  'komputer=computer|wiadomość=message|spotkanie=meeting',
  'The week', 'poniedziałek=Monday|wtorek=Tuesday|środa=Wednesday|czwartek=Thursday|piątek=Friday',
  'sobota=Saturday|niedziela=Sunday|tydzień=week|miesiąc=month'
 ],
 'mountain-hut': [
  'In the mountains', 'góry=mountains@70,13|komin=chimney@23,18|kijki=walking poles@71,87|dach=roof@45,29',
  'odpoczywać=to rest|wchodzić=to go up|schodzić=to go down',
  'las=forest|szlak=trail|szczyt=summit',
  'Packing for a hike', 'mapa=map|woda=water|kanapka=sandwich|butelka=bottle|latarka=torch',
  'wysoki=high|niski=low|ciężki=heavy|lekki=light'
 ],
 'christmas-market': [
  'Christmas lights', 'gwiazda=star@34,11|bombka=bauble@34,43|lampion=lantern@86,80|kokarda=bow@55,35',
  'świętować=to celebrate|dawać=to give|dostawać=to receive',
  'prezent=present|życzenia=good wishes|święta=holidays',
  'Making plans', 'chcieć=to want|móc=to be able to|potrzebować=to need|pomóc=to help|mieć=to have',
  'kto=who|co=what|gdzie=where|kiedy=when'
 ]
};

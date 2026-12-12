// Phase 4. All food prices are for one unit. One batch feeds one or two.
const GROCERIES={
  tomato:['pomidor|tomato',2,'stock-market4'],carrot:['marchewka|carrot',2,'stock-market2'],
  apple:['jabłko|apple',3,'stock-market0'],flour:['mąka|flour',3,'food-flour'],
  potato:['ziemniak|potato',2,'food-potato'],cheese:['twaróg|curd cheese',5,'food-cheese']
};
const DISHES={
  bread:{
    label:'Chleb z masłem|Bread and butter',art:'dish0',needs:{},base:'Bread, butter and chives from your pantry',
    steps:[
      ['Pokrój chleb.|Slice the bread.','Slice the bread','Toast the bread','Slice a tomato'],
      ['Posmaruj chleb masłem.|Spread butter on the bread.','Spread the butter','Sprinkle with salt','Pour the milk'],
      ['Dodaj trochę szczypiorku.|Add a little chive garnish.','A few chives','A whole onion','Two carrots']
    ],
    thanks:'Dzięki za kanapki!|Thanks for the sandwiches!'
  },
  soup:{
    label:'Zupa pomidorowa|Tomato soup',art:'dish1',needs:{tomato:2,carrot:1},base:'Stock and noodles from your pantry',
    steps:[
      ['Pokrój dwa pomidory.|Chop two tomatoes.','Two tomatoes','Three tomatoes','Two carrots'],
      ['Zetrzyj jedną marchewkę.|Grate one carrot.','Grate one carrot','Boil two carrots','Grate a potato'],
      ['Dodaj makaron i gotuj jeszcze pięć minut.|Add the noodles and cook for five more minutes.','Five more minutes','Fifteen more minutes','Take it off the heat']
    ],thanks:'Dziękuję za pyszną zupę!|Thanks for the delicious soup!'
  },
  cakes:{
    label:'Racuchy z jabłkami|Apple fritters',art:'dish2',needs:{apple:2,flour:1},base:'Egg, milk and oil from your pantry',
    steps:[
      ['Obierz dwa jabłka.|Peel two apples.','Peel two apples','Grate one apple','Chop three apples'],
      ['Wymieszaj mąkę z mlekiem i jajkiem.|Mix the flour with milk and an egg.','Milk and egg','Water and salt','Butter and sugar'],
      ['Dodaj jabłka i smaż z obu stron.|Add the apples and fry on both sides.','Fry both sides','Boil for two minutes','Bake in the oven']
    ],thanks:'Racuchy były świetne!|The fritters were great!'
  },
  pierogi:{
    label:'Pierogi ruskie|Potato and cheese dumplings',art:'dish3',needs:{potato:3,flour:2,cheese:1},base:'Hot water and onion from your pantry',
    steps:[
      ['Połącz ugotowane ziemniaki z twarogiem.|Combine the cooked potatoes with curd cheese.','Potatoes and cheese','Cheese and apples','Tomatoes and potatoes'],
      ['Zagnieć ciasto z mąki i gorącej wody.|Knead the dough using flour and hot water.','Hot water','Cold milk','Warm oil'],
      ['Napełnij pierogi farszem i ugotuj je.|Fill the dumplings and boil them.','Fill and boil','Fill and bake','Slice and fry']
    ],thanks:'Do dziś pamiętam smak tych pierogów.|I still remember how those dumplings tasted.'
  }
};
const FURNITURE={
  pot:['dzbanek do herbaty|teapot',8,'Cobalt flowers from Bolesławiec'],
  plant:['roślina doniczkowa|houseplant',26,'A new leaf unfurls beside the window'],
  lamp:['lampka|table lamp',46,'A warm pool of amber light'],
  vinyl:['gramofon|record player',110,'An old turntable from the flea market'],
  chair:['fotel|armchair',164,'Rose velvet and a mustard cushion'],
  table:['stolik kawowy|coffee table',72,'An oval table in polished walnut']
};
const ROOM_PL='Salon|Living room';
const TASTE={
  alex:['soup','lamp','Przy tym świetle zdjęcia wychodzą lepiej.|Photos turn out better in this light.','Ta zupa smakuje jak u taty.|This soup tastes like Dad’s.'],
  ola:['cakes','pot','Zaparzymy herbatę w nowym dzbanku?|Shall we brew tea in the new pot?','Takie racuchy jadłam nad morzem.|I had fritters like these at the seaside.'],
  bruno:['bread','table','Na tym stoliku zmieści się cały tort.|A whole cake would fit on this table.','Świeży chleb z masłem to najlepsza kolacja.|Fresh bread and butter is the best dinner.'],
  kasia:['pierogi','vinyl','Puścimy płytę z walcami?|Shall we put on a record of waltzes?','Po koncercie zawsze mam ochotę na pierogi.|I always crave dumplings after a concert.'],
  leon:['pierogi','chair','W tym fotelu można czytać całą noc.|You could read all night in that chair.','Moja mama robiła podobne pierogi.|My mum made similar dumplings.'],
  maja:['soup','plant','Widzę nowy liść!|I see a new leaf!','Uwielbiam zupę ze świeżych pomidorów.|I love soup made with fresh tomatoes.'],
  zofia:['cakes','chair','Jaki wygodny fotel!|What a comfortable armchair!','Takie racuchy robiła moja babcia.|My grandma made fritters like these.'],
  iga:['bread','lamp','To dobre światło do czytania.|That’s a good light for reading.','Takie kanapki zabieram do biblioteki.|I take sandwiches like these to the library.'],
  franek:['soup','pot','Czy w dzbanku jest jeszcze herbata?|Is there any tea left in the pot?','Po rejsie najlepiej smakuje gorąca zupa.|Hot soup tastes best after a boat trip.'],
  bolek:['pierogi','table','Na stoliku zmieści się mój tramwaj.|My tram would fit on the coffee table.','Jeszcze jeden pieróg, proszę.|One more dumpling, please.'],
  ewa:['cakes','vinyl','To muzyka z mojego ulubionego filmu!|That’s music from my favourite film!','Racuchy są lepsze niż popcorn.|Fritters are better than popcorn.'],
  tadek:['bread','plant','Ta roślina rośnie szybciej niż mój szalik.|That plant grows faster than my scarf.','Chleb z masłem zawsze mi smakuje.|I always enjoy bread and butter.']
};
const DINNER={
  invite:'Wpadniesz na kolację?|Will you come over for dinner?',
  formal:'Zapraszam na kolację.|I’d like to invite you to dinner.',
  serve:'Smacznego!|Enjoy your meal!',
  talk:'Jak minął dzień?|How was your day?',
  good:'Ale tu przytulnie!|It’s so cosy here!',
  newRoom:'Ładnie tu teraz!|It looks nice in here now!',
  photo:'Podoba mi się to zdjęcie.|I like this photo.',
  together:'Zjemy dziś razem w domu?|Shall we eat together at home today?',
  wall:'Które zdjęcie powiesimy w salonie?|Which photo shall we hang in the living room?',
  park:'Wolę park, bo lubię zieleń.|I prefer the park because I like greenery.',
  river:'Wybieram rzekę, bo przypomina mi lato.|I choose the river because it reminds me of summer.',
  approve:'Też tak myślę!|I think so too!',
  other:'Spróbujmy. Zawsze możemy je zmienić.|Let’s try it. We can always change it.'
};
Object.assign(SEND,{supper:DINNER.invite,formalSupper:DINNER.formal});
function domesticLines(speak){
  speak(COACH,[ROOM_PL,DINNER.serve,...Object.values(GROCERIES).map(v=>v[0]),...Object.values(FURNITURE).map(v=>v[0])]);
  for(const d of Object.values(DISHES))speak(COACH,[d.label,...d.steps.map(s=>s[0])]);
  for(const id of Object.keys(CITIZENS)){
    speak(id,[TASTE[id].slice(2),DINNER.good,DINNER.newRoom,DINNER.photo,...Object.values(DISHES).map(d=>d.thanks)]);
    if(CAST[id])speak(id,[DINNER.talk,DINNER.together,DINNER.wall,DINNER.park,DINNER.river,DINNER.approve,DINNER.other]);
  }
}

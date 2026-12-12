// Each pair of scenes shares a setting. The same object or place appears in
// all three alternatives. Write the whole Polish phrase when the case changes.
const actionVerbs = {
 cut:    ['kroić','Kroję','cutting'],
 eat:    ['jeść','Jem','eating'],
 buy:    ['kupować','Kupuję','buying'],
 weigh:  ['ważyć','Ważę','weighing'],
 drink:  ['pić','Piję','drinking'],
 stir:   ['mieszać','Mieszam','stirring'],
 serve:  ['podawać','Podaję','serving'],
 wash:   ['myć','Myję','washing'],
 launder:['prać','Piorę','washing'],
 iron:   ['prasować','Prasuję','ironing'],
 hang:   ['wieszać','Wieszam','hanging up'],
 run:    ['biegać','Biegam','running'],
 walk:   ['spacerować','Spaceruję','walking'],
 jump:   ['skakać','Skaczę','jumping'],
 rest:   ['odpoczywać','Odpoczywam','resting'],
 plant:  ['sadzić','Sadzę','planting'],
 water:  ['podlewać','Podlewam','watering'],
 pick:   ['zbierać','Zbieram','picking'],
 read:   ['czytać','Czytam','reading'],
 search: ['szukać','Szukam','looking for'],
 write:  ['pisać','Piszę','writing'],
 hear:   ['słuchać','Słucham','listening to'],
 cook:   ['gotować','Gotuję','cooking'],
 board:  ['wsiadać','Wsiadam','getting on'],
 ride:   ['jechać','Jadę','riding'],
 exit:   ['wysiadać','Wysiadam','getting off'],
 bake:   ['piec','Piekę','baking'],
 comb:   ['czesać','Czeszę','combing'],
 dry:    ['suszyć','Suszę','drying'],
 swim:   ['pływać','Pływam','swimming'],
 dive:   ['nurkować','Nurkuję','diving'],
 sleep:  ['spać','Śpię','sleeping'],
 give:   ['dawać','Daję','giving'],
 get:    ['dostawać','Dostaję','receiving']
};

// A base form points back to the existing 500-word collection. An optional
// override supplies a different preposition or case for a specific verb.
const actionLessons = [
 ['kitchen','Na śniadanie','Breakfast',
  ['bread','chleb','chleb','bread','cut eat buy'],
  ['cheese','ser','ser','cheese','eat weigh cut']],
 ['coffee','W kawiarni','Café',
  ['coffee','kawa','kawę','coffee','drink stir serve'],
  ['tea','herbata','herbatę','tea','stir serve drink']],
 ['balcony','Pranie','Laundry',
  ['shirt','koszula','koszulę','a shirt','launder iron hang'],
  ['pants','spodnie','spodnie','trousers','hang launder iron']],
 ['market','Na targu','Fruit stall',
  ['pear','gruszka','gruszkę','a pear','weigh buy wash'],
  ['berry','truskawka','truskawki','strawberries','wash weigh eat']],
 ['playground','W ruchu','On the move',
  ['sand','plaża','po plaży','on the beach','run walk jump',{jump:['na plaży']}],
  ['woods','las','po lesie','in the forest','walk rest run',{rest:['w lesie']}]],
 ['allotment','W ogrodzie','Gardening',
  ['sunflower','słonecznik','słonecznik','a sunflower','plant water buy'],
  ['flowers','kwiaty','kwiaty','flowers','water pick plant']],
 ['library','Przy biurku','At the desk',
  ['book','książka','książkę','a book','read search buy',{search:['książki']}],
  ['message','wiadomość','wiadomość','a message','write hear read',{hear:['wiadomości']}]],
 ['restaurant','Na obiad','Lunch',
  ['soup','zupa','zupę','soup','cook stir eat'],
  ['pierogi','pierogi','pierogi','dumplings','serve eat cook']],
 ['tram','W podróży','All aboard',
  ['tram','tramwaj','do tramwaju','the tram','board ride exit',{ride:['tramwajem'],exit:['z tramwaju']}],
  ['train','pociąg','do pociągu','the train','exit board ride',{ride:['pociągiem'],exit:['z pociągu']}]],
 ['bakery','W piekarni','Bakery',
  ['roll','rogaliki','rogaliki','crescent rolls','bake eat buy'],
  ['cake','ciasto','ciasto','a cake','buy bake cut']],
 ['bathroom','Rano','Getting ready',
  ['hair','włosy','włosy','my hair','wash comb dry'],
  ['shoes','buty','buty','shoes','search wash buy',{search:['butów']}]],
 ['beach','Nad wodą','By the water',
  ['sea','morze','w morzu','in the sea','swim dive rest',{rest:['nad morzem','by the sea']}],
  ['river','rzeka','w rzece','in the river','dive rest swim',{rest:['nad rzeką','by the river']}]],
 ['kitchen','Warzywa','Vegetables',
  ['carrot','marchewki','marchewki','carrots','wash cook cut'],
  ['cucumber','ogórki','ogórki','cucumbers','cut weigh wash']],
 ['living-room','W salonie','Quiet time',
  ['sofa','kanapa','na kanapie','on the sofa','sleep read write'],
  ['chair','fotel','w fotelu','in the armchair','read write sleep']],
 ['christmas-market','Święta','Presents',
  ['gift','prezent','prezent','a present','give get buy'],
  ['bauble','bombka','bombkę','a bauble','buy give get']]
];

function actionRound([item,noun,object,meaning,verbs,forms = {}]) {
  const targets = verbs.split(' ').map(motion => {
    const [verb,first,ing] = actionVerbs[motion];
    const [pl = object,en = meaning] = forms[motion] || [];
    return {motion,verb,first,pl:first+' '+pl+'.',en:'I’m '+ing+' '+en+'.'};
  });
  return targets.map(({pl,en},answer) =>
    ({item,noun,pl,en,answer,targets,mode:'motion',kind:'Action Hunt',word:false}));
}
function actionStage([art,pl,title,a,b], i) {
  const first = actionRound(a), second = actionRound(b);
  // Space out repetitions of a scene. Keep a reproducible order for saved games.
  const order = [[0,2,1],[1,0,2],[2,1,0]][i%3];
  const other = [0,1,2].map(n => order.map(k => second[(k+n)%3]));
  const verb = c => c.targets[c.answer].verb;
  const best = other.find(set => set.every((c,j) =>
    verb(c)!==verb(first[order[j]]) && (j===2 || verb(c)!==verb(first[order[j+1]]))));
  const clues = order.flatMap((k,j) => [first[k],(best || second)[j]]);
  return {art,pl,title,pack:'actions-'+(1+Math.floor(i/3)),picture:false,action:true,clues};
}

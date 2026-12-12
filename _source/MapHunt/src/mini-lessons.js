// Each map has six connected legs. The start of the next leg is derived
// from the previous route, including when a player resumes on another clue.
const trailStep = {U:-5, R:1, D:5, L:-1};
const trailArrow = {U:'↑',R:'→',D:'↓',L:'←'};
const trailDirection = {U:'up',R:'right',D:'down',L:'left'};
function followTrail(from,dir){
  if(!(dir in trailStep) || (dir==='L'&&from%5===0) || (dir==='R'&&from%5===4))return -1;
  const to=from+trailStep[dir];
  return to>=0&&to<20 ? to : -1;
}
const trailLegs=[
 ['Leśna ścieżka','Forest path',12,[
  ['R','Idź w prawo.','Go right.','Idź tells one person to go. W prawo means to the right.'],
  ['U','Idź w górę.','Go up.','W górę means upwards. On the map, move toward the top.'],
  ['L','Idź w lewo.','Go left.','W lewo means to the left. The opposite is w prawo.'],
  ['D','Idź jedno pole w dół.','Go one space down.','W dół means downwards. Dół means bottom.'],
  ['LL','Idź dwa pola w lewo.','Go two spaces left.','One space is jedno pole. For two spaces, say dwa pola.'],
  ['UU','Idź dwa pola w górę.','Go two spaces up.','Dwa pola tells you how far. W górę tells you which way.']
 ]],
 ['Nad rzeką','River bends',11,[
  ['UR','Najpierw w górę, potem w prawo.','First up, then right.','Najpierw introduces the first move. Potem gives the next one.'],
  ['RD','Najpierw w prawo, potem w dół.','First right, then down.','Follow w prawo before w dół. Potem means then.'],
  ['DL','Najpierw w dół, potem w lewo.','First down, then left.','The direction before potem comes first, even if both moves lead to the same corner.'],
  ['LU','W lewo, a potem w górę.','Left and then up.','A potem joins two steps and means and then.'],
  ['UL','W górę, a potem w lewo.','Up and then left.','Góra means a mountain or the top. W górę gives the direction up.'],
  ['DR','W dół, a potem w prawo.','Down and then right.','Idź can be left out when the instructions already tell you where to go.']
 ]],
 ['Górski szlak','Mountain trail',15,[
  ['UUR','Dwa pola w górę i jedno w prawo.','Two spaces up and one right.','Jedno stands for jedno pole. Pole is neuter.'],
  ['RRD','Dwa pola w prawo i jedno w dół.','Two spaces right and one down.','I joins the two instructions. One step down finishes the route.'],
  ['UUL','Dwa pola w górę i jedno w lewo.','Two spaces up and one left.','Dwa pola means two spaces. Count both before turning left.'],
  ['LLD','Dwa pola w lewo i jedno w dół.','Two spaces left and one down.','W lewo sets the first direction. W dół sets the last one.'],
  ['DDR','Dwa pola w dół i jedno w prawo.','Two spaces down and one right.','After i, jedno means the next direction lasts just one space.'],
  ['RRRU','Trzy pola w prawo i jedno w górę.','Three spaces right and one up.','After trzy, use pola just as you do after dwa.']
 ]],
 ['Wyspa skarbów','Treasure island',12,[
  ['UR','Na północ, potem na wschód.','North, then east.','Północ means north on a compass and midnight on a clock. North is up here.'],
  ['LLU','Dwa pola na zachód i jedno na północ.','Two spaces west and one north.','Na zachód means westward, to the left on this map.'],
  ['DDR','Dwa pola na południe i jedno na wschód.','Two spaces south and one east.','Południe means south or noon. Wschód means east and can also mean sunrise.'],
  ['RRUU','Dwa pola na wschód i dwa na północ.','Two spaces east and two north.','Use na with a compass direction. Na wschód points to the right.'],
  ['DLLL','Jedno pole na południe i trzy na zachód.','One space south and three west.','Say jedno pole for a single space. Here trzy stands for trzy pola.'],
  ['LDDRR','Na zachód, dwa pola na południe i dwa na wschód.','West, two spaces south and two east.','Go west first. Na południe takes you down the map and na wschód takes you right.']
 ]]
];

// Each product has three noun forms for requests. The numeral agrees with
// the gender of one item, then the noun changes again from five onwards.
const stallGoods={
 apple:['n','jabłko','jabłka','jabłek','apple','apples'],
 pear:['f','gruszkę','gruszki','gruszek','pear','pears'],
 strawberry:['f','truskawkę','truskawki','truskawek','strawberry','strawberries'],
 lemon:['f','cytrynę','cytryny','cytryn','lemon','lemons'],
 carrot:['f','marchewkę','marchewki','marchewek','carrot','carrots'],
 cucumber:['m','ogórek','ogórki','ogórków','cucumber','cucumbers'],
 tomato:['m','pomidor','pomidory','pomidorów','tomato','tomatoes'],
 potato:['m','ziemniak','ziemniaki','ziemniaków','potato','potatoes'],
 roll:['f','bułkę','bułki','bułek','roll','rolls'],
 egg:['n','jajko','jajka','jajek','egg','eggs'],
 cookie:['n','ciastko','ciastka','ciastek','biscuit','biscuits'],
 yogurt:['m','jogurt','jogurty','jogurtów','yogurt','yogurts']
};
const marketLists=[
 ['Stoisko z owocami','Fruit stall','apple pear strawberry lemon',['2000','0100','0030','0002','4000','0050']],
 ['Warzywniak','Greengrocer','tomato carrot potato cucumber',['1200','2001','0310','0023','3020','0501']],
 ['Na śniadanie','Breakfast basket','roll egg cookie yogurt',['2100','0021','1300','0052','0401','3020']],
 ['Piknik','Picnic for friends','roll pear yogurt apple cookie cucumber',['210100','102010','021002','300210','010023','201030']]
];
function makeOrder(goods,counts){
  const wanted=goods.map((id,i)=>[id,+counts[i]]).filter(([,n])=>n);
  const items=wanted.map(([id,n])=>{
    const [g,single,few,many,one,more]=stallGoods[id];
    const num=['',{f:'jedną',m:'jeden',n:'jedno'}[g],g==='f'?'dwie':'dwa','trzy','cztery','pięć'][n];
    const noun=n===1?single:n<=4?few:many;
    return {pl:num+' '+noun,en:n+' '+(n===1?one:more),n};
  });
  const list=(key,join)=>items.map((e,i)=>(i===0?'':i===items.length-1?join:', ')+e[key]).join('');
  const focus=items.find(a=>a.n===5)||items.find(a=>a.n===2)||items[0];
  const [gender,single,few,many]=stallGoods[wanted[items.indexOf(focus)][0]];
  const one=gender==='f'?'jedną':gender==='m'?'jeden':'jedno';
  const two=gender==='f'?'dwie':'dwa';
  const rule=focus.n===5?`After pięć, use the genitive plural. Compare ${two} ${few} with pięć ${many}.`:
    focus.n===1?`Poproszę means “I’d like”. Use ${one} ${single} for one and ${two} ${few} for two.`:
    focus.n===2?`Use ${two} with this ${{m:'masculine',f:'feminine',n:'neuter'}[gender]} noun. Compare ${one} ${single} with ${two} ${few}.`:
    `After two, three or four, use the plural ${few}. With five, the form changes to ${many}.`;
  return {answer:counts,goods,pl:'Poproszę '+list('pl',' i ')+'.',en:'I’d like '+list('en',' and ')+', please.',
    why:focus.pl+' = '+focus.en+'. '+rule};
}

// A listening reconstruction exercise. The goal is to reproduce the actual
// utterance, since Polish also allows other natural word orders.
const tileLines=[
 ['Co robię?','Everyday actions',[
  ['bread eat','Jem świeży chleb.','I eat fresh bread.','Jem means I eat. Świeży describes the masculine noun chleb.'],
  ['tea drink','Piję ciepłą herbatę.','I drink warm tea.','Ciepła herbata changes to ciepłą herbatę as the object of piję.'],
  ['cheese cut','Kroję żółty ser.','I slice yellow cheese.','Kroję comes from kroić. The adjective żółty describes ser.'],
  ['pear wash','Myję zieloną gruszkę.','I wash a green pear.','Zielona gruszka becomes zieloną gruszkę after myję.'],
  ['book read','Czytam ciekawą książkę.','I read an interesting book.','Ciekawy means interesting. Use ciekawą with książkę.'],
  ['berry buy','Kupuję czerwone truskawki.','I buy red strawberries.','Truskawki is plural, so czerwony becomes czerwone.']
 ]],
 ['Dokąd?','On the move',[
  ['train board','Wsiadam do pociągu.','I get on the train.','Do means into here. Pociąg changes to pociągu.'],
  ['tram ride','Jadę tramwajem do szkoły.','I take the tram to school.','Tramwajem says how you travel. Do szkoły says where you are going.'],
  ['sand run','Biegam po plaży.','I run on the beach.','Po plaży means around or along the beach. The base form is plaża.'],
  ['woods walk','Spaceruję po lesie.','I walk in the forest.','Las changes to lesie in the phrase po lesie.'],
  ['sea swim','Pływam w morzu.','I swim in the sea.','W morzu describes a location. The dictionary form is morze.'],
  ['tram exit','Wysiadam z tramwaju.','I get off the tram.','Wysiadam means I get off. Z tramwaju tells you what you are leaving.']
 ]],
 ['Od rana do wieczora','From dawn to dusk',[
  ['hair wash','Rano myję włosy.','I wash my hair in the morning.','Rano gives the time. Myję means I wash, while myjesz means you wash.','myjesz'],
  ['hair comb','Potem czeszę włosy.','Then I comb my hair.','Potem means then. Włosy is plural when talking about the hair on your head.','włos'],
  ['roll eat','Na śniadanie jem rogaliki.','I eat crescent rolls for breakfast.','Na śniadanie means for breakfast. Jem is the first person of jeść.','jesz'],
  ['soup cook','W południe gotuję zupę.','At noon I cook soup.','W południe means at noon. Zupa changes to zupę as the object of gotuję.','zupa'],
  ['flowers water','Po obiedzie podlewam kwiaty.','After lunch I water the flowers.','Obiad becomes obiedzie after po when it means after.','obiad'],
  ['chair read','Wieczorem czytam w fotelu.','In the evening I read in an armchair.','Wieczorem means in the evening. Fotel becomes fotelu after w for a location.','fotel']
 ]],
 ['Wizyta u babci','A visit to Grandma',[
  ['train ride','Dzisiaj jadę pociągiem do babci.','Today I take the train to Grandma’s.','Do babci gives the destination. Pociągiem gives the means of travel.','pociąg'],
  ['berry buy','Po drodze kupuję czerwone truskawki.','On the way I buy red strawberries.','Po drodze means on the way. Czerwone agrees with plural truskawki.','czerwoną'],
  ['cake bake','Razem z babcią piekę ciasto.','I bake a cake with Grandma.','Z babcią means with Grandma. Babcia changes to babcią after z meaning with.','babci'],
  ['soup eat','Na obiad jemy gorącą zupę.','We eat hot soup for lunch.','Jemy means we eat. Gorąca zupa changes to gorącą zupę after jemy.','gorąca'],
  ['gift give','Potem daję babci mały prezent.','Then I give Grandma a small present.','Babci tells you who receives the gift. This is the dative form of babcia.','babcią'],
  ['tram ride','Wieczorem wracam tramwajem do domu.','In the evening I take the tram home.','Wracam means I return. Do domu means home as a destination.','dom']
 ]]
];
const miniNames={trails:'Fox Trails',orders:'Market Day',sentences:'Sentence Builder'};
function makeMiniStages(){
  const result=[];
  function add(mode,art,pl,title,rows){
    const kind=miniNames[mode];
    result.push({art,pl,title,picture:false,mini:mode,pack:'mini-'+(1+Math.floor(result.length/2)),
      clues:rows.map(c=>({...c,kind,mode,word:false,spoken:[c.pl]}))});
  }
  for(const [pl,title,start,legs] of trailLegs){
    let pos=start;
    add('trails','park',pl,title,legs.map(([answer,pl,en,why])=>{
      const from=pos;
      for(const d of answer){
        pos=followTrail(pos,d);
        if(pos<0) throw Error(pl);
      }
      return {from,pl,en,answer,why};
    }));
  }
  for(const [pl,title,ids,orders] of marketLists)
    add('orders','market',pl,title,orders.map(q=>makeOrder(ids.split(' '),q)));
  for(const [pl,title,sentences] of tileLines)
    add('sentences','library',pl,title,sentences.map(([scene,pl,en,why,extra])=>{
      const answer=pl.slice(0,-1);
      return {scene,pl,en,why,answer,tiles:answer.split(' '),extra};
    }));
  return result;
}
const routeArrows=route=>[...route].map(d=>trailArrow[d]).join(' ');
function miniSolution(c){
  if(c.mode==='trails')return routeArrows(c.answer);
  if(c.mode==='orders')return c.goods.map((id,i)=>+c.answer[i]?c.answer[i]+' × '+stallGoods[id][4]:'').filter(Boolean).join(' · ');
  return c.pl;
}

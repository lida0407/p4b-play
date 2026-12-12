// Coordinates are percentages in the north-up painting. Keep the saved
// VENUES indices stable even when the map or the path network changes.
// A label sits at the destination, the sprite stands on its approach.
const STOPS={
  home:   [8.8,73, 'bracka','Śródmieście'],
  cafe:   [34,78,  'south','Śródmieście'],
  street: [42,23,  'castle','Stare Miasto'],
  hall:   [70,94,  'glass','Łazienki Królewskie'],
  florist:[21.5,30,'saxon','Ogród Saski'],
  market: [8,19.5, 'hala','Wola'],
  bakery: [84,14.5,'spires','Praga'],
  library:[45,52,  'books','Powiśle'],
  shop:   [26,56,  'zlote','Śródmieście'],
  park:   [54,85,  'trees','Łazienki Królewskie'],
  cinema: [25,94,  'film','Śródmieście'],
  bistro: [89,30,  'factory','Praga'],
  gym:    [91,54,  'arena','Praga'],
  pool:   [92,69,  'swim','Saska Kępa'],
  tram:   [9,60,   'rails','Śródmieście'],
  river:  [55,64,  'quay','Powiśle']
};
const STREETS={
  hala:[15,19],wola:[10,23],north:[24,10],saxon:[28,31.5],fountain:[21,36],castle:[38.8,28.5],column:[40.5,20.8],
  barbican:[42,8.7],westA:[46,8.3],eastA:[62.4,7.8],spires:[77.5,16.3],brick:[67,15],
  shops:[69,23],factory:[81,32],praga:[73.5,32.2],eastB:[75.5,43.6],eastC:[80.5,63],arena:[83,53],swim:[84.8,68.3],
  blue:[10.3,36.4],west:[13,51],rails:[17.8,66],bracka:[16.4,73.2],ring:[22,72.4],south:[27.5,74],film:[19,90.3],lane:[24.3,81.7],
  zlote:[32.5,59.7],slope:[35.7,51.3],royal:[36.9,42.4],church:[39.6,35],westB:[52.9,42.7],
  rooftop:[47.4,43.1],books:[51.3,52.8],quay:[56.3,58.8],westC:[58.8,64.7],lane2:[44.7,66.1],
  garden:[41,77],trees:[47.8,83],water:[50,91],glass:[63,95.3],walk:[57.2,91.5]
};
// Only these three edges cross the Wisła. Streets join at shared names.
const BRIDGES=[['westA','eastA'],['westB','eastB'],['westC','eastC']];
const LINKS=[
  'wola hala north barbican westA','hala saxon castle column barbican','saxon fountain blue wola',
  'blue west rails bracka ring south zlote slope royal church castle','ring lane film','rails ring',
  'fountain royal rooftop westB books quay westC lane2 zlote','rooftop books',
  'south garden trees water walk glass','garden lane2',
  'eastA brick shops praga eastB arena eastC swim','brick spires factory praga','factory arena'
].map(line=>line.split(' ')).concat(BRIDGES);
const streetGraph=Object.fromEntries(Object.keys(STREETS).map(key=>[key,[]]));
for(const path of LINKS)for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i];
  streetGraph[a].push(b);streetGraph[b].push(a);
}
const points=i=>STOPS[VENUES[i]].slice(0,2);
const approach=i=>STOPS[VENUES[i]][2];
const heroPosition=i=>STREETS[approach(i)];
const districtFor=i=>STOPS[VENUES[i]][3];
const distanceOnMap=(a,b)=>Math.hypot((b[0]-a[0])*1.6,b[1]-a[1]);
function streetRoute(from,to){
  const first=approach(from),goal=approach(to);
  const queue=new Set([first]),dist={[first]:0},prev={};
  while(queue.size){
    const u=[...queue].reduce((a,b)=>dist[a]<=dist[b]?a:b);
    if(u===goal)break;
    queue.delete(u);
    for(const v of streetGraph[u]){
      const cost=dist[u]+distanceOnMap(STREETS[u],STREETS[v]);
      if(cost<(dist[v]??Infinity)){dist[v]=cost;prev[v]=u;queue.add(v)}
    }
  }
  const route=[goal];
  while(route[0]!==first)route.unshift(prev[route[0]]);
  return route;
}
function directionFrom(i,dx,dy){
  const [x,y]=points(i);
  let nearest=i,best=Infinity;
  for(let n=0;n<VENUES.length;n++){
    const [u,v]=points(n),a=(u-x)*1.6,b=v-y;
    const ahead=dx*a+dy*b,side=Math.abs(dy*a-dx*b);
    if(ahead<=0||side>ahead*1.35)continue;
    const score=ahead+2*side+side*side/ahead;
    if(score<best){best=score;nearest=n}
  }
  return nearest;
}


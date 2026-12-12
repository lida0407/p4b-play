function miniIcon(id){
  const paths={
    trails:'M5 18V8l7-4 7 4v10l-7 3z M12 4v17 M5 8l7 4 7-4',
    orders:'M3 10h18l-2 10H5z M7 10l4-7 M17 10l-4-7 M10 14v3 M14 14v3',
    sentences:'M3 4h18v13H9l-5 4v-4H3z M7 9h10 M7 13h6',
    undo:'M9 5l-6 6 6 6 M4 11h10q7 0 7 8'
  };
  return `<svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
}
function trailArt(region,from,moves,happy){
  const {p,at,shape,line,box,oval,dot,many,shade,tilt,drift,face,flower,sparkle,cream,ink}=pictureKit;
  const [water,land,coast,road,trees]=[
    ['#70bdc7','#bbda83','#65aa72','#f5d894','#308c64'],
    ['#75c6db','#bee08c','#59a88b','#ffe5a2','#37836a'],
    ['#99c6d9','#e4ede3','#879eb2','#d9bc97','#368278'],
    ['#4cb9c9','#ffdc90','#ce9761','#fff1bb','#3e9a6f']
  ][region];
  const rim='M4 123Q-3 40 37 26T135 21 Q194 12 225 25 Q293 16 322 23 Q418 -9 466 24 Q493 41 486 103 Q507 191 485 243 Q506 334 439 340 Q386 353 336 332 Q269 351 196 336 Q128 355 86 338 Q-14 352 12 245 Q-6 196 4 123Z';
  const base=box(0,0,500,360,0,water,'none')+
    many(32,i=>at((i*153)%508,(i*45+9)%348,line('M-7 0q5 4 10 0t10 0','#b9eff0',2)))+
    at(0,6,p(rim,coast,'#367f73',2))+p(rim,land,'#fff6c1',3);
  const scatter=many(105,i=>{
    const x=22+(i*137)%453,y=38+(i*53)%285;
    return at(x,y,i%3===0?line('M-3 -3l3 4 3-5',coast,1.9):oval(0,0,3+i%3,2,'#fffef779','none'));
  });
  const river=region!==1?'':line('M145 -12 Q190 54 145 116T191 199Q259 248 216 301L180 375','#519790',51)+
    line('M145 -12 Q190 54 145 116T191 199Q259 248 216 301L180 375',water,44)+line('M173 7l4 15M128 149l6 18M232 270l-2 12','#bae6f2',3);
  const tree=shade(0,1,16,5)+box(-3,-16,6,17,2,'#a46736','#72452a',2)+
    p('M0 -46L-13 -27H-8L-19 -9Q0 -2 19 -9L8 -27H13Z',trees,'#246856',2)+
    shape('M0 -43L-11 -28H-5L-16 -10L0 -8Z','#ffffff33')+
    (region===2?shape('M0 -45L-11 -29L-3 -30L2 -26L5 -32L11 -29Z','white'):'');
  const cabin=shade(0,0,24,6)+box(-17,-26,34,26,2,cream,ink,2)+box(-6,-18,12,18,3,'#ac6541',ink,2)+
    p('M-22 -24L-1 -44L22 -24L16 -20L-1 -35L-16 -20Z','#e5683e',ink,2)+dot(1,-27,3,'#52b3c0',ink,1.5);
  const peak=p('M-34 0L-3 -52L33 0Z','#7e94ac','#617489',2)+shape('M-3 -51L-16 -29L-7 -32L0 -25L3 -32L12 -28Z','#fff');
  const palm=p('M-5 0Q5 -18 -3 -42L4 -41Q12 -21 3 0Z','#c28242','#925731',2)+
    many(5,i=>at(0,-39,p('M0 0Q12 -25 28 -4Q14 -9 0 0Z',i%2?'#55a965':trees,'#296654',1.8),1,i*61-170));
  const foliage=region===3?palm:tree;
  const grove=(x,y,n)=>at(x,y,at(-10,1,foliage,.75)+at(11,4,foliage),n);
  const scenery=grove(107,122,.87)+grove(389,286,.88)+grove(474,56,.82)+grove(24,309,.85)+
    at(201,200,region===2?peak:cabin,.87)+at(388,119,region===3?palm:cabin,.82)+
    at(298,284,region===2?peak:tree,.83)+at(299,118,foliage,.76)+at(110,283,region===2?cabin:foliage,.72)+
    many(8,i=>at(20+i*62,i%2?334:31,flower(i%2?'#ffd965':'#fffdf9',.23)));
  const xy=n=>[66+92*(n%5),57+82*Math.floor(n/5)];
  const roads=many(4,i=>`M66 ${57+i*82}h368`)+many(5,i=>`M${66+i*92} 57v246`);
  const tracks=line(roads,region===2?'#be996b':'#c79552',20)+line(roads,road,16)+
    many(20,i=>at(...xy(i),dot(0,0,12,cream,'#be8847',3)+dot(0,0,4,'#c28746')));
  const path=[from];
  moves.forEach(d=>path.push(followTrail(path.at(-1),d)));
  const route=path.map((n,i)=>(i?'L':'M')+xy(n).join(' ')).join('');
  const marked=line(route,'#185d52',11)+line(route,'#58c99d',6)+
    path.slice(0,-1).map(n=>at(...xy(n),dot(0,0,11,'#ffd055','#175f50',3))).join('');
  const [x,y]=xy(path.at(-1)),[oldX,oldY]=xy(path.at(-2)??from);
  const step=moves.length&&!stillActions?
    `<animateTransform attributeName="transform" type="translate" dur=".21s" values="${oldX-x} ${oldY-y};${(oldX-x)/2} ${(oldY-y)/2-12};0 0" fill="freeze"/>`:'';
  const fox=at(x,y,'<g>'+step+shade(0,25,29)+dot(0,0,32,'#fff6d8','#96472d',3)+
    at(0,5,tilt(happy?12:-4,2.1,face()),.5)+
    (happy?sparkle(-31,-22)+sparkle(33,-30,1.25)+sparkle(37,6,.78):'')+'</g>');
  return `<svg class="motionArt" viewBox="0 0 500 360" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${base+scatter+river+tracks+scenery+marked+fox}</svg>`;
}
function marketCanopy(happy){
  const {p,at,box,line,both,many,face,mitten,tilt,plant,sparkle}=pictureKit;
  const roof=many(10,i=>at(i*50,0,p('M0 0H50V23Q25 51 0 23Z',i%2?'#fff5cf':'#de543a','#a75034',2)));
  const fox=at(250,87,tilt(happy?10:-4,2,face(happy?'happy':'speaking')),.84);
  const counter=box(-3,116,506,17,5,'#f1b668','#9c5633',3)+line('M5 121h490','#ffdc91',3);
  return `<svg class="motionArt shopTop" viewBox="0 0 500 130" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
    ${box(0,0,500,130,0,'#a8ddd5','none')+box(18,0,15,122,4,'#cd8950')+box(467,0,15,122,4,'#cd8950')}
    ${at(83,96,plant,1.1)+at(419,95,plant,1.14)+roof+fox+counter+at(250,113,both(at(44,0,mitten,.84)))}
    ${sparkle(160,66,1.3)+sparkle(348,78,.95)}
  </svg>`;
}

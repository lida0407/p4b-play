// The same prop, camera and lighting are used for each choice. Only the
// requested property changes. Objects are drawn in local coordinates.
const descriptionArt = (() => {
  const {ink,dark,cream,gold,leaf,red,blue,teal,orange,paw,p,line,shape,box,oval,dot,
    group,at,both,many,shade,drift,tilt,sparkle,face,tail,mitten,flower,steam,plant} = pictureKit;
  const colours={biały:'#fffefa',czarny:'#34333d',brązowy:'#a15b36',żółty:'#ffda2e',
    niebieski:'#3483e9',czerwony:'#e83f39',zielony:'#419b48',różowy:'#ff8ab8',
    szary:'#999da7',fioletowy:'#924ec8'};
  const paint=(words,fallback)=>colours[words.find(w=>colours[w])]||fallback;
  const gloss='#ffffff6b',shadow='#43211832', stitch='#fff3c9';
  const star=shape('M0 -12L4 -4L13 -3L7 3L8 12L0 8L-8 12L-7 3L-13 -3L-4 -4Z',stitch);
  const stripes=(x,y,n,gap)=>many(n,i=>line(`M${x+i*gap} ${y}v10`,shadow,2.4));
  const drops=many(4,i=>drift(0,12,1.1,at(23*i-35,3+6*(i%2),p('M0 -10Q-12 5 0 7Q12 5 0 -10Z','#5cc9ef','#357caa',1.8)+dot(-2,1,1.5,'white'),.87),i*.25));
  function clothes(item,c,long=false) {
    switch(item){
      case 'hat':
        return dot(0,-47,14,cream,ink)+p('M-44 24Q-43 -38 0 -39Q43 -38 44 24Z',c)
          +shape('M14 -35Q33 -29 37 19H22Q24 -22 14 -35',shadow)
          +line('M-31 0Q-25 -23 -12 -26',gloss,6)
          +box(-50,11,100,26,10,c)+stripes(-38,19,12,7)+at(0,-5,star,.85);
      case 'scarf': {
        const d=long?57:19;
        const end=(l)=>box(-15,-12,31,l+16,3,c)+line('M-12 '+(l-10)+'h25',stitch,5)+many(4,i=>line(`M${i*8-11} ${l+6} v8`,ink,3));
        return at(13,-6,end(d-12),.96,-10)+at(-10,-5,end(d),1,11)+
          box(-47,-39,94,34,14,c)+line('M-28 -29H21',gloss,5)+
          p('M-44 -26Q-1 0 42 -26Q54 -20 45 -6Q0 21 -45 -6Q-55 -17 -44 -26Z',c);
      }
      case 'dress': {
        const hem=long?63:19;
        return p(`M-13 -55L-30 -50L-42 -26L-25 -20L-18 -26L-18 -5L-51 ${hem}Q0 ${hem+13} 51 ${hem}L18 -5L18 -26L25 -20L42 -26L30 -50L13 -55Q0 -35 -13 -55Z`,c)
          +line('M-19 -5H19',stitch,6)+line(`M-43 ${hem-5} Q0 ${hem+6} 43 ${hem-5}`,gloss,4)
          +at(0,-5,flower(gold,.32));
      }
      default: {
        const tee=item==='tee',sweater=item==='sweater';
        return p(`M-14 -43 L-39 -35 L-62 ${tee?-6:23} L-42 ${tee?5:31} L-30 ${tee?-12:0} V44 H30 V${tee?-12:0} L42 ${tee?5:31} L62 ${tee?-6:23} L39 -35 L14 -43 Q0 -26 -14 -43Z`,c)
          +shape('M17 -13L29 -28V42H14Z',shadow)+line('M-24 -22V28',gloss,5)
          +(sweater||tee ?
            line('M-13 -40 Q0 -23 13 -40',stitch,4)+at(0,-2,star,1.12)+(sweater?stripes(-24,30,9,6):''):
            p('M-15 -44L-21 -31L-8 -21L0 -32L8 -21L21 -31L15 -44Q0 -30 -15 -44Z',item==='jacket'?gold:cream)+
            line('M0 -30V42',ink,2)+(item==='jacket'?line('M7 3L22 11 M-7 3L-22 11',ink,3):many(4,i=>dot(0,i*15-16,3,cream,ink,1.5))));
      }
    }
  }
  function drink(item,c) {
    const liquid={tea:'#f7a523',coffee:'#7a3d24',milk:'#fffbdb',water:'#92e2ee',drink:'#ff9637',soup:'#e5762d'}[item];
    if(item==='water'||item==='milk'||item==='drink')
      return p('M-38 -45H38L30 48Q0 55 -30 48Z','#f4fdfc')+
        p('M-32 -25 Q-19 -33 0 -25 T32 -25 L26 43 Q0 49 -26 43Z',liquid,'#c7c9b8',1.4)+
        line('M-23 -30L-18 25',gloss,6)+oval(0,-44,38,7,'#ecffff');
    if(item==='soup')return at(0,27,oval(0,11,72,15,cream)+
      p('M-63 -30Q-50 22 0 19Q50 22 63 -30Z',teal)+oval(0,-31,63,16,cream)+oval(0,-30,54,10,liquid,'none')+
      at(0,-30,flower(leaf,.34))+line('M-52 -14Q1 2 52 -14',gloss,5));
    const mug=item==='mug';
    return at(-9,6,p('M37 -23 C85 -46 90 23 37 24V10C68 12 70 -22 37 -10Z',c)
      +p('M-43 -38 H43 V18 Q42 41 23 41 H-24 Q-43 41 -43 18Z',c)
      +shape('M27 -32H41V18Q39 39 15 39H-28Q30 28 27 -32',shadow)
      +oval(0,-38,43,10,cream)+oval(0,-37,36,6,liquid||'#c48a57','none')
      +line('M-31 -16V11',gloss,7)+(mug?at(0,3,star,1.25):'')
      +(item==='tea'?line('M11 -38L11 -5',cream,2)+box(2,-7,19,23,2,gold,ink,2):''));
  }
  function furniture(item,c,tall) {
    const legs=(x,h)=>both(box(x-6,-h,12,h,3,'#c87939'));
    if(item==='chair'){
      const h=tall?60:34;
      return legs(32,h)+at(0,-h,box(-35,-60,70,62,12,c)+box(-22,-45,44,12,5,'#fff0c8',ink,1.7)
        +p('M-34 -11H34L47 4H-47Z',c)+box(-48,3,96,12,4,c)+line('M-25 -52H18',gloss,4));
    }
    if(item==='table')return legs(45,tall?92:39)+at(0,tall?-92:-39,box(-62,0,124,17,5,c)+line('M-54 6H49',gloss,3)+at(22,-12,plant,.56));
    if(item==='shelf')return at(0,tall?-108:-42,both(p('M32 6V30L49 6Z','#794525'))+box(-68,-3,136,12,3,c)
      +box(-49,-35,12,30,1,red)+box(-37,-28,13,23,2,teal)+at(23,-13,plant,.53));
    if(item==='bed')return legs(52,26)+box(-63,-75,18,59,8,'#b37745')+box(-57,-53,47,19,8,cream)+
      box(-55,-35,112,25,7,'#d39061')+p('M-20 -43H48Q62 -43 64 -21V-9H-10Q-26 -13 -20 -43Z',c)+line('M-9 -40V-13','#edcca1',4);
    return box(-47,-50,94,101,5,c)+box(-36,-39,72,79,2,'#b1e6f4')+
      shape('M-34 2L8 -38H25L-34 20Z',gloss)+box(-3,-40,7,82,1,c,ink,1.6)+box(-37,-4,74,7,1,c,ink,1.6)+box(-58,45,116,13,4,c);
  }
  function landmark(item,tall) {
    if(item==='tree') {
      const h=tall?96:43;
      return box(-9,-h,18,h,5,'#ad6538')+at(0,-h,p('M-24 26C-70 31 -75 -19 -45 -25C-32 -77 28 -78 44 -30C81 -17 63 31 27 24Q0 43 -24 26Z','#6ca44b')
        +line('M-39 -17Q-36 -27 -28 -33','#a9ce63',8)+dot(22,4,8,red,ink)+dot(3,-31,7,red,ink)+dot(-24,10,6,red,ink));
    }
    const castle=item==='tower',h=tall?117:57,x=castle?37:61;
    return box(-x,-h,x*2,h,1,castle?'#efd398':'#ffb25d')+
      p(`M${-x-8} ${-h} L0 ${-h-36} L${x+8} ${-h}Z`,red)+
      many(tall?3:1,i=>at(0,-h+18+30*i,castle?box(-9,-12,18,24,8,teal):
        both(box(19,-10,21,22,3,'#89d4e5')+line('M30 -8V9 M21 1H38',cream,2))))+
      p('M-11 0V-15Q0 -34 11 -15V0Z','#995638')+dot(5,-9,2,cream);
  }

  function object(item,words) {
    const has=w=>words.includes(w);
    const long=has('długi'),tall=has('wysoki'), c=paint(words,{
      water:blue,coffee:red,scarf:'#b960a8',milk:blue,tea:teal,pack:teal,suitcase:red,hat:blue,
      chair:teal,house:orange,tree:leaf,shirt:'#6691dd',ball:red,umbrella:blue,tee:'#e87f47',
      gift:blue,pen:teal,towel:blue,bag:'#e69b35',bucket:blue
    }[item]||'#e99641');
    switch(item){
      case 'mug':case 'coffee':case 'water':case 'drink':case 'tea':case 'milk':case 'soup': return drink(item,c);
      case 'tee':case 'dress':case 'shirt':case 'hat':case 'sweater':case 'jacket':case 'scarf':return clothes(item,c,long);
      case 'ball':return dot(0,0,50,c,ink)+shape('M-42 23Q12 53 43 -21Q58 16 24 42Q-14 61 -42 23',shadow)+
        line('M-33 -5Q-31 -26 -12 -32',gloss,9)+at(5,3,star,1.64,14);
      case 'towel': {
        const height=long?121:76;
        return at(0,4-height/2,box(-53,-6,106,13,6,'#b17f53')+box(-39,-6,78,height,7,c)+
          line('M-30 6V'+(height-16),gloss,5)+line('M-36 '+(height-24)+'H36 M-36 '+(height-16)+'H36',stitch,3)+
          many(10,i=>line(`M${i*8-36} ${height-5}v6`,ink,2)));
      }
      case 'umbrella':return line('M0 -47V42Q0 66 -19 61Q-28 60 -27 47',ink,8)+
        line('M0 39Q0 67 -19 59Q-27 56 -26 47','#d99851',4)+
        p('M-70 4Q-62 -51 0 -49Q62 -51 70 4Q44 -12 32 6Q0 -11 -31 6Q-47 -12 -70 4Z',c)+
        shape('M2 -47Q25 -35 33 4Q48 -13 67 0Q41 -34 2 -47',shadow)+
        line('M-31 6 Q-25 -37 0 -49 Q25 -37 32 6',ink,2.1)+line('M-48 -20L-37 -30',gloss,5)+dot(0,-50,5,c,ink);
      case 'gift':return box(-46,-27,92,70,6,c)+box(-52,-36,104,19,4,c)+
        box(-8,-36,16,79,1,gold)+both(p('M0 -36Q-5 -64 -24 -54Q-45 -34 0 -36Z',gold)+line('M-40 31H-30',gloss,3))+
        box(-43,-14,86,6,2,shadow,'none');
      case 'bag':return line('M-25 -12V-27Q-24 -64 0 -64Q24 -64 25 -27V-12',ink,10)+
        line('M-25 -12V-27Q-24 -64 0 -64Q24 -64 25 -27V-12','#ce8a4c',5)+p('M-42 -23H42L48 47H-48Z',c)+
        both(dot(24,-11,5,gold,ink))+at(0,14,star,1.4)+line('M-34 -12L-37 33',gloss,4);
      case 'chair':case 'bed':case 'window':case 'shelf':case 'table':return furniture(item,c,tall);
      case 'tower':case 'house':case 'tree':return landmark(item,tall);
      case 'pen':case 'spoon': {
        const length=long?133:69;
        return at(-length*.38,length*.25, item==='pen'?
          box(-4,-9,length,18,4,c)+p('M-3 -8L-20 0L-3 8Z',gold)+box(length-14,-10,14,20,3,gold)+line(`M${length-8} -13h-36`,ink,4):
          box(0,-5,length,10,5,'#b8cbd3')+oval(-3,0,24,17,'#cee5eb')+line('M-18 2Q-8 -11 4 -8','white',4),1.1,-34);
      }
      case 'train': {
        const wheel=dot(0,0,9,dark,ink)+dot(0,0,4,'#a8b7b9');
        const car=box(0,-7,42,38,5,teal)+box(6,0,30,17,2,cream)+at(10,31,wheel)+at(32,31,wheel);
        return at(long?53:9,0,line(long?'M-154 42H63':'M-75 42H83','#c59151',4)+
          at(-61,0,car)+(long?at(-108,0,car)+at(-155,0,car):'')+
          box(-15,-29,36,57,3,red)+box(-20,-32,45,9,3,gold)+box(-9,-17,22,18,3,cream)+
          box(32,-19,13,23,2,ink)+box(27,-22,23,8,2,ink)+box(20,-3,34,32,5,red)+
          at(2,29,wheel,1.32)+at(41,32,wheel)+at(37,-34,drift(-6,-8,2,dot(0,0,7,cream)+dot(-13,-9,10,cream))));
      }
      case 'pack':return box(-16,-51,32,26,10,'none',ink,6)+box(-43,-43,86,95,24,c)+
        box(-30,1,60,38,8,'#f1ae45')+line('M-28 13H28',ink,2.5)+line('M12 14V23',cream,4)+box(-10,-30,20,19,4,cream);
      case 'suitcase':return box(-16,-56,32,25,5,ink)+box(-49,-39,98,80,10,c)+
        both(box(24,-39,10,80,4,'#ffb858')+dot(29,46,6,ink))+at(8,-16,box(-11,-9,22,18,2,cream)+dot(0,-3,2,ink),1,-24);
      case 'bucket':return p('M-53 -23L-39 48H39L53 -23Z',c)+line('M-49 -20C-48 -75 48 -75 49 -20',ink,4)+
        box(-58,-27,116,13,6,c)+line('M-34 -2L-29 33',gloss,6)+at(8,14,star,1.38);
      default: throw Error('Missing prop '+item);
    }
  }
  const svg=(width,height,scene,cl='')=>`<svg aria-hidden="true" focusable="false" class="motionArt ${cl}" viewBox="0 0 ${width} ${height}" stroke-linecap="round" stroke-linejoin="round">${scene}</svg>`;
  const wall=box(0,0,240,210,0,'#a8d7ce','none')+box(18,9,204,182,89,'#d7e9d8','#fff3ca',4)+
    box(25,16,190,170,82,'#e6f0dc','#a7d6c3',1.8)+shape('M48 174L124 16L164 25L83 174Z','#fffcdb52');
  const ground=box(0,166,240,50,0,'#e8a65e','#965431',2)+line('M0 171H240','#ffdc90',6)+
    line('M0 199H240M14 181H39M174 192H201','#c48546',2)+line('M27 190H53M168 180H185','#ffd18a',4);
  const garden=box(0,0,240,212,0,'#94dae7','none')+dot(191,35,18,'#ffed96')+
    shape('M0 65Q2 46 28 48Q40 26 54 46Q75 43 81 65 M159 91Q170 74 188 77Q214 50 231 78H240V91Z','#fffbea')+
    shape('M0 139Q50 96 114 140Q190 98 240 147V208H0Z','#92bc76')+
    shape('M0 166Q120 139 240 168V209H0Z','#bed978')+line('M13 180l5 -8m0 8l7 -4m187 18l7 -9m1 9l8 -4',leaf);
  function scene(item,words,compact=false) {
    const has=w=>words.includes(w);
    const tall=has('wysoki')||has('niski');
    const heat=has('gorący')||has('zimny'),mass=has('ciężki')||has('lekki');
    const outside=['tree','tower','house'].includes(item);
    const bottom=outside||['chair','table','bed','shelf'].includes(item);
    let scale=has('mały')?.72:has('duży')?1.32:1.04;
    if(tall||outside) scale=1;
    if(mass)scale=.88;
    let y=bottom?175:has('mały')?142:has('duży')?106:119;
    if(item==='chair'&&!tall&&!mass&&!has('mały')) scale=1.27;
    if(item==='scarf'&&!has('długi'))y+=11;
    if(heat)y=124;
    if(mass)y=bottom?139:96;
    if(has('długi')) y=107;
    if(compact)y=107;
    let bg=outside?garden:wall+ground;
    if(tall)bg+=at(24,18,line('M0 0V151','#874f34',2)+many(11,i=>line('M0 '+i*15+'h'+(i%2?7:13),'#874f34',2)));
    if(!tall&&!mass&&!heat&&!compact) bg+=sparkle(45,76,.81)+sparkle(198,53,.54);
    const under=mass?weigh(has('ciężki')):item==='shelf'?'':shade(120,178,has('mały')?37:has('duży')?84:60);
    const prop=at(120,y,object(item,words),scale);
    let effect='';
    if(heat) effect=temperature(has('gorący'));
    if(has('mokry'))effect=oval(120,184,78,10,'#78d5ed','#4aa0ba',2)+drift(0,4,1.5,at(120,164,drops))+
      at(194,74,drops,.58)+at(36,116,drops,.46);
    if(has('suchy'))effect=at(189,46,dot(0,0,13,gold,'#df8023')+many(8,i=>group('rotate('+45*i+')',line('M19 0h6','#df8023',3))));
    return svg(240,208,bg+under+prop+effect,'prop');
  }
  function weigh(heavy) {
    return at(120,145,shade(0,48,80)+box(-58,0,116,45,9,'#419184')+box(-69,-10,138,14,5,cream)+
      box(-44,8,88,31,5,'#18473c')+`<text x="0" y="31" font-size="24" font-weight="900" font-family="Nunito,sans-serif" fill="#fcf5c5" text-anchor="middle">${heavy?10:1} kg</text>`);
  }
  function temperature(hot){
    const c=hot?'#e0482d':'#287ad3';
    const meter=at(204,97,box(-9,-36,18,73,9,cream)+dot(0,37,14,cream,ink)+
      line(hot?'M0 34V-23':'M0 34V21',c,8)+dot(0,37,9,c));
    const flake=many(6,i=>group('rotate('+i*60+')',line('M0 0V-18M-5 -14L0 -9L5 -14',c,2.6)));
    return meter+(hot?at(113,64,steam.replaceAll('#fff9e4','#ce723a'),1.14):
      at(119,52,drift(2,4,2,flake))+at(69,73,flake,.65));
  }

  function guide(){
    return svg(144,123,at(72,77,tilt(4,3.8,face('speaking'))),'guideFace');
  }
  // Each layer of the fox's outfit reuses the colours of the garment on the rack.
  function fitting(clothing,celebrate=false) {
    const {top,hat,scarf}=clothing;
    const floor=box(-1,215,290,64,0,'#dfa261','none')+line('M0 245H288M68 215L26 276M220 215L258 276','#bf7846',2)
      +oval(144,237,112,23,'#b5543e',ink)+oval(144,236,99,17,'#e8845a','#ffe8a5',3);
    const curtain=p('M-3 -3H82Q76 73 32 125Q43 190 53 219Q29 233 -2 224Z','#258979')+
      line('M17 0Q24 93 12 126L24 217 M55 0Q54 64 29 111','#136959',9)+
      line('M35 2Q35 71 22 107 M23 142L35 204','#5aba9a',5)+box(-6,116,43,14,6,gold)+
      at(34,124,flower(gold,.42));
    const room=box(0,0,288,270,0,'#ffe0a2','none')+
      many(13,i=>line(`M${i*24} 0v218`,'#edc486',3))+box(43,-11,202,249,95,'#f9c275','#bf7943',3)+
      box(51,0,186,212,90,'#ffeec7','#fff6d8',5)+floor+at(144,0,both(at(-144,0,curtain)))+
      line('M0 6H288',ink,12)+line('M0 6H288',gold,7);
    const shadeTop=paint(top?.words||[],top?.item==='jacket'?'#d57f35':teal);
    const shoes=both(box(6,89,29,47,12,orange)+oval(25,130,21,11,paw)+line('M35 134l-2 5M27 135v5',ink,2));
    const body=p('M-26 26Q-50 26 -68 83L-45 92L-36 71L-40 105Q0 117 40 105L36 71L45 92L68 83Q52 25 26 26Z',shadeTop)
      +both(line('M32 56L36 76M50 79L61 75',shadow,6)+at(59,90,mitten,.96))
      +line('M-29 102 Q0 109 29 102',gloss,4);
    let print=at(0,70,star,1.3);
    if(top?.item==='shirt') print=both(p('M0 41L11 56L29 37L24 29Z',cream))+
      line('M0 37V106',shadow,3)+many(4,i=>dot(0,55+i*14,3,cream,ink,1.5));
    if(top?.item==='jacket') print=both(line('M12 69L32 80',ink,4))+line('M0 30V105',ink)+box(-4,52,8,11,2,gold);
    if(top?.item==='sweater')print=many(4,i=>at(i*17-25,76,star,.56))+line('M-32 96Q0 105 32 96',cream,4);
    let neck='';
    if(scarf) {
      const col=paint(scarf.words,'#b960a8'),l=scarf.words.includes('długi')?62:29;
      neck=at(10,36,tilt(-5,2.4,box(-8,0,21,l,3,col)+line('M-6 '+(l-9)+'h17',stitch,4)+
        many(4,i=>line(`M${5*i-6} ${l}v6`,ink,2))),1,-13)+
        p('M-39 24Q0 44 39 24L39 42Q0 63 -39 42Z',col)+line('M-26 36Q-12 42 1 43',gloss,4);
    }
    const cap=hat?at(0,-46,clothes('hat',paint(hat.words,blue)),.85):'';
    const ears=at(0,0,tilt(3,3.4,face('speaking')+cap));
    const wet=hat?.words.includes('mokry')||top?.words.includes('mokry') ? at(49,70,drops,.6):'';
    const friend=at(144,100,tilt(-9,2.9,at(0,30,tail),0,80)+shoes+body+print+neck+ears+wet,.97);
    return svg(288,270,room+shade(144,234,61)+friend+sparkle(65,118,.72)+sparkle(225,85,.86)+
      (celebrate?many(8,i=>sparkle(50+188*(i%2),38+Math.floor(i/2)*58,.55+i%3*.19)) : ''),'foxOutfit');
  }
  return {scene,guide,fitting};
})();

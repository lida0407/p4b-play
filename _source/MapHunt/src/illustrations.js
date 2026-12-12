// Original vector puppets for the action rounds. All coordinates are local to
// a 240 × 232 stage. The first frame doubles as the reduced-motion illustration.
const {illustrateAction,pictureKit} = (() => {
  const ink='#613421', dark='#44281e', cream='#fff4d6', gold='#ffc644', leaf='#488d58';
  const red='#e4573c', blue='#5bb9cc', teal='#247a70', orange='#ed742e', paw='#84422c';
  const p=(d,f='none',s=ink,w=2.8)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const line=(d,c=ink,w=3)=>p(d,'none',c,w);
  const shape=(d,c)=>p(d,c,'none');
  const box=(x,y,w,h,r,f,s=ink,l=2.8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${l}"/>`;
  const oval=(x,y,w,h,f,s=ink,l=2.8)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${l}"/>`;
  const dot=(x,y,r,f,s='none',w=2.5)=>oval(x,y,r,r,f,s,w);
  const group=(t,body)=>`<g transform="${t}">${body}</g>`;
  const at=(x,y,body,size=1,angle=0)=>group(`translate(${x} ${y}) rotate(${angle}) scale(${size})`,body);
  const mirror=body=>group('scale(-1 1)',body);
  const both=body=>body+mirror(body);
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const shade=(x,y,rx,ry=7)=>oval(x,y,rx,ry,'#76371838','none');
  function track(type,keys,duration,body,offset=0,ease=true) {
    const curve = ease ? `calcMode="spline" keySplines="${keys.slice(1).map(()=>'.38 0 .48 1').join(';')}"` : '';
    return `<g><animateTransform attributeName="transform" type="${type}" begin="-${offset}s" values="${keys.join(';')}" dur="${duration}s" ${curve} repeatCount="indefinite"/>${body}</g>`;
  }
  const drift=(x,y,t,body,offset=0)=>track('translate',['0 0',x+' '+y,'0 0'],t,body,offset);
  const tilt=(a,t,body,x=0,y=0)=>track('rotate',[0,a,0].map(v=>[v,x,y].join(' ')),t,body);
  const sparkle=(x,y,size=1)=>at(x,y,tilt(36,1.8,p('M0 -12 Q2 -2 10 0 Q2 2 0 12 Q-2 2 -10 0 Q-2 -2 0 -12Z','#fff2ab','#df8634',1.8)),size);
  const wink=oval(0,0,5.3,7,dark,'none')+dot(1.7,-2.5,1.7,'white');
  const closed=line('M16 3 Q23 10 30 3',dark,3.8);
  const cheeks=both(oval(38,13,9,5,'#ffb08a','none')+dot(37,13,1.8,'#ce705a')+dot(42,12,1.6,'#ce705a'));
  function face(mood='happy',hair=false){
    const ear=p('M17 -35 Q34 -68 54 -71 Q69 -64 54 -12Z',orange)
      +shape('M31 -36 Q46 -60 51 -59 Q56 -48 47 -28Z','#9a4433')
      +shape('M34 -36 L47 -46 L48 -40 L54 -43 L48 -27Z','#ffba85');
    const eyes = mood==='sleep' ? closed : at(23,-1,`<g><animateTransform attributeName="transform" type="scale"
      values="1 1;1 1;1 .08;1 1" keyTimes="0;.948;.973;1" dur="3.8s" repeatCount="indefinite"/>${wink}</g>`);
    const mouth = mood==='speaking' ?
      '<g class="guideMouth">'+oval(0,24,9,7,'#963e31',dark,2.4)+shape('M-6 26 Q0 21 6 26 Q0 32 -6 26','#fc977c')+'</g>'+
      '<g class="guideSmile">'+line('M-10 21 Q0 30 10 21',dark,3.2)+'</g>' : mood==='eat' ? oval(0,24,10,8,'#9b3930',dark,2.4)+shape('M-7 27 Q0 21 7 27 Q0 34 -7 27','#f79879') :
      mood==='sleep' ? dot(0,24,4,dark) : line('M-10 21 Q0 30 10 21',dark,3.2);
    return both(ear)+p('M-54 -12 Q-46 -47 -10 -46 L-17 -54 Q-4 -55 3 -48 L10 -55 L15 -46 Q49 -40 54 -12 L64 3 L57 4 L62 12 Q44 38 0 40 Q-44 38 -62 12 L-57 4 L-64 3Z',orange)
      +shape('M-54 -11 Q-43 -34 -13 -39 Q-26 -34 -31 -24 M-12 -41 L-9 -46 L0 -40 M7 -41 L10 -47 L15 -39','#ffb54d')
      +shape('M-59 11 L-52 3 L-60 2 Q-39 -8 -15 12 Q0 6 15 12 Q39 -8 60 2 L52 3 L59 11 Q37 37 0 38 Q-37 37 -59 11Z',cream)
      +both(eyes+line('M16 -14 Q22 -19 29 -15','#883623',3.3))+cheeks
      +p('M-9 10 Q0 6 9 10 Q9 16 0 18 Q-9 16 -9 10Z',dark,dark,2)+oval(2,11,3,1.4,'#c27f5a','none')+mouth
      +(hair?p('M-44 -29 Q-46 -63 -7 -63 C9 -75 39 -66 45 -44 L53 -26 Q36 -12 23 -30 Q11 -12 0 -25 Q-19 -5 -44 -29Z','#a14c25')+
        line('M-31 -32 Q-12 -36 -11 -53 M1 -38 Q9 -42 10 -54 M23 -51 Q23 -41 34 -37','#ef8d43',5):'');
  }
  const vest=p('M-47 90 Q-49 32 -22 22 H22 Q49 32 47 90Z',teal)
    +shape('M-32 89 L-26 48 L-4 60 L24 44 L32 89Z','#35978a')
    +p('M-29 31 Q0 40 29 31 L25 42 L36 58 L15 52 L10 45 Q-6 49 -29 40Z',gold)
    +both(dot(22,64,3,cream));
  const tail=p('M-11 60 Q-77 90 -87 32 Q-88 12 -103 -4 Q-52 -4 -49 23 Q-36 49 -9 32Z',orange)
    +shape('M-98 -2 Q-69 1 -58 12 L-69 12 L-62 24 L-76 21 L-77 32 L-85 28 Q-86 10 -98 -2Z',cream);
  const mitten=oval(0,0,14,12,paw)+line('M-4 6 L-5 10 M3 6 L3 10','#582a1c',2);
  function arm(x,y,dx=0,dy=0,t=2){
    const start=x<0?-37:37, s=Math.sign(start);
    const elbow=(start+s*70)/2;
    const d=`M${start} 50 Q${elbow} ${y+10} ${x} ${y}`;
    return drift(dx,dy,t,line(d,ink,23)+line(d,orange,17)+at(x,y,mitten));
  }
  const fox=(mood='',hair=false)=>vest+tilt(-4,3.1,face(mood,hair),0,35);
  const desk=box(-3,160,246,80,0,'#e7a260')+box(0,162,240,5,0,'#ffce87','none')
    +line('M0 192 H240 M0 227 H240','#c88146',2)+line('M10 179 H32 M45 179 H52 M183 216 H220 M8 207 H35 M194 174 H233','#f8c17b',4);
  const plant=shape('M0 -2 Q-37 -29 -26 -45 Q-8 -50 0 -20 Q6 -60 17 -54 Q34 -52 10 -16 Q34 -35 40 -25 Q43 -11 0 -2','#56946d')
    +p('M-20 -9 H20 L15 18 H-14Z','#ce7954','#b66c45')+box(-23,-14,46,9,3,'#f49b5b','#b66c45');
  const windowFrame=box(0,0,69,106,29,'#ffe9b9','#d9a362',4)+box(7,7,55,97,23,'#9cd9df','none')
    +dot(23,32,12,'#ffef9f')+shape('M7 64 Q30 39 62 61 V98 H7Z','#fdf8d3')
    +shape('M7 84 Q25 60 62 74 V103 H7Z','#92bd80')+line('M34 4 V103 M6 56 H64','#ffedc5',6)
    +box(-6,101,81,8,4,'#edb979','#d69c5c',2);
  function room(id) {
    return box(0,0,240,232,0,`url(#${id}wall)`,'none')+many(8,i=>line(`M${i*35} 0v160`,'#9f6b5120',1.8))
      +at(173,12,windowFrame)+at(-12,39,box(-6,0,71,8,3,'#bd774a','none')+
      box(31,35,14,39,4,'#699e8c','none')+box(15,27,13,47,2,'#d78950','none')+box(47,30,11,44,2,'#e5a331','none')+
      box(-5,74,73,9,2,'#bc764f','none'))+at(206,139,plant,.79)
      +shape('M197 0 H240 V44 L131 162 H58Z','#fff3c42b');
  }
  const tree=shape('M-4 4 L-2 -62 L4 -62 L6 4Z','#916143')
    +shape('M0 -118 Q16 -89 29 -68 L18 -68 L36 -44 L23 -44 L42 -18 L-42 -18 L-23 -44 L-36 -44 L-18 -68 L-29 -68Z','#3c8b70')
    +shape('M0 -118 L0 -20 L-42 -18 L-23 -44 L-36 -44 L-18 -68 L-29 -68Z','#70a76d');
  const sky=box(0,0,240,232,0,'#99dee8','none')+dot(185,38,23,'#ffed93')+
    drift(18,0,7,shape('M0 56 Q6 41 22 42 Q30 17 45 39 Q68 31 79 56Z M130 77 Q145 50 157 64 Q178 42 195 63 Q220 60 226 77Z','#fff9de'));
  function outdoors(forest=false) {
    return sky+shape('M0 107 Q51 62 126 110 Q184 69 240 88 V232 H0Z','#85bc80')
      +shape('M0 115 Q77 165 159 106 Q193 95 240 100 V232 H0Z','#b7d577')
      +(forest?at(175,144,tree,.86)+at(212,161,tree,1.26)+at(24,151,tree,1.14)+at(60,144,tree,.68):'')
      +shape('M0 181 Q88 169 240 175 V232 H0Z','#ecc179')+line('M12 205 h35 M172 220h48 M85 188h13','#f6d692',5);
  }
  const plate=shade(0,6,75,14)+oval(0,0,76,15,'#fff6d8')+oval(0,-2,62,9,'#f1deb7','#58a697',2);
  const sprig=both(p('M0 2 Q-2 -17 -17 -13 Q-15 2 0 2Z',leaf,'#326649',1.8));
  function flower(col,size) {
    return at(0,0,many(8,i=>group('rotate('+45*i+')',oval(0,-17,9,13,col,'#b4692d',1.6)))+dot(0,0,13,'#8e4a29',ink)+dot(3,-4,4,'#c78135'),size);
  }
  const page=box(-30,-34,60,69,6,cream)+line('M-18 -21h36 M-18 -9h33 M-18 4h29 M-18 16h20','#b7825b',3.4);
  const mug=(tea)=>p('M21 -22 Q60 -32 48 -5 Q43 8 26 6 L26 -4 Q45 -3 42 -14 Q41 -18 25 -15Z',tea?'#42ae94':'#e6674c')
      +p('M-32 -22 H31 Q33 22 11 25 H-11 Q-33 22 -32 -22Z',tea?'#51b7a4':'#e6674c')
      +oval(0,-22,32,8,cream)+oval(0,-21,26,4.7,tea?'#e7a02c':'#78381f','none')
      +line('M-23 -10 Q-22 8 -14 12','#ffce97',4)
      +(tea?line('M12 -22 L12 1',cream,2)+box(6,-1,12,15,2,gold,ink,1.4):dot(5,2,9,cream)+dot(5,2,4,gold));
  const steam=many(3,i=>drift(2,-11,1.8,line(`M${i*16-15} 0 q-6 -6 0 -12 t0 -13`,'#fff9e4',4),i*.45));
  const berry=p('M-19 -6 C-19 -25 19 -25 19 -6 Q17 13 0 23 Q-17 13 -19 -6Z','#e34a40')
    +at(0,-14,sprig,.87)+many(6,i=>dot((-1)**i*(4+(i%3)*3),-7+3.7*i,1.7,'#ffda74'));
  const shoe=p('M-25 -18 L-4 -17 L6 -5 Q29 0 28 11 V16 H-27Z',blue)+box(-28,10,57,9,3,cream)
    +line('M-9 -8 l10 -5 M-3 -3 l10 -4 M3 3 l10 -5',cream);
  const dumpling=p('M-27 6 C-28 -21 19 -30 28 7 C25 18 -25 18 -27 6Z','#ffdc91')
    +line('M-21 -1 Q-12 -17 0 -8 Q7 -19 20 -3','#bd773f',3);
  const bun=p('M-38 19 Q-45 -23 -9 -24 C18 -31 41 -10 38 19 Q22 -4 0 6 Q-21 -2 -38 19Z','#de8b31')
    +p('M-24 -20 Q0 -35 24 -20 L12 6 Q0 15 -13 7Z','#ffbe4a')+line('M-11 -16 Q0 -22 11 -16','#ffec93',5);
  const carrot=p('M-40 0 Q-38 -18 -20 -15 L43 -1 Q48 4 41 6 L-20 15 Q-39 16 -40 0Z','#fa8835')
    +line('M-22 -14 l1 9 M1 11 l-1 -7 M15 -7 v6','#bf4927',3)+at(-38,0,sprig,1,-90);
  const cucumber=box(-42,-15,84,30,14,'#5eac59')+line('M-29 -7 H27','#acd964',4)+many(5,i=>dot(i*14-28,4,2,'#397844'));
  const envelope=box(-38,-24,76,48,5,cream)+p('M-36 -21 L-6 2 Q0 8 6 2 L36 -21','#f9d690')+dot(0,3,8,red);
  const items = {
    bread:p('M-50 13 Q-51 -24 0 -26 Q51 -25 50 13 Q44 25 0 24 Q-44 25 -50 13Z','#cd7025')
      +shape('M-47 9 Q-39 -26 0 -23 Q40 -21 46 8 Q19 21 -47 9Z','#ee9e3b')
      +line('M-21 -18 q-12 9 -10 18 M-1 -21 q-12 9 -10 20 M19 -18 q-12 8 -10 19','#ffe393',6),
    cheese:p('M-40 -5 L8 -26 L42 -10 L42 21 H-40Z','#ffb324')+p('M-40 -5 L8 -26 L42 -10Z','#ffe68d')
      +dot(-23,9,7,'#ea811f')+dot(7,3,5,'#e78618')+dot(28,11,7,'#e98921'),
    pear:p('M-24 -2 C-12 -15 -19 -35 -1 -35 Q13 -35 17 -14 Q43 21 15 31 Q-24 44 -30 18 Q-34 7 -24 -2Z','#bfce45')
      +line('M0 -33 Q1 -46 7 -48',ink,4)+at(0,-37,sprig,.89)+line('M-20 16 Q-24 10 -17 4','#fdf398',6),
    berry:at(-21,6,berry,1,-18)+at(23,6,berry,1,16)+at(1,-19,berry,.98,-10),
    coffee:mug(false),tea:mug(true),
    shirt:p('M-16 -32 L-36 -27 L-51 -5 L-32 5 L-25 -7 V33 H25 V-7 L32 5 L51 -5 L36 -27 L16 -32 Q0 -11 -16 -32Z',blue)
      +p('M-16 -32 L-8 -14 L0 -22 L9 -14 L16 -32 Q0 -21 -16 -32Z',cream)+line('M0 -20 V31','#278497',2)+many(3,i=>dot(0,i*12-7,2,cream)),
    pants:p('M-26 -36 H26 L32 37 H7 L0 -7 L-7 37 H-32Z','#3f81aa')
      +line('M-26 -24 H26 M-13 -23 q-2 11 -14 11 M13 -23 q2 11 14 11 M-29 27h22 M8 27h21','#a8e1df',3)+dot(0,-30,3,gold),
    sunflower:line('M0 33 V-13',leaf,6)+at(0,21,sprig,1.36)+at(0,-13,flower(gold,1.1)),
    flowers:many(3,i=>at(0,30,line('M0 0V-44',leaf,5)+at(0,-44,flower([red,'#fbaec3',gold][i],.74)),1,(i-1)*32))+at(0,25,sprig),
    book:box(-31,-39,62,78,5,teal)+box(-30,25,61,12,4,cream)+line('M-21 -35 V22','#82cfa8',4)+at(6,-6,flower(gold,.55)),
    message:envelope, shoes:at(-11,-15,shoe)+at(7,12,shoe,1.13), roll:at(-21,10,bun,.82,-20)+at(18,-12,bun,.9,18),
    cake:p('M-42 -12 Q0 -23 42 -12 V19 Q0 34 -42 19Z','#cc803b')+line('M-39 5Q0 16 39 5',cream,7)
      +p('M-42 -14 C-42 -30 42 -30 42 -14 L42 -5 Q33 4 28 -5 Q15 10 6 -4 Q-6 9 -19 -5 Q-40 4 -42 -2Z','#fff5dc')+at(0,-24,berry,.66),
    carrot:at(-4,-9,carrot,.93,6)+at(9,11,carrot,.85,-9),
    cucumber:at(-5,-11,cucumber,1,4)+at(4,13,cucumber,1,-5),
    pierogi:at(-23,10,dumpling,.91)+at(23,10,dumpling,.96)+at(0,-10,dumpling),
    soup:oval(0,-12,47,10,cream)+p('M-47 -12 Q-38 25 0 24 Q38 25 47 -12Z','#5ebdb6')
      +oval(0,-10,43,9,'#e78131')+at(0,-9,sprig,.58),
    gift:box(-35,-19,70,53,4,red)+box(-40,-31,80,16,3,'#ff8059')+box(-7,-31,14,65,1,gold)
      +both(p('M0 -32 C-4 -62 -45 -43 -21 -35Z',gold)),
    bauble:line('M0 -32 q-13 -21 0 -21 t0 21')+box(-11,-38,22,15,3,gold)+dot(0,2,32,red,ink)
      +line('M-30 -2 Q0 12 30 -2 M-28 11Q0 26 28 11',gold,5)+dot(-13,-12,6,cream)
  };

  const coin=dot(0,0,15,gold,ink)+dot(0,0,10,'#f3a528','#fff299')+line('M-3 -3L1 -6V5','#fff5a2',3);
  const register=box(-32,-7,65,41,5,teal)+box(-28,-28,57,24,5,dark)+box(-20,-23,41,14,2,'#b3e195','none')
    +line('M-13 -16 h6 m6 0h6 m6 0h4',leaf,4)+box(-36,17,72,17,4,'#308080')+line('M-15 25h30',cream)
    +many(4,i=>dot(i*14-21,6,4,i===3?gold:cream));
  const tray=box(-78,0,156,12,6,teal)+box(-87,-3,174,8,4,cream);
  const shine=drift(0,-5,1.3,sparkle(-76,-5,.9)+sparkle(62,19,.6));
  const bubbles=many(6,i=>drift(4,-17,1.8,at((i%2?-1:1)*(41+i*7),149-i*11,
    dot(0,0,i%3*3+5,'#c7eff5','#479da7',2)+dot(-2,-2,2,'white')),i*.2));
  function counter(item,move) {
    const obj=items[item], cafe=item==='coffee'||item==='tea', seated=item==='sofa'||item==='chair';
    const friend=(mood='',props='')=>at(120,87,fox(mood)+props);
    const base=friend()+desk;
    const plateAt=at(120,201,plate);
    const bite={bread:obj,cheese:obj,berry,roll:bun,soup:oval(0,0,15,7,'#e58c40'),pierogi:dumpling}[item];
    const fork=item==='soup'||item==='pierogi';
    switch(move) {
      case 'cut': {
        const board=shade(122,202,94,15)+box(29,172,184,39,13,'#edbb77')+line('M35 198H206','#ce8b48');
        const blade=p('M-8 -1 L-100 -15 Q-103 10 -11 18Z','#e7f2ef')+
          line('M-84 -4L-21 7','white',4)+box(-13,-3,48,16,6,teal)+at(10,4,mitten);
        const piece=item==='carrot'||item==='cucumber'?
          oval(0,0,9,13,item==='carrot'?'#ffb74b':'#c6da65',item==='carrot'?'#c75421':'#47834c',4):at(0,0,obj,.4,8);
        return base+board+at(107,171,obj,.93)+drift(5,2,1.25,at(170,186,piece))+
          at(120,87,arm(-58,73))+at(120,87,arm(63,47,0,25,1.25))+
          at(174,132,tilt(-12,1.25,drift(0,26,1.25,blade)))+
          drift(0,5,1.25,line('M62 112 L57 103 M78 112L76 99 M89 114L94 106','#fff8d9',4));
      }
      case 'eat':
        return friend('eat')+desk+plateAt+at(120,178,obj,.87)+
          at(120,87,arm(-53,82)+arm(55,67,-19,-25,2.1))+
          track('translate',['155 147','122 113','122 113','155 147'],2.1,
            (fork?line('M0 0L30 15',ink,8)+line('M0 0L30 15',cream,4)+oval(0,4,17,6,'#a4ced5'):'')+
            at(0,0,bite,fork?.52:.35,12)+at(fork?26:15,12,mitten,.86))+sparkle(49,113,.75);
      case 'buy':
        return at(95,87,fox())+desk+at(52,164,register,.89)+shade(172,203,55)+at(173,175,obj,1.04)+
          at(95,87,arm(23,54,-8,14,2.05))+drift(-9,20,2.05,at(104,132,coin))+sparkle(83,103,.72)+
          drift(0,-7,2.05,at(46,189,box(-15,-8,30,31,2,cream,ink,1.6)+line('M-8 0h16 M-8 6h12 M-8 12h16','#986744',2)));
      case 'weigh':
        return base+at(120,87,arm(-64,74)+arm(64,74))+shade(120,214,58)+
          at(120,186,box(-48,-14,96,44,9,'#ee6546')+box(-53,21,106,11,4,'#bb462c')+
          dot(0,3,26,cream,ink)+many(7,i=>group('translate(0 3) rotate('+(i-3)*25+')',line('M0 -21v4')))+
          group('translate(0 3)',tilt(85,2,line('M0 0 L-11 -10',red,4)))+dot(0,3,4,dark))+
          drift(0,5,2,at(120,150,tray,.78)+at(120,134,obj,.72));
      case 'drink':
        return friend('eat')+desk+plateAt+shade(120,198,36)+
          at(120,87,arm(39,57,-4,-14,2.6)+arm(-32,62,3,-3,2.6))+
          at(120,142,tilt(-18,2.6,drift(-3,-8,2.6,at(0,0,obj,1.14)+at(-33,9,mitten,.92)+
            at(44,4,mitten,.94)+at(-4,-39,steam,.68))));
      case 'stir': {
        const spoon=line('M-1 0L0 -49',ink,10)+line('M-1 0L0 -49',cafe?'#b8d7dc':'#f9b066',5)+at(0,-41,mitten);
        return base+plateAt+at(120,172,obj,cafe?1.17:1.04)+at(120,87,arm(-52,79)+arm(36,34,-23,-1,1.6))+
          at(120,cafe?147:160,track('translate',['12 0','0 4','-12 0','0 -3','12 0'],1.6,tilt(-26,1.6,group('rotate(36)',spoon)),0,false))+
          line('M96 143 Q106 138 117 141 M131 154Q147 151 151 147',cream,3);
      }
      case 'serve':
        return base+at(120,87,arm(-60,85,0,6)+arm(60,85,0,6))+
          drift(0,7,2,at(120,171,tray+at(0,-28,obj,1.08)+at(-66,11,mitten)+at(66,11,mitten)+shine))+
          at(120,201,box(-35,-5,70,20,4,cream)+line('M-28 1h55 M-28 8h55','#daad6f',2));
      case 'cook':
        return base+at(120,87,arm(-69,79)+arm(69,79))+
          box(43,190,154,31,8,'#465962')+box(51,197,36,16,5,gold)+dot(195-17,206,8,cream)+
          many(6,i=>at(65+22*i,201,drift(0,-3,.65,p('M-9 0 L-3 -20 L1 -12 L8 -22 L9 1Z',gold,red,2),i*.15)))+
          box(66,147,108,49,12,'#dc664a')+line('M53 160H71 M170 160H187',ink,10)+line('M75 186H162','#ff9772',4)+
          oval(120,149,55,11,'#fac06a')+at(120,140,item==='soup'?at(0,0,sprig):obj,.87)+
          many(6,i=>drift(1,-13,1.4,dot(79+15*i,150-(i%2)*6,4,cream),.13*i))+at(75,120,steam,.8)+at(160,113,steam,.77);
      case 'bake':
        return at(120,78,fox(),.86)+box(28,114,184,113,12,'#408a89')+
          box(39,138,162,80,8,'#733927')+box(48,148,144,61,6,'#ed8336')+
          line('M56 202H184','#512c1a',5)+line('M83 125H153',cream,6)+dot(60,126,6,gold)+dot(184,126,6,gold)+
          drift(0,-5,2,at(120,180,obj,item==='cake'?.77:.89))+at(68,187,steam,.62)+at(167,191,steam,.61)+
          at(29,150,mitten)+at(211,150,mitten);
      case 'wash':
        if(item==='hair') return grooming(move);
        return base+at(120,87,arm(-59,71)+arm(59,71))+
          line('M207 177V130 Q207 100 177 100 H150 V117',ink,19)+line('M207 177V130 Q207 100 177 100 H150 V117','#aacace',13)+
          many(3,i=>drift(0,13,.63,line(`M${141+i*7} 124v25`,'#62c9ee',5),i*.19))+
          oval(120,178,84,17,'#91dfed')+drift(15,3,1.45,at(106,159,obj,.94))+
          p('M35 177 Q119 197 205 177 L187 211 Q120 223 53 211Z',blue)+bubbles;
      case 'iron':
        return base+box(21,166,198,47,15,cream)+at(123,181,obj,1.05,82)+
          at(120,87,arm(-70,92)+arm(53,50,-54,0,2.1))+
          drift(-56,0,2.1,at(154,167,p('M-41 0 Q-30 -27 13 -25 L23 -28 L29 0Z',red)+
            box(-43,-3,77,9,4,'#abccd0')+box(-13,-39,36,16,7,teal)+at(10,-35,mitten))+at(120,157,steam,.76));
      case 'launder':
        return at(60,100,fox(),.85)+desk+box(76,62,149,163,13,cream)+box(85,71,130,28,5,'#bfdeda')+
          box(92,78,41,12,2,teal)+dot(198,85,10,gold,ink)+dot(173,85,5,leaf)+dot(157,85,5,red)+
          dot(150,160,52,'#add5db',ink)+dot(150,160,44,'#4e8ea3',ink)+
          at(150,160,track('rotate',[0,360],3.7,at(0,0,obj,.77),0,false))+
          at(150,160,shape('M-40 12 Q-20 1 0 15 T40 12 Q33 42 0 42 Q-34 40 -40 12','#b2f3ff88')+
          many(4,i=>drift(0,-18,1.35,dot((i-2)*14,17,4,'#d4f7ff'),i*.3)))+at(73,154,mitten)+at(38,149,bubbles,.53);
      case 'hang':
        return outdoors()+at(75,117,fox(),.95)+line('M-5 75 Q110 92 245 68',ink,4)+
          at(161,79,tilt(6,2.8,at(0,item==='pants'?50:45,obj,1.37)),1,-4)+
          bothClips()+at(75,117,arm(40,-13,-3,-9,2.3))+at(181,87,sparkle(28,17,.75))+box(0,200,240,37,2,'#bd854e','#925431')+line('M0 208H240','#f1b878',6);
      case 'comb': case 'dry': return grooming(move);
      case 'plant': case 'water': case 'pick': return gardening(obj,move);
      case 'give': case 'get': return exchange(obj,move);
      case 'read': case 'write': case 'hear': case 'sleep': case 'search':
        return study(item,move,seated);
      default: throw Error('Unknown action '+move);
    }
  }
  function bothClips(){
    return at(160,79,both(at(23,0,box(-5,-16,10,34,2,red),1,7)),1,-4);
  }


  function grooming(move) {
    const comb=box(-32,-12,64,12,4,red)+many(10,i=>line(`M${i*6-27} -2 V14`,ink,3));
    const dryer=box(0,0,14,39,5,'#dc553a')+p('M-34 -11 L8 -22 Q38 -20 26 8 Q23 19 3 16 L-33 10Z',red)+
      box(-41,-13,11,26,2,teal)+dot(12,-4,10,ink)+line('M9 -8v10 M15 -8V2',cream,2)+at(6,28,mitten);
    const shower=p('M-26 0 Q0 -42 26 0Z',teal)+box(-33,-4,66,9,4,blue)
      +many(6,i=>drift(0,13,.64,line(`M${i*10-25} 9l${i*3-8} 20`,'#359fbc',3.6),.14*i));
    const foam=many(6,i=>dot(i*12-29,Math.sin(i*2)*4,12,'#efffff','#9bdbdf',2));
    return at(120,146,fox('happy',true)+arm(-58,57)+(move==='comb'?
      arm(60,-57,-8,14,1.8)+drift(-9,18,1.8,at(28,-63,comb,1,16)+at(56,-57,mitten)):
      move==='dry'?arm(69,-46,3,-7,1.65)+drift(1,-6,1.65,at(69,-74,dryer,1,-17)+
        line('M-6 -63 l27 -7 M6 -51 l22 -10 M-19 -78 l43 -1',cream,4)):
      arm(46,-43,-7,5,1.1)+drift(-7,1,1.1,at(0,-54,foam))))+
      (move==='wash'?line('M58 -10V12 Q58 23 84 23V31',ink,12)+at(84,34,shower)+bubbles:
       sparkle(57,66)+sparkle(40,105,.6));
  }
  function gardening(obj,move) {
    const can=at(166,124,tilt(-17,2,box(5,-16,35,42,18,'none',ink,8)+
      p('M-34 18 L-56 -10 L-61 -6 L-36 37H20V-11H-34Z',teal)+
      at(-59,-11,box(-10,-5,20,10,3,gold),1,-30)+at(13,20,mitten)));
    const spade=group('rotate(30)',box(-6,-46,12,46,5,red)+
      p('M-13 0H13V12Q12 27 0 34Q-12 27 -13 12Z','#add2cc')+at(0,-27,mitten));
    const picking = move==='pick';
    return outdoors()+at(165,84,fox()+arm(-64,67)+arm(42,59),.86)+
      shape('M0 166 Q111 156 240 177 V232H0Z','#99633b')+many(10,i=>dot(10+i*28,180+(i%3)*15,i%3+3,'#c1824c'))+
      (picking?at(166,173,p('M-43 0 H43L31 40H-31Z','#db853a')+line('M-30 0Q0 -61 30 0',ink,7)
        +line('M-35 12 H35 M-28 25H28','#ffca68',5)):'')+
      (move==='water'?at(73,134,obj,1.27)+can+
        many(6,i=>drift(-12,29,1,oval(112-i*6,110+i*3,2.6,6,'#46a7c7','none'),i*.16)):
       picking?drift(36,-32,2.4,at(67,145,obj,1.1)+at(86,154,mitten)):
       drift(0,17,2.4,at(72,137,obj,1.12)+at(82,154,mitten))+tilt(-11,1.8,at(126,161,spade),139,145))+
      shape('M0 195 Q33 171 70 180 Q122 166 139 201Z','#74452a')+at(37,194,sprig,.95);
  }
  const direction=p('M-28 -7H2V-19L30 0L2 19V7H-28Z',gold,ink,3.8);
  function exchange(obj,move) {
    const sign=move==='give'?1:-1;
    return at(56,94,fox()+arm(35,62),.84)+desk+
      at(220,142,mirror(line('M-32 19L24 0',ink,28)+line('M-32 19L24 0','#eab580',22)+at(25,2,mitten)))+
      at(157,57,drift(6*sign,0,1.4,sign===1?direction:mirror(direction)))+
      shade(135,184,54)+oneWay(sign>0?'94 125':'160 125',sign>0?'160 125':'94 125',3.25,
        at(0,0,obj,.93)+at(-19,28,mitten)+at(22,28,mitten,.85))+sparkle(145,92,.68);
  }
  const openBook=p('M-58 -30 Q-28 -40 0 -21 Q28 -40 58 -30 V25 Q25 15 0 34 Q-25 15 -58 25Z',teal)
    +p('M-55 -30 L-55 -36 Q-34 -44 0 -25 Q34 -44 55 -36 V-30 Q25 -37 0 -18 Q-25 -37 -55 -30Z',cream)
    +line('M0 -19V31')+at(29,-3,flower(gold,.51));
  const pencil=at(0,0,p('M-5 0L-5 -58H5V0L0 10Z',gold)+box(-6,-66,12,13,3,red)+at(0,-32,mitten),1,38);
  const dreams=many(3,i=>drift(3,-9,2.4,at(71+i*20,80-i*22,line('M-9 -9H9L-9 9H9',teal,5),.64+i*.18),.56*i));
  function study(item,move,seated) {
    const sofa=item==='sofa';
    const chair=box(sofa?5:43,77,sofa?230:154,137,29,sofa?'#6eafa2':'#cf6651')+
      box(sofa?19:56,91,sofa?202:128,95,20,sofa?'#96cfc0':'#ed8961')+line('M120 92v88',ink,2.4);
    const rails=box(sofa?8:40,160,sofa?224:160,61,17,sofa?teal:red)+
      at(120,156,both(box(sofa?73:56,-9,sofa?43:32,68,16,sofa?'#75b6a9':'#f18b67')))+
      at(120,169,both(at(26,35,oval(0,0,15,21,paw)+oval(0,3,8,7,'#e89469','none')+both(dot(5,-7,3,'#eb996e')),1,11)));
    const bg=seated?chair:'';
    const base=bg+at(120,91,fox())+(seated?rails:desk);
    if(move==='sleep')return bg+at(120,96,vest+tilt(6,3,at(-6,13,face('sleep'),1,-15),0,42))+rails+
      at(120,161,box(-51,-13,102,37,18,gold)+both(at(27,-5,mitten)))+at(92,0,dreams,.95);
    if(move==='hear') return base+
      line('M63 90 C35 -5 204 -5 177 90',dark,12)+line('M63 90 C35 -5 204 -5 177 90',teal,6)+
      at(120,89,both(box(49,-13,24,44,9,'#376b70')+line('M64 -4V19','#97d4cd',5)))+
      at(120,164,envelope)+at(120,92,both(arm(46,68)))+
      at(120,102,both(many(3,i=>drift(0,7,1.4,line(`M${82+i*10} ${-8-i*5} q9 15 0 ${30+i*9}`,teal,4),i*.22))));
    if(move==='search')return base+at(156,174,items[item],.88)+
      drift(27,8,2.3,at(85,101,line('M-18 25 L-48 59',ink,15)+line('M-18 25 L-48 59',gold,8)+
      dot(0,0,35,'#9be9ff77',dark,8)+line('M-25 -6 Q-21 -23 -5 -25','white',5)+at(-40,52,mitten)));
    if(move==='write')return base+at(120,92,arm(33,50,12,5,2.3))+at(120,177,group('scale(1.25 .78)',page))+
      at(120,91,arm(-44,85))+track('translate',['104 157','128 158','113 170','135 175','104 157'],2.3,pencil);
    const paper=item==='message'?page+at(30,18,envelope,.52):openBook;
    return base+at(120,91,arm(-50,73)+arm(50,73))+
      drift(0,4,2.1,at(120,159,paper+both(at(item==='message'?33:53,9,mitten)),seated?.87:1));
  }

  // A complete gait includes a planted foot, a passing foot and counter-swinging arms.
  function movingFox(move) {
    const running=move==='run', jump=move==='jump', period=running?.78:1.55;
    const stride=(part,far=false)=>{
      if(jump)return group('rotate('+(far?-37:37)+')',part);
      const bend=running?52:24, peak=far?-bend:bend;
      return track('rotate',[peak,0,-peak,0,peak],period,part,0,false);
    };
    const leg=box(-12,0,24,44,12,orange)+box(-13,29,39,20,10,paw);
    const sleeve=box(-10,-8,20,43,9,orange)+at(0,30,mitten);
    const body=at(0,80,tilt(-12,1,at(0,-24,tail)),1,-8)+
      at(6,84,stride(leg,true))+at(25,51,stride(sleeve))+
      at(0,0,fox(),1,running?10:0)+at(-7,84,stride(leg))+at(-24,52,stride(sleeve,true),1,jump?100:10);
    return jump?track('translate',['0 -27','0 -38','0 0','0 3','0 -27'],1.8,body)
      :drift(0,running?11:4,period/2,body);
  }
  const sea=sky+shape('M0 114 Q105 83 178 113 L240 104 V232H0Z','#59adbf');
  const wave=(x,y,n=1)=>at(x,y,line('M-16 0q8 8 16 0q8 8 16 0','#cef3de',4),n);
  function outside(item,move) {
    const shore=item==='sea'||item==='river';
    const sand=sea+shape('M0 152 Q66 136 240 147 V232H0Z','#ffdc91')+wave(39,118)+wave(196,128)
      +many(12,i=>dot(i*21,170+(i*19)%58,i%3+2,'#daa458'));
    const land=item==='woods'?outdoors(true):item==='river'?outdoors(true):sand;
    if(move==='rest')return land+shade(120,196,86)+at(120,177,box(-93,-10,186,25,11,'#cc5b48')+
      line('M-73 -7 V11 M73 -7 V11',cream,6))+
      at(109,115,tail+vest+tilt(-5,3.8,face('sleep'))+both(arm(29,63))+
        both(at(30,87,oval(0,0,19,24,paw)+oval(0,3,11,8,'#e89469','none')+both(dot(6,-7,4,'#eb996e')),1,19)),.84,-14)+
      at(139,1,dreams,.72);
    if(shore) {
      const dive=move==='dive';
      const water=shape('M0 107Q59 99 126 107T240 107V232H0Z','#3b9eb6')+
        shape('M0 182Q60 170 120 183T240 182V232H0Z','#29869e')+
        wave(55,119)+wave(197,134)+wave(37,194)+wave(208,209)+wave(118,223);
      if(dive) {
        const goggles=box(-40,-20,80,36,16,'#7dcada88',dark,5)+line('M-25 -9l7 -4m3 7l12 -7',cream,4);
        const swimmer=at(111,104,track('translate',['0 0','-14 34','0 0'],3.2,
          at(10,21,vest+face()+goggles+arm(48,24)+arm(-45,20)+
          both(at(21,83,tilt(18,1,p('M-12 0L-25 45H19L9 0Z',gold)))),.74,-127)));
        return (item==='sea'?sky:land)+at(0,-54,water,1.27)+swimmer+at(116,14,bubbles,.9)+at(190,182,direction,.64,90)+
          at(42,210,sprig,1.3)+at(208,223,sprig);
      }
      return (item==='sea'?sea:land)+water+drift(0,-9,2,at(120,115,
        vest+face()+arm(-76,43,10,-33,1.4)+arm(75,16,-7,27,1.4),.9))+
        drift(5,-3,1.8,shape('M-9 163Q9 181 35 159Q60 179 82 159Q110 179 140 159Q163 179 187 159Q210 174 243 159V212H-9Z','#48b5c6'))+
        wave(48,169)+wave(127,194)+wave(208,170);
    }
    const fast=move==='run';
    return land+shade(120,205,move==='jump'?29:60)+at(124,101,movingFox(move),.78)+
      (fast?drift(-8,0,.7,line('M23 90H61M14 109H49M25 121H65','#fffce4',5)):
      move==='jump'?at(120,184,both(line('M54 12 L65 -19 M72 6L79 -9',cream,4))):
      drift(-6,0,2,wave(190,182,.67)));
  }
  // Fade on the reset so an arrival never plays backwards as a departure.
  const oneWay=(start,end,t,body)=>track('translate',[start,end,end],t,
    `<g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.8;.885;.94;1" dur="${t}s" repeatCount="indefinite"/>${body}</g>`);
  function transit(item,move) {
    const tram=item==='tram', ride=move==='ride', board=move==='board';
    const color=tram?'#db5135':'#356ba1';
    const rail=line('M0 198H240 M0 208H240','#69594a',5);
    const backdrop=sky+many(8,i=>box(i*34-2,57-(i*11)%36,31,116,2,i%2?'#cb966e':'#f0b469','none'))+
      box(0,155,240,77,0,'#deb67e','none')+rail;
    const car=box(0,0,219,127,18,color)+box(0,82,218,16,1,tram?gold:cream)+
      many(3,i=>box(10+71*i,14,57,58,8,'#c9eef1'))+
      many(2,i=>dot(37+145*i,131,12,dark,ink)+dot(37+145*i,131,6,'#acb8b2'))+
      (tram?line('M73 -1L104 -22L142 -1M83 -22H130',dark,4):line('M6 105H213','#6ebbc7',5));
    if(ride) return backdrop+drift(13,0,1.9,at(2,52,car+at(109,50,face(),.43)))+
      drift(-9,0,1,line('M22 135H65M11 148H43M18 162H57','#fff5ca',5));
    const figure=at(0,0,movingFox('walk'),.57);
    return backdrop+at(115,45,car+box(11,12,58,114,4,'#583b33')+
      box(14,101,52,13,1,'#b4c3b9')+box(12,115,56,11,1,'#92a59a'))+
      box(0,200,240,39,0,'#c09a75','none')+
      at(75,51,drift(board?7:-7,0,1,board?direction:mirror(direction)))+
      (board?oneWay('72 132','154 86',2.45,figure):oneWay('132 92','43 132',2.45,mirror(figure)));
  }

  function drawScene(item,move,index) {
    const id = 'panel'+index;
    const wall = ['shirt','pants','shoes','hair'].includes(item)?'#86c9ce':
      ['book','message','sofa','chair'].includes(item)?'#d2b4d7':'#ffc276';
    const defs = `<defs><linearGradient id="${id}wall" x1="0" x2="0.35" y2="1"><stop stop-color="${wall}"/><stop offset="1" stop-color="#fff1cb"/></linearGradient></defs>`;
    let scene;
    if (['board','exit','ride'].includes(move)) scene = transit(item,move);
    else if (['sand','woods','river','sea'].includes(item)) scene = outside(item,move);
    else scene = room(id)+counter(item,move);
    return `<svg class="motionArt" viewBox="0 0 240 232" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">${defs}${scene}</svg>`;
  }
  return {illustrateAction:drawScene, pictureKit:{
    ink,dark,cream,gold,leaf,red,blue,teal,orange,paw,p,line,shape,box,oval,dot,group,
    at,mirror,both,many,shade,track,drift,tilt,sparkle,face,tail,mitten,flower,steam,plant
  }};
})();

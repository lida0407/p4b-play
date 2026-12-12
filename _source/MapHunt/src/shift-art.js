// Compact, original vector props. Movement stops with the existing scene control.
function shiftIcon(id){
  const paths={
    detectives:'M16 10a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Zm-2 5 6.5 6.5M6.5 10q0-3 3-3',
    dispatcher:'M5 18V7q0-3 3-3h8q3 0 3 3v11H5ZM5 12h14M12 4v8M8 15h1m6 0h1M9 18l-3 4m9-4 3 4M9 1h6',
    kitchen:'M6 17V12a4 4 0 1 1 2-7 4 4 0 0 1 8 0 4 4 0 1 1 2 7v5H6Zm0 0v4h12v-4M10 13v4m4-4v4'
  };
  return `<svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
}
const shiftSvg=(w,h,body,animated=false)=>`<svg ${animated?'class="motionArt"':''} aria-hidden="true" viewBox="0 0 ${w} ${h}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
function lostArt(type,style,open){
  const {p,at,dot,line,box,oval,many,cream,gold,red,teal,ink,shade}=pictureKit;
  const dye={blue:'#56a1ef',red:'#e14b40',green:'#50b871',yellow:'#ffd14b',white:'#fffef2',pink:'#f787a1',
    purple:'#ba82d5',wood:'#e7a957',teal:'#37ad96',navy:'#416aa5',grey:'#90a0ae'}[style]||'#eeb748';
  const brown='#975436',light='#fff9de',shine='#fff5d57a';
  const badge=style==='star'?p('M0 -13L4 -5L13 -4L7 3L8 12L0 8L-8 12L-7 3L-13 -4L-4 -5Z',gold,ink,1.8):
    style==='heart'?p('M0 12C-23 -4-9 -17 0 -7C9 -17 23 -4 0 12Z',red,ink,1.8):
    style==='flower'?many(6,n=>at(0,0,oval(0,-7,4.7,6,cream,ink,1.2),1,n*60))+dot(0,0,5,gold,ink,1.5):
    box(-9,-5,18,10,3,cream,ink,1.6)+line('M-5 0H5',brown,2);
  const slit=oval(60,37,42,10,brown);
  const strap=line('M39 43V31C39 0 81 0 81 31V43',ink,9)+line('M39 43V31C39 0 81 0 81 31V43',brown,4);
  let body;
  if(type==='bag'){
    body=strap+(open?slit:'')+
      p('M17 35Q60 '+(open?55:33)+' 103 35L110 86Q111 96 101 97H19Q9 96 10 86Z',dye)+
      line('M17 80L22 44M27 89H96',shine,5)+line('M39 39v9m42-9v9',brown,6)+at(60,66,badge,1.3);
  }else if(type==='basket'){
    body=at(60,96,at(-60,-96,strap+(open?slit:'')+p('M11 40H109L96 89Q93 97 85 97H35Q27 97 24 89Z','#da8941')+
      many(5,i=>line(`M${27+i*16} 48L${36+i*12} 92`,'#9b5327',3))+
      many(3,i=>line(`M${18+i*3} ${54+i*14}Q60 ${63+i*14} ${102-i*3} ${54+i*14}`,'#ffcb71',6))+
      box(9,35,102,13,6,gold)),{large:1,medium:.8,small:.63}[style]);
  }else if(type==='pack'){
    body=box(46,8,28,21,8,brown)+box(20,18,80,80,22,dye)+line('M28 52Q26 25 52 26',shine,5)+
      (open?oval(60,40,30,9,ink):line('M29 43Q60 34 91 43',brown,3))+
      box(28,53,64,37,10,teal)+at(60,71,badge,1.04)+box(76,38,5,11,2,gold,ink,1.4);
  }else if(type==='case'){
    body=box(42,15,36,23,6,brown)+box(8,28,104,67,13,dye)+
      (open?oval(60,33,39,7,ink):'')+many(2,i=>box(26+i*59,28,9,67,3,'#efaf61',ink,2))+
      at(60,58,badge,1.2)+at(57,78,box(-8,-6,16,12,2,gold,ink,1.8),1,-16);
  }else{
    const ribbon=type==='gift';
    const lid=box(11,28,98,18,4,dye)+(ribbon?box(51,28,18,18,1,red)+
      p('M60 26C35 29 30 1 47 10L60 23C70 -2 96 12 74 25Z',red):line('M16 33H102',shine,4));
    body=box(16,40,88,56,5,dye)+line('M23 52V88H88',shine,5)+
      (ribbon?box(51,39,18,57,1,red):at(60,68,badge,1.6))+
      (open?oval(60,41,43,9,ink)+at(60,16,at(-60,-36,lid),.87,-9):lid);
  }
  return shiftSvg(120,108,shade(60,98,51,7)+body);
}
function stopArt(row,departed){
  const {p,at,dot,line,box,oval,many,cream,gold,red,teal,ink,shade}=pictureKit;
  const window=box(0,0,22,25,4,'#abd4d9',ink,2)+line('M4 13l7-9M8 17l8-10','#e3ffff',2.2);
  const house=i=>at(45*i-10,[58,43,51,61][i%4],box(0,0,45,68,1,['#efa876','#ffd891','#ec997e','#ffc591'][i%4],'#b58251',1.5)+
    p('M-4 2L8 -14H37L49 2Z',i%2?'#895c53':'#c75441','#99523d',1.4)+
    many(3,j=>box(6+j*13,10,8,15,1,'#82a3aa','#fff2c9',2)));
  const sky=box(0,0,320,170,0,'#a8ddd9','none')+dot(260,30,21,'#fff6b8')+
    many(8,house)+box(0,109,320,64,0,'#d7ad75','none')+
    line('M0 144H320M0 158H320','#875c42',4)+line('M0 148H320M0 162H320','#f8e2bb',3)+
    line('M0 13Q150 27 320 12','#654c3f',2)+line('M17 5v112M303 5v112','#7c5743',5);
  const wheels=many(4,n=>at([28,53,153,178][n],78,dot(0,0,11,'#443634',ink)+dot(0,0,4,'#e1c192')));
  const car=shade(99,90,106,5)+line('M76 4L109 -20L91 -34M76 -34h34',ink,4)+wheels+
    box(1,1,205,78,13,cream)+p('M1 48H206V67Q206 79 192 79H15Q1 79 1 67Z',red)+
    box(4,-2,196,10,5,'#ce4535')+many(5,i=>at(10+i*28,16,window))+
    box(149,14,24,61,3,teal)+line('M161 15v58',cream,2)+box(177,15,22,28,3,'#9ad0dd',ink,2)+
    dot(192,61,8,gold,ink)+dot(12,61,5,'#942e27',ink)+box(73,51,32,24,4,cream,ink,2)+
    `<text x="89" y="70" text-anchor="middle" fill="#573421" font-family="Baloo" font-size="21">${row?row.line:'?'}</text>`;
  const travel=departed&&!stillActions?'<animateTransform attributeName="transform" type="translate" dur=".78s" values="0 0;8 0;322 0" fill="freeze"/>':'';
  return shiftSvg(320,170,sky+at(53,53,'<g>'+travel+car+'</g>'),true);
}

const ingredientTint={tomato:'#ea543c',apple:'#ee6c4a',pear:'#b0c851',banana:'#ffe98d',
 strawberry:'#ec5366',lemon:'#f6d748',orange:'#f39334',carrot:'#ee8d32',cucumber:'#62a858',
 butter:'#ffd065',cheese:'#f5b136',chocolate:'#865135',cookie:'#db9651',roll:'#c98442',mint:'#31946d'};
function foodSymbol(id,x,y,size,angle=0){
  return pictureKit.at(x,y,`<svg x="-40" y="-40" width="80" height="80" ${draw(id).slice(5)}`,size/80,angle);
}
function pieces(id,action){
  const {p,at,dot,line,box,oval,many,cream,gold,ink}=pictureKit;
  const color=ingredientTint[id]||gold;
  if(action==='cut'){
    if(id==='roll')return oval(-8,0,19,29,cream,'#ae632b',5)+oval(15,1,16,29,cream,'#ae632b',5);
    return many(3,i=>at(i*14-14,(i%2)*5-3,oval(0,0,15,21,color,ink,2)+oval(0,0,11,17,cream,'none')+
      many(5,j=>at(0,0,line('M0 3L0 10',color,3),1,72*j)),1,-20));
  }
  if(action==='grate'||action==='crush')return many(17,i=>at((i*33%48)-22,(i*13%39)-18,
    box(-4,-2,action==='grate'?16:7,5,2,color,ink,1.3),1,i*43));
  if(action==='peel')return oval(0,0,18,25,id==='carrot'?'#ffb161':'#fff4bd')+
    line('M-3 -23 Q41 -12 7 -2 T12 19',color,6);
  if(action==='squeeze')return p('M-27 4H26Q22 30 -1 30Q-23 27 -27 4Z',color)+oval(0,4,27,9,cream)+
    p('M0 -28 Q-16 -5 -1 -4 Q12 -6 0 -28Z',color,ink,2);
  return foodSymbol(id,0,0,75);
}
function pantryArt(id,action){
  const {p,at,dot,line,many,drift,teal}=pictureKit;
  const cleaned=action==='wash'?many(3,i=>at(8+i*26,13+i%2*4,
    drift(0,6,1.2,p('M0 -8C-13 9 13 9 0 -8Z','#97e5f4','#316682',1.8),i*.25))):'';
  return shiftSvg(80,80,at(40,42,pieces(id,action))+cleaned,true);
}
function toolArt(id){
  const {p,at,dot,line,box,oval,many,cream,gold,red,blue,teal,ink}=pictureKit;
  const stick=box(-3,-34,6,41,3,cream,ink,2.4);
  const spoon=at(33,38,stick+oval(0,13,9,14,'#dc9c55'),29/33,37);
  const drop=p('M0 -12C-18 12 18 12 0 -12Z',blue,ink,2.3);
  let body;
  switch(id){
    case 'wash': body=line('M8 32V16Q8 10 16 10H38Q46 10 46 21',ink,10)+line('M8 32V16Q8 10 16 10H38Q46 10 46 21','#84babc',5)+
      at(45,34,drop,.74)+at(32,46,drop,.6)+at(52,51,drop,.45);break;
    case 'cut':body=box(7,11,50,43,9,'#db9852')+at(32,32,pieces('tomato','cut'),.7);break;
    case 'peel':body=oval(29,30,18,23,'#fff0ae')+line('M29 8C53 7 59 23 30 25S5 45 37 42Q59 40 48 56',red,6);break;
    case 'add':body=p('M5 33H59Q56 55 32 55Q9 55 5 33Z',teal)+line('M32 6V25M22 16H42',ink,6);break;
    case 'pour':body=at(23,24,box(-15,-16,30,32,5,blue)+line('M-11 0H11',cream,4),1,50)+at(48,46,drop,.95);break;
    case 'mix':body=p('M4 35H60Q54 57 32 56Q9 56 4 35Z',red)+oval(32,35,28,8,cream)+spoon;break;
    case 'serve':body=box(4,45,56,8,4,teal)+dot(32,11,6,gold,ink)+p('M8 43C6 6 58 6 56 43Z',gold)+line('M17 33q1-8 9-11',cream,4);break;
    case 'spread':body=box(6,23,52,32,10,'#e1a45c')+box(11,28,42,22,6,cream)+line('M19 38h22',gold,7)+at(45,23,box(-4,-19,8,38,4,teal),1,45);break;
    case 'squeeze':body=at(25,21,pieces('lemon','cut'),.7)+at(38,48,drop,.9);break;
    case 'grate':body=box(23,5,18,18,4,cream)+p('M17 15H47L55 55H9Z','#9fbfc3')+many(9,i=>dot(22+10*(i%3),24+11*Math.floor(i/3),2.7,ink));break;
    case 'crush':body=dot(26,27,20,'#d49246',ink)+line('M20 8l12 15-12 9 11 14')+many(5,i=>dot(43+i*7%16,35+i*5,3,'#da9a46',ink,1.5));break;
  }
  return shiftSvg(64,64,body);
}
function dishArt(lesson,history,finished=false){
  const {p,at,dot,line,box,oval,many,cream,gold,blue,teal,ink,shade,tilt,sparkle}=pictureKit;
  const {vessel}=lesson;
  const cup=vessel==='cup',jug=vessel==='jug',glass=vessel==='glass';
  const sandwich=['bread','roll'].includes(vessel);
  const has=(id,act)=>history.some(x=>x[0]===id&&(!act||x[1]===act));
  const top=history.filter(([id,act])=>!['wash','peel','mix','serve'].includes(act)&&id!==vessel);
  let plate=shade(115,125,94,12);
  if(sandwich){
    plate+=oval(115,95,108,38,'#fef5da',teal,4)+oval(115,94,90,29,cream,'#d5a467',2);
    const roll=vessel==='roll';
    plate+=roll&&!has('roll','cut')?foodSymbol('roll',115,79,115):
      box(39,51,152,64,roll?30:14,'#db994f')+box(43,45,144,61,roll?30:13,has('butter')?'#ffd55c':cream)+
      (has('cheese')?box(48,47,134,57,8,'#ffb832')+many(5,i=>dot(62+i*24,62+i%2*20,6,'#dd8b1e')):'');
    for(const id of ['tomato','cucumber'])if(has(id,'cut'))plate+=at(id==='tomato'?85:145,72,pieces(id,'cut'),1.23);
  }else if(jug||cup||glass){
    const fill=glass?'#fff5cf':cup?'#c06d21':has('orange')?'#ffae43':'#f8db6a';
    const width=jug?96:cup?119:82,h=cup?71:99,y=123-h,x=115-width/2;
    if(!glass)plate+=p(`M${x+width-4} ${y+10}q70 -12 39 45q-12 21-42 14Z`,cream)+
      p(`M${x+width} ${y+24}q42-8 22 22q-5 8-22 8Z`,'#edbb86');
    plate+=box(x,y,width,h,cup?27:16,'#e7fbf8')+oval(115,y+4,width/2,10,cream);
    if(top.length){
      const f=glass?Math.min(h-13,top.length*20):has('water')||cup? h-18:26;
      plate+=box(x+6,117-f,width-12,f,11,fill,'none');
      if(glass)plate+=top.map(([id,act],i)=>box(x+7,100-20*i,width-14,17,4,ingredientTint[id]||cream,'none')+
        (act==='grate'?at(115,100-i*20,pieces(id,act),.58):'')).join('');
      else{
        if(has('lemon','cut')||has('lemon','squeeze'))plate+=at(x+11,y+9,pieces('lemon','cut'),.62,25);
        if(has('mint','add'))plate+=foodSymbol('mint',126,43,47);
      }
    }
    plate+=line(`M${x+11} ${y+22}v31`,'#ffffffaa',6);
  }else{
    plate+=p('M24 61H206Q202 117 144 128H86Q28 117 24 61Z','#4aafa5')+line('M38 89Q112 110 192 89',cream,7)+oval(115,60,91,28,cream);
    plate+=top.map(([id,act],i)=>at(62+(i*37)%120,45+(i%2)*11,
      ['yogurt','cream','salt','honey'].includes(id)?many(4,n=>oval(n*12-18,n%2*4,id==='salt'?3:13,id==='salt'?2:8,id==='honey'?gold:'#fffef2','none')):pieces(id,act),.87,i*15-8)).join('');
    plate+=p('M28 66Q115 107 202 66L200 78Q115 121 30 78Z','#7fccc1',ink,2);
  }
  if(has('dish','mix'))plate+=at(147,42,tilt(22,1.2,line('M0 16L20 -31',ink,11)+line('M0 16L20 -31','#df9747',6)),1,-12);
  if(finished)plate+=sparkle(25,27,1.3)+sparkle(201,40)+sparkle(182,16,.65);
  return shiftSvg(230,144,plate,true);
}

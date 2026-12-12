// The same times drive the passenger's request, board, route animation and dictionary.
const tramStops=[
 ['Rynek','market square','na rynek','na rynku'],['Park','park','do parku','w parku'],
 ['Dworzec','station','na dworzec','na dworcu'],['Plaża','beach','na plażę','na plaży'],
 ['Biblioteka','library','do biblioteki','w bibliotece'],['Kino','cinema','do kina','w kinie'],
 ['Most','bridge','na most','na moście'],['Teatr','theatre','do teatru','w teatrze']
];
const tramShifts=[
 ['Pierwszy kurs','All aboard','place'],['Numer linii','Line numbers','line'],
 ['Godzina odjazdu','Right on time','exact'],['Po spotkaniu','After the meeting','after'],
 ['Na czas','Arrive in time','arrive'],['Opóźnienie','Delayed trams','soon'],
 ['Ostatni tramwaj','Last departure','last'],['Przesiadka','Change at the square','change'],
 ['Zmiana planów','A missed connection','delay'],['Festiwal','Festival express','festival']
];
const tramTime=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
function tramRule(c,row){
  if(row.stop!==c.dest)return 'place';
  if(c.rule==='line'&&row.line!==c.number)return 'line';
  if(c.rule==='exact'&&row.leave!==c.at)return 'exact';
  if(c.rule==='arrive'&&row.arrive>=c.at)return 'late';
  if(c.rule==='last'&&row.leave>=c.at)return 'last';
  if(c.rule==='after'&&row.leave<=c.at)return 'early';
  if(c.rule==='transfer'&&row.leave<c.at)return 'missed';
  return '';
}
function tramAnswer(c){
  const valid=c.rows.map((r,i)=>i).filter(i=>!tramRule(c,c.rows[i]));
  const sign=c.rule==='last'?-1:1;
  valid.sort((i,j)=>(c.rows[i].leave-c.rows[j].leave)*sign);
  if(!valid.length||valid.length>1&&(!['after','soon','last','transfer'].includes(c.rule)||
      c.rows[valid[0]].leave===c.rows[valid[1]].leave))throw Error('Ambiguous tram request '+c.pl);
  return valid[0];
}
function makeDispatch(){
  return tramShifts.map(([pl,title,kind],n)=>{
    const clues=[];
    for(let j=0;j<4;j++){
      const leg=n>=7&&(n===9?j>0:j%2===1),prev=leg?clues[j-1].rows[clues[j-1].answer]:null;
      const rule=leg?'transfer':kind==='change'?'place':kind==='delay'?'soon':kind==='festival'?'exact':kind;
      const dest=kind==='festival'?[4,6,0,1][j]:kind==='change'?[0,5,0,7][j]:(n*3+j*5)%8;
      const [stop,en,to,atPlace]=tramStops[dest];
      const other=(dest+3)%8,number=[2,5,7,9][j],hour=7+j;
      const base=prev?prev.arrive:(hour*60+(rule==='exact'&&j%2?30:0));
      const before=hourAt[hour].replace(/ej$/,'ą');
      const timeWord=base%60===30?'wpół do '+hourAt[hour+1]:hourAt[hour];
      const at=prev?base+5:base;
      const others=[3,6,8,4],lineWords=['dwa','pięć','siedem','dziewięć'];
      // Services specify scheduled departure relative to the reference time,
      // running time and delay. The two connections use the previous actual arrival.
      const offset=5*(1+((j+n)%3)),k=others[j];
      let routes,request,meaning,why;
      switch(rule){
        case 'place':
          routes=[[0,15],[10,10,0,other],[15,20,0,(dest+1)%8]];
          request=['Jadę ','Proszę o tramwaj ','Chcę jechać ','Który tramwaj jedzie '][j]+to+(j===3?'?':'.');
          meaning=['I’m going to the ','I’d like a tram to the ','I want to go to the ','Which tram goes to the '][j]+en+(j===3?'?':'.');
          why=`${stop} is the stop name. The phrase ${to} tells you where the passenger wants to go.`;
          break;
        case 'line':
          routes=[[5,15,0,dest,number],[0,20,0,dest,k],[15,10,0,other,number]];
          request=`Poproszę tramwaj numer ${lineWords[j]} ${to}.`;
          meaning=`Tram number ${number} to the ${en}, please.`;
          why=`Numer ${lineWords[j]} names line ${number}. Check the direction ${to} too. The same line runs in two directions.`;
          break;
        case 'exact':
          routes=[[0,15],[-offset,10],[0,20,0,other]];
          request=`Jadę ${to} o ${timeWord}.`;
          meaning=`I’m going to the ${en} at ${tramTime(at)}.`;
          why=`Odjazd means departure. O ${timeWord} means at ${tramTime(at)}. ${at%60?'Wpół do counts halfway to the next hour.':'The hour changes its ending after o.'}`;
          break;
        case 'after':
          routes=[[offset,15],[-5,10],[offset+10,10],[5,15,0,other]];
          request=`Wybierz pierwszy tramwaj ${to} po ${hourAt[hour]}.`;
          meaning=`Choose the first tram to the ${en} after ${tramTime(at)}.`;
          why=`Po ${hourAt[hour]} means after ${tramTime(at)}. Pierwszy means the first eligible departure.`;
          break;
        case 'arrive':
          routes=[[-20,15],[-25,25],[-15,25],[-25,10,0,other]];
          request=`Muszę być ${atPlace} przed ${before}.`;
          meaning=`I must be at the ${en} before ${tramTime(at)}.`;
          why=`Przed ${before} means before ${tramTime(at)}. Read the arrival column, przyjazd. Arriving exactly on the hour is too late.`;
          break;
        case 'soon':
          routes=[[offset,15],[0,10,offset+5],[offset+10,10],[0,15,0,other]];
          request=`Który tramwaj ${to} odjedzie pierwszy?`;
          meaning=`Which tram to the ${en} will leave first?`;
          why='Odjedzie means will leave. Opóźnienie is a delay. Use the updated time even if a different tram was scheduled first.';
          break;
        case 'last':
          routes=[[-5,15],[-offset-10,15],[-10,10,15],[-5,10,0,other]];
          request=`Wybierz ostatni tramwaj ${to} przed ${before}.`;
          meaning=`Choose the last tram to the ${en} before ${tramTime(at)}.`;
          why=`Ostatni means last. Compare actual departures strictly before ${tramTime(at)}. A delay can push a tram past the limit.`;
          break;
        case 'transfer':
          routes=kind==='change'?[[10,15],[0,10],[20,10],[5,15,0,other]]:
            kind==='delay'?[[0,15,5],[0,10],[10,15],[5,20,0,other]]:
            [[10,10],[0,15,15],[0,10],[5,10,0,other]];
          request=`Na przesiadkę potrzebuję pięciu minut. Potem jadę ${to}.`;
          meaning=`I need five minutes to change. Then I’m going to the ${en}.`;
          why=`Przesiadka means a change of trams. Arrive at ${tramTime(base)}, allow five minutes and take the first service from ${tramTime(at)} onward.`;
          break;
      }
      const rows=routes.map(([dt,duration,delay=0,stop=dest,fixed],i)=>{
        const plan=base+dt,leave=plan+delay;
        const line=fixed??(1+(2*n+3*j+5*i)%9);
        return {stop,line,plan,leave,delay,arrive:leave+duration,platform:1+((i+n+2*j+Math.floor(j/2))%routes.length)};
      }).sort((a,b)=>a.platform-b.platform);
      const c={pl:request,en:meaning,why,rule,at,number,dest,rows,origin:prev?prev.stop:null,
        change:prev?.arrive,rider:(n+(kind==='festival'?0:n>=7?Math.floor(j/2):j))%3,mode:'dispatcher',kind:'Tram Dispatcher',word:false};
      c.answer=tramAnswer(c);
      const r=rows[c.answer];
      c.result=`Line ${r.line} · ${stop} · Platform ${r.platform} · ${tramTime(r.leave)} → ${tramTime(r.arrive)}`;
      clues.push(c);
    }
    return {art:'tram',pl,title,clues,shift:'dispatcher',pack:'dispatch-'+(n+1)};
  });
}

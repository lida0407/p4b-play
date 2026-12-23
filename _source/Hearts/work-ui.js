// No encounter is drawn for a shift. The workboard is still part of the map
// until the player accepts one job.
function stockArt(key,index){
  return `<img data-art="stock-${key}${index}" alt="${JOBS[key].stock[index][2]}">`;
}
function workBoard(){
  const g=game;
  if(g.stage!=='town')return;
  const history=loggedActivities(g).filter(d=>d.job);
  const rows=JOB_IDS.map(key=>{
    const job=JOBS[key],r=jobStats(g,key);
    return `<button data-do="start-work" data-id="${key}" class="jobCard" aria-label="Work as ${job.title} at ${PLACES[key][0]}">
      <div class="jobPic"><img data-art="${PLACES[key][2]}" alt=""><b>${r.grade.pay}–${r.grade.pay+4} zł</b></div>
      <span class="jobLabel"><b>${job.title}</b><small>${PLACES[key][0]}</small></span>
      <span class="grade">${r.grade.name} · ${r.count} shift${r.count===1?'':'s'} ${icon('arrow')}</span>
    </button>`;
  }).join('');
  modal('Solo work',`<p>Each shift uses one activity. Work alone and earn 1 zł extra for each task you get right on the first try.</p>
    ${speakingLink(g)}<div class="jobs">${rows}</div>
    ${button('careers','Applications & interviews','pen','soft')}
    <small>Each workplace raises your base pay after 3 and 8 shifts. Promoted shifts offer an optional special order worth 3 zł.</small>
    <div class="layoutRow"><b>${history.length} shifts completed</b><strong>${history.reduce((s,d)=>s+d.wage,0)} zł earned</strong></div>`);
}
function workChoice(g,i){
  const s=g.shift,job=JOBS[s.key];
  const good=s.correct.includes(i),bad=s.wrong.includes(i),lock=s.done||good||bad;
  const sign=good?icon('check'):bad?icon('close'):'';
  const state=good?'rightPick':bad?'wrongPick':'';
  const data='data-n="'+i+'" '+(lock?'disabled':'');
  // Till amounts and products have separate lists and index ranges.
  if(s.task===3)return button('work-pick',CASH_AMOUNTS[i][0]+' zł'+sign,null,'choice pricePick '+state,data);
  const label=labelLine(job,i);
  if(s.task===1){
    return polishOption('work-pick',i,label,COACH,lock,state);
  }
  return `<div class="stockChoice ${state}">
    <button class="stockArt" data-do="work-pick" ${data} aria-label="Select ${en(label)}">${stockArt(s.key,i)}${sign?'<b>'+sign+'</b>':''}</button>
    <div class="stockLabel">${s.done||bad||good?sentence(COACH,label):'&nbsp;'}</div>
  </div>`;
}
function taskView(g){
  const s=g.shift,t=shiftTask(g),job=JOBS[s.key],wrong=s.wrong.length>0;
  const action=s.task===3?'Collect pay':'Next task';
  let feedback='';
  if(s.done){
    const labels=s.task===3?'':t.targets.map(i=>sentence(COACH,labelLine(job,i))+' · '+job.stock[i][2]).join(' &nbsp; / &nbsp; ');
    feedback=`<div class="shiftFeedback"><div><strong>${icon('check')} ${wrong?'Got it!':'First try · +'+(s.water?3:1)+' zł'}</strong><small>${s.learning?s.learning+' · ':''}${labels||en(t.line)}</small></div>
      ${button('next-task',action,s.task===3?'briefcase':'arrow','primary slim')}</div>`;
  }else{
    const msg=wrong?'Try again. Tap an underlined word for help.':s.task===2?s.correct.length?'One more item to go.':'Pick both items in any order.':s.task===1?'Tap a word for help. Use the arrow to choose its label.':s.task===3?'Choose the amount for the till.':'Pick the item in the order.';
    feedback=`<div class="shiftFeedback"><span class="${wrong?'try':''}">${msg}</span>${button('work-help',s.hint?'Hide help':'Help','light','quiet')}</div>`;
  }
  const taskName=DUTIES[s.task];
  return `<div class="workTop">
    <div><small>Task ${s.task+1} of 4</small><h2>${taskName}</h2></div>
    <div class="tally" aria-label="Tasks completed">${DUTIES.map((_,i)=>'<i class="'+(s.report[i]?'filled':i===s.task?'active':'')+'"></i>').join('')}</div>
  </div>
  <div class="orderText"><div><div lang="pl">${sentence(COACH,t.line)}</div>
      ${s.hint||s.done?'<small>'+en(t.line)+'</small>':''}</div>
    <span class="audio">${speakBtn(COACH,t.line)}${speakBtn(COACH,t.line,true)}</span></div>
  ${s.task===1?`<div class="labelProduct">${stockArt(s.key,t.product)}${s.hint?'<b>'+en(labelLine(job,t.product))+'</b>':''}</div>`:''}
  <div class="workOptions task${s.task}">${t.options.map(i=>workChoice(g,i)).join('')}</div>
  ${feedback}`;
}
function paySlip(g){
  const s=g.shift,r=jobStats(g,s.key),grade=PAY_GRADES[s.level],extra=s.special?.paid||0,bonus=s.report.filter(t=>t.clean).length;
  const progress=r.next?r.next.after===s.number?'Promotion! Your next shift here pays a base wage of '+r.next.pay+' zł.':(r.next.after-s.number)+' more shift'+(r.next.after-s.number===1?'':'s')+' here until your next raise.':'You’ve reached the top pay grade here.';
  return `<div class="payHeading">${kicker('Shift complete')}<h1>+${s.wage} zł</h1>
    <p>${grade.pay} zł base pay &nbsp;·&nbsp; ${bonus} zł first-try bonus${s.water?' · '+(bonus*2)+' zł water bonus':''}${extra?' · '+extra+' zł special order':''}</p></div>
    <div class="payLines">${s.report.map(t=>{
      const line=t.product===undefined?t.line:labelLine(JOBS[s.key],t.product);
      return `<div><span>${sentence(COACH,line)}<small>${en(line)}</small></span>${speakBtn(COACH,line)}<b>${t.clean?(s.water?'+3 zł':'+1 zł'):icon('check')}</b></div>`;
    }).join('')}</div>
    <p>${progress}</p>
    ${changeLink(g)}
    ${promoted(g)&&!extra?button('special',(s.special?'Resume':'Special order')+' · '+SPECIAL[s.key][0]+' · +3 zł','sparkle','soft specialOrder'):''}
    <div class="actions"><strong>Balance · ${g.coins} zł</strong>${eveningButtons(g,'end-day',true)}</div>`;
}
function workView(g){
  const s=g.shift,j=JOBS[s.key],grade=PAY_GRADES[s.level];
  return `${topbar(g)}<main class="workStage">
    <div class="shiftSolo">
      <div class="shiftPlace"><small>${icon('pin')} ${PLACES[s.key][0]}</small><b>${sentence(COACH,PLACE_WORDS[g.pos])}</b></div>
      <img class="worker" data-art="${bodyArt(g.me,j.attire)}" alt="${CAST[g.me].name} at work">
    </div>
    <section class="workPanel textbox" aria-live="polite">
      <div class="workID"><div><strong>${j.title}</strong><small>${grade.name} &nbsp;·&nbsp; Shift ${s.number}</small></div><b>${icon('briefcase')} ${s.wage?'Paid':grade.pay+'–'+(grade.pay+(s.water?12:4))+' zł'}</b></div>
      ${s.wage?paySlip(g):taskView(g)}
    </section>
  </main>`;
}
function workCalendar(g,day){
  let entry=g.diary[day-1];
  if(!entry&&g.day===day&&g.stage==='work')entry=workLog(g);
  if(!entry&&g.day===day&&g.festival)entry=festivalLog(g);
  if(!entry&&g.day===day&&g.visit)entry={id:g.visit.id,place:g.visit.key};
  if(g.day===day&&g.stage==='evening')entry=eveningLog(g);
  if(g.day===day&&g.morning)entry=dayRecord(g,entry);
  if(entry){
    const summary=a=>a.festival?FESTIVALS[a.festival].title+(a.id?' · '+CITIZENS[a.id].name+(a.date?' · Date':''):' · Solo'):
      a.job?PLACES[a.job][0]+(a.wage?' · +'+a.wage+' zł':' · At work'):
      a.id?CITIZENS[a.id].name+' · '+PLACES[a.place][0]:'Rest';
    const slots=entry.second?'AM · '+summary(entry)+'<br>PM · '+summary(entry.second):summary(entry);
    return slots+calendarEvening(entry.evening);
  }
  return day<g.day||day<=g.diary.length?'Rest':day===YEAR_END?'Final evening':(day-1)%7>=5?'2 activities':'Free';
}

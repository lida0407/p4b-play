function careers(){
  const g=game;
  if(g.stage!=='town')return;
  modal('Career practice',`<div class="groceryHeader"><img data-art="application" alt=""><p>Read a job ad, fill in two fields and answer two interview questions. Earn a certificate for your wall.</p></div>
    <div class="stack">${JOB_IDS.map(k=>{
      const form=g.applications?.[k],cert=g.certificates?.[k];
      const label=form&&!form.complete?'Resume · '+(form.step+1)+'/4':cert?'Certified on day '+cert+' · Practise again':'Apply in Polish';
      return button('application','<img data-art="'+PLACES[k][2]+'" alt=""><span><b>'+JOBS[k].title+'</b><small>'+label+'</small></span>',cert?'check':'next','framePick','data-id="'+k+'"');
    }).join('')}</div>
    <small>Optional practice takes no game time. All jobs are open from day one.</small>
    ${button('work-board','Solo work','back','soft')}`);
}
function jobForm(key,play=false){
  const g=game,form=g.applications[key],job=JOBS[key];
  if(form.complete){
    modal('Certificate earned',`<div class="jobBadge"><img data-art="application" alt="">
      <small>Warsaw · ${CAST[g.me].name} · Day ${g.day}</small><h2>${job.title}</h2><p>Application and interview complete</p></div>
      ${button('display','Display at home','house','soft')}
      <details><summary>My answers</summary>${form.answers.map(line=>flash(g.me,line)).join('')}</details>
      <div class="actions">${button('careers','Other jobs','back','soft')+button('start-work','Start a shift','briefcase','primary slim','data-id="'+key+'"')}</div>`);
    storeGame();return;
  }
  const q=jobQuestion(g,key),i=form.step,answer=VACANCIES[key][i+1];
  const options=q.list.map((l,n)=>`<div class="jobOption ${form.wrong.includes(n)?'wrongPick':''}" data-selectable>
    <div><strong lang="pl">${sentence(g.me,l)}</strong>${form.hint?'<small>'+en(l)+'</small>':''}</div>
    ${homeSound(g.me,l)}${answerArrow('submit-field',n,pl(l),form.wrong.includes(n),'wrongPick')}</div>`).join('');
  modal(i<2?'Job application':'Interview',`<div class="jobForm" data-job="${key}">
    <div class="flatSub"><b>${job.title}</b><small>Question ${i+1} of 4</small></div>
    ${i<2?'<div class="vacancy">'+homeLine(COACH,VACANCIES[key][0],!!form.hint)+'</div>':''}
    ${homeLine(COACH,q.line,!!(form.hint||form.solved))}
    ${form.solved?'<strong class="shopNote">'+icon('check')+' '+form.result+'</strong>'+flash(g.me,answer)+
      button('next-field',i===1?'Start interview':i===3?'Finish interview':'Next question','arrow','primary slim','data-id="'+key+'"'):
      '<div class="flatSub"><small>'+(form.wrong.length?'Try again. ':'' )+q.hint+'</small>'+button('job-hint',form.hint?'Hide help':'Help','light','quiet')+'</div>'+options}
    ${button('careers','All applications','back','quiet')}</div>`);
  storeGame();
  if(play)say(form.solved?g.me:COACH,form.solved?answer:q.line,false,true);
}
function specialView(play=false){
  const g=game,s=g.shift,r=s.special,q=specialQuestion(g),coffee=s.key==='cafe';
  const options=q.list.map((v,n)=>{
    const bad=r.wrong.includes(n),data='data-n="'+n+'" '+(bad?'disabled':'');
    return coffee?button('special-pick',stockArt(s.key,v),null,'stockArt',data+' aria-label="'+en(labelLine(JOBS.cafe,v))+'"'):
      button('special-pick',v,null,'choice',data)
  }).join('');
  const chosen=coffee?flash(COACH,labelLine(JOBS.cafe,q.list[q.answer])):'<h3>'+q.list[q.answer]+'</h3>';
  modal('Special order',`<div class="specialTask">
    <div class="groceryHeader"><img data-art="apron" alt="">
      <div><small>${JOBS[s.key].title} · +3 zł</small><h3>${q.title}</h3></div></div>
    ${q.context?'<p>'+q.context+'</p>':''}
    ${homeLine(COACH,q.line,!!(r.hint||r.paid))}
    ${r.paid?'<strong class="shopNote">'+icon('check')+' '+r.result+' · +3 zł paid</strong>'+chosen+
      button('close','Back to payslip','check','primary slim'):
      '<div class="flatSub"><small>'+(r.wrong.length?'Try again. ':'')+q.tip+'</small>'+button('job-hint',r.hint?'Hide help':'Help','light','quiet')+'</div><div class="'+(coffee?'kitchenPicks':'prepChoices')+'">'+options+'</div><small>Your regular pay is safe. Retry for free or close to skip the order.</small>'}
    </div>`);
  if(play)say(COACH,q.line,false,true);
}
function careerHelp(g,toggle=false){
  const k=sheet.querySelector('.jobForm')?.dataset.job;
  const r=k?g.applications?.[k]:g.shift?.special;
  if(!r||r.solved||r.paid)return;
  r.usedHint=true;
  if(toggle){r.hint=!r.hint;k?jobForm(k):specialView()}
  storeGame();
}
function careerAction(act,el){
  const g=game,key=el.dataset.id,n=Number(el.dataset.n);
  switch(act){
    case 'careers':careers();break;
    case 'application':if(applyJob(g,key))jobForm(key,true);break;
    case 'job-hint':careerHelp(g,true);break;
    case 'submit-field':{
      const k=sheet.querySelector('.jobForm').dataset.job,ok=submitField(g,k,n);
      if(ok!==null){jobForm(k,ok);chime(ok?1:3)}
      break;
    }
    case 'next-field':if(nextField(g,key)){jobForm(key,true);if(g.applications[key].complete)chime(2)}break;
    case 'special':if(startSpecial(g)){redraw(false);specialView(true)}break;
    case 'special-pick':{
      const ok=solveSpecial(g,n);
      if(ok!==null){redraw(false);specialView(ok);chime(ok?2:3)}
      break;
    }
    default:return false;
  }
  return true;
}

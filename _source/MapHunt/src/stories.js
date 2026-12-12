const storyIcon='<svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h12q2 0 2 2v7q0 2-2 2H9l-5 4v-4q-2 0-2-2V5q0-2 2-2ZM6 7h8M6 10h5M21 8v9q0 1-2 1v4l-5-4h-3"/></svg>';
const portraits={Ruda:'squirrel',Felek:'fox',Mela:'cat'};
const storyTotal=()=>storyStages.filter((_,i)=>completed(storyStart+i)).length;
const savedPath=index=>S.picnic?.[index-storyStart]===1?1:0;
S.picnic=storyStages.map((_,i)=>savedPath(storyStart+i));
let storyPath=0;
function startStories(){
  const resume=stages[trip.at]?.story && !completed(trip.at)?trip.at:stages.findIndex((s,i)=>s.story&&!completed(i));
  startStages(resume<0?storyStart:resume);
  if(resume<0)picnic();
}
function saveStoryReply(i){
  if(clue.fork)storyPath=i;
  // Save a first visit immediately. On replay keep the finished conversation
  // and picnic intact until the player completes the replacement path.
  if(!completed(stage)||stepNo===stages[stage].clues.length-1)S.picnic[stage-storyStart]=storyPath;
}
function speakReply(i,slow=false){
  const line=i===-1?clue.retry:clue.replies[i];
  const id=i===-1?'#storyRetry':'#reply'+i;
  readPL(line.pl,$(id+(slow?'Slow':'')),slow);
}
function storyReply(i,pos){
  const text=clue.replies[i],active=i===selected,mark=active?(solved?'right':'miss'):'';
  const translation=translated||active||solved?`<small>${text.en}</small>`:'';
  return `<div class="replyRow ${mark}">
    <button class="say ${mark}" data-choice="${i}" onclick="answerTrip(${i})" ${solved?'disabled':''}>
      <i>${active?icon(solved?'ok':'close'):'AB'[pos]}</i>
      <span><b lang="pl">${text.pl}</b>${translation}</span></button>
    <button id="reply${i}" class="playReply" aria-label="Listen to ${text.pl}" onclick="speakReply(${i})">${soundIcon}</button>
    <button id="reply${i}Slow" class="playReply slowReply" aria-label="Slow pronunciation of ${text.pl}" onclick="speakReply(${i},true)">Slow</button>
    </div>`;
}
function storyLinks(){
  return `<button onclick="pickStage('stories')">${storyIcon} Town Stories</button>
    <button class="miniJump" onclick="openMinis()">${miniIcon('trails')} Mini games</button>`;
}
function picnicLink(){
  return `<button class="picnicLink" onclick="picnic()">${miniIcon('orders')} My picnic ${storyTotal()}/${storyStages.length}</button>`;
}
function storyBoard(prompt,audio,action){
  const {art,friend,keepsakes,clues}=stages[stage];
  const retry=selected!==-1&&!solved;
  const response=retry?`<div class="storyFeedback"><button id="storyRetry" onclick="speakReply(-1)">${soundIcon}
    <span><b lang="pl">${clue.retry.pl}</b><small>${clue.retry.en}</small></span></button>
    <button class="playReply slowReply" id="storyRetrySlow" onclick="speakReply(-1,true)" aria-label="Slow pronunciation of ${clue.retry.pl}">Slow</button></div>`:'';
  const status=solved?(clue.fork?`${keepsakes[selected]} selected`:'Brawo!') :
    retry?'Try another reply':clue.fork?'Your choice · Both work':'Choose your reply';
  return `<div class="storyTitle">
    <div><div class="eyebrow">Town Stories · Stage ${stage+1}/${stages.length}</div><h2>${clue.goal}</h2></div>
    ${picnicLink()}</div>
    <div class="conversation">
      <div class="storyScene">
        ${pic(art,'storyBackdrop')}${pic(portraits[friend],'actor')}
        <div class="speechBalloon"><div class="speakerPaper">
          <div class="speakerName">${friend}</div>${prompt}
          ${solved||translated?`<p>${clue.en}</p>`:''}
          </div>${audio}
        </div>
      </div>
      <div class="answers">
        <div class="answerBar"><div id="tripNote" role="status"><span>${stepNo+1}/${clues.length}</span> ${status}</div>${action}</div>
        ${response}${choices.map(storyReply).join('')}
      </div>
    </div>`;
}
function storyDictionary(index){
  const lesson=stages[index],branch=savedPath(index);
  return lesson.clues.map((step,j)=>{
    const question=step.paths?step.paths[branch]:step;
    const reply=question.replies[question.fork?branch:0];
    return `<div class="talkPair"><small>${lesson.friend}</small>${dictionaryRow(question,2*j,'')}
      <small>You</small>${dictionaryRow(reply,2*j+1,question.why)}</div>`;
  });
}
function storyPrize(index){
  const i=index-storyStart,path=savedPath(index),item=stages[index].keepsakes[path];
  return `<div class="storyPrize">${picnicArt(i,path)} <b>${item}</b>${picnicLink()}</div>`;
}
function picnic(next){
  stopLine();
  const done=storyTotal(),full=done===storyStages.length;
  const title=next===-1?'Brawo! All stages complete':full?'Mela’s birthday picnic':'My picnic · '+done+'/'+storyStages.length;
  const cards=storyStages.map((s,i)=>{
    const index=storyStart+i,path=savedPath(index),won=completed(index);
    return `<button class="picnicCard" onclick="${won?'stageDictionary':'startStages'}(${index})">
      ${won?picnicArt(i,path):`<i>${index+1}</i>`}
      <span>${won?s.keepsakes[path]:s.title}<small>${won?'Dictionary':trip.counts[index]?'Resume':'Play'}</small></span>
    </button>`;
  }).join('');
  const review=next===-1?`<p>${foundWords.size} words found · ${clueCount} clues solved</p>
    <button class="primary" onclick="openMapWords()">Review my words</button>`:
    next>=0?`<button class="primary" onclick="startStages(${next})">Continue Map Hunt</button>`:'';
  dialog(title,`<div class="picnicBook">
    ${full?picnicScene():''}
    <p>${full?'You planned the whole party! Replay a story to change your picnic.':'Help Ruda and Felek surprise Mela. Finish each conversation to add your choice.'}</p>
    ${review}<div class="picnicGrid">${cards}</div>
    <button class="soft" onclick="pickStage('stories')">${storyIcon} Choose a story</button>
    </div>`);
}

// The same little illustrations appear in the dictionary, picnic list and party scene.
function picnicArt(i,b){
  const {p,at,dot,line,box,oval,many,cream,gold,red,blue,teal,ink}=pictureKit;
  const light='#fffdf1',wood='#df9051',sky='#a2dfe8';
  const checked=b?'#509ed4':'#dc5446';
  let art='';
  switch(i){
    case 0:
      art=b?line('M16 68V18M64 68V18',ink,5)+box(9,18,62,24,5,wood)+line('M11 30H69')+box(5,45,70,10,4,gold):
        oval(40,52,36,17,sky)+line('M9 49Q17 53 24 48M41 59Q48 63 55 59M52 48l10 1','#419aa8')+
        p('M17 34Q31 41 36 32C28 14 53 10 54 28Q54 34 49 35C58 57 17 58 17 34Z',gold)+
        p('M53 28l10 3-10 3Z',red)+dot(46,27,2,ink);
      break;
    case 1:
      art=box(10,13,56,49,6,checked)+line('M23 15V60M52 15V60M12 25H64M12 50H64','#fff9da99',7)+
        box(9,54,60,10,4,checked)+many(8,n=>line('M'+(15+n*7)+' 64v5',ink,2));
      break;
    case 2:return draw(b?'pear':'apple');
    case 3:
      art=box(9,32,62,29,5,b?'#d6984e':cream)+box(9,54,62,8,3,wood)+
        p('M9 32L49 14Q67 15 71 32Z',b?'#ffcd70':light)+
        (b?line('M12 43q7-7 14 0t14 0t14 0t14 0','#9a522a',5):line('M13 44H67','#e9c477',4))+
        dot(47,17,8,red,ink)+line('M47 11Q46 6 55 6',teal);
      break;
    case 4:return draw(b?'water':'tea');
    case 5:
      if(b)return draw('flower');
      art=line('M40 43V70',teal,5)+p('M40 66Q52 48 65 54Q61 68 40 66Z',teal)+
        many(10,n=>at(40,31,oval(0,-16,7,12,gold,ink,2),1,n*36))+dot(40,31,14,wood,ink)+dot(36,27,4,'#ffe6ad');
      break;
    case 6:
      art=box(14,12,51,59,5,light)+box(14,8,51,57,5,b?teal:blue)+line('M22 10V63')+
        (b?p('M27 51L42 20L59 51Z',light)+p('M36 51L49 32L61 51Z',sky):
          p('M29 43H59L53 52H35Z',red)+p('M41 39V19L56 39Z',light));
      break;
    case 7:
      art=dot(40,40,32,gold,ink)+dot(40,40,26,light,ink)+many(12,n=>at(40,40,line('M0 -21v2',teal,2.4),1,n*30))+
        line('M40 22V40'+(b?'l13 8':'h15'),ink,4)+dot(40,40,4,red);
      break;
    case 8:
      art=b?box(31,35,17,36,3,wood)+p('M40 6Q10 7 11 31C-5 51 24 66 40 53C59 68 83 48 69 30Q68 6 40 6Z','#69b35e')+
        dot(28,38,5,cream)+dot(46,38,5,cream)+dot(27,39,3,ink)+dot(45,39,3,ink):
        dot(40,40,31,cream,ink)+many(5,n=>at(40,40,p('M-7 -26L0 -30L8 -26L5 -21H-5Z',ink)+line('M0 -23v12',ink,2),1,72*n))+
        p('M40 26L54 37L49 52H31L26 37Z',ink);
      break;
    case 9:
      art=b?box(12,9,47,61,4,cream)+line('M22 22H47M22 34H41M22 46H34',teal,3)+
        at(55,40,box(-6,-29,12,46,3,gold)+p('M-6 17L0 29L6 17Z',wood)+box(-6,-29,12,9,3,red),1,26):
        box(24,12,32,24,6,wood)+box(6,23,68,43,9,teal)+dot(40,44,18,cream,ink)+dot(40,44,12,blue,ink)+dot(36,41,4,light)+dot(65,32,4,gold);
      break;
  }
  return `<svg aria-hidden="true" viewBox="0 0 80 80" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
}
function picnicScene(){
  const item=i=>picnicArt(i,S.picnic[i]);
  const spot=storyStages[0].clues[1].replies[S.picnic[0]];
  const time=storyStages[7].clues[1].replies[S.picnic[7]];
  const keepsake=S.picnic[9]?'drawing':'photo';
  return `<div class="memory ${keepsake}">
    <div class="party ${S.picnic[1]?'blueRug':''}">${pic('park','parkBg')}
      <div class="partyFlags">${Array.from({length:11},()=>'<i></i>').join('')}</div>
      <div class="partyFriends">${pic('squirrel')}${pic('cat')}${pic('fox')}</div>
      <div class="partyRug">${[5,2,3,4,6].map(item).join('')}</div>
      <div class="partyGame">${item(8)}</div>
    </div>
    <div class="caption">${item(9)}<div><b lang="pl">${spot.pl} ${time.pl}</b><small>${spot.en} ${time.en}</small></div>${item(0)}</div>
  </div>`;
}

// Notes belong to the three picture questions that follow the four objects.
// Clock rows also show the digital answer alongside the spoken expression.
const pictureNotes = {
 bedroom:['Wzorzysty means patterned. Its ending matches the masculine noun dywan.',
  'Załóż means put on. Kapcie is plural because you put on a pair.',
  'Między … a … means between … and … . Here the two forms are krzesłem and szafką nocną.'],
 bathroom:['Żółty means yellow. In a question starting with co, the adjective takes the neuter form żółte.',
  'Wypierz asks someone to do the washing. Ubrania means clothes.',
  'Pod means under. Lustro becomes lustrem when describing this position.'],
 kitchen:['Okrągły means round and agrees with the masculine noun stół.',
  'Schowaj means put away. Do lodówki tells you where the milk should go.',
  'Na kuchence means on the stove. The dictionary form is kuchenka.'],
 tram:['Niebieski means blue. Co jest niebieskie? uses the neuter form.',
  'Skasuj bilet means validate your ticket. You can do that at a kasownik.',
  'Nad means above. Siedzeniami is the plural form of siedzenie used here.'],
 town:['Biały becomes białe with the plural łabędzie, meaning swans.',
  'Przejdź means go across. Drugi brzeg means the other bank.',
  'Po prawej stronie means on the right. Most becomes mostu in the phrase describing the bridge.'],
 market:['Zielone is the form of zielony used with ogórki, meaning cucumbers.',
  'Zważ asks someone to weigh something. Warzywa means vegetables.',
  'Między ziemniakami a ogórkami means between the potatoes and the cucumbers.'],
 bakery:['Długi becomes długie with the plural bagietki.',
  'Zapłać means pay. Kartą tells you how to pay, by card.',
  'Pod means under. Rogaliki becomes rogalikami in this phrase.'],
 coffee:['Turkusowa means turquoise. Its ending matches the feminine noun filiżanka.',
  'Usiądź means sit down. Przy stoliku means at a small table.',
  'Na ladzie means on the counter. Obok means next to.'],
 library:['Czerwony means red. The question uses czerwone with co.',
  'Wejdź means go up here. Na drabinę tells you to climb onto the ladder.',
  'Na stole means on the table. Obok lampki means next to the lamp.'],
 park:['Czerwony is the masculine form because rower is masculine.',
  'Usiądź means sit down. Odpocznij means rest. The word i joins the actions.',
  'Pływa means swims or is swimming. W stawie means in the pond.'],
 playground:['Kolorowa means colourful. The ending matches the feminine noun piłka.',
  'Zjedź tells someone to slide or ride down. Na dół gives the direction.',
  'W piaskownicy means in the sandbox. Obok łopatki means beside the little shovel.'],
 beach:['Czerwono-biały combines red and white to describe the umbrella.',
  'Zbuduj means build. Z piasku tells you the castle is made of sand.',
  'Na piasku means on the sand. Pod parasolem means under the umbrella.'],
 train:['Biało-czerwony combines white and red to describe the train.',
  'Sprawdź means check. Godzina becomes godzinę as the thing being checked.',
  'Po lewej stronie means on the left. Zegara comes from zegar, meaning clock.'],
 restaurant:['Jasny means light in colour. Obrus means tablecloth.',
  'Zasłoń means cover. Here the speaker wants the window covered.',
  'W kuchni means in the kitchen. Obok miski means next to the bowl.'],
 cinema:['Both duży and niebieski agree with the masculine noun ekran.',
  'Napij się invites someone to have a drink. Keep się with the verb.',
  'Do drzwi means to the door. Po prawej stronie means on the right.'],
 'living-room':['Zielona means green. Its ending agrees with the feminine noun kanapa.',
  'Włącz means turn on. Telewizor means television.',
  'Pod oknem means under the window. The dictionary form is okno.'],
 balcony:['Para means a pair. Ciemnych skarpetek means of dark socks.',
  'Podlej asks someone to water something. Kwiaty means flowers.',
  'Przy drzwiach means by the door. Drzwi is always plural in Polish.'],
 allotment:['Zielona agrees with the feminine noun taczka, meaning wheelbarrow.',
  'Wykop means dig out. A dół is a hole in the ground.',
  'Rośnie means grows. Za ławką means behind the bench.'],
 'work-desk':['Duży means big. Prostokątny means rectangular. Both describe monitor.',
  'Zadzwoń means call. Do mamy tells you to call Mum.',
  'Na szafce means on the cabinet. Po prawej stronie means on the right.'],
 'mountain-hut':['Zielony means green and agrees with the masculine noun plecak.',
  'Załóż means put on. Buty means shoes.',
  'Przed schroniskiem means in front of the mountain hut.'],
 'christmas-market':['Zielony describes wieniec. Z czerwoną kokardą means with a red bow.',
  'Spróbuj means try. Piernik takes the form piernika after spróbuj.',
  'Na ladzie means on the counter. Obok kubków means next to the mugs.']
};
const knownAdjectives=new Set(descriptionStages.flatMap(s=>s.clues.flatMap(c=>c.adjectives)));
const polishTag=s=>`<b lang="pl">${s}</b>`;
function dictionaryNote(c,s,j) {
  if(c.word) return wordNote(c.pl);
  if(s.mini) return (c.mode==='sentences'?'':'<b>'+miniSolution(c)+'</b><br>')+c.why;
  if(c.mode==='setTime') return `<b>${timeLabel(c.answer,s.cycle)}</b> · ${c.why}`;
  if(c.mode==='clock'){
    const tip=c.pl.includes('wpół do')?'Wpół do counts halfway to the next hour.':
      c.pl.includes('kwadrans po')?'Kwadrans po means a quarter past.':
      c.pl.includes('za kwadrans')?'Za kwadrans means a quarter to.':
      c.pl.includes('po południu')?'Po południu means in the afternoon.':
      c.pl.includes('rano')?'Rano means in the morning.':c.pl.includes('wieczorem')?'Wieczorem means in the evening.':'';
    return `<b>${digital(c.answer)}</b> ${tip}`;
  }
  if(s.picture){
    const object=c.targets[c.answer];
    return `${pictureNotes[s.art][j-4]} <span class="dictAnswer">${polishTag(object[0])} · ${object[1]}</span>`;
  }
  if(c.mode==='motion'){
    const {verb,first}=c.targets[c.answer];
    return `${polishTag(verb)} · ${mapWords.get(verb).en} → ${polishTag(first.toLowerCase())} (first person)<br>${polishTag(c.noun)} · ${mapWords.get(c.noun).en}`;
  }
  const noun=polishTag(c.noun);
  const defs=c.adjectives.map(a=>polishTag(a)+' · '+mapWords.get(a).en);
  const base=descriptionText(c.item,c.adjectives);
  const gender=descriptionGenders[c.gender];
  let rule;
  if(c.mode==='dress'){
    const worn=c.targets[c.answer].phrase;
    rule=c.gender===1?
      `After ${polishTag('załóż')} (put on), the feminine phrase takes the accusative. ${polishTag(base.phrase)} → ${polishTag(worn)}.`:
      `After ${polishTag('załóż')} (put on), this masculine clothing name and its adjective stay the same.`;
  } else {
    const ending=c.gender===2&&base.adjective.endsWith('ie')?'ie':base.adjective.slice(-1);
    rule=`The ${gender} noun ${noun} takes the adjective ${polishTag(base.adjective)} with the ending ${polishTag('-'+ending)}.`;
  }
  return `${defs.join(' · ')}<br>${noun} · ${mapWords.get(c.noun).en} (${gender})<br>${rule}`;
}
let dictionaryLines=[];
function reviewLine(n,slow,button) {
  readPL(dictionaryLines[n],button,slow);
}
function dictionaryRow(c,j,explanation,example) {
  const idx=dictionaryLines.push(c.pl)-1;
  let extra='';
  if(example){
    const exampleIndex=dictionaryLines.push(example.pl)-1;
    extra=`<div class="dictExample"><button class="lineSpeaker" onclick="reviewLine(${exampleIndex},false,this)" aria-label="Listen to ${example.pl}">${soundIcon}</button><span>${polishTag(example.pl)} ${example.en}</span></div>`;
  }
  return `<div class="dictRow">
    <div><div class="dictListen"><button id="review${j}" class="lineSpeaker" onclick="reviewLine(${idx},false,this)" aria-label="Listen to ${c.pl}">${soundIcon}</button>
      <span>${polishTag(c.pl)}<span>${c.en}</span></span></div>
      <button class="wordSlow" onclick="reviewLine(${idx},true,this)" aria-label="Slow pronunciation of ${c.pl}">Slow</button></div>
    ${explanation?' <p>'+explanation+'</p>':''}${extra}</div>`;
}
function stageTab(index) {
  if(stages[index].shift) return stages[index].shift;
  if(stages[index].story) return 'stories';
  if(stages[index].mini) return stages[index].mini;
  return stages[index].time?'time':stages[index].description?'descriptions':stages[index].action?'actions':!stages[index].picture;
}
function stageDictionary(index,win=false) {
  const lesson=stages[index];
  if (!lesson || !completed(index)) return;
  stopLine();
  dictionaryLines=[];
  const last=lesson.clues.length-1;
  const rows=lesson.shift?shiftDictionary(index):lesson.story?storyDictionary(index):lesson.clues.map((c,j)=>dictionaryRow(c,j,dictionaryNote(c,lesson,j)));
  const tab=stageTab(index);
  const artwork=lesson.shift?missionReward(index):lesson.story?storyPrize(index):index===foxDay ? dayAlbum(lesson) : index===dressingRoom?
    `<div class="outfitShelf">${[2,5,8,11].map(k=>descriptionArt.fitting(outfitAt(k,0),false)).join('')}</div>`:'';
  const actions=win?
    `<button type="button" class="dictNext" onclick="modal.close();nextTrip()">${nextLabel()}${icon('arrow')}</button>`:
    `<button type="button" class="dictNext" onclick="pickStage(${typeof tab==='string'?"'"+tab+"'":tab})">${icon('grid')} Back to stages</button>`;
  dialog(win?'Stage '+(index+1)+' complete!':'Stage '+(index+1)+' dictionary',
    `<div class="stageBook">
      <div class="bookTitle">${icon('book')} <span>${win?'Dictionary · ':''}${lesson.title}</span></div>
      ${artwork}<div id="voiceStatus" role="status">Tap a Polish word for its meaning. Use the speaker or Slow to hear the line.</div>
      ${rows.join('')}
      <div class="bookActions">${win?'<button class="dictBack" onclick="modal.close()">View answer</button>':''}${actions}</div></div>`);
  linkPolish(modal);
  if(stillActions && artwork && !lesson.story && !lesson.shift) syncMotion();
  if(win && lesson.story) readPL(dictionaryLines.at(-1),$('#review'+(dictionaryLines.length-1)));
  if(win && (lesson.description || lesson.mini==='sentences')) readPL(lesson.clues[last].pl,$('#review'+last));
}
function townDictionary(){
  stopLine();
  dictionaryLines=[];
  dialog('Town hunt dictionary',`<div class="stageBook">
    <p id="voiceStatus" role="status">Tap a word for its meaning or the speaker to listen.</p>
    ${landmarks.map((w,j)=>dictionaryRow(w,j,'',{pl:w.phrase,en:w.meaning})).join('')}
    <div class="bookActions"><button class="dictNext" onclick="review(3)">Review map cards ${icon('arrow')}</button></div></div>`);
  linkPolish(modal);
}

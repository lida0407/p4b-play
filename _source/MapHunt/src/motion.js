// The SVG animations share the game's player, including Auto and Listen first.
const actionIcon = '<svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v14H4zM1 8v8M23 8v8"/><path d="M10 9v6l5-3z" fill="currentColor"/></svg>';
let stillActions = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function startActions() {
  const next = stages[trip.at]?.action && !completed(trip.at) ? trip.at :
    stages.findIndex((s,i) => s.action && !completed(i));
  startStages(next < 0 ? actionStart : next);
}
function motionToggle(){
  return `<button id="motionToggle" aria-pressed="${stillActions}" onclick="toggleAnimation()">${actionIcon} <span>${stillActions?'Play scenes':'Pause scenes'}</span></button>`;
}
function syncMotion(reset = true){
  for (const art of document.querySelectorAll('.motionArt')) {
    if (stillActions) {
      art.pauseAnimations();
      if (reset) art.setCurrentTime(0);
    } else art.unpauseAnimations();
  }
}
function toggleAnimation(){
  stillActions = !stillActions;
  if(stillActions && clue?.mode==='trails' && $('#trailMap')){
    // Finish the active step, so the fox stays on its current square.
    $('#trailMap svg').setCurrentTime(.22);
  }
  syncMotion(false);
  $('#motionToggle').setAttribute('aria-pressed',String(stillActions));
  $('#motionToggle span').textContent = stillActions ? 'Play scenes' : 'Pause scenes';
}
function motionFeedback(){
  const target = clue.targets[clue.answer];
  if (solved) return `<b>Brawo!</b> ${clue.en} <span class="verbPair" lang="pl">${target.verb} → ${target.first.toLowerCase()}</span>`;
  if (translated) return clue.en;
  if (selected !== -1) {
    const wrong = clue.targets[selected];
    return `<b lang="pl">${wrong.first}</b> · ${wrong.en} Try again.`;
  }
  return 'Which action matches the sentence?';
}
function motionButton(i, position, mark, state) {
  const {motion,first,en,pl} = clue.targets[i];
  const letter = 'ABC'[position];
  const label = solved ? `Hear ${pl} ${en}` : `Scene ${letter}. ${en}`;
  const caption = solved ? `<span class="motionCaption">${soundIcon}<b lang="pl">${first}</b></span>` : '';
  return `<button id="scene${i}" aria-label="${label}" class="motionChoice ${mark}"
    onclick="${solved?'readPL(clue.targets['+i+'].pl,this)':'answerTrip('+i+')'}">
    <span class="motionWindow">${illustrateAction(clue.item,motion,position)}
      <span class="sceneLetter">${state || letter}</span></span>${caption}</button>`;
}

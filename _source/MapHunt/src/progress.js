// Preserve the v1 counts, including how far a player got into an old picture.
// A damaged or incomplete array must not unlock all the pictures or break a fresh visit.
function loadTrip(previous) {
  const counts = stages.map(({clues}, i) => {
    const n = previous?.counts?.[i];
    return Number.isInteger(n) && n >= 0 && n <= clues.length ? n : 0;
  });
  const first = stages.findIndex((s,i) => s.picture && counts[i] < s.clues.length);
  const limit = first < 0 ? pictureCount : first;
  let at = previous?.at;
  if (!Number.isInteger(at) || !stages[at] || (at < pictureCount && at > limit))
    at = first < 0 ? 0 : first;
  // A finished 12-picture save used to point at the beach on the last clock.
  if (previous?.counts?.length === 12 && at === 11 && limit === 12) at = 12;
  const size=previous?.counts?.length;
  if ([actionStart,descriptionStart,timeStart,miniStart,storyStart,shiftStart].includes(size) && (at===size-1 || size===shiftStart) &&
      counts.slice(0,size).every((n,i)=>n===stages[i].clues.length)) at=size;
  return {at, counts};
}
const trip = S.stages = loadTrip(S.stages);
const completed = i => trip.counts[i] === stages[i].clues.length;
const tripSize = () => stages.filter((s,i) => completed(i)).length;
const firstPicture = () => stages.findIndex((s,i) => s.picture && !completed(i));
const available = i => Number.isInteger(i) && !!stages[i] &&
  (!stages[i].picture || firstPicture() < 0 || i <= firstPicture());
const foundWords = new Set();
// Inflected verbs earn a single entry under their dictionary form.
function collectTripWord(c) {
  if (c.word) foundWords.add(c.pl);
  for(const a of c.adjectives||[]) foundWords.add(a);
  if (c.mode === 'motion') foundWords.add(c.targets[c.answer].verb);
}
stages.forEach(({clues}, i) => {
  for (const clue of clues.slice(0, trip.counts[i])) collectTripWord(clue);
});
function followingStage(i) {
  if (stages[i].picture && i + 1 < pictureCount) return i + 1;
  // Finish all unplayed topics in this hunt, even after jumping to the last one.
  if(i>=actionStart){
    const {first:from,end}=stages[i].action ? {first:actionStart,end:descriptionStart} :
      stages[i].description ? {first:descriptionStart,end:timeStart} :
      stages[i].time ? {first:timeStart,end:miniStart} :
      stages[i].story ? {first:storyStart,end:storyStart+storyStages.length} :
      stages[i].shift ? shiftGroups.find(g=>g.id===stages[i].shift) : miniGroups.find(g=>g.id===stages[i].mini);
    const count=end-from;
    for(let d=1;d<=count;d++){
      const n=from+(i-from+d)%count;
      if(!completed(n))return n;
    }
  }
  for (let offset = 1; offset <= stages.length - pictureCount; ++offset) {
    const next = pictureCount + ((Math.max(-1, i - pictureCount) + offset) % (stages.length - pictureCount));
    if (!completed(next)) return next;
  }
  return firstPicture();
}

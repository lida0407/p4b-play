// The first 12 indices and the order of the eight clues are part of the v1 save.
const pictureCount = dayTrip.length;
function pinClues(targets) {
  return targets.map(([pl, en], answer) =>
    ({ pl, en, answer, targets, mode: 'pin', kind: 'Object', word: true }));
}

function readPool(line) {
  return line.split('|').map(item => {
    const [pair, coordinates] = item.split('@');
    return [...pair.split('='), ...(coordinates ? coordinates.split(',').map(Number) : [])];
  });
}
function meaningClues(line) {
  const targets = readPool(line);
  return targets.map(([pl, en], answer) =>
    ({ pl, en, answer, targets, mode: 'meaning', kind: 'Meaning', word: true }));
}

const stages = dayTrip.map(([art, pl, title, targets, ...extras]) => ({
  art, pl, title, picture: true,
  clues: [
    ...pinClues(targets),
    ...extras.map(([answer, pl, en], index) => ({
      pl, en, answer, targets, mode: index === 3 ? 'clock' : 'pin',
      kind: ['Description', 'Action', 'Position', 'Time'][index], word: false
    }))
  ]
}));
for (const [art, pl] of dayTrip) {
  const [first, pins, actions, things, second, groupA, groupB] = wordHunts[art];
  stages.push(
    { art, pl, title: first, picture: false, clues: [...pinClues(readPool(pins)), ...meaningClues(actions), ...meaningClues(things)] },
    { art, pl, title: second, picture: false, clues: [...meaningClues(groupA), ...meaningClues(groupB)] }
  );
}
// Append new modes so that saved stages and the word list retain their indices.
const actionStart = stages.length;
stages.push(...actionLessons.map(actionStage));
const mapWords = new Map();
stages.forEach(({clues}, index) => {
  for (const {pl, en, word} of clues) {
    if (word && !mapWords.has(pl)) mapWords.set(pl, {pl, en, index});
  }
});
const wordIndex = [...mapWords.values()].sort((a,b) => a.pl.localeCompare(b.pl, 'pl'));
const descriptionStart = stages.length;
const descriptionStages = makeDescriptionStages();
stages.push(...descriptionStages);
const dressingRoom = stages.length - 1;
const timeStart=stages.length;
const timeStages=makeTimeStages();
stages.push(...timeStages);
const foxDay = stages.length-1;
const miniStart=stages.length;
const miniStages=makeMiniStages();
stages.push(...miniStages);
const miniGroups=Object.keys(miniNames).map(id=>{
  const first=stages.findIndex(s=>s.mini===id);
  return {id,first,end:first+miniStages.filter(s=>s.mini===id).length};
});
const storyStart=stages.length;
const storyStages=makeStoryStages();
stages.push(...storyStages);
const shiftStart=stages.length;
const shiftGroups=[
  ['detectives','Town Detectives',makeCases()],
  ['dispatcher','Tram Dispatcher',makeDispatch()],
  ['kitchen','Felek’s Kitchen',makeRecipes()]
].map(([id,name,lessons])=>{
  const first=stages.length;
  stages.push(...lessons);
  return {id,name,first,end:stages.length};
});
const clueSpeech = c => c.spoken || [c.pl];
const clueCount = stages.reduce((sum, s) => sum + s.clues.length, 0);

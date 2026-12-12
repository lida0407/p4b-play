// The dashboard downloads only the visible illustration and its Polish audio.
// The portable build has all recordings in memory from the start.
const voicePacks = __VOICE_PACKS__;
const packByWord = new Map();
for (const {art, pack, clues} of stages) {
  for (const pl of clues.flatMap(clueSpeech)) if (!packByWord.has(pl)) packByWord.set(pl,pack || art);
}
for (const {pl,phrase} of landmarks) {
  if (!packByWord.has(pl)) packByWord.set(pl,'classic');
  packByWord.set(phrase,'classic');
}
const loadingPacks = new Map();
function prepareVoices(art) {
  if (loadingPacks.has(art)) return loadingPacks.get(art);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  const promise = fetch(voicePacks[art],{signal:controller.signal})
    .then(response => {
      if (!response.ok) throw Error('Audio unavailable');
      return response.json();
    })
    .then(clips => { Object.assign(recordings,clips); })
    .catch(() => { loadingPacks.delete(art); })
    .finally(() => clearTimeout(timer));
  loadingPacks.set(art,promise);
  return promise;
}
function readPL(text, el, slow = false) {
  const pack = clue?.spoken?.includes(text) ? stages[stage].pack : packByWord.get(text);
  if (recordings[text] || !pack) return playTake(text,el,slow);
  stopLine();
  const job = nowSpeaking = {el, pending:true};
  el?.classList.add('voicing');
  // Keep the tap associated with this player if Safari is still fetching a pack.
  if (!speaker && typeof window.Audio === 'function') {
    try {
      speaker = new window.Audio();
      speaker.src = '__SILENCE__';
      Promise.resolve(speaker.play()).catch(()=>{});
    } catch { speaker = null; }
  }
  prepareVoices(pack).then(() => {
    if (nowSpeaking === job) playTake(text,job.el,slow);
  });
}

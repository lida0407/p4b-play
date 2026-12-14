// Locally synthesised Polish, Gosia (Piper). Slow takes have their own timing.
const recordings = __CLIPS__;
const soundIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/></svg>';
const synth = window.speechSynthesis;
let speaker = null, nowSpeaking = null, autoOn = false;

function stopLine() {
  const prior = nowSpeaking;
  if (!prior) return;
  nowSpeaking = null;
  prior.el?.classList.remove('voicing');
  if (prior.player) {
    prior.player.onended = prior.player.onerror = null;
    prior.player.pause();
  } else if (synth) {
    synth.cancel();
  }
}

function readPL(text, el, slow = false) {
  stopLine();
  const clip = recordings[text]?.[slow ? 1 : 0];
  const status = (wordCard.open && $('#termStatus')) || (modal.open && $('#voiceStatus')) || $('#tripNote');
  function unavailable() {
    if (status) status.textContent = 'Couldn’t play the recording. Try again or enable a Polish voice on this device.';
  }
  function nativePolish() {
    if (!synth || !window.SpeechSynthesisUtterance) return unavailable();
    const voices = synth.getVoices();
    const polish = voices.filter(v => /^pl([-_]|$)/i.test(v.lang));
    // A non-Polish system default is confusing for learners.
    if (voices.length && !polish.length) return unavailable();
    const utter = new window.SpeechSynthesisUtterance(text);
    const voice = polish.find(v => v.localService) || polish[0];
    if (voice) utter.voice = voice;
    utter.lang = 'pl-PL';
    utter.rate = slow ? .65 : .9;
    const job = nowSpeaking = { el, utter };
    function finish(failed) {
      if (nowSpeaking !== job) return;
      nowSpeaking = null;
      el?.classList.remove('voicing');
      if (failed) unavailable();
    }
    utter.onstart = () => { if (nowSpeaking === job) el?.classList.add('voicing'); };
    utter.onend = () => finish(false);
    utter.onerror = e => finish(!['canceled','interrupted'].includes(e.error));
    try {
      if (synth.paused) synth.resume();
      synth.speak(utter);
    } catch { finish(true); }
  }
  if (!clip || typeof window.Audio !== 'function') return nativePolish();
  // Reuse an unlocked player on iOS. Never let a late play() rejection cancel a newer word.
  let player;
  try { player = speaker ??= new window.Audio(); }
  catch { return nativePolish(); }
  const job = nowSpeaking = { player, el };
  function finish(failed) {
    if (nowSpeaking !== job) return;
    nowSpeaking = null;
    player.onended = player.onerror = null;
    el?.classList.remove('voicing');
    if (failed) nativePolish();
  }
  player.onended = () => finish(false);
  player.onerror = () => finish(true);
  try {
    player.src = clip;
    player.defaultPlaybackRate = player.playbackRate = 1;
    player.preservesPitch = true;
    Promise.resolve(player.play()).then(() => {
      if (nowSpeaking === job) el?.classList.add('voicing');
    }, () => finish(true));
  } catch { finish(true); }
}
window.addEventListener('pagehide', stopLine);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopLine(); });
modal.addEventListener?.('close', () => {
  if (nowSpeaking?.el?.closest('dialog')) stopLine();
});

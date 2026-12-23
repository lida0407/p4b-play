// A capture belongs to the exact conversation and turn where it began. The recording
// is compared in memory. Confirming a highlighted option is the only way it can pay.
let sentenceInput = null
function sentenceControls(a) {
  const current = sentenceInput?.owner === a ? sentenceInput : null
  if (current) {
    return `<div class="lifeVoice"><small role="status">${current.ready ? 'Listening… Say one of the three replies.' : 'Waiting for the microphone…'}</small>
  <div class="voiceLevel"><i></i></div><div class="cityActions">${current.ready ? lifeButton('finish-voice', 'Stop', 'check', '', 'primary slim') : ''}${lifeButton('cancel-voice', 'Cancel', 'close')}</div></div>`
  }
  const heard = a.match?.heard
  const info =
    a.voiceError ||
    (heard
      ? a.match.kind === 'strong'
        ? 'Great match!'
        : 'Close! Listen slowly and try again.'
      : PolishMic.available()
        ? 'Optional. Compared on this device. Your voice is never saved.'
        : 'No microphone needed. Choose a reply below.')
  return `<div class="lifeVoice"><div class="cityRow"><div><small role="status">${info}</small>
 ${heard ? '<b lang="pl">' + words(heard) + '</b><small>Check the highlighted reply before sending.</small>' : ''}</div>
 ${PolishMic.available() ? lifeButton('mic', heard || a.voiceError ? 'Try again' : 'Say a reply', 'speak') : ''}</div></div>`
}
function stopSentence(refresh = false) {
  const v = sentenceInput
  if (!v) return
  sentenceInput = null
  v.mic?.cancel()
  mixVoice(false)
  if (refresh && roomIsCurrent(v.owner)) {
    const box = v.owner.root.querySelector('.lifeVoice')
    if (box) {
      box.outerHTML = sentenceControls(v.owner)
      localizeView(v.owner.root.querySelector('.lifeVoice'))
    }
  }
}
function startSentence(a) {
  if (
    sentenceInput ||
    !PolishMic.available() ||
    a.turn > 1 ||
    !roomIsCurrent(a) ||
    lookup.open ||
    voiceLab.open
  )
    return
  hush()
  mixVoice(true)
  delete a.match
  delete a.voiceError
  const v = { owner: a, i: a.turn, ready: false }
  sentenceInput = v
  const active = () =>
    v === sentenceInput &&
    a.mode === 'scene' &&
    v.i === a.turn &&
    roomIsCurrent(a) &&
    !document.hidden &&
    !lookup.open &&
    !voiceLab.open
  const finish = () => {
    const current = active()
    if (v === sentenceInput) stopSentence()
    return current
  }
  v.mic = PolishMic.capture({
    seconds: 6,
    onReady() {
      if (!active()) {
        if (v === sentenceInput) stopSentence()
        return
      }
      v.ready = true
      roomControls(a)
    },
    onLevel(level) {
      if (!active()) return
      const meter = a.root.querySelector('.voiceLevel i')
      if (meter) meter.style.transform = 'scaleX(' + level + ')'
    },
    onError(name) {
      if (!finish()) return
      a.voiceError = ['NotAllowedError', 'SecurityError'].includes(name)
        ? 'Microphone blocked. Allow it in your browser or continue without it.'
        : name === 'TooShort'
          ? 'No clear match. Try a quieter spot.'
          : 'Could not start the microphone. Check your device and try again.'
      roomControls(a)
    },
    onFinish(samples) {
      if (!finish()) return
      const result = PolishSounds.phrase(samples, sentenceBankFor(a.place, a.turn))
      if (result.heard) a.match = result
      else a.voiceError = 'No clear match. Try a quieter spot.'
      roomControls(a)
    },
  })
  roomControls(a)
}
sheet.addEventListener(
  'click',
  (e) => {
    if (e.target.closest('[data-word],[data-do="phrase"],[data-do="pronounce"]')) {
      if (cityRoom?.publicVisit && cityRoom.mode === 'scene' && e.target.closest('[data-word]'))
        cityRoom.help = true
      stopSentence(true)
    }
  },
  true,
)
sheet.addEventListener('close', () => {
  if (!sheet.open) stopSentence()
})
window.addEventListener('pagehide', () => stopSentence(true))
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopSentence(true)
})

// A public visit shares the original room, object picking and text alternatives.
// Choices are practice. The separate Visit button on the map starts a story turn.
function conversationGuide() {
  const g = game
  const keys = Object.keys(ROLE_SCENES).sort(
    (a, b) => Number(b === VENUES[g.pos]) - Number(a === VENUES[g.pos]),
  )
  modal(
    'Conversations',
    `<div class="cityMenu lifePanel"><div class="lifeSub"><b>${sceneCount(g)} / 15 · ${phraseTotal(g)} / 6 zł</b>${lifeBack()}</div>
 <small>Visit a place, listen and reply twice. Tap a reply or say it for a chance at a bonus.</small>
 <small>Best match per reply · +1 or +2 zł · Up to 6 zł a day</small>
 <div class="lifeGrid">${keys.map((k) => placeChoice(k, 'speak', '', (g.warsaw?.scenes?.[k] ? '✓ ' : '') + cityName(roomHost(g, k)) + ' · ' + routeName(k))).join('')}</div>
 ${button('speak-open', 'Speak Polish', 'speak', 'soft')}</div>`,
  )
}
function venueItems(g, k, seed) {
  const pool = streetDeck(g, k, seed)
  const q = currentTrail(g)?.step
  if (q?.op === 'item' && q.k === k && pool.includes(q.item))
    pool.sort((x, y) => Number(y === q.item) - Number(x === q.item))
  return shuffle(pool.slice(0, 3), seed + 67)
}
function venueObject(a, slot) {
  const w = a.items[slot],
    g = a.g
  if (!w || a.mode !== 'item' || !a.target || a.found.includes(w) || !roomIsCurrent(a)) return
  a.bought = null
  a.last = w
  a.hit = w === a.target
  markStreetWord(g, a.place, a.target, a.hit, a.hint)
  if (a.hit) {
    a.found.push(w)
    a.target = a.order[a.found.length]
    a.hint = false
    const trail = progressTrail(g, 'item', w)
    if (trail) a.trail = trail
  } else a.hint = true
  a.scene?.visit(slot, a.hit)
  storeGame()
  syncCityBalance(g)
  roomControls(a)
  say('word', a.hit && a.target && !a.trail ? a.target : w, false, true)
}
function venueShelf(a) {
  const g = a.g,
    stock = Object.keys(GOODS).filter((key) => GOODS[key][4] === a.place)
  if (!stock.length) return ''
  return `<details class="lifeStory lifeShelf" ${a.bought ? 'open' : ''}><summary>Shop · ${g.coins} zł</summary>
 ${a.bought ? '<small role="status">Backpack · ' + GOODS[a.bought][0] + ' ×' + g.bag[a.bought] + '</small>' : ''}
 ${stock
   .map((key) => {
     const [name, word, , price] = GOODS[key]
     return `<div class="cityRow"><span class="cityTile">${bagArt(key)}</span><div><b lang="pl">${words(word)}</b><small>${name} · ×${g.bag?.[key] || 0}</small></div>
 ${lifeButton('buy', price + ' zł', 'pack', key, 'soft slim', '', g.coins < price || (key === 'rings' && g.bag?.rings))}</div>`
   })
   .join('')}</details>`
}
function venueControls(a) {
  const g = a.g,
    k = a.place,
    r = currentTrail(g),
    mission = r?.step?.k === k
  const nav = `<div class="lifeTabs"><button data-do="life-mode" data-id="item" aria-pressed="${a.mode === 'item'}">${icon('pin')}<span>Find it</span></button>
 <button data-do="life-mode" data-id="scene" aria-pressed="${a.mode === 'scene'}">${icon('speak')}<span>Conversations</span></button></div>`
  const trail =
    a.trail === 'done'
      ? lifeButton('finished', 'Mission complete', 'check', '', 'primary slim')
      : a.trail || mission
        ? lifeButton(
            'trails',
            'City missions · ' + (r.i + 1) + ' / ' + r.steps.length,
            'map',
            '',
            a.trail ? 'primary slim' : 'soft slim',
          )
        : ''
  const head = `<div class="cityRow lifeHost">${avatar(a.id)}<div><b>${cityName(a.id)}</b><small>${a.mode === 'item' ? a.found.length + ' / 3 · ' + routeName(k) : 'Conversations · ' + Math.min(2, a.turn + 1) + ' / 2'}</small></div><strong>${g.coins} zł</strong></div>`
  const find =
    a.mode === 'item'
      ? `${a.target ? `<div class="cityRow"><div><small>Find it</small><h2 lang="pl">${words(a.target)}</h2></div>${wordAudio(a.target)}${wordAudio(a.target, true)}</div>` : ''}
 <div role="status">${a.last ? '<small>' + (a.hit ? 'Correct' : 'Try again') + ' · <span lang="pl">' + words(a.last) + '</span> · ' + DICT[a.last][1] + '</small>' : '<small>Tap a marker to walk over, or use the arrow keys.</small>'}</div>
 <div class="cityOptions">${a.items.map((item, i) => cityActionButton('target', '<span>' + (i + 1) + '<small>' + DICT[item][1] + '</small></span>', a.found.includes(item) ? 'check' : null, i, a.found.includes(item))).join('')}</div>
 ${a.found.length === 3 || (r?.step?.op === 'scene' && mission) ? lifeButton('mode', 'Practise a conversation', 'speak', 'scene', 'primary slim') : ''}
 ${venueShelf(a)}`
      : ''
  return nav + head + trail + (a.mode === 'scene' ? sceneControls(a) : find) + lifeBack()
}
function startLine(a) {
  const line = sceneLine(a.g, a.place, a.turn)
  const who = spokenBy(line, a.id)
  if (who) say(who, line, false, true)
}
function sceneControls(a) {
  const k = a.place,
    i = a.turn,
    line = sceneLine(a.g, k, i)
  const status = a.feedback ? `<div class="lifeNote" role="status">${a.feedback}</div>` : ''
  if (i === 2)
    return (
      status +
      lifeLine(line, a.id) +
      `<div class="lifeSub"><b>${icon('check')} ${routeName(k)}</b><small>${phraseTotal(a.g)} / 6 zł</small></div>
 <div class="cityActions">${lifeButton('retry', 'Try again', 'redo')}${lifeButton('guide', 'Conversations', 'map')}</div>`
    )
  return `${lifeLine(line, a.id, true)}
 ${status}<b class="lifeIntent">${ROLE_GOALS[k][i]}</b>
 ${sentenceControls(a)}
 <div class="lifeVariants">${roleChoices(a.g, k, i)
   .map((n) => {
     const phrase = CITY_LINES[k][n],
       match = pl(phrase) === a.match?.heard
     return `<div class="lifeReply ${match ? 'heard' : ''}"><div>${lifeLine(phrase, COACH)}</div>
 ${lifeButton('send', '', match ? 'check' : 'arrow', k, 'primary slim', n).replace('<button ', '<button aria-label="' + pl(phrase) + '" ')}</div>`
   })
   .join('')}</div><small>Tap a word for help. Use the arrow to send.</small>`
}
function submitReply(a, n) {
  const { g, place: k, turn: i } = a
  if (a.mode !== 'scene' || i > 1 || !roleRow(k, i).includes(n) || !roomIsCurrent(a)) return
  const line = CITY_LINES[k][n],
    match = a.match?.heard === pl(line) ? a.match : null
  stopSentence()
  delete a.match
  delete a.voiceError
  if (roleRow(k, i)[0] !== n) {
    a.feedback = 'Try again'
    a.help = true
    a.scene?.gesture('think')
    roomControls(a)
    say(COACH, line, false, true)
    return
  }
  const prev = g.warsaw?.spoken,
    lesson = learn(g, COACH, line)
  if (lesson.memory?.last !== g.day) recallRecord(g, lesson, true, !!a.help || prefs.translations, k)
  const gain = match ? paySentence(g, k, i, match.kind) : 0
  a.turn++
  a.help = false
  a.feedback = 'Correct' + (gain ? ' · +' + gain + ' zł' : '')
  if (a.turn === 2) {
    const result = completeScene(g, k)
    if (result === 'done' || result === 'next') a.trail = result
  }
  if (!storeGame() && gain) {
    g.coins -= gain
    g.warsaw.spoken = prev
    a.feedback = 'Could not save your bonus. Free up space and try again.'
  }
  syncCityBalance(g)
  a.scene?.gesture(a.turn === 2 ? 'clap' : 'laugh')
  roomControls(a)
  startLine(a)
  a.root.querySelector('.cityAside').scrollTop = 0
}
function venueAction(verb, id, el, n) {
  const a = cityRoom
  if (!roomIsCurrent(a) || !a.publicVisit || !a.root.contains(el)) return
  const g = a.g
  if (verb === 'mode' && ['item', 'scene'].includes(id)) {
    if (a.mode === id) return
    stopSentence()
    a.mode = id
    delete a.match
    delete a.voiceError
    roomControls(a)
    if (id === 'scene') startLine(a)
    else if (a.target) say('word', a.target, false, true)
  }
  if (verb === 'buy' && a.mode === 'item' && byDoor(g, a.place) && shopAtStop(g, id)) {
    a.bought = id
    a.scene?.gesture('clap')
    storeGame()
    syncCityBalance(g)
    roomControls(a)
    return
  }
  if (a.mode !== 'scene') return
  if (verb === 'retry' && a.turn === 2) {
    a.turn = 0
    a.feedback = ''
    a.trail = null
    roomControls(a)
    startLine(a)
  }
  if (verb === 'send' && id === a.place) return submitReply(a, n)
  if (verb === 'mic') return startSentence(a)
  if (verb === 'finish-voice' && sentenceInput?.owner === a) return sentenceInput.mic.stop()
  if (verb === 'cancel-voice') {
    stopSentence()
    roomControls(a)
  }
}

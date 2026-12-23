// The ticket shows the address, never the translated destination until a player asks for help.
function routeCatalog() {
  const g = game
  if (currentTrail(g)) return showTrail()
  modal(
    'City missions',
    `<div class="cityMenu lifePanel">
 <div class="lifeSub"><h3>${g.warsaw?.routeDay === g.day ? 'Free practice' : 'First mission today · +3 zł'}</h3>${lifeBack()}</div>
 <small>Follow the Polish clues. Mission items are free and stay separate from your bag.</small>
 <div class="lifeGrid">${Object.entries(CITY_TRAILS)
   .map(([id, [title, who, plot, steps]]) => {
     const k = steps.find((s) => s.k)?.k || 'street',
       day = Number.isInteger(g.warsaw?.stamps?.[id]) ? g.warsaw.stamps[id] : 0
     return lifeButton(
       'offer',
       `<img data-art="${dayPhoto(g, k)}" alt=""><span><b>${title}</b><small>${day ? '✓ Day ' + day : 'Steps · ' + steps.length}</small></span>`,
       null,
       id,
       'lifeTile',
     )
   })
   .join('')}</div></div>`,
  )
}
function trailOffer(id) {
  if (!Object.hasOwn(CITY_TRAILS, id) || currentTrail(game)) return
  const [title, who, plot, steps] = CITY_TRAILS[id],
    g = game
  const friend = who === g.me ? (who === 'ola' ? 'leon' : 'ola') : who
  modal(
    'City missions',
    `<div class="cityMenu lifePanel">${townCard(g, steps.find((s) => s.k)?.k || 'street', cityName(friend) + ' · ' + steps.length, title, friend)}
 ${lifeLine(TRAIL_COACH.sight, friend)}<p>${plot}</p>
 <small>Follow the Polish clues. Mission items are free and stay separate from your bag.</small>
 ${lifeButton('start', g.warsaw?.routeDay === g.day ? 'Free practice' : 'Start mission · +3 zł', 'arrow', id, 'primary slim')}
 ${lifeButton('trails', 'City missions', 'back', '', 'quiet slim')}</div>`,
  )
}
function placeChoice(k, action, n = '', hint = '') {
  return lifeButton(
    action,
    `<img data-art="${dayPhoto(game, k)}" alt=""><span><b lang="pl">${PLACES[k][1]}</b><small>${hint || cityAddress(k)}</small></span>`,
    null,
    k,
    'lifeTile',
    n,
  )
}
function trailSteps(r) {
  const g = game,
    q = r.step,
    k = q.k,
    at = k && byDoor(g, k)
  if (q.op === 'stop')
    return `<b class="lifeTicket" lang="pl">${lifeAddress(k)}</b>
 <div class="lifeGrid">${trailChoices(g, r)
   .map((key) => placeChoice(key, 'stop', r.i))
   .join('')}</div>`
  if (q.op === 'turn') {
    if (!at) return lifeButton('backtrack', 'Go · ' + routeName(k), 'pin', k, 'primary slim', r.i)
    const dirs = shuffle(['lewo', 'prawo'], drawSeed(g, 'turn-' + r.id + '-' + r.i))
    const arrow =
      '<svg class="lifeBend" viewBox="0 0 124 86" role="img" aria-label="' +
      localText(DICT[q.turn][1]) +
      '"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M62 74V35"/><g transform="rotate(' +
      (q.angle * 180) / Math.PI +
      ' 62 35)"><path d="M62 35V-9M49 4L62 -9L75 4"/></g></g><circle cx="62" cy="74" r="7" fill="#b63f4b" stroke="#fff4dd" stroke-width="2"/></svg>'
    return (
      '<div class="lifeTicket">' +
      arrow +
      '<small lang="pl">' +
      lifeAddress(k) +
      '</small></div><div class="cityActions">' +
      dirs
        .map((w) => lifeButton('turn', '<span lang="pl">W ' + w + '</span>', null, w, 'soft slim', r.i))
        .join('') +
      '</div>'
    )
  }
  if (q.op === 'ride') {
    const c = transitClue(q.from, q.k),
      here = byDoor(g, q.from)
    const board = LINE_NINE.indexOf(q.from),
      dir = LINE_NINE.indexOf(q.k) > board ? 1 : -1
    const path = LINE_NINE.filter((p, i) => (i - board) * dir >= 0)
    if (dir === -1) path.reverse()
    return `<div class="lifeTicket"><b lang="pl">${words(c.pl)}</b><small>9 · <span lang="pl">${PLACES[q.from][1]} → ${PLACES[c.end][1]}</span></small></div>
  ${
    here
      ? `<div class="lifeRail"><div><b>9</b><span lang="pl">${PLACES[q.from][1]}</span></div>
   ${path
     .slice(1)
     .map((key, i) =>
       lifeButton(
         'ride',
         '<span lang="pl">' + PLACES[key][1] + '</span><small>' + routeName(key) + '</small>',
         'arrow',
         key,
         'lifeRailStop',
         r.i,
       ),
     )
     .join('')}</div>`
      : lifeButton('board', 'Ride tram 9 · ' + routeName(q.from), 'pin', q.from, 'primary slim', r.i)
  }`
  }
  if (q.op === 'sight') {
    const live = window.warsawWalk?.visible()
    return `<div class="cityRow"><div><h2 lang="pl">${words(q.word)}</h2></div>${wordAudio(q.word)}${wordAudio(q.word, true)}</div>
  ${
    live
      ? lifeButton('seek', 'Find it', 'pin', q.word, 'primary slim', r.i)
      : '<div class="cityOptions">' +
        trailChoices(g, r)
          .map((w) => lifeButton('sight', DICT[w][1], null, w, 'soft slim', r.i))
          .join('') +
        '</div>'
  }`
  }
  return `<div class="lifeTicket"><b lang="pl">${words(PLACES[k][1])}</b><small>${cityAddress(k)}</small></div>
 ${q.op === 'item' ? `<div class="cityRow"><div><small>Find it</small><h2 lang="pl">${words(q.item)}</h2></div>${wordAudio(q.item)}${wordAudio(q.item, true)}</div>` : ''}
 ${lifeButton('task', at ? (q.op === 'scene' ? 'Practise a conversation' : 'Step inside') : 'Go · ' + routeName(k), at ? 'storefront' : 'pin', k, 'primary slim', r.i)}`
}
function showTrail(feedback = '') {
  const g = game,
    r = currentTrail(g)
  if (!r) return routeCatalog()
  const q = r.step,
    line = TRAIL_COACH[q.op],
    hint =
      q.op === 'turn'
        ? DICT[q.turn][1]
        : q.op === 'sight'
          ? DICT[q.word][1]
          : q.op === 'item'
            ? DICT[q.item][1]
            : routeName(q.k)
  modal(
    r.title,
    `<div class="cityMenu lifePanel"><div class="lifeSub"><b>${cityName(r.who)} · Step ${r.i + 1} / ${r.steps.length}</b>${lifeBack()}</div>
 <div class="lifeSteps">${r.steps.map((s, i) => '<i class="' + (i === r.i ? 'now' : i < r.i ? 'finished' : '') + '"></i>').join('')}</div>
 <small>${r.plot}</small>
 ${feedback ? '<div role="status" class="lifeNote">' + feedback + '</div>' : ''}
 <div class="lifeTask">${avatar(r.who)}${lifeLine(line, r.who, true)}</div>
 ${trailSteps(r)}
 <details class="lifeStory"><summary>Hint</summary><small>${q.op === 'ride' ? 'Count the stops after you board. · ' + transitClue(q.from, q.k).d + ' · ' : ''}${hint}</small></details>
 ${lifeButton('quit', 'Leave mission', 'close', r.id, 'quiet slim')}</div>`,
  )
}
function routeChanged(result) {
  const g = game
  if (!result) return false
  storeGame()
  syncCityBalance(g)
  if (result === 'done') return endTrail()
  showTrail('Correct')
}
function endTrail() {
  const g = game,
    f = g.warsaw?.finish
  if (!f || !Object.hasOwn(CITY_TRAILS, f.id)) return
  const [title, who] = CITY_TRAILS[f.id],
    id = who === g.me ? (who === 'ola' ? 'leon' : 'ola') : who
  modal(
    'Mission complete',
    `<div class="cityMenu lifePanel">${townCard(g, VENUES[g.pos], cityName(id), title, id, g.me)}
 ${lifeLine(cityLines.thanksFor, id)}
 <div class="lifeNote" role="status">${f.gain ? '+3 zł · ' + g.coins + ' zł' : 'Free practice'} · Photo mail</div>
 ${lifeButton('trails', 'City missions', 'map')}${lifeBack()}</div>`,
  )
}
async function lifeTravel(k, arrived, railFrom = null) {
  const g = game
  if (travelling || g?.stage !== 'town' || !VENUES.includes(k)) return
  const i = VENUES.indexOf(k),
    day = g.day
  const done = () => {
    if (game === g && g.day === day && byDoor(g, k) && !sheet.open) arrived()
  }
  closeSheet()
  if (railFrom && window.warsawWalk?.visible()) return window.warsawWalk.ride(railFrom, k, done)
  if (window.warsawWalk?.visible()) return window.warsawWalk.go(i, done)
  await walk(i, false)
  done()
}
function missionAction(verb, id, n) {
  const g = game
  if (verb === 'trails') return routeCatalog()
  if (verb === 'offer') return trailOffer(id)
  if (verb === 'start' && beginTrail(g, id)) {
    storeGame()
    return showTrail()
  }
  if (verb === 'finished') return endTrail()
  const r = currentTrail(g)
  if (!r) return
  if (verb === 'quit' && id === r.id)
    return modal(
      'Leave mission',
      `<div class="cityMenu lifePanel"><b>${r.title}</b><small>Your current mission will start over.</small>
 ${lifeButton('abandon', 'Leave mission', 'close', id)}${lifeButton('trails', 'Back', 'back')}</div>`,
    )
  if (verb === 'abandon' && id === r.id && dropTrail(g)) {
    storeGame()
    return routeCatalog()
  }
  if (n !== r.i) return
  const q = r.step
  if (verb === 'backtrack' && q.op === 'turn' && q.k === id) return lifeTravel(id, () => showTrail())
  if (verb === 'turn' && q.op === 'turn') {
    const result = progressTrail(g, 'turn', id)
    return result ? routeChanged(result) : showTrail('Try again')
  }
  if (verb === 'task' && ['item', 'scene'].includes(q.op) && q.k === id) {
    const open = () => mountCityRoom(id, null, q.op)
    return byDoor(g, id) ? open() : lifeTravel(id, open)
  }
  if (verb === 'board' && q.op === 'ride' && q.from === id) return lifeTravel(id, () => showTrail())
  if (verb === 'seek' && q.op === 'sight' && q.word === id && window.warsawWalk?.visible()) {
    closeSheet()
    return window.warsawWalk.seek(id)
  }
  if (!['sight', 'stop', 'ride'].includes(verb) || q.op !== verb || !trailChoices(g, r).includes(id)) return
  const finish = () => {
    const now = currentTrail(g)
    if (!now || r.id !== now.id || now.i !== r.i) return
    const result = progressTrail(g, verb, id, q.from)
    if (result) routeChanged(result)
    else showTrail('Try again')
  }
  if (verb === 'sight') {
    if (id === q.word) noteSight(g, id, true)
    return finish()
  }
  if (verb === 'ride' && !byDoor(g, q.from)) return
  return lifeTravel(id, finish, q.from)
}

// The place IDs are the permanent venue IDs. Rail order must follow the actual line in walk/paths.
const LINE_NINE = ['park', 'cafe', 'home', 'tram', 'shop', 'library', 'gym']
// A clue, a real trip, a conversation, a handover. The practice bag is separate from purchased goods.
const stopAt = (k) => ({ op: 'stop', k })
const byTram = (from, k) => ({ op: 'ride', from, k })
const pickUp = (k, item) => ({ op: 'item', k, item })
const speakAt = (k) => ({ op: 'scene', k })
const spotOnStreet = (word) => ({ op: 'sight', word })
// Both street views share the same street graph. Face along the approach and read the first
// major bend, with screen y increasing downwards. Small curves do not count as a junction.
function turnAt(k, to) {
  const pts = streetRoute(VENUES.indexOf(k), VENUES.indexOf(to)).map((j) => STREETS[j])
  const bearing = (a, b) => Math.atan2(b[1] - a[1], (b[0] - a[0]) * 1.6)
  for (let i = 1; i < pts.length - 1; i++) {
    const change = bearing(pts[i], pts[i + 1]) - bearing(pts[i - 1], pts[i])
    const angle = Math.atan2(Math.sin(change), Math.cos(change))
    if (Math.abs(angle) > 0.9) return { op: 'turn', k, to, turn: angle > 0 ? 'prawo' : 'lewo', angle }
  }
  // Preserve a playable route if this area is later rebuilt without a bend.
  return stopAt(k)
}
const CITY_TRAILS = {
  crossing: [
    'Across the Vistula',
    'ola',
    'A friend has a free afternoon. Meet on the other bank and take a photo together.',
    [stopAt('shop'), byTram('shop', 'gym'), spotOnStreet('most'), stopAt('river'), speakAt('river')],
  ],
  rolls: [
    'Breakfast before work',
    'bruno',
    'Pick up a prepaid roll for the morning shift at the station café.',
    [stopAt('bakery'), speakAt('bakery'), pickUp('bakery', 'bułka'), stopAt('cafe')],
  ],
  letters: [
    'An unsigned letter',
    'zofia',
    'Collect the letter, take tram 9 and deliver it to the Old Town.',
    [
      stopAt('library'),
      pickUp('library', 'list'),
      byTram('library', 'tram'),
      turnAt('tram', 'street'),
      stopAt('street'),
      speakAt('street'),
    ],
  ],
  garden: [
    'Three roses',
    'maja',
    'A green room is missing its flowers. Ask for the bouquet and find the garden.',
    [
      stopAt('florist'),
      speakAt('florist'),
      pickUp('florist', 'róże'),
      turnAt('florist', 'hall'),
      stopAt('hall'),
    ],
  ],
  swim: [
    'The missing bottle',
    'franek',
    'Someone left their kit at practice. Ask for help, collect the water bottle and find the pool.',
    [
      stopAt('gym'),
      speakAt('gym'),
      pickUp('gym', 'butelka'),
      turnAt('gym', 'pool'),
      stopAt('pool'),
      speakAt('pool'),
    ],
  ],
  show: [
    'The last screening',
    'ewa',
    'Find a tram, meet at the café and pick up the tickets for tonight.',
    [
      spotOnStreet('tramwaj'),
      stopAt('cafe'),
      byTram('cafe', 'home'),
      turnAt('home', 'cinema'),
      stopAt('cinema'),
      speakAt('cinema'),
    ],
  ],
  picnic: [
    'A riverside picnic',
    'lila',
    'Pick up an apple at the market. Meet in the park under a tree.',
    [stopAt('market'), speakAt('market'), pickUp('market', 'jabłko'), spotOnStreet('drzewo'), stopAt('park')],
  ],
  pages: [
    'A book in the rain',
    'iga',
    'Find an umbrella and borrow a book before the rain gets worse.',
    [
      stopAt('park'),
      pickUp('park', 'parasol'),
      byTram('park', 'library'),
      speakAt('library'),
      pickUp('library', 'książka'),
    ],
  ],
  supper: [
    'Table for two',
    'felek',
    'Follow the tram across the river and help order dinner.',
    [stopAt('tram'), speakAt('tram'), byTram('tram', 'gym'), stopAt('bistro'), speakAt('bistro')],
  ],
  music: [
    'A second chance',
    'kasia',
    'Meet a musician, find the headphones and go to the winter garden for a dance.',
    [stopAt('street'), stopAt('library'), pickUp('library', 'słuchawki'), stopAt('hall'), speakAt('hall')],
  ],
}
function currentTrail(g) {
  const r = g.warsaw?.trail
  if (!r || !Object.hasOwn(CITY_TRAILS, r.id) || !Number.isInteger(r.i) || r.i < 0) return null
  const [title, who, plot, steps] = CITY_TRAILS[r.id]
  if (!steps[r.i]) return null
  const id = who === g.me ? (who === 'ola' ? 'leon' : 'ola') : who
  return { ...r, who: id, title, plot, steps, step: steps[r.i] }
}
function beginTrail(g, id) {
  if (g.stage !== 'town' || !Object.hasOwn(CITY_TRAILS, id) || currentTrail(g)) return false
  cityLife(g).trail = { id, i: 0 }
  return true
}
function dropTrail(g) {
  if (!currentTrail(g) || g.stage !== 'town') return false
  cityLife(g).trail = null
  return true
}
function trailChoices(g, r) {
  const q = r.step
  if (q.op === 'ride') return LINE_NINE.filter((k) => k !== q.from)
  const items = q.op === 'stop' ? VENUES.filter((k) => k !== 'home') : CITY_SIGHTS
  const key = q.k || q.word,
    n = drawSeed(g, 'destination-' + r.id + '-' + r.i)
  return shuffle(
    [
      key,
      ...shuffle(
        items.filter((k) => k !== key),
        n,
      ).slice(0, 2),
    ],
    n + 19,
  )
}
// The actual action must agree with the step and the active place. Rendering alone never pays.
function progressTrail(g, op, key, from = null) {
  const r = currentTrail(g)
  if (!r || g.stage !== 'town' || r.step.op !== op) return false
  const a = r.step
  if (a.k && !byDoor(g, a.k)) return false
  if (op === 'ride' && a.from !== from) return false
  if (key !== (a.turn || a.item || a.word || a.k)) return false
  const life = cityLife(g)
  if (r.i + 1 < r.steps.length) {
    life.trail = { id: r.id, i: r.i + 1 }
    return 'next'
  }
  const gain = life.routeDay === g.day ? 0 : 3
  if (gain) {
    g.coins += gain
    life.routeDay = g.day
  }
  life.trail = null
  if (!lifeObject(life.stamps)) life.stamps = {}
  life.stamps[r.id] = g.day
  life.finish = { day: g.day, id: r.id, gain }
  sendCityPhoto(g, r.who, VENUES[g.pos], 'help')
  const p = penFriend(g, r.who)
  p.helpDay = g.day
  return 'done'
}
function transitClue(from, to) {
  const d = Math.abs(LINE_NINE.indexOf(from) - LINE_NINE.indexOf(to))
  const end = LINE_NINE[LINE_NINE.indexOf(from) < LINE_NINE.indexOf(to) ? 6 : 0]
  return { d, end, pl: 'Wysiądźmy na ' + d + '. przystanku.' }
}
const TRAIL_COACH = {
  ride: CITY_LINES.tram[2],
  turn: 'W lewo czy w prawo?|Left or right?',
  stop: CITY_LINES.street[1],
  item: 'Czego potrzebujemy?|What do we need?',
  sight: 'Pomożesz mi?|Will you help me?',
  scene: 'Jasne, słucham.|Of course, I’m listening.',
}

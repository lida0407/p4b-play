// Per-story city clock. Looking at the town, opening menus and restoring a cloud save are read-only.
const CITY_HOURS = [
  ['08:00', 'Morning', 'sun'],
  ['13:00', 'Afternoon', 'sun'],
  ['18:00', 'Sunset', 'moon'],
  ['21:00', 'Night', 'moon'],
]
// Work, favourite haunt, the person they would introduce, and an evening stop.
const CITY_LIVES = {
  alex: ['street', 'river', 'franek', 'cinema'],
  ola: ['cafe', 'tram', 'bruno', 'river'],
  bruno: ['bakery', 'market', 'ola', 'cafe'],
  kasia: ['street', 'hall', 'olek', 'bistro'],
  leon: ['tram', 'library', 'zofia', 'river'],
  maja: ['florist', 'park', 'jagna', 'hall'],
  zofia: ['home', 'tram', 'leon', 'library'],
  iga: ['library', 'park', 'pola', 'cinema'],
  franek: ['pool', 'gym', 'daria', 'river'],
  bolek: ['shop', 'tram', 'tadek', 'market'],
  ewa: ['cinema', 'market', 'alex', 'street'],
  tadek: ['shop', 'florist', 'lila', 'bistro'],
  witek: ['shop', 'bistro', 'nika', 'hall'],
  pola: ['hall', 'library', 'iga', 'river'],
  anka: ['gym', 'river', 'roza', 'pool'],
  felek: ['bistro', 'bakery', 'maks', 'market'],
  nina: ['market', 'tram', 'klara', 'gym'],
  lila: ['market', 'cafe', 'maja', 'park'],
  radek: ['river', 'pool', 'anka', 'tram'],
  maks: ['park', 'cafe', 'felek', 'cinema'],
  tola: ['bistro', 'hall', 'witek', 'street'],
  mila: ['street', 'cinema', 'ewa', 'park'],
  klara: ['library', 'street', 'bolek', 'gym'],
  olek: ['river', 'bistro', 'kasia', 'hall'],
  roza: ['gym', 'shop', 'tola', 'bistro'],
  nika: ['hall', 'cinema', 'nina', 'tram'],
  daria: ['river', 'pool', 'radek', 'park'],
  jagna: ['florist', 'hall', 'mila', 'cafe'],
}
const lifeObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
function cityLife(g) {
  if (!lifeObject(g.warsaw)) g.warsaw = {}
  return g.warsaw
}
const personInWarsaw = (g, id) =>
  typeof id === 'string' &&
  id !== g.me &&
  Object.hasOwn(CITY_LIVES, id) &&
  !!(g.friends?.[id] || g.pals?.[id])
function cityHour(g) {
  const c = g.warsaw?.clock
  const saved = c?.day === g.day && Number.isInteger(c.part) && CITY_HOURS[c.part] ? c.part : 0
  return Math.max(saved, g.stage === 'evening' ? 3 : g.morning ? 1 : 0)
}
function moveClock(g, part) {
  if (g.stage !== 'town' || !Number.isInteger(part) || !CITY_HOURS[part] || part <= cityHour(g)) return false
  const life = cityLife(g)
  life.clock = { ...life.clock, day: g.day, part }
  return true
}
function citySky(g) {
  // The two views share the same forecast, including frost in place of falling snow.
  return {
    spring: 'Blossom',
    summer: 'Clear',
    autumn: 'Autumn leaves',
    winter: 'Snow',
    rain: 'Rain',
    frost: 'Frost',
  }[weatherClass(g)]
}
function slotCaption(g) {
  if (dailySlots(g) !== 2) return ''
  if (cityHour(g) >= 2) return g.morning ? ' · 2/2' : ' · 1/2'
  return g.morning ? ' · PM 2/2' : cityHour(g) === 1 ? ' · 1/2' : ' · AM 1/2'
}
const appointment = (g) => {
  const a = g.warsaw?.plan
  return a &&
    personInWarsaw(g, a.id) &&
    Number.isInteger(a.day) &&
    a.day > 0 &&
    a.day <= g.day &&
    VENUES.includes(a.at) &&
    a.at !== 'home'
    ? a
    : null
}
const walkingBuddy = (g) => {
  const a = g.warsaw?.walk
  return a?.day === g.day && personInWarsaw(g, a.id) && g.stage === 'town' ? a : null
}
const cityTie = (g, id) => g.friends[id] || g.pals[id]
const metInTown = (g, id) =>
  !!(
    cityTie(g, id)?.n ||
    g.warsaw?.met?.[id]?.visits ||
    g.warsaw?.met?.[id]?.intro ||
    g.warsaw?.met?.[id]?.helpDay ||
    g.warsaw?.met?.[id]?.kept
  )
const canHoldPaws = (g, id) => !!(g.friends[id]?.dating && openHeart(g, id))
function lifePreference(g, id, t) {
  const [work, hobby, friend, evening] = CITY_LIVES[id],
    weekend = weekday(g) >= 5
  const mood = drawSeed(g, 'errands/' + id + '/' + g.day)
  const nightJob = ['leon', 'tola', 'bruno', 'ewa', 'nika', 'felek', 'olek'].includes(id)
  if (!t) return (weekend && mood % 3 !== 0) || (nightJob && id !== 'bruno' && mood % 3 === 0) ? hobby : work
  if (t === 1) return [hobby, weekend ? hobby : work, 'market', 'gym', 'pool', 'cafe', 'shop'][mood % 7]
  if (t === 2) return mood % 4 === 0 && personInWarsaw(g, friend) ? CITY_LIVES[friend][3] : evening
  return nightJob ? work : mood % 3 === 0 ? 'home' : mood % 3 === 1 ? evening : 'tram'
}
function stopActivity(g, id, k, t) {
  const [work, hobby, , evening] = CITY_LIVES[id]
  if (k === 'home' || (t === 3 && k === 'tram' && id !== 'leon')) return 'Heading home'
  if (k === work && (t === 0 || t === 3 || weekday(g) < 5)) return 'At work'
  if (k === 'gym' || k === 'pool') return 'Training'
  if (['market', 'shop', 'bakery', 'florist'].includes(k)) return 'Shopping'
  if (k === evening || t === 2 || k === 'bistro' || k === 'cafe') return 'Meeting friends'
  if (k === hobby) return 'Free time'
  return k === 'tram' ? 'On the way' : 'Out for a walk'
}
// Resolve a timetable once per time of day. Each doorway keeps a greeter, with other
// residents walking a route near the place they selected. A promise trumps a commute.
function citySchedule(g, t = cityHour(g)) {
  const order = shuffle(
    Object.keys(CITY_LIVES).filter((id) => personInWarsaw(g, id)),
    drawSeed(g, 'street/' + g.day + '/' + t),
  )
  const plan = appointment(g),
    buddy = walkingBuddy(g)?.id
  const reserved = plan?.day === g.day && plan.state === 'yes' && plan.id !== buddy ? plan : null
  const byStop = new Map(),
    moving = []
  const desires = order.map((id) => ({ id, k: id === reserved?.id ? reserved.at : lifePreference(g, id, t) }))
  const priority = ({ id, k }) =>
    id === reserved?.id ? -4 : id === buddy ? 9 : k === CITY_LIVES[id][0] ? 0 : 1
  desires.sort((a, b) => priority(a) - priority(b))
  for (const row of desires) {
    if (row.id !== buddy && !byStop.has(row.k)) byStop.set(row.k, row.id)
    else moving.push(row)
  }
  for (const k of shuffle(VENUES, drawSeed(g, 'street-free/' + g.day + '/' + t))) {
    if (byStop.has(k)) continue
    let best = -1,
      score = -Infinity
    moving.forEach(({ id }, i) => {
      if (id === buddy) return
      const [job, fave, , night] = CITY_LIVES[id]
      const value =
        (k === job ? 4 : k === fave ? 3 : k === night ? 2 : 0) +
        (['market', 'gym', 'cafe', 'shop', 'tram'].includes(k) ? 1 : 0)
      if (value > score) {
        best = i
        score = value
      }
    })
    if (best < 0) continue
    byStop.set(k, moving.splice(best, 1)[0].id)
  }
  const schedule = VENUES.map((k) => ({ id: byStop.get(k), k })).concat(moving)
  for (const [i, r] of schedule.entries()) {
    r.index = i
    r.task =
      r.id === buddy ? 'With you' : r.id === reserved?.id ? 'Waiting for you' : stopActivity(g, r.id, r.k, t)
    r.from = lifePreference(g, r.id, t ? t - 1 : 3)
    if (r.from === r.k) r.from = CITY_LIVES[r.id].find((k) => VENUES.includes(k) && k !== r.k) || 'cafe'
  }
  return schedule
}
const cityNowKey = (g) =>
  [g.day, cityHour(g), walkingBuddy(g)?.id, appointment(g)?.state, appointment(g)?.id].join('/')
// Resolve the real location, including a walk that stops just short of a doorway.
function byDoor(g, k) {
  if (g.stage !== 'town' || VENUES[g.pos] !== k) return false
  if (typeof window !== 'undefined' && window.warsawWalk?.visible() && window.warsawWalk.byDoor)
    return window.warsawWalk.byDoor(g.pos)
  return true
}
function lifeAddress(k) {
  const street = {
    home: 'Bracka',
    cafe: 'Chmielna',
    shop: 'Złota',
    tram: 'Marszałkowska',
    cinema: 'Hoża',
    bakery: 'Ząbkowska',
    bistro: 'Targowa',
    florist: 'Sienna',
    market: 'Mirowska',
    gym: 'Zamoyskiego',
    library: 'Dobra',
    pool: 'Saska',
    park: 'Agrykola',
    street: 'Piwna',
    hall: 'Belwederska',
    river: 'Wybrzeże',
  }[k]
  return street + ' ' + [12, 8, 7, 23, 11, 4, 16, 56, 20, 1, 18, 3, 14, 9, 2, 6][VENUES.indexOf(k)]
}

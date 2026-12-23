// The day's shuffle gives every resident one place in the city, never two copies of a character.
const trips = [
  [0, 1],
  [14, 0],
  [1, 8],
  [4, 2],
  [5, 4],
  [7, 15],
  [9, 3],
  [6, 11],
  [11, 12],
  [13, 12],
  [10, 1],
]
function localWalks(floor) {
  const itineraries = []
  for (let i = 0; i < 16; i++) {
    const [x, z] = xy(i)
    const start = floor.snap([x + 1.18, z - 0.24]) || [x, z]
    const end = floor.snap([x - 2.52, z + 1.12]) || [x, z]
    const route = floor.route(start, end)
    itineraries.push(linePath(route || [start, [x, z]]))
  }
  for (const [from, to] of trips) {
    const [x, z] = xy(from)
    const start = floor.snap(from === 0 ? [x - 4.28, z + 0.54] : [x - 1.6, z + 0.85]) || [x, z]
    const [xx, zz] = xy(to)
    const end = floor.snap([xx + 1.52, zz + 0.63]) || [xx, zz]
    const route = floor.route(start, end)
    itineraries.push(linePath(route || [start, xy(from)]))
  }
  return itineraries
}
function neighbourhood(floor, list, seed, schedule = null) {
  const rng = seeded(seed)
  floor.walks ??= localWalks(floor)
  return list.map((id, i) => {
    let path = floor.walks[i % floor.walks.length]
    const local = i < 16,
      row = schedule?.[i]
    if (row && !local) {
      const from = xy(VENUES.indexOf(row.from)),
        to = xy(VENUES.indexOf(row.k))
      const [x, z] = to
      const end = floor.snap([x - (i % 3) * 1.2, z + 1.38]) || to
      const trip = floor.route(from, end)
      if (trip) path = linePath(trip)
    }
    const d =
      local || (!row && i === 16)
        ? 0
        : Math.min(path.total * 0.95, (row ? 0.74 + 0.17 * rng() : 0.1 + 0.77 * rng()) * path.total)
    return {
      id,
      task: row?.task,
      companion: row?.task === 'With you',
      hand: row?.task === 'With you' && walkingBuddy(game)?.hand && canHoldPaws(game, id),
      recognises: !!row && (metInTown(game, id) || row.task === 'Waiting for you' || i % 4 === 0),
      index: i,
      path,
      d,
      p: path.at(d),
      dir: 1,
      face: local ? -0.28 : path.turn(d),
      speed: 0.68 + rng() * 0.42,
      moving: !local,
      wait: local ? 3.6 + 5.9 * rng() : 0,
      delay: 1.75 + 2.6 * rng(),
      mood: ['think', 'pose', 'photo', 'laugh', 'wave'][i % 5],
      greet: false,
    }
  })
}
let locals = [],
  nearby = [],
  selected = null,
  sceneClock = 0
function population(dt, pos, running, turn = 0) {
  const moving = !calm() && !topic && !quiz && !view && !inspection && !scanning
  sceneClock += moving ? dt : 0
  for (const n of locals) {
    if (n.companion) {
      placeCompanion(n, pos, turn, running)
      continue
    }
    n.distance = cityDist(n.p, pos)
    if (moving) {
      if (!running && residentApproach(n, pos, dt)) continue
      n.wait -= dt
      if (n.wait <= 0) {
        const d = clampXZ(n.d + dt * n.dir * n.speed, 0, n.path.total)
        const p = n.path.at(d)
        if (cityDist(pos, p) < 1.07 && cityDist(pos, p) < cityDist(n.p, pos)) {
          n.wait = 0.74
          if (n.index < 16) n.dir *= -1
          n.moving = false
          continue
        }
        const turn = bearing(n.p, p)
        n.face += turnDelta(n.face, turn) * Math.min(1, dt * 9.5)
        n.d = d
        n.p = p
        n.moving = true
        if (d === 0 || d === n.path.total) {
          n.dir = d === 0 ? 1 : -1
          n.wait = n.delay + (n.index < 16 ? 1.9 : 0)
          n.moving = false
          n.face = n.dir > 0 ? -0.32 : 0.4
        }
      }
    }
    n.distance = cityDist(n.p, pos)
  }
  const nearest = locals.slice().sort((a, b) => a.distance - b.distance)
  const featured = topic ? selected : !rover.moved && !running ? locals[game.pos] : nearest[0]
  if (!topic) selected = featured
  passer = featured.id
  nearby = [featured, ...nearest.filter((n) => n !== featured && n.distance < 17)].slice(
    0,
    innerWidth < 600 ? 6 : 8,
  )
  const buddy = locals.find((n) => n.companion)
  if (buddy && !nearby.includes(buddy)) nearby.push(buddy)
  makeSpace(pos, buddy, dt)
  // Actors outside the camera radius have routes and schedules only.
  const visibleIds = new Set([game.me, ...nearby.map((n) => n.id)])
  for (const [id, a] of actors)
    if (!visibleIds.has(id)) {
      releaseActor(a)
      actors.delete(id)
    }
  cast = [actor(game.me)]
  for (const n of nearby) {
    const id = n.id,
      first = n === featured,
      a = actor(id, false, !first)
    if (!a.parent.parent) world.scene.add(a.parent)
    n.actor = a
    cast.push(a)
    let [x, z] = n.placed
    if (topic && first) {
      x = pos[0] + 2.16
      z = pos[1] - 0.31
    }
    a.parent.position.set(x, 0.104, z)
    a.parent.visible =
      !((topic || quiz) && !first) && (n.companion ? !walking?.ride : !running || n.distance > 1.02)
    if (!a.parent.visible) continue
    if (!topic && !quiz && n.distance < 3.05 && !n.greet && !n.moving) {
      a.start = clock() + (n.index % 3) * 0.13
      a.anim = 'wave'
      n.greet = true
    } else if (n.distance > 4.7) n.greet = false
    if (!n.moving && !n.greet && clock() - a.start > 5) {
      a.start = clock() + 0.1
      a.anim = n.mood
    }
    pose3(a, dt, n.companion ? clock() : sceneClock, first && topic ? -0.31 : n.face, n.moving && moving)
    if (n.tandem && !topic && !quiz && !view) holdHands(cast[0], a, n.side)
  }
  return nearby
}
function talkTo(n) {
  if (!n || topic || quiz || walking || view || !n.actor?.parent.visible) return
  stopFeet()
  closeInspection()
  searchMode(false)
  selected = n
  passer = n.id
  cast[1] = n.actor
  chatNow()
}
function placePeople() {
  const box = q('.cw-near'),
    extra = q('.cw-neighbours')
  box.hidden = extra.hidden = !!(view || walking || topic || quiz || inspection || scanning)
  if (box.hidden) return
  const W = innerWidth,
    H = innerHeight,
    phone = W < 620,
    wide = H < 510 && W > H
  const occupied = [],
    touched = new Set()
  const faces = [{ p: rover.p }, ...nearby.map((n) => ({ p: n.placed, n }))].map(({ p, n }) => ({
    n,
    xyz: screen(p[0], 1.36, p[1]),
  }))
  let shown = 0
  const inFront = (n) => {
    const [x, z] = n.placed
    const [u, v, d] = screen(x, 2.38, z)
    if (d > 1 || d < 0 || u < 6 || u > W - 6 || v < 0 || v > H * 0.8) return null
    const half = n.approach ? Math.min(101, W * 0.29) : 58
    const xx = clampXZ(u, half, W - half)
    const yy = clampXZ(v, wide ? 108 : phone ? 182 : 128, H - (wide ? 90 : 154))
    if (
      n !== selected &&
      faces.some(
        ({ n: other, xyz: [a, b, d] }) =>
          other !== n && d < 1 && Math.abs(a - xx) < half + 24 && Math.abs(b - yy) < 46,
      )
    )
      return null
    if (occupied.some(([a, b]) => Math.abs(a - xx) < 112 && Math.abs(b - yy) < 53)) return null
    if (!shown || (!wide && (xx > 135 || yy > 222) && (xx < W - 100 || yy > 190))) return [xx, yy]
  }
  for (const n of nearby) {
    if (n.distance > 6.9 || shown >= (wide ? 1 : phone ? 2 : 3) || !n.actor.parent.visible) continue
    if (n.index !== game.pos && !world.floor.clear(rover.p, n.p)) continue
    const pt = inFront(n)
    if (!pt) continue
    const main = n === selected
    const el = main ? box : extra.children[shown]
    if (!el) continue
    const request = n.approach && !n.approach.back
    const name =
        CITIZENS[n.id].name +
        (request ? ' · ' + localText(cityDateReady(game, n.id) ? 'A date invitation' : 'Talk') : ''),
      label = txt('greet') + ' · ' + name
    const key = main ? 'chat' : 'talk-' + n.id
    if (el.dataset.person !== n.id || el.dataset.request !== String(!!request)) {
      el.dataset.request = String(!!request)
      el.innerHTML = ctl(
        key,
        (game.friends[n.id]?.dating ? icon('heart') : icon('speak')) + '<span>' + name + '</span>',
        label,
        'cw-talk',
      )
      el.dataset.person = n.id
    }
    el.hidden = false
    touched.add(el)
    putLabel(el, ...pt)
    occupied.push(pt)
    shown++
  }
  for (const el of [box, ...extra.children]) if (!touched.has(el)) el.hidden = true
}

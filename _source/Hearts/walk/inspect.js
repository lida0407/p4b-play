// Live scene picking. A moving car, tram or person keeps its own identity when selected.
const lensPicture =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round"><circle cx="10.1" cy="10" r="6.8"/><path d="m15.3 15.3 5.3 5.3M7 10h6M10 7v6"/></svg>'
function streetControls() {
  const wrap = document.createElement('div')
  wrap.className = 'cw-controls'
  wrap.innerHTML =
    '<div class="cw-neighbours"><div></div><div></div><div></div></div>' +
    '<div class="cw-dots"></div><div class="cw-aim" hidden></div>' +
    '<div class="cw-stick" role="group" aria-label="' +
    localText('Move') +
    '"><i></i><b></b></div>' +
    ctl(
      'radar',
      '<canvas width="180" height="180" aria-hidden="true"></canvas><i>N</i>',
      txt('view'),
      'cw-radar',
    ) +
    '<div class="cw-tools3">' +
    ctl('scan', lensPicture, localText('Look around'), 'cw-scan') +
    ctl(
      'book',
      icon('book') + '<span>' + sightCount(game) + '/' + CITY_SIGHTS.length + '</span>',
      localText('Street discoveries'),
      'cw-sightbook',
    ) +
    '</div>' +
    '<div class="cw-quest" hidden></div>'
  host.appendChild(wrap)
  installStick()
  if (!rover.moved && !sightCount(game) && game.pos === 0 && !greetedCity.has(game)) {
    greetedCity.add(game)
    const tip = document.createElement('div')
    tip.className = 'cw-intro'
    tip.textContent = localText(
      innerWidth >= 840
        ? 'WASD to walk · F to talk · I to inspect · Drag to turn'
        : 'Tap the ground to walk. Tap people and things.',
    )
    wrap.appendChild(tip)
    setTimeout(() => tip.remove(), 7200)
  }
  if (rover.moved) {
    const n = closestStop(rover.p)
    rover.near = n.id
    rover.atDoor = n.d <= 2.72 && game.pos === n.id
    ticket(n.id, rover.atDoor)
  }
  setQuest()
}
const greetedCity = new WeakSet()
function distanceToSpot(s) {
  return Math.hypot(s.x - rover.p[0], s.z - rover.p[1])
}
function markerVisible(s) {
  if (s.target && !s.target.visible) return false
  if (s.target?.parent?.visible === false) return false
  if (distanceToSpot(s) > 13.5 && s !== hunt) return false
  if (s.word === 'trawa' && !world.floor.can(s.x, s.z)) return false
  return true
}
function searchMode(on) {
  scanning = on
  hideIntro()
  host.classList.toggle('cw-scanning', on)
  q('[data-city=scan]')?.setAttribute('aria-pressed', String(on))
  if (!on) q('.cw-dots')?.replaceChildren()
  wake()
}
function worldTap(e) {
  if (!rover || !inCity() || view || walking || topic || quiz || slide) return
  if (inspection) {
    closeInspection()
    return
  }
  const rect = renderer.domElement.getBoundingClientRect()
  const x = e.clientX - rect.x,
    y = e.clientY - rect.y
  ray.setFromCamera({ x: (x / rect.width) * 2 - 1, y: 1 - (y / rect.height) * 2 }, cam)
  if (!scanning) {
    for (const n of nearby) {
      if (!n.actor.parent.visible || n.distance > 10.2) continue
      if (ray.intersectObject(n.actor.parent, true).length) {
        talkTo(n)
        return
      }
    }
    if (ray.intersectObject(cast[0].parent, true).length) {
      gesture()
      return
    }
  }
  // Compute a screen-space target even for thin posts, spokes and small roadside signs.
  let match = null,
    best = Infinity
  for (const s of world.sights) {
    if (!markerVisible(s)) continue
    if (!scanning && ['ulica', 'przejście', 'trawa', 'most', 'rzeka'].includes(s.word)) continue
    const [u, v, d] = screen(s.x, s.y, s.z)
    if (d < 0 || d > 1) continue
    const size = clampXZ(Math.abs(screen(s.x, s.y + s.r, s.z)[1] - v), 15, 74)
    const ratio = Math.hypot(u - x, v - y) / size
    if (ratio < 1.12 && ratio < best) {
      best = ratio
      match = s
    }
  }
  const moving = world.sights.filter((s) => s.moving && markerVisible(s) && s.target)
  const hits = ray.intersectObjects(
    moving.map((s) => s.target),
    true,
  )
  if (hits.length) {
    let object = hits[0].object
    while (object) {
      const spot = moving.find((s) => s.target === object)
      if (spot) {
        match = spot
        break
      }
      object = object.parent
    }
  }
  if (match) return inspect(match)
  const hit = ray
    .intersectObjects(
      world.targets.filter((t) => t.visible),
      false,
    )
    .find((h) => h.point.y > 0.24)
  if (hit && hit.distance < 32) {
    const spot = world.sights.find((s) => s.venue === hit.object.userData.i)
    if (spot) return inspect(spot)
  }
  if (ray.ray.direction.y >= -0.0001) return
  const walkingSpot = ray.ray.at((0.075 - ray.ray.origin.y) / ray.ray.direction.y, new T.Vector3())
  if (!walkingSpot) return
  const { x: a, z: b } = walkingSpot
  if (scanning && !hunt?.moving) {
    const bridge = crossings.some(([lo, hi, h]) => a >= lo && a <= hi && Math.abs(h - b) < 1.17)
    const w = bridge
      ? 'most'
      : Math.abs(a - mid(b)) < 4.96
        ? 'rzeka'
        : roads3.some((l) => l.nearest(a, b).dist < 1.41)
          ? 'ulica'
          : world.edges.some(([l, r]) => linePath([l, r]).nearest(a, b).dist < 1.42)
            ? 'ulica'
            : 'trawa'
    const spot = world.sights
      .filter((s) => s.word === w)
      .sort((l, r) => cityDist([l.x, l.z], [a, b]) - cityDist([r.x, r.z], [a, b]))[0]
    return inspect(spot || { word: w, x: a, y: 0.1, z: b, venue: -1 })
  }
  targetGround([a, b])
}
function setQuest() {
  const el = q('.cw-quest')
  if (!el) return
  el.hidden = !hunt
  if (!hunt) {
    el.innerHTML = ''
    return
  }
  el.innerHTML =
    '<div><small>' +
    localText('Find') +
    '</small><b lang="pl">' +
    words(hunt.word) +
    '</b></div>' +
    wordAudio(hunt.word) +
    ctl('end-hunt', icon('close'), txt('close'))
}
function seek(w) {
  if (!inCity() || !CITY_SIGHTS.includes(w)) return
  stopFeet()
  if (view) overview()
  closeInspection()
  searchMode(false)
  const all = world.sights.filter((s) => s.word === w)
  hunt = all.sort((a, b) => distanceToSpot(a) - distanceToSpot(b))[0] || null
  setQuest()
  if (hunt) {
    // The magnifier holds a moving subject in place. The player can still walk or turn it off.
    if (hunt.moving) searchMode(true)
    if (distanceToSpot(hunt) < 9.6) faceSight(hunt)
    sayMaybe('word', w)
  }
  wake()
}
function faceSight(s) {
  const [x, z] = rover.p
  angle = turnDelta(0, Math.atan2(x - s.x, z - s.z) - 0.13)
  scale = 1.08
  elevation = 0.07
}
function inspect(s) {
  if (!s || !CITY_SIGHTS.includes(s.word) || !inCity()) return
  if (inspection) closeInspection()
  stopFeet()
  const w = s.word,
    found = hunt?.word === w
  if (found) {
    hunt = null
    setQuest()
  }
  searchMode(false)
  inspection = s
  noteSight(game, w, found)
  const trail = progressTrail(game, 'sight', w)
  if (trail) {
    storeGame()
    syncCityBalance(game)
  }
  const count = sightCount(game) + '/' + CITY_SIGHTS.length
  q('.cw-sightbook span').textContent = count
  const card = document.createElement('aside')
  card.className = 'cw-inspector'
  card.setAttribute('aria-live', 'polite')
  const title = found ? localText('Found it!') : localText('Street discoveries')
  const go =
    s.venue >= 0
      ? ctl('door-' + s.venue, icon('pin') + localText('Walk here'), localText('Walk here'), 'cw-jump')
      : ''
  const ride = ['tramwaj', 'przystanek'].includes(w)
    ? ctl('ride', localText('Ride tram 9') + icon('arrow'), localText('Ride tram 9'), 'cw-jump')
    : ''
  const save = game.savedWords?.some((entry) => entry.key === w)
  card.innerHTML =
    '<div class="cw-what"><small>' +
    title +
    ' · ' +
    count +
    '</small><b lang="pl">' +
    words(w) +
    '</b><span>' +
    localText(DICT[w][1]) +
    '</span></div>' +
    '<div class="cw-audio">' +
    wordAudio(w) +
    wordAudio(w, true) +
    ctl('close-card', icon('close'), txt('close')) +
    '</div>' +
    '<div class="cw-detail">' +
    button(
      'save-term',
      localText(save ? 'Saved to My words' : 'Save to My words'),
      save ? 'check' : 'book',
      'soft slim',
      'data-id="' + w + '" aria-pressed="' + !!save + '"',
    ) +
    (trail ? lifeButton('trails', localText('City missions'), 'map') : go + ride) +
    '</div>'
  host.appendChild(card)
  host.classList.add('cw-inspected')
  card.querySelector('[data-city=close-card]').focus({ preventScroll: true })
  sayMaybe('word', w)
  wake()
}
function closeInspection() {
  if (!inspection) return
  inspection = null
  q('.cw-inspector')?.remove()
  host.classList.remove('cw-inspected')
  hush()
  if (inCity()) host.focus({ preventScroll: true })
  wake()
}
let radarTime = 0
function paintStreet(t) {
  if (t - radarTime > 0.098 || dirty || !t || roaming()) {
    guideRadar()
    radarTime = t
  }
  const head = q('.cw-radar i')
  if (head) head.style.transform = 'rotate(' + (angle + 0.13) + 'rad)'
  const goal = q('.cw-aim')
  const end = rover.walkTo?.line.path.at(-1)
  goal.hidden = !end || !!(walking || view || topic || quiz || inspection)
  if (!goal.hidden) {
    const [u, v] = screen(end[0], 0.082, end[1])
    putLabel(goal, u, v)
  }
  const dots = q('.cw-dots')
  if (!(scanning || hunt || inspection) || view || walking || topic || quiz) {
    if (dots.childElementCount) dots.replaceChildren()
    return
  }
  const W = innerWidth,
    H = innerHeight,
    wide = H < 510 && W > H
  const at = inspection || hunt
  const survey = scanning && !hunt?.moving
  const spots = inspection
    ? [inspection]
    : survey
      ? world.sights.filter(markerVisible).sort((a, b) => distanceToSpot(a) - distanceToSpot(b))
      : [hunt]
  if (hunt && survey && !inspection) spots.unshift(hunt)
  const wordsShown = new Set(),
    coords = []
  const blockers = Array.from(
    host.querySelectorAll('.cw-quest,.cw-dock,.cw-stick,.cw-tools3,.cw-talk,.cw-radar,.cw-inspector'),
  )
    .filter((el) => el.offsetWidth && getComputedStyle(el).visibility !== 'hidden')
    .map((el) => el.getBoundingClientRect())
  const clear = (x, y) =>
    !blockers.some((r) => x > r.left - 24 && x < r.right + 24 && y > r.top - 24 && y < r.bottom + 24)
  function nudge(x, y) {
    if (clear(x, y)) return [x, y]
    for (let r = 16; r < Math.max(W, H); r += 16)
      for (let k = 0; k < 16; k++) {
        const a = (k * PI) / 8,
          u = x - r * Math.cos(a),
          v = y - r * Math.sin(a)
        if (u >= 25 && u <= W - 25 && v >= lo && v <= hi && clear(u, v)) return [u, v]
      }
    return [x, y]
  }
  let count = 0
  const lo = wide ? 85 : W < 680 ? 153 : 100,
    hi = H - (wide ? 92 : inspection ? 199 : 176)
  for (const s of spots) {
    if (wordsShown.has(s.word)) continue
    let [u, v, d] = screen(s.x, s.y + 0.14, s.z)
    const selected = s === at
    const off = u < 0 || u > W || v < 0 || v > H || d > 1 || d < 0
    if (!selected && (off || u < 25 || u > W - 25 || v < lo || v > hi || !clear(u, v))) continue
    if (!selected && coords.some(([x, y]) => Math.hypot(x - u, y - v) < 59)) continue
    if (d > 1 || d < 0) {
      u = u > W / 2 ? 28 : W - 28
      v = hi
    }
    u = clampXZ(u, 29, W - 29)
    v = clampXZ(v, lo, hi)
    if (selected) [u, v] = nudge(u, v)
    const index = world.sights.indexOf(s)
    let pin = dots.children[count]
    if (!pin) {
      pin = document.createElement('button')
      pin.className = 'streetPin'
      dots.appendChild(pin)
    }
    const pull =
      selected && s === hunt && !inspection && ((off && distanceToSpot(s) > 6) || distanceToSpot(s) > 12)
    const key = (pull ? 'lead-' : 'look-') + index
    if (pin.dataset.city !== key || pin.classList.contains('focused') !== selected) {
      pin.dataset.city = key
      pin.classList.toggle('focused', selected)
      pin.classList.toggle('lead', pull)
      pin.title = pin.ariaLabel =
        (pull ? localText('Follow the marker') : localText('Look around')) + ' · ' + s.word
      pin.innerHTML = pull ? icon('pin') : '<i></i>'
    }
    pin.disabled = !!inspection
    putLabel(pin, u, v)
    coords.push([u, v])
    wordsShown.add(s.word)
    count++
    if (count >= (W < 600 ? 6 : 9)) break
  }
  while (dots.children.length > count) dots.lastElementChild.remove()
}
function leadTo(s) {
  if (!s) return
  const [x, z] = s.venue >= 0 ? xy(s.venue) : [s.x, s.z]
  const near =
    s.venue >= 0
      ? [x, z]
      : s.word === 'most'
        ? world.floor.snap([x, z - 1.12], 2)
        : world.floor.snap([x, z + 1.6], 5) || world.floor.snap([x, z], 5)
  if (!near) return notice(localText('No path here'))
  if (s.moving) searchMode(true)
  targetGround(near)
  if (rover.walkTo) rover.walkTo.focus = s
}
let boardingStop
function choosePlatform() {
  const at =
    inspection?.platform ??
    (inspection?.venue === VENUES.indexOf('tram') ? railTimetable.findIndex((s) => s.key === 'tram') : -1)
  boardingStop = railTimetable[at]?.s
  closeInspection()
  const list = railTimetable
    .map(({ key }, i) => {
      return ctl(
        'ride-' + i,
        '<b>9</b><span lang="pl">' +
          PLACES[key][1] +
          '<small>' +
          localText(PLACES[key][0]) +
          '</small></span>' +
          icon('arrow'),
        PLACES[key][1],
        i === at ? 'here' : '',
      )
    })
    .join('')
  modal(
    localText('Ride tram 9'),
    '<p>' +
      localText('Choose a stop. The ride is free.') +
      '</p><div class="cw-places cw-rail">' +
      list +
      '</div>',
  )
}
function boardLine(i, done) {
  if (!railTimetable[i] || !inCity()) return
  closeSheet()
  stopFeet()
  const id = VENUES.indexOf(railTimetable[i].key)
  const boardKey = railTimetable.find((s) => s.s === boardingStop)?.key
  if (!done && boardKey && currentTrail(game)?.step?.op === 'ride') {
    done = () => {
      const outcome = progressTrail(game, 'ride', VENUES[id], boardKey)
      if (outcome) routeChanged(outcome)
    }
  }
  const start = boardingStop ?? world.boulevard.current(),
    end = railTimetable[i].s
  boardingStop = undefined
  if (calm() || Math.abs(end - start) < 2) {
    world.boulevard.station(end)
    return jumpTo(id, done)
  }
  walking = {
    ride: true,
    done,
    id,
    time: clock(),
    duration: clampXZ(Math.abs(end - start) / 9, 1.55, 9),
    start,
    end,
  }
  host.classList.add('cw-moving', 'cw-riding')
  q('.cw-message').innerHTML =
    '<b>9  ·  ' +
    PLACES[railTimetable[i].key][1] +
    '</b>' +
    ctl('ride-end', icon('next'), localText('Next stop'))
  angle = 0
  scale = 1
  wake()
}
function finishRide() {
  if (!walking?.ride) return
  world.boulevard.station(walking.end)
  arrive(walking.id)
}

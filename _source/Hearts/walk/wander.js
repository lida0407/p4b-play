// User-driven motion is separate from quick travel and never calls visit().
let rover = null,
  inspection = null,
  scanning = false,
  hunt = null
const pressed = new Map()
let stick = [0, 0],
  stickId = null,
  lastCheckpoint = null
const movingByHand = () => pressed.size > 0 || stick[0] !== 0 || stick[1] !== 0
const roaming = () => !!(rover && (movingByHand() || rover.walkTo || rover.step))
const inCity = () => !host.hidden && game === session && game?.stage === 'town' && !roomStage
function newRover(g) {
  const [x, z] = xy(g.pos),
    sp = g.citySpot
  const valid =
    Array.isArray(sp) &&
    sp.length >= 4 &&
    sp[0] === g.day &&
    sp[1] === g.pos &&
    Number.isInteger(sp[2]) &&
    Number.isInteger(sp[3]) &&
    world.floor.can(sp[2] / 100, sp[3] / 100)
  const p = valid ? [sp[2] / 100, sp[3] / 100] : [x - 1.04, z + 0.15]
  const facing = valid && Number.isInteger(sp[4]) && Math.abs(sp[4]) < 400 ? sp[4] / 100 : 0.18
  lastCheckpoint = valid ? sp.join('/') : null
  return { p, face: facing, moved: valid, walkTo: null, step: false, changed: false, near: g.pos }
}
function saveFeet() {
  if (!inCity() || !rover?.changed) return
  const spot = [
    game.day,
    game.pos,
    ...rover.p.map((n) => Math.round(n * 100)),
    Math.round(turnDelta(0, rover.face) * 100),
  ]
  if (spot.join('/') !== lastCheckpoint) {
    snapCityWalk(game)
    game.citySpot = spot
    lastCheckpoint = spot.join('/')
    storeGame()
  }
  rover.changed = false
}
function resetStick() {
  stick = [0, 0]
  stickId = null
  q('.cw-stick')?.style.removeProperty('--sx')
  q('.cw-stick')?.style.removeProperty('--sy')
}
function stopFeet(save = true) {
  pressed.clear()
  resetStick()
  if (!rover) return
  rover.walkTo = null
  rover.step = false
  host.classList.remove('cw-treading')
  if (save) saveFeet()
}
function steerKey(key, vec) {
  if (view || walking || topic || quiz || inspection || !rover) return
  rover.walkTo = null
  pressed.set(key, vec)
  hideIntro()
  wake()
}
window.addEventListener('keyup', (e) => {
  if (!pressed.delete(e.key.toLowerCase())) return
  if (!pressed.size && !stickId) stopFeet()
  wake()
})
window.addEventListener('blur', () => stopFeet())
window.addEventListener('pagehide', () => stopFeet())
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopFeet()
})
function installStick() {
  const node = q('.cw-stick')
  function move(e) {
    if (e.pointerId !== stickId) return
    const box = node.getBoundingClientRect(),
      r = box.width * 0.36
    const x = e.clientX - box.x - box.width * 0.5,
      y = e.clientY - box.y - box.height * 0.5
    const m = Math.hypot(x, y)
    stick = m < r * 0.14 ? [0, 0] : [x / Math.max(r, m), y / Math.max(r, m)]
    node.style.setProperty('--sx', r * stick[0] + 'px')
    node.style.setProperty('--sy', r * stick[1] + 'px')
    wake()
  }
  node.onpointerdown = (e) => {
    if (stickId != null || view || walking || topic || quiz || inspection || e.button > 0) return
    e.preventDefault()
    stopFeet()
    stickId = e.pointerId
    node.setPointerCapture(stickId)
    hideIntro()
    move(e)
  }
  node.onpointermove = move
  node.onpointerup =
    node.onpointercancel =
    node.onlostpointercapture =
      (e) => {
        if (e.pointerId !== stickId) return
        stopFeet()
        wake()
      }
}
function targetGround(dest) {
  if (!rover || !inCity() || walking || topic || quiz || inspection || view) return
  stopFeet()
  const path = world.floor.route(rover.p, dest)
  hideIntro()
  if (!path) {
    notice(localText('No path here'))
    return
  }
  const line = linePath(path)
  if (line.total < 0.095) return
  rover.walkTo = { line, s: 0 }
  wake()
}
function hideIntro() {
  q('.cw-intro')?.remove()
}
function closestStop(p) {
  let best = game.pos,
    d = cityDist(p, xy(best))
  for (let i = 0; i < 16; i++) {
    const n = cityDist(p, xy(i))
    if (n + 0.02 < d) {
      best = i
      d = n
    }
  }
  return { id: best, d }
}
function ticket(pos, near) {
  const k = VENUES[pos],
    line = PLACE_WORDS[pos]
  q('.cw-stop').innerHTML =
    '<div class="cw-copy"><b lang="pl">' +
    sentence(COACH, line) +
    '</b><small>' +
    localText(PLACES[k][0]) +
    '</small></div>' +
    speakBtn(COACH, line)
  q('.cw-name b').textContent = districtFor(pos)
  q('.cw-life').innerHTML = streetDayControls(pos, near)
  const label = near ? txt('enter') : localText('Go')
  const entry = q('[data-city=enter]')
  entry.innerHTML = label + icon('arrow')
  entry.setAttribute('aria-label', label + ' · ' + PLACES[k][1])
  entry.title = near ? (k === 'home' ? txt('enter') : txt('visit')) : localText('Walk here')
}
function footStep(dt) {
  const a = rover
  if (!a || walking || topic || quiz || inspection || view) return
  let [u, v] = stick
  for (const [x, z] of pressed.values()) {
    u += x
    v += z
  }
  let dest = null,
    step = dt * 4.45,
    focus = null
  if (u || v) {
    const n = Math.max(Math.hypot(u, v), 1)
    const theta = angle + 0.13,
      c = Math.cos(theta),
      s = Math.sin(theta)
    const dx = ((c * u + s * v) / n) * step,
      dz = ((c * v - s * u) / n) * step
    const [x, z] = a.p,
      count = Math.max(1, Math.ceil(step / 0.105))
    let p = x,
      r = z
    for (let i = 0; i < count; i++) {
      if (world.floor.can(p + dx / count, r)) p += dx / count
      if (world.floor.can(p, r + dz / count)) r += dz / count
    }
    dest = [p, r]
  } else if (a.walkTo) {
    const trip = a.walkTo
    trip.s = Math.min(trip.line.total, trip.s + step)
    dest = trip.line.at(trip.s)
    if (trip.s >= trip.line.total) {
      focus = trip.focus
      a.walkTo = null
    }
  }
  a.step = !!(dest && cityDist(a.p, dest) > 0.0001)
  if (a.step) {
    a.face += turnDelta(a.face, bearing(a.p, dest)) * Math.min(1, dt * 15)
    a.moved = a.changed = true
    a.p = dest
    const near = closestStop(dest)
    if (near.d <= 2.35 && game.pos !== near.id) game.pos = near.id
    const atDoor = near.d <= 2.72 && near.id === game.pos
    if (a.near !== near.id || a.atDoor !== atDoor) ticket(near.id, atDoor)
    a.near = near.id
    a.atDoor = atDoor
  }
  if (focus && focus === hunt && distanceToSpot(focus) < 9.6) faceSight(focus)
  host.classList.toggle('cw-treading', a.step)
  if (!movingByHand() && !a.walkTo && a.changed) saveFeet()
}
function travelFromFeet() {
  const n = closestStop(rover.p)
  if (n.d > 2.72 || n.id !== game.pos) return go(n.id)
  stopFeet()
  game.citySpot = null
  walk(game.pos, true)
}
function jumpTo(stop, done) {
  stopFeet()
  game.citySpot = null
  arrive(stop)
  done?.()
}
function enterStreetSight(id) {
  stopFeet()
  if (id === 'radar') return overview()
  if (id === 'scan') {
    searchMode(!scanning)
    return
  }
  if (id === 'book') {
    cityBook()
    return
  }
  if (id === 'close-card') {
    closeInspection()
    return
  }
  if (id === 'end-hunt') {
    hunt = null
    searchMode(false)
    return
  }
  if (id === 'ride') {
    choosePlatform()
    return
  }
  if (id === 'ride-end') {
    finishRide()
    return
  }
  if (id.startsWith('ride-')) {
    boardLine(Number(id.slice(5)))
    return
  }
  if (id.startsWith('look-')) {
    inspect(world.sights[+id.slice(5)])
    return
  }
  if (id.startsWith('door-')) {
    closeInspection()
    go(+id.slice(5))
    return
  }
  if (id.startsWith('talk-')) talkTo(nearby.find((n) => n.id === id.slice(5)))
}
function guideRadar() {
  const c = q('.cw-radar canvas')
  if (!c || !rover || !world || view || quiz || topic || inspection) return
  const d = c.getContext('2d')
  const [x, z] = rover.p
  d.save()
  d.clearRect(0, 0, 180, 180)
  d.translate(90, 90)
  d.rotate(angle + 0.13)
  const X = (a) => (a - x) * 3.85,
    Y = (b) => (b - z) * 3.85
  d.fillStyle = '#edd8b0'
  d.fillRect(-150, -150, 300, 300)
  d.fillStyle = '#86c9ce'
  for (let i = -38; i <= 38; i++) d.fillRect(X(mid(z + i) - 4.96), Y(z + i), 38.2, 4.35)
  const path = (a, color, r) => {
    d.strokeStyle = color
    d.lineWidth = r
    d.beginPath()
    a.forEach(([u, w], i) => d[i ? 'lineTo' : 'moveTo'](X(u), Y(w)))
    d.stroke()
  }
  for (const lane of roads3) path(lane.path, '#c29b79', 7)
  path(rail3.path, '#b85444', 3)
  for (const edge of world.edges) path(edge, '#fff6dc', 4)
  const dot = (a, b, color, r) => {
    d.fillStyle = color
    d.beginPath()
    d.arc(a, b, r, 0, Math.PI * 2)
    d.fill()
  }
  for (let i = 0; i < 16; i++) {
    const [u, v] = xy(i)
    d.fillStyle = '#985335'
    d.fillRect(X(u) - 5, Y(v - 3) - 4, 10, 8)
  }
  for (const n of locals) {
    const [u, v] = n.placed || n.p
    dot(X(u), Y(v), '#294863', 4.4)
    dot(X(u), Y(v), '#fff3be', 2.52)
  }
  if (hunt) {
    const u = X(hunt.x),
      w = Y(hunt.z),
      k = Math.max(1, Math.hypot(u, w) / 76)
    dot(u / k, w / k, '#75422c', 8.4)
    dot(u / k, w / k, '#ffb100', 5.8)
  }
  d.rotate(-rover.face)
  d.fillStyle = '#a83534'
  d.strokeStyle = '#fff9ea'
  d.lineWidth = 3
  d.beginPath()
  d.moveTo(0, 14)
  d.lineTo(9, -9)
  d.lineTo(0, -6)
  d.lineTo(-9, -9)
  d.closePath()
  d.stroke()
  d.fill()
  d.restore()
}

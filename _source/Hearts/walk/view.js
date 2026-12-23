const host = document.createElement('section')
host.id = 'cw'
host.hidden = true
host.setAttribute('aria-label', 'Warsaw 3D')
document.body.appendChild(host)
const q = (s) => host.querySelector(s)
const txt = (key) =>
  ({
    find: ['Find it', 'Finde es', 'Bul', 'Tìm đồ', '找物品'],
    tip: ['Pick the object', 'Wähle den Gegenstand', 'Nesneyi seç', 'Chọn đồ vật', '选出物品'],
    nextWord: ['Next', 'Weiter', 'Sonraki', 'Tiếp', '下一个'],
    againPlay: ['Play again', 'Noch einmal', 'Tekrar oyna', 'Chơi lại', '再来一次'],
    good: ['Correct', 'Richtig', 'Doğru', 'Đúng', '答对了'],
    retry: ['Try again', 'Noch einmal', 'Tekrar dene', 'Thử lại', '再试一次'],
    done: ['Done', 'Fertig', 'Bitti', 'Xong', '完成'],
    enter: ['Enter', 'Betreten', 'Gir', 'Vào', '进入'],
    map: ['Places', 'Orte', 'Yerler', 'Địa điểm', '地点'],
    work: ['Work', 'Arbeit', 'İş', 'Làm việc', '工作'],
    swap: ['Change character', 'Figur wechseln', 'Karakter değiştir', 'Đổi nhân vật', '更换角色'],
    again: ['Another question', 'Nächste Frage', 'Başka soru', 'Câu hỏi khác', '再问一个'],
    close: ['Close', 'Schließen', 'Kapat', 'Đóng', '关闭'],
    greet: ['Talk', 'Reden', 'Konuş', 'Trò chuyện', '聊天'],
    practice: ['Practice · Free', 'Üben · Kostenlos', 'Pratik · Ücretsiz', 'Luyện tập miễn phí', '免费练习'],
    visit: [
      'Going inside uses one activity. Walking and chatting are free.',
      'Eintreten kostet eine Aktivität. Gehen und Reden sind kostenlos.',
      'İçeri girmek bir etkinlik hakkı kullanır. Yürümek ve sohbet ücretsiz.',
      'Vào trong tính một hoạt động. Đi bộ và trò chuyện miễn phí.',
      '进入地点消耗一次活动机会，散步和聊天免费。',
    ],
    next: ['Next stop', 'Nächster Ort', 'Sonraki durak', 'Điểm tiếp theo', '下一站'],
    prev: ['Previous stop', 'Voriger Ort', 'Önceki durak', 'Điểm trước', '上一站'],
    view: ['City view', 'Stadtansicht', 'Şehir görünümü', 'Toàn cảnh', '城市全景'],
    follow: ['Follow', 'Folgen', 'Takip et', 'Theo dõi', '跟随'],
    tap: [
      'Tap a place to walk there',
      'Tippe auf einen Ort, um dorthin zu gehen',
      'Yürümek için bir yere dokun',
      'Chạm vào một nơi để đi tới đó',
      '点按地点即可前往',
    ],
    daily: ['Day', 'Tag', 'Gün', 'Ngày', '天'],
    map2: ['2D map', '2D-Karte', '2D harita', 'Bản đồ 2D', '2D 地图'],
  })[key]?.[localeColumn + 1] || localText(key)
const ctl = (cmd, text, title, cls = '') =>
  `<button type="button" class="${cls}" data-city="${cmd}" title="${title}" aria-label="${title}">${text}</button>`
const act = (cmd, k, label) =>
  `<button data-do="${cmd}" title="${label}" aria-label="${label}">${icon(k)}</button>`
const ordered = [
  'home',
  'cafe',
  'park',
  'hall',
  'river',
  'pool',
  'gym',
  'bistro',
  'bakery',
  'street',
  'market',
  'florist',
  'library',
  'shop',
  'tram',
  'cinema',
].map((id) => VENUES.indexOf(id))
const clock = () => performance.now() / 1000
let renderer,
  world,
  cam,
  unit = 0,
  live = false,
  failed = false,
  walking = null,
  raf = 0,
  prev = 0,
  dirty = true,
  cast = [],
  passer,
  topic = null,
  view = 0,
  look = [0, 0],
  scale = 1,
  angle = 0
let actors = new Map(),
  session = null,
  activeDay = '',
  roster = [],
  chatter = null
const ray = new T.Raycaster(),
  stockArtCache = new Map()
let quiz = null,
  tray
const calm = () => !prefs.motion || matchMedia('(prefers-reduced-motion: reduce)').matches
function releaseActor(a) {
  a.parent.removeFromParent()
  const buffers = new Set()
  a.body.traverse((node) => {
    if (node.geometry) buffers.add(node.geometry)
  })
  for (const geo of buffers) geo.dispose()
}
function resetCast() {
  for (const a of actors.values()) releaseActor(a)
  cast = []
  actors.clear()
}
function shadowBlob() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const a = c.getContext('2d'),
    g = a.createRadialGradient(32, 32, 1, 32, 32, 32)
  g.addColorStop(0, 'rgba(49,25,48,.48)')
  g.addColorStop(0.64, 'rgba(59,30,39,.32)')
  g.addColorStop(1, 'rgba(56,24,44,0)')
  a.fillStyle = g
  a.fillRect(0, 0, 64, 64)
  const tex = new T.CanvasTexture(c)
  return new T.Mesh(
    new T.PlaneGeometry(1.7, 1.3),
    new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  )
}
let shadow
function actor(id, temporary = false, extra = false) {
  if (!temporary && actors.has(id)) return actors.get(id)
  const animal = friend(id, extra ? 0.37 : innerWidth < 620 ? 0.55 : 0.74),
    parent = new T.Group(),
    body = new T.Group()
  body.scale.setScalar(0.79)
  body.add(animal.group)
  parent.add(body)
  shadow ??= shadowBlob()
  const spot = shadow.clone()
  spot.rotation.x = -Math.PI / 2
  spot.position.y = 0.008
  parent.add(spot)
  const obj = { animal, parent, body, id, anim: 'wave', start: clock() }
  if (!temporary) actors.set(id, obj)
  return obj
}
function pose3(a, dt, t, turn, move = false) {
  const o = a.animal,
    m = clock() - a.start
  if (a.holding) {
    a.holding = false
    o.prop.visible = true
  }
  if (move && !calm()) {
    o.move(dt, t, 6.6, turn)
    o.group.rotation.y = turn
  } else {
    o.stand(dt, t, false)
    o.group.rotation.y = turn
    if (m >= 0 && m < 2.1 && !calm())
      o.act(a.anim, Math.max(0, Math.min(1, m * 7, (2.1 - m) * 3.2)), m, t, turn)
  }
}
function init() {
  if (renderer) return
  const surface = document.createElement('canvas')
  const gl = surface.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) throw Error('WebGL 2 unavailable')
  renderer = new T.WebGLRenderer({ canvas: surface, context: gl, alpha: true, antialias: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  cam = new T.PerspectiveCamera(36, 1, 0.09, 220)
  surface.setAttribute('aria-hidden', 'true')
  surface.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    fallback('3D paused')
  })
  surface.addEventListener('click', worldTap)
  installGestures(surface)
}
let slide = false,
  elevation = 0,
  startDrag = null,
  atlas = null
function installGestures(surface) {
  const pts = new Map()
  surface.addEventListener('pointerdown', (e) => {
    if (roomStage || walking || topic || quiz) return
    surface.setPointerCapture(e.pointerId)
    pts.set(e.pointerId, [e.clientX, e.clientY])
    slide = false
    startDrag = {
      x: e.clientX,
      y: e.clientY,
      a: angle,
      tilt: elevation,
      s: scale,
      gap: pts.size === 2 ? gap() : 0,
      mx: atlas?.x,
      my: atlas?.y,
    }
  })
  const gap = () => {
    const [[x, y], [a, b]] = [...pts.values()]
    return Math.hypot(x - a, y - b)
  }
  surface.addEventListener('pointermove', (e) => {
    if (roomStage || !pts.has(e.pointerId) || walking || topic || quiz) return
    pts.set(e.pointerId, [e.clientX, e.clientY])
    if (view && atlas) {
      if (pts.size === 1 && Math.hypot(e.clientX - startDrag.x, e.clientY - startDrag.y) > 5) {
        slide = true
        atlas.x = startDrag.mx + startDrag.x - e.clientX
        atlas.y = startDrag.my + startDrag.y - e.clientY
      }
    } else if (pts.size === 2 && startDrag.gap) {
      slide = true
      scale = T.MathUtils.clamp((startDrag.s * startDrag.gap) / Math.max(1, gap()), 0.72, 1.95)
    } else if (
      pts.size === 1 &&
      !startDrag.gap &&
      Math.hypot(e.clientX - startDrag.x, e.clientY - startDrag.y) > 6 &&
      !view
    ) {
      slide = true
      angle = turnDelta(0, startDrag.a + (startDrag.x - e.clientX) / 163)
      elevation = clampXZ(startDrag.tilt + (startDrag.y - e.clientY) / 390, -0.25, 0.62)
      hideIntro()
    }
    wake()
  })
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'])
    surface.addEventListener(t, (e) => pts.delete(e.pointerId))
  surface.addEventListener(
    'wheel',
    (e) => {
      if (roomStage || view || walking || topic || quiz) return
      e.preventDefault()
      scale = T.MathUtils.clamp(scale * Math.exp(e.deltaY * 0.0012), 0.72, 1.95)
      wake()
    },
    { passive: false },
  )
}
function setupMap() {
  init()
  const g = game,
    k = quarter(g)
  if (!world || unit !== k) {
    resetCast()
    world?.dispose()
    locals = []
    hunt = null
    unit = k
    world = makeWorld(k)
  }
  if (session !== g) {
    locals = []
    hunt = null
    session = g
    activeDay = ''
    chatter = createChatter(
      (id) =>
        CHATS[id].map((entry) => ({
          text: entry.question,
          entry,
          kind: entry.key === 'arrival' ? 'hello' : 'own',
        })),
      { now: () => new Set(['']) },
    )
  }
  const key = cityNowKey(g)
  world.air?.set(g)
  if (activeDay !== key || !locals.length) {
    const schedule = citySchedule(g)
    roster = schedule.map((r) => r.id)
    locals = neighbourhood(world.floor, roster, g.seed + g.day * 47 + cityHour(g), schedule)
    hunt = null
    activeDay = key
  }
  rover = newRover(g)
  selected = locals[g.pos]
  passer = selected.id
  cast = [actor(g.me), actor(passer)]
  for (const a of cast) {
    if (!a.parent.parent) world.scene.add(a.parent)
    a.start = clock()
    a.anim = 'wave'
  }
  elevation = 0
  look = [...xy(g.pos)]
  quiz = null
  topic = null
  walking = null
  view = 0
  scale = 1
  angle = 0
  dirty = true
  buildHud()
  streetControls()
  host.hidden = false
  host.tabIndex = -1
  app.inert = true
  host.prepend(renderer.domElement)
  document.body.classList.add('in-walk')
  if (!sheet.open && !lookup.open && !voiceLab.open) host.focus({ preventScroll: true })
  resize()
  draw()
}
function buildHud() {
  const g = game,
    n = CAST[g.me].name
  const place = VENUES[g.pos],
    here = PLACES[place],
    district = districtFor(g.pos)
  host.innerHTML = `<div class="cw-fade"></div><div class="cw-hud">
 <div class="cw-top"><div class="cw-profile">
  <button data-city="switch" aria-label="${txt('swap')}" title="${txt('swap')}">${avatar(g.me)}<span><b>${n} ▾</b><small>${txt('daily')} ${g.day} · ${season(g)[2]}${slotCaption(g)}</small></span></button>
  <button data-do="city-guide" class="cw-balance ${activeDelivery(g) ? 'hasRoute' : ''}" title="${localText('Shops and errands')}" aria-label="${localText('Shops and errands')} · ${g.coins} zł">${icon('storefront')} ${g.coins} zł</button></div>
  <div class="cw-tools">${ctl('flat', icon('map') + '<span>' + txt('map2') + '</span>', txt('map2')) + act('inventory', 'pack', localText('Backpack')) + act('relationships', 'people', localText('Friends')) + act('journal', 'book', localText('Polish')) + ctl('sound', icon(prefs.muted ? 'muted' : 'sound'), localText(prefs.muted ? 'Sound on' : 'Mute sound')) + act('settings', 'gear', localText('Settings'))}</div>
 </div>
 <div class="cw-name"><small>WARSZAWA</small><b>${district}</b>
  <div class="cw-life">${streetDayControls(g.pos, cityDist(rover.p, xy(g.pos)) <= 2.72)}</div></div>
 <div class="cw-pins"></div><div class="cw-near"></div>
 <div class="cw-message" role="status"></div>
 <div class="cw-dock">
 ${activeDelivery(g) ? `<button class="cw-route" data-do="city-guide">${icon('pin')} ${localText(PLACES[deliveryStop(g)][0])} · ${localText(GOODS[activeDelivery(g).item][0])}</button>` : ''}
 <div class="cw-shortcuts">
  ${ctl('places', icon('pin') + txt('map'), txt('map'))}
  ${ctl('view', icon('map') + txt('view'), txt('view'))}
  <button data-city="practice">${icon('sparkle') + txt('find')}</button>
  <button data-do="work-board">${icon('briefcase') + txt('work')}</button>
 </div>
 <div class="cw-ticket">${ctl('prev', icon('back'), txt('prev'), 'cw-side')}
  <div class="cw-stop"><div class="cw-copy"><b lang="pl">${sentence(COACH, PLACE_WORDS[g.pos])}</b><small>${localText(here[0])}</small></div>
   ${speakBtn(COACH, PLACE_WORDS[g.pos])}</div>
   ${ctl('enter', txt('enter') + icon('arrow'), txt('enter'), 'cw-enter')}
   ${ctl('next', icon('next'), txt('next'), 'cw-side')}
 </div></div>
 </div>`
  for (const [i, id] of VENUES.entries()) {
    const el = document.createElement('button')
    el.className = 'cw-pin'
    el.dataset.city = 'stop-' + i
    el.textContent = PLACES[id][1]
    el.lang = 'pl'
    el.hidden = true
    el.title = localText(PLACES[id][0])
    q('.cw-pins').append(el)
  }
  q('.cw-near').innerHTML = ctl(
    'chat',
    icon('speak') + '<span>' + CITIZENS[passer].name + '</span>',
    txt('greet') + ' · ' + CITIZENS[passer].name,
    'cw-talk',
  )
  if (place !== 'home') q('[data-city="enter"]').title = txt('visit')
  for (const img of host.querySelectorAll('img[data-art]')) img.src = ASSETS[img.dataset.art]
}

function resize() {
  if (host.hidden || roomStage) return
  renderer.setPixelRatio(Math.min(1.7, devicePixelRatio, Math.sqrt(2350000 / (innerWidth * innerHeight))))
  renderer.setSize(innerWidth, innerHeight, false)
  cam.aspect = innerWidth / innerHeight
  cam.updateProjectionMatrix()
  dirty = true
}
const projected = new T.Vector3()
function screen(x, y, z) {
  projected.set(x, y, z).project(cam)
  return [((1 + projected.x) * innerWidth) / 2, ((1 - projected.y) * innerHeight) / 2, projected.z]
}
function putLabel(el, x, y) {
  el.style.left = x.toFixed(1) + 'px'
  el.style.top = y.toFixed(1) + 'px'
}
function labels(x, z) {
  const W = innerWidth,
    H = innerHeight
  placePeople()
  const pins = q('.cw-pins').children
  if (!view || walking || topic || quiz) {
    q('.cw-pins').hidden = true
    return
  }
  q('.cw-pins').hidden = false
  const placed = []
  for (const [i, p] of [...pins].entries()) {
    const [a, b] = xy(i),
      [u, v] = screen(a, 1, b - 0.3)
    p.hidden = false
    p.classList.toggle('here', i === game.pos)
    const w = p.offsetWidth / 2 + 3,
      h = p.offsetHeight + 6
    let y = v,
      tries = 0
    while (placed.some(([x0, y0, r]) => Math.abs(u - x0) < r + w && Math.abs(y - y0) < h) && tries++ < 6)
      y -= h
    placed.push([u, y, w])
    putLabel(p, u, y)
    p.style.visibility = u + w < 0 || u - w > W || y < 58 || y > H - 76 ? 'hidden' : 'visible'
  }
}
function draw() {
  if (host.hidden || roomStage) return
  cancelAnimationFrame(raf)
  const now = clock(),
    dt = Math.min(0.09, now - prev),
    motion = !calm()
  if (document.hidden || roomStage || sheet.open || lookup.open || voiceLab.open) {
    stopFeet()
    prev = 0
    return
  }
  const frame = () => {
    try {
      draw()
    } catch (error) {
      fallback(error)
    }
  }
  if (!dirty && !walking && !roaming() && (!motion || view || inspection || scanning)) return
  if (!dirty && dt < 1 / 32) {
    raf = requestAnimationFrame(frame)
    return
  }
  prev = now
  footStep(dt)
  let [x, z] = rover.moved ? rover.p : look,
    spin = 0.18,
    lift = 0
  if (walking?.ride) {
    const r = walking,
      f = clampXZ((now - r.time) / r.duration, 0, 1)
    if (f >= 1 || !motion) {
      finishRide()
      return
    }
    r.rail = r.start + (r.end - r.start) * f * f * (3 - 2 * f)
    ;[x, z] = rail3.at(r.rail)
    lift = 0.55
  } else if (walking) {
    const r = walking,
      f = Math.max(0, Math.min((now - r.time) / r.duration, 1))
    if (f >= 1 || !motion) {
      arrive(r.id)
      return
    }
    const d = f * r.total
    let i = 1
    while (i < r.path.length - 1 && r.pos[i] < d) i++
    const [a, b] = r.path[i - 1],
      [u, v] = r.path[i]
    const s = (d - r.pos[i - 1]) / (r.pos[i] - r.pos[i - 1])
    x = a + (u - a) * s
    z = b + (v - b) * s
    spin = Math.atan2(u - a, v - b)
    lift = Math.min(1, Math.sin(f * Math.PI) * 2) * Math.min(1, r.total / 24)
  }
  const t = motion ? now : 0,
    subject = cast[0]
  const foot = walking ? [x, z] : rover.p
  if (topic || quiz) {
    x = rover.p[0] + 1.04
    z = rover.p[1] - 0.15
  }
  subject.parent.position.set(foot[0], 0.104, foot[1])
  subject.parent.visible = !walking?.ride
  pose3(subject, dt, t, walking ? spin : topic || quiz ? 0.18 : rover.face, !!walking || rover.step)
  population(dt, foot, !!walking, walking ? spin : rover.face)
  world.boulevard.update(
    dt,
    ...foot,
    nearby.map((n) => n.placed),
    view,
    !motion || !!topic || !!quiz || !!inspection || !!view || scanning,
  )
  for (const [i, obj] of world.boats.entries()) {
    obj.rotation.y = 0.56 + 0.07 * Math.sin(t + i)
    obj.rotation.z = 0.046 * Math.sin(t * 1.7 + i)
  }
  const W = innerWidth,
    H = innerHeight,
    wide = H < 510 && W > H
  cam.clearViewOffset()
  cam.aspect = W / H
  const fit = Math.max(1, 0.75 / cam.aspect)
  if (view) {
    const fw = Math.max(W, 1090, H * 1.34),
      fh = Math.max(H, 760),
      h = Math.max(143, (181 * fh) / fw)
    cam.far = Math.max(260, h * 2)
    cam.position.set(-7, h * 0.89, 3 + h * 0.455)
    cam.lookAt(-7, 0, 5)
    world.scene.fog.near = h * 1.18
    world.scene.fog.far = h * 1.68
    cam.setViewOffset(fw, fh, 0, 0, fw, fh)
    cam.updateMatrixWorld()
    if (!atlas) {
      const proj = new T.Vector3(x, 1, z).project(cam)
      atlas = { x: ((proj.x + 1) * fw) / 2 - W / 2, y: ((1 - proj.y) * fh) / 2 - H / 2 }
    }
    atlas.x = T.MathUtils.clamp(atlas.x, 0, fw - W)
    atlas.y = T.MathUtils.clamp(atlas.y, 0, fh - H)
    cam.setViewOffset(fw, fh, atlas.x, atlas.y, W, H)
  } else {
    const a = topic || quiz ? 0.13 : angle + 0.13,
      dist = (topic ? 9.5 : quiz ? 11.42 : 13.55) * fit * scale + lift * 11
    const alpha = (topic ? 0.27 : quiz ? 0.345 : 0.565 + elevation) + lift * 0.4
    const aimZ = z - (topic ? 0.25 : quiz ? 1.35 : 0.67 * Math.cos(a)),
      aimY = topic ? 0.62 : quiz ? 0.52 : 1.02
    const off = wide ? (W / H) * dist * (quiz ? 0.037 : 0.078) : 0
    cam.position.set(
      x + off + dist * Math.cos(alpha) * Math.sin(a),
      aimY + dist * Math.sin(alpha),
      aimZ + dist * Math.cos(alpha) * Math.cos(a),
    )
    cam.lookAt(x + off, aimY, aimZ)
    world.scene.fog.near = dist * 1.12
    world.scene.fog.far = dist + 39
  }
  cam.updateProjectionMatrix()
  cam.updateMatrixWorld()
  world.cut(view ? Infinity : z, x, cam)
  if (dirty || !view || walking) labels(x, z)
  paintStreet(t)
  world.air?.update(t, foot, view)
  renderer.render(world.scene, cam)
  if (quiz) tray.paint(renderer, quiz, t)
  dirty = false
  if ((motion && !view && !inspection && !scanning) || walking || roaming())
    raf = requestAnimationFrame(frame)
}
function wake() {
  if (!host.hidden) {
    dirty = true
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      try {
        draw()
      } catch (e) {
        fallback(e)
      }
    })
  }
}
function arrive(id) {
  const done = walking?.done
  walking = null
  if (game !== session || game?.stage !== 'town') return
  game.pos = id
  if (game.citySpot) game.citySpot = null
  rover = null
  snapCityWalk(game)
  redraw(false)
  done?.()
}
function overview() {
  if (walking) return
  stopFeet()
  searchMode(false)
  hideIntro()
  elevation = 0
  view = view ? 0 : 1
  atlas = null
  angle = 0
  scale = 1
  const el = q('[data-city=view]'),
    name = txt(view ? 'follow' : 'view')
  el.innerHTML = icon(view ? 'pin' : 'map') + name
  el.title = name
  el.setAttribute('aria-label', name)
  q('.cw-message').textContent = view ? txt('tap') : ''
  host.classList.toggle('cw-overview', !!view)
  wake()
}
function go(i, done) {
  if (!VENUES[i] || walking || host.hidden) return
  if (sheet.open) closeSheet()
  stopFeet()
  searchMode(false)
  hideIntro()
  if (i === game.pos && !rover.moved) {
    if (view) overview()
    else gesture()
    done?.()
    return
  }
  if (calm()) {
    arrive(i)
    done?.()
    return
  }
  const path = world.floor.route(rover.p, xy(i))
  if (!path) return notice(localText('No path here'))
  const pos = [0]
  for (let j = 1; j < path.length; j++)
    pos.push(pos[j - 1] + Math.hypot(path[j][0] - path[j - 1][0], path[j][1] - path[j - 1][1]))
  const total = pos.at(-1)
  if (total < 0.06) return jumpTo(i, done)
  if (view) overview()
  if (topic) endChat()
  walking = { id: i, path, pos, total, done, time: clock(), duration: Math.min(3.65, 0.78 + total * 0.035) }
  host.classList.add('cw-moving')
  angle = 0
  scale = 1
  q('.cw-message').textContent = '→  ' + PLACES[VENUES[i]][1]
  wake()
}
function directory3() {
  const cards = VENUES.map(
    (id, i) => `<button data-city="stop-${i}" class="${game.pos === i ? 'current' : ''}">
  <img data-art="${seasonalArt(game, PLACES[id][2])}" alt=""><span><b lang="pl">${PLACES[id][1]}</b><small>${PLACES[id][0]}</small></span></button>`,
  ).join('')
  modal(txt('map'), `${todayDirectory(game)}<p>${txt('tap')}</p><div class="cw-places">${cards}</div>`)
}
let gestureIndex = 0
function gesture() {
  const actions = ['wave', 'bow', 'dance', 'laugh', 'think', 'clap', 'photo', 'pose']
  cast[0].anim = actions[gestureIndex++ % actions.length]
  cast[0].start = clock()
  cast[1].anim = cast[0].anim === 'photo' ? 'pose' : cast[0].anim
  cast[1].start = clock() + 0.25
  wake()
}
function sayMaybe(id, line) {
  if (!prefs.muted && prefs.autoplay && AUDIO[id + '|' + pl(line)]) say(id, line, false, true)
}
function chatNow() {
  if (walking || host.hidden) return
  if (view) overview()
  angle = 0
  scale = 1
  stopFeet()
  searchMode(false)
  hideIntro()
  topic = chatter(passer).entry
  cast[1].anim = 'think'
  cast[1].start = clock()
  displayChat(null)
  sayMaybe(passer, topic.question)
}
function displayChat(i) {
  const picked = i !== null,
    line = picked ? topic.answers[i][1] : topic.question
  const choice = (
    ans,
    j,
  ) => `<div class="cw-answer"><div><b lang="pl">${sentence(game.me, ans)}</b><small>${localText(en(ans))}</small></div>
  ${speakBtn(game.me, ans)}${ctl('reply-' + j, icon('arrow'), pl(ans), 'cw-choice')}</div>`
  const who = CITIZENS[passer]
  const card = q('.cw-chat') || document.createElement('div')
  card.className = 'cw-chat'
  card.innerHTML = `<div class="cw-who"><b>${who.name}</b> <span>${txt('practice')}</span><button class="cw-plans" data-do="life-person" data-id="${passer}">${icon(cityDateReady(game, passer) ? 'heart' : 'calendar')}${localText('Plans')}</button>${ctl('done', icon('close'), txt('close'))}</div>
  <div class="cw-reply"><div><b lang="pl">${sentence(passer, line)}</b><small>${localText(en(line))}</small></div>${speakBtn(passer, line)}</div>
  ${!picked ? topic.answers.map(([ans], j) => choice(ans, j)).join('') : ``}`
  if (picked)
    card.innerHTML += `<div class="cw-last">${ctl('chat', txt('again'), txt('again'))}${ctl('done', txt('close'), txt('close'), 'cw-choice')}</div>`
  host.appendChild(card)
  host.classList.add('cw-talking')
  card.querySelector('button').focus({ preventScroll: true })
  wake()
}
function endChat() {
  hush()
  topic = null
  q('.cw-chat')?.remove()
  host.classList.remove('cw-talking')
  q('.cw-talk')?.focus({ preventScroll: true })
  wake()
}
function respond(n) {
  if (!topic || !topic.answers[n]) return
  const reply = topic.answers[n][1]
  if (rememberStreet(game, passer, topic.key, n)) storeGame()
  cast[0].anim = n ? 'wave' : 'bow'
  cast[0].start = clock()
  cast[1].anim = n ? 'laugh' : 'clap'
  cast[1].start = clock() + 0.3
  displayChat(n)
  sayMaybe(passer, reply)
}

function renderProduct(key, n) {
  const word = JOBS[key].stock[n][0]
  if (!stockArtCache.has(word)) {
    const f = buildThing(word, CITY_STOCK)
    const { w, h, d } = f.size,
      len = Math.max(w, d, h)
    const scene = new T.Scene()
    lightScene(scene)
    const cam = new T.PerspectiveCamera(20, 1, 0.1, 10)
    const material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
    const mesh = new T.Mesh(f.geometry, material)
    mesh.position.set(0, -h / (2 * len), 0)
    mesh.scale.setScalar(1 / len)
    scene.add(mesh)
    cam.position.set(0.84, 1.58, 3.8)
    cam.lookAt(0, 0, 0)
    renderer.setPixelRatio(1)
    renderer.setSize(300, 300, false)
    renderer.render(scene, cam)
    stockArtCache.set(word, renderer.domElement.toDataURL('image/webp', 0.94))
    material.dispose()
  }
  return stockArtCache.get(word)
}
function shiftImages() {
  if (!live || failed) return
  init()
  for (const img of app.querySelectorAll('.stockArt img,.labelProduct img')) {
    const match = img.dataset.art.match(/^stock-([a-z]+)(\d)$/)
    if (!match) continue
    img.src = renderProduct(match[1], +match[2])
    img.dataset.cwProduct = 'true'
  }
}
function hide() {
  cancelAnimationFrame(raf)
  stopFeet(false)
  rover = null
  scanning = false
  inspection = null
  host.hidden = true
  host.className = ''
  host.replaceChildren()
  document.body.classList.remove('in-walk')
  app.inert = false
  quiz = null
  topic = null
  walking = null
}
function fallback(error) {
  console.warn('Using painted Warsaw.', String(error))
  failed = true
  releaseRoom()
  graphicsUnavailable()
  live = false
  hide()
  for (const img of app.querySelectorAll('[data-cw-product]')) img.src = ASSETS[img.dataset.art]
  if (game?.stage === 'town') centreMap(game.pos)
}
function refresh(enabled) {
  live = enabled
  hide()
  if (!enabled || failed) return false
  try {
    if (game?.stage === 'town') setupMap()
    if (game?.stage === 'work') shiftImages()
    return !failed
  } catch (error) {
    fallback(error)
    return false
  }
}
function syncSound() {
  const el = q('[data-city=sound]')
  if (el) {
    el.innerHTML = icon(prefs.muted ? 'muted' : 'sound')
    el.title = localText(prefs.muted ? 'Sound on' : 'Mute sound')
    el.setAttribute('aria-label', el.title)
  }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-do]') && !host.hidden) syncSound()
})
function action(cmd) {
  if (cmd === 'ride-end') return finishRide()
  if (host.hidden || walking || !game || game.stage !== 'town') return
  if (cmd.startsWith('lead-')) return leadTo(world.sights[+cmd.slice(5)])
  if (
    ['radar', 'scan', 'book', 'close-card', 'end-hunt', 'ride'].includes(cmd) ||
    /^(ride|look|door|talk)-/.test(cmd)
  )
    return enterStreetSight(cmd)
  if (cmd.startsWith('stop-')) return go(Number(cmd.slice(5)))
  if (cmd.startsWith('find-')) return pickWord(Number(cmd.slice(5)))
  if (cmd.startsWith('reply-')) return respond(Number(cmd.slice(6)))
  switch (cmd) {
    case 'sound':
      toggleMute(!prefs.muted)
      syncSound()
      break
    case 'practice':
      beginFind()
      break
    case 'close-find':
      stopFind()
      break
    case 'next-word':
      nextWord()
      break
    case 'view':
      overview()
      break
    case 'prev':
    case 'next':
      go(ordered[(ordered.indexOf(game.pos) + (cmd === 'next' ? 1 : 15)) % 16])
      break
    case 'flat':
      setCityView(false)
      break
    case 'places':
      directory3()
      break
    case 'switch':
      switchHome()
      break
    case 'chat':
      chatNow()
      break
    case 'done':
      endChat()
      break
    case 'enter':
      if (!host.hidden) travelFromFeet()
      break
  }
}
document.addEventListener(
  'click',
  (e) => {
    const hit = e.target.closest('[data-city]')
    if (!hit || hit.disabled || !hit.isConnected) return
    e.preventDefault()
    e.stopPropagation()
    try {
      action(hit.dataset.city)
    } catch (error) {
      fallback(error)
    }
  },
  true,
)
document.addEventListener(
  'keydown',
  (e) => {
    if (
      host.hidden ||
      sheet.open ||
      lookup.open ||
      voiceLab.open ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.matches('input,select,textarea')
    )
      return
    const k = e.key.toLowerCase(),
      dirs = {
        arrowup: [0, -1],
        w: [0, -1],
        arrowdown: [0, 1],
        s: [0, 1],
        arrowleft: [-1, 0],
        a: [-1, 0],
        arrowright: [1, 0],
        d: [1, 0],
      }
    if (quiz && ['1', '2', '3'].includes(k)) {
      e.preventDefault()
      e.stopPropagation()
      if (!e.repeat) pickWord(+k - 1)
      return
    }
    if (k === 'escape' && (inspection || scanning || rover?.walkTo || hunt) && !topic && !quiz && !view) {
      e.preventDefault()
      e.stopPropagation()
      if (inspection) closeInspection()
      else if (scanning) searchMode(false)
      else if (rover.walkTo) {
        stopFeet()
        wake()
      } else {
        hunt = null
        setQuest()
        wake()
      }
      return
    }
    if (!e.repeat && !view && !topic && !quiz && !inspection && !walking && ['f', 'i'].includes(k)) {
      e.preventDefault()
      e.stopPropagation()
      if (k === 'i') action('scan')
      else {
        const person = nearby.find((n) => n.distance <= 6.9)
        if (person) talkTo(person)
      }
      return
    }
    if (k === 'escape' && (view || topic || quiz)) {
      e.stopPropagation()
      e.preventDefault()
      if (quiz) stopFind()
      else if (topic) endChat()
      else overview()
      return
    }
    if (dirs[k] || k === 'e' || (k === 'enter' && !e.target.closest('button,[data-word]'))) {
      e.stopPropagation()
      e.preventDefault()
      if (topic || quiz || walking || inspection || e.repeat) return
      if (dirs[k] && view) go(directionFrom(game.pos, ...dirs[k]))
      else if (dirs[k]) steerKey(k, dirs[k])
      else action('enter')
    }
  },
  true,
)
for (const dialog of [sheet, lookup, voiceLab]) dialog.addEventListener('close', wake)
window.addEventListener('resize', () => {
  if (!host.hidden) {
    resize()
    atlas = null
    wake()
  }
})
document.addEventListener('visibilitychange', wake)
window.warsawWalk = {
  refresh,
  go,
  visible: () => !host.hidden,
  talkingTo: () => (topic ? passer : null),
  byDoor: (i) => !rover || (!walking && cityDist(rover.p, xy(i)) <= 2.72),
  ride(from, to, done) {
    const start = railTimetable.find((s) => s.key === from),
      i = railTimetable.findIndex((s) => s.key === to)
    if (!start || i < 0 || !inCity() || !byDoor(game, from)) return
    boardingStop = start.s
    boardLine(i, done)
  },
  find() {
    if (!host.hidden && !walking && !quiz) beginFind()
  },
  seek,
  room: mountRoom,
  leaveRoom: releaseRoom,
}

function beginFind() {
  if (view) overview()
  if (topic) endChat()
  stopFeet()
  searchMode(false)
  hideIntro()
  tray ??= counter()
  quiz = { deck: streetDeck(game, VENUES[game.pos], Math.floor(Math.random() * 1e8)), i: -1 }
  scale = 1
  angle = 0
  host.classList.add('cw-finding')
  nextWord()
}
function nextWord() {
  if (!quiz) return
  const a = quiz
  if (a.i !== -1 && a.selected == null) return
  if (++a.i === a.deck.length) {
    stopFind()
    return
  }
  a.target = a.deck[a.i]
  a.wrong = []
  a.selected = null
  const seed = Math.floor(Math.random() * 1e8)
  a.items = streetOptions(a.deck, a.i, seed)
  tray.set(a.items)
  findPanel()
  sayMaybe('word', a.target)
}
function stopFind() {
  quiz = null
  hush()
  q('.cw-find')?.remove()
  host.classList.remove('cw-finding')
  q('[data-city=practice]')?.focus({ preventScroll: true })
  wake()
}
function pickWord(n) {
  if (!quiz || quiz.selected != null || quiz.wrong.includes(n) || !quiz.items[n]) return
  const a = quiz,
    right = a.items[n] === a.target
  markStreetWord(game, VENUES[game.pos], a.target, right, !!a.wrong.length)
  storeGame()
  if (right) a.selected = n
  else a.wrong.push(n)
  cast[1].anim = right ? 'clap' : 'think'
  cast[1].start = clock()
  cast[0].anim = right ? 'wave' : 'think'
  cast[0].start = clock()
  sayMaybe('word', a.items[n])
  findPanel()
}
function findPanel() {
  const a = quiz,
    ok = a.selected != null,
    complete = a.i + 1 === a.deck.length
  const last = ok ? a.target : a.items[a.wrong.at(-1)]
  const control = q('.cw-find') || document.createElement('div')
  control.className = 'cw-find'
  const word = (w) => `<span lang="pl">${words(w)}</span>`
  control.innerHTML = `<div class="cw-q">
 <div><small>${txt('find')}  ·  ${a.i + 1} / ${a.deck.length}</small><b>${word(a.target)}</b></div>
 ${wordAudio(a.target)}${wordAudio(a.target, true)}${ctl('close-find', icon('close'), txt('close'))}</div>
 ${a.items.map((w, i) => `<button class="cw-object" data-city="find-${i}" aria-label="${i + 1} · ${localText(DICT[w][1])}" ${ok || a.wrong.includes(i) ? 'disabled' : ''}><span>${ok || a.wrong.includes(i) ? w : i + 1}</span></button>`).join('')}
 <div class="cw-answerline" aria-live="polite">
 <div>${last ? `<small>${ok ? txt('good') : txt('retry')}</small>${word(last)} · ${localText(DICT[last][1])}` : `<small>${txt('practice')}</small>${txt('tip')}`}</div>
 ${ok ? ctl('next-word', txt(complete ? 'done' : 'nextWord') + icon('next'), txt(complete ? 'done' : 'nextWord'), 'cw-choice') : ''}
 </div>`
  host.appendChild(control)
  if (ok) q('[data-city=next-word]').focus({ preventScroll: true })
  wake()
}

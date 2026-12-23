// Dioramas share the street renderer. The underlying scene and its daily encounter stay paused.
// Geometry owned by the room is disposed on close. buildThing owns its reusable word geometry.
let roomStage = null
const modelOf = {
  pot: 'dzbanek',
  plant: 'kwiat doniczkowy',
  lamp: 'lampka nocna',
  vinyl: 'gramofon',
  chair: 'fotel',
  table: 'stolik kawowy',
}
const homeMarks = [
  [-2.85, -1.85],
  [0, -2.14],
  [2.85, -1.85],
  [-3.29, 1.04],
  [3.29, 1.04],
  [0, 2.38],
]
const dateMarks = [
  [-2.68, -1.03],
  [0, -1.46],
  [2.68, -1.03],
]
function venueSet(a, scene, solid) {
  const { place: p, g } = a,
    s = quarter(g),
    rnd = seeded(203 + VENUES.indexOf(p)),
    season = seasonOf([3, 6, 9, 0][s])
  const k = new Kit(),
    outside = ['river', 'street', 'park', 'tram'].includes(p)
  const wall = {
    home: '#87aaa0',
    cafe: '#e3ae82',
    bakery: '#f6c880',
    market: '#98b55e',
    cinema: '#833c52',
    bistro: '#53756a',
    florist: '#e2a8b7',
    gym: '#537891',
    pool: '#86cdc2',
    library: '#906247',
    hall: '#a4c7b1',
    shop: '#c47d7e',
  }[p]
  const ivory = '#fff2ca',
    ruby = '#9d3e4f',
    pine = '#306966',
    gold = '#e4a048',
    teal = '#387984'
  const floor = p === 'pool' ? '#9ddcdf' : outside ? '#e1c59c' : '#d18b5f'
  const dusk = g.stage === 'evening' || cityHour(g) >= 2
  scene.background = new T.Color(dusk ? '#585f91' : ['#a1e2ec', '#8cdce9', '#ffc990', '#c8dcec'][s])
  const box = (...args) => k.box(...args)
  const plant = (x, z, r = 1) => {
    k.at(
      x,
      0,
      z,
      0,
      () => {
        k.cyl(0, 0, 0, 0.24, 0.34, 0.49, '#ae513b')
        k.cyl(0, 0.41, 0, 0.36, 0.36, 0.09, ivory)
        for (let j = 0; j < 7; j++) {
          const theta = (2 * PI * j) / 7
          k.ball(
            Math.sin(theta) * 0.22,
            0.84 + 0.15 * Math.sin(j),
            Math.cos(theta) * 0.22,
            0.27,
            j % 2 ? '#55835d' : '#3e8b6c',
            { ky: 2.1, rz: -Math.sin(theta) * 0.62, rx: Math.cos(theta) * 0.45 },
          )
        }
      },
      r,
    )
  }
  function skyline(z, y = 0) {
    for (let i = -9; i <= 9; i++) {
      const x = i * 1.28,
        h = 0.8 + rnd() * 2.9,
        c = ['#cb7073', '#e6ac72', '#e7c89f', '#7d9eae'][Math.abs(i) % 4]
      box(x, y, z, 1.29, h, 0.8, c)
      k.roof(x, y + h, z, 1.38, 0.67, 0.91, i % 3 ? tile : jade)
      for (let l = 0; l < h - 0.4; l += 0.55)
        for (const d of [-0.32, 0.32])
          box(x + d, y + 0.14 + l, z + 0.41, 0.22, 0.33, 0.06, dusk ? '#ffdc84' : '#547383')
    }
    for (let i = 0; i < 4; i++) box(0.8, 2 + y + i * 0.86, z, 1.68 - i * 0.36, 1, 0.95, ivory)
    k.cone(0.8, 5.55 + y, z, 0.2, 1.4, jade)
    k.ball(-3.2, 5 + y, z, 0.73, dusk ? '#fff5bf' : '#ffce79')
  }
  // Individually coloured boards, or a tiled terrace.
  box(0, -0.4, 0, 15, 0.36, 11, floor)
  if (outside || p === 'pool') {
    for (let x = -8; x <= 8; x++)
      for (let z = -6; z <= 5; z++)
        box(
          x * 0.89 + (z % 2) * 0.445,
          -0.05,
          z * 0.85,
          0.875,
          0.062,
          0.836,
          p === 'pool' ? (x % 2 === 0 ? '#c5edef' : floor) : rnd() < 0.5 ? '#ecd6b6' : floor,
        )
  } else {
    for (let i = -12; i <= 12; i++)
      for (let j = -2; j < 2; j++)
        box(
          i * 0.52,
          -0.05,
          j * 3.25 + 1.6 - 0.42 * (i % 3),
          0.512,
          0.062,
          3.235,
          ['#dd9c6d', floor, '#e1ac7d'][Math.floor(rnd() * 3)],
        )
  }
  if (outside) {
    const grass = ['#93b961', '#79af61', '#d8a268', '#dfedf6'][s]
    skyline(-10)
    if (p === 'river') {
      box(0, -0.57, -7, 26, 0.36, 7, '#40b6bf')
      for (let i = 0; i < 55; i++)
        box((rnd() - 0.5) * 18, -0.21, -4 - rnd() * 5, 0.22 + rnd() * 0.85, 0.02, 0.08, '#a8f3e4')
      for (let i = -7; i <= 7; i++) {
        box(i * 0.86, 0, -3.36, 0.06, 0.85, 0.05, ink)
        box(i * 0.86, 0.8, -3.36, 0.9, 0.085, 0.09, ink)
      }
      box(0, 0.1, -7.55, 20, 0.32, 0.6, ivory)
      for (const x of [-3.6, 3.6]) {
        box(x, -0.5, -7.55, 0.17, 3.8, 0.24, ivory)
        for (let i = -4; i <= 4; i++)
          if (i)
            k.at(x + 0.42 * i, 1.78, -7.55, 0, () =>
              box(0, 0, 0, 0.043, Math.hypot(2.84, 0.84 * i), 0.04, ivory, {
                y: 0,
                rz: Math.atan2(0.84 * i, 2.84),
              }),
            )
      }
    } else if (p === 'tram') {
      for (const z of [-3.54, -4.76]) box(0, 0.032, z, 22, 0.036, 0.1, ink)
      k.at(-1, 0.11, -4.8, 0, () => tram(k), 0.92)
      for (const x of [-3.6, 3.6]) box(x, 0, -3, 0.12, 3, 0.12, ink)
      box(0, 2.9, -3, 8.2, 0.18, 1.2, ruby)
    } else if (p === 'street') {
      k.at(0, 0, -6, 0, () => castle(k), 0.82)
      for (const x of [-5, 5]) k.at(x, 0, -5, 0, () => shop(k, x < 0 ? 'bistro' : 'bakery', rnd), 0.8)
    } else {
      box(0, -0.2, -6.8, 20, 0.34, 7, grass)
      bench(k, -2.63, -3.16, 0.2)
      bench(k, 2.9, -3.14, -0.12)
      for (let i = -5; i <= 5; i++)
        k.at(i * 1.7, 0, -5 - rnd(), 0, () => tree(k, i % 3 ? 'linden' : 'fir', 1.25, season, rnd))
      for (let i = 0; i < 90; i++) k.ball((rnd() - 0.5) * 14, 0.21, -3.8 - rnd(), 0.095, i % 2 ? ruby : ivory)
    }
    for (const side of [-1, 1]) {
      lampPost(k, side * 3.92, -2.1)
      k.at(side * 4.85, 0, -0.4, 0, () => tree(k, 'linden', 1.22, season, rnd))
    }
  } else {
    skyline(-8, -0.4)
    for (const side of [-1, 1]) {
      box(side * 4.91, 0, -3.7, 4.52, 6, 0.22, wall)
      box(side * 5.45, 0, -0.7, 0.22, 5.5, 6.1, wall)
      box(side * 5.28, 0, -0.7, 0.08, 0.28, 6.1, wood)
      plant(4.29 * side, -2.33, 1.36)
    }
    box(0, 0, -3.7, 10.8, 0.82, 0.22, wall)
    box(0, 3.68, -3.7, 10.8, 2.36, 0.22, wall)
    for (const x of [-2.7, -1.35, 0, 1.35, 2.7]) box(x, 0.8, -3.58, 0.086, 3, 0.19, ivory)
    for (const y of [0.72, 2.94, 3.62]) box(0, y, -3.58, 5.68, 0.125, 0.23, ivory)
    box(0, 0, -3.52, 10.8, 0.18, 0.12, wood)
    if (p === 'home') {
      for (const side of [-1, 1]) {
        for (let i = 0; i < 5; i++)
          box(
            (2.46 + i * 0.124) * side,
            0.11,
            -3.26 + (i % 2) * 0.05,
            0.15,
            3.72,
            0.13,
            i % 2 ? ruby : '#c66365',
          )
        box(side * 3.94, 1.43, -3.48, 1.16, 1.43, 0.12, wood)
        box(side * 3.94, 1.54, -3.4, 0.95, 1.2, 0.06, ivory)
        box(side * 3.94, 1.65, -3.35, 0.76, 0.98, 0.04, side > 0 ? teal : '#e58667')
        k.ball(side * 3.93, 2.22, -3.31, 0.2, '#ffcb7c', { kz: 0.15 })
      }
      box(0, 0.02, 0.32, 5.6, 0.02, 3.92, ruby)
      box(0, 0.04, 0.32, 5.4, 0.014, 3.73, '#ffd688')
      box(0, 0.054, 0.32, 5.21, 0.012, 3.56, '#ac4453')
      for (let i = -5; i <= 5; i++)
        for (const z of [-1.22, 1.86]) box(0.45 * i, 0.068, z, 0.105, 0.008, 0.105, '#ffd584', { ry: PI / 4 })
    } else if (p === 'cinema') {
      box(0, 0.58, -3.3, 6.23, 3.54, 0.18, ink)
      box(0, 0.7, -3.19, 6, 3.28, 0.13, '#fff2cd')
      for (let i = 0; i < 8; i++) {
        const x = i * 0.87 - 3
        box(x, 0.1, -2.43, 0.77, 1.12, 0.33, ruby)
        box(x, 0.45, -2.27, 0.77, 0.24, 0.66, '#bd4451')
      }
      k.ball(0, 2.35, -3.05, 0.94, ruby, { kz: 0.08 })
      k.cyl(0, 0, 0, 0.45, 0.45, 0.1, ivory, { y: 2.35, z: -2.94, rx: PI / 2, seg: 3 })
    } else if (p === 'library' || p === 'shop') {
      for (const x of [-3.85, 3.85]) {
        box(x, 0, -3.21, 2.58, 3.74, 0.72, wood)
        for (let i = 0; i < 5; i++) {
          box(x, 0.24 + i * 0.67, -2.83, 2.55, 0.08, 0.42, '#724334')
          for (let j = 0; j < 10; j++)
            box(
              x + (j - 4.5) * 0.24,
              0.32 + i * 0.67,
              -2.84,
              0.21,
              0.33 + rnd() * 0.25,
              0.27,
              [teal, ivory, ruby, gold][Math.floor(rnd() * 4)],
            )
        }
      }
      if (p === 'shop')
        for (const [i, w] of ['szalik', 'płaszcz', 'okulary'].entries())
          k.at((i - 1) * 1.32, 1.54, -3.1, 0, () => drawShape(k, CITY_STOCK[w], CITY_STOCK), 0.94)
    } else if (p === 'gym') {
      for (let j = 0; j < 2; j++)
        for (const x of [-3.76, 3.76]) {
          const y = 0.65 + j * 0.72
          box(x, y, -3.06, 2.15, 0.095, 0.15, ink)
          for (const z of [-0.74, 0.74])
            k.cyl(0, 0, 0, 0.34, 0.34, 0.23, j ? ruby : jade, { y, x: x + z, z: -3.06, rz: PI / 2, seg: 16 })
        }
      for (let i = -1; i <= 1; i++) box(i * 2.83, 0.014, 0.1, 1.37, 0.024, 3.82, i ? teal : '#bc6b6b')
    } else if (p === 'pool') {
      box(0, 0.032, -2.61, 8.25, 0.04, 1.59, '#3ab8d6')
      for (let i = -20; i <= 20; i++) k.ball(i * 0.2, 0.069, -2.6, 0.092, i % 4 ? ivory : ruby)
      for (const x of [-3.9, -3.34]) k.cyl(x, 0.04, -1.94, 0.04, 0.04, 0.92, ink)
    } else if (p === 'hall' || p === 'florist') {
      for (let i = -6; i <= 6; i++) {
        plant(i * 0.71, -2.9, 1 + rnd())
        for (let j = 0; j < 4; j++)
          k.ball(i * 0.71 + j * 0.09, 1.4 + rnd(), -2.37, 0.156, [ruby, ivory, gold, '#e899a7'][j])
      }
      if (p === 'hall') for (const x of [-2.44, 2.44]) k.cyl(x, 0, -3.18, 0.19, 0.15, 4.45, ivory)
    } else {
      const accent = { bistro: pine, market: gold, cafe: ruby, bakery: '#c27838' }[p] || ruby
      awning(k, 0, 3.04, -3.0, 8.4, 1.0, ivory, accent)
      box(0, 0, -2.87, 7.88, 1.02, 1.0, accent)
      box(0, 1.02, -2.87, 8.12, 0.115, 1.12, ivory)
      for (let i = 0; i < 11; i++)
        k.at(
          (i - 5) * 0.67,
          1.14,
          -2.86,
          0.24,
          () => drawShape(k, CITY_STOCK[pools[p][i % pools[p].length]], CITY_STOCK),
          0.47,
        )
    }
    for (const x of [-2.56, 0, 2.56]) {
      k.cyl(x, 3.09, -1.4, 0.016, 0.018, 2.41, ink)
      k.ball(x, 3.08, -1.4, 0.155, '#ffe9a8')
      k.cyl(x, 3.06, -1.4, 0.38, 0.16, 0.28, gold, { seg: 18 })
    }
  }
  if (!a.home)
    for (const [x, z] of dateMarks) {
      k.cyl(x, 0.025, z, 0.69, 0.65, 0.1, wood, { seg: 32 })
      k.cyl(x, 0.125, z, 0.56, 0.58, 0.35, jade, { seg: 32 })
      k.cyl(x, 0.475, z, 0.72, 0.72, 0.09, gold, { seg: 32 })
      k.cyl(x, 0.565, z, 0.69, 0.69, 0.047, ivory, { seg: 32 })
    }
  const mesh = k.mesh(solid)
  scene.add(mesh)
  return mesh
}

function releaseRoom() {
  const previous = roomStage
  if (!previous) return
  roomStage = null
  previous.destroy()
  if (!host.hidden) {
    host.prepend(renderer.domElement)
    resize()
    wake()
  }
}
sheet.addEventListener('close', () => {
  if (!sheet.open) releaseRoom()
})
function mountRoom(a) {
  releaseRoom()
  try {
    init()
    return buildInterior(a)
  } catch (error) {
    fallback(error)
    return null
  }
}
function buildInterior(a) {
  const element = a.root.querySelector('.cityWindow')
  const surface = renderer.domElement
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.05, 95)
  const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  lightScene(scene)
  const structure = venueSet(a, scene, solid)
  const party = [a.g.me, a.id].filter(Boolean).map((id, i) => {
    const hero = actor(id, true)
    hero.body.scale.setScalar(0.81)
    hero.parent.position.set(i ? 0.91 : a.id ? -0.91 : 0, 0.085, i ? 0.46 : 0.68)
    hero.direction = i ? -0.3 : 0.24
    scene.add(hero.parent)
    return hero
  })
  const spots = a.home ? homeMarks : dateMarks
  const collection = new T.Group()
  scene.add(collection)
  let frame = 0,
    last = 0,
    dirty = true,
    items = [],
    itemKey = '',
    stageW = 0,
    stageH = 0
  const pointerRay = new T.Raycaster()
  const controller = new AbortController(),
    signals = { signal: controller.signal }
  const board = { update, visit, gesture, destroy }
  roomStage = board
  cancelAnimationFrame(raf)
  element.insertBefore(surface, element.querySelector('.cityPins'))
  element.classList.add('rendered')
  function props() {
    const choices = roomPins(a)
    const key = choices.map((v) => v.key + !!v.placed).join()
    if (itemKey === key) return
    itemKey = key
    collection.clear()
    items = []
    for (const choice of choices) {
      const { slot: i, key } = choice
      const [x, z] = spots[i]
      if (a.home && !choice.placed) continue
      const object = buildThing(a.home ? modelOf[key] : key, CITY_STOCK)
      const holder = new T.Group(),
        model = new T.Mesh(object.geometry, solid)
      const { w, h, d } = object.size
      const limit = a.home
        ? { pot: 0.84, chair: 1.55, plant: 1.67, lamp: 1.11, vinyl: 1.14, table: 1.79 }[key]
        : 1.21
      const scale = limit / Math.max(w, h, d)
      model.scale.setScalar(scale)
      model.rotation.y = -x * 0.112 + 0.065
      holder.position.set(x, a.home ? 0.084 : 0.618, z)
      holder.add(model)
      const blob = shadow.clone()
      blob.scale.setScalar(0.83 * limit)
      blob.rotation.x = -PI / 2
      blob.position.y = 0.008
      holder.add(blob)
      collection.add(holder)
      items[i] = { holder, model, h: h * scale }
    }
  }
  function size() {
    const w = element.clientWidth,
      h = element.clientHeight
    if (!w || !h || (w === stageW && h === stageH)) return
    stageW = w
    stageH = h
    renderer.setPixelRatio(Math.min(1.75, devicePixelRatio))
    renderer.setSize(w, h, false)
    renderer.setViewport(0, 0, w, h)
    camera.aspect = w / h
    const dist = Math.max(9.56, 14.95 / camera.aspect)
    const lift = a.home ? 0.462 : 0.338
    camera.position.set(0.03, 1.04 + dist * Math.sin(lift), dist * Math.cos(lift) - 0.1)
    camera.lookAt(0, 1.03, -0.12)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    dirty = true
  }
  function markers() {
    for (const el of element.querySelectorAll('.cityPin')) {
      const i = +el.dataset.id,
        [x, z] = spots[i],
        obj = items[i]
      const y = obj ? obj.h + obj.holder.position.y + 0.32 : 0.21
      const v = new T.Vector3(x, y, z).project(camera)
      putLabel(
        el,
        Math.max(21, Math.min(stageW - 21, ((v.x + 1) * stageW) / 2)),
        Math.max(21, Math.min(stageH - 21, ((1 - v.y) * stageH) / 2)),
      )
    }
  }
  function tick() {
    frame = 0
    if (roomStage !== board || !roomIsCurrent(a) || document.hidden || lookup.open || voiceLab.open) return
    try {
      const motion = !calm(),
        now = clock(),
        dt = Math.min(0.09, now - last),
        t = motion ? now : 0
      if (!dirty && dt < 1 / 29) {
        frame = requestAnimationFrame(tick)
        return
      }
      last = now
      if (dirty) {
        size()
        markers()
      }
      for (const [i, character] of party.entries()) {
        const target = character.target,
          here = character.parent.position
        const dx = target ? target.x - here.x : 0,
          dz = target ? target.z - here.z : 0
        const length = Math.hypot(dx, dz),
          step = motion ? dt * 4.4 : Infinity
        const moving = length > step
        if (moving) {
          here.x += (dx * step) / length
          here.z += (dz * step) / length
        } else if (target) {
          here.x = target.x
          here.z = target.z
          character.target = null
          character.anim = target.anim
          character.start = now + 0.15 * i
        }
        pose3(character, dt, t, moving ? Math.atan2(dx, dz) : character.direction, moving)
      }
      if (!a.home)
        items.forEach(({ model }, i) => {
          model.rotation.y = -spots[i][0] * 0.15 + 0.09 + Math.sin(t * 1.6 + i) * 0.15
          model.position.y = a.found.includes(a.items[i]) ? 0.1 : 0.02
        })
      renderer.render(scene, camera)
      dirty = false
      if (motion) frame = requestAnimationFrame(tick)
    } catch (error) {
      fallback(error)
    }
  }
  function wakeBoard() {
    if (roomStage !== board) return
    dirty = true
    if (!frame) frame = requestAnimationFrame(tick)
  }
  function update() {
    if (roomStage !== board) return
    props()
    wakeBoard()
  }
  function gesture(anim) {
    for (const [i, hero] of party.entries()) {
      hero.anim = anim
      hero.start = clock() + 0.15 * i
      if (hero.target) hero.target.anim = anim
    }
    wakeBoard()
  }
  function approachSpot(x, z, anim = 'wave') {
    const sign = x >= 0 ? -1 : 1
    for (const [i, hero] of party.entries()) {
      const wide = a.home ? 2.16 : 3.37
      const u = T.MathUtils.clamp(x + i * sign * 1.46, -wide, wide)
      const v = T.MathUtils.clamp(z - 0.09 * i, a.home ? -0.68 : 0.13, a.home ? 1.46 : 2.69)
      hero.target = { x: u, z: v, anim }
      hero.direction = (i ? -1 : 1) * sign * 0.26
    }
    wakeBoard()
  }
  function visit(i, ok) {
    const [x, z] = spots[i]
    approachSpot(x, z + (z > 1.3 ? -1 : 1.18), ok ? 'clap' : 'think')
  }
  surface.addEventListener(
    'click',
    (e) => {
      if (roomStage !== board || !roomIsCurrent(a)) return
      const r = surface.getBoundingClientRect()
      pointerRay.setFromCamera(
        { x: (2 * (e.clientX - r.left)) / r.width - 1, y: 1 - (2 * (e.clientY - r.top)) / r.height },
        camera,
      )
      const hit = pointerRay.intersectObject(collection, true)[0]
      if (hit) {
        const index = items.findIndex((v) => v?.holder === hit.object.parent)
        const pin = element.querySelector('[data-do="city-target"][data-id="' + index + '"]')
        if (pin) {
          pin.click()
          return
        }
      }
      const { origin, direction } = pointerRay.ray
      if (direction.y < -0.01) {
        const d = -origin.y / direction.y
        approachSpot(origin.x + direction.x * d, origin.z + direction.z * d)
      }
    },
    signals,
  )
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        roomStage !== board ||
        !roomIsCurrent(a) ||
        lookup.open ||
        voiceLab.open ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.target.matches('input,select,textarea')
      )
        return
      const dir = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        w: [0, -1],
        a: [-1, 0],
        s: [0, 1],
        d: [1, 0],
      }[e.key]
      if (!dir) return
      e.preventDefault()
      e.stopPropagation()
      const pos = party[0].target || party[0].parent.position
      approachSpot(pos.x + 0.48 * dir[0], pos.z + 0.48 * dir[1])
    },
    { ...signals, capture: true },
  )
  const observer = new ResizeObserver(wakeBoard)
  observer.observe(element)
  for (const el of [lookup, voiceLab]) el.addEventListener('close', wakeBoard, signals)
  document.addEventListener('visibilitychange', wakeBoard, signals)
  function destroy() {
    controller.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
    element.classList.remove('rendered')
    element.querySelector('.cityRenderState').hidden = false
    element.querySelector('.cityRenderState').textContent = localText('Illustrated mode')
    for (const pin of element.querySelectorAll('.cityPin')) pin.removeAttribute('style')
    for (const hero of party) releaseActor(hero)
    structure.geometry.dispose()
    solid.dispose()
    scene.clear()
    if (element.contains(surface)) surface.remove()
    a.scene = null
  }
  props()
  size()
  tick()
  return roomStage === board ? board : null
}

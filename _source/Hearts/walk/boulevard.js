// Traffic and the riverside share the same world, clocks and recording IDs as the street lesson.
function buildBoulevard({ scene, solid, kit, put, mark, floor, edges }) {
  const lines3 = [],
    ground = kit(),
    props = kit(),
    fleet = new T.Group(),
    moving = [],
    gulls = [],
    swans = []
  const wheels = ['samochód', 'autobus', 'taksówka', 'ciężarówka', 'motocykl', 'skuter']
  const size = [2.09, 3.54, 2.24, 2.78, 1.67, 1.41]
  const tint = '#606775',
    stripe = '#efe6c8'
  const paint = (x, z, rot, fn) => ground.at(x, 0, z, rot - PI / 2, fn)
  scene.add(fleet)
  // The primary roads are one way. Footpaths cross on white stripes and continue along their own bridges.
  for (const [j, lane] of tracks3.entries()) {
    const rails = j === 3
    for (let i = 1; i < lane.path.length; i++) {
      const a = lane.path[i - 1],
        b = lane.path[i],
        across = Math.sign(a[0] - mid(a[1])) !== Math.sign(b[0] - mid(b[1]))
      if (rails) {
        const wire = kit()
        line(wire, a, b, (L) => wire.box(0, 3.174, 0, L + 0.05, 0.019, 0.016, ink, { snow: 0 }))
        lines3.push({ node: put(wire, false), a, b })
      }
      line(ground, a, b, (L) => {
        const w = rails ? 2.16 : 2.56
        ground.box(
          0,
          across ? -0.16 : -0.055,
          0,
          L + 0.27,
          across ? 0.22 : 0.115,
          w + 0.28,
          across ? jade : '#c1ac9a',
          { snow: 0 },
        )
        ground.box(0, 0.06, 0, L + 0.25, 0.006 + (i % 3) * 0.0004, w, rails ? '#95847a' : tint, { snow: 0 })
        for (const dir of [-1, 1]) {
          if (!rails) ground.box(0, 0.068, dir * (w / 2 - 0.16), L + 0.16, 0.004, 0.046, stripe, { snow: 0 })
          else ground.box(0, 0.077, dir * 0.44, L + 0.18, 0.016, 0.063, '#403d48', { snow: 0 })
          if (across) {
            const zz = dir * (w / 2 + 0.03)
            ground.box(0, 0.1, zz, L, 0.08, 0.105, jade)
            ground.box(0, 0.48, zz, L, 0.064, 0.069, cream)
            const n = Math.ceil(L / 0.82)
            for (let k = 0; k <= n; k++) ground.box((L * k) / n - L / 2, 0.08, zz, 0.063, 0.44, 0.066, jade)
          }
        }
      })
    }
    for (let s = 0.38; s < lane.total; s += rails ? 0.58 : 4.7) {
      const [x, z] = lane.at(s),
        turn = lane.turn(s)
      if (rails) paint(x, z, turn, () => ground.box(0, 0.068, 0, 0.115, 0.008, 1.42, '#66504b', { snow: 0 }))
      else {
        mark('ulica', x, 0.04, z, 1.13)
        if (s % 14 < 4.7)
          paint(x, z, turn, () => {
            ground.box(0, 0.071, 0, 0.64, 0.005, 0.075, stripe, { snow: 0 })
            for (const dir of [-1, 1])
              ground.box(0.19, 0.071, 0.104 * dir, 0.38, 0.005, 0.068, stripe, { ry: dir * 0.58, snow: 0 })
          })
      }
    }
    if (rails) {
      for (let p = 1; p < lane.total; p += 8.8) {
        const [x, z] = lane.at(p),
          rot = lane.turn(p)
        const a = x - 1.22 * Math.cos(rot),
          b = z + 1.22 * Math.sin(rot)
        if (roads3.some((r) => r.nearest(a, b).dist < 1.6)) continue
        const pole = kit()
        pole.at(x, 0, z, rot - PI / 2, () => {
          pole.cyl(0, 0, 1.22, 0.058, 0.043, 3.3, ink, { seg: 7 })
          pole.box(0, 3.18, 0.55, 0.055, 0.057, 1.52, ink)
          pole.box(0, 2.89, 0.83, 0.038, 0.057, 0.96, ink, { rx: 0.58 })
        })
        lines3.push({ node: put(pole, false), a: [a, b], b: [a, b] })
      }
      continue
    }
    // Real junctions between a walk and an avenue, separated enough for a car to wait.
    const zebras = []
    for (const [a, b] of edges) {
      const n = Math.ceil(cityDist(a, b) * 3)
      for (let i = 0; i <= n; i++) {
        const [x, z] = lerpXZ(a, b, i / n)
        const { dist, s } = lane.nearest(x, z)
        if (
          dist > 0.18 ||
          Math.abs(Math.sin(bearing(a, b) - lane.turn(s))) < 0.7 ||
          zebras.some((r) => Math.abs(s - r) < 4)
        )
          continue
        if (rail3.nearest(x, z).dist < 2.1 || Math.abs(x - mid(z)) < 5.4) continue
        zebras.push(s)
        const u = lane.at(s)
        paint(...u, lane.turn(s), () => {
          for (let k = -3; k <= 3; k++) ground.box(0, 0.075, k * 0.31, 1.44, 0.006, 0.161, cream, { snow: 0 })
        })
        mark('przejście', u[0], 0.1, u[1], 1.05)
      }
    }
  }
  // The three platforms visible on the first promenade lead to the same line across the river.
  for (const [i, stop] of railTimetable.entries()) {
    const [x, z] = rail3.at(stop.s),
      theta = rail3.turn(stop.s)
    const side = i < 3 ? -1 : 1,
      px = x + 1.55 * side * Math.cos(theta),
      pz = z - 1.55 * side * Math.sin(theta)
    const turn = theta - PI / 2
    // Put the name and stop pole on the pedestrian side of the tracks.
    props.at(px, 0, pz, turn, () => {
      props.box(0, 0.057, 0, 4.24, 0.024, 0.72, '#e1c59c')
      props.box(0, 0.081, side * 0.27, 4.22, 0.013, 0.105, '#ffd13f')
    })
    const sx = px + 1.88 * Math.sin(theta),
      sz = pz + 1.88 * Math.cos(theta)
    props.cyl(sx, 0, sz, 0.048, 0.045, 2.27, ink, { seg: 9 })
    props.box(sx, 1.88, sz, 0.63, 0.61, 0.104, '#cc373d')
    props.box(sx, 1.36, sz, 0.44, 0.45, 0.096, cream)
    for (const a of [0, PI])
      props.at(sx, 0, sz, a, () => {
        props.sign('9', 0, 2.18, 0.07, 0.51, 0.46, cream, '#b4202c')
        for (let r = 0; r < 3; r++) props.box(0, 1.42 + 0.108 * r, 0.06, 0.32, 0.022, 0.03, ink)
      })
    mark('przystanek', sx, 1.83, sz, 0.52).platform = i
  }
  const signals = trackGates()
  for (const gate of signals) {
    const { lane, s } = gate
    const [u, v] = lane.at(s - 3.15),
      theta = lane.turn(s - 3.15)
    const x = u - Math.cos(theta) * 1.48,
      z = v + Math.sin(theta) * 1.48
    ground.cyl(x, 0.04, z, 0.062, 0.047, 1.66, ink, { seg: 8 })
    ground.box(x, 1.58, z, 0.31, 0.67, 0.29, ink, { ry: theta })
    const signal = (col, y) => {
      const k = kit()
      k.ball(x, y, z, 0.17, col, { det: 1, shade: 0 })
      return put(k, false)
    }
    gate.stop = signal('#ff4533', 2.07)
    gate.go = signal('#69ec99', 1.76)
    paint(u, v, theta, () => ground.box(0, 0.075, 0, 0.117, 0.009, 1.92, cream))
  }
  put(ground, false)
  // Some objects are specific to their surroundings. An item's photo, word and hit point are one record.
  function fixture(w, x, z, width, height, rot = 0, y = 0.092, pedestal = false) {
    const thing = buildThing(w, CITY_STOCK)
    const { w: a, h: b, d: c } = thing.size,
      s = Math.min(width / Math.max(a, c), height / b)
    if (pedestal) {
      props.cyl(x, 0.075, z, 0.31, 0.34, 0.63, wood, { seg: 12 })
      props.cyl(x, 0.68, z, 0.49, 0.5, 0.08, '#f1ba6d', { seg: 16 })
      y = 0.76
    }
    props.at(x, y, z, rot, () => drawShape(props, CITY_STOCK[w], CITY_STOCK), s)
    const r = Math.max(0.35, Math.max(a, c) * s * 0.47)
    mark(w, x, y + b * s * 0.52, z, r)
    if (floor.can(x, z) && VENUES.every((_, i) => cityDist(xy(i), [x, z]) > 2.05))
      floor.block(x, z, Math.max(0.28, a * s * 0.41), Math.max(0.27, c * s * 0.41))
  }
  for (const [id, dx, dz, w, wid, h, rot, table] of [
    ['home', 2.93, 0.75, 'rower', 1.72, 1.32, -0.34],
    ['home', -2.85, 0.22, 'gazeta', 0.72, 0.59, 0.22, true],
    ['cafe', 2.8, 0.74, 'kawa', 0.64, 0.59, 0, true],
    ['cafe', -2.6, 0.7, 'lody', 0.59, 0.91, 0.14, true],
    ['market', -2.54, 0.8, 'jabłko', 0.61, 0.62, 0, true],
    ['library', 2.7, 0.65, 'książka', 0.76, 0.7, 0.28, true],
    ['shop', 2.84, -0.64, 'bankomat', 1.15, 1.93, -0.42],
    ['cinema', -2.72, 0.63, 'śmietnik', 0.81, 1.08, -0.13],
    ['bistro', 2.82, 0.35, 'parasol', 1.55, 2.05, 0.44],
    ['bakery', -2.59, 0.47, 'rower', 1.53, 1.1, 0.22],
    ['gym', 2.82, 0.37, 'śmietnik', 0.81, 1.08, 0],
    ['pool', -2.63, 0.65, 'parasol', 1.8, 2, 0.2],
    ['park', -2.7, 0.72, 'ławka', 1.63, 0.97, 0.3],
    ['florist', 2.6, 0.7, 'kwiat', 0.74, 1.38, 0, true],
    ['tram', 2.64, 0.7, 'gazeta', 0.72, 0.59, 0.2, true],
    ['river', -2.48, 0.65, 'rower', 1.73, 1.29, -0.23],
  ]) {
    const [a, b] = xy(VENUES.indexOf(id))
    fixture(w, a + dx, b + dz, wid, h, rot, 0.092, table)
  }
  fixture('fontanna', -34.4, -5.43, 3.09, 2.28)
  fixture('fontanna', 22.4, -8.13, 3.04, 2.18)
  fixture('fontanna', -10.9, 19.36, 2.81, 2.25)
  for (const [x, z] of [
    [-38.3, 23.96],
    [-31, 24],
    [-15, -13],
    [21, -16],
    [28, 10],
    [-4, -3.3],
    [-10, 14],
    [1, 30.6],
  ]) {
    props.cyl(x, 0.08, z, 0.06, 0.05, 2.09, ink, { seg: 9 })
    props.box(x, 1.77, z, 1.15, 0.42, 0.09, jade)
    props.sign('→', x, 1.98, z + 0.062, 0.94, 0.33, cream, jade)
    props.at(x, 0, z, PI, () => props.sign('←', 0, 1.98, 0.062, 0.94, 0.33, cream, jade))
    mark('znak', x, 1.9, z, 0.54)
  }
  for (const [x, z] of [
    [-48.2, 24.85],
    [-23, 20],
    [-7, -9],
    [-18, 33],
    [27, -14],
    [24, 12],
    [-40, -10],
  ])
    mark('trawa', x, 0.04, z, 0.66)
  put(props, false)
  // Reuse the City vehicle and animal builders. Each neighbourhood has a different mix.
  const softShadow = () => {
    shadow ??= shadowBlob()
    const s = shadow.clone()
    s.rotation.x = -PI / 2
    s.position.y = 0.018
    return s
  }
  function car(i, lane, s, order) {
    const word = wheels[i],
      m = buildThing(word, CITY_STOCK)
    const body = new T.Group(),
      mesh = new T.Mesh(m.geometry, solid)
    const r = size[i] / m.size.w
    mesh.scale.setScalar(r)
    body.add(mesh)
    const shade = softShadow()
    shade.scale.set(size[i] * 0.89, 0.98, 1)
    body.add(shade)
    fleet.add(body)
    const spot = mark(word, 0, m.size.h * r * 0.55, 0, 0.74)
    spot.target = mesh
    spot.moving = true
    return { body, mesh, s, lane, spot, length: size[i], speed: 3.1, order }
  }
  for (const [i, lane] of roads3.entries()) {
    const stream = Array.from({ length: i === 1 ? 10 : 9 }, (_, j) =>
      car(
        [0, 2, 1, 3, 4, 0, 5, 2, 0, 3][(j + 3 * i) % 10],
        lane,
        (((j + 0.15) * lane.total) / (i === 1 ? 10 : 9) + i * 4) % lane.total,
        j,
      ),
    )
    stream.forEach((v, j) => (v.ahead = stream[(j + 1) % stream.length]))
    moving.push(...stream)
  }
  const glass = new T.MeshLambertMaterial({ color: '#457589' }),
    rail = makeTram(solid, glass)
  const railSpots = rail.cars.map((body, j) => {
    fleet.add(body)
    const shade = softShadow()
    shade.scale.set(2.4, 1.3, 1)
    body.add(shade)
    const spot = mark('tramwaj', 0, 1.18, 0, 1.27)
    spot.target = body
    spot.moving = true
    return spot
  })

  for (let i = 0; i < 5; i++) {
    const body = makeSwan(solid)
    fleet.add(body)
    const spot = mark('łabędź', 0, 0.22, 0, 0.67)
    spot.target = body
    spot.moving = true
    swans.push({ body, spot })
  }
  for (let i = 0; i < 8; i++) {
    const bird = makeBird(solid, i % 2 ? '#ebe0c7' : '#9ba6b7')
    fleet.add(bird.group)
    const spot = mark('ptak', 0, 0.47, 0, 0.42)
    spot.target = bird.group
    spot.moving = true
    gulls.push({ ...bird, spot })
  }
  let time = 0,
    railS = 21.5,
    railGoal = 2,
    direction = 1,
    pause = 0,
    velocity = 3.35
  function update(dt, x, z, people, overview, calmMode) {
    if (calmMode) dt = 0
    const ride = walking?.ride
    time += dt
    const roadUsers = [[x, z], ...people]
    // Reserve the crossing before the tram arrives. Cars past the white line finish crossing first.
    for (const light of signals) {
      const delta = (light.along - railS) * direction
      light.red = ride ? Math.abs(delta) < 19 : Math.abs(delta) < 6.35 || (delta >= 0 && delta < 16.45)
      light.stop.visible = light.red
      light.go.visible = !light.red
    }

    if (ride) railS = walking.rail ?? walking.start
    else if (pause > 0) pause -= dt
    else {
      const target = railTimetable[railGoal].s,
        remaining = Math.abs(target - railS)
      const yieldTo = roadUsers.some(([a, b]) => {
        const near = rail3.nearest(a, b),
          ahead = (near.s - railS) * direction
        return near.dist < 1.05 && ahead > 3.32 && ahead < 5.9
      })
      const want = yieldTo ? 0 : Math.min(5.2, Math.sqrt(4.6 * remaining))
      velocity += clampXZ(want - velocity, -dt * 9, dt * 1.9)
      railS += direction * Math.min(remaining, velocity * dt)
      if (remaining < 0.025 && !yieldTo) {
        railS = target
        pause = 2.85
        velocity = 0
        if (railGoal === railTimetable.length - 1 || !railGoal) direction *= -1
        railGoal += direction
      }
    }
    for (const [i, body] of rail.cars.entries()) {
      const s = railS + (i ? 1.77 : -1.77)
      const [a, b] = rail3.at(s)
      body.position.set(a, 0.092, b)
      body.rotation.y = rail3.turn(s) + PI / 2
      body.visible = overview || Math.hypot(a - x, b - z) < 42
      Object.assign(railSpots[i], { x: a, z: b })
    }
    for (const v of moving) {
      const { lane, body, spot } = v
      const gap = ((v.ahead.s - v.s + lane.total) % lane.total) - (v.length + v.ahead.length) * 0.5
      let room = gap - 1.1
      const [a, b] = lane.at(v.s)
      for (const light of signals) {
        if (light.lane !== lane || !light.red) continue
        const front = ((light.s - v.s + lane.total) % lane.total) - v.length * 0.5
        if (front > 2.91) room = Math.min(room, front - 3.15)
      }
      for (const [u, w] of roadUsers) {
        if (Math.abs(a - u) + Math.abs(b - w) > 14) continue
        const here = lane.nearest(u, w),
          dist = (here.s - v.s + lane.total) % lane.total
        if (here.dist < (Math.abs(u - x) + Math.abs(w - z) < 0.001 ? 1.04 : 1.28) && dist > 0.02)
          room = Math.min(room, dist - v.length * 0.5 - 0.98)
      }
      const want = Math.min(3.65 + (v.order % 3) * 0.54, Math.sqrt(Math.max(0, room) * 6.8))
      v.speed = clampXZ(want, v.speed - dt * 7.9, v.speed + dt * 2.7)
      v.s = (v.s + Math.max(0, Math.min(room, v.speed * dt))) % lane.total
      const [u, w] = lane.at(v.s)
      body.position.set(u, 0.083, w)
      body.rotation.y = lane.turn(v.s) - PI / 2
      body.visible = overview || Math.hypot(u - x, w - z) < 40
      Object.assign(spot, { x: u, z: w })
    }
    for (const [j, { body, spot }] of swans.entries()) {
      const b = [-21, -9, 7.8, 10.36, 30.4][j] + 1.8 * Math.sin(time * 0.25 + j)
      const a = mid(b) + (j % 2 ? 2.91 : -2.63) + 0.65 * Math.cos(time * 0.31 + j)
      body.position.set(a, -0.42 + 0.034 * Math.sin(time * 1.86 + j), b)
      body.rotation.y = 1.57 + Math.sin(j + time * 0.24) * 1.44
      Object.assign(spot, { x: a, z: b, y: -0.04 })
    }
    for (const [j, { group, wings, spot }] of gulls.entries()) {
      const u = [-40, -30, -44, -14, 31, 22, -11, 1][j] + Math.cos(j * 2.18 + time * 0.4) * 4.3
      const b = [21, 20, 13, -12, -8, 2, 28, 8][j] + Math.sin(j * 2.18 + time * 0.4) * 2.65
      group.position.set(u, 4.7 + Math.sin(j + time * 0.67) * 0.5, b)
      group.rotation.y = -PI / 2 - j * 2.18 - time * 0.4
      for (const [n, wing] of wings.entries())
        wing.rotation.x = (n ? 1 : -1) * Math.sin(time * 7.6 + 2 * j) * 0.68
      Object.assign(spot, { x: u, y: group.position.y, z: b })
    }
  }
  // Shared character shadows and stock meshes stay alive across season changes.
  function dispose() {
    fleet.traverse((o) => {
      if (
        o.geometry &&
        o.material !== shadow?.material &&
        !moving.some((v) => v.mesh.geometry === o.geometry)
      )
        o.geometry.dispose()
    })
    fleet.removeFromParent()
    glass.dispose()
  }
  function sightlines(x, z, camera, all) {
    const u = camera.position.x - x,
      v = camera.position.z - z,
      L = Math.hypot(u, v)
    for (const { node, a, b } of lines3) {
      if (all) {
        node.visible = true
        continue
      }
      const dx = b[0] - a[0],
        dz = b[1] - a[1]
      const f = clampXZ(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1)
      const d = a[0] + dx * f - x,
        e = a[1] + dz * f - z
      node.visible = !(Math.hypot(d, e) < 8.7 && d * u + e * v >= -0.45 * L)
    }
  }
  return {
    update,
    dispose,
    moving,
    signals,
    rail,
    railSpots,
    swans,
    gulls,
    sightlines,
    current: () => railS,
    station(s) {
      railS = s
      velocity = 0
      pause = 2.85
      const i = railTimetable.findIndex((l) => l.s === s)
      direction = i === railTimetable.length - 1 ? -1 : 1
      railGoal = i + direction
    },
  }
}

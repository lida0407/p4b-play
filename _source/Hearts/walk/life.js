// Time and weather live in the scene. The calendar remains in the story.
// Keep lamps and windows in their owner's occlusion group, including on camera turns.
function makeCityAir(scene, sun, index) {
  const ambient = scene.children.find((o) => o.isHemisphereLight)
  const fill = scene.children.find((o) => o !== sun && o.isDirectionalLight)
  const rng = seeded(6609 + index),
    evening = []
  const glass = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const pen = c.getContext('2d')
  const radial = pen.createRadialGradient(32, 32, 1, 32, 32, 31)
  for (const [at, color] of [
    [0, '#ffffeaff'],
    [0.11, '#ffecb3da'],
    [0.35, '#ffc5546a'],
    [1, '#ff862300'],
  ])
    radial.addColorStop(at, color)
  pen.fillStyle = radial
  pen.fillRect(0, 0, 64, 64)
  const flare = new T.CanvasTexture(c)
  flare.colorSpace = T.SRGBColorSpace
  const halo = new T.PointsMaterial({
    map: flare,
    blending: T.AdditiveBlending,
    size: 3.1,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
  })
  function lights(k, group) {
    if (k.windows.length) {
      const b = new Kit()
      for (const { m, always } of k.windows) {
        if (!always && rng() < 0.34) continue
        b.m = m
        b.box(0, -0.5, 0.011, 0.975, 0.98, 0.004, rng() < 0.45 ? '#ffcd76' : '#ffedb9', { shade: 0 })
      }
      if (b.p.length) {
        const windows = b.mesh(glass)
        group.add(windows)
        evening.push(windows)
      }
    }
    if (k.glows.length) {
      const points = new T.BufferGeometry()
      points.setAttribute(
        'position',
        new T.Float32BufferAttribute(
          k.glows.filter((p) => p.size >= 1).flatMap((p) => [p.x, p.y, p.z + 0.085]),
          3,
        ),
      )
      const aura = new T.Points(points, halo)
      group.add(aura)
      evening.push(aura)
    }
  }
  // One instanced draw per street, including on phones. Recycle a small volume around the player.
  const count = innerWidth < 620 ? 128 : 236
  const drops = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshBasicMaterial({ transparent: true, depthWrite: false }),
    count,
  )
  const transform = new T.Object3D()
  const particles = Array.from({ length: count }, () => [
    rng() * 19,
    rng() * 11,
    rng() * 19,
    0.5 + rng(),
    rng() * 6.28,
  ])
  drops.frustumCulled = false
  drops.renderOrder = 2
  scene.add(drops)
  let period, weather
  function set(g) {
    const n = cityHour(g),
      sky = citySky(g)
    if (period === n && weather === sky) return
    period = n
    weather = sky
    const wet = sky === 'Rain',
      snow = sky === 'Snow'
    const [cap, horizon, sunColor, power, hemi, ground, boost, sx, sy, sz] = [
      [
        ['#79cddd', '#7cccec', '#ecae97', '#abbfdb'][index],
        ['#ffe7c9', '#fff1d2', '#ffd7b7', '#e7eaff'][index],
        '#fff0d6',
        2.13,
        '#fff4f5',
        '#ffdfd2',
        1.72,
        -23,
        46,
        19,
      ],
      ['#559cde', '#ffefd7', '#fff6e3', 2.28, '#fffaff', '#e9d2b2', 1.78, 10, 57, 9],
      ['#7b66a8', '#ffa775', '#ffbb81', 2.64, '#ffd9cf', '#dbabbd', 1.42, 44, 21, 19],
      ['#111532', '#394672', '#a8c6ff', 1.1, '#b3c5ff', '#b599ca', 0.99, 13, 39, -24],
    ][period]
    const clouds = wet || snow,
      night = period === 3
    const top = clouds && !night ? (wet ? '#687891' : '#8ca0c3') : cap
    const haze = clouds && !night ? (wet ? '#b8c5d2' : '#edeefd') : horizon
    const sk = scene.background.image,
      ctx = sk.getContext('2d')
    const grad = ctx.createLinearGradient(0, 0, 0, sk.height)
    grad.addColorStop(0, top)
    grad.addColorStop(0.59, haze)
    grad.addColorStop(1, haze)
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, sk.width, sk.height)
    scene.background.needsUpdate = true
    scene.fog.color.set(haze)
    sun.position.set(sx, sy, sz)
    sun.color.set(sunColor)
    sun.intensity = power * (clouds ? 0.55 : 1)
    sun.shadow.intensity = night || clouds ? 0.24 : 0.48
    sun.shadow.needsUpdate = true
    ambient.color.set(wet && !night ? '#dce4f9' : hemi)
    ambient.groundColor.set(ground)
    ambient.intensity = boost
    fill.color.set(night ? '#ffbd91' : '#bbdeff')
    fill.intensity = night ? 0.58 : 0.51
    fill.position.set(...(night ? [-3, 5, 8] : [6, 5, -12]))
    halo.opacity = night ? 0.94 : 0.68
    for (const light of evening) light.visible = light.userData.lit = n >= 2 || wet
    drops.count = ['Clear', 'Frost'].includes(sky) ? 0 : clouds ? count : Math.ceil(count * 0.24)
    drops.material.opacity = wet ? 0.62 : 0.87
    drops.material.color.set(wet ? '#d5e7ff' : snow ? '#fffafa' : sky === 'Blossom' ? '#ffbcdf' : '#f59939')
  }
  function update(t, p, overview) {
    drops.visible = !overview && !!drops.count
    if (!drops.visible) return
    const rain = weather === 'Rain',
      snow = weather === 'Snow',
      speed = rain ? 10 : snow ? 1.13 : 0.88
    const wrap = (v, m) => v - Math.floor(v / m) * m
    for (let i = 0; i < drops.count; i++) {
      const [u, v, w, r, phase] = particles[i]
      const y = wrap(v - t * speed * (0.8 + 0.28 * r), 11)
      const sway = rain ? -y * 0.14 : 0.72 * Math.sin(phase + t * r)
      const x = p[0] - 9.5 + wrap(u - p[0] + sway, 19),
        z = p[1] - 9.5 + wrap(w - p[1] + (rain ? 0 : Math.cos(phase + t)), 19)
      transform.position.set(x, y, z)
      const size = (rain ? 0.011 : snow ? 0.04 : 0.058) * r
      transform.scale.set(size, rain ? 0.205 : snow ? size : size * 0.4, rain ? size : size * 0.8)
      transform.rotation.set(
        rain ? 0 : phase + t * 1.7,
        rain ? 0 : t * 0.42 + phase,
        rain ? 0.14 : t * 1.54 + phase,
      )
      transform.updateMatrix()
      drops.setMatrixAt(i, transform.matrix)
    }
    drops.instanceMatrix.needsUpdate = true
  }
  return {
    lights,
    set,
    update,
    dispose() {
      drops.geometry.dispose()
      drops.material.dispose()
      drops.dispose()
      scene.remove(drops)
      flare.dispose()
      halo.dispose()
      glass.dispose()
    },
  }
}
function seasonGarland(k, id, x, z, season) {
  if (!['bakery', 'cafe', 'market', 'street', 'park', 'hall', 'florist'].includes(id)) return
  const palettes = [
    ['#ff99b8', '#ffedb6', '#ffdfed'],
    ['#4be1ce', '#fff6c1', '#f35658'],
    ['#d45335', '#ff9914', '#ffcb59'],
    ['#fffbd1', '#cf3948', '#64bea0'],
  ]
  for (let j = 0; j <= 32; j++) {
    const t = (j - 16) / 16,
      u = x + 3.6 * t,
      y = 2.58 + 0.42 * t * t
    k.box(u, y, z, 0.239, 0.023, 0.02, '#5e4d44', { rz: 0.23 * t, snow: 0 })
    if (j === 0 || j === 32) k.cyl(u, 2.1, z, 0.02, 0.02, 0.94, '#423649')
    if (j % 2 === 1) {
      const color = palettes[season][Math.floor(j / 2) % 3]
      if (season === 1) k.cyl(u, y - 0.19, z, 0.012, 0.102, 0.18, color, { seg: 4 })
      else k.ball(u, y - 0.078, z, season === 3 ? 0.085 : 0.068, color, { det: 0 })
      if (season === 3 && j % 6 === 1) k.ball(u, y - 0.08, z, 0.045, '#ffec92', { shade: 0 })
    }
  }
}

function streetDayControls(pos, near) {
  const k = VENUES[pos],
    g = game,
    r = currentTrail(g)
  const [time, , glyph] = CITY_HOURS[cityHour(g)]
  const today = localText('Warsaw today'),
    air = localText(citySky(g))
  const contact =
    cityConcern(g)?.id || invitationFrom(g) || (appointment(g)?.state === 'yes' ? appointment(g).id : null)
  const local = near && k !== 'home'
  const detail = local ? 'Step inside' : contact ? 'Plans' : r ? 'City missions' : 'Conversations'
  const verb = local ? 'venue' : contact ? 'person' : r ? 'trails' : 'guide'
  const id = local ? k : contact || ''
  return `<button type="button" class="lifeToday ${contact || r ? 'lifeNews' : ''}" data-do="life-today" title="${today} · ${air}" aria-label="${today}">${icon(glyph)}<span>${time}</span><em>${air}</em></button>
 <button type="button" class="lifeEnter" data-do="life-${verb}" data-id="${id}" title="${localText(detail)}">${icon(local ? 'storefront' : contact ? 'people' : r ? 'map' : 'speak')}<span>${localText(detail)}</span></button>`
}
// Resolve the side of a companion on the pavement. If the street narrows the pair
// falls into single file. Rejoin on the same side as soon as the path opens.
function placeCompanion(n, pos, turn, running) {
  const floor = world.floor
  const choices = [n.side || 1, -(n.side || 1)]
  n.tandem = false
  for (const sign of choices) {
    const gap = n.hand ? 1.17 : 1.55
    const p = [pos[0] + Math.cos(turn) * sign * gap, pos[1] - Math.sin(turn) * sign * gap]
    if (!floor.can(...p) || !floor.clear(pos, p)) continue
    n.tandem = n.hand
    n.side = sign
    n.p = p
    break
  }
  if (!n.tandem && (!n.p || cityDist(n.p, pos) > 1.65 || n.hand)) {
    const behind = [pos[0] - Math.sin(turn) * 1.24, pos[1] - Math.cos(turn) * 1.24]
    n.p = floor.can(...behind) && floor.clear(pos, behind) ? behind : floor.snap(behind) || pos
  }
  n.face = turn
  n.distance = cityDist(n.p, pos)
  n.moving = running || rover.step
}
function holdHands(a, b, side) {
  // The two bear/fox shoulders differ in width, so solve each reach independently.
  for (const [actor, sign] of [
    [a, side],
    [b, -side],
  ]) {
    const o = actor.animal,
      arm = sign > 0 ? o.armL : o.armR
    const reach = 0.585 / actor.body.scale.x - Math.abs(arm.position.x)
    const bend = Math.asin(clampXZ(reach / 0.665, -0.88, 0.88))
    arm.rotation.set(-0.06, 0, sign * (bend + 0.13))
    arm.children[1].rotation.set(-0.02, 0, -sign * 0.21)
    o.prop.visible = false
    actor.holding = true
  }
}
function residentApproach(n, pos, dt) {
  // One approach at a time, keeping a clear line back to the route.
  const base = n.path.at(n.d),
    distance = cityDist(n.p, pos)
  if (n.approach) {
    const walk = n.approach
    if (rover.step || distance > 4 || sceneClock > walk.until) walk.back = true
    const dest = walk.back ? base : walk.to
    const step = Math.min(1, (dt * 1.35) / Math.max(0.00001, cityDist(n.p, dest)))
    n.moving = step < 1
    n.face = bearing(n.p, walk.back ? dest : pos)
    n.p = lerpXZ(n.p, dest, step)
    n.distance = cityDist(n.p, pos)
    if (walk.back && step === 1) {
      n.approach = null
      n.wait = 0.8
    }
    return true
  }
  if (
    n.reached ||
    rover.step ||
    distance < 2.1 ||
    distance > 4.5 ||
    !n.recognises ||
    locals.some((other) => other.approach)
  )
    return false
  const to = lerpXZ(pos, n.p, 1.66 / distance)
  if (!world.floor.clear(n.p, to) || !world.floor.clear(to, pos)) return false
  n.approach = { to, until: sceneClock + 5.25 }
  n.reached = true
  return false
}

// Separate the bodies on crowded pavements. A pedestrian can step to the side of
// the pair, but cannot take a shortcut through a wall or onto the Vistula.
function makeSpace(pos, buddy, dt) {
  const c = Math.cos(angle + 0.13),
    s = Math.sin(angle + 0.13)
  const reserved = [pos, ...(buddy ? [buddy.p] : [])]
  const { floor } = world
  for (const n of nearby) {
    n.placed = n.p
    if (n === buddy || n.distance > 9 || view || topic || quiz) {
      n.offset = null
      continue
    }
    const free = ([x, z]) => {
      for (const other of reserved) {
        const dx = x - other[0],
          dz = z - other[1]
        const side = Math.abs(dx * c - dz * s)
        const depth = dx * s + dz * c
        // At the normal camera angle, a foreground head can hide a player
        // two metres behind it, even when their feet are far apart.
        if (side < 1.38 && depth > -1.55 && depth < 2.8) return false
      }
      return true
    }
    const last = n.offset && [n.p[0] + n.offset[0], n.p[1] + n.offset[1]]
    const valid = (p) => free(p) && floor.can(...p) && floor.clear(n.p, p)
    let target = free(n.p) ? n.p : null
    if (!target && last && valid(last)) target = last
    if (!target) {
      let cost = Infinity
      for (const [x, z] of reserved) {
        for (const [u, v] of [
          [1.48, 0],
          [-1.48, 0],
          [1.68, -1],
          [-1.68, -1],
          [0, -1.89],
          [1.56, 1.08],
          [-1.56, 1.08],
          [0, 2.95],
        ]) {
          const p = [x + c * u + s * v, z - s * u + c * v]
          const score = cityDist(p, n.p) + (last ? cityDist(p, last) * 0.44 : 0) + Math.max(0, v) * 0.36
          if (score < cost && score < 4.2 && valid(p)) {
            target = p
            cost = score
          }
        }
      }
    }
    if (!target) target = n.p
    if (last && !calm() && !walking) {
      const blend = lerpXZ(last, target, Math.min(1, dt * 7))
      if (valid(blend)) target = blend
    }
    n.offset = target === n.p ? null : [target[0] - n.p[0], target[1] - n.p[1]]
    n.placed = target
    reserved.push(target)
  }
}

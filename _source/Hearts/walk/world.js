// Warsaw is laid out by the existing named street graph, not by the City's circular sectors.
// All landmarks face the promenade. A point is the place to stand, not the centre of its building.
const PI = Math.PI,
  cream = '#fff1cc',
  wood = '#915643',
  jade = '#226966',
  tile = '#c34840',
  ink = '#303549'
const XY = {
  hala: [-43, -21],
  wola: [-50, -21],
  north: [-30, -30],
  saxon: [-30, -10],
  fountain: [-38, -7],
  castle: [-17, -14],
  column: [-11, -21],
  barbican: [-12, -30],
  westA: [-8, -30],
  eastA: [7, -30],
  spires: [24, -20],
  brick: [12, -20],
  shops: [12, -14],
  factory: [28, -7],
  praga: [16, -7],
  eastB: [14, 0],
  eastC: [17, 15],
  arena: [26, 5],
  swim: [30, 19],
  blue: [-50, -7],
  west: [-50, 5],
  rails: [-46, 14],
  bracka: [-43, 23],
  ring: [-36, 23],
  south: [-27, 23],
  film: [-39, 34],
  lane: [-33, 29],
  zlote: [-26, 11],
  slope: [-20, 7],
  royal: [-20, 0],
  church: [-20, -8],
  westB: [-4, 0],
  rooftop: [-16, 0],
  books: [-10, 10],
  quay: [0, 10],
  westC: [-1, 15],
  lane2: [-17, 15],
  garden: [-16, 23],
  trees: [-11, 28],
  water: [-9, 35],
  glass: [4, 36],
  walk: [-2, 36],
}
const xy = (i) => XY[approach(i)]
// Short paving bends go around the fronts of buildings. The save and route graph still use the same nodes.
const bends = {
  'rails bracka': [
    [-50, 14],
    [-50, 23],
  ],
  'rails ring': [[-36, 14]],
  'south zlote': [
    [-20, 23],
    [-20, 11],
  ],
  'castle column': [
    [-10, -14],
    [-10, -21],
  ],
  'hala saxon': [[-37, -10]],
  'hala north': [[-37, -21]],
  'westB books': [[-4, 10]],
  'rooftop books': [[-16, 10]],
  'zlote slope': [[-20, 11]],
  'garden trees': [[-16, 28]],
  'lane film': [[-33, 34]],
  'spires factory': [
    [35, -20],
    [35, -7],
  ],
  'eastB arena': [[17, 5]],
  'factory arena': [
    [35, -7],
    [35, 5],
  ],
  'west rails': [
    [-52, 6],
    [-52, 14],
  ],
}
const routePath = (keys) =>
  keys.flatMap((id, i) => {
    const next = keys[i + 1]
    if (!XY[id]) throw Error('Missing street ' + id)
    return [XY[id], ...(bends[id + ' ' + next] || bends[next + ' ' + id]?.slice().reverse() || [])]
  })
const mid = (z) => 4.8 + 0.148 * z + Math.sin(z * 0.207) * 1.24
const weights = {
  home: 1.04,
  cafe: 1.17,
  street: 1.17,
  market: 1.11,
  gym: 0.91,
  park: 1.24,
  library: 1.14,
  shop: 0.76,
  cinema: 1.24,
  river: 0.9,
}
function shop(k, id, rng) {
  const [col, dark, flag, label] = {
    florist: ['#e4a6a4', '#307458', '#e3839b', 'KWIACIARNIA'],
    bakery: ['#efb062', '#784c36', '#bf5d28', 'PIEKARNIA'],
    bistro: ['#78b6ac', '#194969', '#247d75', 'RESTAURACJA'],
  }[id]
  townhouse(k, { w: 4.9, d: 2.7, floors: 2, kind: 'curve', wall: col, roof: tile, door: 2 }, rng)
  k.box(0, 0, 1.36, 4.7, 1.6, 0.15, dark)
  for (const x of [-1.5, 1.5]) k.pane(x, 0.8, 1.46, 1.4, 0.85, cream, { always: true })
  k.box(0, 0, 1.46, 0.84, 1.45, 0.12, cream)
  k.pane(0, 0.92, 1.55, 0.57, 0.76, null, { always: true })
  awning(k, 0, 1.69, 1.5, 4.9, 0.85, cream, flag)
  k.box(0, 1.88, 1.4, 2.77, 0.5, 0.13, dark)
  k.sign(label, 0, 2.11, 1.5, 2.62, 0.39, cream, dark)
  for (const x of [-1.62, 1.62]) {
    k.box(x, 0.01, 2.1, 1.5, 0.51, 0.68, wood)
    k.box(x, 0.44, 2.1, 1.62, 0.09, 0.75, '#ffc471')
    for (let i = 0; i < 3; i++)
      k.at(
        x + 0.42 * (i - 1),
        0.54,
        2.1,
        0.4 * i,
        () => {
          drawShape(
            k,
            id === 'florist'
              ? ['róża', 'tulipan', 'stokrotka'].map((w) => CITY_STOCK[w])[i]
              : id === 'bakery'
                ? CITY_STOCK[['chleb', 'bułka', 'pączek'][i]]
                : CITY_STOCK[['sok', 'kawa', 'herbata'][i]],
            CITY_STOCK,
          )
        },
        id === 'florist' ? 1 : 0.61,
      )
  }
}
// The opposite bank of the tram line looks onto the side entrance of the cinema.
function cinemaMural(k) {
  const gold = '#efb454',
    red = '#c8203f',
    navy = '#1b344c'
  k.box(0, 3.32, -0.6, 4.84, 0.12, 2.24, gold)
  k.box(0, 3.45, -0.6, 4.8, 0.06, 2.21, cream)
  k.at(0, 0, -1.65, PI, () => {
    k.box(0, 0.1, 0.036, 4.54, 0.18, 0.1, gold)
    k.box(0, 2.08, 0.044, 4.45, 1.04, 0.12, navy)
    k.box(0.59, 2.18, 0.138, 2.38, 0.8, 0.084, red)
    k.sign('KINO', 0.59, 2.58, 0.2, 2.21, 0.67, cream, red)
    for (const y of [2.12, 3.03])
      for (let i = 0; i < 15; i++) k.box(i * 0.29 - 2.03, y, 0.12, 0.17, 0.073, 0.043, gold)
    const disc = (x, y, r, d, color) => k.cyl(0, 0, 0, r, r, 0.06, color, { x, y, z: d, seg: 22, rx: PI / 2 })
    disc(-1.32, 2.59, 0.66, 0.2, gold)
    disc(-1.32, 2.59, 0.56, 0.27, cream)
    disc(-1.32, 2.59, 0.098, 0.31, red)
    for (let i = 0; i < 5; i++) {
      const a = (2 * PI * i) / 5
      disc(-1.32 + 0.34 * Math.sin(a), 2.59 + 0.34 * Math.cos(a), 0.141, 0.32, navy)
    }
    for (const x of [-1.57, -0.55, 0.55, 1.57]) {
      k.pane(x, 1.05, 0.042, 0.76, 1.04, gold, { always: true })
      k.box(x, 0.46, 0.08, 0.91, 0.08, 0.12, cream)
    }
  })
  for (const side of [-1, 1])
    k.at(side * 2.35, 0, -0.6, (side * PI) / 2, () => {
      for (const x of [-0.78, 0, 0.78]) {
        k.box(x, 0.16, 0.03, 0.13, 2.93, 0.085, cream)
        k.box(x, 2.32, 0.08, 0.14, 0.56, 0.043, red)
      }
    })
}
function castle(k) {
  for (const x of [-3.6, -1.7, 1.7, 3.6]) {
    k.box(x, 0, 0, 1.96, 3, 2.5, '#dc7957')
    k.hip(x, 3, 0, 2.3, 1.1, 2.8, tile)
    for (const h of [0.65, 1.85, 2.62])
      for (const dx of [-0.42, 0.42]) k.pane(x + dx, h, 1.26, 0.38, h === 1.85 ? 0.75 : 0.37)
  }
  k.box(0, 0, 0, 1.94, 4.95, 3, '#da714e')
  for (const h of [1.65, 3, 4.87]) k.box(0, h, 0, 2.1, 0.16, 3.17, cream)
  k.box(0, 0, 1.52, 1.12, 1.57, 0.14, cream)
  k.box(0, 0, 1.6, 0.88, 1.36, 0.1, wood)
  k.pane(0, 2.4, 1.54, 0.59, 0.65)
  k.cyl(0, 0, 0, 0.61, 0.61, 0.13, ink, { y: 4, z: 1.54, seg: 22, rx: PI / 2 })
  k.cyl(0, 0, 0, 0.51, 0.51, 0.12, cream, { y: 4, z: 1.61, seg: 22, rx: PI / 2 })
  k.box(0.1, 4, 1.69, 0.27, 0.055, 0.04, ink)
  k.box(0, 4, 1.69, 0.045, 0.36, 0.04, ink)
  k.hip(0, 5, 0, 2.5, 1.27, 3.5, jade)
  k.cyl(0, 6, 0, 0.49, 0.42, 0.89, jade)
  k.ball(0, 6.99, 0, 0.63, jade, { ky: 0.8 })
  k.cone(0, 7.23, 0, 0.4, 1.47, jade)
  k.ball(0, 8.7, 0, 0.12, '#ffc543')
  for (const x of [-4.3, 4.3]) {
    k.cyl(x, 0.02, 2.06, 0.22, 0.16, 2.7, cream)
    k.ball(x, 2.78, 2.06, 0.29, '#ffc543')
  }
}
function tram(k) {
  // Raised canopy and stop sign. The tram itself runs on the line behind the shelter.
  for (const x of [-2.35, 2.35]) {
    k.cyl(x, 0, 0, 0.065, 0.065, 2.38, ink)
    k.box(x, 1.98, 0, 0.1, 0.18, 1.25, tile)
  }
  k.box(0, 2.29, 0, 5.25, 0.12, 1.5, tile)
  k.box(0, 2.22, 0, 4.98, 0.08, 1.41, cream)
  k.box(0.1, 1.73, 0.54, 3.9, 0.45, 0.07, ink)
  k.sign('9   •   ŚRÓDMIEŚCIE', 0.1, 1.96, 0.6, 3.72, 0.39, cream, ink)
  k.box(1.69, 0.55, 0.04, 0.77, 1.02, 0.08, cream)
  for (let i = 0; i < 5; i++) k.box(1.69, 0.67 + 0.16 * i, 0.1, 0.59, 0.046, 0.032, i === 4 ? tile : jade)
  bench(k, -0.55, 0, 0)
}
function waterFeature(k, id) {
  const pool = id === 'pool'
  k.box(0, 0.02, 0, 7.4, 0.28, 4.2, cream)
  k.box(0, 0.3, 0, 7, 0.035, 3.87, '#49bdd2')
  for (let j = 0; j < 4; j++) k.box(0.7 * Math.sin(j), 0.345, -1.5 + j, 1 + 0.32 * j, 0.012, 0.07, '#b5f0e9')
  if (pool) {
    for (const z of [-0.75, 0.75])
      for (let i = 0; i < 20; i++) k.box(-3.3 + i * 0.35, 0.35, z, 0.34, 0.08, 0.08, i % 2 ? tile : cream)
    k.box(0, 0, -2.35, 7.55, 2.42, 0.6, jade)
    k.sign('BASEN', 0, 1.8, -1.99, 2.05, 0.51, cream, jade)
    for (const x of [-3, 3]) k.pane(x, 1.37, -2, 1.1, 1.32)
  } else {
    for (const x of [-3.4, 0, 3.4]) {
      k.box(x, 0, 0, 2.69, 2.82, 2.6, '#82c4b8')
      k.hip(x, 2.82, 0, 3.5, 1.25, 3.1, '#297b76')
      for (const s of [-1, 1]) k.pane(x + 0.55 * s, 1.51, 1.34, 0.83, 2.2, cream)
    }
    k.ball(0, 3.36, 0, 1.58, '#89c6ba')
    k.cone(0, 4.72, 0, 0.23, 0.74, cream)
  }
}
function landmark(k, id, season, rng) {
  if (id === 'home') {
    for (let i = -1; i <= 1; i++) {
      k.at(i * 3.1, 0, -Math.abs(i) * 0.45, 0, () => {
        townhouse(
          k,
          {
            w: 3.05,
            d: 2.5,
            floors: i ? 2 : 3,
            wall: ['#e99978', '#f6c373', '#a4ccbd'][i + 1],
            kind: i ? 'step' : 'bell',
            trim: cream,
            roof: i ? tile : jade,
            door: 1,
            doorColor: jade,
          },
          rng,
        )
        for (const j of [1, 2].slice(0, i ? 1 : 2)) {
          k.box(0, j * 1.12 + 0.32, 1.51, 2.62, 0.12, 0.58, cream)
          for (const x of [-1.1, 0, 1.1]) k.box(x, j * 1.12 + 0.44, 1.76, 0.045, 0.34, 0.045, ink)
          k.box(0, j * 1.12 + 0.76, 1.76, 2.4, 0.04, 0.05, ink)
          for (const x of [-0.63, 0.66]) {
            k.box(x, j * 1.12 + 0.42, 1.64, 0.72, 0.18, 0.26, wood)
            for (const d of [-0.21, 0, 0.21])
              k.ball(x + d, j * 1.12 + 0.71, 1.64, 0.15, d ? '#f26178' : '#fff6b8', { det: 0 })
          }
        }
      })
    }
    k.box(0, 0, 1.64, 1.47, 0.15, 0.78, cream)
    k.box(0, 0, 1.93, 1.68, 0.09, 0.66, cream)
    awning(k, 0, 1.32, 1.35, 1.2, 0.62, cream, jade)
    k.sign('12', 0.56, 1, 1.37, 0.32, 0.28, cream, ink)
    bench(k, 2.54, 1.73)
    lampPost(k, -1.96, 2)
  } else if (id === 'street') castle(k)
  else if (id === 'tram') tram(k)
  else if (['pool', 'hall'].includes(id)) waterFeature(k, id)
  else if (['bakery', 'bistro', 'florist'].includes(id)) shop(k, id, rng)
  else if (id === 'river') {
    bench(k, -1.6, 1.6)
    lampPost(k, 1.44, 1.23)
    for (let i = 0; i < 4; i++) k.box(-1.7 + i * 1.2, 0.08, -0.9, 0.91, 0.76, 0.62, wood)
    k.cyl(0, 0.1, 0, 0.09, 0.09, 3.5, ink)
    k.sign('WISŁA', 0, 3, 0.14, 2.02, 0.52, cream, jade)
  } else {
    const b = {
      cafe: facades.kawiarnia,
      library: facades.biblioteka,
      park: facades.park,
      cinema: facades.kino,
      gym: outer.stadion,
      market: facades.targ,
      shop: outer.galeria,
    }[id]
    b(k, season, rng)
    if (id === 'cinema') cinemaMural(k)
    if (id === 'gym' || id === 'shop') k.signs.at(-1).text = id === 'gym' ? 'SIŁOWNIA' : 'BUTIK'
  }
}

function lightScene(scene) {
  const sun = new T.DirectionalLight('#fff0d6', 2.13)
  sun.position.set(-23, 46, 19)
  scene.add(new T.HemisphereLight('#fff4f5', '#ffdfd2', 1.72), sun)
  const fill = new T.DirectionalLight('#bbdeff', 0.51)
  fill.position.set(6, 5, -12)
  scene.add(fill)
  return sun
}
function line(k, a, b, fn) {
  const [x, z] = a,
    [X, Z] = b,
    L = Math.hypot(X - x, Z - z)
  k.at((x + X) / 2, 0, (z + Z) / 2, Math.atan2(z - Z, X - x), () => fn(L))
}
function road(k, a, b, bridge, cable) {
  line(k, a, b, (L) => {
    const w = bridge ? 2.54 : 2.86
    k.box(0, -0.077, 0, L + 0.06, 0.106, w, '#c79f81')
    k.box(0, 0.031, 0, L, 0.014, w - 0.25, bridge ? '#dec7ae' : '#f3d9b3', { snow: 0.6 })
    for (const z of [-1, 1]) k.box(0, 0.048, z * 0.88, L, 0.005, 0.044, '#caae8d')
    const n = Math.floor(L / 0.9)
    for (let i = 0; i < n; i++)
      k.box(-L / 2 + ((i + 0.5) * L) / n, 0.048, 0, 0.014, 0.004, w - 0.17, '#dabd9b')
    if (!bridge) return
    for (const z of [-1.12, 1.12]) {
      k.box(0, 0.07, z, L, 0.075, 0.11, jade)
      k.box(0, 0.57, z, L, 0.075, 0.11, jade)
      for (let i = 0; i <= n; i++) k.box(-L / 2 + (i * L) / n, 0.05, z, 0.063, 0.56, 0.063, jade)
      for (const x of [-0.24, 0.24]) {
        k.box(x * L, -0.64, z, 0.64, 0.92, 0.6, cream)
        if (!cable) lampPost(k, x * L, z)
        else {
          k.box(x * L, 0.18, z, 0.36, 4.52, 0.38, cream)
          for (let d = -3; d <= 3; d++)
            if (d) {
              const dx = d * L * 0.07,
                dy = 2.7 + 0.35 * Math.abs(d)
              k.box(x * L + dx / 2, 0.27, z, 0.042, Math.hypot(dx, dy), 0.045, cream, {
                rz: Math.atan2(dx, dy),
                y: 0.27 + dy / 2,
              })
            }
        }
      }
    }
  })
}
const walls = [
  '#e4ae61',
  '#ea8063',
  '#a1bca6',
  '#f8ce90',
  '#d7777d',
  '#8bb7b5',
  '#dfac8f',
  '#e7b661',
  '#f7d8b7',
  '#e6ceaf',
]
const roofs = ['#c4553e', '#9f4b39', '#c15f46', '#397c73', '#914c52']
function skyLine(k, rng) {
  // Palace of Culture silhouette, satellite towers and the pinnacles of the old town
  k.at(-32, 0, -1, 0, () => {
    for (const [w, y, h] of [
      [7, 0, 3.8],
      [5.3, 3.8, 1.4],
      [3.6, 5.2, 5],
      [2.65, 10.2, 1.25],
      [2, 11.45, 1.65],
    ]) {
      k.box(0, y, 0, w, h, w * 0.85, '#d7bf9c')
      for (let side = 0; side < 4; side++)
        k.at(0, y, 0, (side * PI) / 2, () => {
          const a = side % 2 ? w * 0.85 : w,
            b = side % 2 ? w : w * 0.85
          for (let x = -a / 2 + 0.24; x < a / 2 - 0.15; x += 0.5)
            k.box(x, 0.13, b / 2 + 0.02, 0.25, h - 0.22, 0.06, '#957168')
        })
      k.box(0, y + h - 0.12, 0, w + 0.18, 0.18, w * 0.85 + 0.18, cream)
    }
    k.hip(0, 13, 0, 2.38, 1.28, 2.38, jade)
    k.cone(0, 14.2, 0, 0.24, 2.9, cream)
  })
  for (let i = 0; i < 80; i++) {
    const h = 3 + rng() * 6,
      x = -75 + rng() * 135,
      z = -45 - rng() * 17
    if (Math.abs(x - mid(z)) > 7) {
      const w = 3 + rng() * 2
      k.box(x, -0.3, z, w, h, 3, walls[i % 10])
      k.hip(x, h - 0.3, z, w + 0.14, 1.56, 3.3, roofs[i % 5])
      for (let j = 0; j < 3; j++) k.box(x + (j - 1) * 0.92, 0.17, z + 1.54, 0.41, h - 0.87, 0.08, '#888687')
    }
  }
}
function makeWorld(index) {
  const season = seasonOf([3, 6, 9, 0][index]),
    rng = seeded(8353),
    pick = (a) => a[Math.floor(rng() * a.length)]
  const scene = new T.Scene(),
    group = new T.Group()
  scene.add(group)
  const haze = ['#ffe7c9', '#fff1d2', '#ffd7b7', '#e7eaff'][index]
  scene.fog = new T.Fog(haze, 18, 57)
  const sun = lightScene(scene)
  const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  const skyCanvas = document.createElement('canvas')
  skyCanvas.width = 4
  skyCanvas.height = 128
  const ctx = skyCanvas.getContext('2d'),
    grad = ctx.createLinearGradient(0, 0, 0, 128)
  grad.addColorStop(0, ['#7acddd', '#48b8ed', '#efa580', '#9ea8d5'][index])
  grad.addColorStop(0.4, haze)
  grad.addColorStop(1, haze)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 4, 128)
  scene.background = new T.CanvasTexture(skyCanvas)
  scene.background.colorSpace = T.SRGBColorSpace
  const air = typeof makeCityAir === 'function' ? makeCityAir(scene, sun, index) : null
  const kit = () => new Kit({ snow: season.snow * 0.85 })
  const layers = [],
    floor = cityFloor(),
    sights = []
  function mark(word, x, y, z, r = 0.55, venue = -1) {
    const spot = { word, x, y, z, r, venue }
    sights.push(spot)
    return spot
  }
  const put = (k, cast = true, back) => {
    const first = group.children.length
    air?.lights(k, group)
    for (const { m, always } of k.windows) {
      const keep = k.m
      k.m = m
      k.box(0, -0.5, 0, 1, 1, 0.022, always ? '#ffc46d' : '#4c6874', {
        shade: 0.27,
        snow: 0,
        top: always ? '#ffe9ae' : '#94b6bb',
      })
      k.box(0, -0.5, 0.018, 0.055, 1, 0.015, cream, { snow: 0 })
      k.box(0, 0.07, 0.018, 1, 0.05, 0.015, cream, { snow: 0 })
      k.m = keep
    }
    for (const { m, text, w, h, color, back } of k.signs) {
      const c = document.createElement('canvas')
      c.width = 512
      c.height = Math.round((512 * h) / w)
      const b = c.getContext('2d')
      b.fillStyle = back
      b.fillRect(0, 0, c.width, c.height)
      b.fillStyle = color
      b.font = '900 ' + Math.round(c.height * 0.72) + 'px sans-serif'
      b.textAlign = 'center'
      b.textBaseline = 'middle'
      b.fillText(text, 256, c.height * 0.54, 474)
      const map = new T.CanvasTexture(c)
      map.colorSpace = T.SRGBColorSpace
      const face = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }))
      face.applyMatrix4(m)
      group.add(face)
    }
    const mesh = k.mesh(solid, { cast, receive: true })
    group.add(mesh)
    if (back != null) {
      mesh.geometry.computeBoundingBox()
      const box = mesh.geometry.boundingBox
      layers.push({ back, children: group.children.slice(first), box })
    }
    return mesh
  }
  // Embankment slabs and water are skewed consistently with the three crossings.
  const ground = kit()
  const place = (d, y, w, h, c, snow = 1) => {
    for (let z = -76; z <= 76; z += 2) {
      const i = ground.p.length
      ground.box(d, y - h, z, w, h, 2, c, { snow })
      for (let n = i; n < ground.p.length; n += 3) ground.p[n] += mid(ground.p[n + 2])
    }
  }
  for (const s of [-1, 1]) {
    place(s * 55.25, -0.04, 100, 0.9, ['#aecd76', '#9bc966', '#d3bd6f', '#a6b0bd'][index])
    place(s * 5.57, -0.03, 1.47, 0.74, '#eccfa7')
    place(s * 4.83, 0, 0.21, 0.69, cream)
  }
  place(0, -0.48, 10, 0.1, '#44bfc2', 0)
  for (let i = 0; i < 360; i++) {
    const z = rng() * 98 - 52
    ground.box(
      mid(z) + rng() * 8 - 4,
      -0.468,
      z,
      0.05 + rng() * 0.048,
      0.02,
      0.22 + rng() * 0.79,
      pick(['#78d8cd', '#afeadb', '#2fb2bb']),
      { ry: 0.15, snow: 0 },
    )
  }
  put(ground, false)
  const streets = kit(),
    edges = []
  for (const chain of LINKS)
    for (let j = 1; j < chain.length; j++) {
      const path = routePath([chain[j - 1], chain[j]])
      const bridge = BRIDGES.includes(chain)
      for (let i = 1; i < path.length; i++) {
        road(streets, path[i - 1], path[i], bridge, chain === BRIDGES[1])
        edges.push([path[i - 1], path[i]])
        if (i > 1)
          streets.cyl(path[i - 1][0], 0.014, path[i - 1][1], 1.45, 1.45, 0.044, '#efdab6', { seg: 18 })
      }
    }
  for (const [x, z] of Object.values(XY)) streets.cyl(x, 0.012, z, 1.52, 1.52, 0.05, '#ecd3ad', { seg: 18 })
  put(streets, false)
  const nearRoad = (x, z, r) =>
    edges.some(([[a, b], [c, d]]) => {
      const dx = c - a,
        dz = d - b,
        f = T.MathUtils.clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz), 0, 1)
      return Math.hypot(a + dx * f - x, b + dz * f - z) < r
    })
  const busy = [[-32, -1, 5.45]],
    spans = []
  const empty = (x, z, r) =>
    Math.abs(x - mid(z)) > 5.38 + r &&
    !nearRoad(x, z, r + 1.24) &&
    transitClear(x, z, r + 0.27) &&
    busy.every(([a, b, s]) => Math.hypot(x - a, z - b) > r + s)
  const targets = []
  const names = [
    'dom',
    'kawiarnia',
    'zamek',
    'ogród',
    'kwiaciarnia',
    'targ',
    'piekarnia',
    'biblioteka',
    'butik',
    'park',
    'kino',
    'restauracja',
    'siłownia',
    'basen',
    'przystanek',
    'rzeka',
  ]
  for (const [i, id] of VENUES.entries()) {
    const [x, z] = xy(i),
      s = weights[id] || 1,
      dist = id === 'tram' ? 1.8 : id === 'gym' ? 5.36 : id === 'home' ? 4.32 : 4.08,
      Z = z - dist
    const k = kit()
    k.at(x, 0, Z, 0, () => landmark(k, id, season, rng), s)
    const venueSpot = mark(names[i], x, id === 'tram' ? 2.3 : id === 'river' ? 2.8 : 2.95, Z + 1.23, 1.12, i)
    k.box(x, -0.03, z - 1.6, id === 'river' ? 5.9 : 8, 0.052, 6.4, '#ecd2ae')
    for (const dx of [-3.6, 3.6]) {
      if (id === 'river' || (id === 'tram' && dx < 0)) continue
      lampPost(k, x + dx, z - 1.48)
      mark('latarnia', x + dx, 1.88, z - 1.48, 0.5)
      mark('kwiat', x + dx, 0.65, z - 0.46, 0.46)
      if (id !== 'gym' && id !== 'street' && transitClear(x + dx * 1.35, z - 2.8, 0.22))
        k.at(x + dx * 1.35, 0, z - 2.8, 0, () => tree(k, 'linden', 1.38, season, rng))
      k.cyl(x + dx, 0, z - 0.46, 0.36, 0.48, 0.46, '#ae5c43')
      for (let j = 0; j < 7; j++) {
        const a = (j * 6.28) / 7
        k.ball(
          x + dx + 0.26 * Math.cos(a),
          0.58,
          z - 0.46 + 0.26 * Math.sin(a),
          0.18,
          j % 2 ? '#f8888c' : '#f6c445',
          { det: 0 },
        )
      }
    }
    if (air) seasonGarland(k, id, x, z - 1.48, index)
    const mesh = put(k, true, Z)
    mesh.userData.i = i
    // Horizontal paving extends in front of the player. It is not a wall.
    layers.at(-1).box = layers.at(-1).box.clone()
    layers.at(-1).box.max.z = z - 1.09
    venueSpot.target = mesh
    targets.push(mesh)
    busy.push([x, Z, id === 'gym' ? 6.32 : 5.1], [x, z + 1, 3.92])
    spans.push([x, z])
  }
  mark('budynek', -32, 5, 1.7, 2.5)
  mark('ławka', -40.36, 0.71, 20.55, 0.88)
  mark('ławka', -1.44, 0.68, 7.36, 0.71)
  mark('zegar', -17, 4.7, -16.2, 0.69)
  mark('woda', 30, 0.46, 15.2, 1.1)
  for (const [a, b, z] of crossings) {
    for (let xx = a + 0.55; xx < b; xx += 3.2) mark('most', xx, 0.63, z + 1.12, 0.73)
  }
  for (let z = -34; z < 42; z += 3)
    for (const dir of [-1, 1]) mark('rzeka', mid(z) + dir * 3.86, -0.38, z, 1.26)
  const chunk = kit()
  skyLine(chunk, rng)
  put(chunk, true, -1)
  // Fit rows of colourful terraced buildings outside all walking and viewing corridors.
  for (let row = 0; row < 12; row++) {
    let k = kit()
    const z = -36 + row * 6.4
    for (let col = 0; col < 30; col++) {
      if (col % 6 === 0 && k.p.length) {
        put(k, true, z)
        k = kit()
      }
      const x = -60 + col * 3.59 + Math.sin(row * 3) * 1.5
      if (
        !empty(x, z, 1.75) ||
        rng() < 0.23 ||
        spans.some(([a, b]) => Math.abs(a - x) < 4.8 && z > b && z - b < 10)
      )
        continue
      const w = 3.12 + rng() * 0.35
      k.at(x, 0, z, 0, () =>
        townhouse(
          k,
          {
            wall: pick(walls),
            w,
            d: 2.56,
            floors: rng() > 0.58 ? 3 : 2,
            door: 1,
            kind: pick(['bell', 'eaves', 'step', 'tri', 'curve']),
            roof: pick(roofs),
          },
          rng,
        ),
      )
      floor.block(x, z, w / 2 + 0.24, 1.65)
      mark('budynek', x, 2.15, z + 1.3, 1.25)
      put(k, true, z)
      k = kit()
      busy.push([x, z, 1.75])
    }
    if (k.p.length) put(k, true, z)
  }
  for (let row = 0; row < 9; row++) {
    let k = kit()
    for (let j = 0; j < 83; j++) {
      const x = -56 + Math.floor(rng() * 99),
        z = -37 + row * 9 + rng() * 9
      if (!empty(x, z, 0.67) || spans.some(([a, b]) => Math.abs(x - a) < 2.9 && z > b && z - b < 9)) continue
      const size = 0.6 + rng() * 0.69
      k.at(x, 0, z, 0, () => tree(k, pick(['fir', 'linden', 'birch', 'linden']), size, season, rng))
      if (j % 3 === 0) {
        put(k, true, z)
        k = kit()
      }
      floor.block(x, z, 0.38)
      mark('drzewo', x, size * 1.72, z, 0.78)
      busy.push([x, z, 1])
    }
    if (k.p.length) put(k, true, -33 + row * 9)
  }
  // Frame the city in parkland beyond the playable streets, with alleys along both banks.
  for (const side of [-1, 1]) {
    const edge = kit()
    for (let i = 0; i < 320; i++) {
      const x = side < 0 ? -57 - rng() * 31 : 43 + rng() * 32,
        z = rng() * 98 - 52,
        h = 1.1 + rng() * 3.3
      edge.cone(x, 0, z, h * 0.67, h, pick(['#569257', '#3f7352', '#67945c', '#8eb054']), { seg: 6 })
    }
    put(edge)
  }
  const accents = kit()
  for (const [x, z] of spans) {
    for (let j = 0; j < 40; j++) {
      const p = rng() * 10 - 5,
        q = rng() * 4 - 2.2
      accents.box(
        x + p,
        0.067,
        z + q,
        0.044 + 0.05 * rng(),
        0.012,
        0.052,
        pick([cream, '#f1ac9f', '#de926a']),
        { ry: rng() * 3 },
      )
    }
  }
  for (const s of [-1, 1])
    for (let z = -35; z < 42; z += 3)
      if (!nearRoad(mid(z) + s * 5, z, 1.9)) lampPost(accents, mid(z) + s * 5, z)
  put(accents, false)
  const boats = []
  for (const z of [-23, -8, 6, 24]) {
    const k = kit()
    k.box(0, 0, 0, 0.61, 0.26, 1.6, tile)
    k.box(0, 0.26, 0, 0.69, 0.08, 1.72, cream)
    k.cyl(0, 0.3, 0, 0.035, 0.035, 1.89, wood)
    k.slab(
      [
        [0.02, 0.52],
        [0.95, 0.52],
        [0.02, 2.24],
      ],
      -0.03,
      0.03,
      '#fff6df',
    )
    const boat = put(k)
    boat.position.set(mid(z) - 1.2, -0.44, z)
    boats.push(boat)
    mark('łódź', boat.position.x, 0.48, z, 1.03).target = boat
  }
  const boulevard = buildBoulevard({ scene, solid, kit, put, mark, floor, edges })
  // Only scenery is in the cached sun shadow. Actors have contact shadows and move independently.
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -58, right: 58, top: 53, bottom: -53, near: 0.1, far: 132 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias = 0.06
  sun.shadow.bias = -0.00015
  sun.shadow.intensity = 0.48
  sun.shadow.autoUpdate = false
  sun.shadow.needsUpdate = true
  return {
    scene,
    air,
    targets,
    boats,
    floor,
    sights,
    edges,
    boulevard,
    cut(z, x, camera) {
      // Remove only scenery between the subject and the camera, including on the far side after orbiting.
      const all = z === Infinity
      boulevard.sightlines(x, z, camera, all)
      const ray = all
        ? null
        : new T.Raycaster(
            new T.Vector3(x, 1.12, z),
            new T.Vector3().subVectors(camera.position, new T.Vector3(x, 1.12, z)).normalize(),
          ).ray
      const point = new T.Vector3(),
        limit = all ? 0 : camera.position.distanceTo(ray.origin)
      for (const { box, children } of layers) {
        const blocked = !all && ray.intersectBox(box, point) && point.distanceTo(ray.origin) < limit
        for (const node of children) node.visible = !blocked && node.userData.lit !== false
      }
    },
    dispose() {
      air?.dispose()
      boulevard.dispose()
      group.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material !== solid) {
          o.material?.map?.dispose()
          o.material?.dispose()
        }
      })
      solid.dispose()
      sun.shadow.dispose()
      scene.background.dispose()
    },
  }
}

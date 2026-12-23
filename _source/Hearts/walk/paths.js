// All positions here are metres on Warsaw's x/z plane. The painted map still owns venue IDs.
const cityBounds = [-56, -34, 41, 41]
const crossings = BRIDGES.map(([a, b]) => [XY[a][0], XY[b][0], XY[a][1]])
const frontage = {
  home: 4.85,
  cafe: 3.34,
  street: 5.5,
  hall: 4.88,
  florist: 2.55,
  market: 3.6,
  bakery: 2.55,
  library: 3.64,
  shop: 4.1,
  park: 3.65,
  cinema: 3.52,
  bistro: 2.55,
  gym: 5.9,
  pool: 3.87,
  tram: 2.52,
  river: 2.2,
}
const cityDist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const lerpXZ = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const bearing = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1])
const turnDelta = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const clampXZ = (x, l, h) => Math.max(l, Math.min(h, x))
const roadLoops = [
  [
    [-54.5, -17],
    [-37.9, -17],
    [-37.9, 8],
    [-33.27, 16],
    [-33.27, 36.9],
    [-54.5, 36.9],
  ],
  [
    [-24.1, -27.35],
    [15.1, -27.35],
    [15.1, -9],
    [13.2, 0],
    [14.5, 17.7],
    [-20.25, 17.7],
    [-20.25, -7],
    [-24.1, -12],
  ],
  [
    [18.12, -27.8],
    [39, -27.8],
    [39, 23.4],
    [18.12, 23.4],
  ],
]
// An independent tram right of way. The rail deck sits beside the middle footbridge.
const railLine = [
  [-16.4, 26.25],
  [-51.6, 26.25],
  [-51.6, 11.06],
  [-35, 11.06],
  [-34, 3.56],
  [-30, 3.4],
  [-24, 2.35],
  [-9, 2.27],
  [-4, 2.4],
  [16.78, 2.4],
]
const railStops = [
  ['park', -17, 26.25],
  ['cafe', -27, 26.25],
  ['home', -43, 26.25],
  ['tram', -46, 11.06],
  ['shop', -26, 3.95],
  ['library', -10, 3.95],
  ['gym', 18.55, 2.4],
]
function bendLine(points, loop, radius = 3.3) {
  const result = []
  for (let i = 0; i < points.length; i++) {
    const p = points[i],
      a = points[(i + points.length - 1) % points.length],
      b = points[(i + 1) % points.length]
    if (!loop && (i === 0 || i === points.length - 1)) {
      result.push(p)
      continue
    }
    const r = Math.min(radius, cityDist(a, p) * 0.43, cityDist(b, p) * 0.43)
    const l = lerpXZ(p, a, r / cityDist(p, a)),
      u = lerpXZ(p, b, r / cityDist(p, b))
    for (let n = 0; n <= 8; n++) {
      const t = n / 8
      result.push(lerpXZ(lerpXZ(l, p, t), lerpXZ(p, u, t), t))
    }
  }
  if (loop) result.push(result[0])
  return result
}
function linePath(path, loop = false) {
  const pos = [0]
  for (let i = 1; i < path.length; i++) pos.push(pos[i - 1] + cityDist(path[i - 1], path[i]))
  const total = pos.at(-1)
  function at(s) {
    if (!total) return path[0]
    s = loop ? ((s % total) + total) % total : clampXZ(s, 0, total)
    let a = 0,
      b = path.length - 1
    while (b - a > 1) {
      let m = (a + b) >> 1
      if (pos[m] < s) a = m
      else b = m
    }
    return lerpXZ(path[a], path[b], (s - pos[a]) / Math.max(0.000001, pos[b] - pos[a]))
  }
  function nearest(x, z) {
    let dist = Infinity,
      s = 0
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i],
        len = pos[i] - pos[i - 1]
      if (!len) continue
      const t = clampXZ(((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / (len * len), 0, 1)
      const d = cityDist(lerpXZ(a, b, t), [x, z])
      if (d < dist) {
        dist = d
        s = pos[i - 1] + t * len
      }
    }
    return { dist, s }
  }
  return { path, pos, total, at, nearest, turn: (s) => bearing(at(s - 0.32), at(s + 0.32)) }
}
const roads3 = roadLoops.map((points) => linePath(bendLine(points, true), true))
const rail3 = linePath(bendLine(railLine, false, 4))
const tracks3 = [...roads3, rail3]
const railTimetable = railStops.map(([key, x, z]) => ({
  key,
  s: clampXZ(rail3.nearest(x, z).s, 3.85, rail3.total - 3.85),
}))
const transitClear = (x, z, r) =>
  tracks3.every((line, i) => line.nearest(x, z).dist > r + (i === 3 ? 1.26 : 1.55))
function pavement(x, z) {
  if (Math.abs(x - mid(z)) >= 5.02) return true
  return crossings.some(([a, b, h]) => Math.abs(h - z) <= 0.8 && x >= a && x <= b)
}
// One lightweight walkability grid covers both banks. A cell cannot cut across the corner of a wall.
function cityFloor() {
  const [x0, z0, x1, z1] = cityBounds,
    res = 3,
    w = (x1 - x0) * res + 1,
    h = (z1 - z0) * res + 1
  const wall = new Uint8Array(w * h)
  const index = (x, z) => Math.round((z - z0) * res) * w + Math.round((x - x0) * res)
  const coord = (i) => [x0 + (i % w) / res, z0 + Math.floor(i / w) / res]
  for (let i = 0; i < wall.length; i++) if (!pavement(...coord(i))) wall[i] = 1
  const can = (x, z) => x >= x0 && x <= x1 && z >= z0 && z <= z1 && pavement(x, z) && !wall[index(x, z)]
  function block(x, z, rx, rz = rx) {
    const u = Math.max(0, Math.floor((x - rx - x0) * res)),
      v = Math.min(w - 1, Math.ceil((x + rx - x0) * res))
    for (
      let r = Math.max(0, Math.floor((z - rz - z0) * res));
      r <= Math.min(h - 1, Math.ceil((z + rz - z0) * res));
      r++
    )
      if (v >= u) wall.fill(1, r * w + u, r * w + v + 1)
  }
  block(-32, -1, 3.94, 3.48)
  VENUES.forEach((id, i) => {
    const [x, z] = xy(i)
    const depth = id === 'gym' ? 9.5 : id === 'tram' ? 2.17 : id === 'library' ? 6.06 : 6.42
    const gap = id === 'tram' ? 1.18 : id === 'river' ? 2.04 : id === 'gym' ? 1.57 : 1.45
    block(x, z - (depth + gap) / 2, frontage[id] + 0.13, (depth - gap) / 2)
    if (id !== 'river')
      for (const s of [-1, 1]) {
        if (id === 'tram' && s < 0) continue
        block(x + s * 3.6, z - 0.98, 0.53, 1.02)
        if (id !== 'gym' && id !== 'street' && transitClear(x + s * 4.86, z - 2.8, 0.22))
          block(x + s * 4.86, z - 2.8, 0.46)
      }
  })
  function clear(a, b) {
    const n = Math.ceil(cityDist(a, b) * 7)
    for (let i = 1; i <= n; i++) if (!can(...lerpXZ(a, b, i / n))) return false
    return true
  }
  function snap(p, r = 2.35) {
    if (can(...p)) return p
    let best = null,
      dist = r
    const at = [clampXZ(p[0], x0, x1), clampXZ(p[1], z0, z1)]
    const center = index(...at)
    for (let j = -Math.ceil(r * res); j <= r * res; j++)
      for (let i = -Math.ceil(r * res); i <= r * res; i++) {
        const q = coord(center + i + j * w),
          d = cityDist(p, q)
        if (d < dist && can(...q)) {
          best = q
          dist = d
        }
      }
    return best
  }
  function route(a, dest) {
    const b = snap(dest)
    if (!b || !can(...a)) return null
    if (clear(a, b)) return [a, b]
    const s = index(...a),
      goal = index(...b),
      heap = [],
      seen = new Uint8Array(w * h)
    const cost = new Float32Array(w * h).fill(Infinity),
      prev = new Int32Array(w * h).fill(-1)
    function push(i, score) {
      let k = heap.length
      while (k && heap[(k - 1) >> 1][1] > score) {
        heap[k] = heap[(k - 1) >> 1]
        k = (k - 1) >> 1
      }
      heap[k] = [i, score]
    }
    function pop() {
      const i = heap[0][0],
        end = heap.pop()
      if (!heap.length) return i
      let k = 0
      while (k * 2 + 1 < heap.length) {
        let j = 2 * k + 1
        if (j + 1 < heap.length && heap[j + 1][1] < heap[j][1]) j++
        if (heap[j][1] >= end[1]) break
        heap[k] = heap[j]
        k = j
      }
      heap[k] = end
      return i
    }
    cost[s] = 0
    push(s, 0)
    while (heap.length) {
      const i = pop()
      if (seen[i]) continue
      if (i === goal) {
        const chain = [b]
        for (let j = i; j !== s; j = prev[j]) chain.push(coord(j))
        chain.push(a)
        const result = [a]
        for (let j = chain.length - 2; j >= 0; j--) {
          if (j === 0 || !clear(result.at(-1), chain[j - 1])) result.push(chain[j])
        }
        return result
      }
      seen[i] = 1
      const x = i % w,
        y = Math.floor(i / w)
      for (let u = -1; u <= 1; u++)
        for (let v = -1; v <= 1; v++) {
          if (x + u < 0 || x + u >= w || y + v < 0 || y + v >= h) continue
          const k = i + u + v * w
          if (seen[k] || wall[k] || wall[i + u] || wall[i + v * w]) continue
          const alt = cost[i] + (u && v ? Math.SQRT2 : 1)
          if (cost[k] <= alt) continue
          cost[k] = alt
          prev[k] = i
          push(k, alt + Math.hypot((k % w) - (goal % w), Math.floor(k / w) - Math.floor(goal / w)))
        }
    }
    return null
  }
  return { can, block, clear, snap, route }
}

// Compute the crossings from the actual curved track segments. Store arc-length on both approaches.
function trackGates() {
  const gates = []
  for (const lane of roads3)
    for (let i = 1; i < lane.path.length; i++) {
      const [x, z] = lane.path[i - 1],
        [u, v] = lane.path[i],
        dx = u - x,
        dz = v - z
      for (let j = 1; j < rail3.path.length; j++) {
        const [a, b] = rail3.path[j - 1],
          [c, d] = rail3.path[j],
          rx = c - a,
          rz = d - b
        const det = dx * rz - dz * rx
        if (Math.abs(det) < 0.001) continue
        const f = ((a - x) * rz - (b - z) * rx) / det,
          g = ((a - x) * dz - (b - z) * dx) / det
        if (f < 0 || f > 1 || g < 0 || g > 1) continue
        const s = lane.pos[i - 1] + Math.hypot(dx, dz) * f
        if (gates.some((k) => k.lane === lane && Math.abs(k.s - s) < 0.1)) continue
        gates.push({ lane, s, along: rail3.pos[j - 1] + Math.hypot(rx, rz) * g })
      }
    }
  return gates
}

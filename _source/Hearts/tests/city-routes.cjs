// Validate graph projection without a browser. Clearances approximate the building footprints.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm'),
  assert = require('node:assert/strict')
const here = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8')
const source = (f) => here('../' + f)
const world = source('walk/world.js')
const plan = world.slice(world.indexOf('const XY'), world.indexOf('const weights'))
const script = [
  source('city.js').match(/const VENUES=.*/)[0],
  source('streets.js'),
  plan,
  '(' + test.toString() + ')()',
].join('\n;\n')
vm.runInNewContext(script, { console, assert })
function test() {
  const width = {
    home: 5,
    cafe: 3.3,
    street: 5.4,
    hall: 4.7,
    florist: 2.4,
    market: 3.2,
    bakery: 2.4,
    library: 3.5,
    shop: 4,
    park: 3,
    cinema: 3.2,
    bistro: 2.4,
    gym: 5.5,
    pool: 4,
    tram: 3,
    river: 1.9,
  }
  const edgeKey = (a, b) => [a.join(','), b.join(',')].sort().join('→')
  const bridges = new Set(BRIDGES.map(([a, b]) => edgeKey(XY[a], XY[b])))
  const used = new Set()
  assert.equal(bridges.size, 3)
  for (const key of Object.keys(STREETS)) assert(XY[key], key)
  for (const chain of LINKS) {
    const path = routePath(chain)
    for (let j = 1; j < path.length; j++) {
      const a = path[j - 1],
        b = path[j]
      assert(Math.hypot(a[0] - b[0], a[1] - b[1]) > 0)
      for (let i = 0; i < 16; i++) {
        const [x, z] = xy(i),
          id = VENUES[i]
        for (let n = 0; n < 60; n++) {
          const t = n / 60,
            x1 = a[0] + t * (b[0] - a[0]),
            z1 = a[1] + t * (b[1] - a[1])
          const inside =
            Math.abs(x1 - x) < width[id] + 0.48 && z1 < z - 1.95 && z1 > z - (id === 'gym' ? 10 : 6.25)
          assert(!inside, id + ' blocks ' + edgeKey(a, b))
        }
      }
    }
  }
  let count = 0
  for (let from = 0; from < 16; from++)
    for (let to = 0; to < 16; to++) {
      const points = routePath(streetRoute(from, to))
      assert.equal(points[0], xy(from))
      assert.equal(points.at(-1), xy(to))
      for (let j = 1; j < points.length; j++) {
        const a = points[j - 1],
          b = points[j]
        if (Math.sign(a[0] - mid(a[1])) !== Math.sign(b[0] - mid(b[1]))) {
          const key = edgeKey(a, b)
          assert(bridges.has(key), key)
          used.add(key)
        }
      }
      count++
    }
  assert.equal(used.size, 3)
  console.log(count, 'routes,', used.size, 'bridges, building clearance checks passed')
}

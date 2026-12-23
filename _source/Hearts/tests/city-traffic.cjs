// Run real Warsaw geometry and the traffic clock in memory. No account or GPU is needed.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm'),
  assert = require('node:assert/strict')
const read = (f) => fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8')
const kit = vm.runInThisContext(read('walk/kit.js') + ';WarsawKit')
const document = {
  createElement() {
    return {
      getContext() {
        return {
          createLinearGradient() {
            return { addColorStop() {} }
          },
          fillRect() {},
          fillText() {},
        }
      },
    }
  },
}
const script = [
  read('city.js').match(/const VENUES=.*/)[0],
  read('streets.js'),
  read('walk/world.js'),
  read('walk/paths.js'),
  read('walk/boulevard.js'),
  read('walk/neighbours.js'),
  'let shadow=null,walking=null;function shadowBlob(){return new T.Group()}',
  '(' + test.toString() + ')()',
].join('\n;\n')
vm.runInNewContext(
  script,
  {
    console,
    assert,
    document,
    ...kit,
    drawShape: kit.draw,
    words: Object.keys(JSON.parse(read('walk/sights.json'))),
  },
  { filename: 'traffic.js' },
)
function test() {
  let routes = 0
  const locations = new Set()
  for (let season = 0; season < 4; season++) {
    const world = makeWorld(season)
    const { floor, boulevard } = world
    const { moving, railSpots, signals } = boulevard
    assert.equal(railTimetable.length, 7)
    assert.equal(moving.length, 28)
    assert.equal(signals.length, 4)
    assert.equal(world.targets.length, 16)
    assert.equal(crossings.length, 3)
    for (const [x, y, z] of crossings) assert.ok(floor.clear([x, z], [y, z]), 'Blocked crossing ' + z)
    for (let z = -34; z <= 41; z += 0.5) {
      const river = floor.can(mid(z), z)
      assert.equal(
        river,
        crossings.some(([, , b]) => Math.abs(z - b) < 0.81),
        'Invalid river access at ' + z,
      )
    }
    for (const [i, lane] of tracks3.entries()) {
      for (let s = 0; s < lane.total; s += 0.2) {
        const [x, z] = lane.at(s)
        if (Math.abs(x - mid(z)) > 5.3) assert.ok(floor.can(x, z), 'Blocked vehicle ' + i + ' at ' + [x, z])
      }
    }
    for (let i = 0; i < 16; i++) {
      const [x, z] = xy(i)
      assert.ok(floor.can(x - 1.04, z + 0.15) && floor.can(x, z), VENUES[i])
      if (!season)
        for (let j = 0; j < 16; j++) {
          const path = floor.route([x - 1.04, z + 0.15], xy(j))
          assert.ok(path && path.length > 1 && cityDist(path.at(-1), xy(j)) < 0.01, i + ' to ' + j)
          for (let k = 1; k < path.length; k++)
            assert.ok(floor.clear(path[k - 1], path[k]), 'Obstacle on ' + i + ' to ' + j)
          routes++
        }
    }
    assert.ok(!floor.route(xy(0), [-230, 56]))
    assert.ok(!floor.can(-32, -1))
    assert.ok(!floor.can(-43, 19))
    const people = neighbourhood(
      floor,
      Array.from({ length: 27 }, (_, i) => 'person-' + i),
      371,
    )
    assert.equal(new Set(people.map((n) => n.id)).size, 27)
    for (const n of people) {
      assert.ok(n.path.total > 1)
      for (let i = 1; i < n.path.path.length; i++)
        assert.ok(floor.clear(n.path.path[i - 1], n.path.path[i]), n.id)
    }
    boulevard.update(0, ...xy(0), [], false, true)
    const points = world.sights
    locations.add(points.length)
    for (const w of words) {
      const spots = points.filter((s) => s.word === w)
      assert.ok(spots.length && spots.some((s) => floor.snap([s.x, s.z], 5)), w + ' unreachable')
    }
    assert.equal(new Set(points.map((s) => s.word)).size, words.length)
    if (season === 0) {
      const reached = new Set(),
        lights = new Set()
      const parked = moving.map((c) => c.s)
      boulevard.update(0.2, ...xy(0), [], false, true)
      assert.deepEqual(
        moving.map((c) => c.s),
        parked,
      )
      // Take the clock through a whole round trip. Test at 20 Hz with one quiet sidewalk.
      for (let k = 0; k < 2500; k++) {
        boulevard.update(0.05, ...xy(0), [], false, false)
        const s = boulevard.current()
        for (const stop of railTimetable) if (Math.abs(stop.s - s) < 0.02) reached.add(stop.key)
        for (const light of signals) if (light.red) lights.add(light)
        for (const car of moving) {
          const gap =
            ((car.ahead.s - car.s + car.lane.total) % car.lane.total) - (car.length + car.ahead.length) * 0.5
          assert.ok(gap >= 1, 'Queue spacing')
          for (const tram of railSpots)
            assert.ok(Math.hypot(tram.x - car.spot.x, tram.z - car.spot.z) > 1.6, 'Car on tram crossing')
        }
      }
      assert.equal(reached.size, 7)
      assert.equal(lights.size, signals.length)
      // A stationary player at the next crossing should make the approaching vehicle brake.
      const car = moving.find((c) => c.speed > 2.8 && c.lane === roads3[2])
      assert.ok(car)
      const target = car.lane.at(car.s + 5)
      for (let k = 0; k < 40; k++) boulevard.update(0.05, ...target, [], false, false)
      assert.ok(
        cityDist(car.lane.at(car.s), target) > car.length / 2 + 0.75 && car.speed < 0.01,
        'Yield to pedestrians',
      )
    }
    world.dispose()
  }
  console.log(
    routes +
      ' paths, 3 bridges, 27 neighbours, 28 vehicles, 7 tram stops and 4 level crossings. Four seasons, ' +
      [...locations] +
      ' clickable objects, ' +
      words.length +
      ' Polish words.',
  )
}

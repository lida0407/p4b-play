// Standalone balance, compatibility and relationship checks, no browser or account.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm')
const assert = require('node:assert/strict')
const read = (f) => fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8')
const files = JSON.parse(
  read('tools/build.cjs')
    .match(/const scripts=(\[.*?\])\.map/)[1]
    .replaceAll("'", '"'),
)
const code = [
  ...files.map(read),
  'const ARRIVALS=' + read('expansion/cast.json') + ';',
  read('expansion/register.js'),
  read('expansion/groups.js'),
  read('backpack.js'),
  'const CITY_WORDS=' + read('walk/objects.json') + ';',
  'const CITY_SIGHTS=Object.keys(' + read('walk/sights.json') + ');',
  read('walk/discover.js'),
  read('walk/rules.js'),
  '(' + test.toString() + ')()',
].join('\n')
vm.runInNewContext(code, { assert, console }, { filename: 'city-test.js' })
function test() {
  let writes = 0
  globalThis.storeGame = () => writes++
  const prior = { citySeen: { futureWord: 1 }, oldValue: 3 }
  assert.equal(sightCount(prior), 0)
  noteSight(prior, 'missing')
  for (const word of CITY_SIGHTS) {
    noteSight(prior, word)
    noteSight(prior, word, true)
    noteSight(prior, word)
    assert.equal(prior.citySeen[word], 2)
  }
  assert.equal(sightCount(prior), 48)
  assert.equal(writes, 96)
  assert.equal(prior.citySeen.futureWord, 1)
  assert.equal(prior.oldValue, 3)
  const g = newGame('alex', 0, 10)
  assert.equal(streetTotal(g), 0)
  assert.equal(walkPartner(g), null)
  assert.equal(changeOrder(g), null)
  assert.equal(roomOrder(g).join(), CITY_DECOR.join())
  assert.equal(activeDelivery(g), null)
  assert.equal(visitingPartners(g).length, 0)
  const fresh = JSON.stringify(g)
  for (const [place, list] of Object.entries(CITY_WORDS)) {
    assert.equal(streetDeck(g, place, 42).length, list.length)
    if (JOBS[place])
      assert.deepEqual(
        JOBS[place].stock.map((row) => row[0]),
        list,
      )
    for (const word of list) {
      assert.ok(markStreetWord(g, place, word, false))
      assert.equal(streetDeck(g, place, 4)[0], word)
      assert.ok(markStreetWord(g, place, word, true, true))
      assert.equal(streetDeck(g, place, 9999)[0], word)
      assert.ok(markStreetWord(g, place, word, true))
    }
    assert.equal(g.cityWords[place].miss, 0)
    assert.equal(streetCount(g, place), list.length)
  }
  assert.equal(streetTotal(g), 60)
  const { cityWords, ...base } = g
  assert.equal(JSON.stringify(base), fresh)
  assert.equal(markStreetWord(g, 'home', 'fake', true), false)
  const accounts = {}
  for (const [k, item] of Object.entries(GOODS)) {
    const shop = newGame('ola')
    shop.coins = item[3]
    assert.equal(shopAtStop(shop, k), false)
    shop.pos = VENUES.indexOf(item[4])
    assert.ok(shopAtStop(shop, k))
    assert.equal(shop.coins, 0)
    assert.equal(shop.bag[k], 1)
    assert.equal(shopAtStop(shop, k), false)
    shop.coins = 100
    shop.stage = 'work'
    assert.equal(shopAtStop(shop, k), false)
  }
  for (const k of Object.keys(ERRANDS)) {
    const g = newGame('alex', 0, 313199)
    assert.ok(chooseDelivery(g, k))
    const { day, who, to } = g.delivery
    assert.ok(PAL_IDS.includes(who) && who !== g.me)
    assert.ok(VENUES.includes(to) && to !== GOODS[k][4])
    assert.equal(chooseDelivery(g, 'film'), false)
    assert.equal(deliveryStop(g), GOODS[k][4])
    assert.ok(dropDelivery(g))
    assert.ok(chooseDelivery(g, k))
    g.pos = VENUES.indexOf(deliveryStop(g))
    assert.ok(shopAtStop(g, k))
    assert.equal(deliveryStop(g), to)
    assert.equal(atRecipient(g, k), false)
    g.pos = VENUES.indexOf(to)
    assert.ok(atRecipient(g, k))
    assert.equal(!!atRecipient(g, 'fake'), false)
    const t = errandTask(g, k)
    assert.equal(answerErrand(g, k, day, 0, (t.answer + 1) % 3), false)
    assert.equal(answerErrand(g, k, day, 0, t.answer), true)
    const r = JSON.parse(JSON.stringify(g))
    assert.ok(atRecipient(r, k))
    assert.equal(errandTask(r, k).step, 1)
    assert.equal(answerErrand(r, k, day, 1, errandTask(r, k).answer), true)
    assert.equal(r.coins, 25)
    assert.equal(r.bag[k] || 0, 0)
    assert.equal(activeDelivery(r), null)
    assert.equal(chooseDelivery(r, k), false)
    assert.equal(answerErrand(r, k, day, 1, t.answer), null)
    r.day++
    assert.equal(activeDelivery(r), null)
    assert.ok(chooseDelivery(r, k))
    r.day++
    assert.equal(activeDelivery(r), null)
  }
  for (const job of JOB_IDS) {
    const covers = new Set()
    for (let i = 0; i < 18; i++) {
      const g = newGame('maja', 0, 311)
      g.day = 6
      startShift(g, job)
      g.shift.level = Math.floor(i / 6)
      g.shift.number = (i % 6) + 1
      for (let task = 0; task < 4; task++) {
        assert.equal(changeOrder(g), null)
        for (const target of shiftTask(g).targets) assert.ok(tryWork(g, target))
        nextDuty(g)
      }
      const wage = g.shift.wage,
        coins = g.coins
      const t = changeOrder(g)
      covers.add(t.total)
      assert.equal(t.options.length, 3)
      assert.equal(new Set(t.options).size, 3)
      assert.ok(t.options.includes(t.due))
      assert.equal(t.cash - t.total, t.due)
      assert.equal(makeChange(g, 999), null)
      const miss = JSON.parse(JSON.stringify(g)),
        bad = t.options.find((n) => n !== t.due)
      assert.equal(makeChange(miss, bad), false)
      assert.equal(makeChange(miss, bad), null)
      assert.ok(makeChange(miss, t.due))
      assert.equal(miss.coins, coins)
      assert.ok(makeChange(g, t.due))
      assert.equal(g.coins, coins + 2)
      assert.equal(g.shift.wage, wage)
      assert.equal(makeChange(g, t.due), null)
      assert.equal(workLog(g).tip, 2)
      assert.ok(nextSlot(g))
      assert.ok(startShift(g, job))
      for (let task = 0; task < 4; task++) {
        for (const target of shiftTask(g).targets) assert.ok(tryWork(g, target))
        nextDuty(g)
      }
      const balance = g.coins
      assert.equal(changeOrder(g).tip, 0)
      assert.ok(makeChange(g, changeOrder(g).due))
      assert.equal(g.coins, balance)
    }
    assert.equal(covers.size, CASH_AMOUNTS.length)
  }
  g.coins = 500
  for (const k of CITY_DECOR) {
    assert.ok(buyDecor(g, k))
    assert.equal(buyDecor(g, k), false)
  }
  const money = g.coins
  assert.ok(moveFurniture(g, 'pot', 5))
  assert.equal(roomOrder(g)[0], 'table')
  assert.equal(roomOrder(g)[5], 'pot')
  assert.ok(toggleDecor(g, 'pot'))
  assert.equal(moveFurniture(g, 'pot', 0), false)
  assert.equal(money, g.coins)
  g.flat.layout = ['chair', 'chair', 'unknown']
  assert.equal(roomOrder(g).length, 6)
  assert.equal(roomOrder(g)[0], 'chair')
  let pairs = 0
  for (const me of IDS) {
    const g = newGame(me)
    for (const id of IDS.filter((key) => key !== me)) {
      const f = g.friends[id]
      f.dating = true
      assert.ok(visitingPartners(g).includes(id))
      g.stage = 'visit'
      g.visit = { id, key: 'cafe', done: true }
      assert.equal(walkPartner(g), null)
      f.n = 5
      assert.ok(localDate(g))
      assert.equal(walkPartner(g), null)
      assert.ok(chooseDate(g, 0))
      assert.equal(walkPartner(g), id)
      const before = JSON.stringify([g.scene, g.visit, g.friends, g.day, g.coins, g.pos])
      for (const key of Object.keys(DATE_SPOTS)) {
        const chat = CHATS[id][0]
        assert.ok(saveDateStamp(g, id, key, chat, 1))
        assert.equal(saveDateStamp(g, id, key), false)
        assert.deepEqual(savedWalkLine(g, id, key), [chat.question, ...chat.answers[1]])
      }
      assert.equal(before, JSON.stringify([g.scene, g.visit, g.friends, g.day, g.coins, g.pos]))
      g.partner = IDS.find((k) => k !== id && k !== me)
      assert.equal(walkPartner(g), null)
      g.stage = 'town'
      assert.ok(!visitingPartners(g).includes(id))
      g.partner = null
      g.visit = null
      g.scene = null
      pairs++
    }
    accounts[me] = {
      cityWords,
      citySeen: prior.citySeen,
      citySpot: [364, 15, -4393, 3122, -305],
      dateWalks: g.dateWalks,
      layout: CITY_DECOR,
      delivery: cityOffers(g)[0],
    }
    for (const id of PAL_IDS) {
      g.stage = 'local'
      g.scene = { step: 1, id }
      assert.equal(walkPartner(g), null)
      assert.equal(saveDateStamp(g, id, 'river'), false)
    }
  }
  assert.equal(pairs, 182)
  const extra = JSON.stringify(accounts).length * 3
  assert.ok(extra < 300000)
  console.log(
    '60 shop objects, 48 street words, 16 goods, 9 routes, 72 till orders plus weekend shifts, 6 furniture slots,',
    pairs,
    'pair directions. Upper sample for new collections across 3 × 14 slots:',
    extra,
    'characters.',
  )
}

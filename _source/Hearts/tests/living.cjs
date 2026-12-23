// Test the story rules independently of graphics, sound and the account service.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm')
const assert = require('node:assert/strict')
const read = (f) => fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8')
const scripts = JSON.parse(
  read('tools/build.cjs')
    .match(/const scripts=(\[.*?\])\.map/)[1]
    .replaceAll("'", '"'),
)
const code = [
  ...scripts.map(read),
  'const ARRIVALS=' + read('expansion/cast.json') + ';',
  read('expansion/register.js'),
  read('expansion/groups.js'),
  read('backpack.js'),
  'const CITY_WORDS=' + read('walk/objects.json') + ';',
  'const CITY_SIGHTS=Object.keys(' + read('walk/sights.json') + ');',
  read('walk/rules.js'),
  'const SENTENCE_SOUNDS=' + read('speaking/sentences.json') + ';',
  'const railStops=' + read('walk/paths.js').match(/const railStops = (\[[\s\S]*?\n\])/)[1] + ';',
  ...['schedule', 'bonds', 'missions', 'conversations', 'panels', 'venue'].map((f) =>
    read('living/' + f + '.js'),
  ),
  '(' + verify.toString() + ')()',
].join('\n;\n')
vm.runInNewContext(code, { assert, console }, { filename: 'warsaw-life.js' })
function verify() {
  const all = Object.keys(CITIZENS),
    scheduleTasks = new Set(),
    weather = new Set()
  const same = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b))
  const at = (g, k) => {
    g.pos = VENUES.indexOf(k)
  }
  assert.equal(all.length, 28)
  assert.equal(IDS.length, 14)
  assert.equal(Object.keys(CITY_TRAILS).length, 10)
  same(Object.keys(CITY_LIVES).sort(), all.slice().sort())
  same(
    railStops.map((r) => r[0]),
    LINE_NINE,
  )
  let timetables = 0,
    connections = 0,
    chapters = 0,
    steps = 0
  for (const id of all) {
    const [work, hobby, friend, evening] = CITY_LIVES[id]
    assert.ok(CITIZENS[friend] && id !== friend && [work, hobby, evening].every((k) => VENUES.includes(k)))
    assert.ok(CAST[id]?.secret || PAL_SECRETS[id], id)
  }
  for (const me of IDS) {
    const g = newGame(me, 0, 350 + me.length)
    for (const day of [1, 2, 6, 7, 23, 42, 91, 92, 114, 181, 182, 183, 240, 274, 320, 364]) {
      g.day = day
      for (let p = 0; p < 4; p++) {
        const copy = JSON.stringify(g)
        const rows = citySchedule(g, p)
        same(rows, citySchedule(g, p))
        same(
          rows.slice(0, 16).map((r) => r.k),
          VENUES,
        )
        same(rows.map((r) => r.id).sort(), all.filter((id) => id !== me).sort())
        for (const r of rows) {
          assert.ok(VENUES.includes(r.k) && VENUES.includes(r.from))
          scheduleTasks.add(r.task)
        }
        weather.add(citySky(g))
        assert.equal(JSON.stringify(g), copy)
        timetables++
      }
    }
    for (const id of all) {
      if (id === me) continue
      const c = newGame(me, 0, 128)
      c.day = 9
      assert.equal(cityClue(c, id), null)
      assert.equal(cityInvitation(c, id), null)
      const q = CHATS[id][0]
      assert.equal(rememberStreet(c, id, q.key, 2), false)
      assert.ok(rememberStreet(c, id, q.key, 1))
      assert.equal(lastStreet(c, id).line, q.answers[1][0])
      assert.ok(rememberStreet(c, id, q.key, 0))
      assert.equal(cityNotes(c, id).visits, 1)
      const friend = introduceResident(c, id)
      assert.ok(friend && friend !== id && friend !== me && metInTown(c, friend))
      assert.equal(introduceResident(c, id), false)
      const offer = cityInvitation(c, id)
      assert.ok(offer && !offer.date && VENUES.includes(offer.at) && offer.at !== 'home')
      const balance = c.coins
      assert.equal(keepCityPlan(c, false), false)
      assert.ok(answerCityInvite(c, id, true))
      assert.equal(answerCityInvite(c, id, true), false)
      assert.equal(keepCityPlan(c, false), false)
      for (let t = 0; t < 4; t++) assert.equal(citySchedule(c, t)[VENUES.indexOf(offer.at)].id, id)
      at(c, offer.at)
      assert.equal(keepCityPlan(c, true), false)
      assert.ok(keepCityPlan(c, false))
      assert.equal(keepCityPlan(c, false), false)
      assert.equal(hearts(cityTie(c, id)), 1)
      assert.equal(joinCityWalk(c, id, true), false)
      assert.equal(snapCityWalk(c), false)
      assert.equal(walkingBuddy(c).hand, false)
      same(
        citySchedule(c)
          .map((r) => r.id)
          .sort(),
        all.filter((x) => x !== me).sort(),
      )
      assert.equal(citySchedule(c).find((r) => r.id === id).task, 'With you')
      assert.equal(joinCityWalk(c, friend), false)
      at(c, 'home')
      assert.ok(snapCityWalk(c))
      assert.equal(snapCityWalk(c), false)
      for (let i = 0; i < 2; i++) {
        const clue = cityClue(c, id)
        assert.equal(clue.count, i)
        assert.ok(!gatherClue(c, id))
        at(c, clue.key)
        assert.ok(gatherClue(c, id))
      }
      assert.equal(gatherClue(c, id), false)
      assert.equal(cityClue(c, id).count, 2)
      assert.ok(finishCityWalk(c))
      assert.equal(walkingBuddy(c), null)
      assert.equal(c.coins, balance)
      assert.equal(c.day, 9)
      assert.equal(c.stage, 'town')
      assert.equal(cityTie(c, id).n, 0)
      connections++
      if (c.pals[id]) {
        assert.equal(cityDateReady(c, id), false)
        assert.equal(canHoldPaws(c, id), false)
        continue
      }
      Object.assign(c.friends[id], { n: 5, dating: true, dates: 2 })
      c.day++
      assert.equal(invitationFrom(c), id)
      assert.ok(joinCityWalk(c, id, true))
      assert.ok(walkingBuddy(c).hand)
      finishCityWalk(c)
      assert.ok(answerCityInvite(c, id, true))
      at(c, appointment(c).at)
      assert.ok(keepCityPlan(c, true))
      assert.equal(c.visit.id, id)
      assert.ok(!cityPictures(c).some((p) => p.kind === 'date'))
      assert.equal(canGoOut(c), false)
      const d = drill(c)
      assert.ok(tryDaily(c, d.list.indexOf(d.answer)))
      assert.ok(canGoOut(c))
      assert.ok(localDate(c))
      assert.ok(chooseDate(c, 0))
      assert.equal(c.friends[id].dates, 3)
      assert.equal(cityPictures(c)[0].kind, 'date')
      assert.equal(chooseDate(c, 0), false)
      chapters++
    }
  }
  for (const task of ['Heading home', 'At work', 'Shopping', 'Meeting friends', 'Training'])
    assert.ok(scheduleTasks.has(task))
  for (const sky of ['Snow', 'Clear', 'Rain', 'Autumn leaves', 'Blossom']) assert.ok(weather.has(sky))
  const g = newGame('alex', 0, 55)
  g.warsaw = { future: 77, met: { zofia: { laterVersion: 'keep' } } }
  const bends = {}
  const originalDay = JSON.stringify([g.pals, g.friends, g.bag, g.progress, g.shift, g.day])
  for (const [id, [, , , plan]] of Object.entries(CITY_TRAILS)) {
    assert.ok(beginTrail(g, id))
    assert.equal(beginTrail(g, id), false)
    for (const q of plan) {
      const r = currentTrail(g)
      same(r.step, q)
      assert.equal(progressTrail(g, q.op, 'bogus'), false)
      const selected = q.turn || q.item || q.word || q.k
      if (q.op === 'turn') {
        bends[id] = q.turn
        assert.equal(plan[r.i + 1].k, q.to)
        assert.equal(q.angle > 0, q.turn === 'prawo')
        assert.ok(Math.abs(q.angle) > 0.9)
      }
      if (q.op === 'ride') {
        assert.ok(LINE_NINE.includes(q.from) && LINE_NINE.includes(q.k))
        assert.ok(transitClue(q.from, q.k).d > 0)
        assert.equal(progressTrail(g, 'ride', q.k, 'bogus'), false)
      }
      if (q.op === 'item') {
        assert.ok(CITY_WORDS[q.k].includes(q.item))
        assert.ok(venueItems(g, q.k, 0).includes(q.item))
      }
      if (q.op === 'scene') assert.ok(ROLE_SCENES[q.k])
      if (q.op === 'sight') assert.ok(CITY_SIGHTS.includes(q.word))
      if (['stop', 'sight', 'ride'].includes(q.op)) assert.ok(trailChoices(g, r).includes(q.word || q.k))
      if (q.k) {
        at(g, q.k === 'cafe' ? 'shop' : 'cafe')
        assert.equal(progressTrail(g, q.op, selected, q.from), false)
        at(g, q.k)
      }
      assert.equal(progressTrail(g, q.op, selected, q.from), plan.at(-1) === q ? 'done' : 'next')
      steps++
    }
    assert.equal(currentTrail(g), null)
    assert.equal(g.warsaw.stamps[id], 1)
  }
  same(bends, { letters: 'lewo', garden: 'prawo', swim: 'lewo', show: 'prawo' })
  assert.equal(g.coins, 23)
  assert.equal(cityPictures(g).length, 8)
  assert.equal(JSON.stringify([g.pals, g.friends, g.bag, g.progress, g.shift, g.day]), originalDay)
  assert.equal(g.warsaw.future, 77)
  assert.equal(g.warsaw.met.zofia.laterVersion, 'keep')
  assert.ok(!g.delivery)
  assert.equal(beginTrail(g, 'constructor'), false)
  assert.equal(Object.keys(ROLE_SCENES).length, 15)
  for (const k of VENUES.filter((k) => k !== 'home')) {
    assert.ok(CITIZENS[roomHost(g, k)] && roomHost(g, k) !== g.me)
    assert.ok(ROLE_GOALS[k].length === 2)
    same([...roleChoices(g, k, 0), ...roleChoices(g, k, 1)].sort(), [0, 1, 2, 3, 4, 5])
    for (const s of CITY_LINES[k]) assert.ok(SENTENCE_SOUNDS[pl(s)]?.[0])
    for (const i of [0, 1, 2]) assert.ok(sceneLine(g, k, i).includes('|'))
    at(g, 'home')
    assert.equal(completeScene(g, k), false)
    assert.equal(paySentence(g, k, 0, 'strong'), 0)
    at(g, k)
    assert.ok(completeScene(g, k))
    for (let i = 0; i < 2; i++) {
      const was = phraseTotal(g)
      assert.equal(paySentence(g, k, i, 'unclear'), 0)
      assert.equal(paySentence(g, k, i, 'close'), was < 6 ? 1 : 0)
      assert.equal(paySentence(g, k, i, 'strong'), was < 6 ? 1 : 0)
      assert.equal(paySentence(g, k, i, 'strong'), 0)
    }
  }
  assert.equal(g.coins, 29)
  assert.equal(phraseTotal(g), 6)
  assert.equal(sceneCount(g), 15)
  assert.ok(moveClock(g, 2))
  assert.equal(moveClock(g, 0), false)
  assert.equal(moveClock(g, 1), false)
  assert.equal(cityHour(g), 2)
  g.day++
  assert.equal(cityHour(g), 0)
  assert.equal(phraseTotal(g), 0)
  assert.ok(incomingLetter(g))
  assert.ok(openCityLetters(g))
  assert.equal(openCityLetters(g), false)
  const letter = cityPictures(g)[0]
  assert.equal(letter.kind, 'letter')
  assert.equal(replyToPhoto(g, g.me, 0), false)
  assert.equal(replyToPhoto(g, letter.id, 2), false)
  assert.ok(replyToPhoto(g, letter.id, 0))
  assert.equal(replyToPhoto(g, letter.id, 1), false)
  assert.equal(letter.reply, 0)
  const restored = JSON.parse(JSON.stringify(g))
  assert.equal(replyToPhoto(restored, letter.id, 0), false)
  assert.ok(restored.lessons.some((r) => r.line === letterChat(restored, letter).answers[0][1]))
  restored.day++
  assert.ok(openCityLetters(restored))
  const prev = cityPictures(restored)[0]
  restored.day++
  assert.equal(replyToPhoto(restored, prev.id, 0), false)
  restored.stage = 'evening'
  assert.ok(openCityLetters(restored))
  assert.ok(replyToPhoto(restored, cityPictures(restored)[0].id, 1))
  same(cityPictures(restored).map((p) => p.kind).length, 8)
  for (const choice of [0, 1, 2]) {
    const h = newGame('leon')
    Object.assign(h.friends.ola, { n: 5, dating: true })
    Object.assign(h.friends.alex, { n: 5, dating: true })
    h.partner = 'ola'
    assert.equal(cityDateReady(h, 'alex'), false)
    assert.equal(invitationFrom(h), 'ola')
    h.morning = { date: true }
    assert.equal(cityDateReady(h, 'ola'), false)
    assert.equal(cityHour(h), 1)
    h.morning = null
    h.partner = null
    assert.ok(answerCityInvite(h, 'ola', true))
    h.day++
    assert.equal(cityConcern(h).kind, 'late')
    assert.ok(settleConcern(h, choice))
    assert.equal(settleConcern(h, choice), false)
    assert.equal(hearts(h.friends.ola), choice === 2 ? 9 : 10)
    assert.ok(answerCityInvite(h, 'ola', true))
    at(h, appointment(h).at)
    assert.ok(keepCityPlan(h, true))
    const d = drill(h)
    tryDaily(h, d.list.indexOf(d.answer))
    assert.ok(localDate(h))
    assert.ok(chooseDate(h, 0))
    assert.equal(cityConcern(h).id, 'alex')
    assert.equal(settleConcern(h, choice), false)
    assert.ok(startEvening(h))
    assert.ok(settleConcern(h, choice))
    assert.equal(cityConcern(h), null)
  }
  console.log(
    {
      timetables,
      connections,
      chapters,
      steps,
      scenes: sceneCount(g),
      languageBonus: phraseTotal({ ...g, day: 1 }),
    },
    'clock, choices, missed plans, jealousy, exclusivity, future fields and payout limits passed',
  )
}

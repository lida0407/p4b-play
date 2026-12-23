// Restore the last release exactly, then use the visible controls in an isolated browser.
const path = require('node:path'),
  fs = require('node:fs'),
  assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url'),
  { chromium, webkit } = require('playwright')
const file = pathToFileURL(
  path.resolve(process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html')),
).href
const released = fs.readFileSync(path.join(__dirname, 'fixtures/released-5f8d575.json'), 'utf8')
const prior = JSON.parse(released)
async function test(engine, flat) {
  const b = await engine.launch(
    engine === chromium
      ? {
          args: ['--mute-audio', '--enable-unsafe-swiftshader', ...(flat ? ['--disable-webgl'] : [])],
          executablePath: process.env.CHROME || undefined,
        }
      : {},
  )
  let step = 'start'
  try {
    const errors = []
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })
    p.setDefaultTimeout(15500)
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.warn(e.stack?.slice(0, 440))
    })
    p.on('console', (m) => {
      if (!flat && m.text().includes('Using painted Warsaw')) errors.push(m.text())
    })
    await p.route(/^https?:/, (r) => {
      errors.push(r.request().url())
      return r.abort()
    })
    await p.addInitScript(() => {
      HTMLMediaElement.prototype.play = async () => {}
      window.AudioContext = window.webkitAudioContext = undefined
      const set = Storage.prototype.setItem
      Storage.prototype.setItem = function (k, v) {
        if (k !== 'p4b.hearts.1') throw Error('Unexpected game key ' + k)
        return set.apply(this, arguments)
      }
      for (const key of ['removeItem', 'clear'])
        Storage.prototype[key] = () => {
          throw Error('Unexpected removal')
        }
    })
    const ev = (fn, v) => p.evaluate(fn, v)
    const tap = (sel) => p.locator(sel).first().tap()
    const ready = async () => {
      if (flat) await p.waitForFunction(() => walkUnavailable || game?.cityView !== true)
      else await p.waitForSelector('#cw:not([hidden]) > canvas')
    }
    const doLife = (k, id = '', n = '') =>
      tap(
        '#sheet [data-do="life-' +
          k +
          '"]' +
          (id ? '[data-id="' + id + '"]' : '') +
          (n !== '' ? '[data-n="' + n + '"]' : ''),
      )
    const today = () => tap((flat ? '#app' : '#cw') + ' [data-do=life-today]')
    const close = () => tap('#sheet .modalTitle [data-do=close]')
    const load = () => ev(() => localStorage.getItem('p4b.hearts.1'))
    const save = async () => JSON.parse(await load())
    const reload = async () => {
      await p.reload()
      await ready()
    }
    await p.goto(file)
    await ev((v) => localStorage.setItem('p4b.hearts.1', v), released)
    await reload()
    assert.equal(await load(), released)
    await tap(flat ? '#app [data-do=directory]' : '#cw [data-city=places]')
    await doLife('today')
    assert.equal(await load(), released)
    await doLife('hour', '', 1)
    assert.deepEqual(
      await ev(() => [game.day, game.coins, cityHour(game), game.citySeen.tramwaj]),
      [1, 8, 1, 2],
    )
    await doLife('trails')
    await doLife('offer', 'rolls')
    await doLife('start', 'rolls')
    await doLife('stop', await ev(() => trailChoices(game, currentTrail(game)).find((k) => k !== 'bakery')))
    assert.equal(await ev(() => currentTrail(game).i), 0)
    await doLife('stop', 'bakery')
    await doLife('task', 'bakery')
    if (!flat) await p.waitForSelector('.lifeVenue canvas')
    await tap('#sheet .lifeVariants [data-word="chleb"]')
    await p.waitForSelector('#lookup[open]')
    await tap('[data-do=word-close]')
    await doLife('send', 'bakery', 1)
    assert.equal(await ev(() => cityRoom.turn), 0)
    await doLife('send', 'bakery', 0)
    await doLife('send', 'bakery', 4)
    assert.equal(await ev(() => currentTrail(game).i), 2)
    await reload()
    assert.deepEqual(
      await ev(() => [cityHour(game), sceneCount(game), currentTrail(game).i, game.pos]),
      [1, 1, 2, 6],
    )
    await today()
    await doLife('trails')
    await doLife('task', 'bakery')
    const pick = async (right) => {
      const slot = await ev((ok) => cityRoom.items.findIndex((w) => (w === cityRoom.target) === ok), right)
      await tap('#sheet .cityOptions [data-do=city-target][data-id="' + slot + '"]')
    }
    await pick(false)
    assert.equal(await ev(() => currentTrail(game).i), 2)
    await pick(true)
    await doLife('trails')
    await doLife('stop', 'cafe')
    await p.waitForFunction(() => !currentTrail(game) && !!game.warsaw.stamps?.rolls)
    const migrated = await save(),
      g = migrated.slots.alex,
      original = prior.slots.alex
    assert.equal(g.coins, original.coins + 3)
    for (const key of [
      'bag',
      'friends',
      'pals',
      'delivery',
      'progress',
      'diary',
      'day',
      'stage',
      'savedWords',
      'wear',
      'citySeen',
    ])
      assert.deepEqual(g[key], original[key], key)
    assert.deepEqual(migrated.extraProfiles, prior.extraProfiles)
    assert.equal(g.warsaw.photos[0].id, 'bruno')
    assert.equal(g.warsaw.stamps.rolls, 1)
    await doLife('today')
    await doLife('photos')
    assert.ok(await p.locator('.lifeLetter .lifeCut').count())
    await close()
    console.log(
      engine.name(),
      flat ? 'painted' : '3D',
      'released save, active order, second profile, bakery, dictionary, reload, wrong place, wrong item, no mic, photo passed',
    )
    step = 'crossing'
    await today()
    await doLife('trails')
    await doLife('offer', 'crossing')
    await doLife('start', 'crossing')
    await doLife('stop', 'shop')
    await doLife('ride', 'library')
    assert.deepEqual(await ev(() => [currentTrail(game).i, VENUES[game.pos]]), [1, 'library'])
    await doLife('board')
    await doLife('ride', 'gym')
    assert.deepEqual(await ev(() => [currentTrail(game).i, VENUES[game.pos]]), [2, 'gym'])
    if (flat) await doLife('sight', 'most')
    else {
      await doLife('seek')
      const focus = '.streetPin.focused'
      await p.waitForSelector(focus)
      if (await p.locator(focus + '.lead').count()) await tap(focus + '.lead')
      await tap(focus + ':not(.lead)')
      await tap('#cw .cw-inspector [data-do=life-trails]')
    }
    await doLife('stop', 'river')
    await doLife('task')
    await doLife('send', 'river', 1)
    await doLife('send', 'river', 3)
    await doLife('finished')
    assert.equal(await ev(() => game.warsaw.finish.gain), 0)
    assert.equal(await ev(() => game.coins), 11)
    await close()
    console.log(engine.name(), 'wrong tram stop and recovery, sight, free second mission passed')

    step = 'meeting'
    await today()
    await doLife('people')
    await doLife('person', 'bruno')
    await doLife('chat')
    await doLife('chat-reply', '', 1)
    await doLife('person', 'bruno')
    const newcomer = await ev(() => introduceable(game, 'bruno'))
    assert.ok(newcomer && newcomer !== 'ola')
    await doLife('intro')
    assert.equal(await ev((id) => cityNotes(game, id).intro, newcomer), 'bruno')
    await doLife('people')
    await doLife('person', 'ola')
    await doLife('accept')
    const plan = await ev(() => appointment(game))
    assert.ok(plan.at && plan.id === 'ola' && !plan.date)
    await doLife('meet')
    await doLife('keep')
    assert.deepEqual(
      await ev(() => [walkingBuddy(game)?.id, hearts(game.friends.ola), game.day, game.stage]),
      ['ola', 1, 1, 'town'],
    )
    await reload()
    assert.deepEqual(await ev(() => [walkingBuddy(game)?.id, cityNotes(game, 'bruno').reply]), ['ola', 1])
    await today()
    await doLife('person', 'ola')
    for (let j = 0; j < 2; j++) {
      if (await p.locator('#sheet [data-do=life-search]').count()) await doLife('search')
      await doLife('clue')
    }
    assert.equal(await ev(() => cityNotes(game, 'ola').clues), 2)
    assert.ok((await p.locator('#sheet').innerText()).includes(await ev(() => CAST.ola.secret)))
    assert.ok(await ev(() => cityPictures(game).some((p) => p.kind === 'walk')))
    await doLife('leave')
    await close()
    step = 'date'
    await ev(() => {
      game.day = 6
      Object.assign(game.friends.ola, { n: 5, dating: true, dates: 2 })
      redraw(false)
    })
    await today()
    await doLife('person', 'ola')
    await doLife('hands')
    assert.ok(await ev(() => walkingBuddy(game)?.hand))
    await close()
    await reload()
    assert.equal(await ev(() => walkingBuddy(game)?.hand), true)
    step = 'photo replies'
    await today()
    await doLife('photos')
    const writer = await ev(() => cityPictures(game)[0].id)
    assert.equal(await p.locator('#sheet [data-do=life-mail-reply]').count(), 2)
    await doLife('mail-reply', writer, 0)
    await reload()
    await today()
    await doLife('photos')
    assert.equal(await p.locator('#sheet [data-do=life-mail-reply]').count(), 0)
    const answerLine = await ev(() => {
      const f = cityPictures(game)[0]
      return f.reply === 0 && pl(letterChat(game, f).answers[0][1])
    })
    assert.ok(answerLine && (await p.locator('#sheet').innerText()).includes(answerLine))
    await close()
    step = 'date'
    await today()
    await doLife('person', 'ola')
    await doLife('accept')
    await doLife('meet')
    await doLife('date')
    assert.deepEqual(
      await ev(() => [game.stage, game.visit.id, game.visit.appointment, game.friends.ola.dates]),
      ['visit', 'ola', true, 2],
    )
    const answer = await ev(() => {
      const q = drill(game)
      return q.list.indexOf(q.answer)
    })
    await tap('#app [data-do=daily][data-n="' + answer + '"]')
    await tap('#app [data-do=local-date]')
    await tap('#app [data-do=date-choice][data-n="1"]')
    assert.equal(await ev(() => game.friends.ola.dates), 3)
    await tap('#app [data-do=afternoon]')
    assert.deepEqual(
      await ev(() => [game.stage, cityHour(game), !!game.morning.date, cityDateReady(game, 'ola')]),
      ['town', 1, true, false],
    )
    await ev(() => {
      endDay(game)
      redraw(false)
    })
    await today()
    await doLife('person', 'ola')
    await doLife('accept')
    await close()
    await ev(() => {
      endDay(game)
      redraw(false)
      phoneView(false)
    })
    await doLife('resolve')
    await doLife('answer', 'ola', 0)
    assert.deepEqual(
      await ev(() => [cityConcern(game), cityNotes(game, 'ola').repair, game.friends.ola.dates]),
      [null, 0, 3],
    )
    await close()
    assert.deepEqual((await save()).extraProfiles, prior.extraProfiles)
    assert.ok((await load()).length < 900000)
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      'introduction, free walk, photo, 2 clues, hands, date gate, weekend and reconciliation passed',
    )
  } catch (e) {
    console.error(engine.name(), flat, step)
    throw e
  } finally {
    await b.close()
  }
}
;(async () => {
  const modes = { chrome: [chromium, false], webkit: [webkit, false], flat: [chromium, true] }
  for (const [name, args] of Object.entries(modes))
    if (!process.argv[3] || process.argv[3] === name) await test(...args)
})().catch((err) => {
  console.error(err.stack?.slice(0, 1470))
  process.exitCode = 1
})

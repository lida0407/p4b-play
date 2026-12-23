const { chromium, webkit } = require('playwright')
const { pathToFileURL } = require('node:url')
const path = require('node:path'),
  assert = require('node:assert/strict')
const build = path.resolve(
  process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html'),
)
async function test(engine, flat = false) {
  const b = await engine.launch(
    engine === chromium
      ? {
          executablePath: process.env.CHROME || undefined,
          args: ['--enable-unsafe-swiftshader', '--mute-audio', ...(flat ? ['--disable-webgl'] : [])],
        }
      : {},
  )
  const issues = []
  try {
    const p = await b.newPage({
      viewport: { width: 375, height: 812 },
      hasTouch: true,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })
    const ev = (fn) => p.evaluate(fn)
    p.on('pageerror', (err) => issues.push(err.message))
    p.on('request', (req) => {
      if (/^https?:/.test(req.url())) issues.push(req.url())
    })
    p.on('console', (m) => {
      if (!flat && m.text().includes('Using painted Warsaw')) issues.push(m.text())
    })
    p.setDefaultTimeout(12000)
    await p.addInitScript(() => {
      HTMLMediaElement.prototype.play = async () => {}
      window.AudioContext = window.webkitAudioContext = undefined
    })
    await p.goto(pathToFileURL(build).href, { timeout: 60000 })
    const press = async (act, id, root = '#sheet') =>
      p
        .locator(root + ' [data-do="' + act + '"]' + (id === undefined ? '' : '[data-id="' + id + '"]'))
        .first()
        .tap()
    const city = (act, id, root) => press('city-' + act, id, root)
    const ready = async () => {
      await p.waitForFunction(
        () => walkUnavailable || !!(cityRoom?.scene && document.querySelector('.cityWindow.rendered canvas')),
      )
      assert.equal(await ev(() => !!cityRoom.scene), !flat)
    }
    await ev(() => {
      prefs.muted = true
      prefs.music = false
      prefs.motion = false
      game = newGame('nika', 0, 221)
      game.coins = 610
      redraw(false)
    })
    await press('rest', undefined, '#app')
    await city('room')
    await ready()
    assert.equal(await p.locator('[data-do=city-invite]').count(), 0)
    await city('decor', 'pot')
    assert.equal(await ev(() => game.coins), 602)
    await city('select', 'lamp')
    await city('decor', 'lamp')
    await city('move', 'lamp')
    await city('target', 0)
    assert.deepEqual(await ev(() => [game.coins, game.day, game.flat.layout[0], game.flat.layout[2]]), [
      556,
      1,
      'lamp',
      'pot',
    ])
    await city('toggle', 'lamp')
    assert.equal(await ev(() => onShow(game, 'lamp')), false)
    await city('toggle', 'lamp')
    await press('flat')
    assert.equal(await p.locator('.placed.lamp').count(), 1)
    await press('close')
    await ev(() => {
      for (const key of ['roza', 'alex']) game.friends[key].dating = true
      game.partner = 'roza'
      redraw(false)
    })
    await press('rest', undefined, '#app')
    await city('room')
    await ready()
    assert.deepEqual(
      await p.locator('[data-do=city-invite]').evaluateAll((list) => list.map((x) => x.dataset.id)),
      ['roza'],
    )
    const story = () =>
      ev(() =>
        JSON.stringify([
          game.me,
          game.day,
          game.stage,
          game.pos,
          game.coins,
          game.friends,
          game.partner,
          game.scene,
          game.visit,
          game.pals,
          game.evening,
        ]),
      )
    const intro = await story()
    await city('invite', 'roza')
    await ready()
    await city('talk')
    await city('answer', 0)
    await city('return')
    await press('close')
    assert.equal(await story(), intro)
    await ev(() => {
      game.friends.roza.home = true
      startEvening(game)
      game.evening.guest = 'iga'
      redraw(false)
      flatView()
    })
    await city('room')
    await ready()
    assert.equal(await ev(() => cityRoom.id), 'iga')
    assert.equal(await p.locator('[data-do=city-invite]').count(), 0)
    await press('close')
    await ev(() => {
      game = newGame('nika', 0, 31)
      Object.assign(game.friends.roza, { n: 5, dating: true })
      game.pos = VENUES.indexOf('river')
      game.stage = 'visit'
      game.visit = { id: 'roza', key: 'river', done: true }
      if (!localDate(game)) throw Error('Local date unavailable')
      redraw(false)
    })
    assert.equal(await p.locator('[data-do=city-date]').count(), 0)
    await press('date-choice', undefined, '#app')
    await p.waitForSelector('#app [data-do=city-date]')
    const before = await story()
    await city('date', undefined, '#app')
    assert.equal(await p.locator('[data-do=city-spot]').count(), 15)
    await city('spot', 'park')
    await ready()
    await p.keyboard.press('ArrowRight')
    if (!flat) await p.locator('.cityWindow canvas').tap({ position: { x: 120, y: 176 } })
    const pick = () => ev(() => cityRoom.items.indexOf(cityRoom.target))
    const miss = ((await pick()) + 1) % 3
    await city('target', miss)
    assert.equal(await ev(() => cityRoom.found.length), 0)
    await p.locator('.cityAside h2 [data-word]').first().tap()
    await press('word-close', undefined, '#lookup')
    for (let n = 0; n < 3; n++) await city('target', await pick())
    await city('talk')
    await city('answer', '1')
    assert.equal(await ev(() => dateStamp(game, 'roza', 'park')), 1)
    assert.equal(await story(), before)
    await press('close')
    await p.reload({ timeout: 60000 })
    assert.equal(await story(), before)
    assert.equal(await ev(() => dateStamp(game, 'roza', 'park')), 1)
    const result = await ev(async () => {
      const wait = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      const check = (v, m) => {
        if (!v) throw Error(m)
      }
      const total = []
      for (const place of Object.keys(DATE_SPOTS)) {
        mountCityRoom(place)
        // The first venue after reload also fetches the lazy script in the phone build.
        if (loadingWalk) await loadingWalk
        await wait()
        const a = cityRoom
        check(a.id === 'roza' && a.items.length === 3 && a.place === place, 'bad cast or items ' + place)
        check(walkUnavailable || a.scene, 'no room ' + place)
        for (const pin of a.root.querySelectorAll('.cityPin')) {
          const box = pin.getBoundingClientRect()
          check(
            document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)?.closest('button') ===
              pin,
            'blocked pin ' + place,
          )
        }
        for (let j = 0; j < 3; j++) {
          const i = a.items.indexOf(a.target)
          a.root.querySelector('.cityPin[data-id="' + i + '"]').click()
          await wait()
        }
        a.root.querySelector('[data-do=city-talk]').click()
        a.root.querySelector('[data-do=city-answer]').click()
        check(dateStamp(game, a.id, place) === 1, 'missing stamp ' + place)
        check(a.root.querySelector('.cityStamp'), 'missing feedback ' + place)
        total.push(place)
      }
      closeSheet()
      return total.length
    })
    assert.equal(result, 15)
    assert.equal(before, await story())
    assert.equal(await ev(() => streetTotal(game)), 45)
    const memory = await ev(() => savedWalkLine(game, 'roza', 'park').map(pl))
    assert.equal(memory.length, 3)
    await ev(() => dateGallery(true))
    await city('postcard', 'roza/park')
    assert.deepEqual(await p.locator('.cityMenu .cityRow b[lang=pl]').allTextContents(), memory)
    await press('close')
    assert.equal(await story(), before)
    await ev(() => {
      startEvening(game)
      redraw(false)
    })
    assert.equal(await ev(() => game.evening.dated), true)
    await ev(() => {
      game = newGame('alex')
      game.friends.ola.dating = true
      game.coins = 1000
      for (const k of CITY_DECOR) buyDecor(game, k)
      redraw(false)
    })
    await city('guide', undefined, '#app')
    await city('list')
    assert.equal(await p.locator('[data-do=city-travel]').count(), 16)
    await city('travel', 'cafe')
    assert.equal(await ev(() => VENUES[game.pos]), 'cafe')
    await press('close')
    await ev(() => {
      markStreetWord(game, 'cafe', 'kawa', true)
      storeGame()
    })
    await city('guide', undefined, '#app')
    await city('words')
    assert.equal(await p.locator('.cityEntry .homeLine strong').innerText(), 'Przygotuj kawę.')
    await p.locator('.cityEntry [data-word="kawę"]').tap()
    await press('word-close', undefined, '#lookup')
    await press('close')
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [844, 390],
      [1280, 800],
    ]) {
      await p.setViewportSize({ width, height })
      const errors = await ev(async () => {
        const issues = []
        const wait = () =>
          new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        const measure = async (label) => {
          await wait()
          if (
            document.documentElement.scrollWidth > innerWidth + 2 ||
            sheet.scrollWidth > sheet.clientWidth + 2
          )
            issues.push([language(), label, 'width', sheet.scrollWidth, sheet.clientWidth])
          for (const target of sheet.querySelectorAll(
            '.cityPin,.cityRow>button,.citySwatch,.cityOptions button,.cityDestination',
          )) {
            if (target.scrollWidth > target.clientWidth + 3)
              issues.push([language(), label, target.dataset.do, target.innerText])
          }
        }
        for (const l of Object.keys(LANGUAGE_NAMES)) {
          prefs.language = l
          prepareLanguage()
          game.pos = 1
          redraw(false)
          cityGuide()
          await measure('shop')
          cityDirectory()
          await measure('list')
          mountCityRoom('home', 'ola')
          await measure('apartment')
          cityRoom.root.querySelector('[data-do=city-talk]').click()
          await measure('chat')
          closeSheet()
        }
        return issues
      })
      assert.deepEqual(errors, [], 'layout ' + width + ' ' + JSON.stringify(errors.slice(0, 4)))
    }
    assert.deepEqual(issues, [])
    console.log(
      engine.name(),
      flat ? 'illustrated' : '3D',
      'Apartment, invited date, guest precedence, real date and 15 memories, reload, four screens × five languages passed.',
    )
  } finally {
    await b.close()
  }
}
;(async () => {
  if (!process.argv[3] || process.argv[3] === 'chrome') await test(chromium)
  if (!process.argv[3] || process.argv[3] === 'webkit') await test(webkit)
  if (!process.argv[3] || process.argv[3] === 'flat') await test(chromium, true)
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})

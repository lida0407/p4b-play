// Isolated release test. Optional second argument: chrome, webkit, or flat.
const { chromium, webkit } = require('playwright')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const assert = require('node:assert/strict')
const words = require('../walk/objects.json')
const file = pathToFileURL(
  path.resolve(process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html')),
).href
async function exercise(engine, disabled = false) {
  const name = engine === chromium ? 'Chromium' : 'WebKit'
  const b = await engine.launch(
    engine === chromium
      ? {
          args: ['--mute-audio', '--enable-unsafe-swiftshader', ...(disabled ? ['--disable-webgl'] : [])],
          executablePath: process.env.CHROME || undefined,
        }
      : {},
  )
  try {
    const p = await b.newPage({
      viewport: { width: 1180, height: 755 },
      reducedMotion: 'reduce',
      hasTouch: true,
      deviceScaleFactor: 1,
    })
    p.setDefaultTimeout(7500)
    const errors = [],
      network = []
    p.on('pageerror', (e) => errors.push(String(e)))
    p.on('request', (req) => {
      if (/^https?:/.test(req.url())) network.push(req.url())
    })
    p.on('console', (m) => {
      if (m.text().startsWith('Using painted Warsaw')) console.log(name, m.text())
    })
    await p.addInitScript(() => {
      window.saveTouches = []
      for (const key of ['getItem', 'setItem', 'removeItem', 'clear']) {
        const fn = Storage.prototype[key]
        Storage.prototype[key] = function (...args) {
          saveTouches.push(key + ' ' + args[0])
          return fn.apply(this, args)
        }
      }
      HTMLMediaElement.prototype.play = async function () {
        this.muted = true
      }
      if (window.speechSynthesis) window.speechSynthesis.speak = (u) => setTimeout(() => u.onend?.({}), 30)
      window.AudioContext = window.webkitAudioContext = undefined
    })
    await p.goto(file, { waitUntil: 'load' })
    const switchOn = async () => {
      await p.locator('#app [data-do=city-on]').click()
      await p.waitForFunction(() => walkUnavailable || window.warsawWalk?.visible())
    }
    await p.evaluate(() => {
      prefs.muted = true
      prefs.music = false
      game = newGame('alex')
      redraw(false)
    })
    assert.equal(await p.evaluate(() => typeof window.warsawWalk), 'undefined')
    await switchOn()
    const cmd = (id) =>
      p
        .locator('[data-city="' + id + '"]:visible')
        .first()
        .click()
    const painted = () =>
      p.locator('.cityMap .walker img').evaluate((el) => el.complete && el.naturalWidth > 0)
    const verify = async () => {
      assert.deepEqual(
        await p.evaluate(() =>
          saveTouches.filter(
            (t) =>
              !['getItem hearts-in-warsaw-year-v1', 'getItem p4b.hearts.1', 'setItem p4b.hearts.1'].includes(
                t,
              ),
          ),
        ),
        [],
      )
      assert.deepEqual(network, [])
      assert.deepEqual(errors, [])
    }
    const visible = await p.locator('#cw').isVisible()
    const supports = await p.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))
    assert.equal(visible, !disabled && supports)
    if (!visible) {
      assert.ok(await painted(), 'The fallback painting and player load')
      await p.locator('[data-do="work-board"]').click()
      await p.locator('[data-do="start-work"][data-id=cafe]').click()
      await p.waitForFunction(() =>
        [...document.querySelectorAll('.stockArt img')].every((el) => el.complete && el.naturalWidth > 0),
      )
      await verify()
      console.log(name, 'painted fallback and original work OK')
      return
    }
    const snapshot = () => p.evaluate(() => JSON.stringify(game))
    const start = await snapshot()
    await cmd('sound')
    assert.equal(await p.evaluate(() => prefs.muted), false)
    await cmd('sound')
    assert.equal(await p.evaluate(() => prefs.muted), true)
    await cmd('flat')
    assert.ok(await painted())
    await switchOn()
    assert.equal(start, await snapshot())
    await cmd('switch')
    assert.equal(await p.locator('.roster .pick').count(), 14)
    await p.locator('[data-do=pick][data-id=nika]').click()
    await p.locator('[data-do=begin]').click()
    assert.equal(await p.evaluate(() => game.me), 'nika')
    await switchOn()
    await cmd('places')
    assert.equal(await p.locator('.cw-places button').count(), 16)
    await p.locator('.cw-places [data-city=stop-1]').click()
    assert.equal(await p.evaluate(() => game.pos), 1)
    await cmd('chat')
    const line = await p.locator('.cw-reply b').textContent()
    await cmd('reply-0')
    await cmd('chat')
    assert.notEqual(await p.locator('.cw-reply b').textContent(), line)
    await cmd('reply-1')
    await cmd('done')
    await cmd('practice')
    await p.locator('.cw-q [data-word]').click()
    assert.ok(await p.locator('#lookup[open]').isVisible())
    await p.locator('[data-do=word-close]').click()
    await p.locator('.cw-q [data-do=pronounce][data-slow]').click()
    assert.equal(await p.evaluate(() => speech.playbackRate), 0.7)
    await cmd('close-find')
    const enterBefore = await p.evaluate(() => [game.day, game.coins, game.stage, game.pos, game.me])
    assert.deepEqual(enterBefore, [1, 20, 'town', 1, 'nika'])
    await cmd('enter')
    await p.waitForFunction(() => game.stage === 'visit')
    assert.equal(await p.evaluate(() => game.visit.key), 'cafe')
    console.log(name, 'picker, map switch, free talk, lookup, slow sound dispatch and visit OK')
    if (engine === webkit) {
      await verify()
      return
    }
    // One loop per venue. Always make a deliberate mistake, then recover.
    const report = await p.evaluate(async (pools) => {
      const ensure = (ok, msg) => {
        if (!ok) throw Error(msg)
      }
      const press = (k) => {
        let el = document.querySelector('#cw [data-city="' + k + '"]')
        ensure(el && !el.disabled, 'missing ' + k + ' at ' + game.pos)
        el.click()
      }
      const done = new Set(),
        guests = new Set()
      const wait = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      for (const [i, venue] of VENUES.entries()) {
        game = newGame(IDS[i % 14], 0, 123 + i)
        game.cityView = true
        game.pos = i
        game.day = 1 + Math.floor(i / 4) * 91
        redraw(false, { save: false })
        const before = JSON.stringify(game)
        const complete = pools[venue].length
        press('practice')
        for (let j = 0; j < complete; j++) {
          await wait()
          const word = document.querySelector('.cw-q [data-word]').dataset.word
          ensure(!done.has(word) && pools[venue].includes(word), word)
          const buttons = [...document.querySelectorAll('.cw-object')]
          const right = buttons.findIndex(
            (el) => el.getAttribute('aria-label').split(' · ')[1] === DICT[word][1],
          )
          ensure(right !== -1 && buttons.length === 3, 'lost ' + word)
          const rect = buttons[right].getBoundingClientRect()
          ensure(
            document
              .elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
              ?.closest('.cw-object') === buttons[right],
            'hit ' + word,
          )
          press('find-' + ((right + 1) % 3))
          ensure(document.querySelector('.cw-answerline').textContent.includes('Try again'), 'feedback')
          press('find-' + right)
          ensure(document.querySelector('.cw-answerline').textContent.includes('Correct'), 'answer ' + word)
          done.add(word)
          press('next-word')
        }
        press('chat')
        press('reply-' + (i % 2))
        press('done')
        const { cityWords, warsaw, ...base } = game
        const local = citySchedule(game)[i].id
        ensure(warsaw.met[local].reply === i % 2 && warsaw.met[local].visits === 1, 'street reply ' + venue)
        ensure(
          streetCount(game, venue) === complete && cityWords[venue].miss === 2 ** complete - 1,
          'word progress ' + venue,
        )
        ensure(before === JSON.stringify(base), 'story changed at ' + venue)
        for (let other = 0; other < 16; other++) {
          const path = streetRoute(i, other)
          ensure(path.length && path.every((n) => STREETS[n]), 'route')
        }
      }
      // Exercise all 28 ids as a 3D character with the player's saved roster rules.
      for (let seed = 1; seed < 90 && guests.size < 28; seed++) {
        game = newGame(IDS[seed % 14], 0, seed)
        game.cityView = true
        if (seed % 4) moveClock(game, seed % 4)
        const ids = citySchedule(game).map((r) => r.id)
        ensure(ids.length === 27 && new Set(ids).size === 27 && !ids.includes(game.me), 'unique residents')
        for (let i = 0; i < 16; i++) {
          if (guests.has(ids[i])) continue
          game.pos = i
          redraw(false, { save: false })
          press('chat')
          ensure(document.querySelector('.cw-who b').textContent === CITIZENS[ids[i]].name, ids[i])
          guests.add(ids[i])
          press('reply-1')
          press('done')
        }
      }
      return { words: done.size, guests: guests.size }
    }, words)
    assert.deepEqual(report, { words: 60, guests: 28 })
    console.log(name, report, 'all four seasons, 16 places, every retry, state isolation OK')
    const wages = await p.evaluate(() => {
      const reports = []
      for (const name of JOB_IDS) {
        game = newGame('alex', 0, 33)
        game.cityView = true
        redraw(false, { save: false })
        document.querySelector('#cw [data-do=work-board]').click()
        document.querySelector('#sheet [data-do=start-work][data-id=' + name + ']').click()
        if (document.querySelectorAll('img[data-cw-product]').length !== 3)
          throw Error(name + ' missing previews')
        for (let i = 0; i < 4; i++) {
          const pick = (n) => document.querySelector('[data-do=work-pick][data-n="' + n + '"]').click()
          const task = shiftTask(game)
          if (name === 'market' && !i) pick(task.options.find((n) => !task.targets.includes(n)))
          for (const t of task.targets) pick(t)
          document.querySelector('[data-do=next-task]').click()
        }
        reports.push([game.shift.wage, game.coins])
      }
      return reports
    })
    assert.deepEqual(wages, [
      [16, 36],
      [16, 36],
      [16, 36],
      [15, 35],
    ])
    console.log(name, 'four real shifts and first-try bonuses OK', wages)
    await p.evaluate(() => {
      game = newGame('ola')
      game.cityView = true
      redraw(false)
    })
    for (const [width, height] of [
      [320, 600],
      [375, 812],
      [844, 390],
      [1280, 800],
    ]) {
      await p.setViewportSize({ width, height })
      const issues = await p.evaluate(async () => {
        const errs = []
        const check = async (kind) => {
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
          const elements = [...document.querySelectorAll('#cw button')]
          for (const el of elements) {
            const r = el.getBoundingClientRect()
            if (!r.width || getComputedStyle(el).visibility !== 'visible' || el.closest('.cw-pins')) continue
            const x = r.x + r.width / 2,
              y = r.y + r.height / 2
            if (
              el.closest('.cw-chat') &&
              y > document.querySelector('.cw-chat').getBoundingClientRect().bottom
            )
              continue
            if (
              r.left < -0.5 ||
              r.right > innerWidth + 0.5 ||
              y > innerHeight ||
              y < 0 ||
              document.elementFromPoint(x, y)?.closest('button') !== el
            )
              errs.push([
                language(),
                kind,
                el.dataset.city || el.dataset.do,
                Math.round(r.left),
                Math.round(r.right),
              ])
          }
        }
        const press = (id) => document.querySelector('#cw [data-city=' + id + ']').click()
        for (const l of Object.keys(LANGUAGE_NAMES)) {
          prefs.language = l
          prepareLanguage()
          game.pos = 9
          redraw(false)
          await check('map')
          press('practice')
          await check('objects')
          press('close-find')
          press('chat')
          await check('chat')
          press('done')
        }
        return errs
      })
      console.log(width, height, 'five languages', JSON.stringify(issues).slice(0, 300))
      assert.deepEqual(issues, [])
    }
    await p.evaluate(() => {
      prefs.language = 'en'
      prepareLanguage()
      game.day = 1
      game.pos = 0
      redraw(false)
    })
    await cmd('view')
    const boxes = await p.locator('.cw-pin').evaluateAll((nodes) =>
      nodes.map((el) => {
        const r = el.getBoundingClientRect()
        return [r.x, r.y, r.right, r.bottom, getComputedStyle(el).visibility]
      }),
    )
    assert.equal(boxes.length, 16)
    for (const [i, [x, y, r, d, v]] of boxes.entries()) {
      assert.equal(v, 'visible')
      assert(x >= 0 && y >= 0 && r <= 1280 && d <= 800)
      for (const [u, w, a, h] of boxes.slice(0, i))
        assert(r <= u || x >= a || d <= w || y >= h, 'pin overlap ' + i)
    }
    await p.emulateMedia({ reducedMotion: 'no-preference' })
    await p.evaluate(() => (prefs.motion = true))
    await cmd('stop-6')
    await p.waitForFunction(() => game.pos === 6)
    assert.equal(await p.evaluate(() => game.stage), 'town')
    await p.setViewportSize({ width: 375, height: 812 })
    await cmd('view')
    // The overview pauses its animation loop. A touch drag must still repaint it.
    await p.emulateMedia({ reducedMotion: 'reduce' })
    await p.waitForFunction(() => document.querySelector('.cw-pin').style.left)
    const point = await p.evaluate(() => {
      const pins = [...document.querySelectorAll('.cw-pin')]
      const x = Number.parseFloat(pins[0].style.left)
      for (let y = 245; y < 480; y += 5)
        if (document.elementFromPoint(90, y)?.tagName === 'CANVAS') return { x, y }
      throw Error('No pan area')
    })
    await p.mouse.move(90, point.y)
    await p.mouse.down()
    await p.mouse.move(310, point.y, { steps: 5 })
    await p.mouse.up()
    await p.waitForFunction(
      (x) => Math.abs(Number.parseFloat(document.querySelector('.cw-pin').style.left) - x) > 30,
      point.x,
    )
    await cmd('view')
    await cmd('flat')
    assert(await p.locator('[data-do=city-on]').isVisible())
    await switchOn()
    await p.evaluate(() => {
      document.querySelector('#cw canvas').dispatchEvent(new Event('webglcontextlost', { cancelable: true }))
    })
    assert.ok(await painted())
    assert.equal(await p.evaluate(() => game.pos), 6)
    console.log('16 separate pins, animated walk across river, phone switching, context fallback OK')
    await verify()
    console.log('Only Warsaw save access, no remote requests or page errors')
  } finally {
    await b.close()
  }
}
;(async () => {
  if (!process.argv[3] || process.argv[3] === 'chrome') await exercise(chromium)
  if (!process.argv[3] || process.argv[3] === 'webkit') await exercise(webkit)
  if (!process.argv[3] || process.argv[3] === 'flat') await exercise(chromium, true)
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})

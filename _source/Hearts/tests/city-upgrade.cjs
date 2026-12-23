// Released 6b9805d, HTML SHA-256 3b5fc96b6c86d1f6e9864d17e4ecf697e4c1823fb04a663365906f27501d9815.
// Synthetic fixture made with storeGame in a fresh browser. Profile 1 bought a pot and tea.
// Profile 2 is between the first and second tasks in a florist shift. No user data.
const { chromium, webkit } = require('playwright')
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const build = path.resolve(
  process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html'),
)
const fixture = fs.readFileSync(path.join(__dirname, 'fixtures/released-6b9805d.json'), 'utf8')
const legacy = 'hearts-in-warsaw-year-v1',
  current = 'p4b.hearts.1'
async function check(browserType, mode) {
  const b = await browserType.launch(
    browserType === chromium
      ? {
          executablePath: process.env.CHROME || undefined,
          args: [
            '--mute-audio',
            '--enable-unsafe-swiftshader',
            ...(mode === 'flat' ? ['--disable-webgl'] : []),
          ],
        }
      : {},
  )
  const problems = [],
    files = []
  try {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })
    p.setDefaultTimeout(10500)
    p.on('pageerror', (e) => problems.push(e.message))
    const origin = 'http://127.0.0.1:58447'
    await p.route('**/*', (r) => {
      const url = new URL(r.request().url()),
        file = url.pathname
      if (url.origin !== origin) {
        problems.push(url.origin)
        return r.abort()
      }
      if (file === '/play/heart/index.html') return r.fulfill({ path: build, contentType: 'text/html' })
      if (/^\/play\/heart\/media\/[a-f0-9]{24}\.(mp3|webp|js)$/.test(file)) {
        if (file.endsWith('.js')) {
          files.push(file)
          if (mode === 'blocked') return r.abort()
        }
        return r.fulfill({ path: path.join(path.dirname(build), 'media', path.basename(file)) })
      }
      return r.fulfill({ body: '<!doctype html><title>Standalone fixture</title>', contentType: 'text/html' })
    })
    await p.addInitScript(() => {
      window.writes = []
      const set = Storage.prototype.setItem
      Storage.prototype.setItem = function (k, v) {
        if (this === localStorage) writes.push(k)
        return set.call(this, k, v)
      }
      Storage.prototype.removeItem = function (key) {
        throw Error('Removed ' + key)
      }
      Storage.prototype.clear = function () {
        throw Error('Storage cleared')
      }
      HTMLMediaElement.prototype.play = async function () {
        this.muted = true
      }
      window.AudioContext = window.webkitAudioContext = undefined
    })
    const ev = (fn) => p.evaluate(fn)
    const click = async (act, tail = '') => {
      const prefix = await ev(() => (sheet.open ? '#sheet' : window.warsawWalk?.visible() ? '#cw' : '#app'))
      await p
        .locator(prefix + ' [data-do="' + act + '"]' + tail)
        .first()
        .tap()
    }
    const action = (act, id) => click('city-' + act, id === undefined ? '' : '[data-id="' + id + '"]')
    const change = async (n) => {
      await click('settings')
      await click('profiles')
      await click('profile-switch', '[data-n="' + n + '"]')
    }
    const profile = () => ev(() => [profileNumber, game.me, game.day, game.coins, game.stage])
    const legacyRaw = () => p.evaluate((key) => localStorage.getItem(key), legacy)
    const saved = () => p.evaluate((key) => localStorage.getItem(key), current)
    await p.goto(origin + '/fixture')
    await p.evaluate(([legacy, fixture]) => localStorage.setItem(legacy, fixture), [legacy, fixture])
    await p.goto(origin + '/play/heart/index.html')
    assert.equal(await legacyRaw(), fixture)
    assert.equal(await saved(), fixture)
    assert.deepEqual(await ev(() => writes), [current])
    assert.deepEqual(await profile(), [2, 'roza', 1, 20, 'work'])
    assert.deepEqual(await ev(() => [game.shift.key, game.shift.task, game.shift.report[0].line]), [
      'florist',
      1,
      'Wybierz tulipany.|Choose tulips.',
    ])
    assert.equal(files.length, 0)
    await ev(() => {
      prefs.motion = false
      memory.extraProfiles[2].fromFuture = 7
      game.unrelated = { keep: true }
    })
    for (let i = 1; i < 4; i++) {
      for (const n of await ev(() => shiftTask(game).targets))
        await click('work-pick', '[data-n="' + n + '"]')
      await click('next-task')
    }
    assert.equal(await ev(() => game.coins), 36)
    await action('till')
    const due = await ev(() => changeOrder(game).due)
    await action('change', due)
    assert.deepEqual(await ev(() => [game.coins, game.shift.wage, game.shift.till.tip]), [38, 16, 2])
    await p.reload()
    assert.deepEqual(await ev(() => writes), [])
    assert.equal(await ev(() => game.shift.till.solved), true)
    assert.equal(await ev(() => makeChange(game, changeOrder(game).due)), null)
    await change(1)
    assert.deepEqual(await profile(), [1, 'alex', 1, 8, 'town'])
    assert.deepEqual(await ev(() => [game.flat.owned.pot, game.bag.tea]), [1, 1])
    assert.equal(files.length, 0)
    await action('on')
    await p.waitForFunction(
      () => window.warsawWalk?.visible() || walkUnavailable || document.querySelector('#message.shown'),
    )
    const rendered = await ev(() => !!window.warsawWalk?.visible())
    const inline = await ev(() => !WALK_FILE)
    if (mode === 'normal') assert.ok(rendered)
    else assert.ok(!rendered)
    assert.equal(files.length, inline ? 0 : 1)
    const guide = async () => click('city-guide')
    if (!rendered) {
      await guide()
      await action('practice')
      const hit = await ev(() => paperRound.options.indexOf(paperRound.deck[0]))
      await action('pick', (hit + 1) % 3)
      await action('pick', hit)
      assert.equal(await ev(() => streetTotal(game)), 1)
      await click('close')
    }
    await guide()
    await action('room')
    if (rendered) await p.waitForSelector('.cityWindow.rendered canvas')
    await action('select', 'pot')
    await action('move', 'pot')
    await p.locator('.cityPins [data-id="2"]').tap()
    assert.equal(await ev(() => game.flat.layout[2]), 'pot')
    await action('toggle', 'pot')
    await action('toggle', 'pot')
    await click('close')
    await p.reload()
    if (rendered) await p.waitForSelector('#cw:not([hidden])')
    assert.deepEqual(await ev(() => [roomOrder(game)[2], onShow(game, 'pot'), game.coins]), ['pot', true, 8])
    await guide()
    await action('more')
    await action('choose', 'postcard')
    assert.equal(await ev(() => deliveryStop(game)), 'street')
    await action('go', 'street')
    await action('buy', 'postcard')
    assert.deepEqual(await ev(() => [game.coins, game.bag.postcard, game.bag.tea, game.stage]), [
      3,
      1,
      1,
      'town',
    ])
    await p.reload()
    if (rendered) await p.waitForSelector('#cw:not([hidden])')
    const to = await ev(() => deliveryStop(game))
    assert.ok(to && to !== 'street')
    await guide()
    await action('go', to)
    await action('deliver', 'postcard')
    const answer = () => ev(() => errandTask(game, 'postcard').answer)
    const pick = (n) => click('errand-answer', '[data-n="' + n + '"]')
    const first = await answer()
    await pick((first + 1) % 3)
    await pick(first)
    await p.reload()
    if (rendered) await p.waitForSelector('#cw:not([hidden])')
    assert.equal(await ev(() => errandTask(game, 'postcard').step), 1)
    await guide()
    await action('deliver', 'postcard')
    await pick(await answer())
    assert.deepEqual(
      await ev(() => [
        game.day,
        game.coins,
        game.bag.postcard || 0,
        game.bag.tea,
        errandDone(game),
        activeDelivery(game),
        game.morning || null,
      ]),
      [1, 13, 0, 1, true, null, null],
    )
    await click('close')
    assert.equal(await ev(() => errandTask(game, 'tea')), null)
    await change(2)
    assert.deepEqual(await profile(), [2, 'roza', 1, 38, 'work'])
    assert.equal(await ev(() => game.unrelated.keep && memory.extraProfiles[2].fromFuture), 7)
    await change(3)
    await click('pick', '[data-id="alex"]')
    await click('begin')
    assert.deepEqual(await profile(), [3, 'alex', 1, 20, 'town'])
    assert.equal(await ev(() => !!(game.flat || game.delivery || game.cityView || game.cityWords)), false)
    await change(1)
    await p.reload()
    assert.deepEqual(await profile(), [1, 'alex', 1, 13, 'town'])
    assert.equal(await legacyRaw(), fixture)
    assert.ok((await saved()).length < 900000)
    assert.deepEqual(await ev(() => Object.keys(localStorage).sort()), [legacy, current])
    assert.deepEqual(problems, [])
    console.log(
      browserType.name(),
      mode,
      files.length,
      'graphics requests. Exact released migration, three profiles, wrong answer, till, furniture, delivery across reloads OK.',
    )
  } finally {
    await b.close()
  }
}
;(async () => {
  const tests = {
    normal: [chromium, 'normal'],
    webkit: [webkit, 'normal'],
    flat: [chromium, 'flat'],
    blocked: [chromium, 'blocked'],
  }
  for (const [key, params] of Object.entries(tests))
    if (!process.argv[3] || process.argv[3] === key) await check(...params)
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})

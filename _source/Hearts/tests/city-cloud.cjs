// Simulate restoring a save on a new device. Neither browser contacts a real site.
const { chromium, webkit } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const build = path.resolve(
  process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html'),
)
const key = 'p4b.hearts.1'
const legacy = 'hearts-in-warsaw-year-v1'
const origin = 'https://warsaw-test.invalid/play/heart/'
const fixture = fs.readFileSync(path.join(__dirname, 'fixtures/released-6b9805d.json'), 'utf8')

async function device(engine, restored) {
  const browser = await engine.launch(
    engine === chromium
      ? {
          executablePath: process.env.CHROME || undefined,
          args: ['--enable-unsafe-swiftshader', '--mute-audio'],
        }
      : {},
  )
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    })
    const errors = []
    page.setDefaultTimeout(15000)
    page.on('pageerror', (e) => errors.push(e.message))
    await page.route('**/*', (route) => {
      const url = route.request().url()
      if (!url.startsWith(origin)) {
        errors.push('Unexpected request outside the test site')
        return route.abort()
      }
      const file = url.slice(origin.length)
      if (file === 'index.html') return route.fulfill({ path: build, contentType: 'text/html' })
      if (/^media\/[a-f0-9]{24}\.(mp3|webp|js)$/.test(file))
        return route.fulfill({ path: path.join(path.dirname(build), file) })
      return route.fulfill({ body: '<!doctype html><title>Clean device</title>', contentType: 'text/html' })
    })
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = async () => {}
      window.AudioContext = window.webkitAudioContext = undefined
    })
    await page.goto(origin + 'clean')
    if (!restored) await page.evaluate(([k, value]) => localStorage.setItem(k, value), [legacy, fixture])
    await page.goto(origin + 'index.html')
    if (restored) {
      // The website can populate storage just after the first page load, then reload once.
      await page.evaluate(([k, value]) => localStorage.setItem(k, value), [key, restored])
      await page.reload()
    } else {
      await page.evaluate(() => {
        prefs.muted = true
        prefs.music = false
        prefs.motion = false
        selectProfile(1)
        if (!moveFurniture(game, 'pot', 3) || !chooseDelivery(game, 'postcard')) throw Error('Setup failed')
        markStreetWord(game, 'cafe', 'kawa', true)
        const home = game.pos
        if (!moveClock(game, 2) || !beginTrail(game, 'rolls')) throw Error('Missing clock or mission')
        game.pos = VENUES.indexOf('bakery')
        if (
          !progressTrail(game, 'stop', 'bakery') ||
          !completeScene(game, 'bakery') ||
          paySentence(game, 'bakery', 0, 'strong') !== 2
        )
          throw Error('Missing bakery progress')
        game.pos = home
        if (!rememberStreet(game, 'bruno', CHATS.bruno[0].key, 1) || !answerCityInvite(game, 'bruno', true))
          throw Error('Missing promise')
        redraw(false)
      })
      await page.locator('[data-do=city-on]').tap()
    }
    await page.waitForSelector('#cw:not([hidden])')
    if (!restored) {
      await page.locator('[data-city=book]').tap()
      await page.locator('[data-do=city-seek][data-id=tramwaj]').tap()
      await page.locator('.streetPin.focused:not(.lead)').tap()
      await page.locator('[data-city=close-card]').tap()
      await page.keyboard.down('s')
      await page.waitForSelector('#cw.cw-treading')
      await page.keyboard.up('s')
    }
    const progress = await page.evaluate(() => [game.citySeen?.tramwaj, game.citySpot?.slice(0, 2)])
    assert.deepEqual(progress, [2, [1, 0]])
    const state = await page.evaluate(() => [
      profileNumber,
      game.me,
      streetCount(game, 'cafe'),
      game.coins,
      game.bag.tea,
      roomOrder(game)[3],
      activeDelivery(game).item,
    ])
    assert.deepEqual(state, [1, 'alex', 1, 10, 1, 'pot', 'postcard'])
    const newState = await page.evaluate(() => [
      cityHour(game),
      currentTrail(game).id,
      currentTrail(game).i,
      sceneCount(game),
      phraseTotal(game),
      cityPictures(game)[0].kind,
      appointment(game).id,
      lastStreet(game, 'bruno')?.line === CHATS.bruno[0].answers[1][0],
    ])
    assert.deepEqual(newState, [2, 'rolls', 2, 1, 2, 'promise', 'bruno', true])
    const storage = await page.evaluate(() => Object.fromEntries(Object.entries(localStorage)))
    assert.deepEqual(Object.keys(storage).sort(), restored ? [key] : [legacy, key])
    if (!restored) assert.equal(storage[legacy], fixture)
    assert.deepEqual(errors, [])
    return storage
  } finally {
    await browser.close()
  }
}

async function run() {
  const from = await device(chromium)
  let value = from[key]
  assert.ok(value && value.length <= 900000)
  // With the website checkout available, also exercise its actual pure sync decisions.
  if (process.env.P4B_SYNC_LOGIC) {
    const site = await import(pathToFileURL(path.resolve(process.env.P4B_SYNC_LOGIC)).href)
    const [push, ...others] = site.firstSync('simulated', from, null, {})
    assert.deepEqual(others, [])
    assert.equal(push.type, 'push')
    assert.equal(push.key, key)
    assert.ok(site.isGameKey(push.key) && site.validValue(push.value))
    const [pull, ...extra] = site.firstSync('simulated', {}, null, {
      [key]: { key, value: push.value, updatedAt: 10 },
    })
    assert.deepEqual(extra, [])
    assert.equal(pull.type, 'pull')
    assert.equal(pull.key, key)
    value = pull.value
  }
  assert.equal(value, from[key])
  const to = await device(webkit, value)
  assert.equal(to[key], from[key])
  console.log(
    'Chromium → WebKit',
    process.env.P4B_SYNC_LOGIC ? 'with site firstSync' : 'by local copy',
    value.length,
    'characters. Exact save, active profile, street position, discoveries, notebook, furniture, bag, route, clock, conversation, mission, voice bonus and promise restored.',
  )
}

run().catch((err) => {
  console.error(err)
  process.exitCode = 1
})

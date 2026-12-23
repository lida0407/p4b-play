// The save was made with the public phone build c0a454c in an isolated browser.
// Alex has a 3D apartment, tea and a pending postcard delivery. Róża is still at work in profile 2.
const { chromium, webkit } = require('playwright')
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const build = pathToFileURL(
  path.resolve(process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html')),
).href
const released = fs.readFileSync(path.join(__dirname, 'fixtures/released-c0a454c.json'), 'utf8')
const key = 'p4b.hearts.1'
async function exercise(engine, disabled) {
  const phone = engine === webkit
  const b = await engine.launch(
    phone
      ? {}
      : {
          args: ['--enable-unsafe-swiftshader', '--mute-audio', ...(disabled ? ['--disable-webgl'] : [])],
          executablePath: process.env.CHROME || undefined,
        },
  )
  try {
    const p = await b.newPage({
      viewport: phone ? { width: 375, height: 812 } : { width: 1210, height: 772 },
      hasTouch: true,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    })
    const errors = []
    p.setDefaultTimeout(11500)
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('request', (req) => {
      if (/^https?:/.test(req.url())) errors.push(req.url())
    })
    await p.addInitScript(() => {
      HTMLMediaElement.prototype.play = async function () {
        this.muted = true
      }
      window.AudioContext = window.webkitAudioContext = undefined
      window.saveWrites = 0
      const set = Storage.prototype.setItem
      Storage.prototype.setItem = function (k, v) {
        if (k !== 'p4b.hearts.1') throw Error('Unexpected key ' + k)
        window.saveWrites++
        return set.call(this, k, v)
      }
      Storage.prototype.clear = Storage.prototype.removeItem = function () {
        throw Error('Destructive storage access')
      }
    })
    const raw = () => p.evaluate((key) => localStorage.getItem(key), key)
    const tap = (sel) => p.locator(sel).first().tap()
    const cmd = (k) => tap('[data-city="' + k + '"]:visible')
    const act = (k) => tap('[data-do="' + k + '"]:visible')
    const ready = () => p.waitForSelector('#cw:not([hidden]) > canvas')
    const keep = () =>
      p.evaluate(() =>
        JSON.stringify([
          profileNumber,
          game.me,
          game.day,
          game.coins,
          game.stage,
          game.bag,
          game.flat,
          game.cityWords,
          game.delivery,
          game.friends,
          game.pals,
          memory.extraProfiles,
        ]),
      )
    await p.goto(build)
    await p.evaluate(([k, value]) => localStorage.setItem(k, value), [key, released])
    await p.reload()
    const before = await keep()
    assert.deepEqual(
      await p.evaluate(() => [
        profileNumber,
        game.me,
        game.day,
        game.coins,
        game.bag.tea,
        game.cityView,
        game.delivery.item,
        game.flat.layout[3],
        memory.extraProfiles[2].slots.roza.stage,
      ]),
      [1, 'alex', 1, 8, 1, true, 'postcard', 'pot', 'work'],
    )
    if (disabled) {
      await p.waitForSelector('.district')
      await act('city-guide')
      await act('city-book')
      assert.equal(await p.locator('.sightWord').count(), 48)
      await tap('[data-do=city-inspect][data-id=samochód]')
      await p.waitForSelector('#lookup[open]')
      assert.equal(await p.locator('#wordTitle').innerText(), 'samochód')
      await act('word-close')
      assert.equal(await p.evaluate(() => game.citySeen.samochód), 1)
      assert.equal(await keep(), before)
      assert.deepEqual(errors, [])
      console.log('Illustrated fallback and all 48 street dictionary words available.')
      return
    }
    await ready()
    assert.equal(await raw(), released)
    assert.equal(await p.evaluate(() => saveWrites), 0)
    assert.equal(await p.evaluate(() => CITY_SIGHTS.filter((k) => !DICT[k] || !AUDIO['word|' + k]).length), 0)
    await cmd('book')
    assert.equal(await p.locator('.sightWord').count(), 48)
    assert.equal(
      await p.evaluate(
        () =>
          new Set(Array.from(document.querySelectorAll('.sightWord [data-word]'), (el) => el.dataset.word))
            .size,
      ),
      48,
    )
    await tap('[data-do=city-seek][data-id=tramwaj]')
    await tap('.streetPin.focused:not(.lead)')
    assert.equal(await p.locator('.cw-inspector [data-word]').first().innerText(), 'tramwaj')
    assert.equal(await p.evaluate(() => game.citySeen.tramwaj), 2)
    await tap('.cw-inspector [data-slow]')
    assert.equal(await p.evaluate(() => speech.playbackRate), 0.7)
    await tap('.cw-inspector [data-word]')
    assert.equal(await p.locator('#wordTitle').innerText(), 'tramwaj')
    await act('word-close')
    await tap('.cw-inspector [data-do=save-term]')
    assert.equal(await p.evaluate(() => game.savedWords.filter((w) => w.key === 'tramwaj').length), 1)
    await cmd('ride')
    assert.equal(await p.locator('.cw-rail button').count(), 7)
    await cmd('ride-6')
    await p.waitForFunction(() => game.pos === 12)
    await ready()
    assert.equal(await keep(), before)
    await cmd('places')
    await tap('.cw-places [data-city=stop-0]')
    await p.waitForFunction(() => game.pos === 0)
    await ready()
    await cmd('scan')
    await p.waitForSelector('.streetPin')
    await tap('.streetPin')
    await p.waitForSelector('.cw-inspector')
    await cmd('close-card')
    const version = await p.evaluate(() => saveWrites)
    await p.keyboard.down('d')
    await p.waitForTimeout(470)
    await p.keyboard.up('d')
    const first = await p.evaluate(() => game.citySpot)
    assert.equal(first[0], 1)
    assert.ok(first[2] > -4380 && first[2] < -4030, 'WASD advanced a short distance')
    assert.equal(await p.evaluate(() => saveWrites), version + 1)
    const box = await p.locator('.cw-stick').boundingBox()
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2
    await p.mouse.move(x, y)
    await p.mouse.down()
    await p.mouse.move(x - box.width * 0.34, y)
    await p.waitForTimeout(420)
    await p.mouse.up()
    const last = await p.evaluate(() => game.citySpot)
    assert.ok(last[2] < first[2] - 22, 'Joystick reversed the direction')
    assert.equal(await keep(), before)
    const snapshot = await raw()
    await p.reload()
    await ready()
    assert.equal(await raw(), snapshot)
    assert.deepEqual(await p.evaluate(() => game.citySpot), last)
    assert.equal(await p.evaluate(() => game.citySeen.tramwaj), 2)
    await cmd('book')
    await tap('[data-do=city-seek][data-id=most]')
    await tap('.streetPin.lead')
    await p.waitForFunction(() => game.citySpot?.[2] > -120 && game.citySpot?.[3] === 1500, null, {
      timeout: 35000,
    })
    await tap('.streetPin.focused:not(.lead)')
    assert.equal(await p.evaluate(() => game.citySeen.most), 2)
    await cmd('close-card')
    assert.equal(await keep(), before)
    await cmd('flat')
    await p.waitForSelector('.district')
    await act('city-on')
    await ready()
    assert.equal(await p.evaluate(() => game.citySpot[3]), 1500)
    // Reach two distinct residents and travel with motion enabled, including the skip control.
    await cmd('places')
    await tap('.cw-places [data-city=stop-0]')
    await p.waitForFunction(() => game.pos === 0 && !game.citySpot)
    await ready()
    await p.keyboard.press('f')
    const firstName = await p.locator('.cw-who b').textContent()
    await cmd('reply-0')
    await cmd('done')
    await p.emulateMedia({ reducedMotion: 'no-preference' })
    await p.evaluate(() => {
      prefs.motion = true
    })
    await cmd('book')
    await tap('[data-do=city-seek][data-id=przystanek]')
    await tap('.streetPin.focused:not(.lead)')
    await cmd('ride')
    await cmd('ride-6')
    await p.waitForSelector('#cw.cw-riding')
    await cmd('ride-end')
    await p.waitForFunction(() => game.pos === 12)
    await ready()
    await p.keyboard.press('f')
    assert.notEqual(await p.locator('.cw-who b').textContent(), firstName)
    await cmd('reply-1')
    await cmd('done')
    await p.keyboard.press('i')
    await p.waitForSelector('.streetPin')
    await p.keyboard.press('Escape')
    await p.waitForSelector('.streetPin', { state: 'detached' })
    assert.equal(await keep(), before)
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      'released c0a454c, tap, keyboard, stick, tram, bridge, word audio, dictionary, reload, profile and delivery preservation passed',
    )
  } finally {
    await b.close()
  }
}
;(async () => {
  const tests = { desktop: [chromium, false], phone: [webkit, false], flat: [chromium, true] }
  for (const [k, params] of Object.entries(tests))
    if (!process.argv[3] || process.argv[3] === k) await exercise(...params)
})().catch((err) => {
  console.error(err.stack)
  process.exitCode = 1
})

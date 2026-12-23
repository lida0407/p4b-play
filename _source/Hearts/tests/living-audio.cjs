// Closed-set recognition checks. Route every request to the build. No real microphone,
// speakers, account or remote speech service. Only existing Polish recordings enter the stream.
const path = require('node:path')
const { chromium, webkit } = require('playwright')
const assert = require('node:assert/strict')
const build = path.resolve(
  process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html'),
)
async function test(engine) {
  const b = await engine.launch(
    engine === chromium
      ? { args: ['--mute-audio', '--disable-webgl'], executablePath: process.env.CHROME || undefined }
      : {},
  )
  try {
    const errors = [],
      prefix = 'https://sentences.invalid/play/heart/'
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'reduce',
    })
    p.setDefaultTimeout(12000)
    p.on('pageerror', (e) => errors.push(e.message))
    await p.route('**/*', (r) => {
      const url = r.request().url()
      if (url.startsWith('blob:https://sentences.invalid/')) return r.continue()
      if (!url.startsWith(prefix) || r.request().method() !== 'GET') {
        errors.push(url)
        return r.abort()
      }
      const f = url.slice(prefix.length)
      if (f === 'index.html') return r.fulfill({ path: build, contentType: 'text/html' })
      if (/^media\/[a-f0-9]{24}\.(webp|mp3|js)$/.test(f))
        return r.fulfill({ path: path.join(path.dirname(build), f) })
      return r.fulfill({ body: '<title>Isolated</title>', contentType: 'text/html' })
    })
    await p.addInitScript(() => {
      HTMLMediaElement.prototype.play = async () => {}
    })
    await p.goto(prefix + 'index.html')
    const stats = await p.evaluate(async () => {
      const assert = (a, msg) => {
        if (!a) throw Error(msg)
      }
      prefs.music = false
      prefs.muted = true
      prefs.effects = false
      prefs.autoplay = false
      const ctx = new OfflineAudioContext(1, 1, 16000)
      const decode = async (file) => (await ctx.decodeAudioData(await recordingData(file))).getChannelData(0)
      let guide = 0,
        other = 0,
        close = 0,
        unrelated = 0
      const heard = new Set()
      for (const k of Object.keys(ROLE_SCENES))
        for (const t of [0, 1]) {
          const bank = sentenceBankFor(k, t),
            wrong = sentenceBankFor(k, 1 - t)
          for (const i of roleRow(k, t)) {
            const text = pl(CITY_LINES[k][i])
            const file = AUDIO[COACH + '|' + text],
              raw = await decode(file)
            const result = PolishSounds.phrase(raw, bank)
            assert(result.heard === text && result.kind === 'strong', 'Reference ' + text)
            const quiet = new Float32Array(96000)
            quiet.set(
              raw.map((x) => x * 0.035),
              5000,
            )
            assert(PolishSounds.phrase(quiet, bank).heard === text, 'Quiet ' + text)
            guide++
            heard.add(file)
            assert(PolishSounds.phrase(raw, wrong).kind === 'unclear', 'Wrong turn ' + text)
            unrelated++
            for (const [key, f] of Object.entries(AUDIO))
              if (!heard.has(f) && key.endsWith('|' + text)) {
                heard.add(f)
                const sample = await decode(f),
                  r = PolishSounds.phrase(sample, bank)
                assert(r.heard === text, key + ' was heard as ' + r.heard)
                if (r.kind === 'close') close++
                other++
              }
          }
        }
      assert(guide === 90 && other >= 55, 'Recorded examples are missing')
      assert(
        PolishSounds.phrase(new Float32Array(96000), sentenceBankFor('bakery', 0)).kind === 'unclear',
        'Silence',
      )
      return { guide, other, close, unrelated }
    })
    await p.evaluate(() => {
      window.mode = 'deny'
      window.micCalls = 0
      // Keep the mock alive across WebKit GC. Never request hardware access.
      const media = (window.fakeInputs = {})
      Object.defineProperty(navigator, 'mediaDevices', { value: media })
      Object.defineProperty(media, 'getUserMedia', {
        value: async () => {
          micCalls++
          if (mode === 'deny') throw new DOMException('Denied', 'NotAllowedError')
          const ctx = (window.testCtx ??= new AudioContext())
          await ctx.resume()
          const dest = (window.testDest = ctx.createMediaStreamDestination())
          window.track = dest.stream.getAudioTracks()[0]
          if (mode === 'wait') await new Promise((r) => (window.grantTestMic = r))
          return dest.stream
        },
      })
      if (navigator.mediaDevices !== media) throw Error('Missing isolated test inputs')
      game = newGame('alex', 0, 573)
      game.pos = VENUES.indexOf('bakery')
      redraw(false)
      walkUnavailable = true
      mountCityRoom('bakery', null, 'scene')
    })
    const tap = (sel) => p.locator(sel).first().tap()
    const act = (k) => tap('#sheet [data-do="life-' + k + '"]')
    const save = () => p.evaluate(() => localStorage.getItem('p4b.hearts.1'))
    const before = await save()
    assert.equal(await p.evaluate(() => micCalls), 0)
    await act('mic')
    await p.waitForFunction(() => cityRoom.voiceError?.includes('blocked'))
    assert.equal(await p.evaluate(() => micCalls), 1)
    assert.equal(await save(), before)
    await p.evaluate(() => (window.mode = 'wait'))
    await act('mic')
    await p.waitForFunction(() => !!window.grantTestMic)
    await act('mode')
    await p.evaluate(() => grantTestMic())
    await p.waitForFunction(() => track.readyState === 'ended' && !sentenceInput)
    assert.equal(await save(), before)
    await p.evaluate(() => (window.mode = 'stream'))
    await tap('#sheet [data-do="life-mode"][data-id="scene"]')
    const start = async () => {
      await act('mic')
      await p.waitForFunction(() => sentenceInput?.ready)
    }
    const take = async (n) => {
      await start()
      if (n !== null)
        await p.evaluate(async (i) => {
          const ctx = window.testCtx,
            source = ctx.createBufferSource(),
            text = pl(CITY_LINES.bakery[i])
          source.buffer = await ctx.decodeAudioData(await recordingData(AUDIO[COACH + '|' + text]))
          source.connect(testDest)
          await new Promise((resolve) => {
            source.onended = resolve
            source.start()
          })
        }, n)
      await p.waitForTimeout(330)
      await act('finish-voice')
      await p.waitForFunction(() => !sentenceInput && track.readyState === 'ended')
      return p.evaluate(() => cityRoom.match?.heard || cityRoom.voiceError)
    }
    const send = (n) => tap('#sheet [data-do="life-send"][data-n="' + n + '"]')
    assert.match(await take(null), /No clear/)
    assert.equal(await take(1), 'Czy ten chleb jest świeży?')
    assert.equal(await save(), before)
    await send(1)
    assert.equal(await p.evaluate(() => cityRoom.turn), 0)
    assert.equal(await save(), before)
    assert.equal(await take(0), 'Poproszę chleb i bułkę.')
    assert.equal(await save(), before)
    await send(0)
    assert.deepEqual(await p.evaluate(() => [phraseTotal(game), game.coins, cityRoom.turn]), [2, 22, 1])
    await start()
    await tap('#sheet .lifeVariants [data-word]')
    await p.waitForFunction(() => !sentenceInput && track.readyState === 'ended' && lookup.open)
    await tap('[data-do="word-close"]')
    await send(4)
    assert.deepEqual(await p.evaluate(() => [phraseTotal(game), game.coins, sceneCount(game)]), [2, 22, 1])
    await act('retry')
    assert.equal(await take(0), 'Poproszę chleb i bułkę.')
    await send(0)
    assert.equal(await p.evaluate(() => game.coins), 22)
    await start()
    await tap('#sheet .modalTitle [data-do=close]')
    await p.waitForFunction(() => !sentenceInput && track.readyState === 'ended')
    const record = JSON.parse(await save()).slots.alex.warsaw
    assert.deepEqual(record.spoken, { day: 1, best: { bakery0: 2 } })
    assert.ok(JSON.stringify(record).length < 125)
    await p.reload()
    assert.deepEqual(
      await p.evaluate(() => [game.day, game.coins, phraseTotal(game), sceneCount(game)]),
      [1, 22, 2, 1],
    )
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      stats,
      'reference, quiet, other takes, unrelated turns, permission, silence, wrong intent, confirmation, lookup, duplicate cap, disposal and reload passed',
    )
  } finally {
    await b.close()
  }
}
;(async () => {
  for (const e of [chromium, webkit]) if (!process.argv[3] || process.argv[3] === e.name()) await test(e)
})().catch((err) => {
  console.error(err.stack)
  process.exitCode = 1
})

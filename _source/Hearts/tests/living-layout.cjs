// Every mission through the rendered controls, with and without translations.
// The lightweight illustrated view lets us test phone reflow without relying on a GPU.
const { chromium, webkit } = require('playwright')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const assert = require('node:assert/strict')
const file = pathToFileURL(
  path.resolve(process.argv[2] || path.join(__dirname, '../../outputs/HeartsInWarsawPhone/index.html')),
).href
async function exercise(engine) {
  const b = await engine.launch(
    engine === chromium
      ? { args: ['--disable-webgl', '--mute-audio'], executablePath: process.env.CHROME || undefined }
      : {},
  )
  try {
    const errors = []
    const p = await b.newPage({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    await p.route(/^https?:/, (r) => {
      errors.push(r.request().url())
      return r.abort()
    })
    await p.addInitScript(() => {
      HTMLMediaElement.prototype.play = async () => {}
      window.AudioContext = window.webkitAudioContext = undefined
    })
    p.on('pageerror', (err) => errors.push(err.message))
    await p.goto(file)
    await p.evaluate(async () => {
      prefs.muted = true
      prefs.music = false
      prefs.motion = false
      walkUnavailable = true
      game = newGame('alex', 0, 872)
      redraw(false)
      const check = (v, m) => {
        if (!v) throw Error(m)
      }
      const press = (verb, id = '', n = '') => {
        const sel =
          '[data-do="life-' +
          verb +
          '"]' +
          (id ? '[data-id="' + id + '"]' : '') +
          (n !== '' ? '[data-n="' + n + '"]' : '')
        const el = sheet.querySelector(sel)
        check(el && !el.disabled, sel + ' in ' + sheet.innerText.slice(0, 200))
        el.click()
      }
      for (const [id, [, , , plan]] of Object.entries(CITY_TRAILS)) {
        routeCatalog()
        press('offer', id)
        press('start', id)
        for (let i = 0; i < plan.length; i++) {
          const q = plan[i],
            r = currentTrail(game)
          check(r?.i === i && r.id === id, id + ' ' + i)
          if (q.op === 'stop') press('stop', q.k)
          else if (q.op === 'sight') press('sight', q.word)
          else if (q.op === 'turn') {
            check(sheet.querySelector('.lifeBend'), 'Missing street bend')
            press('turn', q.turn === 'lewo' ? 'prawo' : 'lewo')
            check(currentTrail(game).i === i, 'wrong turn accepted')
            press('turn', q.turn)
          } else if (q.op === 'ride') {
            if (!byDoor(game, q.from)) {
              press('board')
              await Promise.resolve()
            }
            press('ride', q.k)
          } else {
            press('task')
            await Promise.resolve()
            if (q.op === 'scene') {
              for (const j of [0, 1]) press('send', q.k, roleRow(q.k, j)[0])
            } else {
              check(cityRoom.target === q.item, 'mission item ' + q.item)
              sheet.querySelector('.cityOptions [data-id="' + cityRoom.items.indexOf(q.item) + '"]').click()
            }
            press(i + 1 === plan.length ? 'finished' : 'trails')
          }
          await Promise.resolve()
        }
        check(!currentTrail(game) && game.warsaw.stamps[id] === 1, id + ' incomplete')
      }
      check(
        game.coins === 23 && game.day === 1 && game.stage === 'town' && !Object.keys(game.bag).length,
        'mission balance',
      )
      for (const [i, k] of Object.keys(ROLE_SCENES).entries()) {
        game.pos = VENUES.indexOf(k)
        mountCityRoom(k, null, 'scene')
        for (const t of [0, 1]) {
          const [right, wrong] = roleRow(k, t)
          press('send', k, wrong)
          check(cityRoom.turn === t, 'unexpected turn advance')
          press('send', k, right)
        }
        check(cityRoom.turn === 2, 'reply ' + k)
        press('mode', 'item')
        const item = Object.keys(GOODS).find(
          (id) => GOODS[id][4] === k && GOODS[id][3] <= game.coins && !['rings'].includes(id),
        )
        if (item) {
          const n = game.bag[item] || 0,
            cost = GOODS[item][3],
            balance = game.coins
          press('buy', item)
          check(game.bag[item] === n + 1 && game.coins === balance - cost, 'bag purchase ' + item)
        }
      }
      check(sceneCount(game) === 15 && !phraseTotal(game), 'conversation totals')
      closeSheet()
      await document.fonts.ready
    })
    const issues = []
    let total = 0
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [844, 390],
      [1200, 790],
    ]) {
      await p.setViewportSize({ width, height })
      const result = await p.evaluate(() => {
        let checked = 0
        const problems = []
        for (const lang of ['en', 'de', 'tr', 'vi', 'zh']) {
          prefs.language = lang
          prepareLanguage()
          game = newGame('ola', 0, 49)
          game.day = 275
          game.pos = VENUES.indexOf('bakery')
          Object.assign(game.friends.bruno, { n: 5, dating: true, dates: 2 })
          const check = (where) => {
            checked++
            const prefix = lang + ' ' + innerWidth + ' ' + where
            if (sheet.scrollWidth > sheet.clientWidth + 1)
              problems.push(prefix + ' sheet ' + sheet.scrollWidth + '/' + sheet.clientWidth)
            for (const el of sheet.querySelectorAll(
              'button,.lifeCard,.lifeRailStop,.lifeCaption,.lifeVoice',
            )) {
              if (!el.getClientRects().length) continue
              if (
                el.scrollWidth > el.clientWidth + 2 ||
                (el.matches('.lifeCaption') && el.offsetHeight > el.parentElement.clientHeight + 1)
              )
                problems.push(
                  prefix +
                    ' ' +
                    el.className +
                    ' ' +
                    el.scrollWidth +
                    '/' +
                    el.clientWidth +
                    ' ' +
                    el.innerText.slice(0, 35),
                )
            }
            for (const img of sheet.querySelectorAll('[data-art]'))
              if (!img.getAttribute('src') || img.getAttribute('src') === 'undefined')
                problems.push(prefix + ' ' + img.dataset.art)
          }
          redraw(false)
          warsawToday()
          check('today')
          townPeople()
          check('people')
          showPerson('bruno')
          check('invitation')
          answerCityInvite(game, 'bruno', true)
          showPlan()
          check('plan')
          showLetters()
          check('mail')
          sheet.querySelector('[data-do="life-mail-reply"][data-id="bruno"][data-n="1"]').click()
          check('replied')
          game.day++
          showConcern()
          check('concern')
          settleConcern(game, 0)
          for (const id of ['zofia', 'jagna', 'maks', 'leon']) {
            penFriend(game, id).visits = 1
            penFriend(game, id).clues = 2
            showPerson(id)
            check(id)
          }
          routeCatalog()
          check('missions')
          trailOffer('letters')
          check('offer')
          beginTrail(game, 'letters')
          showTrail()
          check('address')
          game.warsaw.trail.i = 2
          game.pos = VENUES.indexOf('library')
          showTrail()
          check('tram')
          game.warsaw.trail.i = 3
          game.pos = VENUES.indexOf('tram')
          showTrail()
          check('turn')
          conversationGuide()
          check('guide')
          for (const k of ['bakery', 'bistro', 'tram', 'library', 'hall', 'pool']) {
            game.pos = VENUES.indexOf(k)
            prefs.translations = lang !== 'vi'
            mountCityRoom(k, null, 'item')
            check(k + ' item')
            cityRoom.mode = 'scene'
            roomControls(cityRoom)
            check(k + ' talk')
          }
          closeSheet()
        }
        return { checked, problems }
      })
      issues.push(...result.problems)
      total += result.checked
    }
    if (issues.length) console.log(issues.length, 'layout errors. Examples', issues.slice(0, 13))
    assert.equal(issues.length, 0)
    assert.deepEqual(errors, [])
    console.log(
      engine.name(),
      total,
      'rendered views, 5 languages, phone and desktop, 10 missions and 15 two-turn visits passed',
    )
  } finally {
    await b.close()
  }
}
;(async () => {
  for (const e of [chromium, webkit]) if (!process.argv[3] || process.argv[3] === e.name()) await exercise(e)
})().catch((err) => {
  console.error(err.stack?.slice(0, 1100))
  process.exitCode = 1
})

// The illustrated build has all of the rules, text, photos and controls. The renderer is optional.
let loadingWalk = null,
  walkUnavailable = false,
  walkVersion = 0
function loadWalk() {
  if (walkUnavailable) return Promise.reject(Error('Graphics unavailable'))
  if (window.warsawWalk) return Promise.resolve(window.warsawWalk)
  if (loadingWalk) return loadingWalk
  loadingWalk = new Promise((resolve, reject) => {
    const ready = () => (window.warsawWalk ? resolve(window.warsawWalk) : reject(Error('Missing renderer')))
    if (!WALK_FILE) {
      installWarsawWalk()
      ready()
      return
    }
    const tag = document.createElement('script')
    tag.src = WALK_FILE
    if (location.protocol !== 'file:') tag.integrity = WALK_INTEGRITY
    tag.onload = ready
    tag.onerror = () => {
      tag.remove()
      reject(Error('City file unavailable'))
    }
    document.head.appendChild(tag)
  }).finally(() => {
    loadingWalk = null
  })
  return loadingWalk
}
function graphicsUnavailable() {
  walkUnavailable = true
  notice('3D unavailable. You can play in illustrated mode.')
}
function cityRefresh() {
  const g = game,
    version = ++walkVersion
  const on = g?.cityView === true && !walkUnavailable
  if (window.warsawWalk) window.warsawWalk.refresh(on)
  else if (on && ['town', 'work'].includes(g.stage))
    loadWalk()
      .then((engine) => {
        if (version === walkVersion && game === g) engine.refresh(true)
      })
      .catch(() => {
        if (version === walkVersion) notice('3D unavailable. You can play in illustrated mode.')
      })
}
async function setCityView(on) {
  const g = game
  if (g?.stage !== 'town' || travelling) return
  const version = ++walkVersion
  if (on) {
    const btn = app.querySelector('[data-do="city-on"]')
    if (btn) {
      btn.disabled = true
      btn.textContent = '…'
    }
    try {
      const engine = await loadWalk()
      if (game !== g || version !== walkVersion || g.stage !== 'town' || sheet.open || travelling) return
      if (!engine.refresh(true)) return
    } catch {
      notice('3D unavailable. You can play in illustrated mode.')
      return
    } finally {
      if (btn) {
        btn.disabled = false
        btn.textContent = '3D'
      }
    }
  } else {
    window.warsawWalk?.refresh(false)
    centreMap(g.pos)
  }
  g.cityView = on
  storeGame()
  if (!on) app.querySelector('[data-do=city-on]')?.focus({ preventScroll: true })
}
const cityActionButton = (act, label, glyph, id = '', disabled = false, cls = 'soft') =>
  button(
    'city-' + act,
    label,
    glyph,
    cls,
    (id !== '' ? 'data-id="' + id + '" ' : '') + (disabled ? 'disabled' : ''),
  )
function cityEntry(g) {
  return `<div class="cityLaunch">
    <button class="cw-status" data-do="city-on" title="Explore in 3D" aria-label="Explore in 3D">3D</button>
    ${todayShortcut(g)}
    <button class="cw-shopping ${activeDelivery(g) ? 'hasRoute' : ''}" data-do="city-guide" title="Shops and errands" aria-label="Shops and errands">${icon('storefront')}</button>
  </div>`
}
const routeName = (k) => PLACES[k][0]
function deliveryCard(g, d, active) {
  const k = d.item,
    [name, word, , price, shop] = GOODS[k],
    have = g.bag?.[k] > 0,
    here = VENUES[g.pos]
  const line = word + '|' + name,
    stop = have ? d.to : shop
  const choose = cityActionButton('choose', 'Take route', 'arrow', k)
  const go = cityActionButton('go', routeName(stop), 'pin', stop, false, 'primary slim')
  const buy = cityActionButton('buy', 'Buy · ' + price + ' zł', 'pack', k, price > g.coins, 'primary slim')
  const deliver = cityActionButton('deliver', 'Deliver', 'arrow', k, false, 'primary slim')
  return `<article class="cityOrder">
    <div class="cityRow">${avatar(d.who)}<div><b>${CITIZENS[d.who].name} · <span lang="pl">${sentence(COACH, line)}</span></b>
       <small>${name} · ${have ? 'In your bag' : price + ' zł'} · +${errandPay(k)} zł</small></div>${speakBtn(COACH, line)}</div>
    <div class="cityRoute"><span class="${have ? 'collected' : ''}">${have ? icon('check') : icon('pack')} ${routeName(shop)}</span>${icon('arrow')}<span>${routeName(d.to)}</span></div>
    <div class="cityActions">${active ? cityActionButton('cancel', 'Cancel route', 'close', '', '', 'quiet') + (here !== stop ? go : have ? deliver : buy) : choose}</div>
    ${active && !have && g.coins < price ? '<small>Earn more at work or pick a cheaper route.</small>' : ''}
    </article>`
}
function cityShop(g, here) {
  const stock = Object.keys(GOODS).filter((k) => GOODS[k][4] === here)
  if (!stock.length) return ''
  return `<section class="cityShelf"><h3>${PLACES[here][0]} · ${g.coins} zł</h3>${stock
    .map((k) => {
      const [name, word, , price] = GOODS[k],
        line = word + '|' + name
      return `<div class="cityRow"><span class="cityTile">${bagArt(k)}</span>
      <div><b lang="pl">${sentence(COACH, line)}</b><small>${name} · ×${g.bag?.[k] || 0}</small></div>${speakBtn(COACH, line)}
      ${cityActionButton('buy', price + ' zł', 'pack', k, g.coins < price || (k === 'rings' && g.bag?.rings))}</div>`
    })
    .join('')}</section>`
}
function cityGuide(all = false, bought = '') {
  const g = game
  if (g.stage !== 'town') return
  const here = VENUES[g.pos],
    d = activeDelivery(g)
  const panel = errandDone(g)
    ? '<p>Next errand tomorrow.</p>'
    : d
      ? deliveryCard(g, d, true)
      : `<small>Pick up an order and take it to a friend. Two Polish questions earn the price back plus 5 zł. One paid errand per day, including your bag.</small>
    ${cityOffers(g)
      .slice(0, all ? 9 : 3)
      .map((offer) => deliveryCard(g, offer, false))
      .join('')}
    ${all ? '' : cityActionButton('more', 'More routes', 'next')}`
  modal(
    'Shops and errands',
    `<div class="cityMenu">
    <div class="cityRow"><div><b lang="pl">${sentence(COACH, PLACE_WORDS[g.pos])}</b>
      <small>${PLACES[here][0]} · ${streetCount(g, here)}/${CITY_WORDS[here].length} · ${streetTotal(g)}/60</small></div>
      ${speakBtn(COACH, PLACE_WORDS[g.pos])}${cityActionButton('practice', 'Find it', 'sparkle')}</div>
    <div class="cityActions">${lifeButton('today', 'Warsaw today', 'sun')}${here !== 'home' && byDoor(g, here) ? lifeButton('venue', 'Step inside', 'storefront', here) : ''}</div>
    ${bought ? '<small role="status">' + GOODS[bought][0] + ' · ×' + g.bag[bought] + ' · ' + g.coins + ' zł</small>' : ''}
    ${streetTotal(g) ? cityActionButton('words', 'Street words · ' + streetTotal(g) + '/60', 'book') : ''}
    ${cityActionButton('book', streetFindLabel(g), 'pin')}
    ${stampedPairs(g).length ? cityActionButton('stamps', 'Walk memories', 'heart') : ''}
    ${d ? panel : ''}${cityShop(g, here)}
    <div class="cityActions">${cityActionButton('list', 'All stops', 'map')}${here === 'home' ? cityActionButton('room', '3D apartment', 'house') : ''}</div>
    ${d ? '' : '<h3>Shopping routes</h3>' + panel}
    ${button('inventory', 'Backpack', 'pack', 'quiet')}
  </div>`,
  )
}
function streetNotebook() {
  const g = game
  const cards = VENUES.filter((k) => streetCount(g, k)).map((k) => {
    const job = JOBS[k]
    const rows = streetWordSet(g, k)
      .filter((item) => item.found)
      .map(({ w, miss }) => {
        const i = job?.stock.findIndex(([word]) => word === w)
        const sample = i >= 0 ? stockOrder(job, i) : null
        return `<div class="cityEntry">
        <div class="cityRow">${sample ? '<span class="cityTile"><img data-art="stock-' + k + i + '" alt=""></span>' : ''}
          <div><b lang="pl">${words(w)}</b><small>${DICT[w][1]}${miss ? ' · Try again' : ''}</small></div>
          ${wordAudio(w)}${wordAudio(w, true)}</div>
        ${sample ? homeLine(COACH, sample) : ''}
        </div>`
      })
      .join('')
    return `<details class="cityWordGroup" ${k === VENUES[g.pos] ? 'open' : ''}><summary>${routeName(k)} · ${streetCount(g, k)}/${CITY_WORDS[k].length}</summary>${rows}
     ${cityActionButton('travel', routeName(k), 'pin', k)}</details>`
  })
  modal(
    'Street words · ' + streetTotal(g) + '/60',
    `<div class="cityMenu">
    ${cityActionButton('guide', 'Shops and errands', 'back')}
    <small>Compare the label with a spoken order. Tap any word to look it up.</small>
    ${cards.join('')}</div>`,
  )
}
function cityDirectory() {
  const g = game
  if (g.stage !== 'town') return
  const cards = VENUES.map((k, i) => {
    const products = Object.values(GOODS).filter((item) => item[4] === k)
    const inventory = products.map((item) => '<span>' + item[0] + ' · ' + item[3] + ' zł</span>').join('')
    const data = `<img data-art="${seasonalArt(g, PLACES[k][2])}" alt="">
      <span><b lang="pl">${PLACES[k][1]}</b><small>${routeName(k)} · ${streetCount(g, k)}/${CITY_WORDS[k].length}</small>${inventory ? '<small>' + inventory + '</small>' : ''}</span>`
    return cityActionButton(
      'travel',
      data,
      products.length ? 'storefront' : 'pin',
      k,
      false,
      'cityDestination',
    )
  }).join('')
  modal(
    'All stops',
    `<div class="cityAlbum">
    <small>Walk to a stop to shop or practise Polish. Walking is free.</small>
    <div class="cityGallery cityStores">${cards}</div>
    ${cityActionButton('guide', 'Shops and errands', 'back')}</div>`,
  )
}
async function followDelivery(k, guided = true) {
  const g = game,
    d = activeDelivery(g)
  if (g.stage !== 'town' || !VENUES.includes(k) || (guided && (!d || k !== deliveryStop(g))) || travelling)
    return
  const i = VENUES.indexOf(k)
  const arrived = () => {
    if (game === g && g.stage === 'town' && g.pos === i && activeDelivery(g) === d && !sheet.open) cityGuide()
  }
  closeSheet()
  if (window.warsawWalk?.visible()) window.warsawWalk.go(i, arrived)
  else {
    await walk(i, false)
    arrived()
  }
}

// A text and illustrated alternative works with no WebGL and with assistive technology.
let paperRound
function paperFind(start = false) {
  const g = game,
    place = VENUES[g.pos]
  if (g.stage !== 'town') return
  const seed = Math.floor(Math.random() * 1e8)
  if (start) paperRound = { g, place, deck: streetDeck(g, place, seed), i: 0, wrong: [] }
  const a = paperRound
  if (!a || a.g !== g || a.place !== place) return
  a.options ??= streetOptions(a.deck, a.i, seed)
  const target = a.deck[a.i]
  const choices = a.options
    .map((w, i) => {
      const seen = a.found || a.wrong.includes(i),
        stock = JOBS[place]?.stock.findIndex((x) => x[0] === w)
      return cityActionButton(
        'pick',
        (stock >= 0 ? '<img data-art="stock-' + place + stock + '" alt="">' : '') +
          '<span>' +
          DICT[w][1] +
          (seen ? '<small lang="pl">' + w + '</small>' : '') +
          '</span>',
        seen ? (w === target ? 'check' : 'close') : null,
        i,
        seen,
        'soft cityChoice',
      )
    })
    .join('')
  modal(
    'Find it',
    `<div class="cityMenu">
    <small>${routeName(place)} · ${a.i + 1} / ${a.deck.length}</small>
    <div class="cityRow"><div><h2 lang="pl">${words(target)}</h2></div>${wordAudio(target)}${wordAudio(target, true)}</div>
    <div class="cityOptions">${choices}</div>
    <div role="status">${a.found ? 'Correct' : a.wrong.length ? 'Try again. Tap a word for help.' : 'Choose the meaning.'}</div>
    <div class="cityActions">${cityActionButton('guide', 'Shops and errands', 'back')}${a.found ? cityActionButton('next', a.i + 1 === a.deck.length ? 'Done' : 'Next', 'arrow', '', '', 'primary slim') : ''}</div>
  </div>`,
  )
  if (!a.found && !a.wrong.length) say('word', target, false, true)
}
function paperPick(n) {
  const a = paperRound
  if (!a || a.g !== game || a.found || !a.options[n] || a.wrong.includes(n) || VENUES[game.pos] !== a.place)
    return
  const target = a.deck[a.i]
  a.found = target === a.options[n]
  if (!a.found) a.wrong.push(n)
  markStreetWord(game, a.place, target, a.found, !!a.wrong.length)
  storeGame()
  paperFind()
  say('word', a.options[n], false, true)
}
function changePanel() {
  const g = game,
    t = changeOrder(g)
  if (!t) return
  const line = priceLine(t.index)
  const feedback = t.solved
    ? 'Correct'
    : t.wrong.length
      ? 'Try again. Tap a word for help.'
      : 'How much change?'
  const choice = t.options
    .map((n) =>
      cityActionButton(
        'change',
        n + ' zł',
        t.solved && n === t.due ? 'check' : null,
        n,
        t.solved || t.wrong.includes(n),
        'soft' + (t.solved && n === t.due ? ' cityRight' : ''),
      ),
    )
    .join('')
  modal(
    'Give change',
    `<div class="cityMenu">
    <div class="cityRow"><div><b lang="pl">${sentence(COACH, line)}</b>${t.solved || t.wrong.length ? '<small>' + en(line) + '</small>' : ''}</div>
    ${speakBtn(COACH, line)}${speakBtn(COACH, line, true)}</div>
    <div class="cityTender"><small>Paid in cash</small><strong>${t.cash === 25 ? '20 + 5' : t.cash} zł</strong></div>
    <div role="status">${feedback}</div><div class="cityOptions">${choice}</div>
    ${t.solved ? '<b>' + t.cash + ' − ' + t.total + ' = ' + t.due + ' zł</b>' : ''}
    <small>${t.solved ? (t.tip ? 'Tip · +2 zł' : 'Practice complete') + ' · ' + g.coins + ' zł' : t.tip ? 'First try earns a 2 zł tip once a day.' : 'Practice for free. Your wage stays the same.'}</small>
    ${button('close', 'Back to shift', 'back', 'soft')}</div>`,
  )
  if (!t.wrong.length && !t.solved) say(COACH, line, false, true)
}
function changeLink(g) {
  const t = changeOrder(g)
  return t
    ? cityActionButton(
        'till',
        'Give change' + (t.tip ? ' · +2 zł' : ''),
        t.solved ? 'check' : 'briefcase',
        '',
        '',
        'soft slim cityTill',
      )
    : ''
}
function cityAction(act, id, el) {
  const g = game
  if (!g || !el.isConnected || el.disabled || (sheet.open && !sheet.contains(el))) return
  switch (act) {
    case 'city-on':
      return setCityView(true)
    case 'city-guide':
      return cityGuide()
    case 'city-more':
      return cityGuide(true)
    case 'city-choose':
      if (chooseDelivery(g, id)) {
        redraw(false)
        cityGuide()
      }
      return
    case 'city-cancel':
      if (dropDelivery(g)) {
        redraw(false)
        cityGuide()
      }
      return
    case 'city-book':
    case 'city-inspect':
    case 'city-seek':
      return sightAction(act, id)
    case 'city-words':
      return streetNotebook()
    case 'city-list':
      return cityDirectory()
    case 'city-travel':
      return followDelivery(id, false)
    case 'city-go':
      return followDelivery(id)
    case 'city-deliver':
      if (atRecipient(g, id)) showErrand(id)
      return
    case 'city-buy':
      if (shopAtStop(g, id)) {
        redraw(false)
        cityGuide(false, id)
        chime(1)
      }
      return
    case 'city-practice':
      if (window.warsawWalk?.visible()) {
        closeSheet()
        window.warsawWalk.find()
      } else paperFind(true)
      return
    case 'city-pick':
      return paperPick(+id)
    case 'city-next': {
      const a = paperRound
      if (!a?.found || a.g !== g) return
      if (++a.i >= a.deck.length) {
        paperRound = null
        cityGuide()
        return
      }
      a.found = false
      a.wrong = []
      a.options = null
      return paperFind()
    }
    case 'city-till':
      return changePanel()
    case 'city-change': {
      const ok = makeChange(g, +id)
      if (ok !== null) {
        redraw(false)
        changePanel()
        chime(ok ? 1 : 3)
      }
      return
    }
    default:
      return roomAction(act, id, el)
  }
}

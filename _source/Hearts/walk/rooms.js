// The venue and its visitors live only in this open sheet. Progress belongs to the underlying story.
let cityRoom = null
function dateWalkLink(g) {
  return walkPartner(g)
    ? cityActionButton('date', 'Walk together', 'pin', '', '', 'soft momentInvite cityDateLink')
    : ''
}
function stampedPairs(g) {
  return IDS.filter((id) => id !== g.me && Object.keys(DATE_SPOTS).some((k) => dateStamp(g, id, k)))
}
function dateGallery(memory = false) {
  const g = game,
    id = memory ? null : walkPartner(g)
  if (!memory && !id) return
  cityRoom = null
  const collage = (who) => {
    const stops = Object.keys(DATE_SPOTS)
    const total = stops.filter((k) => dateStamp(g, who, k)).length
    const here = VENUES[g.pos]
    const cards = stops
      .filter((k) => !memory || dateStamp(g, who, k))
      .sort((a, b) => Number(b === here) - Number(a === here))
    return `<div class="cityRow">${avatar(who)}<div><b>${CAST[who].name} · ${total} / ${stops.length}</b>
      <small>${memory ? 'Walk memories' : 'Find three things and share a conversation. No extra turn.'}</small></div></div>
      <div class="cityGallery">${cards
        .map((place) => {
          const day = dateStamp(g, who, place)
          const content = `<img data-art="${seasonalArt(memory && day ? { day } : g, PLACES[place][2])}" alt="">
          <span><b lang="pl">${PLACES[place][1]}</b><small>${routeName(place)}${day ? ' · Day ' + day : ''}</small></span>${day ? icon('heart', 'full') : ''}`
          return memory
            ? cityActionButton('postcard', content, null, who + '/' + place, false, 'cityDestination')
            : cityActionButton('spot', content, null, place, false, 'cityDestination')
        })
        .join('')}</div>`
  }
  modal(
    memory ? 'Walk memories' : 'Walk together',
    `<div class="cityAlbum">${(memory ? stampedPairs(g) : [id]).map(collage).join('')}</div>`,
  )
}
function walkPostcard(key) {
  const [id, place] = key.split('/'),
    g = game
  if (!IDS.includes(id) || !Object.hasOwn(DATE_SPOTS, place)) return
  const day = dateStamp(g, id, place)
  if (!day) return
  const lines = savedWalkLine(g, id, place)
  const dialogue = lines
    ? lines
        .map((line, i) => {
          const who = i === 1 ? g.me : id
          return `<div class="cityRow">${avatar(who)}<div><small>${CITIZENS[who].name}</small>
      <b lang="pl">${sentence(who, line)}</b>${prefs.translations ? '<small>' + en(line) + '</small>' : ''}</div>${speakBtn(who, line)}</div>`
        })
        .join('')
    : ''
  modal(
    'Walk memories',
    `<div class="cityMenu">
    <div class="cityPostcard"><img data-art="${seasonalArt({ day }, PLACES[place][2])}" alt="">
      <div><small>${CAST[g.me].name} · ${CAST[id].name} · Day ${day}</small>
      <h3 lang="pl">${words(PLACES[place][1])}</h3></div></div>
    ${dialogue}${cityActionButton('stamps', 'Walk memories', 'back')}
    </div>`,
  )
}
function roomIsCurrent(a) {
  if (
    !a ||
    a.g !== game ||
    a !== cityRoom ||
    a.day !== game.day ||
    a.stage !== game.stage ||
    !a.root?.isConnected ||
    !sheet.open
  )
    return false
  if (a.publicVisit) return byDoor(game, a.place) && !!ROLE_SCENES[a.place]
  return a.home
    ? atHome(game) && (!a.id || visitingPartners(game).includes(a.id))
    : walkPartner(game) === a.id
}
function roomPins(a) {
  if (!a.home) return a.items.map((w, i) => ({ key: w, slot: i, done: a.found.includes(w) }))
  return roomOrder(game).map((key, slot) => ({
    key,
    slot,
    placed: onShow(game, key),
    active: key === a.selected,
  }))
}
function roomFallback(a) {
  const g = a.g,
    photo = a.home ? 'salon' : seasonalArt(g, PLACES[a.place][2])
  const cast = [g.me, a.id]
    .filter(Boolean)
    .map(
      (id) =>
        `<img class="cityFriend" alt="${CITIZENS[id].name}" data-art="${CAST[id] ? bodyArt(id, id === g.me ? playerWearFor(g) : seasonalWear(g, id)) : 'walk-' + id}">`,
    )
    .join('')
  return `<div class="cityStill"><img class="cityPhoto" data-art="${photo}" alt="">${cast}</div>`
}
function roomPeople(a) {
  const g = a.g,
    guests = visitingPartners(g)
  if (a.id) {
    const text = reaction(g, a.id)
    return `<div class="cityRow">${avatar(a.id)}<div><b>${CITIZENS[a.id].name}</b>
      <small>${text?.text || 'A quiet visit at home.'}</small></div>${cityActionButton('talk', 'Talk', 'speak')}</div>
      ${text ? homeLine(a.id, text.line) : ''}`
  }
  if (!guests.length)
    return '<small>Invite a date here during the day, or spend time with your evening guest.</small>'
  return `<div class="cityGuests"><small>Invite for a visit · Free</small>${guests.map((id) => cityActionButton('invite', avatar(id) + CAST[id].name, 'heart', id)).join('')}</div>`
}
function furnitureMenu(a) {
  const g = a.g,
    k = a.selected,
    [line, price, detail] = FURNITURE[k],
    owned = g.flat?.owned?.[k],
    shown = onShow(g, k)
  const tiles = CITY_DECOR.map((key) =>
    cityActionButton(
      'select',
      `<img data-art="decor-${key}" alt="${en(FURNITURE[key][0])}"><small>${g.flat?.owned[key] ? (onShow(g, key) ? '✓' : '+') : FURNITURE[key][1] + ' zł'}</small>`,
      null,
      key,
      false,
      'citySwatch' + (k === key ? ' selected' : ''),
    ),
  ).join('')
  const controls = owned
    ? cityActionButton('toggle', shown ? 'Store' : 'Place', shown ? 'pack' : 'house', k) +
      (shown ? cityActionButton('move', a.moving ? 'Cancel' : 'Move', 'pin', k, false, 'primary slim') : '')
    : cityActionButton('decor', 'Buy · ' + price + ' zł', 'pack', k, price > g.coins, 'primary slim')
  return `<div class="cityRow"><b>${sentence(COACH, ROOM_PL)}</b><strong>${g.coins} zł</strong></div>
    <div class="citySwatches">${tiles}</div>
    <div class="cityRow"><div><b lang="pl">${sentence(COACH, line)}</b><small>${en(line)} · ${detail}</small></div>${speakBtn(COACH, line)}</div>
    <div class="cityActions">${controls}</div>
    ${a.moving ? '<small role="status">Pick a numbered spot. Furniture there will swap places.</small>' : roomPeople(a)}
    ${button('flat', 'Living room', 'back', 'quiet')}`
}
function cityConversation(a) {
  const entry = a.chat
  const line = a.response == null ? entry.question : entry.answers[a.response][1]
  const end = a.response != null
  return `<div class="cityRow">${avatar(a.id)}<div><b>${CITIZENS[a.id].name}</b>
    <small>${a.home ? 'A quiet visit at home.' : routeName(a.place)}</small></div>${a.home ? cityActionButton('return', 'Furniture', 'house') : ''}</div>
    ${homeLine(a.id, line)}
    ${
      end
        ? `<div class="cityActions">${cityActionButton('talk', 'Another question', 'speak')}${a.home ? '' : cityActionButton('date', 'Places', 'map')}</div>`
        : entry.answers
            .map(
              (
                [reply],
                i,
              ) => `<div class="cityRow"><div><b lang="pl">${sentence(a.g.me, reply)}</b>${prefs.translations ? '<small>' + en(reply) + '</small>' : ''}</div>
        ${speakBtn(a.g.me, reply)}${cityActionButton('answer', '', 'arrow', i, false, 'primary slim cityAnswer').replace('<button ', '<button aria-label="' + pl(reply) + '" ')}</div>`,
            )
            .join('')
    }
    ${!a.home && end ? `<div class="cityStamp">${icon('heart', 'full')} Walk memories · ${routeName(a.place)} · Day ${dateStamp(game, a.id, a.place)}</div>` : ''}`
}
function dateSearch(a) {
  const w = a.target,
    last = a.last
  return `<div class="cityRow">${avatar(a.id)}<div><b>${CAST[a.id].name} · ${a.found.length} / 3</b><small>${routeName(a.place)}</small></div>${cityActionButton('date', 'Places', 'map')}</div>
    ${a.found.length !== 3 ? `<small>Find it</small><div class="cityRow"><div><h2 lang="pl">${words(w)}</h2></div>${wordAudio(w)}${wordAudio(w, true)}</div>` : ''}
    <div role="status">${last ? `<small>${a.hit ? 'Correct' : 'Try again'} · <span lang="pl">${words(last)}</span> · ${DICT[last][1]}</small>` : '<small>Tap a marker to walk over, or use the arrow keys.</small>'}</div>
    <div class="cityOptions">${a.items.map((item, i) => cityActionButton('target', `<span>${i + 1}<small>${DICT[item][1]}</small></span>`, a.found.includes(item) ? 'check' : null, i, a.found.includes(item))).join('')}</div>
    ${a.found.length === 3 ? cityActionButton('talk', 'Talk', 'speak', '', '', 'primary slim') : ''}`
}
function roomControls(a) {
  if (!roomIsCurrent(a)) return
  const side = a.root.querySelector('.cityAside')
  side.innerHTML = a.publicVisit
    ? venueControls(a)
    : a.chat
      ? cityConversation(a)
      : a.home
        ? furnitureMenu(a)
        : dateSearch(a)
  hydrate(side)
  const pins = a.root.querySelector('.cityPins')
  pins.innerHTML = roomPins(a)
    .map(({ key, slot, placed, done, active }) => {
      if ((a.home && !a.moving && !placed) || (!a.home && a.chat) || (a.publicVisit && a.mode !== 'item'))
        return ''
      const label = a.home ? (placed ? en(FURNITURE[key][0]) : 'Place') : DICT[key][1]
      return `<button type="button" class="cityPin ${active ? 'highlight' : ''}" data-do="city-target" data-id="${slot}" aria-label="${slot + 1} · ${label}" ${done ? 'disabled' : ''}>
      <span>${done ? icon('check') : slot + 1}</span>${a.home && placed ? '<img data-art="decor-' + key + '" alt="">' : ''}</button>`
    })
    .join('')
  hydrate(pins)
  a.scene?.update()
}
function mountCityRoom(place = 'home', id = null, mode = '') {
  const publicVisit = ['item', 'scene'].includes(mode)
  const g = game,
    home = place === 'home'
  if (publicVisit) {
    if (!Object.hasOwn(ROLE_SCENES, place) || !byDoor(g, place)) return
    id = roomHost(g, place)
  } else if (home ? !atHome(g) : !Object.hasOwn(DATE_SPOTS, place) || !walkPartner(g)) return
  else if (home) {
    const people = visitingPartners(g)
    if (id && !people.includes(id)) return
    id = id || ((g.stage === 'evening' || housemate(g)) && people[0]) || null
  } else id = walkPartner(g)
  const seed = drawSeed(g, 'stroll-' + g.day + '-' + place + '-' + id)
  const items = home ? [] : publicVisit ? venueItems(g, place, seed) : streetDeck(g, place, seed).slice(0, 3)
  const order = home ? [] : shuffle(items.slice(), seed + 103)
  if (publicVisit) {
    const q = currentTrail(g)?.step
    if (q?.op === 'item' && q.k === place) order.sort((x, y) => Number(y === q.item) - Number(x === q.item))
  }
  const a = {
    publicVisit,
    mode,
    turn: 0,
    g,
    place,
    home,
    id,
    day: g.day,
    stage: g.stage,
    items,
    order,
    found: [],
    target: order[0],
    chatIndex: 0,
    selected: CITY_DECOR.includes(g.flat?.last) ? g.flat.last : 'pot',
  }
  modal(
    publicVisit ? routeName(place) : home ? '3D apartment' : 'Walk together',
    `<div class="cityInterior${publicVisit ? ' lifeVenue' : ''}">
    <div class="cityWindow ${home ? 'inside' : ''}" tabindex="0" role="group" aria-label="Explore in 3D">${roomFallback(a)}
      <div class="cityPins"></div><small class="cityRenderState" role="status">${walkUnavailable ? 'Illustrated mode' : 'Opening 3D…'}</small>
    </div><div class="cityAside"></div></div>`,
  )
  cityRoom = a
  a.root = sheet.querySelector('.cityInterior')
  roomControls(a)
  if (publicVisit && mode === 'scene') startLine(a)
  else if (!home) say('word', a.target, false, true)
  const state = a.root.querySelector('.cityRenderState')
  if (!walkUnavailable)
    loadWalk()
      .then((engine) => {
        if (!roomIsCurrent(a)) return
        a.scene = engine.room(a)
        if (!a.scene) throw Error('3D unavailable')
        state.hidden = true
      })
      .catch(() => {
        if (roomIsCurrent(a)) state.textContent = localText('Illustrated mode')
      })
}
function roomAction(act, id, el) {
  const a = cityRoom,
    g = game
  if (act === 'city-room') return mountCityRoom()
  if (act === 'city-date') return dateGallery()
  if (act === 'city-stamps') return dateGallery(true)
  if (act === 'city-postcard') return walkPostcard(id)
  if (act === 'city-spot') return mountCityRoom(id)
  if (!roomIsCurrent(a) || !a.root.contains(el)) return
  if (a.publicVisit) return act === 'city-target' ? venueObject(a, +id) : undefined
  let audio,
    save = false
  if (act === 'city-target') {
    const item = roomPins(a)[+id]
    if (!item || item.done) return
    if (a.home) {
      if (a.moving) {
        if (moveFurniture(g, a.selected, item.slot)) save = true
        a.moving = false
      } else if (item.placed) {
        a.selected = item.key
        a.chat = null
        audio = [COACH, FURNITURE[item.key][0]]
      }
    } else {
      if (a.chat || a.found.length === 3) return
      a.last = item.key
      a.hit = a.last === a.target
      save = markStreetWord(g, a.place, a.target, a.hit, a.hint)
      if (a.hit) {
        a.found.push(a.target)
        a.target = a.order[a.found.length]
        a.hint = false
      } else a.hint = true
      audio = ['word', a.hit && a.target ? a.target : a.last]
    }
    a.scene?.visit(+id, a.home || a.hit)
  } else if (act === 'city-talk' && a.id && (a.home || a.found.length === 3)) {
    const chats = CHATS[a.id]
    const list = shuffle(chats.slice(), drawSeed(g, 'walk-chat-' + a.id + '-' + a.place + '-' + a.day))
    a.chat = list[a.chatIndex++ % list.length]
    a.response = null
    audio = [a.id, a.chat.question]
    a.scene?.gesture('think')
  } else if (act === 'city-answer' && a.chat && a.response == null && a.chat.answers[+id]) {
    a.response = +id
    audio = [a.id, a.chat.answers[a.response][1]]
    if (!a.home) save = saveDateStamp(g, a.id, a.place, a.chat, a.response)
    a.scene?.gesture(a.home ? 'laugh' : 'love')
  } else if (a.home) {
    if (act === 'city-invite') return mountCityRoom('home', id)
    if (act === 'city-return') a.chat = null
    if (act === 'city-select' && CITY_DECOR.includes(id)) {
      a.selected = id
      a.moving = false
      a.chat = null
    }
    if (act === 'city-move' && id === a.selected && onShow(g, id)) a.moving = !a.moving
    if (act === 'city-decor' && id === a.selected) save = buyDecor(g, id)
    if (act === 'city-toggle' && id === a.selected) {
      save = toggleDecor(g, id)
      a.moving = false
    }
    if (save) {
      audio = [COACH, FURNITURE[a.selected][0]]
      a.scene?.gesture('clap')
    }
  }
  if (save) {
    storeGame()
    if (a.home && a.g.stage === 'town') syncCityBalance(g)
  }
  roomControls(a)
  if (audio) say(...audio, false, true)
}
function syncCityBalance(g) {
  const purse = app.querySelector('.purse button[data-do=inventory]')
  if (purse) purse.innerHTML = g.coins + ' zł' + icon('pack')
  const balance = document.querySelector('#cw .cw-balance')
  if (balance) {
    balance.innerHTML = icon('storefront') + ' ' + g.coins + ' zł'
    balance.setAttribute('aria-label', localText('Shops and errands') + ' · ' + g.coins + ' zł')
  }
}
sheet.addEventListener('close', () => {
  if (!sheet.open) {
    cityRoom = null
    paperRound = null
  }
})

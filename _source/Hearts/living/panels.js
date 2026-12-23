// The same dashboard works in the illustrated city, the 3D streets and the phone layout.
const lifeButton = (verb, label, glyph = 'arrow', id = '', cls = 'soft slim', n = '', disabled = false) =>
  button(
    'life-' + verb,
    label,
    glyph,
    cls,
    (id !== '' ? 'data-id="' + id + '" ' : '') +
      (n !== '' ? 'data-n="' + n + '" ' : '') +
      (disabled ? 'disabled' : ''),
  )
const lifeBack = () => lifeButton('today', 'Warsaw today', 'back', '', 'quiet slim')
const cityName = (id) => CITIZENS[id].name
const cityAddress = (k) => `<span lang="pl" class="lifeAddress">${lifeAddress(k)}</span>`
const dayPhoto = (g, k) => seasonalArt(g, PLACES[k][2])
function lifeLine(line, who = COACH, slow = false) {
  const id = spokenBy(line, who)
  return `<div class="cityRow lifeLine"><div><b lang="pl">${sentence(id || COACH, line)}</b>${prefs.translations ? '<small>' + en(line) + '</small>' : ''}</div>
 ${id ? speakBtn(id, line) + (slow ? speakBtn(id, line, true) : '') : ''}</div>`
}
function todayShortcut(g) {
  const has =
    currentTrail(g) ||
    cityConcern(g) ||
    invitationFrom(g) ||
    appointment(g)?.state === 'yes' ||
    incomingLetter(g)
  return `<button type="button" class="lifeToday ${has ? 'lifeNews' : ''}" data-do="life-today" title="Warsaw today" aria-label="Warsaw today">${icon(CITY_HOURS[cityHour(g)][2])}<span>${CITY_HOURS[cityHour(g)][0]}</span></button>`
}
function todayDirectory(g) {
  const active = currentTrail(g)
  const label = active ? active.title : 'City missions'
  return (
    '<div class="cityActions">' +
    lifeButton('today', 'Warsaw today', 'calendar', '', 'primary slim') +
    lifeButton('trails', label, 'map') +
    '</div>'
  )
}
function lifeClock(g) {
  return `<div class="lifeClock" role="group" aria-label="Time of day">${CITY_HOURS.map(
    ([time, name, glyph], i) =>
      `<button data-do="life-hour" data-n="${i}" aria-pressed="${i === cityHour(g)}" ${i <= cityHour(g) ? 'disabled' : ''}>${icon(glyph)}<b>${time}</b><small>${name}</small></button>`,
  ).join('')}</div>
 <small>Move time forward to find different people. No activity slot used.</small>`
}
function townCard(g, k, caption, lead = '', who = null, other = null, time = cityHour(g)) {
  const figures = [other, who]
    .filter(Boolean)
    .map((id) => {
      const outfit = id === g.me ? playerWearFor(g) : CAST[id] ? seasonalWear(g, id) : 0
      return `<img alt="${cityName(id)}" class="lifeCut" data-art="${bodyArt(id, outfit)}">`
    })
    .join('')
  return `<div class="lifeCard light${time}"><img alt="" class="lifePhoto" data-art="${dayPhoto(g, k)}"><div class="lifeCutouts">${figures}</div><div class="lifeCaption"><small>${caption}</small><h3>${lead || routeName(k)}</h3>${cityAddress(k)}</div></div>`
}
function lifeTrailLink(g) {
  const r = currentTrail(g)
  const count = Object.keys(CITY_TRAILS).filter((k) => g.warsaw?.stamps?.[k]).length
  return lifeButton(
    'trails',
    `<span><b>${r ? r.title : 'City missions'}</b><small>${r ? 'Step ' + (1 + r.i) + ' / ' + r.steps.length : count + ' / 10 · ' + (g.warsaw?.routeDay === g.day ? 'Free practice' : '+3 zł')}</small></span>`,
    'map',
    '',
    'lifeNav',
  )
}
function todayAlerts(g) {
  const a = appointment(g),
    buddy = walkingBuddy(g),
    trouble = cityConcern(g),
    ask = invitationFrom(g)
  const row = (verb, id, text, glyph) =>
    lifeButton(verb, avatar(id) + '<span>' + cityName(id) + ' · ' + text + '</span>', glyph, id, 'lifeCall')
  let panel = trouble
    ? row('resolve', trouble.id, 'We need to talk', 'phone')
    : a?.state === 'yes' && a.day === g.day
      ? row('plan', a.id, 'Waiting for you · ' + routeName(a.at), 'pin')
      : ask
        ? row('person', ask, 'A date invitation', 'heart')
        : ''
  if (buddy) panel += row('person', buddy.id, buddy.hand ? 'Holding hands' : 'Walking together', 'people')
  return panel
}
function residentRow(g, row) {
  const { id, k, task } = row
  return lifeButton(
    'person',
    `${avatar(id)}<span><b>${cityName(id)}</b><small>${task} · ${task === 'With you' ? routeName(VENUES[g.pos]) : routeName(k)}</small></span>`,
    metInTown(g, id) ? 'people' : 'next',
    id,
    'lifeResident',
  )
}
function warsawToday() {
  const g = game,
    k = VENUES[g.pos],
    part = cityHour(g),
    local = byDoor(g, k)
  const roster = citySchedule(g),
    guests = roster.filter((x) => x.k === k && x.task !== 'With you')
  const [time, name] = CITY_HOURS[part],
    near = guests[0]?.id
  const open = local
    ? k === 'home'
      ? cityActionButton('room', '3D apartment', 'house', '', '', 'primary slim')
      : lifeButton('venue', 'Step inside', 'storefront', k, 'primary slim')
    : lifeButton('go', 'Walk to the door', 'pin', k, 'primary slim')
  const pending = cityPictures(g).length + (incomingLetter(g) ? 1 : 0)
  modal(
    'Warsaw today',
    `<div class="cityMenu lifePanel">
 ${townCard(g, k, 'Day ' + g.day + ' · ' + time + ' · ' + citySky(g), '<span lang="pl">' + PLACES[k][1] + '</span>', walkingBuddy(g)?.id || near)}
 <div class="cityActions">${open}${local && k !== 'home' ? lifeButton('speak', 'Practise a conversation', 'speak', k) : cityActionButton('list', 'All stops', 'map')}</div>
 ${todayAlerts(g)}
 <div class="lifeNavs">${lifeTrailLink(g)}${lifeButton('guide', '<span><b>Conversations</b><small>' + sceneCount(g) + ' / 15 · ' + phraseTotal(g) + ' / 6 zł</small></span>', 'speak', '', 'lifeNav')}
 ${lifeButton('people', '<span><b>People in town</b><small>' + roster.length + ' · ' + name + '</small></span>', 'people', '', 'lifeNav')}
 ${lifeButton('photos', '<span><b>Photo mail</b><small>' + (incomingLetter(g) ? 'New photo' : pending + ' / 8') + '</small></span>', 'camera', '', 'lifeNav')}</div>
 <div class="lifeSub"><h3>Time of day</h3><span>${citySky(g)}</span></div>${lifeClock(g)}
 <div class="lifeSub"><h3>Nearby</h3><span>${routeName(k)}</span></div>
 ${guests.map((row) => residentRow(g, row)).join('')}
 <div class="cityActions">${cityActionButton('guide', 'Shops and errands', 'storefront')}${cityActionButton('book', 'Street discoveries', 'book')}</div>
 </div>`,
  )
}
function townPeople() {
  const g = game,
    k = VENUES[g.pos],
    rows = citySchedule(g)
  const by = (key) => rows.filter((r) => r.task !== 'With you' && r.k === key)
  const groups = [k, ...VENUES.filter((v) => v !== k)]
  modal(
    'People in town',
    `<div class="cityMenu lifePanel">${todayAlerts(g)}${lifeClock(g)}
 ${groups
   .map(
     (key) =>
       `<section class="lifeGroup"><div class="lifeSub"><h3>${routeName(key)}</h3>${cityAddress(key)}</div>${by(
         key,
       )
         .map((r) => residentRow(g, r))
         .join('')}</section>`,
   )
   .join('')}${lifeBack()}</div>`,
  )
}
const PAL_SECRETS = {
  zofia:
    'The letter to “My favourite window” is in Zofia’s own handwriting. At ten, she wanted to know where a letter without a street name would go.',
  iga: 'Iga hides a pencil inside each tiny book. The last page is blank so the next reader can draw an ending.',
  franek:
    'Franek keeps a waterproof camera in his swim bag. Every picture in his first exhibition was taken just below the surface.',
  bolek:
    'The miniature tram’s last carriage never went missing. His father drew it on the underside of the base, ready for Bolek to build.',
  ewa: 'Ewa knows the wedding film by heart. Watch the reflection in the boat window and you can see her grandpa behind the camera.',
  tadek:
    'There is a little knot in the scarf for every apprentice Tadek has taught. The very first knot is his own.',
  nina: 'Nina can whistle the canary’s song. At the right gate, a second voice always finishes it.',
  lila: 'The first two cups have matching cracks under the glaze. Lila turned them into the stems of two different flowers.',
  radek:
    'Radek keeps a drawing of the heron in his logbook. On foggy mornings he adds a tiny yellow raincoat.',
  maks: 'Maks keeps every flavour idea in his hat. His first customer at the cart suggested pear with a pinch of salt.',
  tola: 'Tola’s first saxophone case still has a chalk drawing of the window where she heard those three notes.',
  mila: 'Every painting hides a tiny painted copy of the square in the blue window. The eleventh one took a magnifying glass.',
  klara:
    'Klara tested the courtyard with a cardboard model and a torch. The sunny patch is just wide enough for a chess table.',
  olek: 'Olek changes the last chord with the weather. The ferry skipper can tell when rain is coming just by listening.',
}
function residentMemory(g, id) {
  const p = cityNotes(g, id),
    m = lastStreet(g, id)
  const intro =
    personInWarsaw(g, p.intro) && p.intro !== id
      ? '<small>Introduced by · ' + cityName(p.intro) + '</small>'
      : ''
  const repaired =
    Number.isInteger(p.repairDay) && p.repairDay > 0 && p.repairDay <= g.day
      ? '<small>' +
        (p.repair === 0 ? 'Made up' : p.repair === 1 ? 'Taking time' : 'Missed connection') +
        ' · Day ' +
        p.repairDay +
        '</small>'
      : ''
  return (
    intro +
    repaired +
    (Number.isInteger(p.kept) && p.kept > 0 ? '<small>Promises kept · ' + p.kept + '</small>' : '') +
    (m
      ? `<details class="lifeStory"><summary>I remember · Day ${m.day}</summary><small>Your reply</small>${lifeLine(m.line, g.me)}<small>${cityName(id)}</small>${lifeLine(m.answer, id)}</details>`
      : '')
  )
}
function residentClue(g, id) {
  const clue = cityClue(g, id)
  if (!clue) return ''
  if (clue.count === 2)
    return `<div class="lifeStory"><h3>In confidence</h3><p>${CAST[id]?.secret || PAL_SECRETS[id]}</p></div>`
  const k = clue.key,
    here = byDoor(g, k)
  return `<section class="lifeStory"><div class="lifeSub"><h3>A personal clue · ${clue.count}/2</h3>${icon('lock')}</div>
 <div class="cityRow"><div><b>${routeName(k)}</b><small>${cityAddress(k)}</small></div>
 ${here ? lifeButton('clue', 'Look closer', 'sparkle', id) : lifeButton('search', 'Find a clue', 'pin', id)}</div></section>`
}
function invitationLine(g, offer) {
  if (offer.date) return cityLines.love
  const lines = {
    cafe: cityLines.coffee,
    river: cityLines.go,
    bakery: cityLines.roll,
    tram: cityLines.ride,
    cinema: cityLines.cinema,
    park: cityLines.walk,
    bistro: cityLines.seats,
  }
  return (
    lines[offer.at] ||
    [cityLines.walk, cityLines.where, cityLines.what][drawSeed(g, 'place-' + offer.id + '-' + offer.day) % 3]
  )
}
function residentPlan(g, id, offer) {
  const line = invitationLine(g, offer)
  return `<div class="lifeInvite"><div class="lifeSub"><h3>${offer.date ? 'A date invitation' : 'An invitation'}</h3><span>Today · ${routeName(offer.at)}</span></div>
 ${lifeLine(line, id)}<small>Meet today before you end your day. A walk is free.</small>
 <div class="cityActions">${lifeButton('accept', '<span lang="pl">Chętnie!</span>', 'check', id, 'primary slim')}
 ${lifeButton('later', '<span lang="pl">Może jutro?</span>', 'calendar', id)}</div></div>`
}
function showPerson(id, feedback = '') {
  const g = game
  if (!personInWarsaw(g, id) || g.stage !== 'town') return
  const row = citySchedule(g).find((r) => r.id === id),
    buddy = walkingBuddy(g),
    together = buddy?.id === id
  const k = together ? VENUES[g.pos] : row.k,
    known = metInTown(g, id),
    a = appointment(g),
    offer = cityInvitation(g, id)
  const f = cityTie(g, id),
    name = cityName(id)
  const meet = known || together || byDoor(g, k) || window.warsawWalk?.talkingTo?.() === id || a?.id === id
  const introduction = known && g.warsaw?.introDay !== g.day && introduceable(g, id)
  const mission =
    !currentTrail(g) &&
    Object.keys(CITY_TRAILS).find((key) => CITY_TRAILS[key][1] === id && !g.warsaw?.stamps?.[key])
  const location = byDoor(g, k) ? 'Nearby' : routeName(k)
  modal(
    name,
    `<div class="cityMenu lifePanel">${townCard(g, k, location + ' · ' + row.task, name, id)}
 <div class="lifeSub"><b>${CITIZENS[id].job}</b><span>${g.friends[id] ? status(f) : 'Friend only'} · ${hearts(f)} ${icon('heart', 'full')}</span></div>
 ${feedback ? '<div role="status" class="lifeNote">' + feedback + '</div>' : ''}
 ${cityConcern(g)?.id === id ? lifeButton('resolve', 'We need to talk', 'phone') : a?.state === 'yes' && a.id === id ? lifeButton('plan', 'Today’s plan', 'calendar') : meet && offer ? residentPlan(g, id, offer) : ''}
 ${!together && !byDoor(g, k) ? lifeButton('visit-friend', 'Meet here · ' + routeName(k), 'pin', id, !meet ? 'primary slim' : 'soft slim') : ''}
 ${meet && mission ? lifeButton('offer', avatar(id) + '<span>Can you help? · ' + CITY_TRAILS[mission][0] + '</span>', 'map', mission, 'lifeCall') : ''}
 ${meet ? lifeButton('chat', 'Talk', 'people', id) : ''}
 ${
   known
     ? `<div class="cityActions">
 ${together ? lifeButton('leave', 'End walk', 'back', id) : !buddy ? lifeButton('join', 'Walk together', 'people', id) : ''}
 ${(together || !buddy) && canHoldPaws(g, id) ? lifeButton('hands', buddy?.hand ? 'Let go' : 'Hold hands', 'heart', id) : ''}
 ${introduction ? lifeButton('intro', 'Meet a friend · ' + cityName(introduction), 'people', id) : ''}</div>`
     : ''
 }
 ${residentMemory(g, id)}${residentClue(g, id)}
 <div class="cityActions">${lifeBack()}${lifeButton('people', 'People in town', 'people')}</div></div>`,
  )
}
function showPlan() {
  const g = game,
    a = appointment(g)
  if (!a || a.state !== 'yes' || a.day !== g.day) return warsawToday()
  const { at: k, id } = a,
    here = byDoor(g, k),
    date = a.date && cityDateReady(g, id)
  modal(
    'Today’s plan',
    `<div class="cityMenu lifePanel">${townCard(g, k, cityName(id) + ' · ' + CITY_HOURS[cityHour(g)][0], '', id)}
 ${lifeLine(invitationLine(g, { ...a, date }), id)}
 ${
   here
     ? `${date ? lifeButton('date', 'Start a date · 1 activity', 'heart', id, 'primary slim') : ''}
 ${lifeButton('keep', 'Take a walk · Free', 'people', id, date ? 'soft slim' : 'primary slim')}
 <small>Keep a promise · +1 heart</small>`
     : lifeButton('meet', 'Meet here · ' + routeName(k), 'pin', id, 'primary slim')
 }
 ${lifeButton('cancel', 'Cancel plans', 'close', id, 'quiet slim')}${lifeBack()}</div>`,
  )
}
function showConcern(answer = null) {
  const g = game,
    c = cityConcern(g)
  if (answer)
    return modal(
      'We need to talk',
      `<div class="cityMenu lifePanel">${lifeLine(answer.line, answer.id)}${cityLettersLink(g)}${button('close', 'Back', 'back', 'soft')}</div>`,
    )
  if (!c) return
  const id = c.id
  modal(
    'We need to talk',
    `<div class="cityMenu lifePanel"><div class="cityRow">${avatar(id)}<div><b>${cityName(id)}</b>
 <small>${c.kind === 'late' ? 'You missed your meeting.' : 'Another date left them unsure where you stand.'}</small></div></div>
 ${lifeLine(c.kind === 'late' ? cityLines.wait : cityLines.stay, id)}
 ${[cityLines.sorry, cityLines.later, cityLines.no].map((line, i) => `<div class="lifeReply"><div><small>${['Apologise', 'Ask for time', 'Brush it off · −1 heart'][i]}</small>${lifeLine(line, g.me)}</div>${lifeButton('answer', '', 'arrow', id, 'primary slim', i).replace('<button ', '<button aria-label="' + pl(line) + '" ')}</div>`).join('')}</div>`,
  )
}
function cityLettersLink(g) {
  const unread = incomingLetter(g)
  return `<div class="cityActions lifeMail">${lifeButton('photos', 'Photo mail · ' + (unread ? 'New photo' : cityPictures(g).length + '/8'), 'camera')}
 ${['town', 'evening'].includes(g.stage) && cityConcern(g) ? lifeButton('resolve', 'We need to talk', 'phone') : g.stage === 'town' && invitationFrom(g) ? lifeButton('person', 'A date invitation', 'heart', invitationFrom(g)) : ''}</div>`
}
function letterExchange(g, p, chat) {
  if (!chat) return ''
  if ([0, 1].includes(p.reply)) {
    const [line, answer] = chat.answers[p.reply]
    return (
      '<div class="lifeStory"><small>Your reply</small>' +
      lifeLine(line, g.me) +
      '<small>' +
      cityName(p.id) +
      '</small>' +
      lifeLine(answer, p.id) +
      '</div>'
    )
  }
  if (!canReplyToPhoto(g, p)) return ''
  return chat.answers
    .map(
      ([reply], n) =>
        '<div class="lifeReply"><div>' +
        lifeLine(reply, g.me) +
        '</div>' +
        lifeButton('mail-reply', '', 'arrow', p.id, 'primary slim', n).replace(
          '<button ',
          '<button aria-label="' + pl(reply) + '" ',
        ) +
        '</div>',
    )
    .join('')
}
function showLetters() {
  const g = game
  if (openCityLetters(g)) storeGame()
  const photos = cityPictures(g)
  const labels = {
    walk: 'Walking together',
    help: 'A little help',
    date: 'A date',
    trust: 'In confidence',
    letter: 'A note for you',
    intro: 'An introduction',
    promise: 'Today’s plan',
    scene: 'Conversations',
  }
  const lines = {
    walk: cityLines.stay,
    help: cityLines.thanksFor,
    date: cityLines.happy,
    trust: cityLines.trust,
    intro: cityLines.hi,
    promise: cityLines.yesPlan,
    scene: cityLines.thanks,
  }
  modal(
    'Photo mail',
    `<div class="cityMenu lifePanel">
 <small>Your eight latest photos. Meet people in the city to receive more.</small>
 ${photos
   .map((p) => {
     const { id, k } = p,
       day = { ...g, day: p.day },
       chat = letterChat(g, p)
     const note = lines[p.kind] || chat.question
     return `<article class="lifeLetter">${townCard(day, k, 'Day ' + p.day + ' · ' + routeName(k), cityName(id), id, ['walk', 'date'].includes(p.kind) ? g.me : null, Number.isInteger(p.time) && CITY_HOURS[p.time] ? p.time : 0)}
 <div class="lifeSub"><b>${labels[p.kind]}</b>${g.stage === 'town' ? lifeButton('person', cityName(id), 'next', id, 'quiet slim') : ''}</div>
 ${personInWarsaw(g, p.by) ? '<small>Introduced by · ' + cityName(p.by) + '</small>' : ''}
 ${lifeLine(note, id)}${letterExchange(g, p, chat)}</article>`
   })
   .join('')}
 ${g.stage === 'town' ? lifeBack() : button('close', 'Back', 'back', 'soft')}</div>`,
  )
}

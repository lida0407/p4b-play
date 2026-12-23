// A street conversation costs nothing. Invitations always require a separate, explicit decision.
const cityNotes = (g, id) => (lifeObject(g.warsaw?.met?.[id]) ? g.warsaw.met[id] : {})
function penFriend(g, id) {
  const life = cityLife(g)
  if (!lifeObject(life.met)) life.met = {}
  if (!lifeObject(life.met[id])) life.met[id] = {}
  return life.met[id]
}
function rememberStreet(g, id, key, choice) {
  if (
    !personInWarsaw(g, id) ||
    g.stage !== 'town' ||
    !chatEntry(id, key)?.answers[choice] ||
    ![0, 1].includes(choice)
  )
    return false
  const p = penFriend(g, id)
  if (p.day !== g.day) p.visits = Math.min(364, (Number(p.visits) || 0) + 1)
  p.day = g.day
  p.q = key
  p.reply = choice
  return true
}
function lastStreet(g, id) {
  const p = cityNotes(g, id),
    row = chatEntry(id, p.q)
  return Number.isInteger(p.day) &&
    p.day > 0 &&
    p.day <= g.day &&
    [0, 1].includes(p.reply) &&
    row?.answers[p.reply]
    ? { day: p.day, line: row.answers[p.reply][0], answer: row.answers[p.reply][1] }
    : null
}
function introduceable(g, id) {
  if (!personInWarsaw(g, id) || !metInTown(g, id)) return null
  const first = CITY_LIVES[id][2]
  return (
    [first, ...shuffle(Object.keys(CITY_LIVES), drawSeed(g, 'friend-of-' + id))].find(
      (k) => k !== id && personInWarsaw(g, k) && !metInTown(g, k),
    ) || null
  )
}
function introduceResident(g, id) {
  const other = introduceable(g, id)
  if (!other || g.stage !== 'town' || g.warsaw?.introDay === g.day) return false
  const life = cityLife(g)
  life.introDay = g.day
  penFriend(g, other).intro = id
  sendCityPhoto(g, other, CITY_LIVES[other][0], 'intro', id)
  return other
}
function sendCityPhoto(g, id, k, kind, by = null) {
  if (!personInWarsaw(g, id) || !VENUES.includes(k)) return
  const life = cityLife(g),
    post = Array.isArray(life.photos) ? life.photos : []
  const letter = { day: g.day, id, k, kind, time: cityHour(g) }
  if (by) letter.by = by
  if (kind === 'letter') {
    const recent = post.find((p) => p?.kind === 'letter' && p.id === id)?.q
    const chats = shuffle(CHATS[id], drawSeed(g, 'mail/' + g.day + '/' + id))
    letter.q = (chats.find((c) => c.key !== recent && c.key !== cityNotes(g, id).q) || chats[0]).key
  }
  life.photos = [
    letter,
    ...post.filter((p) => p && !(p.day === g.day && p.kind === kind && p.id === id)),
  ].slice(0, 8)
}
function cityPictures(g) {
  const a = g.warsaw?.photos
  return Array.isArray(a)
    ? a
        .filter(
          (p) =>
            p &&
            Number.isInteger(p.day) &&
            p.day > 0 &&
            p.day <= g.day &&
            personInWarsaw(g, p.id) &&
            VENUES.includes(p.k) &&
            ['intro', 'walk', 'date', 'help', 'promise', 'scene', 'trust', 'letter'].includes(p.kind),
        )
        .slice(0, 8)
    : []
}
function letterChat(g, p) {
  if (p?.kind !== 'letter' || !personInWarsaw(g, p.id)) return null
  const chats = CHATS[p.id]
  return chatEntry(p.id, p.q) || chats[drawSeed(g, 'mail/' + p.day + '/' + p.id) % chats.length]
}
function canReplyToPhoto(g, p) {
  return (
    p?.kind === 'letter' &&
    p.day === g.day &&
    g.warsaw?.mailDay === g.day &&
    ['town', 'evening'].includes(g.stage) &&
    ![0, 1].includes(p.reply)
  )
}
function replyToPhoto(g, id, n) {
  const p = cityPictures(g).find((p) => p.id === id && canReplyToPhoto(g, p))
  if (!p || ![0, 1].includes(n)) return false
  const chat = letterChat(g, p)
  if (!chat?.answers[n]) return false
  p.reply = n
  const [line, answer] = chat.answers[n]
  learn(g, id, chat.question)
  learn(g, g.me, line)
  learn(g, id, answer)
  return true
}
function incomingLetter(g) {
  if (!g || !['town', 'evening'].includes(g.stage) || g.day < 2 || g.warsaw?.mailDay === g.day) return null
  const friends = Object.keys(CITY_LIVES).filter((id) => personInWarsaw(g, id) && metInTown(g, id))
  if (!friends.length) return null
  const id = shuffle(friends, drawSeed(g, 'postcard/' + g.day))[0]
  return { day: g.day, id, k: CITY_LIVES[id][1], kind: 'letter', time: cityHour(g) }
}
function openCityLetters(g) {
  const p = incomingLetter(g)
  if (!p) return false
  sendCityPhoto(g, p.id, p.k, p.kind)
  cityLife(g).mailDay = g.day
  return true
}
function cityDateReady(g, id) {
  const f = g.friends[id]
  return !!(f && f.n === 5 && f.dating && f.last < g.day && openHeart(g, id) && !g.morning?.date)
}
// A personal invitation to a favourite place. Only a mutually established date can offer romance.
function cityInvitation(g, id) {
  if (!personInWarsaw(g, id) || g.stage !== 'town' || !metInTown(g, id)) return null
  const plan = appointment(g)
  if (
    (plan?.day === g.day && ['yes', 'kept'].includes(plan.state)) ||
    cityConcern(g) ||
    cityNotes(g, id).later === g.day
  )
    return null
  const [job, hobby, , evening] = CITY_LIVES[id]
  const date = cityDateReady(g, id)
  const at = [hobby, evening, job].filter((k) => k !== 'home' && k !== VENUES[g.pos])
  const index = drawSeed(g, 'invite-' + id + '-' + g.day) % at.length
  return { id, at: at[index], day: g.day, date, state: 'yes' }
}
function invitationFrom(g) {
  if (!g || g.stage !== 'town') return null
  const ids = Object.keys(g.friends).filter((id) => cityDateReady(g, id) && cityInvitation(g, id))
  return ids.length ? shuffle(ids, drawSeed(g, 'first-move-' + g.day))[0] : null
}
function answerCityInvite(g, id, yes) {
  const offer = cityInvitation(g, id)
  if (!offer) return false
  if (!yes) {
    penFriend(g, id).later = g.day
    return true
  }
  const life = cityLife(g)
  life.plan = offer
  sendCityPhoto(g, id, offer.at, 'promise')
  return true
}
function cityConcern(g) {
  const p = appointment(g)
  if (p?.state === 'yes' && p.day < g.day) return { id: p.id, kind: 'late' }
  const a = g.warsaw?.tension
  if (
    a &&
    personInWarsaw(g, a.id) &&
    canHoldPaws(g, a.id) &&
    Number.isInteger(a.day) &&
    a.day > 0 &&
    a.day <= g.day &&
    a.kind === 'jealous'
  )
    return a
  return null
}
function settleConcern(g, choice) {
  const a = cityConcern(g)
  if (!a || ![0, 1, 2].includes(choice) || !['town', 'evening'].includes(g.stage)) return false
  const life = cityLife(g),
    p = penFriend(g, a.id)
  if (a.kind === 'late') life.plan.state = 'settled'
  else life.tension = null
  p.repair = choice
  p.repairDay = g.day
  if (choice === 2) {
    const f = cityTie(g, a.id)
    if (hearts(f) > 0) f.heartChange = (f.heartChange || 0) - 1
  } else if (choice === 0) sendCityPhoto(g, a.id, CITY_LIVES[a.id][1], 'trust')
  return true
}
function endCityPlan(g) {
  const a = appointment(g)
  if (a?.day !== g.day || a.state !== 'yes' || g.stage !== 'town') return false
  a.state = 'cancelled'
  penFriend(g, a.id).later = g.day
  return true
}
function keepCityPlan(g, asDate) {
  const a = appointment(g)
  if (
    a?.day !== g.day ||
    a.state !== 'yes' ||
    !byDoor(g, a.at) ||
    (asDate && (!a.date || !cityDateReady(g, a.id)))
  )
    return false
  const life = cityLife(g),
    p = penFriend(g, a.id)
  a.state = 'kept'
  p.kept = (Number.isInteger(p.kept) ? p.kept : 0) + 1
  p.lastPlan = g.day
  const f = cityTie(g, a.id)
  if (life.bondDay !== g.day) {
    f.heartChange = (f.heartChange || 0) + 1
    life.bondDay = g.day
  }
  if (asDate) {
    // The actual date still runs through the venue lesson and the original local-date gates.
    if (!enter(g, a.at, a.id)) return false
    g.visit.appointment = true
  } else {
    sendCityPhoto(g, a.id, a.at, 'walk')
    life.walk = { day: g.day, id: a.id, hand: false, from: g.pos }
  }
  return true
}
function afterCityDate(g, id) {
  if (!g.visit?.appointment || g.visit.id !== id || !canHoldPaws(g, id)) return
  sendCityPhoto(g, id, g.visit.key, 'date')
  if (g.partner) return
  const other = Object.keys(g.friends).find((k) => k !== id && canHoldPaws(g, k) && g.friends[k].n >= 3)
  if (other) cityLife(g).tension = { id: other, day: g.day, kind: 'jealous' }
}
function joinCityWalk(g, id, hand = false) {
  if (g.stage !== 'town' || !personInWarsaw(g, id) || !metInTown(g, id) || (hand && !canHoldPaws(g, id)))
    return false
  const old = walkingBuddy(g)
  if (old && old.id !== id) return false
  cityLife(g).walk = { day: g.day, id, hand: !!hand, from: old?.from ?? g.pos }
  return true
}
function finishCityWalk(g) {
  if (!walkingBuddy(g)) return false
  cityLife(g).walk = null
  return true
}
function snapCityWalk(g) {
  const a = walkingBuddy(g)
  if (!a || a.from === g.pos || !byDoor(g, VENUES[g.pos])) return false
  const p = penFriend(g, a.id)
  if (p.photo === g.day) return false
  p.photo = g.day
  sendCityPhoto(g, a.id, VENUES[g.pos], 'walk')
  return true
}
// Each clue is earned in the exact place, even when the guide is away at work.
// Save flags only. The text comes from the cast, never from a stored HTML string.
function cityClue(g, id) {
  if (!personInWarsaw(g, id) || !metInTown(g, id)) return null
  const p = cityNotes(g, id)
  const [job, hobby, , evening] = CITY_LIVES[id]
  const list = [hobby, job === 'home' ? evening : job]
  const key = list[p.clues === 1 ? 1 : 0]
  return { key, count: p.clues === 2 ? 2 : p.clues === 1 ? 1 : 0 }
}
function gatherClue(g, id) {
  const clue = cityClue(g, id)
  if (!clue || clue.count === 2 || !byDoor(g, clue.key)) return false
  const p = penFriend(g, id)
  p.clues = clue.count + 1
  if (p.clues === 2) sendCityPhoto(g, id, clue.key, 'trust')
  return true
}

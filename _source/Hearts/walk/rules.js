// Warsaw is the only owner of the calendar, money, friendships and possessions.
// Practice tracks two small bit masks per stop, even after hundreds of visits.
function streetWordSet(g, place) {
  const state = g.cityWords?.[place]
  return CITY_WORDS[place].map((w, i) => ({
    w,
    found: !!(state?.found & (1 << i)),
    miss: !!(state?.miss & (1 << i)),
  }))
}
const streetCount = (g, place) => streetWordSet(g, place).filter((x) => x.found).length
const streetTotal = (g) => VENUES.reduce((n, k) => n + streetCount(g, k), 0)
function streetDeck(g, place, seed) {
  const priority = (x) => (x.miss ? 0 : x.found ? 2 : 1)
  return shuffle(streetWordSet(g, place), seed)
    .sort((a, b) => priority(a) - priority(b))
    .map((x) => x.w)
}
function streetOptions(deck, i, seed) {
  return shuffle(
    [
      deck[i],
      ...shuffle(
        deck.filter((w) => w !== deck[i]),
        seed,
      ).slice(0, 2),
    ],
    seed + 41,
  )
}
function markStreetWord(g, place, word, ok, help = false) {
  const i = Object.hasOwn(CITY_WORDS, place) ? CITY_WORDS[place].indexOf(word) : -1
  if (i < 0) return false
  if (!g.cityWords || typeof g.cityWords !== 'object' || Array.isArray(g.cityWords)) g.cityWords = {}
  const state = g.cityWords[place]
  const record = state && typeof state === 'object' && !Array.isArray(state) ? state : {}
  const bit = 1 << i
  if (ok) record.found = record.found | bit
  record.miss = !ok || help ? record.miss | bit : record.miss & ~bit
  g.cityWords[place] = record
  // Rehearse a lesson already in the notebook without adding 60 copies to every slot.
  const lesson = g.lessons.find((t) => pl(t.line).toLowerCase() === word)
  if (lesson && lesson.memory?.last !== g.day) recallRecord(g, lesson, ok, help, place)
  return true
}
function shopAtStop(g, k) {
  const item = Object.hasOwn(GOODS, k) && GOODS[k]
  return !!(g.stage === 'town' && item && item[4] === VENUES[g.pos] && purchaseGoods(g, k, item[3]))
}
// Choose contacts who have already appeared, with familiar neighbours standing in on day one.
// An accepted route keeps the same name and destination if the player meets someone new.
function cityOffers(g) {
  if (g.stage !== 'town' || errandDone(g)) return []
  const seed = drawSeed(g, 'shopping-' + g.day)
  const met = bagContacts(g)
  const names = shuffle(met.length ? met : PAL_IDS, seed)
  const shops = shuffle(Object.keys(ERRANDS), seed + 33)
  const score = (k) => (g.bag?.[k] > 0 ? 0 : GOODS[k][3] <= g.coins ? 1 : 2)
  return shops
    .sort((a, b) => score(a) - score(b))
    .map((item, i) => {
      const from = GOODS[item][4],
        who = names[i % names.length]
      const stops = VENUES.filter((p) => p !== 'home' && p !== from && CITY_LINES[p]?.length >= 3)
      const to = shuffle(stops, seed + 7 * Object.keys(ERRANDS).indexOf(item))[0]
      return { day: g.day, item, who, to }
    })
}
function activeDelivery(g) {
  const d = g.delivery
  if (
    !d ||
    d.day !== g.day ||
    errandDone(g) ||
    !Object.hasOwn(ERRANDS, d.item) ||
    !Object.hasOwn(CITIZENS, d.who) ||
    d.who === g.me ||
    !VENUES.includes(d.to) ||
    d.to === 'home' ||
    d.to === GOODS[d.item][4]
  )
    return null
  return d
}
function deliveryStop(g) {
  const d = activeDelivery(g)
  return d && (g.bag?.[d.item] > 0 ? d.to : GOODS[d.item][4])
}
function chooseDelivery(g, k) {
  if (g.stage !== 'town' || activeDelivery(g)) return false
  const route = cityOffers(g).find((offer) => offer.item === k)
  if (!route) return false
  g.delivery = route
  return true
}
function dropDelivery(g) {
  if (g.stage !== 'town' || !activeDelivery(g)) return false
  g.delivery = null
  return true
}
function atRecipient(g, k) {
  const d = activeDelivery(g)
  return !!(d && g.stage === 'town' && d.item === k && VENUES[g.pos] === d.to && g.bag?.[k] > 0)
}
// Reuse the real total from the last till order. Every answer is a recorded Polish amount.
function changeOrder(g) {
  const s = g.shift
  if (g.stage !== 'work' || !s?.wage || s.task !== 3 || !JOB_IDS.includes(s.key)) return null
  const index = CASH_AMOUNTS.findIndex((_, i) => priceLine(i) === s.report?.[3]?.line)
  if (index < 0) return null
  const total = CASH_AMOUNTS[index][0]
  const cash = [5, 10, 20, 25, 50, 100].find((n) => CASH_AMOUNTS.some(([v]) => v === n - total))
  const due = cash - total
  const seed = drawSeed(g, 'till-' + s.key + '-' + s.number)
  const others = shuffle(
    CASH_AMOUNTS.map(([n]) => n).filter((n) => n !== due && n < cash),
    seed,
  )
  const options = shuffle([due, ...others.slice(0, 2)], seed + 101)
  const wrong = Array.isArray(s.till?.wrong)
    ? s.till.wrong.filter((n) => options.includes(n) && n !== due)
    : []
  const solved = s.till?.solved === true
  return {
    index,
    total,
    cash,
    due,
    options,
    wrong,
    solved,
    tip: solved ? s.till.tip : !wrong.length && g.tillDay !== g.day ? 2 : 0,
  }
}
function makeChange(g, n) {
  const t = changeOrder(g)
  if (!t || t.solved || !t.options.includes(n) || t.wrong.includes(n)) return null
  const solved = n === t.due,
    tip = solved ? t.tip : 0
  if (!solved) t.wrong.push(n)
  g.shift.till = { ...g.shift.till, wrong: t.wrong, solved, tip }
  if (tip) {
    g.coins += tip
    g.tillDay = g.day
  }
  recallRecord(g, learn(g, COACH, priceLine(t.index)), solved, !!t.wrong.length, g.shift.key)
  return solved
}

const CITY_DECOR = ['pot', 'plant', 'lamp', 'vinyl', 'chair', 'table']
function roomOrder(g) {
  const prior = g.flat?.layout
  return [
    ...new Set([...(Array.isArray(prior) ? prior.filter((k) => CITY_DECOR.includes(k)) : []), ...CITY_DECOR]),
  ]
}
function moveFurniture(g, k, n) {
  if (!atHome(g) || !CITY_DECOR.includes(k) || !onShow(g, k) || !Number.isInteger(n) || n < 0 || n >= 6)
    return false
  const order = roomOrder(g),
    from = order.indexOf(k)
  if (n === from) return false
  ;[order[from], order[n]] = [order[n], order[from]]
  apartment(g).layout = order
  return true
}
function visitingPartners(g) {
  if (!atHome(g)) return []
  const present = (g.stage === 'evening' && g.evening?.guest) || housemate(g)
  if (present) return Object.hasOwn(CITIZENS, present) && present !== g.me ? [present] : []
  if (g.stage !== 'town') return []
  return IDS.filter((id) => id !== g.me && g.friends[id]?.dating && openHeart(g, id))
}
const DATE_SPOTS = Object.fromEntries(VENUES.filter((p) => p !== 'home').map((p) => [p, CITY_WORDS[p]]))
function walkPartner(g) {
  if (!g) return null
  const s = g.scene,
    e = g.evening,
    a = g.festival
  const id =
    g.stage === 'local' && s?.step === 1
      ? s.id
      : g.stage === 'result' && s && daytimeDate(g)
        ? s.id
        : g.stage === 'festival' && a?.step === 'done' && a.kind === 'date'
          ? a.id
          : g.stage === 'evening' && e?.step === 'done' && e.date
            ? e.guest
            : null
  return id && IDS.includes(id) && id !== g.me && g.friends[id]?.dating && openHeart(g, id) ? id : null
}
function dateStamp(g, id, place) {
  const value = g.dateWalks?.[id]?.[place]
  const day = Array.isArray(value) ? value[0] : value
  return Number.isInteger(day) && day > 0 && day <= YEAR_END ? day : 0
}
function savedWalkLine(g, id, place) {
  const value = g.dateWalks?.[id]?.[place]
  if (!dateStamp(g, id, place) || !Array.isArray(value)) return null
  const [, key, n] = value
  const entry = CHATS[id]?.find((c) => c.key === key)
  return entry && [0, 1].includes(n) && entry.answers[n] ? [entry.question, ...entry.answers[n]] : null
}
function saveDateStamp(g, id, place, chat, reply) {
  if (!id || walkPartner(g) !== id || !Object.hasOwn(DATE_SPOTS, place) || dateStamp(g, id, place))
    return false
  if (!g.dateWalks || typeof g.dateWalks !== 'object' || Array.isArray(g.dateWalks)) g.dateWalks = {}
  if (!g.dateWalks[id] || typeof g.dateWalks[id] !== 'object' || Array.isArray(g.dateWalks[id]))
    g.dateWalks[id] = {}
  // A stable conversation id and a branch are enough to replay the first exchange.
  // Never place pictures, recordings or a second copy of the script into a save.
  const recorded = chat && CHATS[id].includes(chat) && [0, 1].includes(reply)
  g.dateWalks[id][place] = recorded ? [g.day, chat.key, reply] : g.day
  return true
}

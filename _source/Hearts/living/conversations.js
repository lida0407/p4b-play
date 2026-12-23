// Reuse the game's studio takes. Each turn accepts one of three complete utterances,
// either spoken or selected. The objective and any pronunciation bonus are independent.
const cityLines = {
  hi: 'Dzień dobry!|Good morning!',
  ready: 'Jasne, słucham.|Of course, I’m listening.',
  order: 'Co zamawiamy?|What are we ordering?',
  all: 'Czy to wszystko?|Is that everything?',
  here: 'Proszę bardzo.|Here you go.',
  yes: 'Tak, oczywiście.|Yes, of course.',
  happy: 'Tak, bardzo chętnie!|Yes, I’d love to!',
  see: 'Do zobaczenia jutro.|See you tomorrow.',
  thanks: 'Dziękuję!|Thank you!',
  together: 'Tak, możemy iść razem.|Yes, we can go together.',
  time: 'Mamy jeszcze pięć minut.|We still have five minutes.',
  coffee: 'Masz ochotę na kawę?|Would you like a coffee?',
  roll: 'Masz ochotę na bułkę?|Do you feel like a roll?',
  where: 'Gdzie zaczniemy?|Where shall we start?',
  go: 'Chodźmy nad wodę.|Let’s go down to the water.',
  seats: 'Gdzie chcesz usiąść?|Where do you want to sit?',
  voice: 'Jasne. Nie ma pośpiechu.|Sure. There’s no rush.',
  timeToMeet: 'Spotkajmy się o szóstej.|Let’s meet at six.',
  next: 'Następny przystanek.|Next stop.',
  ride: 'Przejedziemy się tramwajem?|Shall we take a tram ride?',
  cinema: 'Co dzisiaj oglądamy?|What are we watching today?',
  slow: 'Tak, ale powoli.|Yes, but slowly.',
  what: 'Co robimy wieczorem?|What are we doing this evening?',
  bakery: 'Dzień dobry! Jestem Bruno.|Hello! I’m Bruno.',
  work: 'Masz czas po pracy?|Do you have time after work?',
  sorry: 'Przepraszam. To moja wina.|I’m sorry. It’s my fault.',
  late: 'Spóźnię się. Zaczekasz?|I’ll be late. Will you wait?',
  later: 'Może jutro?|Maybe tomorrow?',
  walk: 'Chodźmy na spacer.|Let’s go for a walk.',
  love: 'Zapraszam cię na randkę.|I’d like to take you on a date.',
  trust: 'Możesz na mnie liczyć.|You can count on me.',
  thanksFor: 'Dziękuję za pomoc.|Thank you for your help.',
  yesPlan: 'Świetny pomysł!|Great idea!',
  wait: 'To jeszcze poczekam.|I’ll wait a little longer.',
  no: 'To może kiedy indziej.|Maybe another time, then.',
  stay: 'Dobrze, że tu jesteś.|I’m glad you’re here.',
}
// The first index is a task, the other two are contrasting replies from this venue.
// Every venue uses its six original sentences, in a different order each day.
const ROLE_SCENES = {
  bakery: ['bruno', 'bakery', [0, 1, 3], 'all', [4, 2, 5], 'here'],
  cafe: ['ola', 'coffee', [0, 1, 3], 'all', [4, 2, 5], 'here'],
  market: ['lila', 'hi', [1, 0, 3], 'all', [5, 2, 4], 'here'],
  bistro: ['felek', 'hi', [0, 2, 4], 'ready', [3, 1, 5], 'here'],
  gym: ['anka', 'where', [1, 0, 3], 'time', [4, 2, 5], 'yes'],
  pool: ['franek', 'hi', [4, 0, 1], 'here', [2, 3, 5], 'yes'],
  shop: ['tadek', 'hi', [1, 0, 4], 'yes', [5, 2, 3], 'here'],
  library: ['iga', 'hi', [0, 1, 3], 'here', [4, 2, 5], 'see'],
  street: ['mila', 'hi', [1, 3, 4], CITY_LINES.street[2], [0, 2, 5], 'together'],
  hall: ['pola', 'stay', [2, 0, 1], 'what', [4, 3, 5], 'happy'],
  florist: ['maja', CITY_LINES.florist[1], [4, 2, 3], 'ready', [5, 0, 1], 'here'],
  park: ['maks', 'seats', [3, 0, 1], CITY_LINES.park[4], [5, 2, 4], 'yes'],
  cinema: ['ewa', 'hi', [1, 0, 4], 'here', [3, 2, 5], 'yes'],
  river: ['daria', 'work', [1, 0, 5], 'go', [3, 2, 4], 'yes'],
  tram: ['leon', 'ride', [1, 0, 3], 'yes', [2, 4, 5], 'next'],
}
// A concrete intention disambiguates otherwise perfectly polite replies.
const ROLE_GOALS = {
  bakery: ['Order bread and a roll.', 'Add two doughnuts.'],
  cafe: ['Order a small coffee.', 'Ask for no sugar.'],
  market: ['Buy a kilo of apples.', 'Ask for a receipt.'],
  bistro: ['Ask for a table for two.', 'Order tomato soup.'],
  gym: ['Suggest a warm-up.', 'Ask for a break.'],
  pool: ['Buy a ticket for one hour.', 'Ask about the water temperature.'],
  shop: ['Ask to try it on.', 'Ask for a smaller size.'],
  library: ['Look for a book.', 'Ask when to return it.'],
  street: ['Explain that you need an address.', 'Ask how far it is.'],
  hall: ['Thank your host for the invitation.', 'Invite them to dance.'],
  florist: ['Mention yellow tulips.', 'Ask to have them wrapped.'],
  park: ['Suggest a rest on the bench.', 'Ask about an umbrella.'],
  cinema: ['Buy two regular tickets.', 'Ask about subtitles.'],
  river: ['Suggest meeting by the Vistula.', 'Ask to take a photo.'],
  tram: ['Check if the tram goes downtown.', 'Ask which stop you need.'],
}
const roleRow = (k, i) => ROLE_SCENES[k][2 + i * 2]
function sceneLine(g, k, i) {
  const key = ROLE_SCENES[k][1 + 2 * i]
  return key === 'bakery' && g.me === 'bruno' ? cityLines.hi : cityLines[key] || key
}
function roleChoices(g, k, i) {
  return shuffle(roleRow(k, i), drawSeed(g, 'scene/' + k + '/' + i + '/' + g.day))
}
function roomHost(g, k) {
  const host = ROLE_SCENES[k][0]
  return host === g.me ? (k === 'bakery' ? 'ola' : 'bruno') : host
}
function spokenBy(line, id = 'guide') {
  if (AUDIO[id + '|' + pl(line)]) return id
  if (AUDIO[COACH + '|' + pl(line)]) return COACH
  return Object.keys(AUDIO)
    .find((k) => k.endsWith('|' + pl(line)))
    ?.split('|')[0]
}
const sentenceScores = (g) =>
  g.warsaw?.spoken?.day === g.day && lifeObject(g.warsaw.spoken.best) ? g.warsaw.spoken.best : {}
const phraseTotal = (g) =>
  Object.values(sentenceScores(g))
    .filter((n) => n === 1 || n === 2)
    .reduce((a, b) => a + b, 0)
const sceneCount = (g) => Object.keys(ROLE_SCENES).filter((k) => g.warsaw?.scenes?.[k]).length
function paySentence(g, k, i, kind) {
  if (!Object.hasOwn(ROLE_SCENES, k) || ![0, 1].includes(i) || !byDoor(g, k)) return 0
  const best = sentenceScores(g),
    key = k + i,
    score = kind === 'strong' ? 2 : kind === 'close' ? 1 : 0
  const delta = Math.min(6 - phraseTotal(g), score - (best[key] || 0))
  if (!(delta > 0)) return 0
  cityLife(g).spoken = { day: g.day, best: { ...best, [key]: (best[key] || 0) + delta } }
  g.coins += delta
  return delta
}
function completeScene(g, k) {
  if (!Object.hasOwn(ROLE_SCENES, k) || !byDoor(g, k)) return false
  const life = cityLife(g)
  if (!lifeObject(life.scenes)) life.scenes = {}
  if (!life.scenes[k]) life.scenes[k] = g.day
  return progressTrail(g, 'scene', k) || true
}
let conversationBank
function sentenceBankFor(k, i) {
  conversationBank ??= PolishSounds.unpack(SENTENCE_SOUNDS)
  const replies = roleRow(k, i).map((n) => pl(CITY_LINES[k][n]))
  const options = [],
    others = []
  for (const entry of conversationBank) (replies.includes(entry[0]) ? options : others).push(entry)
  return { options, others }
}

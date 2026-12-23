// Sightings are distinct from correct answers in Find it. Use Polish keys so order can change.
const sightCount = (g) => CITY_SIGHTS.filter((w) => g.citySeen?.[w]).length
const streetFindLabel = (g) => 'Street discoveries · ' + sightCount(g) + '/' + CITY_SIGHTS.length
function noteSight(g, word, found = false) {
  if (!g || !CITY_SIGHTS.includes(word)) return
  if (!g.citySeen || typeof g.citySeen !== 'object' || Array.isArray(g.citySeen)) g.citySeen = {}
  const value = found ? 2 : 1
  if (g.citySeen[word] >= value) return
  g.citySeen[word] = value
  storeGame()
}
function cityBook() {
  const g = game,
    live = !!window.warsawWalk?.visible()
  const groups = [
    [
      'On the move',
      'tramwaj autobus samochód taksówka motocykl skuter ciężarówka rower przystanek ulica znak przejście most',
    ],
    ['By the river', 'rzeka łódź łabędź ptak park drzewo trawa kwiat ogród woda fontanna'],
    [
      'Around town',
      'dom budynek zamek biblioteka kino butik kawiarnia targ piekarnia kwiaciarnia restauracja siłownia basen',
    ],
    ['On the pavement', 'ławka latarnia zegar gazeta śmietnik bankomat książka jabłko kawa lody parasol'],
  ]
  const sections = groups
    .map(([label, keys]) => {
      const items = keys.split(' ')
      const count = items.filter((w) => g.citySeen?.[w]).length
      return (
        '<details class="cityWordGroup" ' +
        (label === groups[0][0] ? 'open' : '') +
        '><summary>' +
        label +
        ' · ' +
        count +
        '/' +
        items.length +
        '</summary>' +
        items
          .map(
            (w) =>
              '<div class="cityRow sightWord"><div><b lang="pl">' +
              words(w) +
              '</b><small>' +
              DICT[w][1] +
              '</small></div>' +
              (g.citySeen?.[w] ? icon(g.citySeen[w] === 2 ? 'sparkle' : 'check') : '') +
              wordAudio(w) +
              wordAudio(w, true) +
              (live
                ? cityActionButton('seek', 'Find', 'pin', w, false, 'soft slim')
                : cityActionButton('inspect', 'Look up', 'book', w, false, 'soft slim')) +
              '</div>',
          )
          .join('') +
        '</details>'
      )
    })
    .join('')
  modal(
    streetFindLabel(g),
    '<div class="cityMenu">' +
      cityActionButton('guide', 'Shops and errands', 'back') +
      '<small>' +
      (live
        ? 'Choose a word to follow its marker. Tap the object to collect a star.'
        : 'Look up a word, listen and save it to My words.') +
      '</small>' +
      sections +
      '</div>',
  )
}
function sightAction(act, id) {
  if (act === 'city-book') return cityBook()
  if (!CITY_SIGHTS.includes(id)) return
  if (act === 'city-inspect') {
    noteSight(game, id)
    cityBook()
    showDefinition(id)
  } else if (act === 'city-seek' && window.warsawWalk?.visible()) {
    closeSheet()
    window.warsawWalk.seek(id)
  }
}

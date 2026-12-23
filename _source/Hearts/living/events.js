function lifeChat(id, key = null, n = -1) {
  const g = game,
    row = citySchedule(g).find((r) => r.id === id)
  if (
    !row ||
    !(
      metInTown(g, id) ||
      byDoor(g, row.k) ||
      walkingBuddy(g)?.id === id ||
      window.warsawWalk?.talkingTo?.() === id
    )
  )
    return
  const prior = cityNotes(g, id)
  const item = key
    ? chatEntry(id, key)
    : shuffle(CHATS[id], drawSeed(g, 'hello-' + id + '-' + g.day + '-' + cityHour(g))).find(
        (r) => r.key !== prior.q,
      ) || CHATS[id][0]
  if (!item) return
  const answered = !!key
  if (answered) {
    if (!rememberStreet(g, id, key, n)) return
    storeGame()
  }
  const line = answered ? item.answers[n][1] : item.question
  modal(
    cityName(id),
    `<div class="cityMenu lifePanel">
 ${townCard(g, row.k, row.task, cityName(id), id)}
 ${lifeLine(line, id, true)}
 ${
   answered
     ? lifeButton('person', 'Plans', 'people', id, 'primary slim') +
       lifeButton('chat', 'Another question', 'speak', id)
     : item.answers
         .map(
           ([reply], j) =>
             `<div class="lifeReply"><div>${lifeLine(reply, g.me)}</div>
 ${lifeButton('chat-reply', '', 'arrow', id, 'primary slim', j).replace('<button ', '<button data-key="' + item.key + '" aria-label="' + pl(reply) + '" ')}</div>`,
         )
         .join('')
 }
 ${lifeBack()}</div>`,
  )
  const who = spokenBy(line, id)
  if (who) say(who, line, false, true)
}
function lifeAction(act, id, el, n) {
  const verb = act.slice(5),
    g = game
  if (
    !g ||
    !el.isConnected ||
    el.disabled ||
    lookup.open ||
    voiceLab.open ||
    (sheet.open && !sheet.contains(el))
  )
    return
  if (verb === 'photos') return showLetters()
  if (verb === 'mail-reply') {
    if (replyToPhoto(g, id, n)) {
      storeGame()
      showLetters()
      const photo = cityPictures(g).find((p) => p.id === id && p.kind === 'letter' && p.day === g.day)
      const line = letterChat(g, photo).answers[n][1],
        who = spokenBy(line, id)
      if (who) say(who, line, false, true)
    }
    return
  }
  if (verb === 'resolve') return showConcern()
  if (verb === 'answer') {
    const c = cityConcern(g)
    if (!c || id !== c.id || !settleConcern(g, n)) return
    redraw(false)
    return showConcern({ id, line: [cityLines.trust, cityLines.wait, cityLines.no][n] })
  }
  if (g.stage !== 'town' || travelling) return
  if (verb === 'today') return warsawToday()
  if (verb === 'people') return townPeople()
  if (verb === 'guide') return conversationGuide()
  if (verb === 'hour' && moveClock(g, n)) {
    const people = !!sheet.querySelector('.lifeGroup')
    redraw(false)
    return people ? townPeople() : warsawToday()
  }
  if (verb === 'go' && VENUES.includes(id)) return lifeTravel(id, warsawToday)
  if (['venue', 'speak'].includes(verb) && Object.hasOwn(ROLE_SCENES, id)) {
    const open = () => mountCityRoom(id, null, verb === 'speak' ? 'scene' : 'item')
    return byDoor(g, id) ? open() : lifeTravel(id, open)
  }
  if (['mode', 'buy', 'mic', 'finish-voice', 'cancel-voice', 'retry', 'send'].includes(verb))
    return venueAction(verb, id, el, n)
  if (
    [
      'trails',
      'offer',
      'start',
      'finished',
      'quit',
      'abandon',
      'stop',
      'ride',
      'turn',
      'backtrack',
      'board',
      'seek',
      'sight',
      'task',
    ].includes(verb)
  )
    return missionAction(verb, id, n)
  if (verb === 'plan') return showPlan()
  if (!personInWarsaw(g, id)) return
  if (verb === 'person') return showPerson(id)
  if (verb === 'chat') return lifeChat(id)
  if (verb === 'chat-reply') return lifeChat(id, el.dataset.key, n)
  if (verb === 'visit-friend') {
    const k = citySchedule(g).find((r) => r.id === id)?.k
    return lifeTravel(k, () => showPerson(id))
  }
  if (verb === 'intro') {
    const friend = introduceResident(g, id)
    if (friend) {
      storeGame()
      showPerson(friend)
    }
    return
  }
  if (verb === 'search') {
    const clue = cityClue(g, id)
    if (clue) return lifeTravel(clue.key, () => showPerson(id))
  }
  if (verb === 'clue' && gatherClue(g, id)) {
    storeGame()
    return showPerson(id, 'A personal clue · ' + cityNotes(g, id).clues + '/2')
  }
  if (verb === 'accept' || verb === 'later') {
    if (!answerCityInvite(g, id, verb === 'accept')) return
    redraw(false)
    if (verb === 'accept') showPlan()
    else showPerson(id, 'Maybe tomorrow?')
    const line = verb === 'accept' ? cityLines.happy : cityLines.later
    const who = spokenBy(line, g.me)
    if (who) say(who, line, false, true)
    return
  }
  if (verb === 'leave' && walkingBuddy(g)?.id === id && finishCityWalk(g)) {
    redraw(false)
    return warsawToday()
  }
  if (
    (verb === 'join' || verb === 'hands') &&
    joinCityWalk(g, id, verb === 'hands' && !walkingBuddy(g)?.hand)
  ) {
    redraw(false)
    return showPerson(id)
  }
  const a = appointment(g)
  if (!a || a.id !== id) return
  if (verb === 'meet') return lifeTravel(a.at, showPlan)
  if (verb === 'cancel' && endCityPlan(g)) {
    redraw(false)
    return warsawToday()
  }
  if (['keep', 'date'].includes(verb) && keepCityPlan(g, verb === 'date')) {
    closeSheet()
    redraw(verb === 'date')
    if (verb === 'keep') notice(cityName(id) + ' · ' + localText('+1 heart'))
  }
}

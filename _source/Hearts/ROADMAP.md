# Hearts in Warsaw · Development roadmap

**Long-term goal** — Live a year in Warsaw as one of six animals. Learn enough everyday Polish to make plans, earn a living, care for friends and decide whether to build a life with someone.

**Current release · 12 December 2026** — Phase 6, A year worth replaying. The [player guide](README.md) covers seasonal outings, spoken Polish practice, the year album and playing on a phone.

**Next step** — Phase 7 brings the game to beginners, a fluent Polish reviewer and physical phones. The browser tests below cover playability and scorekeeping. We still need to see what players remember and how the game feels on their devices.

## Release order

| Phase | What the player can do | Status |
| --- | --- | --- |
| 0 · The current game | Play 52 weeks, meet neighbours, work alone, look up words and reach the final ball | Shipped |
| 1 · An evening at home | Use Polish from a shift in a conversation and a recipe | Shipped |
| 2 · Words that stick | Recognise and reuse a phrase days later in a different situation | Shipped |
| 3 · People who remember | Build friendships and romances through invitations, misunderstandings and follow-ups | Shipped |
| 4 · A place of your own | Turn wages and new job skills into a home and a routine | Shipped |
| 5 · Four seasons in Warsaw | Walk across Warsaw, try eight optional outings and see a promise return at the ball | Shipped |
| 6 · A year worth replaying | Practise speaking, look back through a year album and try a different story | Shipped |
| 7 · Learner review and physical phones | Try unfamiliar conversations and play on a real phone | Next · 14–23 December 2026 |
| 8 · Relationship memories and varied dates | See an earlier choice change a later date | Planned · 7–15 January 2027 |
| 9 · Warsaw districts and directions | Use Polish to find the way on a district outing | Planned · 18–29 January 2027 |
| 10 · Animation and sound | See and hear how a character reacts to a choice | Planned · 1–12 February 2027 |
| 11 · Installation and save portability | Install the game and move a story between devices | Planned · 15–26 February 2027 |

Dates for Phases 7–11 are tentative development windows. See the [next-phase plan](reviews/next-phases.md) or [download the calendar](reviews/HeartsInWarsawSchedule.ics). Weeks and days in the stories below belong to the game calendar.

## Weekend and evening update

- [x] Give Saturday and Sunday an optional afternoon. Keep one calendar entry and at most one date per day through the last Sunday.
- [x] Rotate everyday questions, personal return dates and farewells. Record Polish dialogue and individual word readings for the new exchanges.
- [x] Add an evening shop, six illustrated activities, personal reactions, overnight invitations and one optional bedtime choice worth +2 or −2 hearts.
- [x] Animate the Vistula crossing at dawn. Save before the transition, support skipping and respect reduced motion.
- [ ] Include the afternoon button, speaker-specific replies and overnight invitation in the next learner and fluent-reviewer sessions.

## What stays true throughout

- **One round is one day.** Keep one weekday activity, up to two activities on Saturday and Sunday, one optional evening and one diary entry. A shift still pays once. A quick finish lets players skip the evening. Looking up words and practising never advance time.
- **Meet people by chance.** The player chooses a place. The game chooses whom they meet. Friends can initiate plans. An invitation can be accepted, postponed or declined. A player can work alone all year without social consequences.
- **Let the player choose the relationship.** Keep all 30 player and potential partner combinations, the six friendship-only neighbours and the independent ending. A Polish mistake never changes affection. A gift or a good test score never commits someone to a date.
- **Teach through play.** Give new Polish lines an English meaning, tap-to-define words, base forms, normal and slow speech, and a way to practise again. Keep the anime portraits, full-body outfits and small map characters consistent.
- **Protect existing players.** Keep the offline browser edition, mobile controls and six saves. Test loading existing stories in progress before replacing a playable build.

## 1 · An evening at home

**Question to answer** — Does an ordinary day feel connected when work, language and friendship lead into each other?

### First playable story

Alex has already met Ola. He finishes a café shift where he hears *Przygotuj kakao* (Prepare the cocoa). He can go straight to bed or open a message from Ola.

| Moment | What happens | Polish the player uses |
| --- | --- | --- |
| After work | Ola asks whether Alex is free. Tap *czas* to hear just that word. | *Masz dziś czas?* — Do you have time today? |
| Reply | Invite her over, suggest tomorrow or decline. | *Wpadnij na kakao.* — Come over for cocoa. / *Może jutro?* — Maybe tomorrow? / *Dziś nie mogę.* — I can't today. |
| Kitchen | Use the milk and cocoa in the starter pantry. | *Podgrzej mleko.* — Heat the milk. |
| Evening | Choose a friendly conversation. An established couple can explicitly choose a date. | *Z cukrem czy bez?* — With sugar or without? |
| Next day | Ola remembers the drink or follows up about the postponed visit. | *Dzięki za kakao!* — Thanks for the cocoa! / *A może dziś?* — How about today? |

Ola is the example for testing. Normal play keeps random encounters. Use a short shared invitation for any eligible acquaintance until their personal stories arrive in Phase 3. If nobody has been met, the kitchen works solo.

### Build in this order

- [x] **1A · Protect the day boundary.** Capture test saves at the map, mid-shift, after pay, mid-story and on day 364. Extend the existing end-of-day flow with an optional evening. Keep a direct route to sleep.
- [x] **1B · Make one room playable.** Draw one apartment kitchen. Add one free recipe with two ingredients, illustrated steps, Polish audio and word lookup. Let the player make it alone first.
- [x] **1C · Add one phone thread.** Save the sender and reply across reloads. Support invite, postpone and decline. Leave the thread unopened without penalty.
- [x] **1D · Connect the evening to tomorrow.** Record the choice in the diary. Show one specific follow-up. Count a date only when both the relationship and the player's choice allow it. Cap progress at one date per day.
- [x] **1E · Play a full week.** Test an accepted invitation, a postponement, a refusal, a solo evening and a mid-scene reload. Compare a week using quick finish with the current game.

**Ready when** a player can finish this story on a phone and desktop, recognise *kakao* in a second setting and see their decision remembered. Seven rounds must produce seven diary entries. Reloading must never duplicate pay, ingredients, invitations or dates. The last evening leads to the correct ending without scheduling a day 365.

**Release check · 12 December 2026** — A seven-day offline browser playthrough covered an invitation, a solo evening, a postponement, a refusal, a rest, a quick visit and an unread message. Seven fast café shifts produced the same save as the previous build. A separate playthrough counted an eighth date on day 364 and continued to an engagement. Testing also exposed a till error with higher prices, now fixed. Both Home controls now lead to one menu.

**For Phase 2** — In the recipe, the player can match *kakao* directly to the instruction *Dodaj kakao*. Test recall later in a different setting without showing the answer first. The game can verify a selection. Phase 7 will check retention with learners.

## December design review · Phases 2 and 3

Use the [nine-resource review and test results](reviews/design-review.md) to guide both releases. Test the original controls, rewards and endings alongside new scenes.

- [x] **Fair learning credit.** Distinguish help, independent answers, later recall and use in another setting. Preserve previous records. A lookup never costs a player their pay or a relationship.
- [x] **Fair encounter timing.** Advance the shuffled sequence on social visits. Keep surprise meetings, one date per day, weekly partner opportunities and milestone dates. Check weekday workers and weekend visits against the earlier game.
- [x] **More than cocoa.** Use individual stories, photos, voice notes, neighbourhood projects and rotating plans to make evenings worth revisiting. Explicitly support friendship, postponement and refusal.
- [x] **Feedback and accessibility.** Give brief visual feedback when saving and reviewing words. Check reduced motion, phone screens, keyboard controls and silent play.

**Learner playtest** — Phase 7 takes up the [five-beginner protocol](reviews/design-review.md#first-playtest-to-run-with-learners) and the independent Polish review. The recorded checks below are automated.

## 2 · Words that stick

Build this before writing months of new dialogue so every later scene can reuse the same learning tools.

- [x] Organise the existing words and phrases by everyday goals such as ordering, asking the price, inviting someone and changing plans. Group related forms such as *kawa* and *kawę* while preserving individual pronunciation.
- [x] Offer a short optional review after 1, 3, 7 and 14 game days. Bring difficult items back sooner. Mix listening, meaning and building a reply. Cap the daily suggestion at five items.
- [x] Write a first-month path with the four weekly goals below. Reuse each target in two settings. Start with A1-style exchanges and offer an easier hint or a harder reply.
- [x] Show successes with and without help separately in the weekly journal. Keep **My words** available for self-directed practice.

| Game week | Try it first | Use it again |
| --- | --- | --- |
| 1 · Getting to know someone | Ask a name at the café | Introduce a friend at the park |
| 2 · Food and drink | Follow a café order | Offer a guest a drink at home |
| 3 · Prices | Recognise a spoken total at the till | Buy a gift within a budget |
| 4 · Making plans | Agree on a time by text | Reschedule when a tram is late |

**Ready when** a learner can encounter *kawę* at work, hear it in an invitation days later, answer without a translation and find that progress in the journal. Test the review schedule across a 28-day save, including missed days and a reload.

**Release check · 12 December 2026** — A 28-day save put spaced reviews on days 2, 5, 12 and 26. The barista test carried *kawę* from a real shift into a kitchen invitation. Repeating the original three-lookup *Podgrzej mleko* test gave three assisted answers and zero mastered phrases. A saved word initially scheduled a duplicate topic. Keeping the two records separate fixed it. The simulations covered missed reviews. The browser test restored a word puzzle and a saved Phase 1 kitchen with a paid shift.

## 3 · People who remember

- [x] Give each main character a personal message thread, one secret revealed through trust, a disagreement the player can repair and a later scene that recalls an earlier choice. Write both friendship and romance outcomes.
- [x] Give each of the six neighbours a project with a visible result. For example, help Iga stock her tiny library or Bolek finish his miniature tram. Keep every neighbour's invitations friendly.
- [x] Let characters send photos, voice notes and invitations on their own schedules. Use the existing encounter system and saved history to choose who gets in touch. Make missed plans recoverable.
- [x] Practise explaining a delay, apologising, asking for help and saying no. Add expressions and poses for embarrassment, relief and reconciliation.

| Character | A story to continue | A practical exchange |
| --- | --- | --- |
| Alex | Choose the final frame on his father's roll of film | Ask permission to take a photo |
| Ola | Remember whether she chose a paper or online ticket to the Baltic | Change a train reservation |
| Bruno | Reconstruct the missing line of his grandmother's recipe with his sister | Ask about quantities and give instructions |
| Kasia | Decide who hears the waltz before the concert | Encourage a nervous friend |
| Leon | Help him decide where to read his signed poem | Agree on a stop and a meeting time |
| Maja | Share responsibility for the courtyard garden | Offer help and arrange a rota |

**Ready when** a past choice changes a later message for every main character. Test all 30 pairings, six friend-only paths and a year of unanswered messages. Declining a date must leave a meaningful friendship path open.

**Release check · 12 December 2026** — All 30 ordered pairings completed both branches and both relationship outcomes across 120 tests. Six players completed all six friend-only projects, followed by 216 friendly outings. Six years of unanswered messages left relationships intact. The browser run checked the answer to Ola’s ticket question, a mid-conversation reload, the next morning’s reply, Iga’s map marker and the photo album.

**Pacing decision** — Completing a visit now advances the draw. In 600 simulated years with weekday jobs and weekend visits, 523 reached the conditions for vows without evening dates, up from 388. With every available cocoa date accepted, 600 qualified and the median number of home dates fell from 77 to 11. The [simulation](reviews/design-review.md) follows one specific strategy. Keep at least one free evening activity when introducing groceries and furnishings.

## 4 · A place of your own

- [x] Expand the kitchen into a furnished apartment. Let the player buy groceries, cook, choose clothes and display a gift or photo. Keep at least one free meal and free outing available.
- [x] Give each of the four existing jobs a specialist task after promotion. Examples include correcting an order, following a short recipe, working within a bouquet budget and checking change. Keep all shifts playable alone.
- [x] Add a Polish job application and interview practice as optional career challenges. Introduce A2-style comparisons, quantities and explanations. Give the player useful reasons to save money.
- [x] Make home visits reflect the room, the meal and the visitor's preferences. Let partners choose something together after moving in.

**Ready when** one shift can fund a simple shared meal, longer-term purchases take planning and a player starting with 0 zł can still progress. Simulate a month of solo, social and mixed play. Check balances, ownership and purchases after reloads.

**Release check · 12 December 2026** — A first shift paid 16 zł. Buying the teapot and making soup for two left 2 zł. Standalone simulations covered 18 four-week saves and checked 504 daily balances across solo, social and mixed play. All 66 player and guest combinations tried a favourite meal, all 24 applications completed and all 16 special orders paid once. A couple starting the final evening with 0 zł reached their eighth date over a free dinner.

**What changed in testing** — Some career questions showed English before the player asked for help. They now hide the answer until a hint or a correct choice. A restored Phase 3 story supplied a photo for the wall. The apartment and meal screens were checked in an offline browser from 320 to 1,366 pixels wide.

## 5 · Four seasons in Warsaw

- [x] Replace the square map with streets on both banks of the Wisła. Connect 16 places by footpaths and three bridges. Change the city, weather, venues and optional outfits with each season.
- [x] Offer [two free outings per season](README.md#the-warsaw-map-and-seasonal-outings). Go alone, with a friend or with someone you’re already dating. Keep the photo in its original season and display it at home.
- [x] Connect the milestones to personal scenes and earlier decisions. Bring a shared object or promise back into the final ball. Give independent players and close friends their own year-end memories.
- [x] Use longer Polish exchanges for planning a trip, solving a problem together and explaining a decision. Offer optional B1-style story challenges with hints and individual word lookup.

| Earliest moment | Requirement | Story choice |
| --- | --- | --- |
| Week 13 | Five chapters and two dates with the same person | Decide together whether to become exclusive |
| Week 26 | Previous milestone and four total dates | Say you love them and share what changed since the first meeting |
| Week 39 | Previous milestone and six total dates | Negotiate living together and choose a shared routine |
| End of day 364 | Previous milestones and eight total dates for a proposal | Choose engagement, marriage or friendship at the ball |

**Automated release check · 12 December 2026** — All 12 [simulated years](tests/seasons.cjs) reached an engagement after at least 100 shifts apiece. Each of the six characters played once with all eight outings and once with none. The tests checked 256 start and destination pairs, 48 outing branches and 270 milestone cases across the 30 pairings, including late decisions on day 364.

**What carried over** — The browser restored a [Phase 4 dinner](tests/seasons-ui.cjs) with Ola on the last day of spring. The summer save retained the visit in the diary, the teapot and the unfinished *kawę* exercise. A seasonal outing on day 364 could count as the eighth date. A friendly evening was still available, and the game prevented a second date that day.

## 6 · A year worth replaying

- [x] Build a [year album](README.md#your-year-album) for shared and independent endings. Revisit photos, first meetings, work and Polish progress. Suggest an earlier decision to change on replay and let the player start or resume another character’s save.
- [x] Add three conversations about a bakery order, a delayed train and a private request. Keep the first round separate from retries. Count definitions, translations and second attempts as help.
- [x] Offer offline **Listen and repeat** at normal speed and 0.7×. Let players speak from memory and compare their answer with the recorded line. The game uses no microphone and gives no pronunciation score.
- [x] Adapt the map, stories, home, jobs and study screens to portrait and short landscape layouts. Offer a whole-city overview, street view and a list of places. Keep existing saves and offline play.

**Automated release checks · 12 December 2026**

- The [364-day browser run](tests/play.cjs) passed in desktop Chromium, mobile Chromium emulation and iPhone-sized WebKit emulation. Each run checked autosaves and the three choices at the ball. The [album tests](tests/yearbook.cjs) also covered six independent years, older saves and switching characters with a shift in progress.
- The [phone map checks](tests/phone-map.cjs) passed at 11 sizes in each engine, including rotation, zoom and tapping the overview without spending a day. The [study checks](tests/phone-study.cjs) covered a 320 × 568 screen, short landscape, dictionary search with the visible area reduced to simulate a keyboard, and all five album pages.
- The [conversation tests](tests/practice.cjs) exercised 64 combinations of independent answers, retries, hints and lookups. Reloads preserved the first round and left the interrupted shift alone.

**Phone and music follow-up** — Opening the simulated keyboard could momentarily push the dictionary outside the screen. The height now follows the smaller of the layout and visible viewports. Two consecutive runs passed all 140 study checks. The [music tests](tests/music.cjs) verified the three recordings, speech volume changes, track selection, mute and saved preferences. The [phone launcher](tools/phone.cjs) loaded just the initial art and page on both emulated browsers. Hardware testing stays in Phase 7.

**Language and audio corrections** — The [AI review of writing and audio](reviews/phase6-language.md) found eight guide recordings with missing syllables, repetitions or distracting pauses. Those clips were replaced. The friendship choice now uses *przyjaciółki* when both characters are women and *przyjaciele* for the other pairs. Independent review belongs to Phase 7.

## 7 · Learner review and physical phones

**Pending · 14–23 December 2026, tentative** — A1–B1 describes the intended difficulty. The automated checks establish how the game records answers. Learner outcomes, independent language review and physical device results are still open.

- [ ] **Meet five beginners.** Run the [introductory session](reviews/design-review.md#first-playtest-to-run-with-learners) from Phase 2, then use the [returning learner worksheet](reviews/phase6-playtest.md) with the same players. Record the first difficulty, the help used and what they would say aloud. Ask which past choice mattered and why they might replay.
- [ ] **Check the Polish with a fluent speaker.** Listen before reading. Compare normal and slow speech, inflected words, gender, tone and the alternatives in each conversation. Log any corrections and recheck the corresponding word, sentence, audio and translation together.
- [ ] **Play on physical phones.** On an iPhone and an Android phone, check opening the offline game, walking and zooming, rotating the screen, using the on-screen keyboard, listening, resuming a shift and reopening a saved story. Record the device, browser, outcome and any blocked action.

**First trial target** — At least four of the five returning learners handle two or more of the three new situations correctly on the first attempt without a definition, translation or coaching. Listening at either speed is allowed. Report missing observations and individual difficulties. Revise the lesson, wording or audio where needed and rerun the affected tests.

## How to maintain this plan

After each playable release, tick the verified tasks, update the status table and record one playtest finding that changes the next build. Keep extra ideas such as pets, transport ownership and a second year for later review.

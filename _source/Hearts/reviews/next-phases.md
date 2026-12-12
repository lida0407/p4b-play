# Hearts in Warsaw · What comes after the first year

**Working plan · 12 December 2026**  
[Download the tentative calendar](HeartsInWarsawSchedule.ics) · [Release history](../ROADMAP.md) · [Player guide](../README.md)

Keep the current browser game for the next five phases. The six character saves, recordings, word lookup and both phone layouts already work together. The largest open questions concern what beginners remember, how quickly an outing becomes familiar and how well the controls work on real devices.

Phase 6 includes an offline edition and a lighter edition for phones on the same Wi-Fi as the host. A browser test loaded the phone opening screen with about 1.4 MiB. A full year ran under both Chromium and WebKit emulation. These are comparison points for the next build. They tell us little about the experience of a player deciding whether to say *Może jutro?*

## 7 · Play with learners and review the Polish

**14–23 December 2026** · The calendar reserves suggested dates only. No participants or devices have been booked. If a returning group is unavailable, run the introductory session first and move the return visit until the group can come back. Keep the three unseen prompts private until then.

| Date | Who and what | Evidence to keep |
| --- | --- | --- |
| 14 Dec | Facilitator and device testers. Try Safari on an iPhone and Chrome on Android. Start the [introductory session](design-review.md#first-playtest-to-run-with-learners) for anyone who needs it. | Device, OS and browser, cold start, rotation with the keyboard open, speaker and headphones, café shift resumed, music after a phone interruption, story restored after closing. |
| 15 Dec | Fluent Polish reviewer. Hear the [eight replacement clips](phase6-language.md) before reading the transcript. Check *przyjaciółki*, *przyjaciele*, short words, prices, address forms and all three new exchanges. | A list of wording, translation, inflection and voice problems by scene. Record the intended meaning and exact change for each. Check the sentence, word entry and audio together. |
| 16–17 Dec | Five returning beginners in individual sessions. Use the [worksheet](phase6-playtest.md). Ask them to answer a bakery question, change a plan and handle a personal conversation. | First answer, translation, lookup, retry, spoken explanation and first point of confusion. Ask which earlier decision they remember and who they might play next. |
| 18 Dec | Facilitator and writer. Compare the first rounds with what players said out loud. | Count independent answers and unfinished tasks separately. List the three changes most likely to help. |
| 21–23 Dec | Writer, developer and reviewer. Fix blockers, rerecord affected phrases and repeat device tests. | A new build and a short decision log. Use fresh situations for follow-up learning checks. |

**Decision for Phase 8** — Aim for four of five returning learners to answer at least two of the three unfamiliar situations correctly on the first attempt without a lookup, translation or coaching. Slow playback is allowed. Report the actual counts and any missing sessions. If the target is missed, use the start of Phase 8 to revise the least understood exchange. Correct a broken save, blocked action or misleading Polish line before expanding the story. A1–B1 remains a writing target.

## 8 · Give dates a history

**7–15 January 2027** · Use the learner findings to choose which replies need more practice. Start with Ola’s paper or digital ticket. Let the choice change a later meeting at the station and what goes into the album. Give a friend the chance to help, and let either person postpone.

- Write two linked scenes for each of the six main characters. Include a way back after a missed plan. Use a short list of recently seen outings to avoid repeating the same scene when alternatives remain.
- Check every ordered pairing, friendship routes, refusal and an uninterrupted solo year. Log repeated scenes in the [weekend schedule](phase1-pacing.cjs). Keep weekly partner opportunities, one date per day and the existing milestone requirements.

## 9 · Follow directions across Warsaw

**18–29 January 2027** · Begin with a walk from the Old Town towards the river and a tram journey to Praga. Let the player use *na drugim przystanku* and *po drugiej stronie Wisły* once with a clue and again in a new situation. An incorrect transfer should open a useful question about directions. Keep travel inside one round.

Check the illustrated geography against [Warsaw’s tourist map](https://go2warsaw.pl/wp-content/uploads/Mapa-skladana-2024-EN.pdf#page=2). Avoid implying a live timetable. Test all 256 venue pairs again, the 16-place list, bridge crossings, a saved mid-journey choice, word lookup and a route completed with sound off.

## 10 · Give reactions room to breathe

**1–12 February 2027** · Try a blink, a change of posture and a glance away during Kasia’s rehearsal. Match the portrait, full-length outfit and map figure. Test the three existing pieces of music against soft Polish consonants on a real phone speaker. Keep independent controls for effects, music, animation and speech.

Ship only cues that players can read with motion and sound disabled. Check that the dictionary opens instantly mid-reaction and each recorded line stays clear at both speeds. Expand the first scene across the cast after reviewing it on the slowest test phone.

## 11 · Take a story between devices

**15–26 February 2027** · Start with a versioned save export and a preview before import. Show the player, day, ending and protected slots. Try an optional installable phone edition with an explicit offline download and space estimate. Keep the single-file edition available.

Restore all six filled slots, the albums, one interrupted dinner and the first conversation results across browsers. Reject damaged imports without changing a slot. Test an interrupted download, a cold launch without a connection, an update and a return to the previous version. Compare first-screen transfer and memory with Phase 6.

## Which ideas to borrow

I revisited the 17 repositories after the Phase 6 playthroughs. This is a review of their published documentation. No repository code, agent hooks or skill packs were installed.

| Reference | Where it helps | Decision |
| --- | --- | --- |
| [Ren’Py](https://github.com/renpy/renpy) | Visual novel conventions | Use its separation of dialogue and presentation when reviewing scene files. A port would require testing every saved branch again. |
| [Ren’Py DSE](https://github.com/renpy/dse) | Eligibility for events | In Phase 8, write the day, prior choice, relationship and time since last appearance next to each new event. Test both sides of each condition. |
| [DS-Toolkit](https://github.com/DRincs-Productions/DS-toolkit) | Character information | Keep profile facts, current clothing and ownership separate. A wardrobe change must leave history intact. |
| [Ren’Py template](https://github.com/RuolinZheng08/renpy-template) | Expressions and lighting | Prototype blinking and dusk lighting in the rehearsal. Use a still pose for reduced motion. |
| [Dialogic 2](https://github.com/dialogic-godot/dialogic) | Timelines and characters | Outline the order of speaker, expression, line and branch on one page. This will help the Polish reviewer see which character is speaking. |
| [Visual Novel Kit](https://github.com/rakugoteam/VisualNovelKit) | History of choices and dialogue | Let a journal entry reopen both sides of a past exchange. Its own save system is listed as work in progress. |
| [Monogatari](https://github.com/Monogatari/Monogatari) | Offline installation, unloading assets and save thumbnails | Use its feature set to specify the Phase 11 install and import preview. |
| [Pixi’VN](https://github.com/DRincs-Productions/pixi-vn) | Animated characters | Benchmark one animated character only if the existing image layers restrict the rehearsal. Keep Polish words selectable and keyboard accessible. |
| [Ink](https://github.com/inkle/ink) | Choices that rejoin | Draft Ola’s two ticket paths, rejoin at the station, then use the saved choice in the photo caption. |
| [Cupid-AI](https://github.com/ForgottenHistory/Cupid-AI) | Schedules and characters initiating contact | Select authored reminders using saved history. This keeps every word and voice line available offline. |
| [Game Juice](https://github.com/m4bwav/game-juice) | Short reactions with an off switch | Compare the understandable parts of one scene with each cue enabled and disabled. |
| [gstack-game](https://github.com/fagemx/gstack-game) | Playtest protocol | Observe the first hesitation on the phone and time to the first successful order. Debrief after the task. |
| [Awesome Gamedev Agent Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | UI and asset checks | Check focus return, thumb reach, silent play and outfit consistency for each new setting. |
| [Claude Code Game Studios](https://github.com/donchitos/Claude-Code-Game-Studios) | Brief and playable prototype | Describe the next date on one page. Try one pair on a phone before commissioning the other variants. |
| [Codex Game Preproduction Skills](https://github.com/KeeVeeG/codex-game-preproduction-skills) | Accessibility and localization planning | Add speaker, intended register, inflected form, recording and silent fallback to the review sheet. |
| [LibreGameDev](https://github.com/HermeticOrmus/LibreGameDev-Claude-Code) | Observation and testing | Borrow neutral questions about mistakes. Keep notes anonymous and separate from the local game saves. |
| [Claude Code Game Development](https://github.com/HermeticOrmus/claude-code-game-development) | Localization and release checks | Reuse the overlapping LibreGameDev checklist once. Add cases for Polish prices, long words and text wrapping. |

[Game Design Audit](https://skills-hub.ai/skills/game-design-audit) is useful for revisiting wages, free activities, opportunities to date and progress after a missed invitation. I could not independently reopen [Game Design Review](https://skills-hub.ai/skills/game-design-review) this time. The [earlier review](design-review.md) records the approach and the simulation findings. Use one review of the daily loop alongside the numbers.

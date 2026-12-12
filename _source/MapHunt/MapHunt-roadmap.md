# Map Hunt roadmap

[Play Town Stories](https://lida0407.github.io/p4b-play/?version=9c72c9aae6-phone#stories) · [Previous review of the nine references](MapHunt-skill-review.md)

The course now has **150 stages**, 1,047 challenges and a 500-word collection. [Town Detectives](https://lida0407.github.io/p4b-play/#detectives), [Tram Dispatcher](https://lida0407.github.io/p4b-play/#dispatcher) and [Felek’s Kitchen](https://lida0407.github.io/p4b-play/#kitchen) are playable. Stages 151–200 and the optional replay feature remain proposals.

## The first playable case

**Stage 121 · The missing bag** opens at the station’s lost property desk. Ruda needs her bag before her train leaves. The player can take as long as they need.

1. Ruda says *Moja torba jest niebieska.* (“My bag is blue.”) Three bags sit on the counter. Each has a colour label in Polish. Two are blue.
2. Tap a bag to inspect it. The red one contains two books, one blue bag contains milk, and the other blue bag contains two books. Players can keep looking without committing to a guess.
3. Ruda adds *W środku są dwie książki.* (“There are two books inside.”) Both clues stay in a notebook with Listen, Slow and English hints.
4. Choose **Give it back**. If the bag has milk, Ruda says *Tu jest mleko. Gdzie są moje książki?* (“There’s milk here. Where are my books?”) If it is red, she repeats the colour clue. Keep the notebook open and let the player try again.
5. On success, Ruda takes the bag and stamps the case file. The dictionary compares *niebieska torba* with *Szukam niebieskiej torby* (“I’m looking for a blue bag”). It explains why two books is *dwie książki*.

**Why this case comes first**

Both the red bag and the blue bag with milk match one clue. Only one bag matches both. The player has a reason to remember what Ruda said. This stage reuses the station painting, Ruda, speech controls, saved progress and dictionary.

**First playtest**

Give a beginner the scene without explaining the controls. Watch whether they inspect a bag, replay the clue they need and recover from a wrong choice. Ask “How did you decide which bag was hers?” If the interface gives away the answer, adjust the scene before writing nine more cases.

## Three playable phases and five proposals

Each phase introduces one new way to play. Keep the existing 500-word collection, explain any new expressions in the dictionary and reuse earlier words in different situations.

| Stages | Phase | What the player does | What to check |
|---|---|---|---|
| 121–130 | **Town Detectives** | Inspect lost property, compare witness statements and return items. Later cases add location and time clues. | Each case has a single solution. A wrong guess points back to the relevant clue without erasing the evidence. |
| 131–140 | **Tram Dispatcher** | Read a timetable and send passengers to the right platform. A delay changes which connection works. | After a delay, a valid route still exists. Players can inspect departure times again without racing a timer. |
| 141–150 | **Felek’s Kitchen** | Carry out spoken actions such as *Umyj jabłka. Pokrój je.* The food changes as the player washes, slices and serves it. | Accept either order for independent steps. Show which ingredient still needs attention when the player gets stuck. |
| 151–160 | **Radio Ruda** | Listen to a short town announcement and update a noticeboard with the correct person, place and time. A second broadcast corrects one detail. | Slow playback, repeat and a Polish transcript give access to the same information. Check that the player can revise just one detail. |
| 161–170 | **Time Machine** | Rebuild a picture diary across yesterday, today and tomorrow. Match *Wczoraj padało*, *Dzisiaj pada* and *Jutro będzie padać* to the right days. | In later rounds, remove the day words and see if the player recognises the tense. Explain the verb changes in the dictionary. |
| 171–180 | **Room by Room** | Furnish a flat from spoken instructions. Compare *Postaw lampę obok łóżka* with *Lampa stoi obok łóżka*. | Support tap-to-place and dragging. Accept every position that satisfies the instruction. |
| 181–190 | **Town Theatre** | Direct a scene, then switch speakers. The same action becomes *Czytam*, *Czytasz* or *Mela czyta* depending on who speaks and who acts. | A learner can identify the speaker and the actor without relying on colour. Replaying a scene preserves the selected roles. |
| 191–200 | **Town Festival** | Plan the celebration. Travel, food, invitations and performances depend on earlier decisions. Bring back the player’s picnic choices when available. | Every route can reach a celebration. Players without a picnic save can choose a fresh plan. The closing dictionary follows the route they took. |

## How to use the nine references

The game ideas above are original proposals for Map Hunt. These references inform how to design and test them.

| Reference | Proposed use in Map Hunt |
|---|---|
| [m4bwav · game-juice](https://github.com/m4bwav/game-juice/blob/main/skills/juice-scan/SKILL.md) | Give each action clear feedback. Save the largest effect for solving a case. Keep the stamp sound clear of Polish speech and offer a still version. |
| [fagemx · gstack-game](https://github.com/fagemx/gstack-game/blob/main/skills/game-ux-review/SKILL.md) | Check whether a new player can spot the current goal, replay speech and undo a choice on a phone. Keep the first tutorial inside the scene. |
| [Game Design Review](https://skills-hub.ai/skills/game-design-review) | Check whether the player makes a meaningful decision on each turn. In the first case, neither colour nor contents alone should give away the right bag. |
| [Game Design Audit](https://skills-hub.ai/skills/game-design-audit) | Compare difficulty across phases. Where a player struggles, distinguish a new Polish form from an unfamiliar control before changing either one. |
| [gamedev-skills · level design](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/level-design/SKILL.md) | Start with a safe introduction, vary one condition, then combine familiar tasks. Leave a quiet review stage before the final case. |
| [Donchitos · Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | Build and test one browser scene before committing to a whole phase. Stage 121 is the first candidate. |
| [KeeVeeG · accessibility and localization](https://github.com/KeeVeeG/codex-game-preproduction-skills/blob/main/.agents/skills/09a-game-accessibility-localization/SKILL.md) | Check Polish letters, long translations, both speech speeds, reduced motion and a path through every scene with sound off. |
| [HermeticOrmus · LibreGameDev playtesting](https://github.com/HermeticOrmus/LibreGameDev-Claude-Code/blob/main/plugins/playtesting/skills/playtest-patterns/SKILL.md) | Observe the first hesitation without coaching. Ask the player what they expected and which Polish words helped. |
| [HermeticOrmus · game development collection](https://github.com/HermeticOrmus/claude-code-game-development) | Borrow its dialogue and puzzle testing ideas. Verify every clue combination, saved branch and festival ending. |

## A replay feature for the whole course

**Try again around town** would let the player revisit a phrase they missed in a new setting. A player who struggled with *dwie książki* at the station could later pack *dwie gruszki* at the market. A short dictionary note would connect the two examples. Keep practice optional, store it on the device and leave completed stage counts unchanged.

Before expanding a phase, check the normal and slow recordings against the Polish text, review the Polish with a fluent speaker, test a narrow phone and a keyboard, and reload halfway through a mission. Verify that a completed 120-stage save can continue without losing any words or picnic choices.

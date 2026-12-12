# Hearts in Warsaw · What to borrow for Phase 2

**12 December 2026 · Phase 1 offline edition**

**Release update for Phases 2 and 3** — The review below records the earlier build. The current [roadmap](../ROADMAP.md) and [player guide](../README.md) describe what shipped. In the new build the same three dictionary lookups earned three assisted answers and zero mastery. The weekend-only simulation reached the conditions for vows in 523 of 600 years without evening dates. Accepting every available cocoa date reached 600 of 600 with a median of 11 home dates. The previous invitation policy produced 77. The five-person playtest remains open.

Start with a short playtest and a reliable way to tell if a player remembers a word. Keep the existing browser game, art, voices and saves. I reviewed nine public resources and tested the current game locally. No third-party skills, scripts, hooks or tracking were installed.

## Three findings that change the next build

### 1. “Mastered” can mean “just looked it up”

I gave a fresh test character one phrase, *Podgrzej mleko* (Heat the milk). In the offline game I muted speech to get Polish answer choices, opened the definition of *mleko* before each answer and answered correctly three times on day 1. The phrasebook showed **Mastered**. In separate checks, using Help before a correct café order earned a learning point and a first-try bonus. Using Help before a correct cooking step earned no learning point.

The relevant code is in [learning credit](../engine.js#L30), [phrase review](../journal.js#L117), [answer handling](../actions.js#L169), [work](../work.js#L96) and [cooking](../evening.js#L127).

**Phase 2 decision.** Keep rewards for completing tasks. Track *with help*, *independent choice* and *recalled later* separately. Opening a definition during a question is help. Hearing the prompt in a listening task is part of the task. Repeating an answer in the same round should never count as a later recall. Preserve the existing phrasebook ranks when loading an old save and start recording new evidence from that point.

**First lesson.** Introduce *mleko* at work. Use it again at home. On a later day, play *Poproszę mleko* (Milk, please) and ask the player to choose a picture without displaying the correct label first. In muted mode, show the Polish request with the same unlabeled pictures. Offer the dictionary throughout. The suggested line needs a new recording if used.

### 2. A job can make a preferred partner harder to meet

The [encounter function](../engine.js#L120) draws a random sequence of characters, then uses the calendar day to choose a position. A workday uses up a position even though nobody appears. The game also picks a weekly day for meeting an exclusive partner. That day can fall on a shift.

I tested 600 simulated years per row. Each run targeted one character, completed every offered romantic step with that person and worked at the café on all other days outside the listed visits. Success means being eligible to propose on day 364. The player still chooses the ending.

| Weekly daytime visits | Evening policy | Eligible | Median total dates | Median home dates |
| --- | --- | ---: | ---: | ---: |
| Sunday | Skip | 14 / 600 (2.3%) | 1 | 0 |
| Saturday and Sunday | Skip | 388 / 600 (64.7%) | 9 | 0 |
| Saturday and Sunday | Accept every available home date with target | 578 / 600 (96.3%) | 87.5 | 77 |
| Wednesday, Saturday and Sunday | Skip | 598 / 600 (99.7%) | 20 | 0 |
| Daily | Skip | 600 / 600 (100%) | 65 | 0 |

**Experiment.** In an isolated copy of the encounter function in memory, I advanced the random sequence only when a visit was completed. I kept calendar days, story requirements, the weekly partner rule and the eight-date threshold unchanged. For weekend visits without evenings, eligibility rose to **523 / 600 (87.2%)**, an increase of **22.5 percentage points**. The median stayed at nine dates. With every available home date accepted, 600 / 600 qualified and the median rose to 78 home dates. Check whether this version feels too predictable before adopting it. The Phase 1 build used the original timing rule.

**Design implication.** Keep surprise meetings. Try the visit-based draw and rotate evening activities before expanding the cast. The high-acceptance run shows how often a single cocoa scene can repeat under that strategy. It does not mean players need 77 dates.

### 3. Pay rises outgrow the shops

A [specialist shift](../work.js#L45) pays 18–22 zł. The [most expensive repeatable shop purchase](../city.js#L171) costs 16 zł. With the starting 20 zł, five perfect shifts at one job build a 106 zł balance before spending, enough for the optional 90 zł rings. In Phase 4, test apartment art, concert tickets or a weekend trip as savings goals. Keep a free way to spend time together.

## All nine resources

**Fit with our tools.** [Game Juice](https://github.com/m4bwav/game-juice#install) and [Awesome Gamedev Agent Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) describe support for Codex. [KeeVeeG](https://github.com/KeeVeeG/codex-game-preproduction-skills) targets Codex planning. [gstack-game](https://github.com/fagemx/gstack-game), [Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) and the two HermeticOrmus packs are built around Claude Code. Their published checklists are useful here without adding another runtime or assuming their commands work in Codex.

| Resource checked | Best use in this game | When |
| --- | --- | --- |
| [fagemx/gstack-game](https://github.com/fagemx/gstack-game) | Pair the [playability review](https://github.com/fagemx/gstack-game/blob/main/skills/build-playability-review/SKILL.md.tmpl) with the [playtest protocol](https://github.com/fagemx/gstack-game/blob/main/skills/playtest/SKILL.md.tmpl). Watch what a learner does when someone sends an invitation. | Phase 2, first |
| [Skills Hub · Game Design Review](https://skills-hub.ai/skills/game-design-review) | Check what a single decision teaches, what a day changes and what a player can remember a week later. Make independent recall visible in the journal. | Phase 2 |
| [m4bwav/game-juice](https://github.com/m4bwav/game-juice) | Borrow the [feedback checklist](https://github.com/m4bwav/game-juice/blob/main/skills/juice-scan/SKILL.md). Give a saved word a short bookmark motion and a visible confirmation. Keep speech clear and respect reduced motion. Its web examples use different libraries from this game. | Phase 2 |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Use [UI checks](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/game-ui-ux/SKILL.md) for focus after closing a definition, muted play and tap targets. Use [art checks](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/create-game-assets/SKILL.md) to keep full bodies, portraits and map figures consistent. | Phases 2 and 5 |
| [KeeVeeG/codex-game-preproduction-skills](https://github.com/KeeVeeG/codex-game-preproduction-skills) | Take the [accessibility and localization checklist](https://github.com/KeeVeeG/codex-game-preproduction-skills/blob/main/.agents/skills/09a-game-accessibility-localization/SKILL.md). For each new phrase record speaker, base form, inflection, audio, English meaning, context and fallback when muted. | Phases 2 and 6 |
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | Apply its [narrative consistency rules](https://github.com/Donchitos/Claude-Code-Game-Studios/blob/main/.claude/rules/narrative.md) to character history. If Ola bought a ticket online, a later message could mention the fare alert. Test the paper-ticket branch separately. | Phase 3 |
| [Skills Hub · Game Design Audit](https://skills-hub.ai/skills/game-design-audit) | The audit already includes the design review. Its economy and progression checks inspired the calendar and wage comparisons. Skip combat and monetization sections. | Before Phases 3 and 4 |
| [HermeticOrmus/LibreGameDev-Claude-Code](https://github.com/HermeticOrmus/LibreGameDev-Claude-Code) | Borrow the [session guide](https://github.com/HermeticOrmus/LibreGameDev-Claude-Code/blob/main/plugins/playtesting/skills/playtest-patterns/SKILL.md) to observe hesitation and ask neutral questions. Use handwritten notes to keep testing offline. | Phases 2 and 6 |
| [HermeticOrmus/claude-code-game-development](https://github.com/HermeticOrmus/claude-code-game-development#game-plugins) | Includes the LibreGameDev plugins. Pick one source for shared material. Its [localization examples](https://github.com/HermeticOrmus/claude-code-game-development/blob/main/plugins/localization/skills/localization-patterns/SKILL.md) suggest tests for long text and the different Polish currency forms already in the game. | Phases 4 and 6 |

## First playtest to run with learners

1. Give five beginners separate copies of the same save with one contact already met and an invitation available. Ask them to finish a café shift and invite someone over. Observe whether they can find a definition without sending an answer. Avoid showing them the controls first.
2. On their next session, present the milk request in a new setting. Record their first choice, any lookup and whether they can explain the word. Compare an unfamiliar phrase with one they practised.
3. Ask “How did you decide?” and “What would you like to do tomorrow?” Watch whether players choose another activity voluntarily. Use the results to revise the lesson. Five people can reveal usability problems but cannot establish a learning effect.

## Reproduce the pacing comparison

Run these commands from the Hearts folder with Node.js. The [test harness](phase1-pacing.cjs) uses the local game logic and synthetic characters. It does not read player saves.

```sh
node reviews/phase1-pacing.cjs --legacy
node reviews/phase1-pacing.cjs --visit-clock
node reviews/phase1-pacing.cjs
```

The first command reproduces the Phase 1 schedules and invitations. Add `--weekends` to run the two weekend policies only. The second runs the earlier timing experiment with the old invitations. The third uses the current game.

The same 20 seeds for each of the 30 ordered player and partner pairings are reused across schedules. The simulation visits the café, completes lessons correctly, advances only the chosen main character's chapters, accepts milestones immediately and spends nothing. Other main characters' chapters stay untouched, which limits the pool of phone contacts. The results describe these strategies. Real players may switch partners, miss opportunities or have more people texting them. A live learner session is still needed.

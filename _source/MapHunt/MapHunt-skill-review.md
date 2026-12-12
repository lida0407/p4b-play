# Which game skills help Map Hunt?

Reviewed 12 December 2026 against the browser and offline editions of Map Hunt. The assessment covers the seven project READMEs and the two Skills Hub listings, with closer inspection of the linked skill files below. I read these as design references. I installed no plugins, ran no third-party setup scripts and added no tracking.

## Start with three focused reviews

| Reference | What it covers | How I used it in stages 99–110 |
|---|---|---|
| [Game Design Review](https://skills-hub.ai/skills/game-design-review) | What players repeatedly do, when difficulty rises, how progress feels and where a session can end. | Each stage has six short puzzles. A single direction grows into a five-step route. Single products grow into mixed orders. A three-word sentence grows into a five-word story with a spare tile. The book after each stage makes a natural stopping point. |
| [m4bwav/game-juice](https://github.com/m4bwav/game-juice) · [juice-scan](https://github.com/m4bwav/game-juice/blob/main/skills/juice-scan/SKILL.md) | Examines the feedback players receive from actions. Its documentation includes web games and Codex. | Follow the fox’s movement and route, see quantities change in the basket, and see picked words move to the answer. Keep effects quiet during Polish speech. Respect the existing motion control. |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) · [game-ui-ux](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/game-ui-ux/SKILL.md) | Menu layout, input focus, readability and accessibility across devices. The [level-design guide](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/level-design/SKILL.md) also covers pacing and dead ends. | Give each game its own entry in Stages. Make every action possible by tapping. Pair a text explanation with the highlighted mistake. Support arrow keys on the map and ordinary keyboard controls elsewhere. |

## Other useful references

| Reference | Fit for Map Hunt | When to use it |
|---|---|---|
| [fagemx/gstack-game](https://github.com/fagemx/gstack-game) · [game-ux-review](https://github.com/fagemx/gstack-game/blob/main/skills/game-ux-review/SKILL.md) | Strong checklist for touch controls, first play, help text and menus. The larger workflow targets Claude Code. | Before publishing, try a first clue with sound off, switch to Listen first, make a mistake and recover, then reload midway through a lesson. |
| [KeeVeeG/codex-game-preproduction-skills](https://github.com/KeeVeeG/codex-game-preproduction-skills) · [accessibility and localization](https://github.com/KeeVeeG/codex-game-preproduction-skills/blob/main/.agents/skills/09a-game-accessibility-localization/SKILL.md) | Particularly relevant when Polish text, English hints, speech and screen space interact. The full pack focuses on planning documents. | Compare words to speech at both speeds, check Polish diacritics on narrow screens, and keep a readable alternative to audio. Define what an acceptable alternative word order means before adding free translation tasks. |
| [HermeticOrmus/LibreGameDev-Claude-Code](https://github.com/HermeticOrmus/LibreGameDev-Claude-Code) · [playtest patterns](https://github.com/HermeticOrmus/LibreGameDev-Claude-Code/blob/main/plugins/playtesting/skills/playtest-patterns/SKILL.md) | Useful guidance for observing a first session. Many implementation examples target other engines. | Give beginners the three tasks below. Record the first hesitation and the action that got them moving again. A short observation sheet is sufficient. |
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | Supports browser prototypes and a larger team-style process with design and QA roles. | Useful for prototyping a substantially different game, such as a branching conversation with a shopkeeper. Keep the existing save and release process for ordinary stage additions. |
| [Game Design Audit](https://skills-hub.ai/skills/game-design-audit) | Includes the narrower design review plus large sections on game economies, combat, analytics and monetization. | The progression questions are relevant. Map Hunt currently has no purchase or currency system to balance. The smaller review covers the main need. |
| [HermeticOrmus/claude-code-game-development](https://github.com/HermeticOrmus/claude-code-game-development) | Broad reference and plugin collection that includes the LibreGameDev set. | Consult selected testing and accessibility references when an issue arises. Installing both collections would duplicate much of the material. |

## Three questions for a first playtest

1. **Can a beginner recover from a wrong turn?** Start [River bends](https://lida0407.github.io/p4b-play/#trails) from Stages and deliberately reverse two directions. Observe whether the player can find the first wrong move and redo that part.
2. **Do players notice the quantity and the noun ending?** Start [Market Day](https://lida0407.github.io/p4b-play/#orders). Contrast *dwa jabłka* with *dwie cytryny*. Ask the player to remove just one item from an overfilled basket.
3. **Is the listening task clear?** Open [Sentence Builder](https://lida0407.github.io/p4b-play/#sentences). Ask the player to reproduce the recording. A different natural word order may also be grammatical. The game checks what was said.

Automated browser checks establish that the controls and saves work. A Polish speaker and beginner playtesters can judge pronunciation, comprehension and whether players enjoy the difficulty curve.

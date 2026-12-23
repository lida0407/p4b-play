# Warsaw today

[Play Heart of Warsaw](https://polishforbeginners.com/play/#heart) · [Street controls](../walk/README.md) · [Playtest sheet](../reviews/phase10-12-playtest.md)

## A first morning

1. Tap the **clock** on the map or open **Places → Warsaw today**. Pick **City missions → Breakfast before work**.
2. Match the address to the bakery. Tap **Practise a conversation**. Listen to the character, read the goal, then try *Poproszę chleb i bułkę.* You can touch a single Polish word for its definition and recording. Try *Jeszcze dwa pączki.* on the second turn.
3. Return to the mission. Collect *bułka* and find the café. A wrong answer lets you try again. A wrong stop takes you there, so board again at the stop in the clue.
4. Open **Photo mail** to see who wrote to you. Tomorrow you may get a question from someone you know. Use the arrow beside one of the Polish answers to send it. Your reply and their response stay with the photo.

### Ten errands

| Mission | What to listen or look for |
| --- | --- |
| Breakfast before work | A bakery order and a roll for the café |
| Across the Vistula | Tram 9, a bridge and a photo by the river |
| An unsigned letter | Library, tram stops and a turn toward the Old Town |
| Three roses | Flowers, wrapping and a turn toward the winter garden |
| The missing bottle | A warm-up, a bottle and the swimming pool |
| The last screening | A tram, a café and two cinema tickets |
| A riverside picnic | Apples at the market and a tree in the park |
| A book in the rain | An umbrella, a tram ride and a library book |
| Table for two | A tram crossing and an order at the bistro |
| A second chance | Headphones and an invitation to dance |

The street numbers and route of tram 9 belong to this fictional Warsaw. Compare a ticket with the signs, count stops after boarding and read the arrow from the red dot. *W lewo* means left and *w prawo* means right. In 3D, **Find it** guides you to an object you can inspect. The painted map offers word choices. All ten errands work on both maps.

One mission can be open at a time. It continues across days and reloads. **Leave mission** asks before resetting just that mission. A mission parcel never uses or replaces your purchases. The first mission completed each day pays 3 zł. You can replay any errand for free. Shop deliveries, change at work and practice rewards keep separate rules.

## People, plans and photos

- Choose **People in town** to see where the other 27 residents are spending their time. The clock moves forward through 08:00, 13:00, 18:00 and 21:00. It changes schedules and light. It uses no activity and never ends the day. A weekday still has one activity and a weekend day has two.
- Meet a resident and answer a question. Open **Plans** on the street or their card in **People in town**. Look for an introduction, an errand or an invitation. The latest street reply appears under **I remember**. Follow two personal clues at the indicated doors for a memory.
- You can walk alongside a friend without spending an activity. **Hold hands** appears for someone you are dating, subject to your partner choice. A shared walk to another door can add a photo. End the walk on their card.
- Choose *Chętnie!* to accept a plan or *Może jutro?* to pass. Meet at the indicated place before ending the day. Keeping the plan gives one heart. Cancel before bed to avoid a misunderstanding. If you miss a plan, open **We need to talk**. You can apologise, ask for time or brush it off. Only the last reply can cost a heart.
- An established romantic interest can invite you on a date after five chapters. At the meeting point you decide whether to take a free walk or start a visit using one activity. Pass the regular Polish exercise and choose **Date here**. A date photo appears after the date choice. Dating two people before committing can lead to another conversation. Friend-only neighbours stay friends.
- **Phone → Photo mail** keeps the eight most recent city photos. A new question can arrive once per in-game day starting on day two. Reply from the city or in the evening, before the next day. Skipping costs nothing. Original messages and evening activities remain separate.

## Two turns of Polish

Open **Conversations** to go straight to one of 15 practice scenes. **Step inside** opens the same place with a **Find it** tab. Tap an object or its numbered control. At shops, expand **Shop** to buy an actual item for your backpack. Practice leaves your story slots free. **Enter** on the 3D map and a normal building visit on the painting follow the original story rules.

Choose **Say a reply** if your browser offers microphone access. Wait for **Listening**, say one of the three sentences and tap **Stop** or wait up to six seconds. Read the highlighted line before sending it. You can always tap another answer. A correct reply can earn 1 zł for a close match or 2 zł for a strong match. Only improvements pay and the total is capped at 6 zł per day. A missed match has no penalty. Tap-only play can finish every mission and conversation.

Use the secure website for microphone access. The game compares sounds to the displayed replies on the device. It cannot transcribe arbitrary Polish, judge accents or diagnose pronunciation errors. Background noise and individual voices can change the result. The game keeps no microphone recording and sends no recording to a server. Closing practice, opening a definition, hiding the page or changing the exercise cancels capture.

## Implementation and verification

The optional `warsaw` field belongs to the current story in `p4b.hearts.1`. Existing stories can omit it entirely. Restoring a page or viewing the clock requires no new save. Storage keeps ids, choices, counters and day stamps. Photo cards use existing character and location assets. A mission stores its id and step index, so keep released step order stable. The old `hearts-in-warsaw-year-v1` migration, other profiles and the account copy remain unchanged.

`schedule.js` and `bonds.js` share timetable and social rules across both maps. `missions.js` defines the steps checked by `routes.js`. `conversations.js` uses the six existing Polish sentences of each venue in two groups of three. `venue.js` and `voice.js` connect the scene, dictionary and optional microphone. The 90 quantized speech examples in `speaking/sentences.json` come from public Polish guide recordings. To regenerate after changing those recordings, run `node tools/sentence-bank.cjs /path/to/heart/index.html` on a phone build with FFmpeg available.

Run these from the Heart source directory. Use a phone or Pages build with its adjacent media directory. The browser checks use disposable contexts and require Playwright, Chromium and WebKit. Set `CHROME` to a Chrome executable if needed.

```sh
node tests/living.cjs
node tests/living-ui.cjs /path/to/heart/index.html
node tests/living-layout.cjs /path/to/heart/index.html
node tests/living-audio.cjs /path/to/heart/index.html
node tests/city-cloud.cjs /path/to/heart/index.html
node tests/save-migration.cjs /path/to/heart/index.html
```

`tests/fixtures/released-5f8d575.json` is a synthetic save from the previous public game. It includes a marked tram, an unfinished delivery and a second profile in a work shift. Browser checks cover loading without a rewrite, finishing both sides of the river, mistakes and retries, interrupted practice, dates and cross-device restoration. Recorded examples can check matching behaviour. They cannot establish accuracy for learners on actual phones.

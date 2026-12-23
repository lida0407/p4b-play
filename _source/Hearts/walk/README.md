# A walk through Warsaw

The painted map is the starting view. The optional 3D neighbourhood uses the same Warsaw story, activities, calendar, dictionary, Polish recordings and wallet. The 3D preference belongs to the selected character in the current profile.

Tap the clock or open **Places → Warsaw today** for [city missions, plans and spoken conversations](../living/README.md). **Step inside** opens free practice. **Enter** starts a regular visit.

## A first walk

1. Tap **3D** on the painted map. Tap the ground, drag the joystick or hold the arrow keys or WASD to walk. Drag the street to turn and tilt the camera, then pinch or scroll to zoom. The compass and **City view** show the Vistula, three bridges and 16 stops. Drag the overview on a phone or use **Places**. Choose **Go** to walk up to the nearest door. **Enter** or E opens the place using the usual visit rules. The map icon switches back to the painting.
2. Tap a passerby or their name, or press F to talk to a nearby resident. Try a reply, listen to the response and try another question. Tap your own character to gesture. All 27 other residents have a place or a walking route. The people you meet change with the day and time. A street chat is free. Residents remember your latest reply. Open **Plans** to meet again, make an introduction or walk together. A regular visit inside can still bring a surprise.
3. Tap a tram, bird, shop or bicycle to hear its name in Polish. Tap the Polish word for the dictionary, use the slow speaker or save it to **My words**. Tap the magnifier or press I to pause the action and mark nearby objects, including the ground and water. Tap it again or press Escape to return to the street.
4. Open the small **book with the count**. Choose **Find** beside one of the 48 words, such as *most* (bridge). Tap the gold map pin to walk closer, then tap the bright dot to earn a star. For a moving word such as *autobus* the magnifier holds the scene still while you approach. On the painted map use **shop sign → Street discoveries** for the same recordings and definitions.
5. Tap the red tram or a stop marked **9** and select **Ride tram 9**. Choose one of seven destinations. You can skip the ride with the arrow. Reduced motion takes you straight there. Walking, riding, chatting and finding words spend no money or activities.
6. At the café, try **Find it**. Pick a matching object, or use 1, 2 and 3. Tap a Polish word to see its meaning. The speaker and slow buttons play recordings. Missed words come back first next time. Open the **shop sign → Street words** to compare *kawa* with *Przygotuj kawę.* and hear both.
7. On either map, tap the **shop sign → All stops**. Pick a shop and buy something at the shelf price. Purchases go to the backpack. Walking and shopping take no activity. Pick **Take route** for an optional delivery. Go to the shop, buy the item if necessary, then take it to the indicated stop. **Deliver** opens two Polish questions. A completed delivery spends one item, returns the shelf price and pays 5 zł. The backpack and walking routes share a single daily payment.
8. After a normal work shift, choose **Give change**. Listen to the order total, look at the cash and choose the change. Get the change right on your first try to earn a 2 zł tip. You can earn one tip per day. Mistakes can be retried for practice. Your base wage stays the same.
9. Open **Home → 3D apartment**. Buy or select an item, then **Move** and choose a numbered spot. Moving, storing and placing owned furniture are free. The painted apartment shares ownership and display status. The six-position arrangement is specific to the 3D room. A daytime visitor must already be dating you and respect any exclusive relationship. A housemate or an existing evening guest takes precedence. A quick daytime visit leaves evening invitations available.
10. After an eligible date, choose **Walk together**. Pick any of the 15 public venues. Tap the ground to move together, or use the arrow keys. Find all three items, select **Talk** and choose a reply. The first conversation at each place is kept under **shop sign → Walk memories**. Replay it with speech and the dictionary. A stroll adds no extra date, hearts, money or calendar activity.

The small 3D figures use their City outfits. Wardrobe changes and illustrated romance scenes continue to use the original artwork. With WebGL unavailable, use the shop sign for the word exercise, travel and deliveries. The apartment and date challenges also have illustrated controls. The 3D switch, street gestures and camera movement need WebGL 2.

## Implementation

- `life.js` draws seasonal decorations, lighting, local weather and walking companions. `../living/schedule.js` supplies the current timetable to both maps.
- `play.js` loads graphics on demand and handles the shop, notebook, illustrated practice and register. `rules.js` runs without a browser. `rooms.js` supplies the controls for both renderers.
- `paths.js` handles blocking scenery, pedestrian routing, roads and the tram line. `boulevard.js` moves the vehicles, birds and swans. `neighbours.js` assigns each resident a unique role and creates models only for the closest people. `wander.js` handles navigation and `inspect.js` handles picking objects, guiding a search and riding the tram.
- `sights.json` lists Polish dictionary keys. A null value reuses a Heart entry and recording. The 24 new entries use word recordings from Polish4Beginners City, with labels in English, German, Turkish, Vietnamese and Chinese. `discover.js` renders the street book in both views.
- `citySeen` maps individual Polish words to 1 for a lookup or 2 for a successful search. `citySpot` holds the day, last venue index, x and z in centimetres and facing in hundredths of a radian. Positions are saved when movement stops. Invalid, stale or missing coordinates fall back to the current venue without discarding other progress. Neither field is required to load a save.
- `world.js` projects the existing Warsaw streets. `counter.js` and `interior.js` use the same WebGL renderer as `view.js`. An open room borrows the canvas and releases its scene on exit. The travel graph, venue indices, daily slots, date gates and all wages remain in the base game.
- `objects.json` maps each permanent venue ID to recorded Polish words. Its array positions are saved as bits. **Only append to an existing list.** Keep earlier positions stable. `cityWords` stores the found and review masks. The notebook reads the normal dictionary and work orders.
- The other optional fields are `cityView`, `delivery`, `shift.till`, `tillDay`, `flat.layout`, and `dateWalks`. A paid tip can also appear in a work log. Memory entries contain a day, question ID and reply index. Unknown or missing questions still leave a dated place card. All of these live with the story inside **p4b.hearts.1**. The graphics module has no storage or account code.
- The phone and Pages builds serve a same-origin, content-addressed script with an integrity check over HTTP(S). Keep the matching file from `heart/media` with the HTML. The offline HTML contains a dormant copy. Ordinary builds need only the pinned local JavaScript, the game files, and Node.
- The geometry kit is generated from Polish4Beginners City, revision `2c6dd635d4b32cac57d2126b8b14496333ce36a9`. It includes the City animal builders, architecture, a small selection of object recipes, the conversation selector and Three.js. See `NOTICE.txt`. To deliberately refresh this kit, check out that revision, make esbuild 0.28.2 available to Node and run `P4B_CITY=/path/to/Polish4Beginners/docs/app node tools/city-kit.cjs` from the Heart source directory. The generator reads City without editing it.

## Verification

Run the following from the Heart source directory. Use a phone or Pages build for the browser checks, with Playwright, Chromium and WebKit installed. Set `CHROME` to a local Chrome executable if needed.

```sh
node tests/city-routes.cjs
node tests/city-traffic.cjs
node tests/city-rules.cjs
node tests/cast-routes.cjs
node tests/city-walk.cjs /path/to/heart/index.html
node tests/city-streets.cjs /path/to/heart/index.html
node tests/city-upgrade.cjs /path/to/heart/index.html
node tests/city-cloud.cjs /path/to/heart/index.html
node tests/city-rooms.cjs /path/to/heart/index.html
```

The migration fixtures were made in clean browsers using releases `6b9805d` and `c0a454c`. The latter includes a pending delivery and a 3D room layout. Alex owns a teapot and tea. Róża is mid-shift at the florist. The tests use isolated storage and never contact an account.

The cross-device test copies a synthetic save from Chromium to a fresh WebKit session. It checks the active profile, street position, discoveries, inventory, vocabulary, apartment layout, delivery, 3D preference, time of day, unfinished mission, last street reply, promise and speaking bonus. To include the website’s sync decisions, point the test to a local copy of its logic. The test still runs offline.

```sh
P4B_SYNC_LOGIC=/path/to/Polish4Beginners/docs/play-cloud-logic.js node tests/city-cloud.cjs /path/to/heart/index.html
```

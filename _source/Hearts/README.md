# Hearts in Warsaw · A year together

[Play Heart of Warsaw](https://polishforbeginners.com/play/#heart) on a phone or computer. For offline play, open **HeartsInWarsawYear.html** in a browser. Everything needed to play is inside the file, including 655 images, 7,379 Polish voice clips, two fonts and three pieces of original music. The game works offline. Sound begins after your first interaction. If you have the year edition open, reload that tab in the same browser profile. Your existing stories keep their place. The website and the downloaded file store progress separately. The file size depends on the illustration pack.

## Exploring Warsaw in 3D

Choose **3D** on the painted map. Tap the ground to walk, use the joystick or hold WASD. Cross the Vistula, meet residents on the street and ride tram 9 for free. Tap a character to practise a conversation. Tap an object to hear its Polish name, play it slowly or save it to **My words**. The street book has 48 words to find. Try *most* (bridge) or *łabędź* (swan).

On either map the **shop sign** opens shopping routes, the dictionary and 60 **Find it** objects. Compare shop labels with spoken orders. After work, practise giving change for a daily tip. Open **Home → 3D apartment** to arrange furniture or visit with a partner. After a date, **Walk together** opens 15 places and saves a Polish exchange from each one.

[Open the player guide and technical notes](walk/README.md) for controls, rewards, illustrated alternatives and save compatibility.

## Warsaw today

Tap the **clock** on either map, or open **Places → Warsaw today**. Try **City missions → Breakfast before work**. Find the bakery, order in Polish, collect a roll and deliver it to the café. The first mission you finish each day pays 3 zł. Missions leave your activity slots open.

Under **People in town**, find a neighbour, talk and make a plan. Come back at another time to see who is out. Under **Conversations**, each place has two Polish replies to practise. Tap your answer, or choose **Say a reply** and check the highlighted sentence before sending it. You can earn up to 6 zł a day for speaking.

[See all ten missions, invitations, photo replies and speaking tips](living/README.md).

## Play on your phone

If your mobile browser opens local HTML files with JavaScript, the single file includes the entire game. Some file preview apps show only the opening screen. The **Wi-Fi edition** offers a smaller first download for Safari and Chrome.

1. Connect the Mac and phone to the same trusted home Wi-Fi. On the Mac, open `outputs/HeartsInWarsawPhone` and double-click **PlayOnPhone.command**. The launcher uses Node.js. In Terminal, `node Hearts/tools/phone.cjs` from the project directory also works after a phone build.
2. Scan the QR code shown in Terminal with your phone camera or open the printed address in the phone browser. Keep the whole address, including the last slash. Each launch makes a fresh link.
3. Leave the Mac awake and the launcher open. The phone loads the scene, voices and music as you need them. Keep the link private. The launcher serves the game on the local network over HTTP. It only serves this build’s page and media. It never uploads your story. Press **Control-C** in that window to stop.
4. To continue, use the same phone browser, Mac network address and port. The new link works with those saves. Each device, browser profile and address has separate progress. The Wi-Fi edition needs the Mac while playing. Use the single-file edition for a fully offline copy.

In portrait, **Places**, **Dictionary**, **Work** and **Home** are along the bottom of the map. Rotate to landscape to put the controls beside the map. Drag across the streets or tap **Overview** and choose a neighbourhood. The first tap on the overview zooms in without spending a day. Tap a venue in street view to visit it. In short landscape scenes, slide the dialogue panel up to see the rest of the replies. The search field and close button stay within reach while the keyboard is open. Press Enter to put the keyboard away.

## Language preview

Choose **EN** on the character screen or open **Settings → Language** during a story. English is the default. Deutsch, Türkçe, Tiếng Việt and 简体中文 are preview translations. The menus, story text, explanations, dictionary meanings and phrasebook use the selected language. Tap a Polish word to hear it or search the dictionary in Polish, English or the selected language. The Polish map option still works separately.

The translations are bundled locally. Playing requires no translation service. The language choice is stored as the optional `prefs.language` field inside `p4b.hearts.1`. Existing saves with no language choice continue in English. Stored lines keep their original Polish and English text, so switching languages also works for old lessons. No language is required to continue a story.

`translations.json` maps an English source string to four values in the order German, Turkish, Vietnamese and Simplified Chinese. Keep `{name}` and `%` placeholders intact. When adding a lesson, check the exact English side of the line, the answer choices and the word meanings. The build rejects invalid rows and missing placeholders. The preview uses machine-assisted translations and still needs fluent-speaker review, particularly for word senses and text assembled from multiple parts.

## Replying to messages

A thank-you or a memory of last night offers three optional Polish replies. Open the phone during the day or evening. Tap a word to look it up, listen at normal or slow speed and tap the arrow to send. Your sent line joins the phrasebook. A personal reply can earn one heart on roughly one in three follow-ups. The options and chance stay the same on reload. Only one reply counts, and skipping has no penalty.

These messages never book plans or spend an activity. For an invitation, reply at home before starting an evening activity. Friend-only neighbours stay friends.

## Sticker chat

Open **Phone → Sticker chat**. Pick a practice partner and send a reaction to practise Polish without spending time, money or hearts.

## Speak Polish

During a story, open **Work → Speak Polish** or the Polish phrasebook. Tap one of the three pictures, listen at normal or slow speed and tap **Record**. Allow microphone access if you want to try it. Say just the word once. Tap **Stop** or wait 3.5 seconds. **Hear yourself** plays your last attempt. **All 24 words** includes items from the café, bakery, flower shop and market. You can also open a supported word in the dictionary.

Your best result for each daily word is worth 3 zł for a strong match, 1 zł for a close match and 0 zł otherwise. Improve a 1 zł result to 3 zł to earn the remaining 2 zł. The daily maximum of 9 zł covers both weekend slots. You can practise as much as you want. Shifts, hearts and activity slots are unaffected. Every eight in-game days cover all 24 words.

The microphone is optional. Use the secure public site on phones. A plain HTTP Wi-Fi link on a home network may only allow listening. Sound comparison runs on the device and is approximate. It compares a short recording against reference sounds for the 24 words. It cannot reliably identify individual sound errors or assess an accent. Only the day and best scores enter the save. The game never uploads or saves your audio. Changing words, recording again, closing practice or hiding the game releases the recording.

Run `node tests/speaking.cjs` after the phone build. The test uses simulated microphone input and a two-profile save captured from release 4f0529a. To regenerate the sound templates after changing the reference audio, run `node tools/speaking-bank.cjs path/to/HeartsInWarsawPhone/index.html` with FFmpeg installed, then rebuild. The website can reuse `speaking/match.js`, `speaking/capture.js` and `speaking/bank.json` independently of the game.

## Music and speech

Open the gear and use **Track → Follow the scene**. *Morning Tram* accompanies daytime, *Two Cups at Home* plays in the apartment and *Lanterns on the Vistula* accompanies dates and the ball. Choose one piece to keep it playing across scenes. **Music volume** offers Quiet, Soft and Full. Turn **Background music** off to keep practising Polish without accompaniment. The score fades under each spoken word and pauses in the background. The [soundtrack notes](music/README.md) include all three in-game recordings and their production details.

## Start a story

Choose **Profiles** on the opening screen or **Settings → Save profiles** during play. Existing stories open in Profile 1. Pick 2 or 3 for a separate playthrough, even with the same character. Each profile keeps its own stories and albums. Sound and language settings are shared.

Visit the gym or pool and choose **Group chat** to practise a conversation with two other characters. You can return to the venue lesson after the conversation.

Choose from 14 adult characters. Witek, Pola, Anka, Felek, Róża, Nika, Daria and Jagna join Alex, Ola, Bruno, Kasia, Leon and Maja. Tap the portrait to change expressions. The hanger switches to a head-to-toe view and the arrows cycle through six outfits. You can reopen your wardrobe by tapping your portrait during play.

Each round lasts **one day**. You have **52 weeks, or 364 days**. Monday through Friday have one daytime activity each. Saturday and Sunday have two each. After the first weekend visit, shift or seasonal event, tap **Afternoon · 2/2** to return to the map. You can play up to 468 daytime activities a year. You still have one optional evening and at most one date per day. **End day** skips the evening. **Go to sleep** finishes a day at home. You can pause indefinitely. Looking up words and reviewing saved material take no game time.

- Tap a building, or use the arrow keys or WASD to walk between stops and press Enter or E to visit. On a phone, swipe across the map or open **Places**. The map is an illustrated interpretation of Warsaw.
- You choose a place. A saved random draw determines whom you meet. The first draw introduces a potential partner. Only a completed visit advances the draw. Working or resting leaves your place in the sequence intact. Encounters rotate through the other 13 main characters and 14 neighbours. After you become exclusive, one random day each week brings you together with your partner.
- Each person has a set of everyday questions. The game shuffles each person's questions separately and uses every one before repeating. The two replies have distinct reactions. The arrow confirms your choice and individual words still open the dictionary. Look in a profile to replay the last chat.
- On a first date at each new venue, you get that venue's scene. Return dates mix in two personal conversations per main character. Chapter choices and gifts keep their usual effects.
- Finish the daily exercise for 6 zł. A story, outing or local date earns another 4 zł. Many places sell gifts. Open **Shop** while visiting and give one present to the person you meet after the lesson. The purse on the map lists every shop and your inventory. Wedding bands add a detail to the ending and are optional.
- Nina, Lila, Radek, Maks, Tola, Mila, Klara and Olek join Pani Zofia, Iga, Franek, Bolek, Ewa and Tadek as friends only. Their first four completed visits tell their stories and earn keepsakes. Visit again or bring a gift to grow the friendship.
- The 14 main characters have separate portrait, full-length and miniature map artwork. The gym, pool and winter garden have special outfits. In Settings you can choose miniature figures for visits as well.

## Backpack

Open the backpack beside the phone or press **B** during play. Every character keeps a separate bag. Choose **Shop** to order from a Warsaw store for its shelf price plus 1 zł delivery. You pay only the shelf price when visiting that store. **At home** shows groceries and evening supplies. You can still browse your belongings after the year ends.

- **Use with…** lets you choose someone you’ve met, even if they’re across town. Read their clue, listen to the Polish phrase and confirm. One item is consumed and the person gains or loses one heart. Try a map with Ola or seeds with Maja. This is available once per day, including weekends. You keep both your normal visit gift and your activity slots.
- **Book** rules out one incorrect option per day. Use it before answering a visit quiz. The book stays in your bag.
- **City map** covers the first delivery each day while you carry it.
- **Water bottle** gives another 2 zł for each first-try task in a shift. Drink one before the first task.
- **Paid errands** are available from the bag for tea, cake, honey, dinner, postcards, film, ink, ribbons and roses. Answer two Polish questions. The first asks for the meaning and the second asks for the Polish line. You can listen, look up words, retry or come back later that day. Success uses one item and pays its shelf price plus 5 zł. A delivery fee on the original purchase reduces your profit by 1 zł. You can complete one errand per day, including weekends. This leaves your normal activities, gift and shared item available.
- **Seeds** grow into 3 tomatoes and 2 carrots. Plant one packet from your bag and check the pantry two days later. The last planting day is 362.
- **Swim goggles** add 3 zł every time you complete a pool lesson. A **vinyl record** adds 4 zł when you finish the vinyl night quiz at home with a record player. Keep them in your bag to repeat the bonuses. Extra copies do not increase the payout.
- **Wedding bands** stay in your bag for the finale.

## Build & habits

Tap your name or open a friend’s profile and choose **Build & habits**. Tadek’s sketchbook compares their starting build and current look. Listen to the character’s favourite dinner line in Polish and tap any underlined word to study it.

- After dinner, cocoa or an evening activity, open **Night snack**. Have seconds from the meal for free, or use one cake or jar of honey from your backpack. The button tells you when a guest wants to share. You can have one extra helping per evening.
- Within the last 14 days including today, three nights with extras make the sketch fuller and six make it rounder. Regular dinners have no effect. Three days visiting the gym or pool add muscle tone and six give a muscular build. Two workouts on a weekend day count as one active day.
- A companion’s chart counts their own shared helpings and visits. The two traits can change independently. As days leave the chart, the sketch can return to the original build. These fictional rules affect the profile sketch only. They leave the illustrated story outfits, heart points, wages and endings unchanged.

## The Warsaw map and seasonal outings

The Wisła divides the map. Find the Royal Castle above Śródmieście, Łazienki near the southern edge, and Praga and the stadium on the other bank. Three bridges join the two sides. Walking follows the drawn streets. **Settings → Weather and motion** turns the animated trail and weather on or off. On a small screen use **Overview** for the whole river and **Explore** to return to the street view. **Places** also gives you a list, Polish names and pronunciation.

The map takes its bearings from [Warsaw’s tourist map](https://go2warsaw.pl/wp-content/uploads/Mapa-skladana-2024-EN.pdf#page=2). Distances are compressed. Shops, homes and routes serve the story. You can switch on **Seasonal outfits** in your profile or the wardrobe. Picking an individual outfit keeps it across seasons. Existing saves keep their original selection.

Tap the seasonal picture on the map or in **Goals**. You have the full 13 weeks of that season to try either outing. Each takes one activity, costs nothing and leaves the evening free. Neither is required to meet someone, finish a story or marry.

| Weeks | Days | Season | Outings |
| --- | --- | --- | --- |
| 1–13 | 1–91 | Spring · Wiosna | A garden in a cup · The missing street |
| 14–26 | 92–182 | Summer · Lato | Music on the steps · Last tram to Praga |
| 27–39 | 183–273 | Autumn · Jesień | A reel in the dark · The borrowed page |
| 40–52 | 274–364 | Winter · Zima | Lantern market · A borrowed waltz |

- Go on your own from day one. After you meet someone, the game can offer a friend. Date invitations are limited to someone you’re already dating. A seasonal date counts towards milestones. It uses that day’s date, even if you have a guest that evening.
- Tap individual words to listen or look them up. Send a reply with the arrow. Both answers are valid story choices. Choose **Try B1** for an optional longer exchange about making plans, solving a problem or explaining a decision. A hint or a retry changes the practice record only.
- **Keep the photo** finishes the outing. Reopen it from the seasonal picture or choose **Home → Display** to put it on the wall. The photo keeps its original season. Try decorating before the seed exchange.
- At weeks 13, 26 and 39, a personal conversation opens once you also meet the story and date requirements below. You choose how to spend time together, what has changed and which routine to share. See how a choice returns at home or at the ball.

## A place of your own

Tap **Home** on the map. Visit the living room before a shift or choose **Evening → Apartment** afterwards. Looking around, decorating and shopping leave the game clock alone.

- **Furniture** lets you buy and place six pieces. The teapot costs 8 zł, the plant 26 zł, the lamp 46 zł, the table 72 zł, the record player 110 zł and the armchair 164 zł. Tap **Store** to put something away or **Place** to bring it back for free. Each character has their own purchases.
- **Wardrobe** previews all six outfits in your room. Your choice also appears on the map. Work and special venues have their own dress codes.
- **Display** puts a photo from your album, a wrapped gift from your bag or a career certificate on the wall. A gift leaves the display when you give away the last one. A picture of Warsaw is available from the start.
- **Kitchen** shows the pantry, recipes and a grocery delivery service. Buy one portion by tapping a price under **Groceries**. Alternatively, open a recipe and buy just the missing ingredients. Supplies carry over between days. Ingredients come out once when you start cooking. A retry or a reload uses no additional food.

### Dinner in three steps

Open **Evening → Cook dinner** for a solo meal. For company, open your phone before cooking. Scroll down to *Wpadniesz na kolację?* (Will you come over for dinner?) or *Zapraszam na kolację* (I’d like to invite you to dinner). Tap the arrow, choose a recipe and follow three Polish instructions. Use **Help** to see a translation. One batch feeds one or two people.

| Recipe | Ingredients to buy | Cost from an empty pantry |
| --- | --- | ---: |
| Chleb z masłem · Bread and butter | None | Free |
| Zupa pomidorowa · Tomato soup | Two tomatoes and a carrot | 6 zł |
| Racuchy z jabłkami · Apple fritters | Two apples and flour | 9 zł |
| Pierogi ruskie · Potato and curd cheese dumplings | Three potatoes, two portions of flour and curd cheese | 17 zł |

The pantry supplies staples such as milk, eggs and cooking oil. A perfect first shift pays 16 zł. That covers the teapot and soup for two with 2 zł left. If you have 0 zł, bread and butter, cocoa and evening outings are still available.

Guests have favourite meals and furnishings. For example, Ola loves apple fritters and notices the cobalt teapot. A visitor can also ask about a photo or notice your work certificate. Dinner can count as a date only when both the relationship and the day allow it and you choose the date reply. You can always share a meal as friends.

After moving in together, choose a print of the park or Vistula with your partner in **Home**. They have a preference. Pick a different print any time for free. **Eat at home with…** in the evening lets you share dinner even without a text. Make this choice before replying to another invitation.

## Evening activities and overnight guests

Choose **Evening** after going out or **Home → Start evening** on the map. The game suggests something you can do with what you have. Press **Activities** to see all six options. For company, open your phone first and reply *Wpadniesz dziś wieczorem?* (Can you come over this evening?). A partner who lives with you has a **Relax with** button. Cocoa and dinner are also available.

| Evening | What you need | In the city | Cost |
| --- | --- | --- | --- |
| Tea by the window | Mint tea | At home | Free |
| Watching the stars | A clear view of the sky | At home | Free |
| A game of cards | Playing cards | Library | 14 zł once |
| Movie night | TV | Boutique | 96 zł once |
| Balcony beers | One pack | Street market | 6 zł each evening |
| Vinyl night | Record player | Winter garden | 110 zł once |

You can also order the four items from the evening shop at home. If you bought the record player as furniture, you already have it. Each activity has three short spoken instructions. All twelve characters have their own reactions to each activity. Try vinyl with Kasia or ask Leon to play cards. Tap any word for a definition, then choose the action. A retry or reload keeps the same prompt and costs nothing extra.

A main chapter or a visit with a neighbour adds two hearts. Dates, gifts and some events count too. With at least two chapters or neighbour visits and eight hearts, a character can ask to sleep on your sofa. On eligible evenings there is a one-in-three chance that someone asks. You can decline without losing hearts. The game skips consecutive overnight stays, the final night and nights when a postponed invitation is due. A visit stays friendly unless you explicitly choose a date with someone you’re already dating.

After a shared evening, tap **One more talk** for a personal Polish question. Listen for what your guest wants. One response earns two hearts and the other costs two. You can answer once, or skip this conversation. Hearts affect future visits. Your chapters and commitments are safe. Open **Goals** to see both activities, the visit and the heart change in a single calendar entry.

**Go to sleep** saves the next day immediately. Watch the moon set and the first tram cross the Vistula, tap to skip, or use Escape, Space or Enter. Turning motion off in the game or setting your device to reduced motion skips the transition.

## An evening at home

1. **Morning.** Check the phone icon at the top. A pink dot means you have a message. Finish a chapter with a main character or meet a neighbour to give someone a reason to text. The game decides who gets in touch. You can spend the day alone even with unread messages.
2. **Daytime.** Visit a place or work a shift. Choose **Evening** afterwards. To go straight to the kitchen, choose **Home → Start evening** on the map. The Home building opens the same menu, including a daytime visit and a quick rest.
3. **Messages.** Open a message at home before you start cooking. Tap any word in *Masz dziś czas?* (Do you have time today?) to look it up. Use the arrow beside *Wpadnij na kakao* for hot cocoa or choose the dinner invitation for a meal. *Może jutro?* postpones the visit and *Dziś nie mogę* declines it. There is no penalty for saying no. On day 364 there is no postponement.
4. **In the kitchen.** Make hot cocoa alone or for two. Use the milk and cocoa from your free pantry. Follow three illustrated instructions, then decide whether you want sugar. Use the speakers for normal or slow Polish, **Help** to see a translation, and retry freely.
5. **At the window.** Ask about your guest’s day. Someone you are already dating can also share a date at home if you have not had a date that day. Choose the date explicitly. All 14 neighbours stay friends.
6. **Bedtime.** Go to sleep. Open **Goals** to see the day and evening together in the calendar. A guest will remember your drink in a message the next morning. A postponed invitation also gets a follow-up. The final night leads to the ball or independent ending.

You can reload during a recipe or after answering a message. Your room, sender, reply, cooking progress and paid wages stay in the same character slot.

## Evening stories and the photo album

Open a message before cooking. A photo and voice note tell you what your friend has in mind. Play it at normal speed or slowly and tap any Polish word. The button below the note accepts that plan. Scroll down for the cocoa invitation, postponement and refusal. A postponed plan keeps the original invitation for tomorrow. You can also ignore the phone for the whole year.

- **After chapter two** a main character can start a personal story in three parts. The first message remembers a chapter choice. Listen or offer help, then work through a disagreement on a later evening. Ask for time to return to the conversation another day. Your earlier response changes the reunion. The last practical decision changes the following morning’s message.
- **Friends or dates** are separate choices. If you’re dating, choose whether to make a reunion or outing a date. An earlier daytime date leaves the evening open for friendship. Completing a personal story before you start dating leaves a chance to revisit the reunion later.
- **Neighbours** each have one project. Help Iga open her lending library, fit a carriage to Bolek’s model tram or work on one of four other projects. A gold star marks the location. Return there to see what you made. Neighbours remain friends.
- **Other nights** can bring a walk along the Vistula, a cinema trip, the last tram, a bistro dinner, a book exchange or a café visit. Ask for help finding the way or send a message if the tram makes you late. These evenings are free.
- **Friends → Photo album** shows the stories, projects and evenings you’ve shared in this character slot. Open a photo to replay both sides of the conversation. The final ball’s postcards stay in **Memories**.

## Work on your own

On the map, tap **Work** to see four jobs. Make drinks at the café, pack baked goods at the bakery, arrange flowers at the flower shop or weigh produce at the market. The shift is a solo daytime activity and leaves your relationships unchanged. The evening is optional.

1. Listen to a Polish instruction and pick the right picture. For *Przygotuj kawę*, pick the coffee.
2. Read the labels and use the arrow to choose one for the pictured item.
3. Fill a two-item order in either order.
4. Listen for the total in Polish and choose the matching amount in złoty.

Use **Help** to see the translation. Each task you get right on your first try earns an extra 1 zł. You can retry for free. Base pay starts at 12 zł, rises to 15 zł after three shifts at that workplace and reaches 18 zł after eight. Regular pay including first-try bonuses is **12–22 zł a day**. A special order brings this to **25 zł**. With the optional water bonus, a perfect shift with a special order pays up to **33 zł** before the cost of the bottle.

Tap **Collect pay** once to see your receipt, then choose **Evening** or **End day**. Your progress saves during the shift and after payment. The calendar records each shift and its earnings. The Work screen tracks your total wages and progress at each job.

### Optional career challenges

Choose **Work → Applications & interviews**. Read the Polish vacancy, choose the workplace and shift, then explain why you want the job and how you would handle a busy day. Each role has a separate form. Reopen it from the same menu to continue. Finish to earn a certificate for your wall. These rehearsals take no game time, and all four jobs remain open without a certificate.

After three shifts at a workplace, collect your normal pay on the fourth or any later shift there. Before leaving, tap **Special order** on the payslip. There are four variations per workplace. A correct answer adds **3 zł once** to that shift, even after help or a retry. You can skip the order and keep your regular pay.

| Role | Special order |
| --- | --- |
| Barista | Correct a changed drink order, for example *Zamiast kawy poproszę herbatę.* |
| Bakery assistant | Follow the sequence of a recipe, including *najpierw*, *potem* and *zanim*. |
| Florist | Compare stems and prices within a budget, including *mniej niż* and *najwyżej*. |
| Market packer | Work out the change, including quantities and unit prices. |

## From friendship to a proposal

Choose the story chapter after a lesson to get to know someone. A chapter-two choice changes later scenes. Flirt or give a favourite gift to open the date option in chapter four. After chapter five you can ask for dates on outings. Every pairing has a unique shared story. If you’re dating, **Date here** also unlocks a short story in each of the 16 places.

Each milestone is a choice. Watch for its button during a visit or after a story with that person. Open **Goals** to track your progress.

| First opportunity | Dates with the same person | Moment |
| --- | ---: | --- |
| Week 13 | 2 | Finish all five chapters and choose an exclusive partner |
| Week 26 | 4 | Say you love them |
| Week 39 | 6 | Move in together |
| End of day 364 | 8 | Choose engagement, marriage or friendship at the final ball |

Dates are cumulative. Choosing a partner keeps other connections friendly for the rest of the year. If you miss a milestone you can still accept it at a later encounter. If you finish the year without all the milestones, you can celebrate a friendship or end your year independently.

### Halfway Love

Open **Friends → Halfway Love** to browse the 19 illustrated scenes from the start of a story. Tap a picture to enlarge it, tap a Polish word for its meaning or use the speaker buttons for normal and slow audio. The arrows move between previews. Browsing leaves your story unchanged.

To keep a moment, finish five chapters with a featured character. On a later visit, choose the shared outing marked **Halfway Love**, then choose the date option. For example, play as Pola or Witek and select **The orbit of a record** with the other character. After the outing, tap **Halfway Love → Keep this moment**. This adds the lines to your phrasebook and the scene to **Friends → Moments together**. Leaving the scene without saving it changes no choices or hearts. You can try again on a later shared date.

Run `node tests/halfway.cjs` against the phone build to cover both roles in each outing and a two-profile save from release 2e359aa.

### Moments together

Any two of the 14 protagonists can date. Play either side of all 91 pairings. Neighbours remain friends. A heart button appears after eligible dates, before you leave. You can skip the moment, choose a Polish reply or ask for a quiet minute. Summer offers a kiss or a hug as well. Every word opens the dictionary. Use the speaker or the slow playback button to listen.

| Moment | When to look for it |
| --- | --- |
| Spring | Finish a date in weeks 1–13 |
| Summer | Finish a date in weeks 14–26 with at least two dates together, including this one |
| Autumn | Finish a date as partners in weeks 27–39 |
| Winter | Finish a date after saying “I love you” in weeks 40–52 |
| Just us at home | After saying “I love you”, finish cocoa, dinner or a shared activity at home as a date |

Spring through winter count dates out, including festival dates. You can miss a season and still play later scenes. Each choice saves one memory for that person and scene in this story. Your phrases enter the phrasebook. Your day, date count, hearts and promises stay the same.

Open **Friends → Moments together** to replay memories. The **Photos** tab of a finished year keeps the album after starting another story. A replay leaves the original choice intact. The optional local illustrations and the public sprites share the same memory IDs.

## Your first month of Polish

Open **Polish → Learning journal** at any time. Choose any week. Use **Try it** for the first situation, **Use again** for the second or **Build** to arrange the second sentence yourself. A pair counts as complete when you have answered in both settings. The 18 pairs are available from day one. Practice uses no coins or game time.

| Week | Everyday goal | Places |
| --- | --- | --- |
| 1 | Names, introductions and greetings | Café and park |
| 2 | Six drinks and ingredients | Café and kitchen |
| 3 | Match a spoken amount to a total or gift | Market and boutique |
| 4 | Make plans, change the time and explain a delay | Apartment and tram stop |

For example, listen for *Przygotuj kawę* on a barista shift. On a later day, listen for *Masz ochotę na kawę?* and pick a picture in the kitchen. Try tapping *kawę* in the follow-up to hear the word, see the base form *kawa* and compare related forms.

**Daily review** suggests up to five items from everyday topics, saved words and phrases you’ve encountered. If you get one right on day 1 and return on schedule, the next attempts are on days 2, 5, 12 and 26. An error, hint or lookup brings the item back sooner. Missed days carry forward. Reloading preserves a review and an unfinished lesson for the rest of the game day. **My words** and the phrasebook stay available for extra practice.

**Weekly progress** separates assisted and independent answers. A successful answer when due also counts as later recall. Using it in a different setting can earn both. Only one successful attempt per item per game day advances the interval. Four successful spaced reviews earn mastery. A word lookup never reduces pay or affection. Scores from earlier versions appear as earlier practice.

## Word lookup and listening

- Tap an underlined Polish word to see its meaning and base form. For example, *kawę* is a form of *kawa* (coffee). In replies and answer choices, tap a word for help and use the arrow to submit your answer.
- In a word-order puzzle, selecting a tile shows its meaning and speaker. Tap its book icon to look up the word without moving it. This works on both sides of the puzzle.
- Each of the **1,897 word forms** has its own recording. Use the speaker or the slower control (0.7×). A separate example, when available, lets you hear the word in a sentence. For *w* and *z*, the individual recording says the letter name. The sentence demonstrates connected speech.
- Choose **Save to My words** in a definition, then open **Dictionary → My words** to practise up to five saved words at a time. Search by Polish, English or base form without typing accents. The voices use Polish text-to-speech. The writing and audio have not had an independent native-speaker review.
- Switch to Polish map labels in **Places**. This list also lets you hear each location’s name.
- Each place introduces six practical phrases. Repeated visits cycle through meaning, translation into Polish, listening and missing-word practice. Story lessons include word-order challenges. Mistakes cost no money or affection.
- Your phrasebook saves what you encounter. Practise up to five phrases at a time. Missed lines take priority. You can also choose any of the four sets of lessons from here.

## Speak and check your progress

Open **Polish → Listen and repeat** for your latest phrase, or find a phrase and select **Listen and repeat** underneath it. Listen normally or at 0.7×, select **My turn**, say the line from memory, then **Compare** with the recording. You control the pace. The game never records your voice or grades your pronunciation.

**Polish → Try three conversations** offers a bakery order, a change of plans and a private conversation. Listen as often as you like. Use a word definition or translation when you need it. The game keeps your first round separate from retries. You can leave and return without advancing the day. The [playtest worksheet](reviews/phase6-playtest.md) explains the scoring for facilitators. A1–B1 labels are content targets. A fluent reviewer and returning learners will assess the material in Phase 7.

## Your year album

At the end of day 364, choose **Year album**. Independent years earn albums too. Under **Photos** browse personal souvenirs. **People** recalls where you first met. **Work** records shifts, earnings and credentials. **Polish** distinguishes phrases seen, answered independently, recalled later and mastered. **Replay** suggests an earlier choice to change and shows the state of all six character saves. Choose someone else to start a new day one or resume that character’s story.

**Memories** keeps completed albums and earlier ball postcards. Older finished slots can supply an album. A postcard alone can’t restore a replaced year’s diary.

## Saves

The game loads `p4b.hearts.1` on each visit. If it’s missing, the game copies `hearts-in-warsaw-year-v1` exactly once, leaving the old value intact. An existing account save takes priority. Starting a new story replaces only the selected character in the current save. The site handles account copying for signed-in players, up to 900,000 characters for this key. An older save on a different website or browser stays on that origin.

Each profile keeps one autosave per player character in the browser, separate from the earlier weekly edition. Use **Settings → Switch character** to change stories. A new story replaces that character’s slot while keeping ending memories. Keep the game file in one location and use the same browser profile. Moving the file or clearing browser storage can make progress unavailable. Neither edition needs an account or microphone. There is no analytics service. The standalone file needs no connection.

## Testing the expanded cast

Run `node tests/shop.cjs` against the phone build to check the released 6fd601f save, deliveries and item bonuses. Run `node tests/cast-routes.cjs` to simulate all 182 player and partner combinations. After `node tools/build.cjs --phone`, run `node tests/profiles.cjs`, `node tests/cast-ui.cjs`, `node tests/groups.cjs`, `node tests/album.cjs`, `node tests/sports.cjs` and `node tests/stickers.cjs`. Each browser test also accepts a path to the hosted game HTML.

## Development roadmap

The [phase plan](ROADMAP.md) covers the next playable story, longer-term Polish practice, relationships, careers and seasons. It includes a checklist and playtest criteria for each release.

## Rebuild and test

Use a recent Node.js release. Run the following in the Hearts folder.

```sh
node tools/build.cjs
node tests/routes.cjs
node tests/work.cjs
node tests/evening.cjs
node tests/messages.cjs
node tests/learning.cjs
node tests/apartment.cjs
node tests/seasons.cjs
node tests/yearbook.cjs
node tests/practice.cjs
node tests/lively.cjs
node reviews/phase1-pacing.cjs
```

The build writes `../outputs/HeartsInWarsawYear.html`. The source `index.html` is a template. The build and simulation tests use only the Node standard library. The route suite covers 960 chapter paths, 90 complete years across all 30 ordered player and partner combinations, 32 local date choices and a solo ending. The work suite plays a year of solo jobs as each of the six characters and checks pay, promotions and relationship state. The evening simulation checks five saved states from the earlier game, the date limit, all couples, friendship-only guests and a solo year.

The learning suite checks a 28-day review schedule, hints, missed days, six years of ignoring the phone, 120 personal story outcomes and 36 neighbour projects. It also plays six busy years with daily review and a full set of projects. The [pacing comparison](reviews/design-review.md) records the assumptions behind the weekend schedule simulation.

The apartment suite checks all 24 player and application combinations, 16 special orders and 66 player and guest combinations. It tracks balances, groceries and furnishings through 28 days of solo, social and mixed play for each player, plus a final-night dinner on a 0 zł balance.

For browser tests, make Playwright available to Node and install its Chromium build or set the `CHROME` environment variable to a local Chrome executable.

```sh
node tests/media.cjs
node tests/save-migration.cjs
node tests/languages.cjs
node tests/backpack.cjs
node tests/habits.cjs
node tests/lively-ui.cjs
node tests/lively-ui.cjs --webkit
node tests/work-ui.cjs
node tests/evening-ui.cjs
node tests/progress-ui.cjs
node tests/home-ui.cjs
node tests/seasons-ui.cjs
node tests/play.cjs
node tests/play.cjs --phone
node tests/play.cjs --webkit
node tests/phone-map.cjs
node tests/phone-map.cjs --webkit
node tests/phone-life.cjs
node tests/phone-study.cjs
node tests/phone-story.cjs ../outputs/HeartsInWarsawYear.html --all-pairs
node tests/music.cjs
node tools/build.cjs --phone
node tests/phone-serve.cjs
node tests/yearbook.cjs --browser
node tests/practice.cjs --browser
```

The media test decodes every image and recording offline. The work browser test loads a save from before jobs were added, checks retries and pay across reloads, and tries word lookup and review. The evening browser test plays seven consecutive days, checks next-day messages and restores, and tests both the final evening and an eighth date. Its screenshots go under `../.qa/hearts/phase1`. The progress test loads an older mid-recipe save, repeats the same-day definition test and checks word building, review, a paid shift, three story scenes, a neighbourhood project and the photo album. Its screenshots go under `../.qa/hearts/progress`. The apartment browser test continues an existing Phase 3 story and checks decorating, outfits, recipe shopping, mid-meal reloads, a partner dinner, interviews, extra pay, a zero-balance evening and phone layouts. Its screenshots go under `../.qa/hearts/home`. The story browser test plays a full year using game controls, including purchases, word lookup, review, wardrobe, reloading, switching characters, milestones and all three outcomes at the final ball. Its screenshots go under `../.qa/hearts/browser`.

The seasonal tests cover all 256 start and destination pairs, eight events, three ways to attend, two replies, early and late milestone checks, twelve mixed years and a Phase 4 dinner spanning spring and summer. The phone run uses an emulated 390 × 844 touch viewport. The album and practice tests include narrow displays, slow playback, isolated word lookup, hints, interrupted activities, first attempts and replay saves. The [language check](reviews/phase6-language.md) records the listening sample and corrected takes.

The WebKit tests require Playwright’s WebKit build. The phone checks use browser emulation. They include 11 map sizes per engine, 2,987 story layouts, 320 work and home layouts, 140 study and album checks, simulated keyboard and safe-area changes, rotation, audio and first-round saves. The phone launcher test uses loopback only. In both mobile engines it transferred about 356 KiB of compressed HTML and 1.4 MiB total for the initial screen in this build. Actual phone hardware, device interruptions and home network access are on the [Phase 7 schedule](reviews/next-phases.md).

## GitHub and the offline bundle

The source in `_source/Hearts` uses `media.json` to find each picture, voice and piece of music in `../../heart/media/`. Keep the checkout intact. Running `node tools/build.cjs` here recreates the single-file game. A local file with the same logical name in `art/`, `music/` or `voices/` overrides the released copy. The full standalone source ZIP includes those files directly, plus all original art sheets. The repository includes the seasonal and evening sheets and the illustration prompts. To repack either set in a clean checkout, the artwork tools create the local `art/` directory. No speech service is needed to build or play.

To refresh a local arcade checkout from this source, run `node tools/pages.cjs /path/to/p4b-play`. This builds the mobile edition, checks the content hashes, updates the game link in the lobby and its source template, and leaves older cached assets in place. It does not publish by itself. After serving the checkout locally, `node tests/pages.cjs http://127.0.0.1:58643/` tests the embedded game in Chromium and WebKit. You can also pass the deployed arcade URL.

The public build uses sprites for all pairs. The optional private edition uses matching WebP files from the local art folder. Run `node tools/build.cjs --local-art` or `node tools/build.cjs --phone --local-art` only where the local pack exists. Never deploy this folder. The Pages builder uses an isolated directory and excludes the private pack. Test a public phone page with `node tests/romance.cjs path/to/heart/index.html` or append `--local-art` when testing the illustrated phone page.

## Edit the game

- `romance.js` holds the date conditions and Polish dialogue. `romance-ui.js` handles scenes and album replay. Keep the saved choice indices stable. The optional `romance` field holds only a day and choice per person and scene. The year album keeps a copy of these references.

- `talk.js` holds the shuffled character conversations and personal dates. `pastimes.js` defines the activities, guest reactions, overnight invitations and late questions. `pastimes-ui.js`, `dawn.js` and `lively.css` display them and animate the day change. To cut just the six new illustrations from the new art sheet, use `node tools/apartment.cjs --night` with Sharp installed.

- `node tools/build.cjs --phone` writes `../outputs/HeartsInWarsawPhone/` with the page, its media and a Mac launcher. Keep those files together. For a local-only check run `node tools/phone.cjs --local`. `node tools/build.cjs` separately builds the standalone file. In that edition `media.js` reads the embedded recordings and pictures in chunks on demand.
- `phone.js` and `phone.css` handle the visible viewport, map and controls. `phone-story.css`, `phone-life.css` and `phone-study.css` cover scenes, daily activities, Polish and the album. `audio.js` handles the score, effects, and dialogue. See the [score notes](music/README.md) for audio preparation.


- `streets.js` holds label, footpath and bridge coordinates. Keep the saved `VENUES` order. `seasons.js` defines the calendar, seasonal art, outings, decisions and closing memories. `season-ui.js` and `seasons.css` render them.
- `yearbook.js` takes a compact snapshot of a finished story. `yearbook-ui.js` and `yearbook.css` handle the five album pages. `practice.js`, `practice-ui.js` and `practice.css` handle speaking and first-round checks.
- With Sharp installed, run `node tools/seasons.cjs` to repack the four city paintings and 18 seasonal backgrounds. The original grid stays in the source archive for older builds. The new game omits it. The built-in image generator used our title scene as a style reference for [spring](art-source/city-spring.txt), then kept the same geography for [summer](art-source/city-summer.txt), [autumn](art-source/city-autumn.txt) and [winter](art-source/city-winter.txt). The other sheets are [spring venues](art-source/scenes-spring.txt), [summer venues](art-source/scenes-summer.txt) and [autumn venues](art-source/scenes-autumn.txt).

- `cast.js`, `stories.js`, `pairs.js` and `extras.js` define the six main characters, 30 chapters, 15 shared stories, four outings and the endings.
- `city.js` contains the venues, daily Polish, products, neighbours, milestones and short dates. `engine.js` handles time, encounters, relationships, learning and save data. `year.js` handles the map, visits, shops and local dates.
- `work.js` defines the jobs, instructions, task selection and pay. `work-ui.js` displays the jobs, shifts and receipts. `wordbook.js` handles word lookup, saved vocabulary, word tiles and reply controls. Their styles are in `work.css`.
- `evening.js` defines the new messages, recipe and home visits. `evening-ui.js` and `evening.css` handle the kitchen, messages and morning notifications. `engine.js` combines the evening and daytime activities into a single diary entry.
- `paths.js` contains the weekly goals and lesson pairs. `learning.js` handles scheduling and recall, and `lessons-ui.js` renders the journal and activities. `letters.js` contains story data, voice notes, replies and follow-ups. `plans.js` chooses senders and saves the outcomes. `plans-ui.js` displays the evenings and album. Styles are in `year2.css`.
- `domestic.js` contains furniture, ingredients, dishes and visitor preferences. `flat.js` handles purchases, meal states and shared decisions. `career.js` handles applications and special orders. `flat-ui.js`, `career-ui.js` and `home.css` display the new activities.
- Dialogue uses Polish followed by a vertical bar and English. In a grammar tip, surround a Polish expression with square brackets. Add definitions to `words.txt` as `form(base) English gloss` or `form English gloss`. The build checks recorded words and tagged tips for missing definitions.
- Ready-to-use art and audio are in `art/` and `voices/`. Source illustrations and prompts are in `art-source/`. The built-in image generator used the P4B café anime as a design reference. To repack the illustration sheets, install Sharp and run `node tools/art.cjs`, `node tools/art.cjs --year`, `node tools/stock.cjs`, `node tools/kitchen.cjs`, `node tools/moments.cjs` and `node tools/apartment.cjs`. The apartment prompts are [living room](art-source/salon.txt), [furniture](art-source/furnishings.txt), [meals](art-source/dishes.txt) and [pantry and career items](art-source/pantry.txt). The story sheets and prompts are [Alex and Ola](art-source/vignettes-alex.txt), [Bruno and Kasia](art-source/vignettes-bruno.txt), [Leon and Maja](art-source/vignettes-leon.txt) and [neighbour projects](art-source/postcards.txt). The kitchen and recipe prompts are in [kitchen.txt](art-source/kitchen.txt) and [recipe.txt](art-source/recipe.txt).
- To record additional dialogue or vocabulary, set `P4B_TTS_URL` to the trusted service root from the Polish Story Videos guide on the private network. Run `python3 tools/record.py` for phrases and `python3 tools/dictionary_audio.py` for individual words. The tools use a local key and FFmpeg. The dictionary tool first checks for matching clips in the P4B audio library, configurable via `P4B_AUDIO_DIR`. Run `node tools/build.cjs --lines` to list phrases without contacting the voice service. Each recording is indexed by speaker and exact Polish text.

## Design references

The scheduling and event conditions draw on [Ren’Py Dating Sim Engine](https://github.com/renpy/dse). [Writing with Ink](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) informed the way choices branch and return to later shared scenes. The game has its own JavaScript runtime. Fraunces and Nunito are bundled under the SIL Open Font License. Their license files are in `fonts/`.

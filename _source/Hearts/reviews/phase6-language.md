# Polish language and voice check

**12 December 2026 · Editorial and audio QA. Fluent-speaker review and learner testing are pending.** An AI assistant reviewed text and sampled the recorded audio. It does not establish a CEFR level or show what a learner can do independently.

## What changed

- The friendship choice uses *Spędźmy ten wieczór jako przyjaciółki* when both characters are women. Other pairs use *przyjaciele*. The choice key stays the same. A check of all 30 ordered pairs returned the feminine form for six pairs and the masculine or mixed form for 24 pairs.
- Word lookup now distinguishes the two plural forms for friends. The glossary explains *dały* in *Twoje słowa dały mi odwagę*, *nimi* for seeds or books, *za dziesięć minut* for time from now and *po trzy złote* for a price per item.
- The seasonal dialogue keeps Kasia’s slow waltz connected to a snow globe. Maja’s iced tea scene has a source for the falling flakes. The Sunday promise can be remembered on any weekday.
- Each of the 211 speaker and line references in the season and conversation practice lists had a recording and definitions with word audio. This file check includes repeated references.

## Listening pass

The listening sample covered all eight seasonal introductions and eight longer clues, the 15 lines of the three conversation checks, all six milestone choices and the four proposal lines in each of the six player voices. It also included the three playable readings of *przyjaciółki*, selected career and household exchanges and 60 isolated words. The word sample included 20 of the smallest files and all 20 new forms from the conversation and friendship changes. Most of the older catalogue still needs a listening review.

Eight guide clips had dropped syllables, repetitions or pauses that obscured meaning. The listening pass included each replacement. The table gives the file under `voices/` and the first 12 hexadecimal digits of its SHA-256 digest so an editor can identify the exact take.

| Scene | Listen for | File | Digest | Take |
| --- | --- | --- | --- | --- |
| Garden | *mokra. Postaw je* | `0eda89cf1e2ae371.mp3` | `f0f5970b6785` | Four parts |
| Last tram | *musimy wyjść* | `437b07820d0d375d.mp3` | `08ed32758149` | Whole |
| Cinema | *dłużej* and *pieniądze za bilety* | `b0fce649e6c9d8e4.mp3` | `8a15dac880d5` | Two parts |
| Waltz | *już znam* and *ostatni obrót* | `e5abaec5f7ebcb46.mp3` | `d28c3200b2c9` | Three parts |
| Bakery | *obie są w środku* | `26f13c5d3c79f9de.mp3` | `91ceb4ed51f7` | Whole |
| Delayed train | *Możemy się spotkać* | `e9c4598cbf3676b7.mp3` | `302f76a00b75` | Whole |
| Private conversation | Pause after *innym* | `8540b74db8c5d47a.mp3` | `88acaa8f3624` | Whole |
| Private reply | A single *ale* | `e2a4a77715a895af.mp3` | `716e5473c0ad` | Whole |

### Recreating a take

The shipped MP3s are the source for an exact offline rebuild. The voice engine can vary between takes. All eight corrections used the Polish teaching voice `supertonic:pl-F2` at **0.85**. Use `node tools/build.cjs --lines` for the original Polish text and `tools/record.py` for the recording setup. Render candidates in a separate directory and listen before replacing a shipped file.

For a whole take, use the full line as written. For a multipart take, split at commas and full stops followed by whitespace, capitalise the first letter of each part and end each with a full stop. Record each part at the same speed. Decode to signed 16-bit little-endian mono PCM at 24 kHz. Trim each end with the following FFmpeg filter.

```text
silenceremove=start_periods=1:start_duration=0.01:start_threshold=-52dB:start_silence=0.10,areverse,silenceremove=start_periods=1:start_duration=0.01:start_threshold=-52dB:start_silence=0.12,areverse
```

Insert 2,000 silent samples between parts. Apply `loudnorm=I=-18:TP=-2:LRA=9` and encode the result as a 24 kHz mono MP3 at 56 kbps. Use the filename for the original full sentence, including its original punctuation in the hash input.

## Checklist for a fluent Polish reviewer

1. Play the three conversations under **Polish → Try three conversations** with translations hidden. Write down what you hear before reading each sentence. Flag any answer that would satisfy the goal but is scored as a miss.
2. Compare *obie bułki* with *każdą osobno*, *pół godziny później* with *wcześniej* and *nikomu nie powiem* with the reply that declines to listen. Check the word cards for the surface form, base form and meaning.
3. Try a friendship scene with two women and then with a mixed pair. Check first-person past forms such as Ola’s *wysiadłam* and Bruno’s *rozlałem*. Compare formal replies to Pani Zofia with informal invitations to a friend.
4. Replay the eight corrected clips at normal and slow speed. Check natural pauses, word stress and endings. Pay particular attention to the conditional in the cinema announcement and the difference between a proposal and an affirmative reply.
5. Check the shortest forms in isolation and in a sentence. *W* and *z* use their letter names in isolation. Listen for their connection to the next word in context.

For each issue record the scene, who is speaking, the intended meaning, what you heard, a suggested correction and the result of a second listen. Keep learner scores separate from this editorial review.

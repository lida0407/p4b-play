# Hearts in Warsaw · Original score

Three instrumental pieces were generated for this game in [Google Flow Music](https://www.flowmusic.app/) on 12 December 2026. Each brief asked for the notes D, E, F♯ and A as a recurring idea, with rests for dialogue. The titles below are the original export names.

| Recording | Scene | Direction given to the composer |
| --- | --- | --- |
| [Morning Tram](city.mp3) | Character selection, streets, shops, shifts, everyday meetings | A light morning in Warsaw. Felt piano, nylon guitar, pizzicato bass, quiet brushes and a little clarinet in 4/4. |
| [Two Cups at Home](home.mp3) | Apartment and evenings | Electric piano, damped guitar and a slow bossa nova sway. The first of the two exports has the gentler changes in level. |
| [Lanterns on the Vistula](date.mp3) | Dates, promises, rehearsal, ball and endings | A shy Polish waltz for piano, solo cello and nylon guitar. |

The full-size exports are separate from the game build. The three files in this folder are the in-game versions. The build includes these directly. To prepare them again from the original exports, put the three named MP3s in one folder and run `python3 tools/music.py /path/to/exports` from `Hearts` with FFmpeg available.

The preparation tool matches loudness to a target of −19 LUFS and encodes 24 kHz stereo. The player decodes a piece on demand, remembers its position while the page is open and fades it into the next cue. A Polish word, a voice note or a line of dialogue reduces the music to 12 percent of its chosen gain. Closing a word or finishing a line brings the music back. **Settings → Track** lets players stay with any one piece. **Background music** and **Sound effects** are independent of Polish playback.

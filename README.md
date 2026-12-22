# Kotoba — Learn Japanese, one character at a time

A calm, interactive Japanese-study site that runs entirely in your browser. No build step, no package install, no internet connection needed at runtime.

## What's inside

- **Hiragana & Katakana charts** — all 46 basic sounds plus voiced and contracted sounds (104 cells per script). Each character opens a **Trace & write** pad with:
  - the stroke order numbered on a ghost outline,
  - a **Watch strokes** animation that draws every stroke in the correct direction,
  - a numbered **How to write** list describing where each stroke starts, which way it goes and where it finishes.
- **Trace & Write** — Previous and Next follow all 104 entries per script, including combined sounds.
  Each pen lift checks order, direction, placement, length and shape against the stroke paths. Accepted strokes turn green. Retry a missed stroke, undo one, or clear the pad. **No guides** hides the stroke outline, numbers and instructions while keeping the grid visible and checks active. The browser remembers your choice. This is an approximate practice aid; natural handwriting can differ from the model.
- **Kanji explorer** — 2,383 searchable characters, including 2,136 Jōyō kanji. Filter by group, Jōyō status or progress. Use **Practise this set** for up to 20 flashcards. Open a character to mark it learned.
- **Timed mock exams** — 80 Japanese questions per level. N5, N4 and N3 have separate vocabulary, grammar/reading and listening periods. N2 and N1 combine all written tasks. The timer continues after leaving the page. Each section locks at submission or timeout; start the next when ready. Listening clips play once per question. Results show raw points and a review with scripts. These shorter original papers use [JLPT section times](https://info.jees-jlpt.jp/myjlpt/precautions.html); the number of tasks, listening pace and scoring differ from certification exams.
- **115 chapters** — 23 per level from N5 through N1. Each chapter includes a scored quiz with explanations and a retry option. There are 475 quiz questions and 58 interactive sentence exercises.
- **Vocabulary** — 7,808 entries. On each level page, expand the word list above the lessons to search by spelling, reading or meaning. Practise in sets of up to 20 cards. The list remembers the last set you opened. Entries show selected senses and one reading; long vowels can appear as repeated letters or as macrons.
- **Five untimed reviews** — open a review from its level page. Answer 10 questions each on grammar, kanji, vocabulary, reading and listening. Answers save in this browser as you go. Submit all 50 for a score and chapter links. Retaking replaces the attempt. These course reviews use raw points, without official JLPT scoring or timing.
- **Flashcards** — hiragana and katakana each have Basic (46), Dakuon & Handakuon (25), Yōon (33) and Full set (104) decks. There are also kanji, vocabulary and mixed decks by level. Cards use playing-card proportions (5 : 7):
  1. Read the Japanese prompt on the front.
  2. Type the romaji or English meaning and press **Enter** (or **Check answer**).
  3. The card flips over to show the answer, readings, romaji and an example. **It waits for you** — press **Enter** again or click **Next card** when you're ready.
  4. A missed card is shuffled back into the remaining deck at a random spot, so it reappears before the round ends.

Progress (completed lessons) is saved in your browser's `localStorage` under `kotoba.progress.v1`.

## Run it locally

You have three options — pick whichever is easiest.

### 1. Double-click `start-local.bat` (Windows, recommended)

It finds Python (`py -3`, `python` or `python3`) and starts a tiny local web server, then opens <http://localhost:8080/> in your default browser. Leave the small console window open while you study; close it (or press `Ctrl+C`) when you're done.

If Python isn't installed, the launcher opens `index.html` directly instead, and the site still works.

### Phone access on Windows

Double-click `start-phone.bat` while connected to trusted private Wi-Fi.
Open the printed HTTP address on a phone connected to the same network.
Keep the window open and press Ctrl+C to stop sharing. This serves the project
folder to other devices on that network. If prompted, allow Python on private
networks only. Progress is separate for each browser and address.

### 2. From a terminal

```powershell
python serve.py            # http://localhost:8080/ (opens your browser)
python serve.py 8123       # start from a different port
python serve.py --no-open  # don't open the browser automatically
```

If port 8080 is busy, the script automatically tries the next free port and prints the address to use.

### 3. Open `index.html` directly

Double-click `index.html` — the whole site is static, so it works straight from disk with no server at all.

### Why prefer the local server?

Serving over `http://localhost` gives every browser full access to local storage, the Web Speech voice list and other niceties. The site makes **no external network requests**: fonts, scripts, styles and stroke data are all stored in this folder.

## Project layout

```
index.html                  App shell and script loading
serve.py                    Zero-dependency local web server (Python 3)
start-local.bat             Windows double-click launcher for serve.py
css/
  fonts.css                 Self-hosted @font-face rules and course glyphs
  styles.css                All site styles (responsive, reduced-motion aware)
js/
  data-kana.js              Hiragana & katakana cells: romaji, notes, examples
  data-strokes.js           Kana stroke paths, order and written directions
  data-kanji.js             88 curated kanji: readings, meanings, examples
  kanji-library.js          Extended dictionary and estimated study groups
  mock-paper.js             Written mock tasks and question assembly
  mock-listening.js         Listening prompts, answers and scripts
  mock.js                   Timed sessions, answer sheets and results
  data-vocab.js             60 vocabulary words across N5–N1
  data-levels.js            JLPT level metadata
  data-lessons-n5n4.js      Lessons for N5 and N4
  data-lessons-n3n2.js      Lessons for N3 and N2
  data-lessons-n1.js        Lessons for N1
  course.js                 Chapter order, guided practice, quizzes and exams
  word-bank.js              Additional vocabulary and study group estimates
  passages.js               Reading passages and listening scripts
  decks.js                  Builds flashcard decks from the data
  app.js                    Router, views, trace pad, flashcards, progress
assets/
  audio/                    Local word and sentence recordings
  fonts/                    Self-hosted WOFF2 font subsets + OFL.txt licence
```

## How to use it

- **New to Japanese?** Start at [Hiragana](#/kana/hiragana), pick a character, press **Watch strokes**, then trace along on the pad.
- **Following a JLPT path?** The **N5** and **N1** buttons in the header jump straight to those levels; N4, N3 and N2 live on the home page level grid.
- **Testing yourself?** Open **Flashcards**, pick a deck, and type your answers. Press `/` anywhere in a card session to jump back to the answer box.
- **Choosing a character?** Hover over the Chart tab or tap it on a phone, then choose a group and a character.
- **Hearing a character or word?** Core recordings and mock audio are local MP3s. Additional dictionary readings use your device’s Japanese speech voice. Install a Japanese voice for offline pronunciation.

## Notes

- The [JLPT FAQ](https://www.jlpt.jp/e/faq/index.html) explains why current official kanji lists are unavailable. The study groups are estimates: N5 79, N4 166, N3 367, N2 367, N1 1,232 and 172 additional Jōyō kanji. Counts are per group, not cumulative.
- If a clip cannot be played, the browser can fall back to Japanese speech synthesis.
- Built for current Chrome, Edge, Firefox and Safari. Layout, container-query typography and motion respect `prefers-reduced-motion`.

## Credits & licences

- **Vocabulary** — `js/word-bank.js` adapts [Jonathan Waller’s lists](https://www.tanos.co.uk/jlpt/) via [Yomitan JLPT vocabulary](https://github.com/stephenmk/yomitan-jlpt-vocab) © Stephen Kraus 2021–2025 and JMdict © [EDRDG](https://www.edrdg.org/edrdg/licence.html) via [JMdict Simplified](https://github.com/scriptin/jmdict-simplified). Selected readings and meanings, deduplicated spellings, generated romaji and edited beginner glosses and group assignments. Distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

- **Dictionary** — `js/kanji-library.js` contains adapted KANJIDIC and JMdict data, © [Electronic Dictionary Research and Development Group](https://www.edrdg.org/edrdg/licence.html), distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Sources: [kanji-data](https://github.com/davidluzgouveia/kanji-data), including [Jonathan Waller’s JLPT estimates](https://www.tanos.co.uk/jlpt/), and [JMdict Simplified](https://github.com/scriptin/jmdict-simplified). The subset combines study groups, readings, stroke counts, English glosses, automatically selected example words and generated romaji. Nine rare characters have no example.

- **Pronunciation** — Japanese speech clips in `assets/audio/` were generated with Google Translate text-to-speech. Hiragana and katakana share recordings.

- **Stroke data** — stroke paths, stroke numbers and derived per-stroke directions in `js/data-strokes.js` come from [KanjiVG](https://kanjivg.tagaini.net/), © Ulrich Apel and contributors, licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The derived data file is released under the same licence.
- **Fonts** — the self-hosted WOFF2 subsets in `assets/fonts/` (DM Sans, Fraunces and Japanese families) are distributed under the SIL Open Font License 1.1; see `assets/fonts/OFL.txt`.
- Everything else (layout, lesson content, code) is original to this project.

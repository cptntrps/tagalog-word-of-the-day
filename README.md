# Tagalog Word of the Day

A resting screen for a wall panel, tablet, or spare monitor: one Tagalog word a day, plus a
Tagalog **word clock** that spells the time the way Filipinos actually say it.

Two static files. No build step, no API, no keys, no network calls, no tracking. Open
`index.html` and it works — including with the internet down.

![two views: the word of the day, and the word clock](#)

## The two views

**Word of the day.** A word, its stress-marked form, how it sounds to an English ear, what it
means, its syllables, and a sentence using it.

```
KILIG                          MEANS · NOUN
kí-lig                         the giddy shiver of romantic
                               delight — thrill that makes
                               you squirm
SYLLABLES                      IN USE
ki  lig                        Kinilig ako sa sulat niya.
sounds like KEE-lig            Their letter gave me that giddy thrill.
```

**Word clock.** A 13×13 letter grid that lights the current time as a spoken Tagalog phrase:

```
ngayon ay alas dos y medya ng hapon
half past two in the afternoon
```

## Why it is built this way

**Stress is marked, because in Tagalog stress carries meaning.** `búhay` is "life"; `buháy` is
"alive". A learner given only the spelling learns the wrong word. So the big line is the word
and the red line under it is the stress-marked form — and in the syllable strip, the stressed
syllable is the one with a rule over it.

**The clock uses the Spanish-derived system, not a literal translation of numbers.** Filipinos
tell the time with `alas dos`, `y medya`, `menos kinse`. Two consequences drive the whole grid
layout:

1. **Past the half hour the phrase counts down to the next hour.** 2:45 is `alas tres menos
   kinse` — "three o'clock minus fifteen". So the lit hour is often the *next* hour, while the
   daypart still comes from the real one: 14:40 is `alas tres menos beynte ng hapon`.
2. **Reading order is the design.** A word clock is only legible if every lit token reads
   left-to-right, top-to-bottom in the order it is spoken. That constraint dictates the row
   order (`NGAYON AY` → hours → `Y`/`MENOS` → minute numerals → `EN PUNTO` → `NG` + daypart)
   and forces `SINGKO` and `DIYES` to appear **twice** — once among the hours, once among the
   minutes. A duplicated letter run is cheap; a phrase that reads backwards is not.

**Five dayparts, not AM/PM.** `madaling araw` (small hours), `umaga`, `tanghali`, `hapon`,
`gabi` — that is how the day is actually divided.

**The word rotates by local calendar date**, not by `Date.now() / 86400000` — the latter is UTC
and would flip the word mid-evening for most of the world.

## Adding words

Everything lives in `words.js`; the layout never needs touching.

```js
{ tl: "kilig", stress: "kí-lig", sound: "KEE-lig", pos: "noun",
  meaning: "the giddy shiver of romantic delight — thrill that makes you squirm",
  syl: [["ki","kee"],["lig","lig"]], stressIdx: 0,
  ex: ["Kinilig ako sa sulat niya.", "Their letter gave me that giddy thrill."] },
```

`stress` uses the acute accent on the stressed vowel (and a grave for a final glottal stop, as
in `tiwalà`). `stressIdx` says which syllable carries it. The hero line auto-fits by
measurement, so a long word shrinks instead of overflowing.

**Date pins** claim a word for one specific date, overriding the rotation for that day only,
without shifting the rotation either side of it. Two Philippine observances ship as examples:

```js
window.TAGALOG_PINS = {
  "2026-08-19": { tl: "wika", ... },    // Araw ng Wikang Pambansa
};
```

## Tests

```
node tests/test_tagalog.js
```

Node's built-in `assert` and `vm`. No dependencies, no test framework. It loads the *real*
`words.js` and the *real* logic blocks out of `index.html` and runs them in a sandbox, so it
fails if either the data or the logic drifts.

It checks the things that are not verifiable by eye:

- every bank and pin entry is shape-complete, its syllables spell the word, and its
  stress-marked form agrees with its syllable split
- a pinned date renders its pinned word, and the days either side are untouched
- every clock token's cells actually spell that token in the letter grid
- **for all 288 five-minute steps of the day**, the lit cells read strictly left-to-right and
  top-to-bottom, and the spoken line matches the lit tokens one-for-one

Changes to the published `main` branch arrive through a protected pull request. The release
path runs this test and verifies the merged remote commit before reporting success. Its durable
workflow also resumes after a worker restart instead of requiring a manual repository lease.

## Display notes

The design is authored at exactly 1280×800 and every size in it is absolute, so the page never
reflows — it **scales** to whatever viewport it is handed and centres the letterbox. It also
requests fullscreen on the first tap, and remembers your light/dark and word/clock choice
across restarts, because a resting screen that forgets its mode overnight is a bug.

The clock reads the *viewer's* local time.

## Corrections welcome

The word list and the stress marks were written by a non-native speaker with reference to
standard dictionary practice. If a stress mark, gloss, or example sentence is wrong or reads
unnaturally, please open an issue — that is the most useful contribution this repo can get.

## Licence

MIT.

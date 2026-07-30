/* Behavioral tests for the Tagalog word-of-the-day resting screen.
 *
 * Loads the REAL words.js bank and the REAL logic blocks out of tagalog/index.html and runs
 * them in a vm sandbox (same approach as test_korean_pin.js / test_liveness_render.js: the
 * app's OWN trusted script text, isolated from this process — never fetched or user-supplied),
 * so a test fails if either the DATA or the LOGIC drifts.
 *
 * PART A — rotation + date pins (the korean/ invariants, plus bank-shape and stress checks
 * the Latin-script layout adds):
 *   A1. A pinned local date renders its pinned word, not the rotation word.
 *   A2. Days either side of a pin are UNCHANGED — a pin must not shift the rotation.
 *   A3. Every entry (bank AND pin) is shape-complete for the fields the renderer reads,
 *       because a half-filled entry renders blank panels rather than failing.
 *   A4. Pin keys are local-calendar YYYY-MM-DD, and localISO agrees with them.
 *   A5. Dedupe keys are namespaced, so a pin day and a rotation day can never collide in
 *       the renderer's lastWordKey short-circuit.
 *   A6. stressIdx indexes a real syllable, and the accented `stress` line has the same
 *       syllable count as `syl` — the two are the same claim rendered twice, and a
 *       disagreement means one of them is wrong.
 *   A7. No word is long enough to hit fitHero's 56px floor.
 *
 * PART B — the word clock. Reading order is the whole design of a word clock, and it is not
 * verifiable by eye across 288 five-minute steps, so it is verified here:
 *   B1. The grid is a full rectangle and every CELLS span is inside it.
 *   B2. Every token's cells spell the token — no drift between the letter grid and the map.
 *   B3. For all 288 five-minute steps of the day: every key resolves to real cells, and the
 *       lit cells are STRICTLY INCREASING in reading order (left-to-right, top-to-bottom).
 *   B4. The spoken Tagalog line matches the lit tokens 1:1, in order.
 *   B5. Past :30 the spoken hour is the NEXT hour (alas tres menos kinse = 2:45) while the
 *       daypart still comes from the ACTUAL hour.
 */

const fs = require("fs");
const path = require("path");
const assert = require("assert");
const vm = require("vm");

// The app ships in two layouts and this file is byte-identical in both, so resolve rather
// than hardcode: inside the portal repo the app sits in a `tagalog/` subdirectory next to
// its siblings; in the standalone public repo it IS the repo root. Anything else is a loud
// failure — a test that silently cannot find its subject proves nothing.
const APP = [
  path.join(__dirname, "..", "tagalog"),
  path.join(__dirname, ".."),
].find((d) => fs.existsSync(path.join(d, "words.js")));
assert.ok(APP, "cannot locate the app directory (no words.js in ../tagalog or ..)");

const wordsSrc = fs.readFileSync(path.join(APP, "words.js"), "utf8");
const html = fs.readFileSync(path.join(APP, "index.html"), "utf8");

// --- slice the two logic blocks out of the page -------------------------------
function slice(startAnchor, endAnchor) {
  const start = html.indexOf(startAnchor);
  const end = html.indexOf(endAnchor);
  assert.ok(start !== -1 && end !== -1 && end > start,
    `could not slice [${startAnchor} .. ${endAnchor}] out of index.html — anchors moved`);
  return html.slice(start, end);
}
const clockSrc = slice("const ROWS = [", "const cellEls = {}");
const selectionSrc = slice("const WORDS = Array.isArray", "function fitHero");

const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(wordsSrc, sandbox, { filename: "tagalog/words.js" });
vm.runInContext(
  clockSrc + selectionSrc +
  "\n; globalThis.__api = { wordFor, localISO, WORDS, PINS, ROWS, CELLS, HOURS, MINUTES, daypart, clockPhrase };\n",
  sandbox, { filename: "tagalog/index.html:logic" },
);
// inside a contextified sandbox, `globalThis` IS the sandbox — so __api lands here.
const { wordFor, localISO, WORDS, PINS, ROWS, CELLS, HOURS, MINUTES, daypart, clockPhrase } = sandbox.__api;
assert.strictEqual(typeof wordFor, "function", "wordFor() not exposed");
assert.strictEqual(typeof clockPhrase, "function", "clockPhrase() not exposed");

/* ═══ PART A — rotation + pins ══════════════════════════════════════════════ */

const ROTATION_SIZE = WORDS.length;
const PIN_DATES = Object.keys(PINS);
assert.ok(ROTATION_SIZE > 0, "word bank is empty");
assert.ok(PIN_DATES.length > 0, "no pins defined — the pin tests would prove nothing");

const at = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);   // LOCAL date, matching the renderer
};
const shift = (iso, days) => {
  const d = at(iso);
  d.setDate(d.getDate() + days);
  return d;
};
// The rotation word a date WOULD get if pins did not exist.
const rotationWordAt = (d) => {
  const days = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return WORDS[((days % ROTATION_SIZE) + ROTATION_SIZE) % ROTATION_SIZE];
};

// A3/A6/A7 — shape, stress agreement and length, over the bank AND the pins alike
const MAX_HERO_CHARS = 16;   // fitHero's 56px floor at the design's hero cell width
function checkShape(w, label) {
  for (const f of ["tl", "stress", "sound", "pos", "meaning"]) {
    assert.ok(typeof w[f] === "string" && w[f].length, `${label} missing/empty field: ${f}`);
  }
  assert.ok(Array.isArray(w.syl) && w.syl.length, `${label} has no syllable breakdown`);
  for (const s of w.syl) {
    assert.ok(Array.isArray(s) && s.length === 2 && s.every(x => typeof x === "string" && x.length),
      `${label} has a malformed syllable pair: ${JSON.stringify(s)}`);
  }
  assert.ok(Array.isArray(w.ex) && w.ex.length === 2 && w.ex.every(x => typeof x === "string" && x.length),
    `${label} needs an [tagalog, english] example pair`);

  // A6 — stressIdx points at a real syllable, and both renderings agree on the count
  assert.ok(Number.isInteger(w.stressIdx) && w.stressIdx >= 0 && w.stressIdx < w.syl.length,
    `${label} stressIdx ${w.stressIdx} is not an index into its ${w.syl.length} syllables`);
  const stressSyls = w.stress.split("-").length;
  assert.strictEqual(stressSyls, w.syl.length,
    `${label} stress "${w.stress}" has ${stressSyls} syllables but syl[] has ${w.syl.length}`);
  // the accent must actually be present — an unmarked stress line teaches the wrong word
  assert.match(w.stress, /[áéíóúàèìòù]/,
    `${label} stress "${w.stress}" carries no accent mark`);

  // A7 — long enough to hit the autofit floor means the design breaks, not the word
  assert.ok(w.tl.length <= MAX_HERO_CHARS,
    `${label} "${w.tl}" is ${w.tl.length} chars — past the ${MAX_HERO_CHARS}-char hero budget`);

  // the syllables must spell the word (ignoring the hyphen in a reduplicated form)
  const joined = w.syl.map(([s]) => s).join("");
  assert.strictEqual(joined, w.tl.replace(/-/g, ""),
    `${label} syllables "${joined}" do not spell "${w.tl}"`);
}

WORDS.forEach((w, i) => checkShape(w, `bank[${i}] (${w.tl})`));

for (const iso of PIN_DATES) {
  const pinned = PINS[iso];

  // A4 — key format + localISO agreement
  assert.match(iso, /^\d{4}-\d{2}-\d{2}$/, `pin key ${iso} is not YYYY-MM-DD`);
  assert.strictEqual(localISO(at(iso)), iso, `localISO disagrees with pin key ${iso}`);

  checkShape(pinned, `pin ${iso}`);

  // A1 — the pin claims its day
  const [key, got] = wordFor(at(iso));
  assert.strictEqual(got, pinned, `pin ${iso} did not win its own date`);

  // A5 — namespaced dedupe key
  assert.strictEqual(key, "pin:" + iso, `pin ${iso} dedupe key not namespaced: ${key}`);

  // A2 — neighbours untouched
  for (const delta of [-1, 1]) {
    const d = shift(iso, delta);
    const nIso = localISO(d);
    if (PINS[nIso]) continue;               // adjacent pins are allowed; skip the comparison
    const [nKey, nGot] = wordFor(d);
    assert.strictEqual(nGot, rotationWordAt(d),
      `pin ${iso} shifted the rotation on ${nIso}`);
    assert.match(nKey, /^day:\d+$/, `rotation dedupe key not namespaced on ${nIso}: ${nKey}`);
  }
}

/* ═══ PART B — the word clock ══════════════════════════════════════════════ */

const NROWS = ROWS.length;
const NCOLS = ROWS[0].length;

// B1 — full rectangle, single letters, every span inside it
ROWS.forEach((row, r) => {
  assert.strictEqual(row.length, NCOLS, `grid row ${r + 1} has ${row.length} cells, expected ${NCOLS}`);
  row.forEach((ch, c) => assert.match(ch, /^[A-Z]$/, `grid r${r + 1}c${c + 1} is not a single capital: ${ch}`));
});

const cellIndex = (id) => {
  const m = /^r(\d+)c(\d+)$/.exec(id);
  assert.ok(m, `malformed cell id: ${id}`);
  const r = Number(m[1]), c = Number(m[2]);
  assert.ok(r >= 1 && r <= NROWS && c >= 1 && c <= NCOLS, `cell ${id} is outside the grid`);
  return (r - 1) * NCOLS + (c - 1);
};
const cellLetter = (id) => {
  const m = /^r(\d+)c(\d+)$/.exec(id);
  return ROWS[Number(m[1]) - 1][Number(m[2]) - 1];
};

// B2 — every token's cells spell the token (the _H/_M suffix is the hour/minute copy)
for (const [key, ids] of Object.entries(CELLS)) {
  assert.ok(Array.isArray(ids) && ids.length, `CELLS.${key} is empty`);
  const spelled = ids.map(cellLetter).join("");
  const expected = key.replace(/_[HM]$/, "");
  assert.strictEqual(spelled, expected,
    `CELLS.${key} lights "${spelled}" but the token is "${expected}"`);
  // a token must be one contiguous left-to-right run, or it does not read as a word
  const idx = ids.map(cellIndex);
  idx.forEach((n, i) => {
    if (i) assert.strictEqual(n, idx[i - 1] + 1, `CELLS.${key} is not a contiguous run`);
  });
}

// B3/B4/B5 — every five-minute step of the day
let steps = 0;
for (let h = 0; h < 24; h++) {
  for (let m = 0; m < 60; m += 5) {
    steps++;
    const label = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    const { keys, tl, en } = clockPhrase(h, m);

    // B3 — resolvable + strictly increasing in reading order
    const flat = [];
    for (const k of keys) {
      assert.ok(CELLS[k], `${label}: key ${k} has no cells`);
      CELLS[k].forEach(id => flat.push(cellIndex(id)));
    }
    flat.forEach((n, i) => {
      if (i) assert.ok(n > flat[i - 1],
        `${label}: phrase reads backwards — "${tl}" (${keys.join(" ")}) at position ${i}`);
    });

    // B4 — the spoken line matches the lit tokens 1:1, in order
    const spoken = tl.split(" ");
    assert.strictEqual(spoken.length, keys.length,
      `${label}: "${tl}" has ${spoken.length} words but ${keys.length} lit tokens`);
    keys.forEach((k, i) => assert.strictEqual(k.replace(/_[HM]$/, ""), spoken[i].toUpperCase(),
      `${label}: token ${k} does not match spoken word "${spoken[i]}"`));

    // B5 — hour borrowing past :30, daypart from the ACTUAL hour
    const step = Math.floor(m / 5) * 5;
    const spokenH = MINUTES[step].next ? (h + 1) % 24 : h;
    assert.strictEqual(keys[3], HOURS[spokenH % 12][0],
      `${label}: expected hour token ${HOURS[spokenH % 12][0]}, got ${keys[3]}`);
    assert.strictEqual(keys[2], (spokenH % 12) === 1 ? "ALA" : "ALAS",
      `${label}: wrong ala/alas form for hour ${spokenH}`);
    const dp = daypart(h);
    assert.deepStrictEqual(keys.slice(-dp.keys.length), dp.keys,
      `${label}: daypart should follow the actual hour ${h}, got ${keys.slice(-dp.keys.length)}`);
    assert.ok(en.endsWith(dp.en), `${label}: english gloss "${en}" lost its daypart`);
  }
}
assert.strictEqual(steps, 288, `expected 288 five-minute steps, walked ${steps}`);

console.log(`tagalog: ${ROTATION_SIZE} bank words, ${PIN_DATES.length} pins, ` +
            `${NROWS}x${NCOLS} clock grid, ${steps} clock steps — all hold`);

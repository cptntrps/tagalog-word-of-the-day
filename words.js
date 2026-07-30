// Tagalog Word of the Day — word bank.
//
// Sibling of korean/words.js and deliberately NOT a shared engine: two apps is the
// reference stage, and the Korean screen is a live kiosk whose pin test slices its own
// index.html. A third language earns the extraction; until then the duplication is honest.
//
// Tagalog is Latin-script, so the Korean shape (Hangul hero + romanization) collapses —
// the hero and the romanization would be the same string. What replaces the romanization
// is the STRESS-MARKED form, because Tagalog stress is meaning-bearing in a way English
// speakers systematically miss: búhay is "life", buháy is "alive"; the accent IS the word.
// So the fields carry a different pair than Korean does:
//   tl        the word as written, the hero line (rendered uppercase, sized to fit)
//   stress    syllabified + acute-accented form — the red hero-second-line. Standard
//             dictionary practice: the acute marks the stressed vowel, a grave on a final
//             vowel marks stress + a glottal stop (tiwalà).
//   sound     how it sounds to an English ear, stressed syllable in CAPS — the same
//             "what RR doesn't tell you" role the Korean `sound` field plays
//   pos       part of speech, shown after "Means · "
//   meaning   the definition line
//   syl       per-syllable [syllable, english-ish sound] — the "Syllables" block
//   stressIdx which syl index carries the stress; that syllable gets the accent rule
//   ex        [tagalog, english] — the "In use" block
//
// Rotation is deterministic by date (see index.html): no API, no tokens, no network.
// Index 0 is kilig — the Tagalog counterpart to the Korean bank's 설레다, and the word
// most often cited as untranslatable, so day one lands on the signature entry.
//
// The hero line auto-fits (see fitHero in index.html), so a long word shrinks rather than
// overflowing — but the design breathes best at 5–9 characters.

window.TAGALOG_WORDS = [
  { tl: "kilig", stress: "kí-lig", sound: "KEE-lig", pos: "noun",
    meaning: "the giddy shiver of romantic delight — thrill that makes you squirm",
    syl: [["ki","kee"],["lig","lig"]], stressIdx: 0,
    ex: ["Kinilig ako sa sulat niya.", "Their letter gave me that giddy thrill."] },

  { tl: "gigil", stress: "gi-gíl", sound: "gee-GHEEL", pos: "noun",
    meaning: "the trembling urge to squeeze something unbearably cute — or to clench your teeth",
    syl: [["gi","gee"],["gil","gheel"]], stressIdx: 1,
    ex: ["Nanggigigil ako sa sanggol.", "The baby is so cute I can hardly stand it."] },

  { tl: "tampo", stress: "tam-pó", sound: "tahm-POH", pos: "noun",
    meaning: "affectionate sulking — withdrawing warmth and waiting to be coaxed back",
    syl: [["tam","tahm"],["po","poh"]], stressIdx: 1,
    ex: ["May tampo siya sa akin.", "They are sulking at me."] },

  { tl: "lambing", stress: "lam-bíng", sound: "lahm-BEENG", pos: "noun",
    meaning: "coaxing tenderness; sweetness offered to soften someone",
    syl: [["lam","lahm"],["bing","beeng"]], stressIdx: 1,
    ex: ["Ang lambing ng bata sa nanay niya.", "The child's tenderness toward their mother."] },

  { tl: "bayanihan", stress: "ba-ya-ní-han", sound: "bah-yah-NEE-hahn", pos: "noun",
    meaning: "neighbours carrying a whole house together — communal effort freely given",
    syl: [["ba","bah"],["ya","yah"],["ni","nee"],["han","hahn"]], stressIdx: 2,
    ex: ["Nabuo ang gusali sa bayanihan.", "The building rose through communal effort."] },

  { tl: "pakikisama", stress: "pa-ki-ki-sá-ma", sound: "pah-kee-kee-SAH-mah", pos: "noun",
    meaning: "getting along — yielding a little so the group stays whole",
    syl: [["pa","pah"],["ki","kee"],["ki","kee"],["sa","sah"],["ma","mah"]], stressIdx: 3,
    ex: ["Mahalaga ang pakikisama sa trabaho.", "Getting along matters at work."] },

  { tl: "loob", stress: "lo-ób", sound: "loh-OHB", pos: "noun",
    meaning: "the inside — where will, feeling and character actually live",
    syl: [["lo","loh"],["ob","ohb"]], stressIdx: 1,
    ex: ["Tumibay ang loob ko.", "My resolve grew firm."] },

  { tl: "malasakit", stress: "ma-la-sá-kit", sound: "mah-lah-SAH-keet", pos: "noun",
    meaning: "caring that costs you something — concern that acts, not just feels",
    syl: [["ma","mah"],["la","lah"],["sa","sah"],["kit","keet"]], stressIdx: 2,
    ex: ["May malasakit siya sa kapwa.", "They genuinely care for other people."] },

  { tl: "hinahon", stress: "hi-ná-hon", sound: "hee-NAH-hohn", pos: "noun",
    meaning: "composure — the calm that holds when everything gets loud",
    syl: [["hi","hee"],["na","nah"],["hon","hohn"]], stressIdx: 1,
    ex: ["Kailangan ng hinahon sa gitna ng away.", "A quarrel calls for composure."] },

  { tl: "tiwala", stress: "ti-wa-là", sound: "tee-wah-LAH", pos: "noun",
    meaning: "trust placed in someone, and the ease that comes with it",
    syl: [["ti","tee"],["wa","wah"],["la","lah"]], stressIdx: 2,
    ex: ["May tiwala ako sa iyo.", "I trust you."] },

  { tl: "saya", stress: "sá-ya", sound: "SAH-yah", pos: "noun",
    meaning: "gladness — the light, uncomplicated kind of joy",
    syl: [["sa","sah"],["ya","yah"]], stressIdx: 0,
    ex: ["Puno ng saya ang bahay.", "The house is full of gladness."] },

  { tl: "liwanag", stress: "li-wá-nag", sound: "lee-WAH-nahg", pos: "noun",
    meaning: "light — and the clarity that arrives when something finally makes sense",
    syl: [["li","lee"],["wa","wah"],["nag","nahg"]], stressIdx: 1,
    ex: ["Pumasok ang liwanag sa bintana.", "Light came in through the window."] },

  { tl: "panahon", stress: "pa-na-hón", sound: "pah-nah-HOHN", pos: "noun",
    meaning: "time, season and weather — all three in one word",
    syl: [["pa","pah"],["na","nah"],["hon","hohn"]], stressIdx: 2,
    ex: ["Maganda ang panahon ngayon.", "The weather is lovely today."] },

  { tl: "hiraya", stress: "hi-rá-ya", sound: "hee-RAH-yah", pos: "noun",
    meaning: "imagination — a wish held clearly enough to come true",
    syl: [["hi","hee"],["ra","rah"],["ya","yah"]], stressIdx: 1,
    ex: ["Hiraya manawari, matupad ang pangarap.", "May the wish be granted."] },

  { tl: "sinta", stress: "sin-tá", sound: "seen-TAH", pos: "noun",
    meaning: "beloved — the old, poetic word for the one you love",
    syl: [["sin","seen"],["ta","tah"]], stressIdx: 1,
    ex: ["Paalam, aking sinta.", "Farewell, my beloved."] },

  { tl: "haplos", stress: "hap-lós", sound: "hahp-LOHS", pos: "noun",
    meaning: "a light stroke of the hand — a caress meant to soothe",
    syl: [["hap","hahp"],["los","lohs"]], stressIdx: 1,
    ex: ["Nakakapawi ng sakit ang haplos.", "A gentle touch eases the pain."] },

  { tl: "alab", stress: "á-lab", sound: "AH-lahb", pos: "noun",
    meaning: "blaze — the burning of passion or conviction",
    syl: [["a","ah"],["lab","lahb"]], stressIdx: 0,
    ex: ["Alab ng damdamin ang nagtulak sa kanya.", "Burning feeling drove them on."] },

  { tl: "dalisay", stress: "da-li-sáy", sound: "dah-lee-SIGH", pos: "adjective",
    meaning: "pure; unmixed with anything else",
    syl: [["da","dah"],["li","lee"],["say","sigh"]], stressIdx: 2,
    ex: ["Dalisay ang tubig sa bukal.", "The spring water is pure."] },

  { tl: "tahimik", stress: "ta-hí-mik", sound: "tah-HEE-meek", pos: "adjective",
    meaning: "quiet, still — of a room, a night, or a person",
    syl: [["ta","tah"],["hi","hee"],["mik","meek"]], stressIdx: 1,
    ex: ["Tahimik ang gabi.", "The night is quiet."] },

  { tl: "paghihintay", stress: "pag-hi-hin-táy", sound: "pahg-hee-heen-TIE", pos: "noun",
    meaning: "the waiting itself — time held open for someone",
    syl: [["pag","pahg"],["hi","hee"],["hin","heen"],["tay","tie"]], stressIdx: 3,
    ex: ["Mahaba ang paghihintay.", "The waiting is long."] },

  { tl: "himig", stress: "hí-mig", sound: "HEE-meeg", pos: "noun",
    meaning: "a melody — and the mood a voice carries with it",
    syl: [["hi","hee"],["mig","meeg"]], stressIdx: 0,
    ex: ["Pamilyar ang himig na ito.", "This melody is familiar."] },

  { tl: "dalampasigan", stress: "da-lam-pá-si-gan", sound: "dah-lahm-PAH-see-gahn", pos: "noun",
    meaning: "the shore — where the sea meets the sand",
    syl: [["da","dah"],["lam","lahm"],["pa","pah"],["si","see"],["gan","gahn"]], stressIdx: 2,
    ex: ["Naglakad kami sa dalampasigan.", "We walked along the shore."] },

  { tl: "sarap", stress: "sa-ráp", sound: "sah-RAHP", pos: "noun",
    meaning: "deliciousness — the pleasure of something that feels exactly right",
    syl: [["sa","sah"],["rap","rahp"]], stressIdx: 1,
    ex: ["Ang sarap ng pagkain!", "The food is delicious!"] },

  { tl: "agam-agam", stress: "a-gám-a-gám", sound: "ah-GAHM-ah-GAHM", pos: "noun",
    meaning: "the doubt that lingers after you have already decided",
    syl: [["a","ah"],["gam","gahm"],["a","ah"],["gam","gahm"]], stressIdx: 3,
    ex: ["May agam-agam pa ako sa desisyon.", "I still have misgivings about the decision."] },
];

// Date pins — a word claimed for ONE specific local calendar date (YYYY-MM-DD), taking
// precedence over the rotation for that day only. Same entry shape as the bank above.
// This exists because an occasion word carries an occasion sentence: dropping it into the
// rotation would make it resurface, stale, every N days. A pin is a one-day exception, not
// a bank entry — the rotation is untouched either side.
//
// The two seeded here are real Philippine observances, not invented occasions:
//   2026-08-19  Araw ng Wikang Pambansa — national language day (Quezon's birthday), the
//               anchor date of Buwan ng Wika, the whole-of-August language month.
//   2026-08-31  Araw ng mga Bayani — National Heroes Day, the last Monday of August
//               (RA 9492); in 2026 that Monday is the 31st.
window.TAGALOG_PINS = {
  "2026-08-19": { tl: "wika", stress: "wí-ka", sound: "WEE-kah", pos: "noun",
    meaning: "language — a people's speech, and the thinking it carries",
    syl: [["wi","wee"],["ka","kah"]], stressIdx: 0,
    ex: ["Ngayon ang Araw ng Wikang Pambansa.",
         "Today is National Language Day."] },

  "2026-08-31": { tl: "bayani", stress: "ba-ya-ní", sound: "bah-yah-NEE", pos: "noun",
    meaning: "hero — one who carried the cost for everyone else",
    syl: [["ba","bah"],["ya","yah"],["ni","nee"]], stressIdx: 2,
    ex: ["Ginugunita natin ngayon ang mga bayani.",
         "Today we remember the heroes."] },
};

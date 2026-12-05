// The silent-letter lexicon: words whose spelling hides letters that
// make no sound. Each entry names the silent letter positions (0-based),
// the family they belong to, and the short story told on the why-card
// after the word is cast. Pattern rules below extend the bonus to
// family members the lexicon does not list, so a KN word the player
// finds on their own still scores as a silence.

export const SILENT_WORDS = [
  // Silent K: sounded in Old English, quiet ever since.
  { w: "KNEE", s: [0], cat: "Silent K", why: "Old English cneo sounded the K; the cluster later simplified and the K fell silent." },
  { w: "KNIFE", s: [0], cat: "Silent K", why: "From Old Norse knifr, once pronounced with a hard K at the front." },
  { w: "KNOCK", s: [0], cat: "Silent K", why: "Old English cnocian kept its K sound for centuries before it faded." },
  { w: "KNEEL", s: [0], cat: "Silent K", why: "The K was sounded in Old English cneowlian, then the KN cluster eased to N." },
  { w: "KNIT", s: [0], cat: "Silent K", why: "Old English cnyttan tied knots with a spoken K; the sound later dropped." },
  { w: "KNOT", s: [0], cat: "Silent K", why: "From Old English cnotta; the K was heard until the KN sound simplified." },
  { w: "KNOB", s: [0], cat: "Silent K", why: "Middle English knobbe still said the K before the cluster went quiet." },
  { w: "KNOW", s: [0], cat: "Silent K", why: "Old English cnawan sounded its K, a cousin of German kennen." },
  { w: "KNIGHT", s: [0, 3, 4], cat: "Silent K + GH", why: "Old English cniht sounded every letter: K, and a throaty GH like German Nacht. All three fell silent." },

  // Silent W: the write-family keeps a W nobody hears.
  { w: "WRITE", s: [0], cat: "Silent W", why: "Old English writan said the W; the WR cluster later lost it in speech." },
  { w: "WRONG", s: [0], cat: "Silent W", why: "From Old Norse rangr, twisted; its W faded as WR simplified to R." },
  { w: "WRIST", s: [0], cat: "Silent W", why: "Old English wrist was spoken with its W, from a root meaning to twist." },
  { w: "WRAP", s: [0], cat: "Silent W", why: "The W in wrap was sounded in Middle English before WR eased to R." },
  { w: "WRECK", s: [0], cat: "Silent W", why: "From Old Norse rek, driven ashore; the W went quiet with the WR cluster." },
  { w: "WRINKLE", s: [0], cat: "Silent W", why: "Its W was heard in Old English gewrinclod, then the cluster simplified." },
  { w: "WRESTLE", s: [0], cat: "Silent W", why: "Old English wræstlian said the W; wrestle keeps the spelling, not the sound." },
  { w: "WRITER", s: [0], cat: "Silent W", why: "Built on write, so the silent W of writan is still sitting there." },

  // Silent GH: once a throaty sound, now pure decoration.
  { w: "NIGHT", s: [2, 3], cat: "Silent GH", why: "Old English niht had a throaty GH sound, like German Nacht; it vanished, the letters stayed." },
  { w: "LIGHT", s: [2, 3], cat: "Silent GH", why: "Old English leoht sounded the GH; the sound died and left the spelling behind." },
  { w: "RIGHT", s: [2, 3], cat: "Silent GH", why: "From Old English riht, whose GH was once a real throaty consonant." },
  { w: "WEIGHT", s: [3, 4], cat: "Silent GH", why: "Spelled by analogy with light and right, though its GH was never sounded here." },
  { w: "EIGHT", s: [2, 3], cat: "Silent GH", why: "Old English eahta carried the GH sound; only the spelling survived." },
  { w: "THOUGH", s: [4, 5], cat: "Silent GH", why: "From Old Norse tho; the GH was added in spelling but never truly sounded." },
  { w: "THROUGH", s: [5, 6], cat: "Silent GH", why: "Old English thurh ended in a throaty sound that speech eventually dropped." },
  { w: "DAUGHTER", s: [3, 4], cat: "Silent GH", why: "Old English dohtor sounded the GH, as German Tochter still nearly does." },
  { w: "HEIGHT", s: [3, 4], cat: "Silent GH", why: "Respelled to match high and light; the GH in height was never pronounced." },
  { w: "THOUGHT", s: [4, 5], cat: "Silent GH", why: "Old English thoht sounded the GH as a throaty breath; the sound vanished, the spelling stayed." },
  { w: "BOUGHT", s: [3, 4], cat: "Silent GH", why: "Old English bohte carried a throaty GH; English kept the letters after the sound died." },
  { w: "CAUGHT", s: [3, 4], cat: "Silent GH", why: "Reshaped after teach and taught; its GH was spelled in by analogy and never sounded here." },
  { w: "TAUGHT", s: [3, 4], cat: "Silent GH", why: "Old English tahte sounded the GH; taught keeps the spelling of a sound long gone." },
  { w: "FLIGHT", s: [3, 4], cat: "Silent GH", why: "Old English flyht had a throaty GH, kin to German Flucht; only the letters remain." },
  { w: "BRIGHT", s: [3, 4], cat: "Silent GH", why: "Old English beorht sounded its GH; bright is its quieter modern spelling." },
  { w: "MIDNIGHT", s: [5, 6], cat: "Silent GH", why: "Mid plus night: the GH of Old English niht, once a throaty sound, now pure spelling." },
  { w: "TWILIGHT", s: [5, 6], cat: "Silent GH", why: "Twi-, meaning half, plus light; its GH echoes Old English leoht, sounded long ago." },
  { w: "NEIGHBOR", s: [3, 4], cat: "Silent GH", why: "Old English neahgebur joined near and dweller; its GH later went silent." },
  { w: "STRAIGHT", s: [5, 6], cat: "Silent GH", why: "Its GH was respelled by analogy with right and light, and stayed silent." },

  // Silent P: Greek guests who left their P at the door.
  { w: "PSALM", s: [0], cat: "Silent P", why: "Greek psalmos began with a PS sound English ears dropped, keeping the P in spelling." },
  { w: "PSYCHE", s: [0], cat: "Silent P", why: "From Greek psyche, breath and soul; English kept the P but not its sound." },
  { w: "PSALMIST", s: [0, 3], cat: "Silent P", why: "Greek psalmos began with PS and its L later fell silent before M: two silences in one word." },

  // Silent G: gn- beginnings and the quiet -gn endings.
  { w: "GNOME", s: [0], cat: "Silent G", why: "From Greek gnomos, earth-dweller; English dropped the G sound at the front." },
  { w: "GNAT", s: [0], cat: "Silent G", why: "Old English gnaett sounded its G before GN simplified to N." },
  { w: "GNAW", s: [0], cat: "Silent G", why: "Old English gnagan said the G; gnaw keeps the letter, not the sound." },
  { w: "GNASH", s: [0], cat: "Silent G", why: "From Old Norse gnastan; its G faded with the GN cluster." },
  { w: "SIGN", s: [2], cat: "Silent G", why: "Latin signum sounded the G; English kept it for the family, as in signal." },
  { w: "DESIGN", s: [4], cat: "Silent G", why: "From Latin designare; the G is silent here but wakes up in designate." },
  { w: "FOREIGN", s: [5], cat: "Silent G", why: "The G was inserted by analogy with reign and sign, and never pronounced." },
  { w: "CAMPAIGN", s: [6], cat: "Silent G", why: "French campagne gained a G by analogy with sign; the sound never followed." },
  { w: "ALIGN", s: [3], cat: "Silent G", why: "From French aligner, reshaped after sign; the G stayed silent." },

  // Silent B: scholars and clusters conspired to hide it.
  { w: "LAMB", s: [3], cat: "Silent B", why: "Old English lamb sounded its B; the MB cluster later eased to M alone." },
  { w: "DEBT", s: [2], cat: "Silent B", why: "The B was inserted by scholars to show Latin debitum; it was never pronounced." },
  { w: "DOUBT", s: [3], cat: "Silent B", why: "Like debt, doubt gained its B from Latin dubitare, a letter added for show." },
  { w: "THUMB", s: [4], cat: "Silent B", why: "Old English thuma had no B; the B crept in by analogy with lamb and comb." },
  { w: "COMB", s: [3], cat: "Silent B", why: "Old English camb sounded the B until the MB cluster simplified." },
  { w: "CRUMB", s: [4], cat: "Silent B", why: "Old English cruma gained a B by analogy; the sound never arrived." },
  { w: "SUBTLE", s: [2], cat: "Silent B", why: "The B was restored from Latin subtilis by scholars, but speech ignored it." },
  { w: "LIMB", s: [3], cat: "Silent B", why: "Old English lim had no B; spelling added one to match lamb and comb." },
  { w: "CLIMB", s: [4], cat: "Silent B", why: "Old English climban said its B; the MB ending later went quiet." },
  { w: "BOMB", s: [3], cat: "Silent B", why: "From Greek bombos, a booming; the final B is spelled but never sounded." },
  { w: "PLUMB", s: [4], cat: "Silent B", why: "Latin plumbum, lead; its B is silent here but heard in plumbic." },

  // Silent T: the -sten family and French guests.
  { w: "CASTLE", s: [3], cat: "Silent T", why: "Latin castellum sounded the T; English dropped it in the -stle cluster." },
  { w: "LISTEN", s: [3], cat: "Silent T", why: "Old English hlysnan had no T; one was inserted, then politely ignored." },
  { w: "WHISTLE", s: [4], cat: "Silent T", why: "The T in whistle sits in the -stle cluster, where English long ago stopped saying it." },
  { w: "FASTEN", s: [3], cat: "Silent T", why: "Old English faestnian said the T; the -sten cluster later silenced it." },
  { w: "SOFTEN", s: [3], cat: "Silent T", why: "Its T belongs to the -ften cluster, unpronounced since Middle English." },
  { w: "HASTEN", s: [3], cat: "Silent T", why: "The T was sounded in Old English haestian, then the cluster eased." },
  { w: "MORTGAGE", s: [3], cat: "Silent T", why: "French mort gage, dead pledge; its T is written for the lawyers, not the tongue." },
  { w: "BALLET", s: [5], cat: "Silent T", why: "A French loan; French ballet leaves the final T unspoken, and English copies." },
  { w: "CHRISTMAS", s: [5], cat: "Silent T", why: "Christ plus mass; the T vanished in the crowded middle of the word." },
  { w: "GOURMET", s: [6], cat: "Silent T", why: "Another French guest whose final T stays silent in both languages." },

  // Silent L: half-heard in calm, gone in salmon.
  { w: "SALMON", s: [2], cat: "Silent L", why: "The L was restored from Latin salmo by scholars; the fish never pronounced it." },
  { w: "ALMOND", s: [1], cat: "Silent L", why: "Old French alemande had no L sound; the L was added to match Latin amygdala." },
  { w: "CALM", s: [2], cat: "Silent L", why: "From Latin calma; the L faded before M in most English speech." },
  { w: "PALM", s: [2], cat: "Silent L", why: "Latin palma sounded the L; English let it slip before the M." },
  { w: "HALF", s: [2], cat: "Silent L", why: "Old English healf said its L; the LF cluster later lost it." },
  { w: "TALK", s: [2], cat: "Silent L", why: "The L in talk was sounded in Middle English, then the LK cluster simplified." },
  { w: "WALK", s: [2], cat: "Silent L", why: "Old English wealcan said the L; walk keeps the letter as a souvenir." },
  { w: "SHOULD", s: [4], cat: "Silent L", why: "Old English sceolde sounded the L; should, could and would all let it go." },
  { w: "COULD", s: [3], cat: "Silent L", why: "The L was added by analogy with should and would; it was never pronounced." },
  { w: "WOULD", s: [3], cat: "Silent L", why: "Old English wolde said its L before the LD cluster eased to D." },
  { w: "FOLK", s: [2], cat: "Silent L", why: "Old English folc sounded the L; folk music keeps the spelling, not the sound." },
  { w: "YOLK", s: [2], cat: "Silent L", why: "From Old English geolca, the yellow part; its L faded with the LK cluster." },

  // Silent H: honest hours and ghostly rhymes.
  { w: "HONEST", s: [0], cat: "Silent H", why: "Old French honeste dropped the Latin H sound; English borrowed the silence too." },
  { w: "HOUR", s: [0], cat: "Silent H", why: "Through French heure from Latin hora; the H lost its voice on the way." },
  { w: "HEIR", s: [0], cat: "Silent H", why: "Old French eir had already silenced the Latin H of heres." },
  { w: "HONOR", s: [0], cat: "Silent H", why: "French honneur kept Latin honor's H in writing only." },
  { w: "GHOST", s: [1], cat: "Silent H", why: "The H was added by Flemish printers to Old English gast; it never made a sound." },
  { w: "RHYME", s: [1], cat: "Silent H", why: "Respelled after Greek rhythmos; the H is a scholar's decoration." },
  { w: "RHYTHM", s: [1], cat: "Silent H", why: "Greek rhythmos gave it an H English never pronounces." },
  { w: "THYME", s: [1], cat: "Silent H", why: "From Greek thymos through French; the H is silent, the TH says T." },
  { w: "EXHAUST", s: [2], cat: "Silent H", why: "Latin exhaurire sounded the H; English dropped it after the X." },
  { w: "EXHIBIT", s: [2], cat: "Silent H", why: "From Latin exhibere; its H is written but unheard." },

  // Silent N: the -mn endings keep their last letter mute.
  { w: "AUTUMN", s: [5], cat: "Silent N", why: "Latin autumnus sounded the N; English silenced it at the word's end." },
  { w: "COLUMN", s: [5], cat: "Silent N", why: "Latin columna keeps its N in columnist, but not in column itself." },
  { w: "HYMN", s: [3], cat: "Silent N", why: "Greek hymnos ended in a sounded N; English hymn lets it rest." },
  { w: "DAMN", s: [3], cat: "Silent N", why: "Latin damnare sounded the N, still heard in damnation." },
  { w: "SOLEMN", s: [5], cat: "Silent N", why: "From Latin solemnis; the final N is silent here, alive in solemnity." },
  { w: "CONDEMN", s: [6], cat: "Silent N", why: "Latin condemnare; its N wakes only in condemnation." },

  // Silent S: island's famous impostor and friends.
  { w: "ISLAND", s: [1], cat: "Silent S", why: "Old English igland had no S; scholars added one from Latin insula by mistake." },
  { w: "ISLE", s: [1], cat: "Silent S", why: "Old French isle kept Latin insula's S in spelling after its sound faded." },
  { w: "AISLE", s: [2], cat: "Silent S", why: "The S crept in by confusion with isle; aisle never pronounced it." },
  { w: "DEBRIS", s: [5], cat: "Silent S", why: "A French loan whose final S is silent in French and English alike." },

  // Silent C: the SC- family hides its second letter.
  { w: "SCENE", s: [1], cat: "Silent C", why: "Greek skene came through Latin scaena; English says only the S." },
  { w: "SCIENCE", s: [1], cat: "Silent C", why: "Latin scientia sounded both letters; English merged SC into a single S." },
  { w: "SCISSORS", s: [1], cat: "Silent C", why: "The C was inserted from Latin scindere, to cut; it has never been heard." },
  { w: "MUSCLE", s: [3], cat: "Silent C", why: "Latin musculus, little mouse; its C is silent here, heard in muscular." },
  { w: "SCENT", s: [1], cat: "Silent C", why: "The C was added by analogy with science; scent never pronounced it." },
  { w: "CRESCENT", s: [3], cat: "Silent C", why: "Latin crescens, growing; the SC in the middle says a plain S." },

  // Silent U: guards and guides keep a quiet U.
  { w: "GUARD", s: [1], cat: "Silent U", why: "Old French guarde used U to keep the G hard; the U itself makes no sound." },
  { w: "GUESS", s: [1], cat: "Silent U", why: "The U after G is a spelling guard, keeping the G hard and saying nothing." },
  { w: "GUITAR", s: [1], cat: "Silent U", why: "Through Spanish guitarra; the U only hardens the G." },
  { w: "GUIDE", s: [1], cat: "Silent U", why: "Old French guider wrote U to protect the G sound, not to be heard." },
  { w: "GUILD", s: [1], cat: "Silent U", why: "The U in guild is a silent shield for the hard G." },
  { w: "GUILTY", s: [1], cat: "Silent U", why: "Old English gyltig gained a U in spelling; the U stayed unspoken." },
  { w: "BUILD", s: [1], cat: "Silent U", why: "Old English byldan had no U sound; the UI spelling settled into a short I." },
  { w: "BISCUIT", s: [4], cat: "Silent U", why: "French biscuit, twice-baked; its U is silent in both languages." },
  { w: "CIRCUIT", s: [4], cat: "Silent U", why: "Latin circuitus; the U after C is written but never sounded." },

  // Silent D and M: rare guests.
  { w: "WEDNESDAY", s: [2], cat: "Silent D", why: "Woden's day: Old English Wodnesdaeg lost its D in the crowded middle." },
  { w: "MNEMONIC", s: [0], cat: "Silent M", why: "Greek mnemonikos began with MN; English pronounces only the N." },
];

// The fifteen families on the Society Atlas, one example each.
export const FAMILIES = [
  { cat: "Silent K", ex: "KNEE" }, { cat: "Silent W", ex: "WRITE" },
  { cat: "Silent GH", ex: "NIGHT" }, { cat: "Silent P", ex: "PSALM" },
  { cat: "Silent G", ex: "GNOME" }, { cat: "Silent B", ex: "DEBT" },
  { cat: "Silent T", ex: "CASTLE" }, { cat: "Silent L", ex: "SALMON" },
  { cat: "Silent H", ex: "HONEST" }, { cat: "Silent N", ex: "AUTUMN" },
  { cat: "Silent S", ex: "ISLAND" }, { cat: "Silent C", ex: "SCENE" },
  { cat: "Silent U", ex: "GUARD" }, { cat: "Silent D", ex: "WEDNESDAY" },
  { cat: "Silent M", ex: "MNEMONIC" },
];

const BY_WORD = new Map(SILENT_WORDS.map((e) => [e.w, e]));

// Conservative spelling patterns for family members outside the lexicon.
// Each returns the silent positions, or null. Anchored clusters only:
// initial KN/GN/WR/PS/PN/MN, final MB and MN, GH in the -ight/-ough
// families, SC before E/I/Y at a word's start, and the GU- shield.
const PATTERNS = [
  { cat: "Silent K", re: /^KN/, at: () => [0], why: "Words beginning KN once sounded the K; the cluster later simplified to N alone." },
  { cat: "Silent G", re: /^GN/, at: () => [0], why: "Initial GN was once spoken with its G; English later eased the cluster to N." },
  { cat: "Silent W", re: /^WR/, at: () => [0], why: "Initial WR was once spoken with its W; the cluster later simplified to R." },
  { cat: "Silent P", re: /^(PS|PN|PT)/, at: () => [0], why: "Greek PS and PN clusters lost their P sound in English; the letter stayed." },
  { cat: "Silent M", re: /^MN/, at: () => [0], why: "Greek MN clusters are pronounced as plain N in English; the M is spelling only." },
  { cat: "Silent B", re: /MB$/, at: (w) => [w.length - 1], why: "Final MB eased to M alone in English speech; the B is a spelling souvenir." },
  { cat: "Silent N", re: /MN$/, at: (w) => [w.length - 1], why: "Final MN keeps its N silent; it wakes only in longer family members." },
  { cat: "Silent GH", re: /(IGHT|OUGH|AUGHT|OUGHT)/, at: (w) => { const i = w.indexOf("GH"); return [i, i + 1]; }, why: "This GH was once a throaty sound, kin to German Nacht; only the spelling survived." },
  { cat: "Silent C", re: /^SC[EIY]/, at: () => [1], why: "Initial SC before E, I or Y merged into a single S sound; the C is silent." },
  { cat: "Silent U", re: /^GU[AEIO]/, at: () => [1], why: "The U after G is a spelling shield that keeps the G hard; it makes no sound." },
  { cat: "Silent T", re: /(STLE|STEN|FTEN)$/, at: (w) => [w.indexOf("T", 1)], why: "The T in this cluster stopped being pronounced in Middle English." },
];

export function silenceOf(word) {
  const w = word.toUpperCase();
  const known = BY_WORD.get(w);
  if (known) return { positions: known.s, cat: known.cat, why: known.why, lexicon: true };
  // Merge every pattern that fires, so KNIGHTS earns its silent K and
  // its silent GH together, exactly as the lexicon treats KNIGHT.
  let merged = null;
  for (const p of PATTERNS) {
    if (!p.re.test(w)) continue;
    if (!merged) {
      merged = { positions: [...p.at(w)], cat: p.cat, why: p.why, lexicon: false };
    } else {
      for (const i of p.at(w)) if (!merged.positions.includes(i)) merged.positions.push(i);
      merged.positions.sort((a, b) => a - b);
    }
  }
  return merged;
}

export function silentSeedWords(maxLen = 7) {
  return SILENT_WORDS.filter((e) => e.w.length <= maxLen).map((e) => e.w);
}

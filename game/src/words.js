// The Society's word bank: every entry hides one or more silent letters.
// s lists the letter positions (0-based) that make no sound in the word.
// clue is the hint shown to the player, say is a plain respelling of the
// spoken word, and why is the short story told after the reveal.

export const WORD_BANK = [
  // Silent K: the knight's letter, sounded in Old English, quiet ever since.
  { w: "KNEE", s: [0], cat: "Silent K", clue: "The joint in the middle of your leg", say: "NEE", why: "Old English cneo sounded the K; the cluster later simplified and the K fell silent." },
  { w: "KNIFE", s: [0], cat: "Silent K", clue: "You cut bread with it", say: "NIFE", why: "From Old Norse knifr, once pronounced with a hard K at the front." },
  { w: "KNOCK", s: [0], cat: "Silent K", clue: "Tap on a door to ask to come in", say: "NOK", why: "Old English cnocian kept its K sound for centuries before it faded." },
  { w: "KNEEL", s: [0], cat: "Silent K", clue: "Go down on one knee", say: "NEEL", why: "The K was sounded in Old English cneowlian, then the KN cluster eased to N." },
  { w: "KNIT", s: [0], cat: "Silent K", clue: "Make a sweater from yarn and needles", say: "NIT", why: "Old English cnyttan tied knots with a spoken K; the sound later dropped." },
  { w: "KNOT", s: [0], cat: "Silent K", clue: "A tied tangle in a rope", say: "NOT", why: "From Old English cnotta; the K was heard until the KN sound simplified." },
  { w: "KNOB", s: [0], cat: "Silent K", clue: "The round handle you turn on a door", say: "NOB", why: "Middle English knobbe still said the K before the cluster went quiet." },
  { w: "KNOW", s: [0], cat: "Silent K", clue: "To have learned something", say: "NO", why: "Old English cnawan sounded its K, a cousin of German kennen." },
  { w: "KNOWLEDGE", s: [0], cat: "Silent K", clue: "Everything you have learned", say: "NOL-ij", why: "Built on know, so it keeps the same silent K from Old English cnawan." },

  // Silent W: the write-family keeps a W nobody hears.
  { w: "WRITE", s: [0], cat: "Silent W", clue: "Put words down with a pen", say: "RITE", why: "Old English writan said the W; the WR cluster later lost it in speech." },
  { w: "WRONG", s: [0], cat: "Silent W", clue: "Not right", say: "RONG", why: "From Old Norse rangr, twisted; its W faded as WR simplified to R." },
  { w: "WRIST", s: [0], cat: "Silent W", clue: "The joint between hand and arm", say: "RIST", why: "Old English wrist was spoken with its W, from a root meaning to twist." },
  { w: "WRAP", s: [0], cat: "Silent W", clue: "Cover a gift in paper", say: "RAP", why: "The W in wrap was sounded in Middle English before WR eased to R." },
  { w: "WRECK", s: [0], cat: "Silent W", clue: "A ship smashed on the rocks", say: "REK", why: "From Old Norse rek, driven ashore; the W went quiet with the WR cluster." },
  { w: "WRINKLE", s: [0], cat: "Silent W", clue: "A small crease in skin or cloth", say: "RING-kul", why: "Its W was heard in Old English gewrinclod, then the cluster simplified." },
  { w: "WRESTLE", s: [0], cat: "Silent W", clue: "Grapple with an opponent on a mat", say: "RES-ul", why: "Old English wræstlian said the W; wrestle keeps the spelling, not the sound." },
  { w: "WRITER", s: [0], cat: "Silent W", clue: "A person who writes books", say: "RYE-tur", why: "Built on write, so the silent W of writan is still sitting there." },

  // Silent GH: once a throaty sound, now pure decoration.
  { w: "NIGHT", s: [2, 3], cat: "Silent GH", clue: "The dark half of the day", say: "NITE", why: "Old English niht had a throaty GH sound, like German Nacht; it vanished, the letters stayed." },
  { w: "LIGHT", s: [2, 3], cat: "Silent GH", clue: "What a lamp gives you", say: "LITE", why: "Old English leoht sounded the GH; the sound died and left the spelling behind." },
  { w: "RIGHT", s: [2, 3], cat: "Silent GH", clue: "Correct, or the opposite of left", say: "RITE", why: "From Old English riht, whose GH was once a real throaty consonant." },
  { w: "WEIGHT", s: [3, 4], cat: "Silent GH", clue: "How heavy something is", say: "WATE", why: "Spelled by analogy with light and right, though its GH was never sounded here." },
  { w: "EIGHT", s: [2, 3], cat: "Silent GH", clue: "The number after seven", say: "ATE", why: "Old English eahta carried the GH sound; only the spelling survived." },
  { w: "NEIGHBOR", s: [3, 4], cat: "Silent GH", clue: "The person who lives next door", say: "NAY-bur", why: "Old English neahgebur joined near and dweller; its GH later went silent." },
  { w: "THOUGH", s: [4, 5], cat: "Silent GH", clue: "In spite of the fact that", say: "THOH", why: "From Old Norse tho; the GH was added in spelling but never truly sounded." },
  { w: "THROUGH", s: [5, 6], cat: "Silent GH", clue: "From one side to the other", say: "THROO", why: "Old English thurh ended in a throaty sound that speech eventually dropped." },
  { w: "STRAIGHT", s: [5, 6], cat: "Silent GH", clue: "Not bent or curved", say: "STRATE", why: "Its GH was respelled by analogy with right and light, and stayed silent." },
  { w: "DAUGHTER", s: [3, 4], cat: "Silent GH", clue: "A female child", say: "DAW-tur", why: "Old English dohtor sounded the GH, as German Tochter still nearly does." },
  { w: "HEIGHT", s: [3, 4], cat: "Silent GH", clue: "How tall something stands", say: "HITE", why: "Respelled to match high and light; the GH in height was never pronounced." },

  // Silent P: Greek guests who left their P at the door.
  { w: "PSALM", s: [0], cat: "Silent P", clue: "A sacred song from the Bible", say: "SAHM", why: "Greek psalmos began with a PS sound English ears dropped, keeping the P in spelling." },
  { w: "PSYCHE", s: [0], cat: "Silent P", clue: "The mind or soul", say: "SY-kee", why: "From Greek psyche, breath and soul; English kept the P but not its sound." },
  { w: "PNEUMONIA", s: [0], cat: "Silent P", clue: "A serious lung infection", say: "noo-MOH-nee-uh", why: "Greek pneumon, lung, started with PN; English says only the N." },
  { w: "PSYCHOLOGY", s: [0], cat: "Silent P", clue: "The study of the mind", say: "sy-KOL-uh-jee", why: "Built from Greek psyche and logos; the opening P is a silent souvenir." },
  { w: "PSEUDONYM", s: [0], cat: "Silent P", clue: "A false name a writer uses", say: "SOO-duh-nim", why: "Greek pseudonymos, false-named; its P is written, never heard." },

  // Silent G: gn- beginnings and the quiet -gn endings.
  { w: "GNOME", s: [0], cat: "Silent G", clue: "A tiny bearded garden guardian", say: "NOHM", why: "From Greek gnomos, earth-dweller; English dropped the G sound at the front." },
  { w: "GNAT", s: [0], cat: "Silent G", clue: "A tiny biting fly", say: "NAT", why: "Old English gnaett sounded its G before GN simplified to N." },
  { w: "GNAW", s: [0], cat: "Silent G", clue: "Chew at something again and again", say: "NAW", why: "Old English gnagan said the G; gnaw keeps the letter, not the sound." },
  { w: "GNASH", s: [0], cat: "Silent G", clue: "Grind your teeth in anger", say: "NASH", why: "From Old Norse gnastan; its G faded with the GN cluster." },
  { w: "SIGN", s: [2], cat: "Silent G", clue: "A board that tells you something", say: "SINE", why: "Latin signum sounded the G; English kept it for the family, as in signal." },
  { w: "DESIGN", s: [4], cat: "Silent G", clue: "Plan how something will look", say: "dih-ZINE", why: "From Latin designare; the G is silent here but wakes up in designate." },
  { w: "FOREIGN", s: [5], cat: "Silent G", clue: "From another country", say: "FOR-in", why: "The G was inserted by analogy with reign and sign, and never pronounced." },
  { w: "CAMPAIGN", s: [6], cat: "Silent G", clue: "An organized push for votes", say: "kam-PANE", why: "French campagne gained a G by analogy with sign; the sound never followed." },
  { w: "CHAMPAGNE", s: [6], cat: "Silent G", clue: "Sparkling wine from France", say: "sham-PANE", why: "Named for the Champagne region; its G is a silent French keepsake." },
  { w: "ALIGN", s: [3], cat: "Silent G", clue: "Line things up in a row", say: "uh-LINE", why: "From French aligner, reshaped after sign; the G stayed silent." },
];

WORD_BANK.push(
  // Silent B: scholars and clusters conspired to hide it.
  { w: "LAMB", s: [3], cat: "Silent B", clue: "A baby sheep", say: "LAM", why: "Old English lamb sounded its B; the MB cluster later eased to M alone." },
  { w: "DEBT", s: [2], cat: "Silent B", clue: "Money you owe", say: "DET", why: "The B was inserted by scholars to show Latin debitum; it was never pronounced." },
  { w: "DOUBT", s: [3], cat: "Silent B", clue: "A feeling of not being sure", say: "DOWT", why: "Like debt, doubt gained its B from Latin dubitare, a letter added for show." },
  { w: "THUMB", s: [4], cat: "Silent B", clue: "The short thick finger", say: "THUM", why: "Old English thuma had no B; the B crept in by analogy with lamb and comb." },
  { w: "COMB", s: [3], cat: "Silent B", clue: "You pull it through your hair", say: "KOHM", why: "Old English camb sounded the B until the MB cluster simplified." },
  { w: "CRUMB", s: [4], cat: "Silent B", clue: "A tiny piece of bread", say: "KRUM", why: "Old English cruma gained a B by analogy; the sound never arrived." },
  { w: "SUBTLE", s: [2], cat: "Silent B", clue: "So slight it is hard to notice", say: "SUT-ul", why: "The B was restored from Latin subtilis by scholars, but speech ignored it." },
  { w: "LIMB", s: [3], cat: "Silent B", clue: "An arm or a leg", say: "LIM", why: "Old English lim had no B; spelling added one to match lamb and comb." },
  { w: "CLIMB", s: [4], cat: "Silent B", clue: "Go up a mountain or ladder", say: "KLIME", why: "Old English climban said its B; the MB ending later went quiet." },
  { w: "BOMB", s: [3], cat: "Silent B", clue: "A weapon that explodes", say: "BOM", why: "From Greek bombos, a booming; the final B is spelled but never sounded." },
  { w: "PLUMB", s: [4], cat: "Silent B", clue: "Exactly vertical, or to measure depth", say: "PLUM", why: "Latin plumbum, lead; its B is silent here but heard in plumber's cousin plumbic." },

  // Silent T: the -sten family and French guests.
  { w: "CASTLE", s: [3], cat: "Silent T", clue: "A king's fortified home", say: "KAS-ul", why: "Latin castellum sounded the T; English dropped it in the -stle cluster." },
  { w: "LISTEN", s: [3], cat: "Silent T", clue: "Pay attention with your ears", say: "LIS-un", why: "Old English hlysnan had no T; one was inserted, then politely ignored." },
  { w: "WHISTLE", s: [4], cat: "Silent T", clue: "Make a high sound through pursed lips", say: "WIS-ul", why: "The T in whistle sits in the -stle cluster, where English long ago stopped saying it." },
  { w: "FASTEN", s: [3], cat: "Silent T", clue: "Attach firmly, like a seat belt", say: "FAS-un", why: "Old English faestnian said the T; the -sten cluster later silenced it." },
  { w: "SOFTEN", s: [3], cat: "Silent T", clue: "Make something less hard", say: "SOF-un", why: "Its T belongs to the -ften cluster, unpronounced since Middle English." },
  { w: "HASTEN", s: [3], cat: "Silent T", clue: "Hurry up", say: "HAY-sun", why: "The T was sounded in Old English haestian, then the cluster eased." },
  { w: "MORTGAGE", s: [3], cat: "Silent T", clue: "A loan to buy a house", say: "MOR-gij", why: "French mort gage, dead pledge; its T is written for the lawyers, not the tongue." },
  { w: "BALLET", s: [5], cat: "Silent T", clue: "A graceful dance on tiptoe", say: "bal-AY", why: "A French loan; French ballet leaves the final T unspoken, and English copies." },
  { w: "CHRISTMAS", s: [5], cat: "Silent T", clue: "The December festival of giving", say: "KRIS-mus", why: "Christ plus mass; the T vanished in the crowded middle of the word." },
  { w: "GOURMET", s: [6], cat: "Silent T", clue: "A lover of fine food", say: "gor-MAY", why: "Another French guest whose final T stays silent in both languages." },

  // Silent L: half-heard in calm, gone in salmon.
  { w: "SALMON", s: [2], cat: "Silent L", clue: "A pink fish that swims upstream", say: "SAM-un", why: "The L was restored from Latin salmo by scholars; the fish never pronounced it." },
  { w: "ALMOND", s: [1], cat: "Silent L", clue: "A nut used in marzipan", say: "AH-mund", why: "Old French alemande had no L sound; the L was added to match Latin amygdala." },
  { w: "CALM", s: [2], cat: "Silent L", clue: "Peaceful and still", say: "KAHM", why: "From Latin calma; the L faded before M in most English speech." },
  { w: "PALM", s: [2], cat: "Silent L", clue: "The inside of your hand, or a tropical tree", say: "PAHM", why: "Latin palma sounded the L; English let it slip before the M." },
  { w: "HALF", s: [2], cat: "Silent L", clue: "One of two equal parts", say: "HAF", why: "Old English healf said its L; the LF cluster later lost it." },
  { w: "TALK", s: [2], cat: "Silent L", clue: "Speak with someone", say: "TAWK", why: "The L in talk was sounded in Middle English, then the LK cluster simplified." },
  { w: "WALK", s: [2], cat: "Silent L", clue: "Move on foot at an easy pace", say: "WAWK", why: "Old English wealcan said the L; walk keeps the letter as a souvenir." },
  { w: "SHOULD", s: [4], cat: "Silent L", clue: "Ought to", say: "SHOOD", why: "Old English sceolde sounded the L; should, could and would all let it go." },
  { w: "COULD", s: [3], cat: "Silent L", clue: "Was able to", say: "KOOD", why: "The L was added by analogy with should and would; it was never pronounced." },
  { w: "WOULD", s: [3], cat: "Silent L", clue: "Was willing to", say: "WOOD", why: "Old English wolde said its L before the LD cluster eased to D." },
  { w: "FOLK", s: [2], cat: "Silent L", clue: "People in general", say: "FOHK", why: "Old English folc sounded the L; folk music keeps the spelling, not the sound." },
  { w: "YOLK", s: [2], cat: "Silent L", clue: "The yellow center of an egg", say: "YOHK", why: "From Old English geolca, the yellow part; its L faded with the LK cluster." },

  // Silent H: honest hours and ghostly rhymes.
  { w: "HONEST", s: [0], cat: "Silent H", clue: "Truthful, never lying", say: "ON-ist", why: "Old French honeste dropped the Latin H sound; English borrowed the silence too." },
  { w: "HOUR", s: [0], cat: "Silent H", clue: "Sixty minutes", say: "OW-ur", why: "Through French heure from Latin hora; the H lost its voice on the way." },
  { w: "HEIR", s: [0], cat: "Silent H", clue: "The person who inherits", say: "AIR", why: "Old French eir had already silenced the Latin H of heres." },
  { w: "HONOR", s: [0], cat: "Silent H", clue: "Great respect earned by doing right", say: "ON-ur", why: "French honneur kept Latin honor's H in writing only." },
  { w: "GHOST", s: [1], cat: "Silent H", clue: "A spirit that haunts a house", say: "GOHST", why: "The H was added by Flemish printers to Old English gast; it never made a sound." },
  { w: "RHYME", s: [1], cat: "Silent H", clue: "Words that end with the same sound", say: "RIME", why: "Respelled after Greek rhythmos; the H is a scholar's decoration." },
  { w: "RHYTHM", s: [1], cat: "Silent H", clue: "The steady beat of music", say: "RITH-um", why: "Greek rhythmos gave it an H English never pronounces." },
  { w: "THYME", s: [1], cat: "Silent H", clue: "A fragrant herb for cooking", say: "TIME", why: "From Greek thymos through French; the H is silent, the TH says T." },
  { w: "EXHAUST", s: [2], cat: "Silent H", clue: "Use up completely, or tire out", say: "ig-ZAWST", why: "Latin exhaurire sounded the H; English dropped it after the X." },
  { w: "EXHIBIT", s: [2], cat: "Silent H", clue: "Show something in a museum", say: "ig-ZIB-it", why: "From Latin exhibere; its H is written but unheard." },

  // Silent N: the -mn endings keep their last letter mute.
  { w: "AUTUMN", s: [5], cat: "Silent N", clue: "The season of falling leaves", say: "AW-tum", why: "Latin autumnus sounded the N; English silenced it at the word's end." },
  { w: "COLUMN", s: [5], cat: "Silent N", clue: "A tall pillar, or a line of figures", say: "KOL-um", why: "Latin columna keeps its N in columnist, but not in column itself." },
  { w: "HYMN", s: [3], cat: "Silent N", clue: "A song of praise in church", say: "HIM", why: "Greek hymnos ended in a sounded N; English hymn lets it rest." },
  { w: "DAMN", s: [3], cat: "Silent N", clue: "Condemn, or a mild curse", say: "DAM", why: "Latin damnare sounded the N, still heard in damnation." },
  { w: "SOLEMN", s: [5], cat: "Silent N", clue: "Serious and formal", say: "SOL-um", why: "From Latin solemnis; the final N is silent here, alive in solemnity." },
  { w: "CONDEMN", s: [6], cat: "Silent N", clue: "Declare something wrong or unfit", say: "kun-DEM", why: "Latin condemnare; its N wakes only in condemnation." },

  // Silent S: island's famous impostor and friends.
  { w: "ISLAND", s: [1], cat: "Silent S", clue: "Land surrounded by water", say: "EYE-lund", why: "Old English igland had no S; scholars added one from Latin insula by mistake." },
  { w: "ISLE", s: [1], cat: "Silent S", clue: "A small island, poetically", say: "EYE-ul", why: "Old French isle kept Latin insula's S in spelling after its sound faded." },
  { w: "AISLE", s: [2], cat: "Silent S", clue: "The walkway between seats", say: "EYE-ul", why: "The S crept in by confusion with isle; aisle never pronounced it." },
  { w: "DEBRIS", s: [5], cat: "Silent S", clue: "Scattered wreckage", say: "duh-BREE", why: "A French loan whose final S is silent in French and English alike." },

  // Silent C: the SC- family hides its second letter.
  { w: "SCENE", s: [1], cat: "Silent C", clue: "A part of a play or film", say: "SEEN", why: "Greek skene came through Latin scaena; English says only the S." },
  { w: "SCIENCE", s: [1], cat: "Silent C", clue: "The study of how the world works", say: "SY-unss", why: "Latin scientia sounded both letters; English merged SC into a single S." },
  { w: "SCISSORS", s: [1], cat: "Silent C", clue: "Two blades for cutting paper", say: "SIZ-urz", why: "The C was inserted from Latin scindere, to cut; it has never been heard." },
  { w: "MUSCLE", s: [3], cat: "Silent C", clue: "The tissue that moves your body", say: "MUS-ul", why: "Latin musculus, little mouse; its C is silent here, heard in muscular." },
  { w: "SCENT", s: [1], cat: "Silent C", clue: "A smell, pleasant or not", say: "SENT", why: "The C was added by analogy with science; scent never pronounced it." },
  { w: "CRESCENT", s: [3], cat: "Silent C", clue: "The curved shape of a young moon", say: "KRES-unt", why: "Latin crescens, growing; the SC in the middle says a plain S." },

  // Silent U: guards and guides keep a quiet U.
  { w: "GUARD", s: [1], cat: "Silent U", clue: "Protect something from harm", say: "GARD", why: "Old French guarde used U to keep the G hard; the U itself makes no sound." },
  { w: "GUESS", s: [1], cat: "Silent U", clue: "Answer without being sure", say: "GES", why: "The U after G is a spelling guard, keeping the G hard and saying nothing." },
  { w: "GUITAR", s: [1], cat: "Silent U", clue: "A six-stringed instrument", say: "gih-TAR", why: "Through Spanish guitarra; the U only hardens the G." },
  { w: "GUIDE", s: [1], cat: "Silent U", clue: "Show someone the way", say: "GIDE", why: "Old French guider wrote U to protect the G sound, not to be heard." },
  { w: "GUILD", s: [1], cat: "Silent U", clue: "A medieval association of craftsmen", say: "GILD", why: "The U in guild is a silent shield for the hard G." },
  { w: "GUILTY", s: [1], cat: "Silent U", clue: "Responsible for a wrongdoing", say: "GIL-tee", why: "Old English gyltig gained a U in spelling; the U stayed unspoken." },
  { w: "BUILD", s: [1], cat: "Silent U", clue: "Construct a house or bridge", say: "BILD", why: "Old English byldan had no U sound; the UI spelling settled into a short I." },
  { w: "BISCUIT", s: [4], cat: "Silent U", clue: "A small baked snack", say: "BIS-kit", why: "French biscuit, twice-baked; its U is silent in both languages." },
  { w: "CIRCUIT", s: [4], cat: "Silent U", clue: "A closed loop for electric current", say: "SUR-kit", why: "Latin circuitus; the U after C is written but never sounded." },

  // Silent D and M: rare guests.
  { w: "WEDNESDAY", s: [2], cat: "Silent D", clue: "The middle day of the work week", say: "WENZ-day", why: "Woden's day: Old English Wodnesdaeg lost its D in the crowded middle." },
  { w: "HANDKERCHIEF", s: [3], cat: "Silent D", clue: "A cloth for wiping your nose", say: "HANG-kur-chif", why: "Hand plus kerchief; the D vanished between N and K in speech." },
  { w: "MNEMONIC", s: [0], cat: "Silent M", clue: "A trick that helps you remember", say: "nih-MON-ik", why: "Greek mnemonikos began with MN; English pronounces only the N." },

  // The finale of the fifth evening: three silences in one word.
  { w: "KNIGHT", s: [0, 3, 4], cat: "Silent K + GH", clue: "Armored fighter of medieval tales", say: "NITE", why: "Old English cniht sounded every letter: K, and a throaty GH like German Nacht. All three fell silent." },

  // The Gauntlet: words carrying two silences at once, the sixth evening's
  // whole pool. Most are GH words whose throaty sound died; PSALMIST hides
  // a P and an L, and KNIGHTHOOD closes the game with three.
  { w: "THOUGHT", s: [4, 5], cat: "Gauntlet", clue: "An idea in your mind", say: "THAWT", why: "Old English thoht sounded the GH as a throaty breath; the sound vanished, the spelling stayed." },
  { w: "BOUGHT", s: [3, 4], cat: "Gauntlet", clue: "Paid for and took home", say: "BAWT", why: "Old English bohte carried a throaty GH; English kept the letters after the sound died." },
  { w: "CAUGHT", s: [3, 4], cat: "Gauntlet", clue: "Grabbed hold of, or trapped", say: "KAWT", why: "Reshaped after teach and taught; its GH was spelled in by analogy and never sounded here." },
  { w: "TAUGHT", s: [3, 4], cat: "Gauntlet", clue: "Showed someone how, in the past", say: "TAWT", why: "Old English tahte sounded the GH; taught keeps the spelling of a sound long gone." },
  { w: "FLIGHT", s: [3, 4], cat: "Gauntlet", clue: "A journey through the air", say: "FLITE", why: "Old English flyht had a throaty GH, kin to German Flucht; only the letters remain." },
  { w: "BRIGHT", s: [3, 4], cat: "Gauntlet", clue: "Shining strongly", say: "BRITE", why: "Old English beorht sounded its GH; bright is its quieter modern spelling." },
  { w: "MIDNIGHT", s: [5, 6], cat: "Gauntlet", clue: "Twelve o'clock at night", say: "MID-nite", why: "Mid plus night: the GH of Old English niht, once a throaty sound, now pure spelling." },
  { w: "TWILIGHT", s: [5, 6], cat: "Gauntlet", clue: "The soft light just after sunset", say: "TWY-lite", why: "Twi-, meaning half, plus light; its GH echoes Old English leoht, sounded long ago." },
  { w: "PSALMIST", s: [0, 3], cat: "Gauntlet", clue: "A writer of sacred songs", say: "SAH-mist", why: "Greek psalmos began with PS and its L later fell silent before M: two silences in one word." },
  { w: "KNIGHTHOOD", s: [0, 3, 4], cat: "Gauntlet", clue: "The rank and code of a knight", say: "NITE-hood", why: "Knight plus hood: Old English cniht sounded K and GH alike; knighthood keeps all three silent letters." },
);

// The six evenings of the Society, each drawing from its own pools.
// Fifteen silent families fill the first five; the sixth is the Gauntlet,
// ten words that each hide two silences (and one that hides three).
export const EVENINGS = [
  { name: "Evening One: First Silence", rank: "Novice of the Hush", cats: ["Silent K", "Silent W"], words: 8, seconds: 16 },
  { name: "Evening Two: Ghosts and Psalms", rank: "Keeper of Quiet Letters", cats: ["Silent GH", "Silent P", "Silent G"], words: 8, seconds: 14 },
  { name: "Evening Three: The Quiet Middle", rank: "Fellow of the Society", cats: ["Silent B", "Silent T"], words: 8, seconds: 13 },
  { name: "Evening Four: Soft Landings", rank: "Master of Silence", cats: ["Silent L", "Silent H", "Silent N"], words: 8, seconds: 12 },
  { name: "Evening Five: Deep Quiet", rank: "Warden of the Deep Quiet", cats: ["Silent S", "Silent C", "Silent U", "Silent D", "Silent M", "Silent K + GH"], words: 8, seconds: 11 },
  { name: "Evening Six: Grand Mute Gauntlet", rank: "Grand Mute", cats: ["Gauntlet"], words: 8, seconds: 10 },
];

export function poolForEvening(eveningIndex) {
  const cats = EVENINGS[eveningIndex].cats;
  return WORD_BANK.filter((entry) => cats.includes(entry.cat));
}

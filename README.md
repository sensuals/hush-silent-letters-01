# HUSH! The Silent Letter Society

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/sensuals/hush-silent-letters-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/sensuals/hush-silent-letters-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Some letters refuse to speak. HUSH! is a small, complete word game about the ones that don't: the K in KNIGHT, the B in DEBT, the S that snuck into ISLAND. Built for the [make.fun word game bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01), it runs offline in a desktop browser from its own static files — no libraries, no network, sounds synthesized with WebAudio.

## How it plays

- **The twist:** every word hides silent letters. You hear the word spoken (a plain respelling is on screen), read its clue, and stamp the missing quiet letters back into the glowing slots before the ink fades.
- **Feedback on every move:** a right letter stamps in gold with a thud and grows your streak; a wrong one shakes, costs two seconds, and breaks the streak. Three wrong guesses or an empty timer costs a quill. Three quills carry you through an evening of eight words. Stuck? A Society hint first tells you where the silent letter hides, then narrows the tray — each hint costs 15 points and the flawless bonus, never a quill.
- **Learn why:** after each word the Society explains the silence — scholars adding the B to DEBT from Latin, Flemish printers giving GHOST its H, Woden losing his D in WEDNESDAY.
- **Six evenings, six ranks:** Silent K and W first, then GH, P and G, the quiet middles B and T, soft L, H and N, a fifth evening of S, C, U, D, M ending on KNIGHT and its three silences — and then the Gauntlet: ten words that each hide two silences at once, closing on KNIGHTHOOD. Finish an evening to earn its rank, from Novice of the Hush to Grand Mute. The title screen carries the Society Atlas, all fifteen silent families at a glance, and every reveal tallies how the word's family is faring tonight.
- **125 words** across fifteen silent families plus the Gauntlet, each with a clue, a spoken respelling, and its own short story of why the letter went quiet.

## Controls

- **Mouse:** click a letter tile to stamp it into the next silent slot
- **Keys A–Z:** stamp that letter
- **Enter:** continue past a reveal
- **Sound button:** mute or unmute the synthesized stamp, buzz and chimes

## Run it

Serve `game/` with any static file server and open `index.html`, or open the file directly in a desktop browser. No install, no network.

## Source layout

- `game/src/words.js` — the 125-word bank: silent slots, clues, respellings, stories, the fifteen families, the Gauntlet, and the six evenings
- `game/src/round.js` — evening rules: scoring, streaks, quills, hints, per-family tallies, word outcomes
- `game/src/tiles.js` — letter tiles: the needed letters plus believable decoys
- `game/src/timer.js` — the fading-ink countdown
- `game/src/render.js` — HUD, word slots, tiles, reveal card, end screen
- `game/src/input.js` — keyboard play
- `game/src/audio.js` — synthesized stamp, buzz and chime sounds
- `game/src/random.js` — shuffling helpers
- `game/src/main.js` — boot, screen flow, and wiring
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to the output and writes `dossier.json`

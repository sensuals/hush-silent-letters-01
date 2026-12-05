# HUSH! The Silent Letter Society — silent letters are weapons

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/sensuals/hush-silent-letters-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/sensuals/hush-silent-letters-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Some letters refuse to speak. HUSH! is a small, complete word game about the ones that don't: the K in KNIGHT, the B in DEBT, the S that snuck into ISLAND. Built for the [make.fun word game bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01), it runs offline in a desktop browser from its own static files — no libraries, no network, sounds synthesized with WebAudio.

## How it plays

- **The twist:** build words from a rack of nine letters. A word hiding a silent letter scores **triple** and **mutes the rival scribe** for four seconds. Silent letters are weapons: hunt them to race faster while your rival stands quiet.
- **Feedback on every move:** the preview line prices each word before you cast it (letters, length bonus, ×3 silent, streak multiplier), silent letters turn gold in the tray, and every cast lands with a score popup. A rejected word costs 3 seconds and breaks your streak.
- **The race:** a rival scribe casts on a timer toward the same evening target. First to the target wins the evening; when time runs out, the higher score wins. Three contracts per evening (cast silent words, reach a streak, mute the rival…) pay a +50 Society Seal when all three are done.
- **Learn why:** after every silent cast, the Society explains the silence — scholars adding the B to DEBT from Latin, Flemish printers giving GHOST its H, Woden losing his D in WEDNESDAY.
- **Six evenings, six ranks:** targets and rival speed climb from Novice of the Hush to Grand Mute. The title screen carries the Society Atlas, all fifteen silent families at a glance. Racks are dealt around a silent seed word, so a silence is always within reach, and refills keep the table playable.

## Controls

- **Mouse:** click rack tiles to build, click tray tiles to lift them back
- **Keys A–Z:** place that letter · **Enter:** cast · **Backspace:** lift · **Esc:** clear
- **Hint (−15):** points at a silent word hiding in the rack · **Sound button:** mute or unmute

## Run it

Serve `game/` with any static file server and open `index.html`, or open the file directly in a desktop browser. No install, no network.

## Source layout

- `game/src/silent.js` — the silent-letter lexicon: positions, families, why-stories, and the spelling patterns that extend the bonus
- `game/src/scoring.js` — letter values, length bonus, the silent triple, streak multipliers, the preview line
- `game/src/rack.js` — rack dealing around silent seeds, refill fairness, the signature index that finds playable words
- `game/src/rival.js` — the rival scribe's race clock, mute state, and the six evenings
- `game/src/contracts.js` — the three commissions per evening and the Society Seal
- `game/src/render.js` — race bars, tiles, contracts, why-card, history
- `game/src/audio.js` — synthesized stamp, chime and buzz sounds
- `game/src/main.js` — boot, screen flow, input, and the evening state machine
- `game/vendor/english-lexicon.js` — vendored English word list (dwyl/english-words, 3–9 letters), the dictionary the game accepts
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to the output and writes `dossier.json`

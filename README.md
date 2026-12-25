# Pip: Lost for Words

Pip: Lost for Words is an original turn-based word-battle game, vibe coded by Siddharth Menon with Claude and Gemini. You play as Pip, a sly fox, and every word you spell on a 4x4 letter board is an attack on the creatures who stole the forest’s words. The better your vocabulary, the harder you hit.

**Play it now:** https://whattamenon.github.io/pip-lost-for-words/ (desktop browser, wide screen)

The game is still being built. What you can play now is an early version, and the full game will grow in this same repo, one area at a time.

## The story

Deep in a forest of chatty animals stands an old library tower, guarded by runes. One evening Pip, a sly young fox, dozed off there over his books.

While he slept, the snake sorcerer Malzhaar slithered through the forest and stole every word. Pip’s friends woke up silent, unable to say a single thing. The runes had kept the tower safe, so Pip is the only one left who still has his words.

Malzhaar has left a boss to guard each part of the forest: Craww the Gag Crow in Crow’s Orchard, the Wax Warden in Candle Marsh, the Hollow Choir in Echo Chapel, Mother Murmur in Paper Glade and Tangle in Webwood. Pip sets out from the rune tower to beat each one, win back his friends’ words and face Malzhaar in his own tower, one letter at a time.

## How to play

1. Tap letter tiles in any order to spell a word of 3 letters or more.
2. Press Attack. Longer words and rarer letters do more damage.
3. The enemy then hits Pip and uses its power on your tiles.
4. A word of 5 or 6 letters leaves a special tile on the board: heal, shield or poison. A word of 7 letters or more leaves a stronger gold one.
5. When a boss drops to zero hearts it is stunned. Type words before the bar runs out to finish it. Each word buys a little time. A miss gives the boss a heart back.
6. Press Shuffle when the board gives you nothing. There is no timer outside the finisher.

## The forest

| Area | Boss | Boss power | Playable now |
|---|---|---|---|
| Crow’s Orchard | Craww the Gag Crow | Pecks tiles grey for a round | Yes |
| Candle Marsh | Wax Warden | Seals tiles with wax | Yes |
| Echo Chapel | Hollow Choir | Hushes a row until a 5 letter word cracks a mask | Yes |
| Paper Glade | Mother Murmur | Flips tiles backwards | Not yet |
| Webwood | Tangle | Webs two tiles together | Not yet |
| Malzhaar’s tower | Malzhaar | Uses every boss power, then steals tiles with his lantern | Not yet |

Each area has three minion fights before its boss, and each area is a step harder than the last. Beating a boss earns a relic. You can equip two relics at a time in the rune tower.

## What’s playable now

- Title screen, a five-picture intro story, the rune tower home and the forest map
- Three of six areas playable: 12 fights
- A tutorial fight the first time you play
- Easy, Normal and Hard
- Three relics to earn and equip
- Progress saved in your browser, on that device only
- Music and sound effects, with one button to mute both

Coming next, in this same repo: the last three areas and Malzhaar, rune tower upgrades and a phone layout.

The full history of changes is in [CHANGELOG.md](CHANGELOG.md).

## Built with

- Plain HTML, CSS and JavaScript in one page, with no framework and no build step
- Fonts: Fredoka and IM Fell English, from Google Fonts
- Word list: the word-list package (version 3.1.0), cut to words of 3 to 12 letters, with slurs removed

To run it on your own computer, download the repo and serve the folder with any local web server, for example `python -m http.server`, then open http://localhost:8000.

## Credits and license

Created by Siddharth Menon. Vibe coded with Claude and Gemini. Sound effects with help from ElevenLabs (elevenlabs.io). The code is under the MIT license.

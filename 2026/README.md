# Oudjaarsquiz 2026

Open `index.html` in Chrome or Edge and press **F11** for full screen. Everything works offline.

## Controls

| Key | What it does |
| --- | --- |
| `→` / `←` | next / previous screen |
| space | reveal, sharpen (pixel round), play or pause (songs). During an animation it skips to the end |
| `S` | scoreboard: change points and names, or start a new game |
| `M` | sound effects on or off |
| `R` | calm mode: no shaking, flashing or glitching |

On the team screen, `Enter` goes to the next name field.

**Geo answers:** the first team is already selected. Click the map once per team, in order.
Click a team name to redo its pin, and click it once more to remove the pin. A team with
no guess: click the next team's name. Then press space. Closest gets 3, then 2, then 1, automatically.

**All other points** you enter yourself with `S`:

| Round | Points |
| --- | --- |
| Text, quote | 1 per correct answer |
| Pixel | the value shown when the team wrote its answer down (3, 3, 2, 2, 1) |
| Songs | 1 for the title, 1 for the artist |
| Finale | add the bet (1 to 3) if right, **subtract** it if wrong |

**Midnight:** if the page is open at 00:00, a "Gelukkig Nieuwjaar" banner appears for 12
seconds. To switch that off, set `midnight` in `quiz-data.js` to a date in the past.

## Before the real quiz

Press `S` and choose **Nieuw spel**. This clears test scores and revealed answers. Team names stay.

## Adding real content

1. Fill in the `[brackets]` in [`../docs/quiz.md`](../docs/quiz.md).
2. Put photos and mp3s in `2026/media/`. File names must match exactly. Avoid spaces.
3. Ask Claude: *"Regenerate quiz-data.js from quiz.md."* Or edit `quiz-data.js` by hand.
4. Reload the page, then walk through every screen once. A missing file shows a red
   "Bestand ontbreekt" box with the path it expected.

`quiz-data.js` has one entry per round in `rounds`. Add as many `questions` as you like.

```js
// text (open: leave out options. image is optional)
{ question: '...', options: ['een', 'twee', 'drie', 'vier'], answer: 'twee', image: 'media/foto.jpg' }

// quote (options are optional)
{ quote: '...', options: ['...', '...'], answer: 'Naam' }

// pixel
{ image: 'media/foto.jpg', answer: '...' }

// geo
{ image: 'media/foto.jpg', map: 'media/nederland.png', bounds: [3.0, 50.7, 7.4, 53.7],
  location: [52.3731, 4.8926], answer: 'Amsterdam' }

// audio
{ audio: 'media/liedje.mp3', answer: 'Titel', artist: 'Artiest' }

// wager (options and image are optional)
{ question: '...', answer: '...' }
```

Every question can also have `note: '...'`, shown under the answer at the reveal (the
`toelichting` lines). For "put in order" questions, give `options` and an answer like
`'C, D, A, B'`.

Two maps are ready to use:

| `map` | `bounds` (west, south, east, north) |
| --- | --- |
| `media/nederland.png` (or `.jpg`) | `[3.0, 50.7, 7.4, 53.7]` |
| `media/wereld.png` (or `.jpg`) | `[-180, -90, 180, 90]` |

`location` is latitude, then longitude. In Google Maps, right-click a spot and click the
coordinates to copy them in that order.

A typing mistake in `quiz-data.js` (a missing comma or quote) makes the page say it could not
load the file. An apostrophe inside text needs double quotes around it: `"'s avonds"`.

## Tests

`node --test` in this folder checks the scoring and saved-game logic.

Map data: [Natural Earth](https://www.naturalearthdata.com/), public domain.

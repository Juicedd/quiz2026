# DESIGN.md: Oudjaarsquiz "Neon Arcade"

Apply this on top of the existing quiz app. Do not change the structure of
`quiz-data.js` or the controls (arrows, space, S). UI text is Dutch.

## 1. Direction

An 80s arcade game show that has completely lost control. Neon, synthwave,
CRT screen. Every transition and reveal is an event. **The one exception:
while a question is being read, the text stands still and is easy to read.**

Target: a TV at 16:9, read from 5 meters. Design on a 1280x720 stage and
scale it to the window with `transform: scale()`.

## 2. Offline (hard requirement)

No CDN, no Google Fonts links. Put fonts and libraries in `./vendor` and load
them with relative paths. Must work from `file://`.

- Fonts: Monoton, Space Grotesk 500/700 (woff2, e.g. from `@fontsource`)
- `gsap` (timelines, FLIP) and `canvas-confetti` (bursts, fireworks)

## 3. Tokens

```css
:root {
  --bg: #08041a;
  --bg-2: #2a0850;
  --panel: #140a33;
  --cyan: #00f0ff;
  --magenta: #ff2bd6;
  --green: #39ff88;   /* correct answer only */
  --yellow: #ffd319;
  --sun: #ff2975;
  --text: #ffffff;
  --ink: #08041a;     /* text on neon fills */

  --fast: 250ms;
  --med: 600ms;
  --slow: 1600ms;
  --pop: cubic-bezier(.2, 1.9, .4, 1);
  --wipe: cubic-bezier(.7, 0, .2, 1);
}
```

| Use | Font | Size on 1280x720 |
|---|---|---|
| Titles, round names, banners only | Monoton, uppercase | 74 to 150px |
| Question | Space Grotesk 700 | 44 to 52px |
| Answers, scores | Space Grotesk 700 | 28 to 32px |
| Kickers | Space Grotesk 700, letter-spacing 8px | 22px |

Never set a question or answer in Monoton. It is unreadable at length.

Glow: `text-shadow: 0 0 12px C, 0 0 40px C` and
`box-shadow: 0 0 18px C, inset 0 0 18px C`.

## 4. Background layers (always running, back to front)

1. Vertical gradient `--bg` to `--bg-2`
2. Sunset sun, 500px, horizontal stripe mask, slow pulse, opacity .3
3. Warp starfield on canvas: streaks flying out from the center
4. Two laser beams sweeping -55deg to 55deg
5. Floating wireframe squares and circles that rotate
6. Perspective grid floor scrolling toward the viewer
7. Scanlines and vignette overlay, `pointer-events: none`

While a question is on screen, dim layers 3 to 5 to 40% and halve their speed.

## 5. Animation catalogue

| Moment | Animation | Duration |
|---|---|---|
| App start | CRT power-on, "3, 2, 1" slams in, title letters drop and spin one by one with hue cycling | 3.5s |
| Idle on title | Title glitches every few seconds (RGB split), "DRUK OP SPATIE" blinks | loop |
| Round intro | 8 slats wipe in, "RONDE N" zooms from 5x, round name follows | 1.8s |
| Question in | Kicker types out, question zooms in, answers slide in from alternate sides with skew | 1.2s |
| Reveal | Stage shake, one white flash, 3 shockwave rings, 150 pixel sparks, correct answer turns green and throbs, others shrink and fade, "CORRECT!" banner | 1.5s |
| Scoreboard | Bars grow with overshoot, points count up, rows swap places (GSAP Flip), "+3" floats up from each gaining team, leader gets an SVG crown | 2.5s |
| Winner | Drumroll shake, teams revealed from last to first, then "HIGH SCORE", fireworks and continuous confetti | 8s, then loop |

## 6. Per round: accent and signature effect

| Type | Accent | Signature effect |
|---|---|---|
| text (Dit was 2026) | cyan | News ticker across the bottom |
| quote (Wie zei het?) | magenta | Quote types out with a cursor, reveal slams the name in like a "PLAYER SELECT" card |
| pixel (Pixelreveal) | green | Each sharpen step glitches the image; an "points left" meter drains |
| geo (GeoGuessr) | yellow | Pins drop with a bounce, dashed lines draw to the true spot, distances count up, radar ping on the target |
| audio (AI-liedjes) | magenta + cyan | Equalizer bars and a spinning record while playing (Web Audio analyser; fall back to fake bars on `file://`) |
| wager (Finale) | yellow + red `#ff3b3b` | "DUBBEL OF NIETS" warning stripes, coins falling, heartbeat pulse |

## 7. Optional sound

Generate with Web Audio oscillators, no files: blip on navigate, rising
arpeggio on reveal, fanfare for the winner. `M` mutes. Never play effects over
an audio question.

## 8. Rules

- Space during an animation skips to its end state. The host never waits.
- Animate only `transform` and `opacity`. Particles go on one `<canvas>`,
  max 400 alive. Target 60fps on a laptop.
- Remove finished particles and kill GSAP timelines on slide change.
- No more than 3 flashes per second, ever (photosensitivity).
- `R` toggles "rustige modus": no shake, no flash. Also honour
  `prefers-reduced-motion`.
- Long team names and questions must wrap or shrink, never overflow.
  Test with 10 teams.

## 9. Build order (stop whenever time runs out)

1. Tokens, fonts, background, scaling
2. Question in and reveal
3. Round intro and scoreboard
4. Winner sequence
5. Per-round signature effects
6. Sound

After each step, check that all dummy questions still work.
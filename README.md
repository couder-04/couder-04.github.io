# couder-04.github.io

Personal engineering portfolio of **Parth Tomar** (`B.Tech CSE '29 @ IIT Patna`): [couder-04.github.io](https://couder-04.github.io)

Plain HTML/CSS/JS — zero build step, zero frameworks. Graphic cel-ink design system (`2px` solid ink linework, flat 2D cel shadows, drafting-paper micro-grid, and generous editorial whitespace).

## Structure

Everything renders declaratively from **`data.js`**:

| Section | `data.js` Key |
| --- | --- |
| Identity, concise bio, honor strip, links | `profile` |
| 6 flagship systems + on-demand architecture modal (`01 // SELECTED WORK`) | `featured` |
| 4 key impact metrics & 6 experience/leadership roles (`02 // IMPACT & ROLES`) | `metrics`, `experience` |
| Interactive 25,000-image 6-architecture comparator + lab archive (`03 // LAB`) | `visionBench`, `lab` |
| Connected technical stack (`04 // STACK`) | `stack` |

## Interactive Features

- **5 Cel-Ink Palettes**: *Editorial Studio Paper* (`paper`, default), *Cel Noir* (`noir`), *Drafting Cobalt* (`cobalt`), *Sage Ink* (`forest`), and *Graphic Crimson* (`crimson`) — switch via navbar swatches, `T`, or `⌘K`.
- **Tri-Engine Interactive Console (`H` to cycle)**:
  - `dhav_hy · 50Hz`: 2D cel-shaded wheeled-quadruped locomotion simulator with `vx` throttle, 4-expert supervisor cross-fade bars, terrain switcher, pitch oscilloscope, and click-to-push (`250 N`) recovery.
  - `cortex · mlp`: live Adam backprop trainer (`2→6→6→1`) with interactive click-to-add decision boundary samples.
  - `unihelp · a2a`: live 7-service A2A router and prompt-cache simulator (`45K req/day` burst test).

## Local Preview

```bash
python3 -m http.server 8000
```

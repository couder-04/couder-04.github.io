# couder-04.github.io · Toon Lab Edition 🎨

Personal engineering comic-style portfolio of **Parth Tomar** (`CSE '29 @ IIT Patna`): [couder-04.github.io](https://couder-04.github.io)

Plain HTML/CSS/JS. Zero build step, zero frameworks — cel-shaded cartoon aesthetic, tactile ink outlines, hard 3D offset shadows, halftone Ben-Day textures, and squishy button physics.

## Architecture & Data

Everything renders declaratively from **`data.js`**:

| Panel | `data.js` Key |
| --- | --- |
| Identity, speech bubbles, cycling sticker builds, links, resume | `profile` |
| Comic-panel media bento showreel (`PANEL #01 // SYSTEMS IN MOTION`) | `showreel` |
| 6-cell measured impact metrics (`PANEL #02 // ORIGIN STORY`) | `metrics` |
| 6 competition & release trophies (`PANEL #02 // ORIGIN STORY`) | `honors` |
| Quest log & IIT Patna leadership timeline (`PANEL #03 // QUESTS`) | `experience` |
| LinkedIn engineering post reach & community telemetry | `communityPulse` |
| 10 flagship inventions with cartoon SVG plates & blueprint modals | `featured` |
| Interactive 25,000-image 6-architecture Boss Arena (`PANEL #05 // LAB`) | `visionBench` |
| Lab gadgets & weekend experiments | `lab` |
| Connected interactive cartoon toolbelt (`PANEL #06 // TOOLBELT`) | `stack` |

## Cartoon & Interactive Features

- **6-Palette Cartoon Paint Studio**: *Sunday Toon Paper* (`toon`, default), *Arcade Night Toon* (`arcade`, dark cel-shaded), *Cosmic Kurzgesagt* (`kurz`), *Action Manga Ink* (`manga`), *Mint & Tangerine Toon* (`matcha`), and *Cartoon Blueprint* (`blueprint`) — switch via navbar paint blobs, `T`, or `⌘K`.
- **Tri-Engine Interactive Cartoon Hero HUD (`H` to cycle)**:
  - `🐾 dhav_hy · 50Hz`: cel-shaded wheeled-quadruped robot dog simulator with expressive visor LED eyes, bouncing antenna, puffing cartoon dust clouds, `vx` throttle, 4-expert supervisor bars, terrain switcher, and click-to-boop **`POW! 250N!`** comic starburst recovery.
  - `🧠 cortex · mlp`: live cel-shaded Adam backprop trainer (`2→6→6→1`) with interactive click-to-drop decision boundary dots.
  - `⚡ unihelp · a2a`: live 7-service cartoon A2A agent router & semantic prompt-cache simulator (`45,000 req/day` ZAP burst test).

## Local Preview

```bash
python3 -m http.server 8000
```

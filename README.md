# couder-04.github.io

Personal engineering portfolio of **Parth Tomar** (`CSE '29 @ IIT Patna`): [couder-04.github.io](https://couder-04.github.io)

Plain HTML/CSS/JS. Zero build step, zero frameworks.

## Architecture & Data

Everything renders declaratively from **`data.js`**:

| Section | `data.js` Key |
| --- | --- |
| Identity, headline, cycling builds, links, resume | `profile` |
| Plate-style media bento showreel (`01 / IN MOTION`) | `showreel` |
| 6-cell measured impact metrics (`02 / ABOUT`) | `metrics` |
| 6 competition & release honors (`02 / ABOUT`) | `honors` |
| Work experience & IIT Patna leadership timeline (`03 / FIELD LOG`) | `experience` |
| LinkedIn engineering post reach & community telemetry | `communityPulse` |
| 10 flagship showcases with visual Plates & architecture specs | `featured` |
| Interactive 25,000-image 6-architecture comparator (`05 / LAB`) | `visionBench` |
| Lab experiments & side quests | `lab` |
| Connected interactive technology stack (`06 / STACK`) | `stack` |

## Visual & Interactive Features

- **6-Palette Theme Studio**: *Solid Dark Blue & Black* (`navy`, default), *Crimson Red & Black* (`crimson`), *Obsidian Emerald*, *Midnight Cobalt*, *Carbon Ember*, and *Editorial Daylight* — switch via navbar swatches, `T`, or `⌘K`.
- **Tri-Engine Interactive Hero HUD (`H` to cycle)**:
  - `dhav_hy · 50Hz`: blind 2D wheeled-quadruped locomotion simulator with `vx` throttle, 4-expert supervisor cross-fade bars, terrain switcher, IMU pitch oscilloscope, and click-to-push (`250 N`) recovery.
  - `cortex · mlp`: live Adam backprop trainer (`2→6→6→1`) with interactive click-to-inject 2D decision boundary points.
  - `unihelp · a2a`: live 7-service multi-agent A2A router & semantic prompt-cache simulator (`45,000 req/day` burst test).
- **Systems-in-Motion Plate Showreel**: media-forward bento grid with precision registration corners, live footage/SVG blueprints, KPI badges, and one-click Specs deep-dives.
- **Experience, Leadership & Community Pulse**: filterable timeline (Elevatics AI, GDGoC IITP, NJACK, Team Phoenix Robocon '26, QTC, ACC) paired with technical writing reach bars.
- **Interactive 6-Architecture VisionBench Arena**: compare PyTorch LogReg, SVM, Custom 1M CNN, ResNet-34, EfficientNet-B0, and ViT-Base/Patch16-224 across Accuracy, F1, Latency, Params, and GFLOPs on 25,000 images.

## Local Preview

```bash
python3 -m http.server 8000
```

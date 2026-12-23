# couder-04.github.io

Personal site of **Parth Tomar**: [couder-04.github.io](https://couder-04.github.io)

Plain HTML/CSS/JS. No build step, no frameworks.

## Updating

Almost everything lives in **`data.js`**:

| what | where |
| --- | --- |
| bio, statement, cycling builds, links, resume | `profile` |
| 4-column measured impact metrics in About | `metrics` |
| recognition & competition cards | `honors` |
| "▸" engineering highlights | `highlights` |
| alternating display marquee words | `marquee` |
| flagship showcases (`code`, `media`, `links`, `specs`) | `featured` |
| lab & benchmark cards (`cat` drives filters + instant search) | `lab` |
| connected stack (`{ name, used, projects }`) | `stack` |

Push to `main` and GitHub Pages redeploys automatically.

## Features

- **4-Palette Theme Studio**: *Obsidian Emerald* (default), *Midnight Cobalt*, *Carbon Ember*, and *Editorial Daylight* — switch via navbar swatches, `T`, or `⌘K`
- **Dual-Engine Interactive Hero HUD (`H` to toggle)**:
  - `dhav_hy.pt · 50Hz`: interactive 2D wheeled-quadruped blind locomotion simulator with live `vx` throttle (`1.0–8.2 m/s`), 4-expert supervisor cross-fade bars (`ROLL`, `CLIMB`, `MID`, `HIGH`), stairs/rough/payload terrains, IMU pitch trace, and click-to-push (`250 N`) disturbance recovery
  - `train.py · mlp`: theme-aware live Adam backprop visualizer (`2→6→6→1`) on circles/moons/XOR — click anywhere in the 2D boundary plot to inject live training samples
- **Architecture & Benchmarks Drawer**: open `Specs & Arch` on any flagship project for system diagrams, measured benchmarks, and copyable CLI/code snippets
- **Lab Search & Star Sorting**: filter by category, search by keyword/tag, or sort by live GitHub star count
- **Connected Stack Explorer**: hover or pin any tool to inspect how it was used and jump straight to the corresponding build
- **Keyboard-first Navigation**: `?` shortcuts sheet, `0–5` section jumps, `⌘K` / `/` command palette, `T` palette cycle, `H` HUD sim switch, `A` `[agent]` LLM Markdown view, and `↑ ↑ ↓ ↓` wireframe inspector

## Local preview

```bash
python3 -m http.server 8000
```

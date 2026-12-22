# couder-04.github.io

Personal site of **Parth Tomar**: [couder-04.github.io](https://couder-04.github.io)

Plain HTML/CSS/JS. No build step, no frameworks.

## Updating

Almost everything lives in **`data.js`**:

| what | where |
| --- | --- |
| bio, statement, cycling builds, links, resume | `profile` |
| 4-column impact metrics in About | `metrics` |
| hero "▸" lines | `highlights` |
| alternating display marquee words | `marquee` |
| flagship showcases (supports `code` + `media`) | `featured` |
| smaller project cards (`cat` drives filter chips) | `lab` |
| interactive stack (`{ name, used }`) | `stack` |

Push to `main` and GitHub Pages redeploys automatically.

## Features

- kinetic variable-width `Anybody` typography with interactive hero letters & cycling build roles
- live MLP (`2→6→6→1`, Adam) training in real time on circles/moons/XOR with forward/backward pulses and a 2D decision boundary
- flagship work showcases with inline code snippets, live demo visuals, and contextual `OPEN ↗` cursor
- interactive stack — hover or tap any tool to see where it was used
- keyboard navigation: `?` shortcuts sheet, `0–5` section jumps, `⌘K` / `/` command palette, `T` theme, `A` `[agent]` Markdown mode, and `↑ ↑ ↓ ↓` blueprint wireframe inspector

## Local preview

```bash
python3 -m http.server 8000
```

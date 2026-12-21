# couder-04.github.io

Personal site of **Parth Tomar**: [couder-04.github.io](https://couder-04.github.io)

Plain HTML/CSS/JS. No build step, no frameworks.

## Updating

Almost everything lives in **`data.js`**:

| what | where |
| --- | --- |
| bio, links, resume | `profile` |
| hero "▸" lines | `highlights` |
| big numbered projects | `featured` |
| small project cards | `lab` (the `cat` field drives the filter chips) |
| skills | `stack` |

Push to `main` and GitHub Pages redeploys on its own.

## Features

- live MLP (`2→6→6→1`, Adam) training in real time on circles/moons/XOR with forward/backward pulses and a live 2D decision boundary
- live GitHub stats (repos, stars, languages, last push)
- `⌘K` / `/` command palette
- light/dark theme
- `[agent]` mode, a plain-markdown view for LLMs (also at `/#agent`)

## Local preview

```bash
python3 -m http.server 8000
```

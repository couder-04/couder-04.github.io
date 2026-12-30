# couder-04.github.io

My portfolio site, drawn as pixel art: [couder-04.github.io](https://couder-04.github.io)

Plain HTML, CSS and JavaScript, with no build step.

| File | What it does |
| --- | --- |
| `index.html` | All the text and links |
| `style.css` | Pixel frames, layout, and the morning and night themes |
| `script.js` | Theme switch, menu, game drawing and controls, the `agent.md` panel and the pull request list |
| `game.js` | Rules of the robot dog game: speed, obstacles, batteries and collisions |
| `llms.txt`, `agent.md` | Plain text summary and notes for AI tools |
| `art/build.py` | Draws the mountains, trees, sun and moon into `assets/px/` |
| `assets/banners/` | Project banners, drawn by [`scripts/banners.py`](https://github.com/couder-04/couder-04/blob/main/scripts/banners.py) in the profile repository |
| `oss.json` | Saved pull request data. The page loads newer data from [couder-04/couder-04](https://github.com/couder-04/couder-04) when there is any |

## Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Redraw the art

```bash
python3 art/build.py
```

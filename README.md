# <img src="kinzo-icon.svg" alt="Kinzo icon" width="64" height="64" align="absmiddle"> Kinzo Jump

**English** | [Português](README.pt-BR.md)

An endless runner: help Kinzo, a little ginger dog, race along the trail, dodge obstacles, and see how far you can go.

## How to play

- Click **Start Adventure** or press **Space**.
- Use the arrow keys:
  - **←** slows Kinzo down.
  - **→** speeds him up — needed to jump over large rocks.
  - **↑** jumps over rocks and perched crows.
  - **↓** makes Kinzo crawl under tables and dodge swooping crows.
- Press **Esc** or **P** to pause or resume.
- Choose English or Portuguese from the language selector beside the pause button; your choice is saved in the browser.

On-screen touch controls are also available on mobile devices.

## Install and play offline

In supported browsers, use **Install app** to add Kinzo Jump to your home screen. On mobile devices, you can also use the browser's install or “Add to Home Screen” option. After the game has loaded once while online, it can be opened and played offline.

## Along the trail

- Parallax mountains and trees, with the scenery darkening as evening falls.
- Rocks in different sizes and tables with cats.
- Crows that appear as the adventure progresses: some swoop down, while a few may land on the trail and need to be jumped over.
- Distance and best score, saved in the browser.

## Run locally

No dependencies or build step are required. Open `index.html` in a browser, or start a static server from the project directory:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Technologies

- HTML, CSS, and vanilla JavaScript.
- SVG vector illustrations.
- DM Sans and Fredoka fonts are loaded from Google Fonts; fallback fonts are used when offline.

## Files

- `index.html` — page structure and SVG scene.
- `kinzo-icon.svg` — Kinzo's circular face icon, used as the logo and favicon.
- `style.css` — styles and responsive layout.
- `game.js` — controls, animations, obstacles, and game rules.
- `manifest.webmanifest` and `service-worker.js` — PWA installation and offline support.
- `kinzo-icon-192.png` and `kinzo-icon-512.png` — installation icons.

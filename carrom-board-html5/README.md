# Carrom Board HTML5

A browser-based Carrom board game built with HTML, CSS, JavaScript, and HTML5 canvas.

## Current state

This project is a lightweight static game. It does not need a build step or backend service to run.

## How to run

1. Place the project in any static web server root.
2. Open `carrom.html` in a browser.

### Local options

- XAMPP: place the folder under `htdocs` and open `http://localhost/carrom-board-html5/carrom.html`.
- Direct file open: open `carrom.html` directly in a modern browser.
- VS Code Live Server: serve the folder and open `carrom.html`.

## Project structure

- `carrom.html`: main game page and UI shell.
- `css/main.css`: layout, board controls, popups, and responsive styling.
- `js/shapeFunc.js`: canvas drawing helpers.
- `js/boardSetup.js`: board rendering, image loading, and coin setup.
- `js/coinFunc.js`: scoring, collisions, sounds, and shared game utilities.
- `js/main.js`: turn flow, striker control, AI mode, and gameplay loop.
- `js/rain.js`: decorative rain background canvas effect.
- `assets/`: images, board textures, backgrounds, and sounds.

## Game controls

- Move the striker with the mouse.
- Click once to place the striker.
- Move the mouse toward the active player direction to aim.
- Click again to shoot.
- Press `Esc` before shooting to reposition the striker.

## Modes

- `Player vs AI` is enabled by default.
- You can switch to `Player vs Player` from the start popup.

## Known limitations

- The codebase still uses several global variables and tightly coupled script files.
- There are no automated gameplay tests yet.
- The AI is heuristic-based and not fully strategic.

## Recommended next improvements

- Split game state from rendering logic.
- Add automated checks for scoring and win conditions.
- Replace legacy jQuery interactions with plain modern JavaScript.
- Add touch controls for mobile play.

## References

- AI targeting inspiration: https://jsfiddle.net/justin_c_rounds/Gd2S2/light/

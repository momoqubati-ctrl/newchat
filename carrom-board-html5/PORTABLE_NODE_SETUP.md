# Portable Node.js Setup

This project can run with a local portable Node.js copy inside `.local-node` without installing Node system-wide.

## Recommended version

As of April 21, 2026, the latest LTS listed on the official Node.js download page is `v24.15.0 LTS`.

- Official download page: https://nodejs.org/en/download
- Windows x64 zip for v24.15.0: https://nodejs.org/dist/v24.15.0/node-v24.15.0-win-x64.zip
- Version archive page: https://nodejs.org/en/download/archive/v24.15.0

## Steps

1. Download `node-v24.15.0-win-x64.zip`.
2. Extract it into this project folder:

   `c:\xampp\htdocs\carrom-board-html5\.local-node\`

3. After extraction, one of these paths should exist:

   `c:\xampp\htdocs\carrom-board-html5\.local-node\node-v24.15.0-win-x64\node.exe`

   or

   `c:\xampp\htdocs\carrom-board-html5\.local-node\current\node.exe`

4. Run dependency install:

   `install-deps.bat`

5. Start the multiplayer server:

   `startserver.bat`

## Notes

- `startserver.bat` now checks `.local-node` first, then falls back to system `node`.
- `install-deps.bat` does the same for `npm`.
- If you want, you can rename the extracted folder to `current` to keep future upgrades simple.

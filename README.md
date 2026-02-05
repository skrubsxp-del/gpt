# Shuffle Player

A lightweight MP3/WAV shuffle player you can run locally.

## Run from the command line

### Option 1: Python launcher (recommended)

```bash
python run_player.py
```

This starts a local server, opens your browser, and keeps running until you press Enter.

### Option 2: Manual static server

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Build a standalone desktop app (optional)

You can bundle the launcher with PyInstaller so it behaves like a desktop app.

```bash
pip install pyinstaller
pyinstaller --onefile --name ShufflePlayer run_player.py
```

The binary will be in `dist/ShufflePlayer` (or `ShufflePlayer.exe` on Windows). Double-click it to launch the player.

## Usage

1. Drop MP3/WAV files into the drop zone or use **Choose files**.
2. Use ⏮/▶/⏭ to navigate.
3. Hit **🔀 Shuffle again** to reshuffle the entire playlist.

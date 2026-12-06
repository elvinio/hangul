# Hangul Builder

A browser-based Korean syllable builder with pronunciation, an offline Korean–English dictionary, and optional online translation. No production dependencies or build step are needed for static hosting.

## Run locally

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). The modular source needs HTTP(S), not a double-click on `index.html`.

To make a single HTML file that can still be opened directly, including offline:

```sh
node scripts/build-standalone.mjs /tmp/hangul-builder.html
```

Open the generated file. Edit the source files, not the generated copy. Online translation still requires internet access; Korean speech depends on the browser and installed voices.

## Verify changes

```sh
node --test
```

Optional Chromium smoke test (serve the app first):

```sh
python3 -m pip install playwright
python3 -m playwright install chromium --only-shell
python3 tests/browser_smoke.py http://localhost:8000/
```

See [AGENTS.md](AGENTS.md) for the code map and [PWA plan](docs/pwa-plan.md) for the next phase.

# Hangul Builder

An installable Korean syllable builder with pronunciation, an offline Korean–English dictionary, and optional online translation. No production dependencies or build step are needed for static hosting.

## Run locally

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). The modular source needs HTTP(S), not a double-click on `index.html`. Use HTTPS in production; localhost also allows the service worker. After the install panel says the app is ready offline, use your browser’s Install option, or Safari’s Share → Add to Home Screen on iPhone/iPad. The dictionary and editor work without a connection after that first online load.

To make a single HTML file that can still be opened directly, including offline:

```sh
node scripts/build-standalone.mjs /tmp/hangul-builder.html
```

Open the generated file. Edit the source files, not the generated copy. Online translation still requires internet access; Korean speech depends on the browser and installed voices.

## Verify changes

```sh
node --test
node scripts/pwa-revision.mjs --check
```

Optional Chromium smoke test (serve the app first):

```sh
python3 -m pip install playwright
python3 -m playwright install chromium --only-shell
python3 tests/browser_smoke.py http://localhost:8000/
python3 tests/pwa_smoke.py
```

See [AGENTS.md](AGENTS.md) for the code map and [PWA plan](docs/pwa-plan.md) for release and update notes.

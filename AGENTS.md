# Working on Hangul Builder

## Where to edit

| Change | Start here |
| --- | --- |
| Page structure, labels, dialogs, controls | `index.html` |
| Visual styling, mobile layout, stable keyboard position | `css/styles.css` |
| Syllable math, ordered jamo tables, compound initial/vowels | `js/hangul.mjs` |
| Pronunciation exceptions, sound changes, romanization, compound finals | `js/pronunciation.mjs` |
| Dictionary normalization, matching/ranking, prediction, import parsing and generated forms | `js/dictionary.mjs` |
| MyMemory requests, debounce, aborts, cache and status messages | `js/translation.mjs` |
| Editor state, event wiring, suggestions UI, storage, saved phrases and speech | `js/app.mjs`; search for its section headers |
| Built-in words only | `data/tourist.mjs`, `data/vocabulary.mjs`, `data/predicates.mjs` |
| Standalone export | `scripts/build-standalone.mjs` |
| Installability, offline and updates | `manifest.webmanifest`, `sw.js`, `js/pwa.mjs`, `icons/`, `docs/pwa-plan.md` |

## Behavior to preserve

- Keep the Unicode order of the 19 initial, 21 vowel and 28 final slots. Keyboard display order is separate. Pronunciation is approximate, not authoritative.
- `committedRows` and the active draft are separate. `editIndex = -1` means no edit; `vowelIndex = -1` means no vowel. The visible phrase can include a draft or edit before it is committed. Exercise auto-add, manual add, and backspace when touching editor state.
- Keep the result and suggestion slots from moving the keyboard while typing. Reuse the existing refresh flow and its render signatures.
- Dictionary order affects ranking. Tourist rows are `ko|en`; general rows are `ko|en|POS|optional Hanja`; predicates are `root|casual|en|POS|optional Hanja`. Add one row per line; do not generate inflections into source data. Avoid inserting a literal pipe into a field. No need to read all data files for unrelated changes.
- Offline lookup precedes cached and online translation in the normal flow. Preserve request invalidation when the phrase changes. Do not render dictionary or translation text as HTML.
- Preserve localStorage keys and formats unless implementing an explicit migration: `hangul-builder-v6-session` (editor/settings, history and favourites), `hangul-builder-dictionary-import-v1` (imported rows), `hangul-builder-v3-translations` (cache). Data is browser-local; do not assume it follows a change of origin.
- Keep the static site deployable beneath a path such as `/hangul/`. Use relative assets, no framework, and no remote dependency for the offline dictionary. The standalone file is generated; never edit or commit it by hand.
- Keep browser and DOM dependencies out of the Hangul, pronunciation and dictionary engines. If adding a runtime module, add it to the standalone export order and the `ASSETS` inventory in `sw.js`. When touching any cached asset or the worker, run `node scripts/pwa-revision.mjs` and commit the updated `sw.js`. Never intercept third-party translations or unrelated navigation. Keep the staged update manual and flush the editor before reloading.

## Run and verify

Run `node --test`; serve with `python3 -m http.server 8000`. See the [README](README.md) for Chromium and standalone checks. For editor changes, test composing several syllables, editing an earlier syllable, and reload; for data changes, test Korean, English and Hanja lookup. For translation, mock MyMemory in automated tests; test real Korean audio separately on a device.

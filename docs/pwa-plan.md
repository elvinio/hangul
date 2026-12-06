# Hangul Builder PWA plan

**Status:** The source split, manifest, install UI and service worker are implemented. The test suite exercises Chromium installability, offline relaunch, same-origin storage, update acceptance and recovery from a failed precache. Physical iOS/Android installation and production rollout are manual release checks.

## 0. Establish the baseline

Keep the dependency-free static site and downloadable one-file export. Preserve the existing storage schemas and offline vocabulary. Capture editor, lookup, history, and online fallback regressions before adding a caching layer.

## 1. Make the hosted app installable

- Add `manifest.webmanifest` linked from `index.html`. Choose a stable relative `id`, `start_url: "./"`, and `scope: "./"`; set names, `display: "standalone"`, background and theme colours. Add 192px and 512px PNG icons and a separate maskable icon; add an Apple touch icon.
- Keep manifest, worker, scripts, icons, and data at relative paths. Test at both `/` and `/hangul/` so a project-site install does not open the account homepage. Register only on HTTPS or localhost; leave the standalone export free of worker registration.
- Use the browser's install UI where supported. Include brief iOS home-screen instructions rather than depending on a browser-specific prompt.

## 2. Support offline launches and safe updates

- Add a root-level `sw.js`. Precache the app shell and the entire local dependency graph (HTML, CSS, all runtime JS and data modules, manifest, icons). Fail installation if any required asset fails, leaving the previous good worker active.
- Use a versioned cache name prefixed specifically for Hangul Builder. For in-scope navigations, serve the matching cached shell, and serve its same-version assets from that cache. Skip foreign origins, non-GET requests, and unrelated same-origin pages. Never cache MyMemory or Google Translate requests/responses in the worker; keep existing app-level cache behavior.
- Keep the old active cache until the user applies the waiting update or all old clients close. Flush the current session before reloading. Other open tabs get a reload notice rather than an automatic reload; all runtime modules are loaded eagerly. Activation cleans up only older caches for this exact scope. After changing a cached asset, run `node scripts/pwa-revision.mjs`. To roll back, redeploy the known-good source and its matching worker revision together; an existing client will see it as a new update.
- In offline mode keep composition, pronunciation text, dictionary search/import, history and favourites available. Show that online translation needs connectivity; browser TTS availability remains device-dependent. First offline launch requires a successful prior online load and worker installation.

## 3. Release checks

- On HTTPS staging, test install, update, and reload with Chromium/Android Chrome and iOS Safari home-screen mode. Check icon appearance and launch scope; test desktop browser behavior without installing. Use the existing Pages project path if applicable; do not change deployment settings as part of this refactor.
- With networking disabled after the first online visit, close and reopen the installed app. Compose/edit a multi-syllable phrase, search in English and Hanja, import a sample file, and check that saved phrases and settings survive reload. Verify new content after updating without clearing storage.
- Validate that upgrading at the same origin preserves existing v6.4 localStorage. Moving from a local file or a different host will not migrate those records automatically; offer export/import as a separate follow-up if needed.
- Verify that online fallback resumes after reconnecting, that network errors are clear, and that the generated standalone HTML still opens from disk.

References: [Web app manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest), [PWA caching](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching), [GitHub Pages site types](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).

"""Chromium PWA regression on a disposable GitHub Pages-style site."""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".mjs": "text/javascript",
        ".webmanifest": "application/manifest+json",
    }

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            # Chromium can cancel other asset requests when atomic precaching fails.
            pass

    def log_message(self, *_):
        pass


def check_pwa(browser, site, url):
    context = browser.new_context(viewport={"width": 390, "height": 844})
    errors = []
    mymemory = []
    def monitor(page):
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda request: mymemory.append(request.url)
                if "api.mymemory.translated.net/" in request.url else None)
        page.route("https://api.mymemory.translated.net/**", lambda route: route.abort())
        return page

    def paste(page, text):
        page.locator("#pasteOpen").click()
        page.locator("#pasteText").fill(text)
        page.locator("#pasteReplace").click()

    def revision():
        return re.search(r"const REVISION = '([0-9a-f]+)'", (site / "sw.js").read_text())[1]

    try:
        page = monitor(context.new_page())
        page.goto(url)
        expect(page.locator("#pwaStatus")).to_contain_text("Ready to use offline", timeout=15000)
        page.wait_for_function("navigator.serviceWorker.controller !== null")
        initial_rev = revision()

        cdp = context.new_cdp_session(page)
        assert cdp.send("Page.getInstallabilityErrors")["installabilityErrors"] == []
        manifest = page.evaluate("async () => (await fetch('./manifest.webmanifest')).json()")
        assert manifest["display"] == "standalone"
        assert all(manifest[key] == "./" for key in ("start_url", "scope", "id"))
        assert {icon["sizes"] for icon in manifest["icons"]} == {"192x192", "512x512"}
        assert any(icon["purpose"] == "maskable" for icon in manifest["icons"])
        assert context.request.get(url + "unrelated").status == 404

        paste(page, "학교")
        page.locator("#fav").click()
        page.locator("#translate").click()
        expect(page.locator("#history")).to_contain_text("학교")
        page.close()
        context.set_offline(True)

        page = monitor(context.new_page())
        response = page.goto(url + "?offline-test=1")
        assert response.from_service_worker
        expect(page.locator("#word")).to_have_text("학교")
        expect(page.locator("#favourites")).to_contain_text("학교")
        expect(page.locator("#history")).to_contain_text("학교")
        page.locator("#searchOpen").click()
        page.locator("#englishQuery").fill("學校")
        expect(page.locator("#englishResults")).to_contain_text("학교")
        page.locator('[data-close="searchDialog"]').click()
        paste(page, "쀍쀍뛟쀍")
        expect(page.locator("#translationStatus")).to_contain_text("online translation needs a connection")
        page.locator("#onlineTranslate").click()
        expect(page.locator("#translationStatus")).to_contain_text("online translation needs a connection")
        assert not mymemory

        context.set_offline(False)
        paste(page, "학교")
        # Leave a draft at update time. Its editor state must persist through reload.
        page.locator("#examples button", has_text="민").click()
        expect(page.locator("#word")).to_have_text("학교민")

        page.wait_for_function("""JSON.parse(localStorage.getItem('hangul-builder-v6-session')).pending""")
        other_tab = monitor(context.new_page())
        other_tab.goto(url)
        expect(other_tab.locator("#word")).to_have_text("학교민")

        # Keep unrelated caches when the worker retires its earlier revision.
        page.evaluate("async () => { await caches.open('unrelated-site-cache'); }")
        index = site / "index.html"
        index.write_text(index.read_text().replace("<h1>", '<h1 data-test-version="2">'))
        css = site / "css" / "styles.css"
        css.write_text(css.read_text() + "\n:root{--pwa-test-version:2}\n")
        subprocess.run(["node", str(site / "scripts/pwa-revision.mjs")], check=True)
        new_rev = revision()
        assert new_rev != initial_rev

        page.evaluate("async () => { await (await navigator.serviceWorker.ready).update(); }")
        expect(page.locator("#pwaUpdate")).to_be_visible(timeout=15000)
        assert page.locator('[data-test-version="2"]').count() == 0
        with page.expect_navigation():
            page.locator("#pwaUpdate").click()
        expect(page.locator('[data-test-version="2"]')).to_be_visible()
        expect(page.locator("#word")).to_have_text("학교민")
        expect(page.locator("#favourites")).to_contain_text("학교")
        assert page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--pwa-test-version')").strip() == "2"
        expect(other_tab.locator("#pwaUpdate")).to_have_text("Reload app")
        assert other_tab.locator('[data-test-version="2"]').count() == 0
        other_tab.close()
        assert sorted(page.evaluate("caches.keys()")) == [
            "hangul-builder:" + url + ":" + new_rev, "unrelated-site-cache",
        ]

        # A partial deployment must not replace the good shell.
        index.write_text(index.read_text().replace('data-test-version="2"', 'data-test-version="3"'))
        subprocess.run(["node", str(site / "scripts/pwa-revision.mjs")], check=True)
        (site / "icons" / "icon-512.png").unlink()
        result = page.evaluate("""async () => {
            const registration = await navigator.serviceWorker.ready;
            return await new Promise((resolve, reject) => {
                const timeout = setTimeout(() => reject(Error('No worker state change')), 8000);
                registration.addEventListener('updatefound', () => {
                    const worker = registration.installing;
                    worker.addEventListener('statechange', () => {
                        if (worker.state === 'redundant' || worker.state === 'installed') {
                            clearTimeout(timeout);
                            resolve(worker.state);
                        }
                    });
                }, {once: true});
                registration.update().catch(() => {});
            });
        }""")
        assert result == "redundant"
        context.set_offline(True)
        assert page.reload().from_service_worker
        expect(page.locator('[data-test-version="2"]')).to_be_visible()
        expect(page.locator("#word")).to_have_text("학교민")
        assert not errors, errors
        print("PWA smoke passed: installability, offline relaunch, saved data, updates and failed precache")
    finally:
        context.close()


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    with TemporaryDirectory() as directory:
        site = Path(directory) / "hangul"
        shutil.copytree(root, site, ignore=shutil.ignore_patterns(".git", "dist", "__pycache__"))
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=directory))
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
                try:
                    check_pwa(browser, site, f"http://127.0.0.1:{server.server_port}/hangul/")
                finally:
                    browser.close()
        finally:
            server.shutdown()
            server.server_close()

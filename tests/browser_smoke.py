"""Run the same mobile-size Chromium smoke flow against one or more app URLs."""
import os
import sys

from playwright.sync_api import expect, sync_playwright


def smoke(browser, url):
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route(
        "https://api.mymemory.translated.net/**",
        lambda route: route.fulfill(
            json={"responseStatus": 200, "responseData": {"translatedText": "sample &amp; test"}},
            headers={"access-control-allow-origin": "*"},
        ),
    )
    try:
        page.goto(url)
        select = page.locator
        expect(select("#initial .key")).to_have_count(19)
        expect(select("#vowel .key")).to_have_count(21)
        expect(select("#final .key")).to_have_count(28)
        def key(group, letter):
            select(f"#{group} .key").filter(
                has=page.get_by_text(letter, exact=True)
            ).click()

        key("initial", "ㅈ")
        key("vowel", "ㅔ")
        key("initial", "ㅈ")
        key("vowel", "ㅜ")
        expect(select("#word")).to_have_text("제주")
        select("#add").click()
        select("#word .wordChar").first.click()
        select("#back").click()
        expect(select("#word")).to_have_text("주")

        select("#pasteOpen").click()
        select("#pasteText").fill("학교")
        select("#pasteReplace").click()
        expect(select("#word")).to_have_text("학교")
        expect(select("#translationText")).to_contain_text("School", ignore_case=True)
        select("#fav").click()
        select("#translate").click()
        expect(select("#history")).to_contain_text("학교")
        select("#onlineTranslate").click()
        expect(select("#translationText")).to_have_text("sample & test")

        select("#searchOpen").click()
        select("#englishQuery").fill("學校")
        expect(select("#englishResults")).to_contain_text("학교")
        select("#englishQuery").fill("school")
        expect(select("#englishResults")).to_contain_text("학교")
        select("#dictionaryFile").set_input_files({
            "name": "smoke.csv", "mimeType": "text/csv",
            "buffer": "korean,english\n밤하늘시험,smoke sky\n".encode(),
        })
        expect(select("#dictionaryImportStatus")).to_contain_text("1 valid rows")
        select("#englishQuery").fill("smoke sky")
        expect(select("#englishResults")).to_contain_text("밤하늘시험")

        page.reload()
        expect(select("#word")).to_have_text("학교")
        expect(select("#favourites")).to_contain_text("학교")
        expect(select("#history")).to_contain_text("학교")
        select("#searchOpen").click()
        select("#englishQuery").fill("smoke sky")
        expect(select("#englishResults")).to_contain_text("밤하늘시험")
        assert not errors, errors
        print(f"Smoke passed: {url}")
    finally:
        page.context.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        try:
            for url in sys.argv[1:] or ["http://localhost:8000/"]:
                smoke(browser, url)
        finally:
            browser.close()

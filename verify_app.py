
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Screen 1
        page.goto("http://localhost:3000")
        page.screenshot(path="verification-screen1.png")

        # Screen 2
        page.goto("http://localhost:3000/screen2")
        page.screenshot(path="verification-screen2.png")

        # Screen 3
        page.goto("http://localhost:3000/screen3")
        page.screenshot(path="verification-screen3.png")

        browser.close()

run()

#!/usr/bin/env python3
"""Headless Playwright verification for the Retain site."""
import sys

from playwright.sync_api import sync_playwright

BASE = "http://localhost:4175"
results = []
console_errors = []

def check(name: str, condition: bool) -> None:
    status = "PASS" if condition else "FAIL"
    results.append((name, status))
    print(f"  [{status}] {name}")

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()

    # Capture console errors
    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
    page.on("pageerror", lambda err: console_errors.append(str(err)))

    # 1. / redirects to /overview
    page.goto(BASE + "/", wait_until="networkidle")
    check("/ redirects to /overview", page.url.endswith("/overview"))

    # 2. Overview renders
    h1 = page.locator("h1").first.inner_text()
    check("Overview H1 = 'Overview'", h1.strip() == "Overview")
    tiles = page.locator("text=The Craft of the Essay").count()
    check("Overview has collection tiles (Craft of Essay visible)", tiles > 0)

    # 3. Navigate to /library
    page.click("text=Library")
    page.wait_for_url("**/library")
    h1 = page.locator("h1").first.inner_text()
    check("Library H1 = 'Library'", h1.strip() == "Library")
    check("Library has 'All your knowledge' subtitle", page.locator("text=All your knowledge").count() > 0)

    # 4. Navigate to /feed
    page.click("text=Feed")
    page.wait_for_url("**/feed")
    h1 = page.locator("h1").first.inner_text()
    check("Feed H1 = 'Feed'", h1.strip() == "Feed")
    check("Feed has article cards", page.locator("text=Why testing yourself beats highlighting").count() > 0)

    # 5. Open feed article detail /feed/:id
    page.click("text=Why testing yourself beats highlighting")
    page.wait_for_url("**/feed/a1")
    check("Feed detail URL is /feed/a1", "/feed/a1" in page.url)
    detail_title = page.locator("h1").first.inner_text()
    check("Feed detail H1 matches article title", "testing yourself" in detail_title.lower())
    check("Feed detail has back link", page.locator("text=← Back to Feed").count() > 0)

    # 6. Back to Feed
    page.click("text=← Back to Feed")
    page.wait_for_url("**/feed")
    check("Back to Feed works", "/feed" in page.url)

    # 7. Navigate to /digests
    page.click("text=Digests")
    page.wait_for_url("**/digests")
    check("Digests brand lockup visible", page.locator("text=Retain").count() > 0)
    check("Digests has 'Weekly recap' text", page.locator("text=Weekly recap").count() > 0)
    check("Digests has synthesis card", page.locator("text=Retrieval beats re-reading").count() > 0)

    # 8. Navigate to /ask
    page.click("text=Ask")
    page.wait_for_url("**/ask")
    h1 = page.locator("h1").first.inner_text()
    check("Ask H1 = 'Ask'", h1.strip() == "Ask")
    check("Ask has scope chips", page.locator("text=Memory & Attention").count() > 0)
    check("Ask sidebar has conversations", page.locator("text=Spacing vs. cramming").count() > 0)

    # 9. Send a chat message
    page.fill("input[aria-label='Chat input']", "What is retrieval practice?")
    page.click("button[aria-label='Send message']")
    page.wait_for_timeout(500)
    check("Sending a message appends to chat", page.locator("text=What is retrieval practice?").count() > 0)
    check("Bot reply appears", page.locator("text=Looking across the collections").count() > 0)

    # 10. Deep-link refresh to /overview
    page.goto(BASE + "/overview", wait_until="networkidle")
    h1 = page.locator("h1").first.inner_text()
    check("Deep-link /overview renders", h1.strip() == "Overview")

    # 11. Deep-link refresh to /library
    page.goto(BASE + "/library", wait_until="networkidle")
    h1 = page.locator("h1").first.inner_text()
    check("Deep-link /library renders", h1.strip() == "Library")

    # 12. Deep-link refresh to /feed/:id
    page.goto(BASE + "/feed/a1", wait_until="networkidle")
    check("Deep-link /feed/a1 renders article", "/feed/a1" in page.url)
    check("Deep-link article title present", "testing yourself" in page.locator("h1").first.inner_text().lower())

    # 13. Open Add modal from Library
    page.goto(BASE + "/library", wait_until="networkidle")
    page.click("text=+ Add knowledge")
    page.wait_for_timeout(300)
    check("Add modal opens from Library", page.locator("text=Add knowledge").count() >= 1)
    # Close modal with ×
    page.click("button[aria-label='Close modal']")
    page.wait_for_timeout(200)
    check("Add modal closes", page.locator("button[aria-label='Close modal']").count() == 0)

    # 14. Ask FAB is visible on non-Ask pages
    page.goto(BASE + "/overview", wait_until="networkidle")
    fab_count = page.locator("button[aria-label='Open Ask Retain chat']").count()
    check("Ask FAB visible on Overview", fab_count > 0)

    # 15. Ask FAB hidden on /ask page
    page.goto(BASE + "/ask", wait_until="networkidle")
    fab_count = page.locator("button[aria-label='Open Ask Retain chat']").count()
    check("Ask FAB NOT visible on Ask page", fab_count == 0)

    # 16. Open popup FAB
    page.goto(BASE + "/overview", wait_until="networkidle")
    page.click("button[aria-label='Open Ask Retain chat']")
    page.wait_for_timeout(300)
    check("Ask popup opens", page.locator("text=Ask Retain").count() > 0)

    # ---- NEW CHECKS (design update: sticky nav + library knowledge detail) ----

    # 17. Sticky nav: position is sticky on /overview
    page.goto(BASE + "/overview", wait_until="networkidle")
    nav_position = page.evaluate("""() => {
        const nav = document.querySelector('nav') || document.querySelector('[style*="sticky"]');
        if (!nav) return null;
        return window.getComputedStyle(nav).position;
    }""")
    # The NavBar div has position:sticky in its inline style
    nav_el_position = page.evaluate("""() => {
        const els = document.querySelectorAll('*');
        for (const el of els) {
            if (el.style && el.style.position === 'sticky') {
                return window.getComputedStyle(el).position;
            }
        }
        return null;
    }""")
    check("Sticky nav: computed position is sticky", nav_el_position == "sticky")

    # 18. Full-bleed: no 1180px max-width frame div
    has_1180_frame = page.evaluate("""() => {
        const els = document.querySelectorAll('*');
        for (const el of els) {
            const s = el.style;
            if (s && (s.maxWidth === '1180px' || s.width === '1180px')) {
                return true;
            }
        }
        return false;
    }""")
    check("Full-bleed: no 1180px max-width frame", not has_1180_frame)

    # 19. Library detail: click an item, URL changes to /library/<slug>
    page.goto(BASE + "/library", wait_until="networkidle")
    # Click the first library item row (Orwell's six rules...)
    page.locator("text=Orwell's six rules for writers").first.click()
    page.wait_for_url("**/library/**")
    check("Library detail: URL is /library/<slug>", "/library/" in page.url and page.url.count("/library/") >= 1 and len(page.url.split("/library/")[1]) > 0)
    check("Library detail: 'Back to Library' link shows", page.locator("text=← Back to Library").count() > 0)

    # 20. Library detail: Recall strength card renders
    check("Library detail: 'Recall strength' card renders", page.locator("text=Recall strength").count() > 0)

    # 21. Library detail: saved summary paragraph renders
    check("Library detail: saved summary paragraph renders", page.locator("text=Your saved summary").count() > 0)

    # 22. Library detail: "Review now" → /digests
    page.click("button[aria-label='Review now']")
    page.wait_for_url("**/digests")
    check("Library detail: 'Review now' navigates to /digests", "/digests" in page.url)

    # 23. Library detail: "Ask about this →" → /ask with collection scope
    page.goto(BASE + "/library", wait_until="networkidle")
    page.locator("text=Orwell's six rules for writers").first.click()
    page.wait_for_url("**/library/**")
    page.click("button[aria-label='Ask about this']")
    page.wait_for_url("**/ask")
    check("Library detail: 'Ask about this' navigates to /ask", "/ask" in page.url)
    # The collection for Orwell is "The Craft of the Essay"
    check("Library detail: Ask scope chip set to collection", page.locator("text=The Craft of the Essay").count() > 0)

    # 24. Bad /library/:slug redirects to /library
    page.goto(BASE + "/library/does-not-exist", wait_until="networkidle")
    page.wait_for_timeout(500)
    check("Bad /library/does-not-exist redirects to /library", page.url.endswith("/library"))

    # 25. Deep-link to a known library detail works
    page.goto(BASE + "/library/orwells-six-rules-for-writers", wait_until="networkidle")
    check("Deep-link /library/:slug renders detail", "Back to Library" in page.content() or page.locator("text=← Back to Library").count() > 0)

    browser.close()

print("\n--- Results ---")
passed = sum(1 for _, s in results if s == "PASS")
failed = sum(1 for _, s in results if s == "FAIL")
print(f"Passed: {passed}/{len(results)}")
if failed:
    print(f"Failed: {failed}")
    for name, status in results:
        if status == "FAIL":
            print(f"  FAIL: {name}")

print("\n--- Console Errors ---")
if console_errors:
    for e in console_errors:
        print(f"  ERROR: {e}")
else:
    print("  None")

sys.exit(0 if failed == 0 else 1)

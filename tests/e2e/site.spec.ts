import { expect, test, type Page } from "@playwright/test";

/** Stubs window.open so tests can read the WhatsApp URL the site tries to open. */
async function captureOpen(page: Page) {
  await page.evaluate(() => {
    (window as unknown as { __opened: string[] }).__opened = [];
    window.open = (url?: string | URL) => {
      (window as unknown as { __opened: string[] }).__opened.push(String(url));
      return null;
    };
  });
}
const opened = (page: Page) =>
  page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);

test.describe("routing and localization", () => {
  test("English at / is LTR and Arabic at /ar/ is RTL", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await page.goto("/ar/");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });

  test("canonical and hreflang are reciprocal with x-default", async ({ page }) => {
    for (const path of ["/", "/ar/"]) {
      await page.goto(path);
      const langs = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((els) => els.map((e) => e.getAttribute("hreflang")));
      expect(langs.sort()).toEqual(["ar", "en", "x-default"]);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    }
  });

  test("the language switch keeps the current section", async ({ page }) => {
    await page.goto("/#membership");
    await page.locator('header a[hreflang="ar"]').click();
    await expect(page).toHaveURL(/\/ar\/#membership$/);
  });

  test("unknown URLs return the bilingual 404 page", async ({ page }) => {
    const response = await page.goto("/does-not-exist/");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
});

test.describe("lead form and WhatsApp", () => {
  test("empty submit shows a localized error and focuses the field", async ({ page }) => {
    await page.goto("/");
    await page.locator("#visit").scrollIntoViewIfNeeded();
    await page.locator('form button[type="submit"]').click();
    await expect(page.getByText("Please enter your name")).toBeVisible();
    await expect(page.locator('input[name="name"]')).toBeFocused();
  });

  test("a valid submission opens one prefilled WhatsApp URL", async ({ page }) => {
    await page.goto("/");
    await captureOpen(page);
    await page.locator("#visit").scrollIntoViewIfNeeded();
    await page.locator('label[for$="type-trial"]').click();
    await page.locator('input[name="name"]').fill("Omar");
    await page.locator('textarea[name="notes"]').fill("Evening sessions please");
    await page.locator('form button[type="submit"]').click();

    const urls = await opened(page);
    expect(urls).toHaveLength(1);
    expect(urls[0]).toMatch(/^https:\/\/wa\.me\/201103448464\?text=/);
    const text = decodeURIComponent(urls[0]!.split("?text=")[1]!);
    expect(text).toContain("free trial");
    expect(text).toContain("Name: Omar");
    expect(text).toContain("Notes: Evening sessions please");
    await expect(page.getByRole("status").getByRole("link")).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\//,
    );
  });

  test("the Arabic form validates and builds an Arabic message", async ({ page }) => {
    await page.goto("/ar/");
    await captureOpen(page);
    await page.locator("#visit").scrollIntoViewIfNeeded();
    await page.locator('form button[type="submit"]').click();
    await expect(page.getByText("من فضلك اكتب اسمك")).toBeVisible();
    await page.locator('input[name="name"]').fill("أحمد");
    await page.locator('form button[type="submit"]').click();
    const text = decodeURIComponent(((await opened(page))[0] ?? "").split("?text=")[1] ?? "");
    expect(text).toContain("مرحباً دايموند جيم");
    expect(text).toContain("الاسم: أحمد");
  });
});

test.describe("gallery lightbox", () => {
  test("opens, navigates with the keyboard, closes and returns focus", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "keyboard navigation is covered on desktop");
    await page.goto("/");
    await page.locator("#gallery").scrollIntoViewIfNeeded();
    const tile = page.locator("[data-gallery-tile]").first();
    await tile.click();
    const dialog = page.getByRole("dialog", { name: "Photo viewer" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/^Photo 1 of \d+$/)).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText(/^Photo 2 of \d+$/)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(tile).toBeFocused();
  });
});

test.describe("mobile", () => {
  test("shows the action bar and a working menu", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile-only");
    await page.goto("/");
    await expect(page.locator("[data-action-bar]")).toBeInViewport();
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.locator("header dialog");
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });
});

const LOCATION_1 =
  "https://www.google.com/maps/search/?api=1&query=3QV6%2BJ32%2C%20Al%20Agamy%20Al%20Bahri%2C%20Dekhela%2C%20Alexandria%20Governorate%205313302%2C%20Egypt";
const LOCATION_2 =
  "https://www.google.com/maps/search/?api=1&query=3PMV%2BXX3%2C%20ADH%20Dheraa%20Al%20Bahri%2C%20Amreya%201%2C%20Alexandria%20Governorate%205252801%2C%20Egypt";

test.describe("branches and Google Maps", () => {
  test("each location card links to its own supplied Google Maps URL", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("[data-branch-card]");
    await expect(cards).toHaveCount(2);
    const hrefs = await cards.evaluateAll((els) =>
      els.map((el) =>
        Array.from(el.querySelectorAll("a[href]")).map((a) => (a as HTMLAnchorElement).href),
      ),
    );
    expect(hrefs[0]).toEqual([LOCATION_1, LOCATION_1]);
    expect(hrefs[1]).toEqual([LOCATION_2, LOCATION_2]);
    for (const a of await page.locator("[data-branch-card] a[href]").all()) {
      await expect(a).toHaveAttribute("target", "_blank");
      await expect(a).toHaveAttribute("rel", /noopener/);
    }
  });

  test("the unconfirmed pairing is shown neutrally, never as a branch", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-branch-card] h3")).toHaveText(["Location 1", "Location 2"]);
  });

  test("the map loads only on request and uses the supplied query", async ({ page }) => {
    await page.goto("/");
    const card = page.locator("[data-branch-card]").first();
    await expect(card.locator("iframe")).toHaveCount(0);
    await card.getByRole("button", { name: "Show map" }).click();
    await expect(card.locator("iframe")).toHaveAttribute(
      "src",
      /^https:\/\/www\.google\.com\/maps\?q=3QV6%2BJ32.*&output=embed$/,
    );
  });
});

test.describe("membership prices", () => {
  test("shows every supplied price per branch", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#membership");
    for (const price of [
      "550 EGP",
      "650 EGP",
      "300 EGP",
      "1,000 EGP",
      "2,500 EGP",
      "4,500 EGP",
      "7,800 EGP",
    ]) {
      await expect(section).toContainText(price);
    }
    await expect(section.getByRole("heading", { name: "El Hadid Wel Solb Branch" })).toBeVisible();
    await expect(section.getByRole("heading", { name: "Benzina El Salam Branch" })).toBeVisible();
  });

  test("a plan link names the plan and its branch, in Arabic too", async ({ page }) => {
    await page.goto("/ar/");
    const hrefs = await page
      .locator("#membership a[href^='https://wa.me/']")
      .evaluateAll((els) => els.map((e) => decodeURIComponent((e as HTMLAnchorElement).href)));
    expect(hrefs.some((h) => h.includes("في فرع بنزينة السلام"))).toBe(true);
    await expect(page.locator("#membership")).toContainText("7,800 جنيه");
  });
});

test.describe("images", () => {
  test("every image decodes; only the three unmatched programs keep placeholders", async ({
    page,
  }) => {
    await page.goto("/");
    const results = await page.locator("main img").evaluateAll(async (imgs) => {
      const out: boolean[] = [];
      for (const img of imgs as HTMLImageElement[]) {
        img.scrollIntoView({ block: "center" });
        try {
          await img.decode();
          out.push(img.naturalWidth > 0);
        } catch {
          out.push(false);
        }
      }
      return out;
    });
    expect(results.length).toBeGreaterThanOrEqual(8);
    expect(results.every(Boolean)).toBe(true);
    await expect(page.locator("main [data-placeholder]")).toHaveCount(3);
  });
});

test("the page never scrolls horizontally", async ({ page }) => {
  for (const path of ["/", "/ar/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  }
});

test("no console errors on either locale", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of ["/", "/ar/"]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
  }
  expect(errors).toEqual([]);
});

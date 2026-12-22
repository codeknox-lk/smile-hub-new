import { test, expect } from "@playwright/test";

const pages = ["/", "/about", "/team", "/treatments", "/pricing", "/gallery", "/faq", "/book", "/contact", "/ask", "/patient-info", "/patients", "/care-guides", "/visit", "/emergency", "/find-treatment", "/online-consultation", "/new-patient", "/packages", "/languages", "/privacy", "/terms", "/refund-policy", "/disclaimer", "/align-orthodontics-clear-aligners-kandy", "/cosmetic-dentist-smile-makeovers-kandy", "/protect-smile-preventive-kids-kandy", "/restore-implants-surgery-kandy"];

for (const path of pages) {
  test(`${path} loads and fits narrow and tablet screens`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    for (const width of [320, 768, 1024]) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForTimeout(300);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
    await expect(page.locator("main h1")).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test("booking form hands the request to WhatsApp", async ({ page }) => {
  await page.addInitScript(() => {
    window.open = (url) => { (window as unknown as { opened: string }).opened = String(url); return window; };
  });
  await page.goto("/book");
  await page.waitForTimeout(2800);
  await page.getByPlaceholder("e.g. Jane Doe").fill("Test Person");
  await page.getByPlaceholder("+94 77 000 0000").fill("0000000000");
  await page.getByRole("button", { name: "Send via WhatsApp" }).click();
  const opened = await page.evaluate(() => (window as unknown as { opened: string }).opened);
  expect(decodeURIComponent(opened)).toContain("Name: Test Person");
});

test("chat streams a reply and can be cleared", async ({ page }) => {
  await page.route("**/api/chat", (route) => route.fulfill({ body: "We are open on Sunday." }));
  await page.goto("/ask");
  await page.waitForTimeout(2800);
  await page.getByRole("button", { name: "When are you open?" }).click();
  await expect(page.getByText("We are open on Sunday.")).toBeVisible();
  await page.getByRole("button", { name: "Clear chat" }).click();
  await expect(page.getByText("We are open on Sunday.")).toHaveCount(0);
});

test("chat API rejects bad input and the admin API rejects old PINs", async ({ request }) => {
  expect((await request.post("/api/chat", { data: { messages: [] } })).status()).toBe(400);
  const res = await request.post("/api/admin/update", { data: { type: "auth", password: "1234" } });
  expect([401, 503]).toContain(res.status());
});

test("home video is high definition and can be paused", async ({ page }) => {
  await page.goto("/");
  const video = page.locator("video");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState >= 2 && !v.paused), { timeout: 20000 }).toBe(true);
  const width = await video.evaluate((v: HTMLVideoElement) => v.videoWidth);
  expect(width).toBe((page.viewportSize()?.width ?? 0) >= 1024 ? 1920 : 900);
  await page.getByRole("button", { name: "Pause background video" }).click();
  await expect(page.getByRole("button", { name: "Play background video" })).toBeVisible();
});

test("booking form offers open days only and sends the chosen time", async ({ page }) => {
  await page.addInitScript(() => {
    window.open = (url) => { (window as unknown as { opened: string }).opened = String(url); return window; };
  });
  await page.goto("/book?treatment=Tooth%20pain");
  await page.waitForTimeout(2800);
  await expect(page.getByRole("button", { name: "Tooth pain" })).toHaveAttribute("aria-pressed", "true");
  const days = page.getByRole("group", { name: "2. Which day suits you?" }).getByRole("button");
  await expect(days).toHaveCount(10);
  expect((await days.allInnerTexts()).join(" ")).not.toContain("Mon");
  await days.nth(4).click();
  await page.getByRole("group", { name: /^Times on/ }).getByRole("button").first().click();
  await page.getByPlaceholder("e.g. Jane Doe").fill("Test Person");
  await page.getByPlaceholder("+94 77 000 0000").fill("123");
  await page.getByRole("button", { name: "Send via WhatsApp" }).click();
  await expect(page.getByText("Please enter a full phone number.")).toBeVisible();
  await page.getByPlaceholder("+94 77 000 0000").fill("0000000000");
  await page.getByRole("button", { name: "Send via WhatsApp" }).click();
  const text = decodeURIComponent(await page.evaluate(() => (window as unknown as { opened: string }).opened));
  expect(text).toContain("Reason: Tooth pain");
  expect(text).toMatch(/Preferred day: \w+/);
  expect(text).toMatch(/Preferred time: \d+ (AM|PM) to/);
});

test("treatment finder leads to a suggested visit", async ({ page }) => {
  await page.goto("/find-treatment");
  await page.waitForTimeout(2800);
  await expect(page.getByRole("link", { name: "Yes, I need urgent help" })).toHaveAttribute("href", "/emergency");
  await page.getByRole("button", { name: "No, none of these" }).click();
  await page.getByRole("button", { name: "Me", exact: true }).click();
  await page.getByRole("button", { name: "A missing tooth" }).click();
  await expect(page.getByRole("heading", { name: "Implant, bridge or denture" })).toBeVisible();
  await page.getByRole("link", { name: "Choose a day" }).click();
  await expect(page.getByRole("button", { name: "Missing tooth or implant" })).toHaveAttribute("aria-pressed", "true");
});

test("patient search finds the right page", async ({ page }) => {
  await page.goto("/patient-info");
  await page.waitForTimeout(2800);
  await page.getByRole("searchbox").fill("knocked");
  await expect(page.getByRole("search").getByRole("link", { name: /Dental emergency/ })).toBeVisible();
});

test("new patient form prints and sends nothing", async ({ page }) => {
  await page.addInitScript(() => { window.print = () => { (window as unknown as { printed: boolean }).printed = true; }; });
  await page.goto("/new-patient");
  await page.waitForTimeout(2800);
  await page.getByLabel("Full name").fill("Test Person");
  const sent: string[] = [];
  page.on("request", (r) => { if (r.method() === "POST") sent.push(r.url()); });
  await page.getByRole("button", { name: "Print or save as PDF" }).click();
  expect(await page.evaluate(() => (window as unknown as { printed: boolean }).printed)).toBe(true);
  expect(sent).toEqual([]);
});

import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function preview(page: Page) {
  const button = page.locator("#proof");
  if (await button.isVisible()) await button.click();
  await expect(page.locator("#sheet > svg")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
}

async function download(page: Page, selector: string) {
  const event = page.waitForEvent("download", { timeout: 10000 });
  await page.locator(selector).click();
  const file = await event;
  return readFile(await file.path());
}

test("creates printable flyers locally, with no background requests or account", async ({ page }) => {
  await page.goto("/na-targ/?format=ulotka");
  await expect(page.locator('[data-mode="flyer"]')).toHaveAttribute("aria-pressed", "true");
  const requests: string[] = [];
  page.on("request", (req) => { if (/^https?:/.test(req.url())) requests.push(req.url()); });
  await page.locator("#name").fill("Sad pod lasem");
  await page.locator("#products").fill("Jabłka na szarlotkę i świeży sok z gruszek");
  await page.locator("#place").fill("Targ przy parku, soboty od 8 do 12");
  await expect(page.locator("#destination")).toContainText("odswoich.pl");
  await preview(page);
  await expect(page.locator("#format")).toContainText("4 ulotki A6");
  const pdf = await download(page, "#pdf");
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  expect(pdf.length).toBeGreaterThan(5000);
  expect(requests).toEqual([]);
});

test("supports a saved project, labels, a price list and monochrome signs", async ({ page }) => {
  await page.goto("/na-targ/");
  await expect(page.locator('[data-mode="sign"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator("#name").fill("Pasieka");
  await page.locator('[data-mode="list"]').click();
  await page.locator("#prod0").fill("Miód");
  await page.locator("#amt0").fill("25 zł/słoik");
  await page.locator('[data-mode="tags"]').click();
  await expect(page.locator("#amt0")).toHaveValue("25 zł/słoik");
  const project = await download(page, "#save");
  await page.locator("#clear").click();
  await page.locator("#file").setInputFiles({ name: "test.json", mimeType: "application/json", buffer: project });
  await expect(page.locator("#prod0")).toHaveValue("Miód");
  await page.locator('[data-mode="sign"]').click();
  await page.locator("#qr").selectOption("off");
  await preview(page);
  await page.locator("#mono").click();
  await expect(page.locator("#mono")).toHaveAttribute("aria-pressed", "true");
  const png = await download(page, "#png");
  expect(png.subarray(1, 4).toString()).toBe("PNG");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([2480, 3508]);
});

test("keeps the editor accessible during editing and preview", async ({ page }) => {
  await page.goto("/na-targ/");
  for (const stage of ["edit", "preview"]) {
    if (stage === "preview") await preview(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
  }
});

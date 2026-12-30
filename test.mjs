import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ baseURL: "http://localhost:3100" });
  const errors = [];
  p.on("pageerror", (e) => errors.push(String(e)));
  for (const width of [375, 768, 1024, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    await p.goto("/");
    await p.waitForTimeout(500);
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    if (width < 960) await p.locator("nav button").click();
    assert(await p.locator("nav div").isVisible());
    console.log(width);
  }
  await p.screenshot({ path: "/tmp/rg.png" });
  const links = await p
    .locator("#Projects .cards a")
    .evaluateAll((a) => a.map((x) => x.href));
  assert.equal(links.length, 7);
  await p.getByRole("button", { name: "IoT" }).click();
  await p.waitForTimeout(250);
  assert.equal(await p.locator("#Projects .cards a").count(), 1);
  for (const url of [...links, "/research", "/resume", "/admin"])
    assert.equal((await p.goto(url)).status(), 200);
  assert(p.url().includes("/admin/login"));
  assert.equal((await p.request.get("/asset/test")).status(), 404);
  assert.deepEqual(errors, []);
  console.log("passed");
} finally {
  await browser.close();
}

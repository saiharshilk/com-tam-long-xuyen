const { chromium } = require("playwright"),
  assert = require("assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    let p = await b.newPage({
      reducedMotion: "reduce",
      viewport: { width: 390, height: 844 },
    });
    p.setDefaultTimeout(7000);
    const click = (s) => p.locator(s).first().click();
    await p.goto("http://localhost:3017", { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(700);
    assert(!(await p.locator("canvas").count()));
    for (let s of [
      ".row",
      ".red button",
      ".gridFood button",
      "dialog button",
      "header .lang",
      "aside button:last-child",
      ".overlay a",
    ])
      await click(s);
    await p.waitForURL("**/menu");
    await p.waitForTimeout(400);
    for (let i of [1, 2, 3, 4, 0]) {
      await p.locator(".tabs button").nth(i).click();
      assert.equal(await p.locator(".gridFood button").count(), i ? 1 : 4);
    }
    await p.screenshot({ path: "/tmp/menu.jpg", fullPage: true });
    await click('footer a[href="/visit"]');
    await p.waitForURL("**/visit");
    await p.screenshot({ path: "/tmp/visit.jpg", fullPage: true });
    console.log(
      await p.locator("a").evaluateAll((a) => a.map((x) => x.href)),
      await p.locator("html").getAttribute("lang"),
    );
  } finally {
    await b.close();
  }
})();

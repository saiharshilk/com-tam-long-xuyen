const { chromium } = require("playwright");
(async () => {
  let b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    let p = await b.newPage();
    p.on("pageerror", (e) => console.log(e.message.slice(0, 150)));
    for (const w of [1440, 768, 390, 1024]) {
      await p.setViewportSize({ width: w, height: w === 1440 ? 900 : 844 });
      await p.goto("http://localhost:3017/", { waitUntil: "domcontentloaded" });
      await p.waitForTimeout(2600);
      await p.screenshot({ path: "/tmp/home" + w + ".jpg", fullPage: true });
      await require("sharp")("/tmp/home" + w + ".jpg")
        .extract({ left: 0, top: 0, width: w, height: 844 })
        .resize(w > 800 ? 740 : 320)
        .toFile("/tmp/s" + w + ".jpg");
      console.log(w, await p.title(), await p.locator("canvas").count());
    }
  } finally {
    await b.close();
  }
})();

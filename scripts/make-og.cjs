/* Renders public/og.png (1200x630 social card) with the pre-installed Chromium. Run: node scripts/make-og.cjs */
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Geist:wght@500&display=swap" rel="stylesheet"></head>
  <body style="margin:0;width:1200px;height:630px;background:radial-gradient(80% 90% at 85% 10%,rgba(240,101,63,.35),#121a2e 60%);font-family:Geist,sans-serif;color:#aab6cc;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box">
  <div style="font:600 26px Geist;color:#f0653f;letter-spacing:.14em;text-transform:uppercase">Digiteam · powered by Claude</div>
  <div style="font:600 92px/1.05 Fraunces,serif;color:#eef2f8;letter-spacing:-.02em;margin:26px 0">Your AI digital team.<br><span style="color:#f0653f">Built for you.</span></div>
  <div style="font-size:32px">Six AI workers · live in 2–3 weeks · $3,000 + GST</div></body></html>`, { waitUntil: "networkidle" }).catch(() => {});
  await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(__dirname, "../public/og.png") });
  await b.close();
})();

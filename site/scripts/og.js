// Draws the 1200x630 share images (public/og-en.png, public/og-pt.png) from the real screenshot,
// in the site's colors and type. Run after changing the screenshot or the headline: node scripts/og.js
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const font = readFileSync("public/fonts/archivo.woff2").toString("base64");
const shot = readFileSync("public/img/screenshot-dark-1600.webp").toString("base64");
const icon = readFileSync("public/icon.png").toString("base64");
const cards = {
  en: ["Edit and update your Pocket AMP, whatever brand is on it", "Free and open source · M-VAVE, Donner, PIXIE1, SK17 · Mac, Linux, Windows, Android"],
  pt: ["Edite e atualize o seu Pocket AMP, seja qual for a marca", "Grátis e de código aberto · M-VAVE, Donner, PIXIE1, SK17 · Mac, Linux, Windows, Android"],
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, [title, sub]] of Object.entries(cards)) {
  await page.setContent(`<style>
@font-face { font-family: A; src: url(data:font/woff2;base64,${font}); font-weight: 100 900; font-stretch: 62% 125%; }
body { margin: 0; width: 1200px; height: 630px; background: #16191d; color: #eceff2; font-family: A; overflow: hidden; position: relative; }
.t { position: absolute; left: 64px; top: 64px; width: 560px; }
.b { display: flex; align-items: center; gap: 14px; font: 800 28px/1 A; font-stretch: 112%; }
.b img { width: 48px; height: 48px; border-radius: 12px; }
h1 { font: 800 60px/1.02 A; font-stretch: 112%; letter-spacing: -.02em; margin: 48px 0 28px; }
p { font: 500 22px/1.4 A; color: #a5adb7; margin: 0; }
.s { position: absolute; left: 660px; top: 120px; width: 760px; border-radius: 18px; border: 1px solid #333941; box-shadow: 0 30px 80px rgb(0 0 0 / .6); }
.led { position: absolute; left: 64px; bottom: 56px; width: 120px; height: 6px; border-radius: 3px; background: #ffb43d; box-shadow: 0 0 18px #ffb43d; }
</style><div class="t"><div class="b"><img src="data:image/png;base64,${icon}">Pocket AMP Tools</div><h1>${title}</h1><p>${sub}</p></div>
<img class="s" src="data:image/webp;base64,${shot}"><div class="led"></div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og-${lang}.png` });
  console.log(`public/og-${lang}.png`);
}
await browser.close();

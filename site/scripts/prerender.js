// After the build: writes ../docs/index.html (en) and ../docs/pt-br/index.html (pt) with the page text
// and each language's <head> already in the HTML, so search engines and AI read it without JavaScript.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { render, head } from "../dist-ssr/entry-server.js";

const template = readFileSync("../docs/index.html", "utf8");
for (const [lang, html, out] of [["en", "en", "../docs/index.html"], ["pt", "pt-BR", "../docs/pt-br/index.html"]]) {
  const page = template.replace("%LANG%", html).replace("<!--head-->", head(lang)).replace("<!--app-->", render(lang));
  if (/<!--app-->|<!--head-->|%LANG%/.test(page)) throw new Error(`placeholder left in ${out}`);
  mkdirSync(out.replace(/\/[^/]+$/, ""), { recursive: true });
  writeFileSync(out, page);
  console.log(`${out}: ${page.length} bytes`);
}
rmSync("dist-ssr", { recursive: true, force: true });

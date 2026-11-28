# Site

The GitHub Pages site, served from `main:/docs`. **Don't edit `docs/`**: it is the build output
of this folder and is replaced on every build.

- `src/content.jsx`: every word of the home page, in English and Portuguese. The page, its
  `<head>` and its JSON-LD (FAQ included) all read from here.
- `src/App.jsx`: the home page. `src/entry-server.jsx`: server render and each language's `<head>`.
- `scripts/prerender.js`: after the build, writes `docs/index.html` and `docs/pt-br/index.html`
  with the text already in the HTML, so search engines and AI read it without JavaScript.
- `src/PedalDemo.jsx` and `src/pedal.js`: the editor demo in the hero. It reads the blocks,
  models and knob names from `lib/src/presets/block_models.dart` and the icons from
  `assets/blocks/` at build time, so it always matches the app.
- `src/components/`: [React Bits](https://reactbits.dev) effects, installed as source with
  `npx shadcn@latest add https://reactbits.dev/r/<Name>-JS-CSS`: RotatingText (the pedal's
  names), StarBorder and ClickSpark (download button), ScrollVelocity (names strip), CountUp
  (slot counts), ScrollReveal (owners' quotes) and SpotlightCard (cards). CountUp renders its
  final number on the server and ScrollReveal takes an `as` tag; both were changed for that.
- `scripts/images.js` writes the WebP screenshots in `public/img/`; `scripts/og.js` draws the
  share images `public/og-en.png` and `public/og-pt.png`. Run them after changing a screenshot.
- `public/`: copied as is: the guides, `style.css`, the Archivo font, screenshots, `sitemap.xml`,
  `llms.txt` and `404.html`. After editing a guide's questions, run
  `python3 -I tool/site_faq_jsonld.py` from the repo root to refresh its JSON-LD.

```sh
npm install
npm run dev     # development, without pre-render
npm run build   # writes ../docs; commit it with the source
```

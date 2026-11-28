# Site

The GitHub Pages site, served from `main:/docs`. **Don't edit `docs/`**: it is the build output
of this folder and is replaced on every build.

- `src/content.jsx`: every word of the home page, in English and Portuguese. The page, its
  `<head>` and its JSON-LD (FAQ included) all read from here.
- `src/App.jsx`: the home page. `src/entry-server.jsx`: server render and each language's `<head>`.
- `scripts/prerender.js`: after the build, writes `docs/index.html` and `docs/pt-br/index.html`
  with the text already in the HTML, so search engines and AI read it without JavaScript.
- `src/components/`: [React Bits](https://reactbits.dev) effects, installed as source with
  `npx shadcn@latest add https://reactbits.dev/r/<Name>-JS-CSS`: SpotlightCard (the pedal's four
  names) and ClickSpark (the download button).
- `public/`: copied as is: the guides, `style.css`, the Archivo font, screenshots, `sitemap.xml`,
  `llms.txt` and `404.html`. After editing a guide's questions, run
  `python3 -I tool/site_faq_jsonld.py` from the repo root to refresh its JSON-LD.

```sh
npm install
npm run dev     # development, without pre-render
npm run build   # writes ../docs; commit it with the source
```

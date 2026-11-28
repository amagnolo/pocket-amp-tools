import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App.jsx";
import { content, SITE, REPO, LATEST, VERSION } from "./content.jsx";

export const render = (lang) => renderToString(<App lang={lang} />);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// FAQ answers are JSX; JSON-LD wants the same words as plain text.
const plain = (node) =>
  renderToStaticMarkup(<>{node}</>)
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");

// <head> for each language: title, description, canonical, hreflang, Open Graph and JSON-LD.
export function head(lang) {
  const t = content[lang];
  const url = SITE + t.path;
  const app = SITE + "#app";
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SITE + "#website",
        url: SITE,
        name: "Pocket AMP Tools",
        inLanguage: Object.values(content).map((c) => c.htmlLang),
        about: { "@id": app },
      },
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: t.ogTitle,
        description: t.description,
        inLanguage: t.htmlLang,
        isPartOf: { "@id": SITE + "#website" },
        about: { "@id": app },
      },
      {
        "@type": "SoftwareApplication",
        "@id": app,
        name: "Pocket AMP Tools",
        description:
          "Preset editor, IR and NAM capture library with TONE3000 built in, device sync, backups and firmware updater for the Pocket AMP guitar pedal, sold as the M-VAVE Pocket AMP, Donner Pocket AMP, Coolmusic PIXIE1 and New Bee SK17.",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Windows 10, Windows 11, macOS 11+, Linux, Android 8+",
        softwareVersion: VERSION,
        license: "https://www.gnu.org/licenses/gpl-3.0.html",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        downloadUrl: LATEST,
        codeRepository: REPO,
        screenshot: SITE + "screenshot-light.png",
        image: SITE + "icon.png",
        author: { "@type": "Person", name: "Vitor Amaral", url: "https://github.com/vitoramaral10" },
        sameAs: [REPO],
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        inLanguage: t.htmlLang,
        mainEntity: t.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: plain(a) },
        })),
      },
    ],
  };
  const alternates = Object.values(content)
    .map((c) => `<link rel="alternate" hreflang="${c.htmlLang}" href="${SITE + c.path}">`)
    .join("\n");
  const other = Object.values(content).find((c) => c !== t);
  return `<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pocket AMP Tools">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:locale:alternate" content="${other.ogLocale}">
<meta property="og:title" content="${esc(t.ogTitle)}">
<meta property="og:description" content="${esc(t.ogDescription)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}social-preview.png">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta property="og:image:alt" content="${esc(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`;
}

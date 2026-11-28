"""Fill each guide page's FAQPage JSON-LD from its visible <details>, so both say the same.

The home page builds its own from site/src/content.jsx. Run after editing a guide question,
then rebuild the site: python3 -I tool/site_faq_jsonld.py && (cd site && npm run build)
"""
import html
import json
import re
import sys
from pathlib import Path

LD = re.compile(r'(<script type="application/ld\+json">\n)(.*?)(\n</script>)', re.S)
QA = re.compile(r"<details><summary>(.*?)</summary>\s*<p>(.*?)</p></details>", re.S)


def text(fragment: str) -> str:
    return " ".join(html.unescape(re.sub(r"<[^>]+>", "", fragment)).split())


def main() -> int:
    for page in sorted(Path(__file__).resolve().parent.parent.joinpath("site", "public").rglob("*.html")):
        source = page.read_text()
        match = LD.search(source)
        if not match or '"FAQPage"' not in match.group(2):
            continue
        data = json.loads(match.group(2))
        faq = next(n for n in data["@graph"] if n["@type"] == "FAQPage")
        faq["mainEntity"] = [
            {"@type": "Question", "name": text(q), "acceptedAnswer": {"@type": "Answer", "text": text(a)}}
            for q, a in QA.findall(source)
        ]
        assert faq["mainEntity"], f"{page}: FAQPage with no <details>"
        block = json.dumps(data, ensure_ascii=False, indent=2).replace("<", "\\u003c")
        page.write_text(source[: match.start(2)] + block + source[match.end(2) :])
        print(f"{page.name}: {len(faq['mainEntity'])} questions")
    return 0


if __name__ == "__main__":
    sys.exit(main())

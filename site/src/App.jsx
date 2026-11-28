import { useEffect, useState } from "react";
import ClickSpark from "@/components/ClickSpark.jsx";
import CountUp from "@/components/CountUp.jsx";
import RotatingText from "@/components/RotatingText.jsx";
import ScrollReveal from "@/components/ScrollReveal.jsx";
import ScrollVelocity from "@/components/ScrollVelocity.jsx";
import SpotlightCard from "@/components/SpotlightCard.jsx";
import StarBorder from "@/components/StarBorder.jsx";
import PedalDemo from "./PedalDemo.jsx";
import { content, LATEST, REPO } from "./content.jsx";

const BASE = import.meta.env.BASE_URL;
const AMBER = "#f5a524";

// App screenshots in light and dark, as WebP at two widths with the PNG as fallback.
function Shot({ name, className, width, height, alt, sizes }) {
  const set = (scheme) => `${BASE}img/${name}-${scheme}-800.webp 800w, ${BASE}img/${name}-${scheme}-1600.webp 1600w`;
  return (
    <picture>
      <source type="image/webp" srcSet={set("dark")} sizes={sizes} media="(prefers-color-scheme: dark)" />
      <source type="image/webp" srcSet={set("light")} sizes={sizes} />
      <img className={className} src={`${BASE}${name}-light.png`} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
    </picture>
  );
}

// The main call to action: a lap of amber light around it, and sparks on click.
const Download = ({ children }) => (
  <ClickSpark sparkColor={AMBER} sparkRadius={28} sparkCount={10} style={{ width: "auto", height: "auto", display: "inline-block" }}>
    <StarBorder as="a" href={LATEST} className="btn btn-primary btn-star" color={AMBER} radius={999} thickness={2} duration={5} backgroundColor="var(--led)" textColor="var(--led-fg)" borderColor="transparent">
      {children}
    </StarBorder>
  </ClickSpark>
);

export default function App({ lang }) {
  const t = content[lang];
  // The pedal names stop rotating for visitors who asked for less motion.
  const [rotate, setRotate] = useState(true);
  useEffect(() => setRotate(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="bar">
        <nav className="wrap nav" aria-label="Site">
          <a className="brand" href="./" aria-current="page">
            <img src={`${BASE}icon.png`} alt="" width="28" height="28" />Pocket AMP Tools
          </a>
          <div className="nav-links">
            {t.nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a href={t.other.href} lang={t.other.lang} hrefLang={t.other.lang}>{t.other.label}</a>
          </div>
          <a className="btn btn-primary" href={LATEST}>{t.download}</a>
        </nav>
      </header>

      <main id="main">
        <div className="wrap hero">
          <div className="hero-grid">
            <div>
              <h1>{t.h1}</h1>
              <p className="rotate">
                {t.rotatePrefix}{" "}
                <RotatingText
                  texts={t.rotate}
                  mainClassName="rotate-name"
                  splitBy="words"
                  auto={rotate}
                  rotationInterval={2600}
                  staggerDuration={0.03}
                  transition={{ type: "spring", damping: 26, stiffness: 320 }}
                />
              </p>
              <p className="lead">{t.lead}</p>
              <div className="actions">
                <Download>{t.cta}</Download>
                <a className="btn" href={REPO}>{t.source}</a>
              </div>
              <ul className="systems" aria-label={t.systemsLabel}>
                {t.systems.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <PedalDemo t={t.demo} />
          </div>
        </div>

        <div className="strip" aria-hidden="true">
          <ScrollVelocity texts={[t.rotate.join("  ·  ") + "  ·  "]} velocity={40} numCopies={4} className="strip-text" />
        </div>

        <section className="wrap" aria-labelledby="editor">
          <div className="feature">
            <div className="prose">
              <h2 id="editor">{t.editorTitle}</h2>
              <p>{t.editorBody}</p>
            </div>
            <Shot name="screenshot" className="shot" width="2752" height="1864" alt={t.shotAlt} sizes="(min-width: 880px) 60vw, 100vw" />
          </div>
        </section>

        <section className="wrap" aria-labelledby="sounds">
          <div className="split media">
            <div>
              <h2 id="sounds">{t.soundsTitle}</h2>
              <p className="prose">{t.soundsBody}</p>
              <dl className="slots">
                {t.slots.map(([n, label]) => (
                  <div key={label}>
                    <dt><CountUp to={n} duration={1.4} easing="expo" /></dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
              <p className="links">{t.soundsLinks.map(([href, label]) => <a key={href} className="btn" href={href}>{label}</a>)}</p>
            </div>
            <Shot name="tone3000-phone" className="phone" width="1170" height="2532" alt={t.t3kAlt} sizes="300px" />
          </div>
        </section>

        <section className="wrap" aria-labelledby="update">
          <div className="split">
            <div>
              <h2 id="update">{t.updateTitle}</h2>
              <ol className="steps prose">{t.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
              <p className="note prose">{t.updateNote}</p>
            </div>
            <div>
              <h3>{t.compareTitle}</h3>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr><th scope="col"></th>{t.compareHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {t.compare.map(([row, theirs, ours]) => (
                      <tr key={row}><th scope="row">{row}</th><td>{theirs}</td><td>{ours}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap" aria-labelledby="proof">
          <h2 id="proof">{t.proofTitle}</h2>
          <div className="quotes">
            {t.quotes.map((q) => (
              <figure key={q.href} className="quote">
                <ScrollReveal as="blockquote" containerClassName="quote-text" baseOpacity={0.15} enableBlur={false} baseRotation={0}>
                  {q.text}
                </ScrollReveal>
                <figcaption>
                  <strong>{q.who}</strong>, {q.role}. <a href={q.href}>{t.quoteSource}</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="wrap" aria-labelledby="more">
          <h2 id="more">{t.moreTitle}</h2>
          <div className="more">
            {t.more.map(([title, body]) => (
              <SpotlightCard key={title} className="card" spotlightColor={AMBER} intensity={0.3} spotlightSize={260} borderGlow={0.9}>
                <h3>{title}</h3>
                <p>{body}</p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section className="wrap" aria-labelledby="names">
          <div className="split">
            <div>
              <h2 id="names">{t.namesTitle}</h2>
              <dl className="names">
                {t.names.map(([name, status]) => (
                  <SpotlightCard key={name} className="name" spotlightColor={AMBER} intensity={0.35} spotlightSize={220} borderGlow={0.9}>
                    <dt>{name}</dt>
                    <dd>{status}</dd>
                  </SpotlightCard>
                ))}
              </dl>
              <p className="prose">{t.otherName}</p>
            </div>
            <p className="note prose">{t.affiliation}</p>
          </div>
        </section>

        <section className="wrap" aria-labelledby="faq">
          <h2 id="faq">{t.faqTitle}</h2>
          <div className="faq">
            {t.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap closing" aria-label={t.cta}>
          <p className="closing-line">{t.ogTitle}</p>
          <Download>{t.cta}</Download>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <nav aria-label={t.footerNavLabel}>
            {t.footerNav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <p className="prose">{t.footer}</p>
        </div>
      </footer>
    </>
  );
}

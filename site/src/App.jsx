import ClickSpark from "@/components/ClickSpark.jsx";
import SpotlightCard from "@/components/SpotlightCard.jsx";
import { content, LATEST, REPO } from "./content.jsx";

const img = (name) => import.meta.env.BASE_URL + name;
const AMBER = "#f5a524";

// Light and dark screenshots of the app, swapped by the visitor's color scheme.
function Shot({ name, className, width, height, alt, eager }) {
  return (
    <picture>
      <source srcSet={img(`${name}-dark.png`)} media="(prefers-color-scheme: dark)" />
      <img
        className={className}
        src={img(`${name}-light.png`)}
        width={width}
        height={height}
        alt={alt}
        {...(eager ? { fetchPriority: "high" } : { loading: "lazy", decoding: "async" })}
      />
    </picture>
  );
}

const Download = ({ children, className = "btn btn-primary" }) => (
  <ClickSpark sparkColor={AMBER} sparkRadius={26} sparkCount={10} style={{ width: "auto", height: "auto", display: "inline-block" }}>
    <a className={className} href={LATEST}>{children}</a>
  </ClickSpark>
);

export default function App({ lang }) {
  const t = content[lang];
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="bar">
        <nav className="wrap nav" aria-label="Site">
          <a className="brand" href="./" aria-current="page">
            <img src={img("icon.png")} alt="" width="28" height="28" />Pocket AMP Tools
          </a>
          {t.nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a href={t.other.href} lang={t.other.lang} hrefLang={t.other.lang}>{t.other.label}</a>
          <a className="btn btn-primary" href={LATEST}>{t.download}</a>
        </nav>
      </header>

      <main id="main">
        <div className="wrap hero">
          <div className="hero-grid">
            <div>
              <h1>{t.h1}</h1>
              <p className="lead">{t.lead}</p>
              <div className="actions">
                <Download>{t.cta}</Download>
                <a className="btn" href={REPO}>{t.source}</a>
              </div>
              <ul className="systems" aria-label={t.systemsLabel}>
                {t.systems.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <Shot name="screenshot" className="shot" width="2752" height="1864" alt={t.shotAlt} eager />
          </div>
          <figure className="chain">
            <figcaption>{t.chainCaption}</figcaption>
            <ol>
              {t.chain.map(([block, what, on]) => (
                <li key={block} className={on ? "on" : undefined}>
                  <span className="block">{block}</span><small>{what}</small>
                </li>
              ))}
            </ol>
          </figure>
        </div>

        <section className="wrap" aria-labelledby="names">
          <div className="split">
            <div>
              <h2 id="names">{t.namesTitle}</h2>
              <dl className="names">
                {t.names.map(([name, status]) => (
                  // The spotlight is the pedal's amber, passing over the panel under the pointer.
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

        <section className="wrap" aria-labelledby="does">
          <h2 id="does">{t.featuresTitle}</h2>
          <div className="split media">
            <ul className="features">
              {t.features.map(([title, body, key]) => (
                <li key={title} className={key ? "key" : undefined}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
            <Shot name="screenshot-phone" className="phone" width="720" height="1560" alt={t.phoneAlt} />
          </div>
        </section>

        <section className="wrap" aria-labelledby="t3k">
          <div className="split media">
            <div className="prose">
              <h2 id="t3k">{t.t3kTitle}</h2>
              <p>{t.t3kIntro}</p>
              <ul>{t.t3kPoints.map((point, i) => <li key={i}>{point}</li>)}</ul>
              <p><a className="btn" href={t.t3kLink[0]}>{t.t3kLink[1]}</a></p>
            </div>
            <Shot name="tone3000-phone" className="phone" width="1170" height="2532" alt={t.t3kAlt} />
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

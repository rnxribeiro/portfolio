import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";
import { projects } from "../data/projects.js";
import { experience } from "../data/experience.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";
import { seo } from "../data/seo.js";
import { githubConfig } from "../data/github.js";
import SectionLink from "../components/SectionLink.jsx";
import Hero from "../components/Hero.jsx";
import Works from "../components/Works.jsx";
import Services from "../components/Services.jsx";
import Tools from "../components/Tools.jsx";
import Rich from "../components/Rich.jsx";
import GithubActivity from "../components/GithubActivity.jsx";
import ContactSection from "../components/ContactSection.jsx";
import Line from "../components/Line.jsx";
import Typewriter from "../components/Typewriter.jsx";

// Home (página única): hero → trajetória (sobre) → projetos → o que eu faço → ferramentas → GitHub → contato.
// Cada seção [data-slide] é uma "tela" no computador (ver Deck.jsx).
export default function Home() {
  const { t, L } = useLang();
  useDocumentMeta({ title: L(seo.home.title), description: L(seo.home.description) });
  const ghUrl = `https://github.com/${githubConfig.username}`;

  return (
    <>
      <Hero />

      {/* SOBRE · trajetória */}
      <section className="section" id="about" aria-labelledby="about-title" data-slide>
        <Line shape="about" />
        <div className="container journey">
          <div className="journey__photo">
            <img src={site.portrait.src} alt={t("links.avatarAlt")} loading="lazy" decoding="async" width="645" height="909" />
            <span className="journey__badge"><span className="live" aria-hidden="true" />{L(site.portrait.place)}</span>
          </div>
          <div className="journey__body">
            <h2 id="about-title" className="title"><Rich text={t("journey.title")} words /></h2>
            <p className="journey__sub"><Rich text={t("journey.sub")} words /></p>
            <Typewriter className="journey__text" text={L(site.about.intro)} delay={900} />
            <Typewriter className="journey__text" text={L(site.about.preview)} delay={900 + L(site.about.intro).length * 14 + 200} />
            <div className="a" style={{ "--d": "1100ms" }}>
              <p className="kicker">{t("journey.where")}</p>
              <ul className="journey__list">
                {experience.map((e) => (
                  <li key={e.location}>
                    <span className="journey__role">{L(e.role)}</span>
                    <span className="journey__org">{e.location}</span>
                    <span className="journey__period">{L(e.period)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="journey__actions a" style={{ "--d": "1300ms" }}>
              {site.cv && <a className="btn btn--dark" href={site.cv} target="_blank" rel="noopener noreferrer">{t("hero.cv")} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
              <SectionLink id="contact" className="btn btn--light">{t("hero.chat")}</SectionLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="works" aria-labelledby="works-title" data-slide>
        <Line shape="works" />
        <Works items={projects} titleId="works-title" />
      </section>

      <section className="section" id="systems" aria-labelledby="systems-title" data-slide>
        <Line shape="systems" />
        <Services titleId="systems-title" />
      </section>

      <section className="section" id="stack" aria-labelledby="stack-title" data-slide>
        <Line shape="stack" />
        <Tools titleId="stack-title" />
      </section>

      <section className="section" id="github" aria-labelledby="github-title" data-slide>
        <div className="container activity">
          <div className="activity__head">
            <h2 id="github-title" className="title"><Rich text={t("home.activity")} words /></h2>
            <a href={ghUrl} className="link-cta a" style={{ "--d": "300ms" }} target="_blank" rel="noopener noreferrer">github.com/{githubConfig.username} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>
          </div>
          <div className="a" style={{ "--d": "400ms" }}><GithubActivity weeks={52} showRepos={false} /></div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}

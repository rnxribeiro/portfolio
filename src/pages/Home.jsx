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
import Reveal from "../components/Reveal.jsx";

// Home (página única): hero → trajetória (sobre) → projetos → o que eu faço → ferramentas → contato.
export default function Home() {
  const { t, L } = useLang();
  useDocumentMeta({ title: L(seo.home.title), description: L(seo.home.description) });
  const ghUrl = `https://github.com/${githubConfig.username}`;

  return (
    <>
      <Hero />

      {/* SOBRE · trajetória */}
      <section className="section" id="about" aria-labelledby="about-title" data-snake>
        <div className="container journey" data-exit>
          <Reveal className="journey__photo rise">
            <img src={site.portrait.src} alt={t("links.avatarAlt")} loading="lazy" decoding="async" width="645" height="909" />
            <span className="journey__badge"><span className="live" aria-hidden="true" />{L(site.portrait.place)}</span>
          </Reveal>
          <Reveal className="journey__body" delay={100}>
            <h2 id="about-title" className="title"><Rich text={t("journey.title")} words /></h2>
            <p className="journey__sub"><Rich text={t("journey.sub")} words /></p>
            <p className="journey__text typing"><Rich text={L(site.about.intro)} words /></p>
            <p className="journey__text typing typing--2"><Rich text={L(site.about.preview)} words /></p>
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
            <div className="journey__actions">
              {site.cv && <a className="btn btn--dark" href={site.cv} target="_blank" rel="noopener noreferrer">{t("hero.cv")} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
              <SectionLink id="contact" className="btn btn--light">{t("hero.chat")}</SectionLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--steps" id="works" aria-labelledby="works-title" data-snake>
        <Works items={projects} titleId="works-title" />
      </section>

      <section className="section section--steps" id="systems" aria-labelledby="systems-title" data-snake>
        <Services titleId="systems-title" />
      </section>

      <section className="section" id="stack" aria-labelledby="stack-title" data-snake>
        <Tools titleId="stack-title" />
        <div className="container">
          <Reveal className="activity">
            <div className="activity__head">
              <p className="kicker">{t("home.activity")}</p>
              <a href={ghUrl} className="link-cta" target="_blank" rel="noopener noreferrer">github.com/{githubConfig.username} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>
            </div>
            <GithubActivity weeks={52} showRepos={false} />
          </Reveal>
        </div>
      </section>

      <ContactSection />
    </>
  );
}

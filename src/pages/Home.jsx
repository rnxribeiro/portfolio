import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";
import { projects } from "../data/projects.js";
import { experience } from "../data/experience.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";
import { seo } from "../data/seo.js";
import { githubConfig } from "../data/github.js";
import SectionLink from "../components/SectionLink.jsx";
import Hero from "../components/Hero.jsx";
import Marquee from "../components/Marquee.jsx";
import Facts from "../components/Facts.jsx";
import SectionHead from "../components/SectionHead.jsx";
import Works from "../components/Works.jsx";
import Services from "../components/Services.jsx";
import Arsenal from "../components/Arsenal.jsx";
import GithubActivity from "../components/GithubActivity.jsx";
import ContactSection from "../components/ContactSection.jsx";
import Reveal from "../components/Reveal.jsx";

// Home (site de uma página só): hero → tecnologias → números → sobre → projetos → o que eu faço → stack → contato.
export default function Home() {
  const { t, L } = useLang();
  useDocumentMeta({ title: L(seo.home.title), description: L(seo.home.description) });
  const ghUrl = `https://github.com/${githubConfig.username}`;

  return (
    <>
      <Hero />
      <Marquee />
      <Facts />

      {/* SOBRE */}
      <section className="section" id="about" aria-labelledby="about-title">
        <div className="container">
          <SectionHead id="about-title" label={t("home.aboutLabel")} title={t("home.aboutTitle")} />
          <div className="about">
            <Reveal className="portrait" data-parallax>
              <img src={site.portrait.src} alt={t("links.avatarAlt")} loading="lazy" decoding="async" width="645" height="909" />
              <span className="portrait__bar" aria-hidden="true"><span>{site.name}</span><span>{L(site.portrait.place)}</span></span>
            </Reveal>
            <div className="about__body">
              <Reveal>
                <p className="about__lead">{L(site.about.intro)}</p>
                <p className="about__text">{L(site.about.preview)}</p>
              </Reveal>
              <Reveal as="ol" className="timeline" delay={100}>
                {experience.map((e) => (
                  <li key={e.location}>
                    <span className="timeline__role">{L(e.role)}</span>
                    <span className="timeline__org">{e.location}</span>
                    <span className="timeline__period">{L(e.period)}</span>
                  </li>
                ))}
              </Reveal>
              <Reveal className="about__actions" delay={160}>
                <SectionLink id="contact" className="btn btn--primary">{t("hero.chat")} <span className="btn__icon"><ArrowRight size={14} aria-hidden="true" /></span></SectionLink>
                {site.cv && <a className="btn btn--ghost" href={site.cv} target="_blank" rel="noopener noreferrer">{t("hero.cv")} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section className="section section--works" id="works" aria-labelledby="works-title">
        <Works items={projects} titleId="works-title" />
      </section>

      {/* O QUE EU FAÇO */}
      <section className="section" id="systems" aria-labelledby="systems-title">
        <div className="container services">
          <SectionHead id="systems-title" align="left" label={t("home.servicesLabel")} title={t("home.systemsTitle")} sub={t("home.systemsSub")} />
          <Services />
        </div>
      </section>

      {/* STACK + GITHUB */}
      <section className="section" id="stack" aria-labelledby="stack-title">
        <div className="container">
          <SectionHead id="stack-title" label={t("home.stackLabel")} title={t("home.stackTitle")} sub={t("home.stackSub")} />
          <Arsenal />
          <Reveal className="activity">
            <div className="activity__head">
              <p className="badge"><span className="badge__dot" aria-hidden="true" />{t("home.activity")}</p>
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

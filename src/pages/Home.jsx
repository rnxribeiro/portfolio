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
import SectionHead from "../components/SectionHead.jsx";
import Works from "../components/Works.jsx";
import Arsenal from "../components/Arsenal.jsx";
import Systems from "../components/Systems.jsx";
import GithubActivity from "../components/GithubActivity.jsx";
import ContactSection from "../components/ContactSection.jsx";
import Reveal from "../components/Reveal.jsx";
import Rich from "../components/Rich.jsx";
import Decode from "../components/Decode.jsx";
import ScrollHud from "../components/ScrollHud.jsx";
import Marquee from "../components/Marquee.jsx";
import IntroCard from "../components/IntroCard.jsx";

export default function Home() {
  const { t, L } = useLang();
  useDocumentMeta({ title: L(seo.home.title), description: L(seo.home.description) });
  // site de uma página só: todos os projetos aparecem aqui (não há mais a página /projects)
  const ghUrl = `https://github.com/${githubConfig.username}`;

  const hud = [
    { id: "about", label: t("home.aboutLabel") },
    { id: "works", label: t("home.worksLabel") },
    { id: "stack", label: t("home.stackLabel") },
    { id: "systems", label: t("home.systemsLabel") },
    { id: "contact", label: t("nav.contact") },
  ];

  return (
    <>
      <ScrollHud items={hud} />
      <Hero />
      <div className="container"><Marquee /></div>
      <IntroCard />

      {/* 01 — SOBRE */}
      <section className="section section--deep" id="about" aria-labelledby="about-title">
        <div className="container profile">
          <Reveal className="profile__photo" data-parallax>
            <img src={site.portrait.src} alt={t("links.avatarAlt")} loading="lazy" decoding="async" width="645" height="909" />
            <span className="profile__corner profile__corner--tl" aria-hidden="true" />
            <span className="profile__corner profile__corner--br" aria-hidden="true" />
            <span className="profile__tag" aria-hidden="true">RNX · {site.name.toUpperCase()}</span>
          </Reveal>
          <div className="profile__body">
            <Reveal>
              <p className="shead__label"><span className="shead__index">01</span><span><Decode text={t("home.aboutLabel")} /></span><span className="shead__rule" aria-hidden="true" /></p>
              <h2 id="about-title" className="h2"><Rich text={t("home.aboutTitle")} /></h2>
              <p className="profile__lead">{L(site.about.intro)}</p>
              <p className="profile__text">{L(site.about.preview)}</p>
            </Reveal>
            <Reveal as="ol" className="timeline" delay={100}>
              {experience.map((e, i) => (
                <li key={e.location} style={{ "--i": i }}>
                  <span className="timeline__period">{L(e.period)}</span>
                  <span className="timeline__role">{L(e.role)}</span>
                  <span className="timeline__org">{e.location}</span>
                </li>
              ))}
            </Reveal>
            <Reveal className="profile__actions" delay={160}>
              <SectionLink id="contact" className="btn btn--primary">{t("hero.chat")} <ArrowRight size={16} aria-hidden="true" /></SectionLink>
              {site.cv && <a className="btn btn--line" href={site.cv} target="_blank" rel="noopener noreferrer">{t("hero.cv")} <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — PROJETOS */}
      <section className="section" id="works" aria-labelledby="works-title">
        <div className="container">
          <SectionHead id="works-title" index="02" label={t("home.worksLabel")} title={t("home.worksTitle")} sub={t("home.worksSub")} />
          <Works items={projects} />
        </div>
      </section>

      {/* 03 — ARSENAL TÉCNICO + atividade no GitHub */}
      <section className="section section--deep" id="stack" aria-labelledby="stack-title">
        <div className="container">
          <SectionHead id="stack-title" index="03" label={t("home.stackLabel")} title={t("home.stackTitle")} sub={t("home.stackSub")} />
          <Arsenal />
          <Reveal className="activity">
            <div className="activity__head">
              <p className="mono-label"><span className="mono-label__dot" aria-hidden="true" />{t("home.activity")}</p>
              <a href={ghUrl} className="link-cta" target="_blank" rel="noopener noreferrer">github.com/{githubConfig.username} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>
            </div>
            <GithubActivity weeks={52} showRepos={false} />
          </Reveal>
        </div>
      </section>

      {/* 04 — SISTEMAS & ARQUITETURA */}
      <section className="section" id="systems" aria-labelledby="systems-title">
        <div className="container">
          <SectionHead id="systems-title" index="04" label={t("home.systemsLabel")} title={t("home.systemsTitle")} sub={t("home.systemsSub")} />
          <Systems />
        </div>
      </section>

      <ContactSection />
    </>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import Rich from "../components/Rich.jsx";
import SectionHead from "../components/SectionHead.jsx";
import Arsenal from "../components/Arsenal.jsx";
import ExperienceList from "../components/ExperienceList.jsx";
import ContactSection from "../components/ContactSection.jsx";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";
import { seo } from "../data/seo.js";

// /about — narrativa editorial: abertura com retrato e fatos, os quatro capítulos (trajetória, conhecimentos,
// foco atual, objetivos), a trajetória profissional, o arsenal técnico e o contato.
export default function About() {
  const { t, L } = useLang();
  useDocumentMeta({ title: L(seo.about.title), description: L(seo.about.description) });
  const d = (ms) => ({ "--d": `${ms}ms` });

  return (
    <div className="page">
      <section className="section section--first" aria-labelledby="about-h">
        <div className="container profile profile--page">
          <div className="profile__body">
            <p className="shead__label intro" style={d(60)}><span className="shead__index">RNX</span><span>{t("nav.about")}</span><span className="shead__rule" aria-hidden="true" /></p>
            <h1 id="about-h" className="h1 intro" style={d(140)}><Rich text={t("home.aboutTitle")} /></h1>
            <p className="profile__lead intro" style={d(220)}>{L(site.about.intro)}</p>
            <dl className="facts intro" style={d(300)}>
              {site.facts.map((f) => <div key={f.id}><dt>{L(f.label)}</dt><dd>{L(f.value)}</dd></div>)}
            </dl>
            <div className="profile__actions intro" style={d(380)}>
              <Link to="/projects" className="btn btn--primary">{t("hero.explore")} <ArrowRight size={16} aria-hidden="true" /></Link>
              {site.cv && <a className="btn btn--line" href={site.cv} target="_blank" rel="noopener noreferrer">{t("hero.cv")} <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
            </div>
          </div>
          <div className="profile__photo intro" style={d(200)} data-parallax>
            <img src={site.portrait.src} alt={t("links.avatarAlt")} width="645" height="909" fetchPriority="high" />
            <span className="profile__corner profile__corner--tl" aria-hidden="true" />
            <span className="profile__corner profile__corner--br" aria-hidden="true" />
            <span className="profile__tag" aria-hidden="true">{L(site.portrait.place).toUpperCase()}</span>
          </div>
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="about-more">
        <div className="container">
          <SectionHead id="about-more" index="01" label={t("about.details")} title={t("about.moreRich")} />
          <ol className="chapters">
            {site.about.sections.map((s, n) => (
              <Reveal as="li" className="chapter" key={s.title["en-US"]} delay={(n % 2) * 90}>
                <p className="chapter__num">{String(n + 1).padStart(2, "0")}</p>
                <h3>{L(s.title)}</h3>
                {L(s.text).split("\n").map((line, i) => <p key={i}>{line}</p>)}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="about-exp">
        <div className="container">
          <SectionHead id="about-exp" index="02" label={t("home.expLabel")} title={t("exp.rich")} sub={t("home.expSub")} />
          <ExperienceList />
        </div>
      </section>

      <section className="section section--deep" aria-labelledby="about-tools">
        <div className="container">
          <SectionHead id="about-tools" index="03" label={t("home.stackLabel")} title={t("home.stackTitle")} />
          <Arsenal />
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

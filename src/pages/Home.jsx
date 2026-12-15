import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { site } from "../data/site.js";
import { projects } from "../data/projects.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";
import { seo } from "../data/seo.js";
import Hero from "../components/Hero.jsx";
import Marquee from "../components/Marquee.jsx";
import Services from "../components/Services.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import GithubActivity from "../components/GithubActivity.jsx";
import ExperienceList from "../components/ExperienceList.jsx";
import ContactCTA from "../components/ContactCTA.jsx";
import Reveal from "../components/Reveal.jsx";
import Rich from "../components/Rich.jsx";
import cutout from "../assets/images/renan-cutout.webp";

export default function Home() {
  const { t, L } = useLang();
  useDocumentMeta({ title: L(seo.home.title), description: L(seo.home.description) });
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  const toProjects = (e) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("projects")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const more = (to, key) => (
    <Link to={to} className="btn btn--dark btn--sm">{t(key)} <span className="btn__icon"><ArrowRight size={13} aria-hidden="true" /></span></Link>
  );

  return (
    <>
      <Hero onNext={toProjects} />
      <Marquee />

      {/* O QUE EU FAÇO — acordeão numerado */}
      <section className="section" id="services" aria-labelledby="services-title">
        <div className="container">
          <SectionHeader id="services-title" tag={t("home.servicesTag")} title={t("home.servicesTitle")} action={<a className="btn btn--dark btn--sm" href="#projects" onClick={toProjects}>{t("home.allServices")} <span className="btn__icon"><ArrowRight size={13} aria-hidden="true" /></span></a>} />
          <Services />
        </div>
      </section>

      {/* SOBRE — faixa escura com o retrato */}
      <section className="section band" id="about" aria-labelledby="about-title">
        <div className="container about">
          <Reveal className="about__photo">
            <span className="about__shape" aria-hidden="true" />
            <img src={cutout} alt={t("links.avatarAlt")} loading="lazy" decoding="async" width="608" height="765" />
            <span className="about__chip"><span className="dot" aria-hidden="true" />{L(site.portrait.place)}</span>
          </Reveal>
          <Reveal className="about__body" delay={100}>
            <span className="eyebrow eyebrow--light">{t("home.aboutTag")}</span>
            <h2 id="about-title" className="h2"><Rich text={t("home.whoIs")} /></h2>
            <p className="about__text">{L(site.about.preview)}</p>
            <dl className="facts">
              {site.facts.map((f) => (
                <div key={f.id}>
                  <dt>{L(f.label)}</dt>
                  <dd>{L(f.value)}</dd>
                </div>
              ))}
            </dl>
            <div className="about__actions">
              <Link to="/about" className="btn btn--accent">{t("common.learnMore")} <span className="btn__icon"><ArrowRight size={14} aria-hidden="true" /></span></Link>
              {site.cv && <a className="btn btn--ghost" href={site.cv} download>{t("hero.cv")} <Download size={15} aria-hidden="true" /></a>}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJETOS */}
      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <SectionHeader id="projects-title" tag={t("home.projectsTag")} title={t("home.projectsTitle")} sub={t("projects.sub")} action={more("/projects", "home.viewAllProjects")} />
          <div className="projects">
            {featured.map((p, n) => <ProjectCard key={p.id} project={p} index={n} total={featured.length} delay={(n % 3) * 90} />)}
          </div>
        </div>
      </section>

      {/* TRAJETÓRIA */}
      <section className="section section--alt" aria-labelledby="exp-title">
        <div className="container">
          <SectionHeader id="exp-title" tag={t("home.expTag")} title={t("home.expHeading")} sub={t("home.expSub")} action={more("/experience", "home.expMore")} />
          <ExperienceList />
        </div>
      </section>

      {/* GITHUB */}
      <section className="section" aria-labelledby="github-title">
        <div className="container">
          <SectionHeader id="github-title" tag={t("home.ghTag")} title={t("home.ghTitle")} action={more("/github", "home.githubMore")} />
          <GithubActivity weeks={40} showRepos={false} />
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

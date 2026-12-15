import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { site } from "../data/site.js";
import { socials, heroSocials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Rich from "./Rich.jsx";
import SocialIcon from "./SocialIcon.jsx";
import ToolIcon from "./ToolIcon.jsx";
import cutout from "../assets/images/renan-cutout.webp";

const links = socials.filter((s) => heroSocials.includes(s.name) && !s.placeholder);
const stackIcons = ["React", "TypeScript", "Node.js", "PostgreSQL"];

// Hero: selo "Agora", título com o nome em destaque, cargo, retrato recortado sobre um semicírculo,
// redes e stack à esquerda, frase e tecnologias à direita, botões sobre a base da foto
// e um selo circular que gira (link para o contato).
export default function Hero({ onNext }) {
  const { t, L } = useLang();
  const h = site.hero;
  const d = (ms) => ({ "--d": `${ms}ms` });
  const ring = L(h.ring).toUpperCase();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <Link to={h.badge.to} className="badge intro" style={d(80)}>
          <span className="badge__tag">{L(h.badge.tag)}</span>
          {L(h.badge.text)}
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>

        <h1 id="hero-title" className="hero__title intro" style={d(160)}><Rich text={L(h.headline)} /></h1>
        <p className="hero__role intro" style={d(240)}>{L(h.role)} · {L(site.portrait.place)}</p>

        <Link to="/contact" className="ring intro" style={d(500)}>
          <span className="sr-only">{t("hero.chat")}</span>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="ring-path" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" /></defs>
            <text><textPath href="#ring-path" textLength="230" lengthAdjust="spacing">{ring}</textPath></text>
          </svg>
          <span className="ring__btn"><ArrowUpRight size={18} aria-hidden="true" /></span>
        </Link>

        <div className="hero__stage">
          <div className="hero__side hero__side--left intro" style={d(420)}>
            <p className="hero__label">{t("hero.follow")}</p>
            <ul className="hero__socials">
              {links.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} ${t("links.external")}`}>
                    <SocialIcon name={s.icon} size={15} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="hero__stack">
              <span className="hero__stack-icons" aria-hidden="true">
                {stackIcons.map((n) => <span key={n}><ToolIcon name={n} size={15} /></span>)}
              </span>
              <p><strong>{t("hero.stack")}</strong><span>{t("hero.stackSub")}</span></p>
            </div>
          </div>

          <figure className="hero__figure intro" style={d(300)}>
            <span className="hero__arc" aria-hidden="true" />
            <img src={cutout} alt={t("links.avatarAlt")} width="608" height="765" fetchPriority="high" />
          </figure>

          <div className="hero__side hero__side--right intro" style={d(520)}>
            <Quote className="hero__quote-icon" size={26} aria-hidden="true" />
            <p className="hero__quote">{L(h.tagline)}</p>
            <ul className="hero__tags" aria-label={t("card.stack")}>
              {h.tags.map((tag) => {
                const hot = tag.endsWith("*");
                return <li key={tag} className={hot ? "is-hot" : undefined}>{hot ? tag.slice(0, -1) : tag}</li>;
              })}
            </ul>
          </div>

          <div className="hero__cta intro" style={d(620)}>
            <a className="btn btn--accent" href="#projects" onClick={onNext}>
              {t("hero.viewProjects")} <span className="btn__icon"><ArrowRight size={14} aria-hidden="true" /></span>
            </a>
            <Link className="btn btn--ghost" to="/contact">{t("hero.chat")}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

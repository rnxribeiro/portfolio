import { ArrowUp, ArrowUpRight } from "lucide-react";
import SectionLink from "./SectionLink.jsx";
import Rich from "./Rich.jsx";
import Line from "./Line.jsx";
import { site } from "../data/site.js";
import { socials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { scrollToTarget } from "../lib/smoothScroll.js";

const sections = [
  { id: "about", key: "nav.about" },
  { id: "works", key: "nav.projects" },
  { id: "stack", key: "nav.stack" },
  { id: "journey", key: "nav.experience" },
  { id: "github", key: "nav.github" },
  { id: "contact", key: "nav.contact" },
];

// Rodapé: card de vidro com assinatura, situação atual e atalhos (contato e currículo), ao lado do menu e dos
// contatos; embaixo, o nome gigante em degradê com um brilho violeta e uma barra fina com © e "voltar ao topo".
export default function Footer() {
  const { t, L, lang } = useLang();
  const links = ["github", "linkedin"].map((k) => socials.find((s) => s.icon === k && !s.placeholder)).filter(Boolean);
  const cv = site.cv && (site.cv[lang] || site.cv["pt-BR"]);
  return (
    <footer className="footer" id="footer" data-slide>
      <Line shape="footer" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__card a a--zoom" style={{ "--d": "150ms" }}>
            <p className="footer__now"><span className="live" aria-hidden="true" /> {L(site.hero.now)}</p>
            <p className="footer__sign"><Rich text={t("footer.sign")} words /></p>
            <div className="footer__cta">
              <SectionLink id="contact" className="btn btn--accent btn--sm">{t("nav.contact")} <ArrowUpRight size={14} aria-hidden="true" /></SectionLink>
              {cv && <a className="btn btn--light btn--sm" href={cv} target="_blank" rel="noopener noreferrer">{t("nav.cv")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
            </div>
          </div>
          <nav className="footer__col" aria-label={t("footer.pages")}>
            <p className="kicker">{t("footer.menu")}</p>
            <ul>{sections.map((p, i) => <li key={p.id} className="st" style={{ "--i": i, "--d0": "500ms" }}><SectionLink id={p.id}>{t(p.key)}</SectionLink></li>)}</ul>
          </nav>
          <nav className="footer__col" aria-label={t("a11y.external")}>
            <p className="kicker">{t("footer.contact")}</p>
            <ul>
              <li className="st" style={{ "--i": 0, "--d0": "600ms" }}><a href={`mailto:${site.contact.email}`}>{t("common.email")}</a></li>
              {links.map((s, i) => <li key={s.name} className="st" style={{ "--i": i + 1, "--d0": "600ms" }}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}<span className="sr-only"> {t("links.external")}</span></a></li>)}
            </ul>
          </nav>
        </div>
        <p className="footer__name" aria-hidden="true">{[...site.name].map((ch, i) => <span key={i} className="ch" style={{ "--c": i }}>{ch === " " ? "\u00a0" : ch}</span>)}<span className="ch dot" style={{ "--c": site.name.length }}>.</span></p>
        <div className="footer__bottom a" style={{ "--d": "900ms" }}>
          <span>© {site.year} {site.name} · {t("footer.rights")}</span>
          <button type="button" className="footer__top-btn" onClick={() => scrollToTarget(0)}>{t("common.backToTop")} <ArrowUp size={14} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}

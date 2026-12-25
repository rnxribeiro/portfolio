import { ArrowUp } from "lucide-react";
import SectionLink from "./SectionLink.jsx";
import Rich from "./Rich.jsx";
import Line from "./Line.jsx";
import { site } from "../data/site.js";
import { socials, heroSocials } from "../data/socials.js";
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

// Rodapé: assinatura, menu e contatos; embaixo, o nome gigante ocupando a largura toda.
export default function Footer() {
  const { t } = useLang();
  const links = socials.filter((s) => heroSocials.includes(s.name) && !s.placeholder);
  return (
    <footer className="footer" id="footer" data-slide>
      <Line shape="footer" />
      <div className="container">
        <div className="footer__top">
          <p className="footer__sign"><Rich text={t("footer.sign")} words /></p>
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
          <button type="button" className="footer__top-btn" onClick={() => scrollToTarget(0)} aria-label={t("common.backToTop")}><ArrowUp size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}

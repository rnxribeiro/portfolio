import { ArrowUp } from "lucide-react";
import SectionLink from "./SectionLink.jsx";
import Skyline from "./Skyline.jsx";
import { site } from "../data/site.js";
import { socials, heroSocials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { scrollToTarget } from "../lib/smoothScroll.js";

const sections = [
  { id: "about", key: "nav.about" },
  { id: "works", key: "nav.projects" },
  { id: "systems", key: "home.servicesLabel" },
  { id: "stack", key: "nav.stack" },
  { id: "contact", key: "nav.contact" },
];

// Rodapé em painel: assinatura grande, seções e redes. No fundo, a cidade à noite com dois feixes de luz
// varrendo o céu devagar (decorativo; parado com "reduzir movimento").
export default function Footer() {
  const { t } = useLang();
  const links = socials.filter((s) => heroSocials.includes(s.name) && !s.placeholder);
  const [first, ...rest] = site.name.split(" ");
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__panel">
          <div className="footer__sky" aria-hidden="true">
            <span className="footer__beam footer__beam--a" />
            <span className="footer__beam footer__beam--b" />
            <Skyline />
          </div>
          <div className="footer__top">
            <div className="footer__brand">
              <p className="footer__mark">{first} <span>{rest.join(" ")}</span></p>
              <p>{t("footer.tagline")}</p>
            </div>
            <nav className="footer__col" aria-label={t("footer.pages")}>
              <p className="footer__title">{t("footer.pages")}</p>
              <ul>{sections.map((p) => <li key={p.id}><SectionLink id={p.id}>{t(p.key)}</SectionLink></li>)}</ul>
            </nav>
            <nav className="footer__col" aria-label={t("a11y.external")}>
              <p className="footer__title">{t("footer.social")}</p>
              <ul>
                {links.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}<span className="sr-only"> {t("links.external")}</span></a></li>)}
                <li><a href={`mailto:${site.contact.email}`}>{t("common.email")}</a></li>
              </ul>
            </nav>
          </div>
          <div className="footer__bottom">
            <span>© {site.year} {site.name} · {t("footer.rights")}</span>
            <button type="button" className="footer__top-btn" onClick={() => scrollToTarget(0)}>{t("common.backToTop")} <ArrowUp size={13} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
}

import SectionLink from "./SectionLink.jsx";
import { ArrowUp } from "lucide-react";
import { site } from "../data/site.js";
import { socials, heroSocials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { scrollToTarget } from "../lib/smoothScroll.js";

const sections = [
  { id: "about", key: "nav.about" },
  { id: "works", key: "nav.projects" },
  { id: "stack", key: "nav.stack" },
  { id: "systems", key: "nav.systems" },
  { id: "contact", key: "nav.contact" },
];

// Rodapé minimalista: assinatura, seções da página, redes e uma linha final com copyright e "voltar ao topo".
export default function Footer() {
  const { t } = useLang();
  const links = socials.filter((s) => heroSocials.includes(s.name) && !s.placeholder);
  const toTop = () => {
    scrollToTarget(0);
  };
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <SectionLink className="nav__brand" aria-label={t("a11y.brand")}>{site.brand}<span className="nav__brand-mark" aria-hidden="true" /></SectionLink>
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
          <button type="button" className="footer__top-btn" onClick={toTop}>{t("common.backToTop")} <ArrowUp size={13} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}

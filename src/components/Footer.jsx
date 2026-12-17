import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { site } from "../data/site.js";
import { socials, heroSocials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";

const pages = [
  { to: "/projects", key: "nav.projects" },
  { to: "/about", key: "nav.about" },
  { to: "/experience", key: "nav.experience" },
  { to: "/github", key: "nav.github" },
  { to: "/contact", key: "nav.contact" },
];

// Rodapé minimalista: assinatura, páginas, redes e uma linha final com copyright e "voltar ao topo".
export default function Footer() {
  const { t } = useLang();
  const links = socials.filter((s) => heroSocials.includes(s.name) && !s.placeholder);
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="nav__brand" aria-label={t("a11y.brand")}>{site.brand}<span className="nav__brand-mark" aria-hidden="true" /></Link>
            <p>{t("footer.tagline")}</p>
          </div>
          <nav className="footer__col" aria-label={t("footer.pages")}>
            <p className="footer__title">{t("footer.pages")}</p>
            <ul>{pages.map((p) => <li key={p.key}><Link to={p.to}>{t(p.key)}</Link></li>)}</ul>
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

import { ArrowUp } from "lucide-react";
import SectionLink from "./SectionLink.jsx";
import Rich from "./Rich.jsx";
import SocialIcon from "./SocialIcon.jsx";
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

// Rodapé: um painel único (marca, frase curta e ícones à esquerda; menu e contato à direita; © e "voltar ao topo"
// embaixo) e, por trás, o nome gigante bem apagado, cortado pela borda da tela.
export default function Footer() {
  const { t, lang } = useLang();
  const links = ["github", "linkedin", "email"].map((k) => socials.find((s) => s.icon === k && !s.placeholder)).filter(Boolean);
  const cv = site.cv && (site.cv[lang] || site.cv["pt-BR"]);
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <footer className="footer" id="footer" data-slide>
      <div className="container">
        <div className="footer__panel a a--zoom" style={{ "--d": "150ms" }}>
          <div className="footer__top">
            <div className="footer__brand">
              <SectionLink id="" className="footer__logo">{site.name}<span>.</span></SectionLink>
              <p className="footer__tag">{t("footer.tagline")}</p>
              <ul className="footer__icons">
                {links.map((s) => (
                  <li key={s.name}><a className="round" href={s.url} {...(s.icon === "email" ? {} : ext)} aria-label={s.icon === "email" ? t("common.email") : `${s.name} ${t("links.external")}`}><SocialIcon name={s.icon} size={15} /></a></li>
                ))}
              </ul>
            </div>
            <nav className="footer__col" aria-label={t("footer.pages")}>
              <p className="footer__head">{t("footer.menu")}</p>
              <ul>{sections.map((p, i) => <li key={p.id} className="st" style={{ "--i": i, "--d0": "450ms" }}><SectionLink id={p.id}>{t(p.key)}</SectionLink></li>)}</ul>
            </nav>
            <nav className="footer__col" aria-label={t("a11y.external")}>
              <p className="footer__head">{t("footer.contact")}</p>
              <ul>
                {links.map((s, i) => <li key={s.name} className="st" style={{ "--i": i, "--d0": "550ms" }}><a href={s.url} {...(s.icon === "email" ? {} : ext)}>{s.icon === "email" ? t("common.email") : s.name}{s.icon !== "email" && <span className="sr-only"> {t("links.external")}</span>}</a></li>)}
                {cv && <li className="st" style={{ "--i": links.length, "--d0": "550ms" }}><a href={cv} {...ext}>{t("nav.cv")}<span className="sr-only"> {t("links.external")}</span></a></li>}
              </ul>
            </nav>
          </div>
          <div className="footer__bottom">
            <span>© {site.year} {site.name} · {t("footer.rights")}</span>
            <button type="button" className="footer__top-btn" onClick={() => scrollToTarget(0)}>{t("common.backToTop")} <ArrowUp size={13} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <p className="footer__name" aria-hidden="true">{[...site.name].map((ch, i) => <span key={i} className="ch" style={{ "--c": i }}>{ch === " " ? "\u00a0" : ch}</span>)}</p>
    </footer>
  );
}

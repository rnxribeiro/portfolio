import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import LangSwitch from "./LangSwitch.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import SectionLink from "./SectionLink.jsx";

const links = [
  { id: "about", key: "nav.about" },
  { id: "works", key: "nav.projects" },
  { id: "stack", key: "nav.stack" },
  { id: "journey", key: "nav.experience" },
  { id: "github", key: "nav.github" },
  { id: "contact", key: "nav.contact" },
];

// Navbar: nome, links para as seções da página (site de uma página só), idioma, tema e currículo.
// O link ativo segue a seção que está na tela (scroll spy). Transparente no topo; ao rolar ganha fundo escuro com blur
// discreto. Uma linha fina na base mostra o progresso de leitura da página. No celular, os links abrem num painel.
export default function Navbar() {
  const { t, lang } = useLang();
  const cv = site.cv && (site.cv[lang] || site.cv["pt-BR"]);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { pathname, hash } = useLocation();
  const bar = useRef(null);

  useEffect(() => {
    // desempenho: a altura da página é medida só quando ela muda (ResizeObserver), nunca a cada frame,
    // e o progresso vai direto no transform da barra (nada de variável no :root, que recalcularia a página toda)
    const root = document.documentElement;
    let raf = 0, max = 1, tops = [];
    const measure = () => {
      max = Math.max(1, root.scrollHeight - window.innerHeight);
      const y0 = window.scrollY;
      tops = links.map((l) => { const el = document.getElementById(l.id); return el ? el.getBoundingClientRect().top + y0 : Infinity; });
      onScroll();
    };
    const update = () => {
      raf = 0;
      if (root.classList.contains("deck")) return; // no modo "telas" quem informa é o evento deck:change
      const y = window.scrollY;
      setScrolled(y > 8);
      const line = y + window.innerHeight * 0.4;
      let a = "";
      tops.forEach((top, i) => { if (top <= line) a = links[i].id; });
      setActive(y >= max - 4 ? links[links.length - 1].id : a);
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, y / max).toFixed(4)})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    measure();
    const onDeck = (e) => {
      const { index, n, id } = e.detail;
      setScrolled(false);
      setActive(links.some((l) => l.id === id) ? id : "");
      if (bar.current) bar.current.style.transform = `scaleX(${(index / Math.max(1, n - 1)).toFixed(4)})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("deck:change", onDeck);
    return () => { ro.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); window.removeEventListener("deck:change", onDeck); cancelAnimationFrame(raf); };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const item = (l, children) => (
    <SectionLink key={l.id} id={l.id} onNavigate={() => setOpen(false)} className={active === l.id ? "is-active" : undefined} aria-current={active === l.id ? "location" : undefined}>{children}</SectionLink>
  );

  return (
    <header className={`nav${scrolled || open ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav__wrap container"><div className="nav__bar">
        <SectionLink className="nav__brand" onNavigate={() => setOpen(false)}>
          <img className="nav__avatar" src={site.portrait.src} alt="" width="34" height="34" decoding="async" />
          <span className="nav__handle">@rnxribeiro</span>
          <span className="sr-only"> — {site.name}</span>
        </SectionLink>
        <nav className="nav__links" aria-label={t("a11y.mainNav")}>
          {links.map((l) => item(l, t(l.key)))}
        </nav>
        <div className="nav__tools">
          <LangSwitch />
          <ThemeToggle />
          {cv && (
            <a className="btn btn--accent btn--sm nav__cv" href={cv} target="_blank" rel="noopener noreferrer">
              {t("nav.cv")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span>
            </a>
          )}
          <button type="button" className="icon-btn nav__toggle" aria-label={open ? t("a11y.closeMenu") : t("a11y.openMenu")} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
        <span className="nav__progress" ref={bar} aria-hidden="true" />
      </div></div>
      <nav id="mobile-menu" className="nav__sheet" aria-label={t("a11y.mobileNav")} inert={!open}>
        {links.map((l, i) => item(l, <><span className="nav__i">{String(i + 1).padStart(2, "0")}</span>{t(l.key)}<ArrowUpRight size={16} aria-hidden="true" /></>))}
        <div className="nav__sheet-lang">
          <LangSwitch />
          {cv && <a className="btn btn--accent btn--sm" href={cv} target="_blank" rel="noopener noreferrer">{t("nav.cv")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
        </div>
      </nav>
    </header>
  );
}

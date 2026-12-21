import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import LangSwitch from "./LangSwitch.jsx";
import { scrollToTarget } from "../lib/smoothScroll.js";

const links = [
  { to: "/about", key: "nav.about" },
  { to: "/projects", key: "nav.projects" },
  { to: "/#stack", key: "nav.stack", hash: true },
  { to: "/contact", key: "nav.contact" },
];

// Navbar: assinatura RNX, quatro links e o idioma. Transparente no topo; ao rolar ganha fundo escuro com blur
// discreto. Uma linha fina na base mostra o progresso de leitura da página. No celular, os links abrem num painel.
export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const bar = useRef(null);

  useEffect(() => {
    // desempenho: a altura da página é medida só quando ela muda (ResizeObserver), nunca a cada frame,
    // e o progresso vai direto no transform da barra (nada de variável no :root, que recalcularia a página toda)
    const root = document.documentElement;
    let raf = 0, max = 1;
    const measure = () => { max = Math.max(1, root.scrollHeight - window.innerHeight); onScroll(); };
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, y / max).toFixed(4)})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); cancelAnimationFrame(raf); };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (l) => (l.hash ? pathname === "/" && hash === "#stack" : pathname.startsWith(l.to));
  // link com #hash na própria Home: rola até a seção mesmo se o endereço já tiver esse #hash
  // (o React Router não dispara nada quando o destino é igual ao endereço atual)
  const onHash = (e, l) => {
    const id = l.to.split("#")[1];
    if (!l.hash || pathname !== "/" || hash !== `#${id}`) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    scrollToTarget(el);
  };
  const item = (l, children) => (
    <NavLink key={l.key} to={l.to} onClick={(e) => onHash(e, l)} className={() => (isActive(l) ? "is-active" : undefined)} aria-current={isActive(l) ? "page" : undefined}>{children}</NavLink>
  );

  return (
    <header className={`nav${scrolled || open ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav__bar container">
        <Link to="/" className="nav__brand" aria-label={t("a11y.brand")}>
          {site.brand}<span className="nav__brand-mark" aria-hidden="true" />
        </Link>
        <nav className="nav__links" aria-label={t("a11y.mainNav")}>
          {links.map((l, i) => item(l, <><span className="nav__i" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{t(l.key)}</>))}
        </nav>
        <div className="nav__tools">
          <LangSwitch />
          {site.cv && (
            <a className="btn btn--line btn--sm nav__cv" href={site.cv} target="_blank" rel="noopener noreferrer">
              {t("nav.cv")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span>
            </a>
          )}
          <button type="button" className="icon-btn nav__toggle" aria-label={open ? t("a11y.closeMenu") : t("a11y.openMenu")} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <span className="nav__progress" ref={bar} aria-hidden="true" />
      <nav id="mobile-menu" className="nav__sheet" aria-label={t("a11y.mobileNav")} inert={!open}>
        {links.map((l, i) => item(l, <><span className="nav__i">{String(i + 1).padStart(2, "0")}</span>{t(l.key)}<ArrowUpRight size={16} aria-hidden="true" /></>))}
        <div className="nav__sheet-lang">
          <LangSwitch />
          {site.cv && <a className="btn btn--line btn--sm" href={site.cv} target="_blank" rel="noopener noreferrer">{t("nav.cv")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>}
        </div>
      </nav>
    </header>
  );
}

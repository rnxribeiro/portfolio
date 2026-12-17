import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import LangSwitch from "./LangSwitch.jsx";

const links = [
  { to: "/projects", key: "nav.projects" },
  { to: "/#stack", key: "nav.stack", hash: true },
  { to: "/about", key: "nav.about" },
  { to: "/contact", key: "nav.contact" },
];

// Navbar: assinatura RNX, quatro links e o idioma. Transparente no topo; ao rolar ganha fundo escuro com blur
// discreto. Uma linha fina na base mostra o progresso de leitura da página. No celular, os links abrem num painel.
export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (l) => (l.hash ? pathname === "/" && hash === "#stack" : pathname.startsWith(l.to));
  const item = (l, children) => (
    <NavLink key={l.key} to={l.to} className={() => (isActive(l) ? "is-active" : undefined)} aria-current={isActive(l) ? "page" : undefined}>{children}</NavLink>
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
          <button type="button" className="icon-btn nav__toggle" aria-label={open ? t("a11y.closeMenu") : t("a11y.openMenu")} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <span className="nav__progress" aria-hidden="true" />
      <nav id="mobile-menu" className="nav__sheet" aria-label={t("a11y.mobileNav")} inert={!open}>
        {links.map((l, i) => item(l, <><span className="nav__i">{String(i + 1).padStart(2, "0")}</span>{t(l.key)}<ArrowUpRight size={16} aria-hidden="true" /></>))}
        <div className="nav__sheet-lang"><LangSwitch /></div>
      </nav>
    </header>
  );
}

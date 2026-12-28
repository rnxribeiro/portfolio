import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";

const current = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

// Alterna entre tema claro e escuro. A escolha fica salva (localStorage); na primeira visita vale o escuro
// (padrão, aplicado pelo script no index.html, que aplica antes de desenhar a página).
export default function ThemeToggle({ className = "" }) {
  const { t } = useLang();
  const [theme, setTheme] = useState(current);
  const [spun, setSpun] = useState(false); // anima o ícone só depois de um clique (não ao carregar)

  useEffect(() => {
    // mantém vários botões (navbar e menu do celular) em sincronia
    const onChange = () => setTheme(current());
    window.addEventListener("themechange", onChange);
    return () => window.removeEventListener("themechange", onChange);
  }, []);

  const apply = (next) => {
    const root = document.documentElement;
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#08080d" : "#f4f4fb");
    try { localStorage.setItem("theme", next); } catch { /* sem armazenamento: vale só nesta visita */ }
    window.dispatchEvent(new Event("themechange"));
  };

  // Troca com um círculo que nasce do botão e se espalha pela tela inteira (View Transitions API), com um anel
  // de onda em volta. Sem suporte ou com "reduzir movimento": troca suave de cores.
  const toggle = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    setSpun(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      root.classList.add("theme-swap");
      apply(next);
      setTimeout(() => root.classList.remove("theme-swap"), 450);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--tx", `${x}px`);
    root.style.setProperty("--ty", `${y}px`);
    root.classList.add("theme-vt");
    const vt = document.startViewTransition(() => apply(next));
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "cubic-bezier(0.7, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
    vt.finished.finally(() => root.classList.remove("theme-vt"));
  };

  const dark = theme === "dark";
  return (
    <button type="button" className={`theme-btn${spun ? " is-spun" : ""} ${className}`} onClick={toggle} aria-label={dark ? t("theme.toLight") : t("theme.toDark")}>
      {dark ? <Sun key="sun" size={16} aria-hidden="true" /> : <Moon key="moon" size={16} aria-hidden="true" />}
      <span className="theme-btn__wave" key={theme} aria-hidden="true" />
    </button>
  );
}

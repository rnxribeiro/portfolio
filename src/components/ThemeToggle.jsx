import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";

const current = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

// Alterna entre tema claro e escuro. A escolha fica salva (localStorage); na primeira visita vale o tema do
// sistema (script no index.html, que aplica antes de desenhar a página).
export default function ThemeToggle({ className = "" }) {
  const { t } = useLang();
  const [theme, setTheme] = useState(current);

  useEffect(() => {
    // mantém vários botões (navbar e menu do celular) em sincronia
    const onChange = () => setTheme(current());
    window.addEventListener("themechange", onChange);
    return () => window.removeEventListener("themechange", onChange);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-swap");
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#0e0e0f" : "#f3f2ef");
    try { localStorage.setItem("theme", next); } catch { /* sem armazenamento: vale só nesta visita */ }
    window.dispatchEvent(new Event("themechange"));
    setTimeout(() => root.classList.remove("theme-swap"), 450);
  };

  const dark = theme === "dark";
  return (
    <button type="button" className={`theme-btn ${className}`} onClick={toggle} aria-label={dark ? t("theme.toLight") : t("theme.toDark")}>
      {dark ? <Sun key="sun" size={16} aria-hidden="true" /> : <Moon key="moon" size={16} aria-hidden="true" />}
    </button>
  );
}

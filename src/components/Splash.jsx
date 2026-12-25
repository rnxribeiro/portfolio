import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";

// Tela de carregamento "de dev": um terminal que roda o servidor do portfólio. O tempo mostrado ("ready in … ms")
// e a barra de progresso são reais (tempo até as fontes e imagens carregarem). Aparece uma vez por abertura do
// site; some quando passou o tempo mínimo E a página carregou (com limite máximo). Clique ou qualquer tecla pula.
// Com "reduzir movimento" ativo, ela não aparece. Ao sair, avisa o hero (evento splash:done) para começar.
const cfg = site.splash;

function shouldShow(pathname) {
  if (!cfg.enabled) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return !cfg.excludePaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

const BAR = 22;

export default function Splash() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [phase, setPhase] = useState(() => (shouldShow(pathname) ? "show" : "gone")); // show → hide → gone
  const [pct, setPct] = useState(0);
  const [readyMs, setReadyMs] = useState(null);
  const t0 = useRef(performance.now());

  useLayoutEffect(() => {
    if (phase !== "show") return;
    const root = document.documentElement;
    root.classList.add("is-loading");
    return () => { root.classList.remove("is-loading"); window.dispatchEvent(new Event("splash:done")); };
  }, [phase]);

  useEffect(() => {
    if (phase !== "show") return;
    let cancelled = false, raf = 0, done = false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const loaded = document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true }));
    Promise.all([fonts, loaded]).then(() => { done = true; if (!cancelled) setReadyMs(Math.round(performance.now())); });
    // barra: avança com o tempo e só chega a 100% quando a página terminou de carregar
    const tick = (now) => {
      const start = 250 + 4.2 * 330; // a linha da barra aparece aqui (ver --l no CSS)
      const p = Math.max(0, Math.min(1, (now - t0.current - start) / (cfg.minMs - start - 350)));
      setPct(Math.round((done ? p : Math.min(p, 0.9)) * 100));
      if (!cancelled) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    Promise.race([Promise.all([wait(cfg.minMs), fonts, loaded]), wait(cfg.maxMs)]).then(() => { if (!cancelled) setPhase("hide"); });
    const skip = () => setPhase("hide");
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => { cancelled = true; cancelAnimationFrame(raf); window.removeEventListener("keydown", skip); window.removeEventListener("pointerdown", skip); };
  }, [phase]);

  useEffect(() => {
    if (phase !== "hide") return;
    const id = setTimeout(() => setPhase("gone"), 750);
    return () => clearTimeout(id);
  }, [phase]);

  if (phase === "gone") return null;

  const filled = Math.round((pct / 100) * BAR);
  return (
    <div className={`splash${phase === "hide" ? " is-hiding" : ""}`} role="status" aria-live="polite">
      <span className="sr-only">{t("splash.loading")}</span>
      <div className="term" aria-hidden="true">
        <div className="term__bar"><i /><i /><i /><span>~/renan-ribeiro — zsh</span></div>
        <div className="term__body">
          <p className="term__l" style={{ "--l": 0 }}><span className="term__path">~/renan-ribeiro</span> <span className="term__git">git:(main)</span></p>
          <p className="term__l" style={{ "--l": 1 }}><span className="term__ps">$</span> <span className="term__cmd">npm run dev</span></p>
          <p className="term__l term__dim" style={{ "--l": 2 }}>&gt; renan-ribeiro@{site.year} dev</p>
          <p className="term__l term__dim" style={{ "--l": 2.4 }}>&gt; vite</p>
          <p className="term__l" style={{ "--l": 3.2 }}>
            <span className="term__vite">VITE</span> <span className="term__dim">ready in</span> <b>{readyMs ?? "…"} ms</b>
          </p>
          <p className="term__l" style={{ "--l": 3.6 }}><span className="term__ok">➜</span> <span className="term__dim">Local:</span> <span className="term__url">rnxribeirodev.vercel.app</span></p>
          <p className="term__l term__prog" style={{ "--l": 4.2 }}>
            <span className="term__fill">{"█".repeat(filled)}</span><span className="term__dim">{"░".repeat(BAR - filled)}</span> {String(pct).padStart(3, " ")}% <span className="term__dim">{t("splash.compiling")}</span>
          </p>
          <p className="term__l" style={{ "--l": 5 }}>{pct >= 100 ? <><span className="term__ok">✓</span> {t("splash.ready")}</> : <><span className="term__ps">$</span> <span className="term__caret" /></>}</p>
        </div>
      </div>
      <p className="splash__skip" aria-hidden="true">{t("splash.skip")}</p>
    </div>
  );
}

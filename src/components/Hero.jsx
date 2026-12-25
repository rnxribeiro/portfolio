import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import SectionLink from "./SectionLink.jsx";
import Line from "./Line.jsx";

const reduced = () => typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Hero com abertura: "Bem-vindo!" aparece saindo do desfoque, some do mesmo jeito e no lugar entra o nome,
// palavra por palavra; depois a função, os botões e as linhas-guia. Ao fim, avisa a linha vermelha (classe
// "intro-done" no <html>) para ser desenhada. Com "reduzir movimento", tudo aparece direto.
export default function Hero() {
  const { t, L } = useLang();
  // "wait": a tela de carregamento ainda está aberta (html.is-loading); a abertura começa quando ela sai
  const [phase, setPhase] = useState(() => (reduced() ? "done" : site.splash.enabled ? "wait" : "welcome"));
  const [a, b] = L(site.hero.roleLine).split("&");

  useEffect(() => {
    const root = document.documentElement;
    if (phase === "done") { root.classList.add("intro-done"); return; }
    if (phase === "wait") {
      const go = () => setPhase("welcome");
      if (!root.classList.contains("is-loading")) { go(); return; }
      window.addEventListener("splash:done", go, { once: true });
      return () => window.removeEventListener("splash:done", go);
    }
    const t1 = setTimeout(() => setPhase("name"), 1500);
    const t2 = setTimeout(() => setPhase("done"), 2900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [phase]);

  return (
    <section className="hero" data-phase={phase} aria-labelledby="hero-title" data-slide>
      <Line shape="hero" />
      <div className="container hero__in">
        <p className="hero__welcome" aria-hidden="true">{t("splash.welcome")}</p>
        <span className="guide guide--v" aria-hidden="true" />
        <span className="guide guide--h" aria-hidden="true" />
        <span className="guide guide--h2" aria-hidden="true" />
        <h1 id="hero-title" className="hero__title">
          <span className="sr-only">{site.name}</span>
          <span aria-hidden="true">{site.name.split(" ").map((word, wi, all) => {
            const start = all.slice(0, wi).join("").length;
            return <span key={wi}>{wi > 0 && " "}<span className="hero__word">{[...word].map((ch, ci) => <span key={ci} className="w" style={{ "--w": start + ci }}>{ch}</span>)}</span></span>;
          })}</span>
          <span className="dot" aria-hidden="true">.</span>
        </h1>
        <p className="hero__role">{a}{b !== undefined && <><span className="amp">&amp;</span>{b}</>}</p>
        <div className="hero__cta">
          <SectionLink className="btn btn--dark" id="works">{t("works.title")}</SectionLink>
          <SectionLink className="btn btn--light" id="contact">{t("hero.chat")}</SectionLink>
        </div>
      </div>
      <SectionLink className="hero__scroll" id="about">{t("hero.scroll")} <ArrowDown size={13} aria-hidden="true" /></SectionLink>
    </section>
  );
}

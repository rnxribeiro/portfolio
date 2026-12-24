import { ArrowDown } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import SectionLink from "./SectionLink.jsx";

// Hero: só o nome, bem grande, a função (com o "&" em laranja) e duas ações. Embaixo, um convite para rolar.
export default function Hero() {
  const { t, L } = useLang();
  const [a, b] = L(site.hero.roleLine).split("&");
  const d = (ms) => ({ "--d": `${ms}ms` });
  return (
    <section className="hero" aria-labelledby="hero-title" data-snake>
      <div className="container hero__in">
        <h1 id="hero-title" className="hero__title intro" style={d(100)}>{site.name}<span className="dot" aria-hidden="true">.</span></h1>
        <p className="hero__role intro" style={d(220)}>{a}{b !== undefined && <><span className="amp">&amp;</span>{b}</>}</p>
        <div className="hero__cta intro" style={d(320)}>
          <SectionLink className="btn btn--dark" id="works">{t("works.title")}</SectionLink>
          <SectionLink className="btn btn--light" id="contact">{t("hero.chat")}</SectionLink>
        </div>
      </div>
      <SectionLink className="hero__scroll intro" style={d(600)} id="about">{t("hero.scroll")} <ArrowDown size={13} aria-hidden="true" /></SectionLink>
    </section>
  );
}

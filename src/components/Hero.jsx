import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Rich from "./Rich.jsx";
import CoreVisual from "./CoreVisual.jsx";
import SectionLink from "./SectionLink.jsx";

// Relógio de São Paulo (dado real, atualizado a cada segundo) para o painel técnico do hero.
function useSaoPauloTime() {
  const fmt = () => new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
  const [now, setNow] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setNow(fmt()), 1000); return () => clearInterval(id); }, []);
  return now;
}

// Hero: composição assimétrica. À esquerda, identificador, título, texto e ações; à direita, o núcleo geométrico
// dentro de um quadro técnico (marcas de canto, eixos e coordenadas). Embaixo, uma régua com dados reais.
export default function Hero() {
  const { t, L } = useLang();
  const h = site.hero;
  const time = useSaoPauloTime();
  const d = (ms) => ({ "--d": `${ms}ms` });

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="mono-label intro" style={d(80)}><span className="mono-label__dot" aria-hidden="true" />{site.name} · {h.label}</p>
          <h1 id="hero-title" className="hero__title intro" style={d(160)}><Rich text={L(h.headline)} /></h1>
          <p className="hero__sub intro" style={d(260)}>{L(h.sub)}</p>
          <div className="hero__cta intro" style={d(360)}>
            <SectionLink className="btn btn--primary" id="works">{t("hero.explore")} <ArrowDownRight size={16} aria-hidden="true" /></SectionLink>
            <SectionLink className="btn btn--line" id="about">{t("hero.aboutMe")} <ArrowRight size={16} aria-hidden="true" /></SectionLink>
          </div>
        </div>

        <div className="core chrome intro" style={d(220)} aria-hidden="true">
          <CoreVisual />
          <div className="core__caption">
            <span className="core__name">RNX Core</span>
            <span className="core__meta">São Paulo · <time>{time}</time> UTC−3</span>
          </div>
        </div>
      </div>
    </section>
  );
}

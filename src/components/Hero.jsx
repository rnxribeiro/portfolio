import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Rich from "./Rich.jsx";
import SectionLink from "./SectionLink.jsx";
import { toolIcon } from "./ToolIcon.jsx";
import TechIcon from "./TechIcon.jsx";
import stipple from "../assets/images/renan-stipple.webp";

// Posições dos ícones (em % da área da arte) e inclinação. "back" = atrás da cabeça, saindo do buraco.
// O buraco fica em (50%, 30.7%) — é de lá que os ícones sobem na entrada.
const HOLE = { x: 50, y: 30.7 };
const RATIO = 672 / 760; // altura / largura da área da arte
const techs = [
  { name: "React", x: 13, y: 38.8, r: -10 },
  { name: "TypeScript", x: 23, y: 17.8, r: 8 },
  { name: "JavaScript", x: 36, y: 6.1, r: -6 },
  { name: "Supabase", x: 42, y: 26, r: -4, back: true },
  { name: "Next.js", x: 51, y: 4.9, r: 4 },
  { name: "Vite", x: 59, y: 24.8, r: 9, back: true },
  { name: "Node.js", x: 65, y: 8.4, r: -8 },
  { name: "PostgreSQL", x: 77, y: 18.9, r: 10 },
  { name: "Tailwind CSS", x: 88, y: 37.6, r: -7 },
];

// Hero centralizado: rótulo, título, texto e ações; embaixo, o retrato pontilhado com a "cabeça aberta"
// e as ferramentas que eu uso flutuando para fora dela. A arte é decorativa (as techs estão listadas na faixa logo abaixo).
export default function Hero() {
  const { t, L } = useLang();
  const h = site.hero;
  const [first, ...restName] = site.name.split(" ");
  const last = restName.join(" ");
  const d = (ms) => ({ "--d": `${ms}ms` });
  const art = useRef(null);

  // Os ícones acompanham levemente o mouse (cada um com uma profundidade). Só com mouse e sem "reduzir movimento".
  useEffect(() => {
    const el = art.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, mx = 0, my = 0;
    const apply = () => { raf = 0; el.style.setProperty("--mx", mx.toFixed(3)); el.style.setProperty("--my", my.toFixed(3)); };
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="hero hero--center" aria-labelledby="hero-title">
      <div className="container hero__copy">
        <p className="mono-label intro" style={d(80)}><span className="mono-label__dot" aria-hidden="true" />{h.label} · São Paulo</p>
        <h1 id="hero-title" className="hero__title hero__title--name intro" style={d(160)}><Rich text={`${first} ~${last}~`} /></h1>
        <p className="hero__sub intro" style={d(260)}>{L(h.sub)}</p>
        <div className="hero__cta intro" style={d(360)}>
          <SectionLink className="btn btn--primary" id="works">{t("hero.explore")} <ArrowDownRight size={16} aria-hidden="true" /></SectionLink>
          <SectionLink className="btn btn--line" id="about">{t("hero.aboutMe")} <ArrowRight size={16} aria-hidden="true" /></SectionLink>
        </div>
      </div>

      <div className="head-art" ref={art} aria-hidden="true">
        <img className="head-art__img" src={stipple} alt="" width="540" height="645" decoding="async" fetchpriority="high" />
        {techs.map((tc, i) => {
          const icon = toolIcon(tc.name);
          if (!icon) return null;
          const style = {
            left: `${tc.x}%`, top: `${tc.y}%`, "--r": `${tc.r}deg`, "--c": `#${icon.hex}`,
            "--dx": `${(HOLE.x - tc.x).toFixed(1)}cqw`, "--dy": `${((HOLE.y - tc.y) * RATIO).toFixed(1)}cqw`,
            "--d": `${520 + i * 70}ms`, "--f": `${(i % 3) * -1.3}s`, "--z": (0.6 + (i % 4) * 0.35).toFixed(2),
          };
          return <TechIcon key={tc.name} name={tc.name} icon={icon} style={style} back={tc.back} />;
        })}
      </div>
    </section>
  );
}

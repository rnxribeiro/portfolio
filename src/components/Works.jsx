import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { scrollToTarget } from "../lib/smoothScroll.js";
import ProjectCard from "./ProjectCard.jsx";
import SectionHead from "./SectionHead.jsx";
import Rich from "./Rich.jsx";
import Decode from "./Decode.jsx";

const pad = (n) => String(n).padStart(2, "0");

// Liga a rolagem horizontal fixa só em telas largas e sem "reduzir movimento".
function usePinned() {
  const q = "(min-width: 901px) and (prefers-reduced-motion: no-preference)";
  const [on, setOn] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setOn(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return on;
}

// Projetos. Em telas largas: a seção trava na tela e os projetos passam na horizontal conforme a rolagem,
// com abas (clicáveis) que se preenchem, contador e barra de progresso. No celular ou com "reduzir movimento":
// lista vertical comum.
export default function Works({ items, titleId }) {
  const { t } = useLang();
  const pinned = usePinned() && items.length > 1;
  const n = items.length;
  const root = useRef(null);
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const fills = useRef([]);
  const slides = useRef([]);
  const bar = useRef(null);

  useEffect(() => {
    if (!pinned) return;
    const el = root.current;
    let raf = 0, last = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      const x = p * (n - 1);
      track.current.style.transform = `translate3d(${(-x * 100) / n}%, 0, 0)`;
      slides.current.forEach((s, i) => {
        if (!s) return;
        const d = Math.min(1, Math.abs(x - i));
        s.style.opacity = String(1 - d * 0.65);
        s.style.setProperty("--dx", (x - i).toFixed(3));
      });
      fills.current.forEach((f, i) => { if (f) f.style.transform = `scaleX(${Math.min(1, Math.max(0, x - i + 1)).toFixed(3)})`; });
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
      setActive(Math.round(x));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pinned, n]);

  const goTo = (i) => {
    const el = root.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollToTarget(top + (span * i) / (n - 1) + 2);
  };

  if (!pinned) {
    return (
      <div className="container">
        <SectionHead id={titleId} index="02" label={t("home.worksLabel")} title={t("home.worksTitle")} sub={t("home.worksSub")} />
        <div className="works">
          {items.map((p, i) => <ProjectCard key={p.id} project={p} index={i} total={n} variant="feature" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="hs" ref={root} style={{ "--n": n }}>
      <div className="hs__sticky">
        <div className="container hs__head">
          <div>
            <p className="shead__label"><span className="shead__index">02</span><span><Decode text={t("home.worksLabel")} /></span></p>
            <h2 id={titleId} className="h2 hs__title"><Rich text={t("home.worksTitle")} /></h2>
          </div>
          <div className="hs__tabs" role="group" aria-label={t("home.worksLabel")}>
            {items.map((p, i) => (
              <button key={p.id} type="button" className={`hs__tab${active === i ? " is-active" : ""}`} aria-current={active === i ? "true" : undefined} onClick={() => goTo(i)}>
                <span className="hs__tab-line"><i ref={(e) => (fills.current[i] = e)} /></span>
                <span className="hs__tab-i">{pad(i + 1)}</span>
                <span className="hs__tab-name">{p.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hs__viewport">
          <div className="hs__track" ref={track} style={{ width: `${n * 100}%` }}>
            {items.map((p, i) => (
              <div className="hs__slide" key={p.id} ref={(e) => (slides.current[i] = e)} style={{ width: `${100 / n}%` }} onFocus={() => active !== i && goTo(i)}>
                <div className="container">
                  <ProjectCard project={p} index={i} total={n} variant="feature" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="container hs__foot" aria-hidden="true">
          <span className="hs__count">{pad(active + 1)} / {pad(n)}</span>
          <span className="hs__progress"><i ref={bar} /></span>
          <span className="hs__hint">{t("home.worksHint")} →</span>
        </div>
      </div>
    </div>
  );
}

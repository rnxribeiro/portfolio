import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useSteps } from "../hooks/useSteps.js";
import SocialIcon from "./SocialIcon.jsx";
import Rich from "./Rich.jsx";

const pad = (k) => String(k).padStart(2, "0");

// "Meus projetos": título, contador e setas em cima; embaixo, uma faixa horizontal de cards (um por projeto) que
// rola de lado: arrastando no celular, com rolagem lateral do trackpad, pelas setas ou, no modo "telas", com a
// rolagem normal (cada passo da roda leva ao próximo projeto antes de ir para a próxima seção).
export default function Works({ items, titleId }) {
  const { t, L } = useLang();
  const n = items.length;
  const s = useSteps(n);
  const track = useRef(null);
  const fromScroll = useRef(false);
  const ext = { target: "_blank", rel: "noopener noreferrer" };

  // índice ativo → posição da faixa
  useEffect(() => {
    if (fromScroll.current) { fromScroll.current = false; return; }
    const el = track.current, card = el?.children[s.active];
    if (!card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - el.firstElementChild.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, [s.active]);

  // rolagem da faixa (dedo/trackpad) → índice ativo
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0, idle = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = el.scrollLeft + el.firstElementChild.offsetLeft;
        let best = 0, d = Infinity;
        [...el.children].forEach((c, i) => { const k = Math.abs(c.offsetLeft - x); if (k < d) { d = k; best = i; } });
        clearTimeout(idle);
        idle = setTimeout(() => { if (best !== s.active) { fromScroll.current = true; s.goTo(best); } }, 90);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); clearTimeout(idle); };
  });

  return (
    <div className="container works" ref={s.root}>
      <div className="works__head">
        <div>
          <h2 id={titleId} className="title"><Rich text={t("works.title")} words /></h2>
          <p className="split__sub a" style={{ "--d": "200ms" }}>{t("works.sub")}</p>
        </div>
        <div className="works__nav a" style={{ "--d": "350ms" }}>
          <p className="works__count" aria-live="polite"><b>{pad(s.active + 1)}</b> / {pad(n)}</p>
          <div className="works__bar" aria-hidden="true"><span style={{ width: `${((s.active + 1) / n) * 100}%` }} /></div>
          <button type="button" className="round" onClick={() => s.goTo(s.active - 1)} aria-label={t("works.prev")}><ArrowLeft size={16} aria-hidden="true" /></button>
          <button type="button" className="round" onClick={() => s.goTo(s.active + 1)} aria-label={t("works.next")}><ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>

      <ul className="works__track a" style={{ "--d": "300ms" }} ref={track} tabIndex={-1}>
        {items.map((it, i) => (
          <li key={it.id} className={`work${i === s.active ? " is-on" : ""}`} onClick={() => i !== s.active && s.goTo(i)}>
            <div className={`work__img${it.imageInvert ? " is-inverted" : ""}`}>
              {it.image ? <img src={it.image} alt={`${t("works.preview")} ${it.title}`} loading="lazy" decoding="async" draggable="false" /> : <span>{it.title}</span>}
            </div>
            <div className="work__foot">
              <div>
                <p className="work__meta">{pad(i + 1)} · {L(it.category)} · {it.technologies.slice(0, 3).join(" + ")}</p>
                <h3 className="work__title">{it.title}</h3>
                <p className="work__desc">{L(it.description)}</p>
              </div>
              <div className="work__actions">
                {it.link
                  ? <a className="btn btn--dark btn--sm" href={it.link} {...ext} tabIndex={i === s.active ? 0 : -1}>{t("works.view")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>
                  : <span className="soon">{t("card.inProgress")}</span>}
                {it.github && <a className="round" href={it.github} {...ext} tabIndex={i === s.active ? 0 : -1} aria-label={`GitHub — ${it.title} ${t("links.external")}`}><SocialIcon name="github" size={15} /></a>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

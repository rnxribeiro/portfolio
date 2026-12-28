import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useSteps } from "../hooks/useSteps.js";
import SocialIcon from "./SocialIcon.jsx";
import Rich from "./Rich.jsx";

// "Meus projetos": lista à esquerda e um preview grande à direita. No modo "telas" a rolagem passa de um projeto
// para o outro (o preview novo entra deslizando e saindo do desfoque); a lista também funciona como abas.
export default function Works({ items, titleId }) {
  const { t, L } = useLang();
  const n = items.length;
  const s = useSteps(n);
  const p = items[s.active];
  const ext = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="container split" ref={s.root}>
      <div className="split__side">
        <h2 id={titleId} className="title"><Rich text={t("works.title")} words /></h2>
        <p className="split__sub a" style={{ "--d": "200ms" }}>{t("works.sub")}</p>
        <ul className="picker">
          {items.map((it, i) => (
            <li key={it.id} className="st" style={{ "--i": i, "--d0": "350ms" }}>
              <button type="button" className="picker__item" aria-pressed={s.active === i} onClick={() => s.goTo(i)}>
                <span className="picker__name">{it.title}</span>
                <span className="picker__meta">{L(it.category)} · {it.technologies.slice(0, 2).join(" + ")}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="split__main a a--zoom" style={{ "--d": "150ms" }}>
        <div className="shot" data-dir={s.dir} data-tilt>
          {items.map((it, i) => (
            <div key={it.id} className={`shot__img${i === s.active ? " is-on" : ""}${i === s.prev ? " is-prev" : ""}${it.imageInvert ? " is-inverted" : ""}`} aria-hidden={i !== s.active}>
              {it.image ? <img src={it.image} alt={i === s.active ? `${t("works.preview")} ${it.title}` : ""} loading="lazy" decoding="async" /> : <span>{it.title}</span>}
            </div>
          ))}
        </div>
        <div className="shot__foot">
          <div key={p.id} className="swap" aria-live="polite">
            <h3 className="shot__title">{p.title}</h3>
            <p className="shot__desc">{L(p.description)}</p>
          </div>
          <div className="shot__actions">
            {p.link
              ? <a className="btn btn--dark btn--sm" href={p.link} {...ext}>{t("works.view")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>
              : <span className="soon">{t("card.inProgress")}</span>}
            {p.github && <a className="round" href={p.github} {...ext} aria-label={`GitHub — ${p.title} ${t("links.external")}`}><SocialIcon name="github" size={15} /></a>}
            {/* setas sempre no mesmo lugar (canto direito), não importa quais links o projeto tem */}
            <div className="shot__arrows">
              <button type="button" className="round" onClick={() => s.goTo(s.active - 1)} aria-label={t("works.prev")}><ArrowLeft size={16} aria-hidden="true" /></button>
              <button type="button" className="round" onClick={() => s.goTo(s.active + 1)} aria-label={t("works.next")}><ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

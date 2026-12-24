import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useScrollSteps } from "../hooks/useScrollSteps.js";
import Steps from "./Steps.jsx";
import SocialIcon from "./SocialIcon.jsx";
import Reveal from "./Reveal.jsx";
import Rich from "./Rich.jsx";

// "Meus projetos": lista à esquerda e um preview grande à direita. Em telas largas a seção fica fixa e a rolagem
// passa de um projeto para o outro; no celular, a lista funciona como abas.
export default function Works({ items, titleId }) {
  const { t, L } = useLang();
  const n = items.length;
  const steps = useScrollSteps(n);
  const p = items[steps.active];
  const ext = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <Steps steps={steps} n={n} className="works">
      <div className="container split" data-exit>
        <Reveal className="split__side">
          <h2 id={titleId} className="title"><Rich text={t("works.title")} words /></h2>
          <p className="split__sub">{t("works.sub")}</p>
          <ul className="picker">
            {items.map((it, i) => (
              <li key={it.id}>
                <button type="button" className="picker__item" aria-pressed={steps.active === i} onClick={() => steps.goTo(i)}>
                  <span className="picker__name">{it.title}</span>
                  <span className="picker__meta">{L(it.category)} · {it.technologies.slice(0, 2).join(" + ")}</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="split__main" delay={150}>
          <div className="shot">
            {items.map((it, i) => (
              <div key={it.id} className={`shot__img${i === steps.active ? " is-on" : ""}${it.imageInvert ? " is-inverted" : ""}`} aria-hidden={i !== steps.active}>
                {it.image ? <img src={it.image} alt={i === steps.active ? `${t("works.preview")} ${it.title}` : ""} loading="lazy" decoding="async" /> : <span>{it.title}</span>}
              </div>
            ))}
          </div>
          <div className="shot__foot" aria-live="polite">
            <div key={p.id} className="swap">
              <h3 className="shot__title">{p.title}</h3>
              <p className="shot__desc">{L(p.description)}</p>
            </div>
            <div className="shot__actions">
              <button type="button" className="round" onClick={() => steps.goTo(steps.active - 1)} aria-label={t("works.prev")}><ArrowLeft size={16} aria-hidden="true" /></button>
              <button type="button" className="round" onClick={() => steps.goTo(steps.active + 1)} aria-label={t("works.next")}><ArrowRight size={16} aria-hidden="true" /></button>
              {p.link
                ? <a className="btn btn--dark btn--sm" href={p.link} {...ext}>{t("works.view")} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>
                : <span className="soon">{t("card.inProgress")}</span>}
              {p.github && <a className="round" href={p.github} {...ext} aria-label={`GitHub — ${p.title} ${t("links.external")}`}><SocialIcon name="github" size={15} /></a>}
            </div>
          </div>
        </Reveal>
      </div>
    </Steps>
  );
}

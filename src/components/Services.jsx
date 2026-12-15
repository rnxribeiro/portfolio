import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";

// "O que eu faço" em acordeão: cada serviço é uma linha numerada; a aberta fica escura e mostra
// as tecnologias e a descrição. Um item aberto por vez (o primeiro começa aberto).
export default function Services() {
  const { L } = useLang();
  const [open, setOpen] = useState(0);
  const uid = useId();

  return (
    <ol className="services">
      {site.services.map((s, n) => {
        const isOpen = open === n;
        const panel = `${uid}-panel-${n}`;
        return (
          <Reveal as="li" key={s.icon} className={`service${isOpen ? " is-open" : ""}`} delay={n * 70}>
            <h3 className="service__head">
              <button type="button" aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen(isOpen ? -1 : n)}>
                <span className="service__num">{String(n + 1).padStart(2, "0")}.</span>
                <span className="service__title">{L(s.title)}</span>
                <span className="service__arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
              </button>
            </h3>
            <div className="service__panel" id={panel} role="region" aria-label={L(s.title)} inert={!isOpen}>
              <div className="service__inner">
                <ul className="service__tags">{s.tags.map((tag) => <li key={L(tag)}>{L(tag)}</li>)}</ul>
                <p className="service__text">{L(s.text)}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

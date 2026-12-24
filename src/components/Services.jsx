import { useState } from "react";
import { Plus } from "lucide-react";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";

// "O que eu faço": as camadas em que trabalho (site.services) numa lista sanfona. Uma aberta por vez.
export default function Services() {
  const { L } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <Reveal as="ul" className="acc">
      {site.services.map((s, i) => {
        const on = open === i;
        const id = `svc-${i}`;
        return (
          <li key={s.icon} className={`acc__item${on ? " is-open" : ""}`}>
            <h3>
              <button type="button" className="acc__head" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? -1 : i)}>
                <span className="acc__i">{String(i + 1).padStart(2, "0")}</span>
                <span className="acc__title">{L(s.title)}</span>
                <span className="acc__plus" aria-hidden="true"><Plus size={16} /></span>
              </button>
            </h3>
            <div className="acc__panel" id={id} role="region" aria-label={L(s.title)} hidden={!on}>
              <p>{L(s.text)}</p>
              <ul className="acc__tags">{s.tags.map((tg) => <li key={L(tg)}>{L(tg)}</li>)}</ul>
            </div>
          </li>
        );
      })}
    </Reveal>
  );
}

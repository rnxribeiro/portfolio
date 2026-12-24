import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useScrollSteps } from "../hooks/useScrollSteps.js";
import Steps from "./Steps.jsx";
import ToolIcon, { toolIcon } from "./ToolIcon.jsx";
import Reveal from "./Reveal.jsx";
import Rich from "./Rich.jsx";

// "O que eu faço": as camadas em que trabalho (site.services), uma por vez, no mesmo esquema de etapas dos projetos.
export default function Services({ titleId }) {
  const { t, L } = useLang();
  const items = site.services;
  const n = items.length;
  const steps = useScrollSteps(n);
  const s = items[steps.active];
  const names = s.tags.map(L);

  return (
    <Steps steps={steps} n={n}>
      <div className="container split" data-exit>
        <Reveal className="split__side">
          <h2 id={titleId} className="title"><Rich text={t("home.servicesLabel")} words /></h2>
          <p className="split__sub">{t("home.systemsSub")}</p>
          <ul className="picker picker--compact">
            {items.map((it, i) => (
              <li key={it.icon}>
                <button type="button" className="picker__item" aria-pressed={steps.active === i} onClick={() => steps.goTo(i)}>
                  <span className="picker__name">{L(it.title)}</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="split__main layer" delay={150} aria-live="polite">
          <div key={steps.active} className="layer__text swap">
            <p className="kicker">{t("services.layer")} {steps.active + 1} {t("common.of")} {n}</p>
            <h3 className="layer__title"><Rich text={L(s.title)} words /></h3>
            <p className="layer__desc"><Rich text={L(s.text)} words /></p>
          </div>
          <ul key={`t${steps.active}`} className="layer__tiles" aria-label={t("card.stack")}>
            {names.map((name, i) => (
              <li key={name} className="tile tile--lg" style={{ "--i": i, color: toolIcon(name) ? `#${toolIcon(name).hex}` : undefined }}>
                <ToolIcon name={name} size={30} /><span>{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Steps>
  );
}

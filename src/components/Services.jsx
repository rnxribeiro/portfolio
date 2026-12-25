import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useSteps } from "../hooks/useSteps.js";
import ToolIcon, { toolIcon } from "./ToolIcon.jsx";
import Rich from "./Rich.jsx";

// "O que eu faço": as camadas em que trabalho (site.services), uma por vez. Na troca, o título antigo sobe e
// desfoca enquanto o novo "estica" no lugar; a descrição vai sendo preenchida palavra por palavra.
function Layer({ s, i, n, out }) {
  const { t, L } = useLang();
  const names = s.tags.map(L);
  return (
    <div className={`layer__item${out ? " is-out" : " is-enter"}`} aria-hidden={out || undefined}>
      <div className="layer__text">
        <p className="kicker">{t("services.layer")} {i + 1} {t("common.of")} {n}</p>
        <h3 className="layer__title">{L(s.title)}</h3>
        <p className="layer__desc fill"><Rich text={L(s.text)} words /></p>
      </div>
      <ul className="layer__tiles" aria-label={t("card.stack")}>
        {names.map((name, k) => (
          <li key={name} className="tile tile--lg" style={{ "--i": k, color: toolIcon(name) ? `#${toolIcon(name).hex}` : undefined }}>
            <ToolIcon name={name} size={30} /><span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services({ titleId }) {
  const { t, L } = useLang();
  const items = site.services;
  const n = items.length;
  const st = useSteps(n);

  return (
    <div className="container split" ref={st.root}>
      <div className="split__side">
        <h2 id={titleId} className="title"><Rich text={t("home.servicesLabel")} words /></h2>
        <p className="split__sub a" style={{ "--d": "200ms" }}>{t("home.systemsSub")}</p>
        <ul className="picker picker--compact a" style={{ "--d": "300ms" }}>
          {items.map((it, i) => (
            <li key={it.icon}>
              <button type="button" className="picker__item" aria-pressed={st.active === i} onClick={() => st.goTo(i)}>
                <span className="picker__name">{L(it.title)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="split__main layer a" style={{ "--d": "250ms" }} aria-live="polite">
        {st.prev !== null && <Layer key={`o${st.prev}`} s={items[st.prev]} i={st.prev} n={n} out />}
        <Layer key={st.active} s={items[st.active]} i={st.active} n={n} />
      </div>
    </div>
  );
}

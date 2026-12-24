import { useState } from "react";
import { stack } from "../data/stack.js";
import { projects } from "../data/projects.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import ToolIcon, { toolIcon } from "./ToolIcon.jsx";

const color = (name) => (toolIcon(name) ? `#${toolIcon(name).hex}` : undefined);
// projetos do portfólio que usam a ferramenta ("Tailwind" e "Tailwind CSS" contam como a mesma)
const usedIn = (name) => projects.filter((p) => p.technologies.some((x) => x === name || `${x} CSS` === name)).map((p) => p.title);

// "Ferramentas que uso": grupos de stack.js em fileiras de ícones; ao passar o mouse, focar ou clicar,
// o card ao lado mostra a ferramenta e em quais projetos do portfólio ela aparece. Sem porcentagens.
export default function Tools({ titleId }) {
  const { t, L } = useLang();
  const [sel, setSel] = useState({ g: 0, name: stack.groups[0].items[0] });
  const group = stack.groups[sel.g];
  const used = usedIn(sel.name);

  return (
    <div className="container tools">
      <Reveal className="tools__head">
        <h2 id={titleId} className="title">{t("tools.title")}</h2>
        <p className="split__sub">{t("tools.sub")}</p>
      </Reveal>
      <div className="tools__body">
        <Reveal className="tools__rows">
          {stack.groups.map((g, gi) => (
            <div className="tools__row" key={g.label["en-US"]}>
              <p className="tools__label">{L(g.label)}</p>
              <ul>
                {g.items.map((name) => (
                  <li key={name}>
                    <button type="button" className="tile" aria-pressed={sel.name === name} aria-label={name} style={{ color: color(name) }}
                      onClick={() => setSel({ g: gi, name })} onFocus={() => setSel({ g: gi, name })}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setSel({ g: gi, name })}>
                      <ToolIcon name={name} size={22} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
        <div className="tools__card" aria-live="polite">
          <span key={sel.name} className="tile tile--xl" style={{ color: color(sel.name) }}><ToolIcon name={sel.name} size={44} /></span>
          <span className="tag">{L(group.label)}</span>
          <p className="tools__name">{sel.name}</p>
          <p className="tools__note">{used.length ? <>{t("tools.inProjects")}: {used.join(", ")}.</> : t("tools.daily")}</p>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { stack } from "../data/stack.js";
import { projects } from "../data/projects.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import ToolIcon, { toolIcon } from "./ToolIcon.jsx";
import Rich from "./Rich.jsx";

const color = (name) => (toolIcon(name) ? `#${toolIcon(name).hex}` : undefined);
// projetos do portfólio que usam a ferramenta ("Tailwind" e "Tailwind CSS" contam como a mesma)
const usedIn = (name) => projects.filter((p) => p.technologies.some((x) => x === name || `${x} CSS` === name)).map((p) => p.title);

const all = stack.groups.flatMap((g, gi) => g.items.map((name) => ({ g: gi, name })));

// "Ferramentas que uso": grupos de stack.js em fileiras de ícones; o card ao lado mostra a ferramenta e em quais
// projetos do portfólio ela aparece. Enquanto a seção está na tela, o destaque passa sozinho de uma ferramenta
// para a outra; ao passar o mouse, focar ou clicar, quem manda é você (o ciclo pausa). Sem porcentagens.
export default function Tools({ titleId }) {
  const { t, L } = useLang();
  const [sel, setSel] = useState(all[0]);
  const box = useRef(null);
  const hold = useRef(0);
  const pick = (v) => { hold.current = Date.now(); setSel(v); };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (!e.isIntersecting) return;
      id = setInterval(() => {
        if (Date.now() - hold.current < 5000) return;
        setSel((cur) => all[(all.findIndex((x) => x.name === cur.name) + 1) % all.length]);
      }, 1500);
    }, { threshold: 0.35 });
    io.observe(box.current);
    return () => { io.disconnect(); clearInterval(id); };
  }, []);
  const group = stack.groups[sel.g];
  const used = usedIn(sel.name);

  return (
    <div className="container tools" ref={box} data-exit>
      <Reveal className="tools__head">
        <h2 id={titleId} className="title"><Rich text={t("tools.title")} words /></h2>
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
                      onClick={() => pick({ g: gi, name })} onFocus={() => pick({ g: gi, name })}
                      onPointerEnter={(e) => e.pointerType === "mouse" && pick({ g: gi, name })}>
                      <ToolIcon name={name} size={22} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
        <Reveal className="tools__card" delay={200}>
          <div key={sel.name} className="tools__swap">
          <span className="tile tile--xl" style={{ color: color(sel.name) }}><ToolIcon name={sel.name} size={44} /></span>
          <span className="tag">{L(group.label)}</span>
          <p className="tools__name">{sel.name}</p>
          <p className="tools__note">{used.length ? <>{t("tools.inProjects")}: {used.join(", ")}.</> : t("tools.daily")}</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

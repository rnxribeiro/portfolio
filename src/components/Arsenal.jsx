import { stack } from "../data/stack.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import ToolIcon from "./ToolIcon.jsx";

const code = (label) => label["en-US"].split(/[^A-Za-z]/)[0].slice(0, 4).toUpperCase();

// Arsenal técnico: um bloco por grupo de src/data/stack.js, cada ferramenta num módulo com ícone monocromático
// e código em monospace. Sem níveis, porcentagens ou barras de proficiência.
export default function Arsenal() {
  const { L } = useLang();
  return (
    <div className="arsenal">
      {stack.groups.map((g, gi) => (
        <Reveal as="section" className="arsenal__group" key={g.label["en-US"]} delay={gi * 80} aria-label={L(g.label)}>
          <header className="arsenal__head">
            <span className="arsenal__code">{String(gi + 1).padStart(2, "0")} · {code(g.label)}</span>
            <h3>{L(g.label)}</h3>
          </header>
          <ul className="arsenal__list">
            {g.items.map((item, i) => (
              <li key={item} className="module" data-tool={item} style={{ "--i": i }}>
                <span className="module__icon"><ToolIcon name={item} size={20} /></span>
                <span className="module__name">{item}</span>
                <span className="module__id" aria-hidden="true">{code(g.label)}/{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

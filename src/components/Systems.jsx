import { systems } from "../data/systems.js";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";

const W = 228, H = 76; // tamanho de cada nó no SVG

// curva suave entre dois nós (sai pela lateral mais próxima)
function path(a, b) {
  const horizontal = Math.abs(b.x - a.x) > Math.abs(b.y - a.y);
  if (horizontal) {
    const dir = b.x > a.x ? 1 : -1;
    const x1 = a.x + (W / 2) * dir, x2 = b.x - (W / 2) * dir, mx = (x1 + x2) / 2;
    return `M ${x1} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}`;
  }
  const dir = b.y > a.y ? 1 : -1;
  const y1 = a.y + (H / 2) * dir, y2 = b.y - (H / 2) * dir, my = (y1 + y2) / 2;
  return `M ${a.x} ${y1} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${y2}`;
}

// Diagrama de arquitetura (SVG) com dados "fluindo" pelas conexões, e ao lado os princípios de cada camada.
// No celular, o diagrama vira uma lista vertical de camadas (mais legível que um SVG reduzido).
export default function Systems() {
  const { L } = useLang();
  const byId = Object.fromEntries(systems.nodes.map((n) => [n.id, n]));

  return (
    <div className="systems">
      <Reveal className="diagram">
        <svg className="diagram__svg" viewBox="0 0 1000 520" role="img" aria-label={L(systems.caption)}>
          <defs>
            <pattern id="dgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" className="diagram__grid" /></pattern>
          </defs>
          <rect width="1000" height="520" fill="url(#dgrid)" />
          {systems.edges.map(([a, b, kind], i) => (
            <g key={`${a}-${b}`} className={`edge${kind ? ` edge--${kind}` : ""}`} style={{ "--i": i }}>
              <path d={path(byId[a], byId[b])} className={`edge__base${kind ? "" : " edge__base--draw"}`} pathLength={kind ? undefined : 1} />
              {!kind && <path d={path(byId[a], byId[b])} className="edge__flow" />}
            </g>
          ))}
          {systems.nodes.map((n, i) => (
            <g key={n.id} className={`node node--${n.accent}`} style={{ "--i": i }} transform={`translate(${n.x - W / 2} ${n.y - H / 2})`}>
              <rect width={W} height={H} rx="6" className="node__box" />
              <rect width="3" height={H - 24} x="0" y="12" className="node__bar" />
              <text x="20" y="32" className="node__title">{L(n.title)}</text>
              <text x="20" y="54" className="node__tech">{L(n.tech)}</text>
              <circle cx={W - 16} cy="16" r="3" className="node__led" />
            </g>
          ))}
        </svg>
        <ol className="diagram__list">
          {systems.nodes.map((n, i) => (
            <li key={n.id} className={`node-row node-row--${n.accent}`} style={{ "--i": i }}>
              <span className="node-row__i">{String(i + 1).padStart(2, "0")}</span>
              <span className="node-row__t">{L(n.title)}</span>
              <span className="node-row__s">{L(n.tech)}</span>
            </li>
          ))}
        </ol>
        <p className="diagram__caption">{L(systems.caption)}</p>
      </Reveal>

      <ol className="principles">
        {site.services.map((s, i) => (
          <Reveal as="li" key={s.icon} className="principle" delay={i * 90}>
            <span className="principle__i">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{L(s.title)}</h3>
              <p>{L(s.text)}</p>
              <ul className="principle__tags">{s.tags.map((tag) => <li key={L(tag)}>{L(tag)}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

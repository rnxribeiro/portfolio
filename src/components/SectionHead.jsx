import Reveal from "./Reveal.jsx";
import Rich from "./Rich.jsx";
import Decode from "./Decode.jsx";

// Cabeçalho de seção: índice + rótulo em monospace com uma régua fina, título e subtítulo; ação opcional à direita.
// page → versão do topo das páginas internas (título como h1).
export default function SectionHead({ id, index, label, title, sub, action, page = false }) {
  const Tag = page ? "h1" : "h2";
  return (
    <Reveal as="header" className={`shead${page ? " shead--page" : ""}`}>
      <p className="shead__label">
        {index && <span className="shead__index">{index}</span>}
        <span><Decode text={label} /></span>
        <span className="shead__rule" aria-hidden="true" />
      </p>
      <div className="shead__row">
        <div className="shead__main">
          <Tag id={id} className={page ? "h1" : "h2"}><Rich text={title} /></Tag>
          {sub && <p className="shead__sub">{sub}</p>}
        </div>
        {action && <div className="shead__action">{action}</div>}
      </div>
    </Reveal>
  );
}

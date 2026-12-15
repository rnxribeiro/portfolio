import Reveal from "./Reveal.jsx";
import Rich from "./Rich.jsx";

// Cabeçalho de seção: rótulo com dois pontinhos, título (aceita as marcações do <Rich>) e subtítulo à esquerda;
// ação opcional à direita. as="h1" + page → versão maior, usada no topo das páginas internas.
export default function SectionHeader({ id, tag, title, sub, action, as: Tag = "h2", page = false }) {
  return (
    <Reveal as="header" className={`shead${page ? " shead--page" : ""}`}>
      <div className="shead__main">
        {tag && <span className="eyebrow">{tag}</span>}
        <Tag id={id} className={page ? "h1" : "h2"}><Rich text={title} /></Tag>
        {sub && <p className="shead__sub">{sub}</p>}
      </div>
      {action && <div className="shead__action">{action}</div>}
    </Reveal>
  );
}

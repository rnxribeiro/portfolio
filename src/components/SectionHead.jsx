import Reveal from "./Reveal.jsx";
import Rich from "./Rich.jsx";

// Cabeçalho de seção: selo em pílula (rótulo), título com destaque e texto de apoio.
// align: "center" (padrão) | "left". page → título como h1.
export default function SectionHead({ id, label, title, sub, align = "center", page = false }) {
  const Tag = page ? "h1" : "h2";
  return (
    <Reveal as="header" className={`shead shead--${align}`}>
      <p className="badge"><span className="badge__dot" aria-hidden="true" />{label}</p>
      <Tag id={id} className="h2"><Rich text={title} /></Tag>
      {sub && <p className="shead__sub">{sub}</p>}
    </Reveal>
  );
}

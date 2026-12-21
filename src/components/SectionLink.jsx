import { Link, useLocation } from "react-router-dom";
import { scrollToTarget } from "../lib/smoothScroll.js";

// Link para uma seção da Home (#id). Na Home, rola até a seção (com o scroll suave) e atualiza o #hash
// sem passar pelo roteador; fora dela (ex.: página 404), navega para "/#id" e o ScrollManager rola.
// id vazio = topo da página.
export default function SectionLink({ id = "", onNavigate, children, ...rest }) {
  const { pathname } = useLocation();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname !== "/") return;
    const el = id ? document.getElementById(id) : null;
    if (id && !el) return;
    e.preventDefault();
    window.history.replaceState(window.history.state, "", id ? `/#${id}` : "/");
    scrollToTarget(el || 0);
  };
  return <Link to={id ? `/#${id}` : "/"} onClick={onClick} {...rest}>{children}</Link>;
}

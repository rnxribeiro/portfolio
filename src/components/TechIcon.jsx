import { useRef } from "react";
import { scrollToTarget } from "../lib/smoothScroll.js";

// Um ícone de ferramenta do hero. Interações (só ponteiro; a arte é decorativa e a lista acessível fica na Stack):
//  · passar o mouse: cresce, endireita e mostra o nome;
//  · arrastar: segue o ponteiro e volta com efeito de mola ao soltar;
//  · clicar/tocar sem arrastar: rola até a seção Stack e destaca a ferramenta lá.
export default function TechIcon({ name, icon, style, back }) {
  const drag = useRef(null);
  const st = useRef(null);

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    st.current = { x: e.clientX, y: e.clientY, moved: false };
    drag.current.setPointerCapture(e.pointerId);
    drag.current.classList.add("is-dragging");
  };
  const onPointerMove = (e) => {
    const s = st.current;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (!s.moved && Math.hypot(dx, dy) > 5) s.moved = true;
    if (s.moved) drag.current.style.translate = `${dx}px ${dy}px`;
  };
  const end = (e, cancelled) => {
    const s = st.current;
    if (!s) return;
    st.current = null;
    const el = drag.current;
    el.classList.remove("is-dragging");
    el.style.translate = "";
    if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    if (!s.moved && !cancelled) go();
  };
  const go = () => {
    const target = document.getElementById("stack");
    if (!target) return;
    window.history.replaceState(window.history.state, "", "/#stack");
    scrollToTarget(target);
    const mod = document.querySelector(`.module[data-tool="${CSS.escape(name)}"]`);
    if (mod) {
      mod.classList.remove("is-pinged");
      void mod.offsetWidth; // reinicia a animação se clicar de novo
      mod.classList.add("is-pinged");
      setTimeout(() => mod.classList.remove("is-pinged"), 2600);
    }
  };

  return (
    <span className={`tech${back ? " tech--back" : ""}`} style={style}>
      <span
        ref={drag}
        className="tech__drag"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => end(e, false)}
        onPointerCancel={(e) => end(e, true)}
      >
        <span className="tech__tile">
          <svg viewBox="0 0 24 24" focusable="false"><path d={icon.path} /></svg>
        </span>
        <span className="tech__label">{name}</span>
      </span>
    </span>
  );
}

import { useEffect, useRef } from "react";

// Luz fria muito sutil que acompanha o cursor pela página (só com mouse; desligada com "reduzir movimento").
// Desempenho: um círculo de tamanho fixo movido só por transform (camada própria na GPU) — sem variáveis
// no :root e sem blend mode, para não forçar recálculo de estilo nem repintura da página a cada movimento.
export default function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!fine || reduce || !el) return;
    let raf = 0, x = 0, y = 0;
    const apply = () => { raf = 0; el.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
    const onMove = (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(apply); };
    el.classList.add("is-on");
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); el.classList.remove("is-on"); };
  }, []);
  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}

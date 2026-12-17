import { useEffect } from "react";

// Luz fria muito sutil que acompanha o cursor pela página (só com mouse; desligada com "reduzir movimento").
// Grava --sx/--sy no :root; o desenho fica em .spotlight no CSS.
export default function Spotlight() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const root = document.documentElement;
    let raf = 0, x = 0, y = 0;
    const apply = () => { raf = 0; root.style.setProperty("--sx", `${x}px`); root.style.setProperty("--sy", `${y}px`); };
    const onMove = (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(apply); };
    root.classList.add("has-spotlight");
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); root.classList.remove("has-spotlight"); };
  }, []);
  return <div className="spotlight" aria-hidden="true" />;
}

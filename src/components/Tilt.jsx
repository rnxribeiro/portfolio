import { useEffect } from "react";

// Inclinação leve (3D) dos cards marcados com data-tilt, seguindo o mouse. Só em telas com mouse e sem
// "reduzir movimento". Um único ouvinte para a página; mexe apenas em duas variáveis CSS do card sob o cursor.
export default function Tilt() {
  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    let cur = null, raf = 0, ev = null;
    const reset = (el) => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); el.classList.remove("is-tilting"); };
    const frame = () => {
      raf = 0;
      const el = ev.target.closest?.("[data-tilt]");
      if (cur && cur !== el) reset(cur);
      cur = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      el.classList.add("is-tilting");
      el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    };
    const onMove = (e) => { ev = e; if (!raf) raf = requestAnimationFrame(frame); };
    const onLeave = () => { if (cur) reset(cur); cur = null; };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => { window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); cancelAnimationFrame(raf); };
  }, []);
  return null;
}

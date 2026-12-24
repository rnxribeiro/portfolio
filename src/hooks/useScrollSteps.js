import { useEffect, useRef, useState } from "react";
import { scrollToTarget } from "../lib/smoothScroll.js";

const query = "(min-width: 901px) and (prefers-reduced-motion: no-preference)";

// Seção "em etapas": em telas largas ela fica fixa na tela e a rolagem avança de um item para o outro
// (lista à esquerda, destaque à direita). No celular ou com "reduzir movimento", vira abas comuns (clique troca o item).
export function useScrollSteps(n) {
  const root = useRef(null);
  const [pinned, setPinned] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setPinned(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const el = root.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      setActive(Math.min(n - 1, Math.floor(p * n)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    update();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [pinned, n]);

  const goTo = (i) => {
    const k = (i + n) % n;
    if (!pinned) { setActive(k); return; }
    const el = root.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    scrollToTarget(top + total * ((k + 0.5) / n));
  };

  return { root, pinned, active, goTo };
}

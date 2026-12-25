import { useEffect, useRef, useState } from "react";
import { useSlideIn } from "../hooks/useSlideIn.js";

const reduced = () => typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Texto que vai sendo "digitado" quando a seção entra. O espaço do texto inteiro já fica reservado (o restante
// fica transparente), então nada pula. Leitores de tela recebem o texto completo de uma vez.
export default function Typewriter({ text, delay = 0, speed = 14, className = "" }) {
  const ref = useRef(null);
  const inView = useSlideIn(ref);
  const [n, setN] = useState(() => (reduced() ? text.length : 0));

  useEffect(() => {
    if (reduced()) { setN(text.length); return; }
    if (!inView) { setN(0); return; }
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (now) => {
      const k = Math.max(0, Math.min(text.length, Math.floor((now - t0) / speed)));
      setN(k);
      if (k < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, delay, speed]);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, n)}{n > 0 && n < text.length && <span className="caret" />}</span>
      <span aria-hidden="true" className="tw-rest">{text.slice(n)}</span>
    </p>
  );
}

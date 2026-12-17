import { useEffect, useRef, useState } from "react";

// Texto que "decodifica" quando entra na tela: começa embaralhado e os caracteres se fixam da esquerda
// para a direita. Para leitores de tela, o texto real fica num span sr-only (o animado é aria-hidden).
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>_";
const glyph = (ch) => {
  const g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
  return ch === ch.toLowerCase() ? g.toLowerCase() : g;
};

export default function Decode({ text, duration = 750 }) {
  const ref = useRef(null);
  const played = useRef(false);
  const [out, setOut] = useState(text);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || played.current || !("IntersectionObserver" in window) || !text) { setOut(text); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      played.current = true;
      const t0 = performance.now();
      let frame = 0;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        if (frame++ % 2 === 0 || p === 1) {
          const fixed = Math.floor(p * text.length);
          setOut(p === 1 ? text : [...text].map((ch, i) => (i < fixed || ch === " " || ch === "·" ? ch : glyph(ch))).join(""));
        }
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); setOut(text); };
  }, [text, duration]);

  return (
    <span ref={ref} className="decode">
      <span aria-hidden="true">{out}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

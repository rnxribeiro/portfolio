import { useEffect, useRef, useState } from "react";
import { useSlideIn } from "../hooks/useSlideIn.js";

// Número que conta de 0 até o valor quando a seção entra. Valores não numéricos ("…", "—") aparecem direto.
export default function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null);
  const numeric = typeof value === "number" && Number.isFinite(value);
  const [shown, setShown] = useState(numeric ? 0 : value);
  const inView = useSlideIn(ref);

  useEffect(() => {
    if (!numeric) { setShown(value); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(value); return; }
    if (!inView) return;
    let raf = 0;
    const t0 = performance.now() + 400;
    const tick = (now) => {
      const p = Math.max(0, Math.min(1, (now - t0) / duration));
      setShown(Math.round(value * (1 - Math.pow(2, -10 * p))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setShown(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, numeric, duration, inView]);

  return <span ref={ref}>{shown}</span>;
}

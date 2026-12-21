import { useEffect, useState } from "react";
import Decode from "./Decode.jsx";

// Leitura lateral fixa (só em telas largas): porcentagem rolada, uma marca por seção e o nome da seção atual
// em vertical. Decorativa (aria-hidden) — a navegação real continua na navbar.
export default function ScrollHud({ items }) {
  const [active, setActive] = useState(-1);
  const [pct, setPct] = useState(0);
  const key = items.map((i) => i.id).join(",");

  useEffect(() => {
    // desempenho: as posições das seções e a altura da página são medidas só quando o layout muda
    // (ResizeObserver); durante o scroll só se compara com window.scrollY, sem ler o layout.
    let raf = 0, tops = [], max = 1;
    const measure = () => {
      const y = window.scrollY;
      tops = items.map((it) => { const el = document.getElementById(it.id); return el ? el.getBoundingClientRect().top + y : Infinity; });
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    };
    const update = () => {
      raf = 0;
      const line = window.scrollY + window.innerHeight * 0.45;
      let a = -1;
      tops.forEach((top, i) => { if (top <= line) a = i; });
      setActive(a);
      setPct(Math.round(Math.min(1, window.scrollY / max) * 100));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", measure); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const pad = (n) => String(n).padStart(2, "0");
  return (
    <div className={`hud${active >= 0 ? " is-on" : ""}`} aria-hidden="true">
      <span className="hud__pct">{String(pct).padStart(3, "0")}%</span>
      <ol className="hud__ticks">
        {items.map((it, i) => (
          <li key={it.id} className={i === active ? "is-active" : i < active ? "is-past" : undefined}>{pad(i + 1)}</li>
        ))}
      </ol>
      <span className="hud__label">{active >= 0 && <Decode key={items[active].id} text={items[active].label} duration={500} />}</span>
    </div>
  );
}

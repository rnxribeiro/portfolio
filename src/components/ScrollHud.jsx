import { useEffect, useState } from "react";
import Decode from "./Decode.jsx";

// Leitura lateral fixa (só em telas largas): porcentagem rolada, uma marca por seção e o nome da seção atual
// em vertical. Decorativa (aria-hidden) — a navegação real continua na navbar.
export default function ScrollHud({ items }) {
  const [active, setActive] = useState(-1);
  const [pct, setPct] = useState(0);
  const key = items.map((i) => i.id).join(",");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let a = -1;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) a = i;
      });
      setActive(a);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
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

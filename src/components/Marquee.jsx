import { useEffect, useRef } from "react";
import { stack } from "../data/stack.js";
import { useLang } from "../i18n/LanguageContext.jsx";

// Faixa inclinada e contínua com as tecnologias reais de src/data/stack.js. Anda sozinha e acelera com a
// velocidade da rolagem (inverte o sentido quando você rola para cima), inclinando as letras com o embalo.
// A lista é duplicada só visualmente (aria-hidden) para o loop não ter emenda. Com "reduzir movimento", fica parada.
export default function Marquee() {
  const { t } = useLang();
  const items = [...new Set(stack.groups.flatMap((g) => g.items))];
  const track = useRef(null);
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = track.current;
    let x = 0, v = 0, dir = 1, lastY = window.scrollY, lastT = performance.now(), raf = 0, visible = true, half = el.scrollWidth / 2;
    const ro = new ResizeObserver(() => { half = el.scrollWidth / 2; });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); } });
    io.observe(root.current);
    function tick(now) {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(64, now - lastT); lastT = now;
      const y = window.scrollY, dy = y - lastY; lastY = y;
      if (dy) dir = dy > 0 ? 1 : -1;
      v += (Math.max(-60, Math.min(60, dy)) - v) * 0.12;
      x -= (dir * 0.045 * dt) + v * 0.9;
      if (half > 0) { x %= half; if (x > 0) x -= half; }
      el.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${(-v * 0.35).toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((it, i) => <li key={it} className={i % 2 ? "is-serif" : undefined}>{it}</li>)}
    </ul>
  );
  return (
    <div className="marquee-wrap">
      <div className="marquee" ref={root} role="region" aria-label={t("hero.stackStrip")}>
        <div className="marquee__track" ref={track}>{row(false)}{row(true)}</div>
      </div>
    </div>
  );
}

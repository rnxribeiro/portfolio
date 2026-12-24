import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

// Linha laranja grossa que serpenteia pela página: desce por uma lateral dentro de cada seção e atravessa
// para o outro lado no espaço entre as seções. Vai sendo "desenhada" conforme a rolagem.
// As seções que participam têm o atributo data-snake. Decorativa (aria-hidden); completa com "reduzir movimento".
export default function SnakeLine() {
  const { pathname } = useLocation();
  const svg = useRef(null);
  const path = useRef(null);
  const [geo, setGeo] = useState(null);

  // monta o traçado a partir das posições reais das seções
  useEffect(() => {
    const host = svg.current?.parentElement;
    if (!host) return;
    let raf = 0;
    const build = () => {
      raf = 0;
      const els = [...document.querySelectorAll("[data-snake]")];
      if (els.length < 2) { setGeo(null); return; }
      const W = host.clientWidth, H = host.scrollHeight;
      const base = host.getBoundingClientRect().top;
      const small = W < 700;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16; // cresce em telas ultrawide
      const R = (small ? 28 : 72) * rem;
      const box = document.querySelector("main .container");
      const cs = box && getComputedStyle(box);
      const content = box ? box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) : W;
      const inset = small ? 9 : Math.max(26, (W - content) / 2 - 24 * rem);
      const xs = [W - inset, inset];
      const bounds = els.map((el) => el.getBoundingClientRect().bottom - base);
      const hero = bounds[0];
      let side = 0;
      let x = xs[side];
      let y = hero - (small ? 70 : 110);
      let d = `M -40 ${y.toFixed(1)} H ${(x - R).toFixed(1)} Q ${x} ${y.toFixed(1)} ${x} ${(y + R).toFixed(1)}`;
      for (let i = 1; i < bounds.length - 1; i++) {
        const yb = bounds[i] - (i === bounds.length - 2 ? 0 : 0);
        const nx = xs[1 - side];
        const dir = nx > x ? 1 : -1;
        d += ` V ${(yb - R).toFixed(1)} Q ${x} ${yb.toFixed(1)} ${(x + dir * R).toFixed(1)} ${yb.toFixed(1)}`;
        d += ` H ${(nx - dir * R).toFixed(1)} Q ${nx} ${yb.toFixed(1)} ${nx} ${(yb + R).toFixed(1)}`;
        side = 1 - side; x = nx;
      }
      // no rodapé: desce um pouco e atravessa a página acima do nome gigante, saindo pela borda
      const foot = els[els.length - 1];
      const fy = foot.querySelector(".footer__name")?.getBoundingClientRect().top - base - (small ? 12 : 24);
      const ey = Number.isFinite(fy) ? fy : bounds[bounds.length - 1] - 200;
      const dir = x > W / 2 ? -1 : 1;
      d += ` V ${(ey - R).toFixed(1)} Q ${x} ${ey.toFixed(1)} ${(x + dir * R).toFixed(1)} ${ey.toFixed(1)} H ${dir > 0 ? W + 40 : -40}`;
      setGeo({ W, H, d, stroke: (small ? 7 : 12) * rem });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(build); };
    const ro = new ResizeObserver(schedule);
    ro.observe(host);
    document.querySelectorAll("[data-snake]").forEach((el) => ro.observe(el));
    window.addEventListener("resize", schedule);
    schedule();
    return () => { ro.disconnect(); window.removeEventListener("resize", schedule); cancelAnimationFrame(raf); };
  }, [pathname]);

  // desenha conforme a rolagem: a ponta da linha acompanha ~95% da altura da tela
  useEffect(() => {
    const p = path.current;
    if (!geo || !p) return;
    const len = p.getTotalLength();
    if (!p.style.strokeDasharray) {
      // primeira vez: começa escondida, sem animar o "recolher"
      p.style.transition = "none";
      p.style.strokeDashoffset = `${len}`;
      p.getBoundingClientRect();
      p.style.transition = "";
    }
    p.style.strokeDasharray = `${len}`;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { p.style.strokeDashoffset = "0"; return; }
    const N = 400;
    const ys = Array.from({ length: N + 1 }, (_, i) => p.getPointAtLength((len * i) / N).y);
    const base = svg.current.getBoundingClientRect().top + window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      // antes da abertura do hero terminar, a linha fica escondida; depois "corre" até a posição (transição no CSS)
      if (!document.documentElement.classList.contains("intro-done")) { p.style.strokeDashoffset = `${len}`; return; }
      const target = window.scrollY + window.innerHeight * 0.95 - base;
      let k = 0;
      while (k < N && ys[k + 1] <= target + 1) k++;
      p.style.strokeDashoffset = `${(len * (1 - k / N)).toFixed(1)}`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [geo]);

  return (
    <svg ref={svg} className="snake" width={geo?.W ?? 0} height={geo?.H ?? 0} viewBox={geo ? `0 0 ${geo.W} ${geo.H}` : undefined} aria-hidden="true" focusable="false">
      {geo && <path ref={path} d={geo.d} strokeWidth={geo.stroke} />}
    </svg>
  );
}

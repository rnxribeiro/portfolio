import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);

// Efeitos ligados à rolagem:
// - [data-exit]: ao sair pelo topo da tela, o bloco cresce um pouco, desfoca e some (como no hero).
// - [data-parallax]: recebe --sp (-1…1) conforme a posição na tela.
// Só mexe em elementos visíveis e só escreve quando o valor muda. Desligado com "reduzir movimento".
export default function ScrollFx() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    root.classList.add("fx");
    const live = new Set();
    const last = new WeakMap();
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const reads = [];
      live.forEach((el) => reads.push([el, el.getBoundingClientRect()]));
      reads.forEach(([el, r]) => {
        if (el.hasAttribute("data-exit")) {
          const start = vh * 0.5;
          const p = Math.max(0, Math.min(1, (start - r.bottom) / start));
          const v = p.toFixed(3);
          if (last.get(el) === v) return;
          last.set(el, v);
          if (p <= 0) { el.style.transform = ""; el.style.filter = ""; el.style.opacity = ""; return; }
          el.style.transform = `scale(${(1 + p * 0.14).toFixed(4)})`;
          el.style.filter = `blur(${(p * 12).toFixed(2)}px)`;
          el.style.opacity = (1 - p * 0.95).toFixed(3);
        } else {
          const v = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2))).toFixed(3);
          if (last.get(el) !== v) { last.set(el, v); el.style.setProperty("--sp", v); }
        }
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target)));
      schedule();
    }, { rootMargin: "20% 0px" });
    document.querySelectorAll("[data-parallax], [data-exit]").forEach((el) => io.observe(el));

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      io.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule);
      root.classList.remove("fx");
    };
  }, [pathname]);

  return null;
}

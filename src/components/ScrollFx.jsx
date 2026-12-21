import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Motor das animações ligadas ao scroll. Liga a classe .fx no <html> (o CSS só esconde/anima elementos com ela,
// então sem JS ou com "reduzir movimento" tudo aparece normal) e, a cada frame de scroll, grava:
//  --sp → posição do elemento [data-parallax] em relação ao centro da tela (-1 em baixo … 1 em cima), só dos visíveis
//  --hp → quanto do hero já foi rolado (0 … 1)
// Também marca cada seção com .fx-seen na primeira vez que ela entra na tela (varredura de luz na borda).
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);

export default function ScrollFx() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    root.classList.add("fx");
    return () => root.classList.remove("fx");
  }, []);

  useEffect(() => {
    if (reduced()) return;
    const live = new Set();
    const hero = document.querySelector(".hero");
    let raf = 0;

    // desempenho: primeiro todas as leituras (getBoundingClientRect), depois todas as escritas — intercalar as
    // duas força o navegador a recalcular o layout a cada elemento. Só escreve quando o valor muda.
    let heroH = hero ? hero.offsetHeight : 0;
    const last = new WeakMap();
    const write = (el, prop, v) => { if (last.get(el) !== v) { last.set(el, v); el.style.setProperty(prop, v); } };
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const reads = [];
      live.forEach((el) => {
        const r = el.getBoundingClientRect();
        reads.push([el, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)]);
      });
      reads.forEach(([el, p]) => write(el, "--sp", Math.max(-1, Math.min(1, p)).toFixed(3)));
      if (hero) write(hero, "--hp", Math.max(0, Math.min(1, window.scrollY / (heroH || vh))).toFixed(3));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target)));
      schedule();
    }, { rootMargin: "15% 0px" });
    document.querySelectorAll("[data-parallax]").forEach((el) => io.observe(el));

    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("fx-seen"); seen.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll("main .section, main .contact").forEach((el) => seen.observe(el));

    window.addEventListener("scroll", schedule, { passive: true });
    const onResize = () => { heroH = hero ? hero.offsetHeight : 0; schedule(); };
    window.addEventListener("resize", onResize);
    update();
    return () => {
      io.disconnect(); seen.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  return null;
}

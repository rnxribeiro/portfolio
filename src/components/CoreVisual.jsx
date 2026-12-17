import { useEffect, useRef } from "react";

// Núcleo geométrico do hero, desenhado em canvas 2D com uma projeção 3D simples (sem bibliotecas):
// um icosaedro em wireframe, um octaedro interno girando no sentido oposto e três órbitas de partículas.
// Linhas em azul frio, alguns vértices em dourado; a opacidade acompanha a profundidade.
// O cursor inclina a cena de leve; o scroll dá um impulso de giro e abre as órbitas. Pausa fora da tela; com "reduzir movimento" desenha um quadro estático.
// Decorativo (aria-hidden): o conteúdo do hero está no texto ao lado.

const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_V = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; });
// arestas: pares de vértices com a menor distância
const ICO_E = [];
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) {
  const d = Math.hypot(ICO_V[i][0] - ICO_V[j][0], ICO_V[i][1] - ICO_V[j][1], ICO_V[i][2] - ICO_V[j][2]);
  if (d < 1.1) ICO_E.push([i, j]);
}
const OCT_V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const OCT_E = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]];
const GOLD_NODES = new Set([0, 5, 9]);

function rotate([x, y, z], ax, ay) {
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
  const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
  const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
  return [x1, y2, z2];
}

export default function CoreVisual() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const css = getComputedStyle(document.documentElement);
    const BLUE = css.getPropertyValue("--blue-rgb").trim() || "124,169,216";
    const GOLD = css.getPropertyValue("--gold-rgb").trim() || "183,161,106";

    // órbitas: partículas em três anéis inclinados
    const rings = [0.38, -0.62, 1.15].map((tilt, k) => ({
      tilt, r: 1.32 + k * 0.2, n: 46 + k * 10, speed: 0.12 - k * 0.03, phase: k * 1.7,
    }));

    let W = 0, H = 0, dpr = 1, raf = 0, visible = true, t0 = performance.now();
    let tx = 0, ty = 0, mx = 0, my = 0;
    let spin = 0, spinAcc = 0, burst = 0, lastY = window.scrollY;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      draw(performance.now());
    };

    const project = ([x, y, z], scale) => {
      const f = 3.2 / (3.2 - z);
      return [W / 2 + x * scale * f, H / 2 + y * scale * f, z];
    };

    function draw(now) {
      if (!W) return;
      const t = (now - t0) / 1000;
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      // impulso do scroll (decai) e abertura das órbitas conforme o hero sai da tela
      spinAcc += spin; spin *= 0.93;
      if (!reduce) burst += (Math.min(1, window.scrollY / (window.innerHeight * 0.9)) - burst) * 0.08;
      const ax = -0.35 + my * 0.25 + (reduce ? 0 : Math.sin(t * 0.2) * 0.06);
      const ay = (reduce ? 0.6 : t * 0.18) + mx * 0.35 + spinAcc;
      const scale = Math.min(W, H) * 0.27 * (1 + burst * 0.12);
      const energy = Math.min(1, Math.abs(spin) * 25);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // brilho do núcleo
      const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, scale * 1.6);
      g.addColorStop(0, `rgba(${BLUE},${0.16 + energy * 0.12})`);
      g.addColorStop(0.45, `rgba(${BLUE},0.05)`);
      g.addColorStop(1, `rgba(${BLUE},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // órbitas
      for (const ring of rings) {
        for (let i = 0; i < ring.n; i++) {
          const a = (i / ring.n) * Math.PI * 2 + (reduce ? 0 : t * ring.speed) + ring.phase;
          const rr = ring.r * (1 + burst * 0.35);
          let p = [Math.cos(a) * rr, 0, Math.sin(a) * rr];
          p = rotate(p, ring.tilt, 0);
          p = rotate(p, ax, ay * 0.6);
          const [px, py, pz] = project(p, scale);
          const alpha = 0.12 + ((pz + 1.5) / 3) * 0.5;
          ctx.fillStyle = i % 11 === 0 ? `rgba(${GOLD},${alpha + 0.2})` : `rgba(${BLUE},${alpha})`;
          ctx.beginPath(); ctx.arc(px, py, i % 11 === 0 ? 1.8 : 1.05, 0, Math.PI * 2); ctx.fill();
        }
      }

      // octaedro interno (gira ao contrário)
      const ov = OCT_V.map((v) => project(rotate(v.map((c) => c * 0.5), -ax * 0.8, -ay * 1.4 + 0.6), scale));
      ctx.lineWidth = 1;
      for (const [a, b] of OCT_E) {
        const z = (ov[a][2] + ov[b][2]) / 2;
        ctx.strokeStyle = `rgba(${GOLD},${0.18 + (z + 1) * 0.18})`;
        ctx.beginPath(); ctx.moveTo(ov[a][0], ov[a][1]); ctx.lineTo(ov[b][0], ov[b][1]); ctx.stroke();
      }

      // icosaedro
      const iv = ICO_V.map((v) => project(rotate(v, ax, ay), scale));
      for (const [a, b] of ICO_E) {
        const z = (iv[a][2] + iv[b][2]) / 2;
        ctx.strokeStyle = `rgba(${BLUE},${0.12 + (z + 1) * 0.3 + energy * 0.2})`;
        ctx.beginPath(); ctx.moveTo(iv[a][0], iv[a][1]); ctx.lineTo(iv[b][0], iv[b][1]); ctx.stroke();
      }
      iv.forEach(([x, y, z], i) => {
        const gold = GOLD_NODES.has(i);
        ctx.fillStyle = gold ? `rgba(${GOLD},${0.5 + (z + 1) * 0.25})` : `rgba(${BLUE},${0.35 + (z + 1) * 0.3})`;
        ctx.beginPath(); ctx.arc(x, y, gold ? 2.6 : 1.8, 0, Math.PI * 2); ctx.fill();
        if (gold) { ctx.strokeStyle = `rgba(${GOLD},0.35)`; ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.stroke(); }
      });
    }

    const loop = (now) => { raf = 0; if (!visible) return; draw(now); raf = requestAnimationFrame(loop); };
    const start = () => { if (!reduce && !raf && visible) raf = requestAnimationFrame(loop); };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };

    const onScroll = () => {
      const y = window.scrollY;
      spin = Math.max(-0.06, Math.min(0.06, spin + (y - lastY) * 0.0008));
      lastY = y;
    };

    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(canvas);
    if (fine && !reduce) window.addEventListener("pointermove", onMove, { passive: true });
    if (!reduce) window.addEventListener("scroll", onScroll, { passive: true });
    resize(); start();

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} className="core__canvas" aria-hidden="true" />;
}

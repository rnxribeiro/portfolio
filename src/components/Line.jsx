import { useEffect, useRef, useState } from "react";

// Linha vermelha de cada seção. Os traçados são desenhados numa tela de referência de 1440×900 e esticados para o
// tamanho real da seção (recalculados ao redimensionar). Ela se desenha quando a seção entra (classe is-in).
const shapes = {
  hero: ["M -40 790 C 220 760 330 800 400 960"],
  works: ["M 600 -40 C 680 80 900 100 1060 60 S 1360 -10 1480 40"],
  about: ["M 1480 70 C 1180 70 780 40 580 70 C 430 92 390 170 390 330"],
  stack: ["M 860 -40 C 870 160 900 300 1040 330 S 1300 360 1310 520 S 1290 860 1330 940"],
  journey: ["M 1480 150 C 1320 150 1300 260 1305 430 S 1350 780 1480 830"],
  contact: ["M -40 760 C 260 700 380 900 640 960", "M 1480 120 C 1250 150 1180 330 1300 470 S 1460 640 1480 700"],
  footer: ["M -40 300 C 160 260 330 140 470 -40", "M -40 560 L 1310 560 C 1380 560 1410 600 1410 670 L 1410 960"],
};

const scale = (d, sx, sy) => {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => (i++ % 2 === 0 ? (+n * sx).toFixed(1) : (+n * sy).toFixed(1)));
};

export default function Line({ shape }) {
  const svg = useRef(null);
  const [size, setSize] = useState(null);
  useEffect(() => {
    const el = svg.current;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setSize((s) => (s && Math.abs(s.w - width) < 1 && Math.abs(s.h - height) < 1 ? s : { w: width, h: height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const paths = shapes[shape] || [];
  return (
    <svg ref={svg} className="line" aria-hidden="true" focusable="false" viewBox={size ? `0 0 ${size.w} ${size.h}` : undefined}>
      {size && paths.map((d, i) => <path key={i} d={scale(d, size.w / 1440, size.h / 900)} pathLength="1" style={{ "--li": i }} />)}
    </svg>
  );
}

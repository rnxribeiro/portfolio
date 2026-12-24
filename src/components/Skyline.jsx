import { useMemo } from "react";

// Silhueta de uma cidade genérica à noite (prédios e janelas gerados com semente fixa, sempre iguais).
// Puramente decorativa: aria-hidden. Algumas janelas acendem e apagam devagar; com "reduzir movimento" ficam paradas.
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

export default function Skyline() {
  const { buildings, windows } = useMemo(() => {
    const r = rng(7);
    const W = 1440, H = 240;
    const buildings = [], windows = [];
    let x = -10;
    while (x < W) {
      const w = 34 + Math.floor(r() * 70);
      const tall = r() < 0.18;
      const h = tall ? 150 + r() * 80 : 50 + r() * 110;
      const top = H - h;
      buildings.push({ x, y: top, w, h, spire: tall && r() < 0.5, ledge: r() < 0.35 });
      for (let wy = top + 12; wy < H - 10; wy += 13) {
        for (let wx = x + 7; wx < x + w - 8; wx += 10) {
          if (r() < 0.085) windows.push({ x: wx, y: wy, blink: r() < 0.22, d: (r() * 9).toFixed(1) });
        }
      }
      x += w + (r() < 0.25 ? 4 : 0);
    }
    return { buildings, windows };
  }, []);

  return (
    <svg className="skyline" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sky-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17171a" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>
      <g fill="url(#sky-b)">
        {buildings.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} />
            {b.ledge && <rect x={b.x + 4} y={b.y - 6} width={b.w - 8} height={6} />}
            {b.spire && <rect x={b.x + b.w / 2 - 1} y={b.y - 34} width={2} height={34} />}
          </g>
        ))}
      </g>
      <g className="skyline__win">
        {windows.map((w, i) => (
          <rect key={i} x={w.x} y={w.y} width="4" height="6" className={w.blink ? "is-blink" : undefined} style={w.blink ? { animationDelay: `-${w.d}s` } : undefined} />
        ))}
      </g>
    </svg>
  );
}

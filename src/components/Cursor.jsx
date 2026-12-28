import { useEffect, useRef } from "react";
import { useLang } from "../i18n/LanguageContext.jsx";

// Cursor personalizado (só com mouse e sem "reduzir movimento"): um ponto vermelho que segue o mouse e um anel
// que vem atrás, com atraso. Sobre links e botões o anel cresce; sobre o print de um projeto vira um círculo com
// "ver". Em campos de texto volta o cursor normal. Decorativo (aria-hidden); o cursor do sistema só é escondido
// enquanto este está ativo.
export default function Cursor() {
  const { t } = useLang();
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, state = "";

    const frame = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(frame) : 0;
    };
    const setState = (s) => {
      if (s === state) return;
      state = s;
      ring.current.dataset.state = s;
      dot.current.dataset.state = s;
    };
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      const el = e.target;
      setState(el.closest?.("input, textarea, select") ? "text"
        : el.closest?.(".shot") ? "view"
        : el.closest?.("a, button, [role='button'], label") ? "link" : "");
      root.classList.add("cursor-on");
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => root.classList.remove("cursor-on");
    const onDown = () => root.classList.add("cursor-down");
    const onUp = () => root.classList.remove("cursor-down");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.classList.remove("has-cursor", "cursor-on", "cursor-down");
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__ring" ref={ring}><span>{t("cursor.view")}</span></div>
      <div className="cursor__dot" ref={dot} />
    </div>
  );
}

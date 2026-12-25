import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { setDeck } from "../lib/smoothScroll.js";

const deckQuery = "(min-width: 901px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)";
const LEAVE_MS = 650;
const LOCK_MS = 1150;
const STEP_LOCK_MS = 750;

// Site em "telas" (como no reel de referência): no computador, cada seção [data-slide] ocupa a tela inteira e a
// rolagem (roda do mouse, trackpad, teclado ou toque) troca de tela. A tela que sai cresce e desfoca; a que entra
// desenha a sua linha vermelha e os elementos assentam saindo do desfoque. Seções com etapas (projetos, serviços)
// avançam item a item antes de passar para a próxima.
// No celular, em janelas baixas ou com "reduzir movimento": página normal com rolagem, e cada seção anima ao aparecer.
// O foco do teclado (Tab) leva junto: focar algo de outra tela abre essa tela.
export default function Deck() {
  const { pathname } = useLocation();

  useEffect(() => {
    const mq = window.matchMedia(deckQuery);
    let cleanup = null;
    const setup = () => {
      cleanup?.();
      const slides = [...document.querySelectorAll("[data-slide]")];
      cleanup = mq.matches && slides.length > 1 ? deckMode(slides) : flowMode(slides);
    };
    setup();
    mq.addEventListener("change", setup);
    return () => { mq.removeEventListener("change", setup); cleanup?.(); };
  }, [pathname]);

  return null;
}

// página normal: cada seção ganha "is-in" quando aparece (uma vez)
function flowMode(slides) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.18 });
  slides.forEach((s) => io.observe(s));
  return () => io.disconnect();
}

function deckMode(slides) {
  const root = document.documentElement;
  root.classList.add("deck");
  window.scrollTo(0, 0);

  const fromHash = () => {
    const el = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    const s = el?.closest("[data-slide]");
    return s ? slides.indexOf(s) : 0;
  };
  let index = Math.max(0, fromHash());
  let lock = 0, lastWheel = 0, lastAbs = 0, touchY = null, enteredAt = performance.now();
  const timers = [];

  const emit = () => window.dispatchEvent(new CustomEvent("deck:change", { detail: { index, n: slides.length, id: slides[index].id || "" } }));
  slides.forEach((s, i) => { s.classList.toggle("is-active", i === index); s.classList.toggle("is-in", i === index); });
  emit();

  const go = (k) => {
    if (k < 0 || k >= slides.length || k === index) return;
    const prev = slides[index];
    root.dataset.dir = k > index ? "down" : "up"; // direção: as entradas e a saída seguem o sentido da rolagem
    index = k;
    const next = slides[index];
    lock = performance.now() + LOCK_MS;
    enteredAt = performance.now();
    // a tela que sai mantém "is-in" (conteúdo visível) enquanto cresce e desfoca
    prev.classList.remove("is-active");
    prev.classList.add("is-leaving");
    timers.push(setTimeout(() => {
      prev.classList.remove("is-leaving");
      if (!prev.classList.contains("is-active")) prev.classList.remove("is-in");
    }, LEAVE_MS));
    next.classList.remove("is-leaving", "is-in");
    void next.offsetWidth; // reinicia as animações de entrada
    next.classList.add("is-active", "is-in");
    next.scrollTop = 0;
    const id = next.id;
    window.history.replaceState(window.history.state, "", id ? `/#${id}` : "/");
    emit();
  };

  const step = (dir) => {
    const st = slides[index].__steps;
    if (st) {
      const k = st.get() + dir;
      if (k >= 0 && k < st.n) { st.set(k); lock = performance.now() + STEP_LOCK_MS; return; }
    }
    go(index + dir);
  };

  const onWheel = (e) => {
    if (e.ctrlKey) return; // zoom do navegador
    if (root.classList.contains("is-loading")) { e.preventDefault(); return; } // tela de carregamento aberta
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // rolagem lateral (ex.: gráfico do GitHub)
    const now = performance.now();
    const dy = e.deltaY;
    // tela maior que a janela: primeiro rola o conteúdo dela; ao chegar na borda, troca de tela
    const s = slides[index];
    // (durante a entrada, elementos ainda deslocados pela animação não contam como conteúdo a mais)
    const room = now - enteredAt < 1800 ? 0 : dy > 0 ? s.scrollHeight - s.clientHeight - s.scrollTop : s.scrollTop;
    if (room > 2) { lastWheel = now; lastAbs = Math.abs(dy); lock = Math.max(lock, now + 250); return; }
    e.preventDefault();
    const a = Math.abs(dy);
    const gap = now - lastWheel;
    lastWheel = now;
    // trackpads continuam mandando eventos por inércia: só conta um gesto novo (pausa ou aceleração)
    const fresh = gap > 160 || a > lastAbs * 1.4 + 6;
    lastAbs = a;
    if (now < lock || !fresh || a < 4) return;
    step(dy > 0 ? 1 : -1);
  };

  const onKey = (e) => {
    if (root.classList.contains("is-loading")) return;
    const t = e.target;
    if (t.closest?.("input, textarea, select, [contenteditable='true']")) return;
    if (performance.now() < lock && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(e.key)) { e.preventDefault(); return; }
    if (["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey && !t.closest?.("button, a"))) { e.preventDefault(); step(1); }
    else if (["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey)) { e.preventDefault(); step(-1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(slides.length - 1); }
  };

  const onTouchStart = (e) => { touchY = e.touches[0].clientY; };
  const onTouchEnd = (e) => {
    if (touchY === null) return;
    const dy = touchY - e.changedTouches[0].clientY;
    touchY = null;
    if (Math.abs(dy) > 50 && performance.now() >= lock) step(dy > 0 ? 1 : -1);
  };
  const onTouchMove = (e) => { if (!e.target.closest?.("textarea")) e.preventDefault(); };

  const onFocus = (e) => {
    const s = e.target.closest?.("[data-slide]");
    const k = s ? slides.indexOf(s) : -1;
    if (k >= 0 && k !== index) go(k);
  };

  setDeck({
    goTo(target) {
      if (typeof target === "number") { go(0); return true; }
      const s = target?.closest?.("[data-slide]");
      const k = s ? slides.indexOf(s) : -1;
      if (k < 0) return false;
      go(k);
      return true;
    },
  });

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("touchend", onTouchEnd);
  document.addEventListener("focusin", onFocus);

  return () => {
    setDeck(null);
    timers.forEach(clearTimeout);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
    document.removeEventListener("focusin", onFocus);
    root.classList.remove("deck");
    delete root.dataset.dir;
    slides.forEach((s) => s.classList.remove("is-active", "is-leaving"));
    const k = index;
    requestAnimationFrame(() => slides[k]?.scrollIntoView({ block: "start" }));
  };
}

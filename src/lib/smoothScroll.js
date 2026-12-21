import Lenis from "lenis";

// Scroll suave com inércia ("slow scroll"), via Lenis. Só com mouse/trackpad em telas com ponteiro fino:
// no toque o celular mantém a rolagem nativa. Com "reduzir movimento" ativo, fica desligado.
// As animações de scroll (ScrollFx, ScrollHud, navbar) continuam ouvindo o evento nativo de scroll.
let lenis = null;
let pending = null; // destino pedido enquanto a rolagem estava pausada (tela de carregamento)

export function initSmoothScroll() {
  if (lenis || typeof window === "undefined") return lenis;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce || !fine) return null;
  lenis = new Lenis({
    lerp: 0.1,            // quanto menor, mais "lento" e macio (0.075 ficava pesado demais)
    wheelMultiplier: 1,
    autoRaf: true,
  });
  return lenis;
}

// Rola até um elemento/posição usando o Lenis quando ativo (senão, o scroll nativo).
export function scrollToTarget(target, { immediate = false } = {}) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis) {
    if (lenis.isStopped) { pending = target; return; }
    // a página pode ter acabado de trocar (ex.: 404 → Home): mede a altura nova antes de rolar,
    // senão o Lenis limita o destino à altura da página anterior
    lenis.resize();
    // o Lenis já respeita o scroll-padding-top do <html> (altura da navbar), como o scroll nativo
    lenis.scrollTo(target, { immediate, force: true });
    return;
  }
  const behavior = immediate || reduce ? "instant" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, left: 0, behavior });
  else target?.scrollIntoView({ behavior, block: "start" });
}

export function pauseSmoothScroll(paused) {
  if (!lenis) return;
  if (paused) { lenis.stop(); return; }
  lenis.start();
  if (pending !== null) {
    const target = pending;
    pending = null;
    requestAnimationFrame(() => scrollToTarget(target, { immediate: true }));
  }
}

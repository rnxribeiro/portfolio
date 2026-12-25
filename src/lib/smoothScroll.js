// Navegação entre seções. No computador o site funciona em "telas" (ver Deck.jsx): quando o deck está ativo,
// ir para uma seção troca de tela; nos demais casos (celular, "reduzir movimento"), rola a página.
let deck = null;

export function setDeck(d) { deck = d; }

export function scrollToTarget(target, { immediate = false } = {}) {
  if (deck && deck.goTo(target)) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = immediate || reduce ? "instant" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, left: 0, behavior });
  else target?.scrollIntoView({ behavior, block: "start" });
}

// mantido para a tela de carregamento (desligada); sem efeito
export function pauseSmoothScroll() {}

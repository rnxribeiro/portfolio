import { useEffect, useRef, useState } from "react";

// Itens em etapas (projetos, serviços). A lista funciona como abas; no modo "telas" (Deck.jsx) a rolagem
// avança de item em item antes de ir para a próxima seção. prev = item anterior (para a animação de saída).
export function useSteps(n) {
  const root = useRef(null);
  const [state, setState] = useState({ active: 0, prev: null, dir: 1 });
  const cur = useRef(0);
  cur.current = state.active;

  const set = (i) => {
    const k = (i + n) % n;
    if (k === cur.current) return;
    setState({ active: k, prev: cur.current, dir: k > cur.current ? 1 : -1 });
  };

  useEffect(() => {
    if (state.prev === null) return;
    const id = setTimeout(() => setState((s) => ({ ...s, prev: null })), 800);
    return () => clearTimeout(id);
  }, [state.prev, state.active]);

  useEffect(() => {
    const slide = root.current?.closest("[data-slide]");
    if (!slide) return;
    slide.__steps = { n, get: () => cur.current, set };
    return () => { delete slide.__steps; };
  });

  return { root, ...state, goTo: set };
}

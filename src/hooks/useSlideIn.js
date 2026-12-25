import { useEffect, useState } from "react";

// true enquanto a "tela" (elemento [data-slide] que contém ref) está ativa / visível (classe is-in).
export function useSlideIn(ref) {
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const slide = ref.current?.closest("[data-slide]");
    if (!slide) return;
    const read = () => setIn(slide.classList.contains("is-in"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(slide, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, [ref]);
  return inView;
}

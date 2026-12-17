import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToTarget } from "../lib/smoothScroll.js";

// Volta ao topo a cada troca de página (e respeita âncoras #hash).
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) scrollToTarget(el, { immediate: true });
    } else {
      scrollToTarget(0, { immediate: true });
    }
  }, [pathname, hash]);
  return null;
}

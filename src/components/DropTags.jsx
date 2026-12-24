import { useEffect, useRef } from "react";
import { stack } from "../data/stack.js";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";

// Etiquetas que caem e se empilham no fim do contato, com física de verdade (matter-js, carregado só quando
// a área aparece na tela). Com mouse dá para pegar, arrastar e arremessar. Decorativo (aria-hidden): as mesmas
// informações estão na Stack e no Sobre. Com "reduzir movimento", as etiquetas ficam paradas e enfileiradas.
export default function DropTags() {
  const { t, L } = useLang();
  const box = useRef(null);
  const chips = useRef([]);

  const tags = [
    ...[...new Set(stack.groups.flatMap((g) => g.items))].map((x) => ({ label: x })),
    { label: L(site.portrait.place), accent: true },
    { label: "UNIVESP · TI", accent: true },
    { label: "SESI · " + L({ "pt-BR": "estágio", "en-US": "internship" }), accent: true },
    { label: t("hero.chat") + " ✦", accent: true },
  ];

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el?.classList.add("is-static"); return; }
    let cleanup = () => {};
    let started = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      io.disconnect();
      const M = (await import("matter-js")).default;
      cleanup = run(M, el, chips.current.filter(Boolean));
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cleanup(); };
  }, []);

  return (
    <div className="drop" ref={box} aria-hidden="true">
      <p className="drop__hint">{t("contact.dropHint")}</p>
      {tags.map((tg, i) => (
        <span key={tg.label} ref={(e) => (chips.current[i] = e)} className={`drop__tag${tg.accent ? " is-accent" : ""}`}>{tg.label}</span>
      ))}
    </div>
  );
}

function run(M, el, nodes) {
  const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint } = M;
  const engine = Engine.create({ gravity: { x: 0, y: 1.1 } });
  let W = el.clientWidth, H = el.clientHeight;
  const T = 200; // espessura das paredes
  const walls = [
    Bodies.rectangle(W / 2, H + T / 2, W * 3, T, { isStatic: true }),
    Bodies.rectangle(-T / 2, H / 2 - 400, T, H * 4, { isStatic: true }),
    Bodies.rectangle(W + T / 2, H / 2 - 400, T, H * 4, { isStatic: true }),
  ];
  Composite.add(engine.world, walls);

  const items = nodes.map((node, i) => {
    const w = node.offsetWidth, h = node.offsetHeight;
    const body = Bodies.rectangle(w / 2 + Math.random() * Math.max(1, W - w), -h - i * 38 - Math.random() * 60, w, h, {
      chamfer: { radius: h / 2 - 1 }, restitution: 0.25, friction: 0.5, frictionAir: 0.012, density: 0.002,
      angle: (Math.random() - 0.5) * 0.9,
    });
    Composite.add(engine.world, body);
    node.style.visibility = "visible";
    return { node, body, w, h };
  });

  let mc = null;
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const mouse = Mouse.create(el);
    // não sequestra a rolagem da página
    mouse.element.removeEventListener("wheel", mouse.mousewheel);
    mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);
    mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.18, damping: 0.1, render: { visible: false } } });
    Composite.add(engine.world, mc);
    M.Events.on(mc, "startdrag", () => el.classList.add("is-grabbing"));
    M.Events.on(mc, "enddrag", () => el.classList.remove("is-grabbing"));
  }

  const ro = new ResizeObserver(() => {
    const nw = el.clientWidth, nh = el.clientHeight;
    if (nw === W && nh === H) return;
    W = nw; H = nh;
    Body.setPosition(walls[0], { x: W / 2, y: H + T / 2 });
    Body.setPosition(walls[2], { x: W + T / 2, y: H / 2 - 400 });
    items.forEach(({ body }) => { if (body.position.x > W) Body.setPosition(body, { x: W - 40, y: body.position.y }); });
  });
  ro.observe(el);

  let raf = 0, visible = true, last = performance.now();
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  io.observe(el);
  function tick(now) {
    raf = 0;
    if (!visible) return;
    const dt = Math.min(32, now - last); last = now;
    Engine.update(engine, dt);
    for (const { node, body, w, h } of items) {
      node.style.transform = `translate3d(${(body.position.x - w / 2).toFixed(1)}px, ${(body.position.y - h / 2).toFixed(1)}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    if (mc) Mouse.clearSourceEvents?.(mc.mouse);
    Composite.clear(engine.world, false); Engine.clear(engine);
  };
}

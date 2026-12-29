import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { site } from "../data/site.js";
import { socials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Rich from "./Rich.jsx";
import SocialIcon from "./SocialIcon.jsx";
import Line from "./Line.jsx";
import { useSlideIn } from "../hooks/useSlideIn.js";

// No contato ficam só os canais profissionais, nesta ordem.
const channels = ["github", "linkedin", "email"].map((k) => socials.find((s) => s.icon === k && !s.placeholder)).filter(Boolean);

// Contato: título em duas linhas (a segunda em vermelho), os canais reais em linhas e, ao lado, um card de conversa
// que monta um e-mail com a mensagem digitada (abre o app de e-mail; nada é enviado pelo site).
// Quando o card entra na tela, uma demonstração digita uma mensagem de exemplo no campo e a "envia" para a conversa
// (só enquanto você não estiver escrevendo; desligada com "reduzir movimento").
export default function ContactSection() {
  const { t, L } = useLang();
  const { email } = site.contact;
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const card = useRef(null);
  const [demo, setDemo] = useState({ typed: "", sent: false });
  const demoText = t("contact.demo");

  const inView = useSlideIn(card);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!inView) { setDemo({ typed: "", sent: false }); return; }
    const timers = [];
    const start = 1400;
    [...demoText].forEach((_, i) => timers.push(setTimeout(() => setDemo({ typed: demoText.slice(0, i + 1), sent: false }), start + i * 38)));
    timers.push(setTimeout(() => setDemo({ typed: "", sent: true }), start + demoText.length * 38 + 600));
    return () => timers.forEach(clearTimeout);
  }, [inView, demoText]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); } catch {
      const ta = document.createElement("textarea"); ta.value = email; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 2200);
  };
  const send = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(L(site.contact.subject))}&body=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title" data-slide>
      <Line shape="contact" />
      <div className="container contact__grid">
        <div className="contact__copy">
          <p className="kicker a">{t("contact.kicker")}</p>
          <h2 id="contact-title" className="title title--xl"><Rich text={t("contact.title")} words /></h2>
          <p className="split__sub a" style={{ "--d": "650ms" }}>{L(site.contact.text)}</p>
          <ul className="channels">
            {channels.map((s, i) => (
              <li key={s.name} className="st" style={{ "--i": i, "--d0": "800ms" }}>
                <a href={s.url} {...(s.icon === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                  <span className="channels__icon"><SocialIcon name={s.icon} size={20} /></span>
                  <span className="channels__name">{s.icon === "email" ? "E-mail" : s.name}</span>
                  <span className="channels__user">{s.username}</span>
                  <span className="channels__cta">{s.icon === "email" ? t("contact.write") : t("contact.profile")} <ArrowUpRight className="channels__arrow" size={14} aria-hidden="true" /></span>
                  {s.icon !== "email" && <span className="sr-only"> {t("links.external")}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="chat a a--zoom" style={{ "--d": "500ms" }} ref={card}>
          <div className="chat__head">
            <img src={site.portrait.src} alt="" width="40" height="40" loading="lazy" decoding="async" />
            <div><p className="chat__name">{site.name}</p><p className="chat__mail">{email}</p></div>
            <button type="button" className="round" onClick={copy} aria-label={copied ? t("contact.copied") : t("contact.copy")}>
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            </button>
          </div>
          <div className="chat__body">
            <p className="chat__bubble">{t("contact.bubble")}</p>
            {demo.sent && <p className="chat__bubble chat__bubble--me" aria-hidden="true">{demoText}</p>}
          </div>
          <form className="chat__form" onSubmit={send}>
            <label htmlFor="chat-msg" className="sr-only">{t("contact.msgLabel")}</label>
            <textarea id="chat-msg" rows={3} placeholder={demo.typed || t("contact.msgLabel")} data-typing={demo.typed ? "" : undefined} value={msg} onChange={(e) => setMsg(e.target.value)} />
            <button type="submit" className="btn btn--accent"><Send size={15} aria-hidden="true" /> {t("contact.send")}</button>
          </form>
          <p className="sr-only" role="status" aria-live="polite">{copied ? t("contact.copied") : ""}</p>
        </div>
      </div>
    </section>
  );
}

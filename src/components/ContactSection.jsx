import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "../data/site.js";
import { socials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Rich from "./Rich.jsx";
import SocialIcon from "./SocialIcon.jsx";
import Line from "./Line.jsx";

// No contato ficam só os canais profissionais, nesta ordem.
const channels = ["github", "linkedin", "email"].map((k) => socials.find((s) => s.icon === k && !s.placeholder)).filter(Boolean);

// Contato: título, frase curta e os três canais profissionais em cards; embaixo, um botão para copiar o e-mail.
export default function ContactSection() {
  const { t, L } = useLang();
  const { email } = site.contact;
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); } catch {
      const ta = document.createElement("textarea"); ta.value = email; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title" data-slide>
      <Line shape="contact" />
      <div className="container contact__wrap">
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
        <div className="contact__copy a" style={{ "--d": "1150ms" }}>
          <button type="button" className="btn btn--light btn--sm" onClick={copy}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />} {copied ? t("contact.copied") : t("contact.copy")}
          </button>
          <p className="sr-only" role="status" aria-live="polite">{copied ? t("contact.copied") : ""}</p>
        </div>
      </div>
    </section>
  );
}

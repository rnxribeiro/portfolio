import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "../data/site.js";
import { socials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import Rich from "./Rich.jsx";
import SocialIcon from "./SocialIcon.jsx";
import DropTags from "./DropTags.jsx";

const channels = socials.filter((s) => !s.placeholder && s.name !== "Email");

// Fechamento da experiência: título grande com muito espaço negativo, o e-mail em destaque (abre o app de e-mail,
// com botão de copiar) e os canais reais em linhas. page → versão da página /contact (título como h1).
export default function ContactSection({ page = false }) {
  const { t, L } = useLang();
  const { email } = site.contact;
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const Tag = page ? "h1" : "h2";

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); } catch {
      const ta = document.createElement("textarea");
      ta.value = email; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      ta.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className={`contact${page ? " contact--page" : ""}`} id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__head">
          <p className="badge"><span className="badge__dot" aria-hidden="true" />{t("nav.contact")}</p>
          <Tag id="contact-title" className="contact__title"><Rich text={L(site.contact.cta)} /></Tag>
          <p className="contact__text">{L(site.contact.text)}</p>
        </Reveal>

        <Reveal className="contact__mail" delay={100}>
          <a href={`mailto:${email}?subject=${encodeURIComponent(L(site.contact.subject))}`} className="contact__email">{email}<ArrowUpRight size={18} aria-hidden="true" /></a>
          <button type="button" className={`btn btn--primary btn--sm${copied ? " is-done" : ""}`} onClick={copy}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? t("contact.copied") : t("contact.copy")}
          </button>
          <p className="sr-only" role="status" aria-live="polite">{copied ? t("contact.copied") : ""}</p>
        </Reveal>

        <Reveal className="channels-wrap" delay={160}>
          <p className="channels__title">{t("contact.channels")}</p>
          <ul className="channels">
            {channels.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={s.icon} size={15} />
                  <span>{s.name}</span>
                  <ArrowUpRight className="channels__arrow" size={14} aria-hidden="true" />
                  <span className="sr-only"> {t("links.external")}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <DropTags />
      </div>
    </section>
  );
}

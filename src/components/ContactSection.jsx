import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "../data/site.js";
import { socials } from "../data/socials.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import Rich from "./Rich.jsx";
import SocialIcon from "./SocialIcon.jsx";
import Decode from "./Decode.jsx";
import Skyline from "./Skyline.jsx";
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
    <section className={`contact${page ? " contact--page" : ""}`} id="contact" data-parallax aria-labelledby="contact-title">
      <div className="contact__light" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <p className="shead__label"><span className="shead__index">05</span><span><Decode text={t("nav.contact")} /></span><span className="shead__rule" aria-hidden="true" /></p>
          <Tag id="contact-title" className="contact__title"><Rich text={L(site.contact.cta)} /></Tag>
          <p className="contact__text">{L(site.contact.text)}</p>
        </Reveal>

        <Reveal className="contact__mail" delay={100}>
          <a href={`mailto:${email}?subject=${encodeURIComponent(L(site.contact.subject))}`} className="contact__email">{email}<ArrowUpRight size={22} aria-hidden="true" /></a>
          <button type="button" className={`btn btn--line btn--sm${copied ? " is-done" : ""}`} onClick={copy}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? t("contact.copied") : t("contact.copy")}
          </button>
          <p className="sr-only" role="status" aria-live="polite">{copied ? t("contact.copied") : ""}</p>
        </Reveal>

        <Reveal as="ul" className="channels" delay={180}>
          {channels.map((s, i) => (
            <li key={s.name} style={{ "--i": i }}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                <span className="channels__i">{String(i + 1).padStart(2, "0")}</span>
                <SocialIcon name={s.icon} size={16} />
                <span className="channels__name">{s.name}</span>
                <span className="channels__user">{s.username}</span>
                <ArrowUpRight className="channels__arrow" size={16} aria-hidden="true" />
                <span className="sr-only"> {t("links.external")}</span>
              </a>
            </li>
          ))}
        </Reveal>

        <DropTags />
      </div>
      <Skyline />
    </section>
  );
}

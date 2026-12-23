import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";

// Card de apresentação logo abaixo do hero: foto, nome e situação atual (dados reais de site.js).
export default function IntroCard() {
  const { t, L } = useLang();
  return (
    <div className="container">
      <Reveal className="hello chrome">
        <img className="hello__avatar" src={site.portrait.src} alt={t("links.avatarAlt")} width="88" height="88" loading="lazy" decoding="async" />
        <div className="hello__body">
          <p className="hello__title">{t("hero.hello")}</p>
          <p className="hello__role">{L(site.hero.role)} · {L(site.portrait.place)}</p>
          <p className="hello__now">{L(site.hero.now)}</p>
        </div>
      </Reveal>
    </div>
  );
}

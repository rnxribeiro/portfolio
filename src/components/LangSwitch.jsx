import { useLang } from "../i18n/LanguageContext.jsx";
import Flag from "./Flag.jsx";

const options = [
  { code: "pt-BR", short: "PT", flag: "BR", labelKey: "a11y.langPt" },
  { code: "en-US", short: "EN", flag: "US", labelKey: "a11y.langEn" },
];

export default function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label={t("a11y.langGroup")}>
      {options.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          aria-pressed={lang === o.code}
          onClick={() => setLang(o.code)}
        >
          <Flag code={o.flag} />{o.short}<span className="sr-only"> — {t(o.labelKey)}</span>
        </button>
      ))}
    </div>
  );
}

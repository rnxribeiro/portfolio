import { stack } from "../data/stack.js";
import { useLang } from "../i18n/LanguageContext.jsx";

// Faixa contínua com as tecnologias reais de src/data/stack.js. A lista é duplicada só visualmente
// (aria-hidden) para o loop não ter emenda; leitores de tela recebem a lista uma vez.
export default function Marquee() {
  const { t } = useLang();
  const items = [...new Set(stack.groups.flatMap((g) => g.items))];
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((it) => <li key={it}>{it}</li>)}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label={t("hero.stackStrip")}>
      <div className="marquee__track">{row(false)}{row(true)}</div>
    </div>
  );
}

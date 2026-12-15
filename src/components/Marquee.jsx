import { site } from "../data/site.js";
import { stack } from "../data/stack.js";
import { useLang } from "../i18n/LanguageContext.jsx";

// Faixa escura que passa em loop logo abaixo do hero: serviços e tecnologias separados por faíscas.
// O conteúdo é duplicado para o loop não ter emenda; a cópia fica escondida dos leitores de tela.
export default function Marquee() {
  const { L } = useLang();
  const words = [...site.services.map((s) => L(s.title)), ...stack.strip];
  const group = (hidden) => (
    <ul className="marquee__group" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w}><span className="marquee__spark" aria-hidden="true" />{w}</li>
      ))}
    </ul>
  );
  return (
    <section className="marquee" aria-label={L(stack.title)}>
      <div className="marquee__track">{group(false)}{group(true)}</div>
    </section>
  );
}

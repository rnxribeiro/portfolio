import { useEffect, useState } from "react";
import { projects } from "../data/projects.js";
import { stack } from "../data/stack.js";
import { site } from "../data/site.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import CountUp from "./CountUp.jsx";

function useSaoPauloTime() {
  const fmt = () => new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  const [now, setNow] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setNow(fmt()), 15000); return () => clearInterval(id); }, []);
  return now;
}

// Barra de números. Todos vêm dos próprios dados do site (nada inventado): quantidade de projetos,
// de ferramentas da stack, o ano de conclusão da graduação (site.graduation) e a hora local em São Paulo.
export default function Facts() {
  const { t, L } = useLang();
  const time = useSaoPauloTime();
  const tools = new Set(stack.groups.flatMap((g) => g.items)).size;
  const items = [
    { value: <CountUp value={projects.length} />, label: t("facts.projects") },
    { value: <CountUp value={tools} />, label: t("facts.tools") },
    { value: site.graduation.year, label: L(site.graduation.label) },
    { value: <time>{time}</time>, label: t("facts.time") },
  ];
  return (
    <div className="container">
      <Reveal as="dl" className="facts-bar">
        {items.map((it) => (
          <div key={it.label}>
            <dd className="facts-bar__value">{it.value}</dd>
            <dt className="facts-bar__label">{it.label}</dt>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// RNX · "Arsenal técnico" (Home) e ferramentas da página Sobre.
// Cada grupo vira um bloco; cada item vira um módulo com ícone (components/ToolIcon.jsx). Sem níveis ou porcentagens.
// TODO: confirme a lista e os grupos.
// ──────────────────────────────────────────────────────────────
import { bi } from "../i18n/bi.js";

export const stack = {
  label: "Stack",
  title: bi("Ferramentas do dia a dia", "Everyday tools"),
  groups: [
    { label: bi("Linguagens", "Languages"), items: ["HTML", "CSS", "JavaScript", "TypeScript"] },
    { label: bi("Frameworks & build", "Frameworks & build"), items: ["React", "Next.js", "Vite", "Tailwind CSS"] },
    { label: bi("Back-end & dados", "Back-end & data"), items: ["Node.js", "PostgreSQL", "Supabase", "APIs REST"] },
    { label: bi("Ferramentas", "Tools"), items: ["Git", "GitHub", "VS Code"] },
  ],
};

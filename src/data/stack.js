// ──────────────────────────────────────────────────────────────
// RNX · "Ferramentas do dia a dia" (dentro de "Sobre mim", na Home e na página Sobre)
// Cada grupo vira uma linha da tabela; cada item vira uma "pílula". Adicione, remova ou reordene livremente.
// TODO: confirme a lista e os grupos.
// ──────────────────────────────────────────────────────────────
import { bi } from "../i18n/bi.js";

export const stack = {
  label: "Stack",
  // Faixa de logos logo abaixo do hero (só ferramentas com ícone em components/ToolIcon.jsx).
  // Palavras da faixa escura que passa em loop abaixo do hero (junto com os títulos de "O que eu faço")
  strip: ["React", "TypeScript", "JavaScript", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Vite"],
  title: bi("Ferramentas do dia a dia", "Everyday tools"),
  groups: [
    { label: bi("Linguagens", "Languages"), items: ["HTML", "CSS", "JavaScript", "TypeScript"] },
    { label: bi("Frameworks & build", "Frameworks & build"), items: ["React", "Next.js", "Vite", "Tailwind CSS"] },
    { label: bi("Back-end & dados", "Back-end & data"), items: ["Node.js", "PostgreSQL", "APIs REST"] },
    { label: bi("Ferramentas", "Tools"), items: ["Git", "GitHub", "VS Code"] },
  ],
};

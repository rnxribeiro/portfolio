// ──────────────────────────────────────────────────────────────
// RNX · "Sistemas & arquitetura" (Home)
// Diagrama das camadas que aparecem nos projetos reais (src/data/projects.js):
// Raidens Performance → React + Supabase (login, equipes e papéis) · OurPlan → React + Node.js + PostgreSQL ·
// QR Code Generator → React + TypeScript. Deploy dos projetos publicados na Vercel, código no GitHub.
// x/y = centro do nó no SVG (viewBox 1000 × 520). Edite os textos à vontade.
// ──────────────────────────────────────────────────────────────
import { bi } from "../i18n/bi.js";

export const systems = {
  nodes: [
    { id: "ui", x: 150, y: 260, title: bi("Interface", "Interface"), tech: "React · TypeScript · Tailwind", accent: "blue" },
    { id: "api", x: 500, y: 260, title: bi("API & regras", "API & logic"), tech: "Node.js · REST", accent: "gold" },
    { id: "auth", x: 850, y: 140, title: bi("Autenticação", "Auth & roles"), tech: "Supabase Auth", accent: "blue" },
    { id: "db", x: 850, y: 380, title: bi("Dados", "Data"), tech: "PostgreSQL · Supabase", accent: "blue" },
    { id: "ci", x: 500, y: 70, title: bi("Versão & deploy", "Version & deploy"), tech: "Git · GitHub · Vercel", accent: "dim" },
    { id: "ext", x: 500, y: 450, title: bi("Integrações", "Integrations"), tech: bi("APIs externas", "External APIs"), accent: "dim" },
  ],
  edges: [
    ["ui", "api"], ["api", "auth"], ["api", "db"], ["auth", "db"], ["api", "ext"], ["ci", "ui", "dashed"], ["ci", "api", "dashed"],
  ],
  caption: bi(
    "Modelo das camadas que uso nos projetos: interface em React, regras numa API ou no Supabase, dados em PostgreSQL e deploy contínuo a partir do GitHub.",
    "The layer model I use across projects: a React interface, logic in an API or Supabase, data in PostgreSQL and continuous deploys from GitHub."
  ),
};

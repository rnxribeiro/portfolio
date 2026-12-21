// ──────────────────────────────────────────────────────────────
// RNX · SEO — título (aba do navegador / Google) e descrição da página (o site tem uma página só, mais a 404).
// Mantenha os títulos curtos (até ~60 caracteres) e as descrições entre ~120 e 160 caracteres.
// ──────────────────────────────────────────────────────────────
import { bi } from "../i18n/bi.js";

export const seo = {
  home: {
    title: bi("Renan Ribeiro — Desenvolvedor de Software", "Renan Ribeiro — Software Developer"),
    description: bi(
      "Portfólio de Renan Ribeiro, desenvolvedor de software. Projetos com React, TypeScript, Node.js e PostgreSQL, trajetória e contato.",
      "Portfolio of Renan Ribeiro, software developer. Projects with React, TypeScript, Node.js and PostgreSQL, experience and contact."
    ),
  },
  notFound: {
    title: bi("Página não encontrada — Renan Ribeiro", "Page not found — Renan Ribeiro"),
    description: bi("Esta página não existe ou mudou de endereço.", "This page doesn't exist or has moved."),
  },
};

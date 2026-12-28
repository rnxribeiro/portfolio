// ──────────────────────────────────────────────────────────────
// RNX · informações pessoais e textos principais
// Textos bilíngues: bi("português", "english"). Edite aqui — sem mexer nos componentes.
// Campos com "TODO" são placeholders que aguardam seu conteúdo real.
// ──────────────────────────────────────────────────────────────
import { bi } from "../i18n/bi.js";
import portrait from "../assets/images/renan-portrait.webp";

export const site = {
  brand: "RNX",
  name: "Renan Ribeiro",
  handle: "RENAN.RIBEIRO",
  year: 2026,

  // Tela de carregamento antiga (desligada: o "Bem-vindo!" agora acontece dentro do hero, em Hero.jsx).
  // enabled: false desliga | minMs: tempo mínimo na tela | maxMs: limite caso o carregamento demore
  // excludePaths: rotas que não mostram a tela
  splash: { enabled: true, minMs: 2600, maxMs: 4500, excludePaths: [] },

  // Currículo em PDF: coloque o arquivo em /public (ex.: "/curriculo-renan.pdf") e preencha aqui.
  // Enquanto estiver vazio, o botão "Ver currículo" do hero fica inativo.
  cv: { "pt-BR": "/curriculo-renan-ribeiro.pdf", "en-US": "/resume-renan-ribeiro.pdf" }, // um PDF por idioma

  hero: {
    // Identificador pequeno acima do título (monospace)
    label: "Software Engineering",
    // Título. Marcações: [texto] = dourado · *texto* = dourado · ~texto~ = cinza · \n = quebra de linha
    headline: bi("Engenharia que transforma\nideias em ~experiências digitais.~", "Engineering ideas\ninto ~digital experiences.~"),
    sub: bi(
      "Construo software bem pensado, sistemas escaláveis e experiências digitais com precisão, criatividade e propósito.",
      "Building thoughtful software, scalable systems and digital experiences with precision, creativity and purpose."
    ),
    // Linha "Agora" (situação atual, real) mostrada no painel técnico do hero
    now: bi("Estagiando no SESI · cursando TI na UNIVESP", "Interning at SESI · studying IT at UNIVESP"),
    role: bi("Desenvolvedor de Software Jr.", "Jr. Software Developer"),
    // Linha abaixo do nome no hero; o "&" aparece em vermelho.
    roleLine: bi("Desenvolvedor de Software & Estudante de TI", "Software Developer & IT Student"),
    tagline: bi(
      "Curto pegar uma ideia solta e transformar em algo que funciona de verdade.",
      "I like taking a loose idea and turning it into something that actually works."
    ),
  },

  // Ano previsto de conclusão da graduação (mesmo período de src/data/experience.js), mostrado na barra de números.
  graduation: { year: 2027, label: bi("Conclusão em TI · UNIVESP", "IT degree · UNIVESP") },

  // Princípios de engenharia (seção "Sistemas & arquitetura" da Home). tags = tecnologias de cada camada.
  services: [
    { icon: "app", tags: ["React", "TypeScript", "Next.js", "Tailwind CSS"], title: bi("Aplicações web", "Web apps"), text: bi("Interfaces rápidas e caprichadas com React e TypeScript, do layout ao deploy.", "Fast, polished interfaces with React and TypeScript, from layout to deploy.") },
    { icon: "plug", tags: ["Node.js", "APIs REST", bi("Integrações", "Integrations")], title: bi("APIs e integrações", "APIs & integrations"), text: bi("Sistemas conversando entre si com Node.js e APIs REST.", "Systems talking to each other with Node.js and REST APIs.") },
    { icon: "database", tags: ["PostgreSQL", "Supabase", bi("Modelagem de dados", "Data modeling")], title: bi("Dados e arquitetura", "Data & architecture"), text: bi("Banco de dados bem modelado com PostgreSQL, pensando na estrutura antes do código.", "Well-modeled databases with PostgreSQL, thinking about structure before code.") },
  ],

  // Foto do card "Sobre mim" (Home) e da página Sobre. Troque a imagem em src/assets/images/renan-portrait.webp.
  portrait: { src: portrait, place: bi("São Paulo, Brasil", "São Paulo, Brazil") },

  // Metadados curtos (prévia do About na Home e página About).
  facts: [
    { id: "location", label: bi("Localização", "Location"), value: bi("São Paulo, Brasil", "São Paulo, Brazil") },
    { id: "studying", label: bi("Cursando", "Studying"), value: bi("Tecnologia da Informação", "Information Technology") },
    { id: "focus", label: bi("Foco", "Focus"), value: bi("Engenharia de Software", "Software Engineering") },
  ],

  about: {
    preview: bi(
      "Estudo Tecnologia da Informação e passo boa parte do tempo construindo coisas: apps, integrações e projetos pessoais. Gosto de testar ferramentas novas, entender como os sistemas funcionam por dentro e transformar ideia em produto.",
      "I study Information Technology and spend a good part of my time building things: apps, integrations and side projects. I like trying new tools, understanding how systems work under the hood and turning ideas into products."
    ),
    intro: bi(
      "Sou dev, estudante de TI na UNIVESP e estagiário no SESI. Gosto de entender como as coisas funcionam por dentro, testar ferramentas novas e transformar ideia solta em projeto de verdade, de preferência com uma interface caprichada.",
      "I'm a dev, an IT student at UNIVESP and an intern at SESI. I like understanding how things work under the hood, trying new tools and turning loose ideas into real projects, ideally with a polished interface."
    ),
    // Seções da página /about (textos de "Sobre").
    sections: [
      { title: bi("Trajetória", "Background"), text: bi(
        "Minha jornada na tecnologia começou pela curiosidade em entender como sistemas e aplicações funcionam. Desde então, venho desenvolvendo projetos próprios e adquirindo experiência prática em desenvolvimento de software.",
        "My journey in technology began with a curiosity to understand how systems and applications work. Since then, I have been developing my own projects and gaining practical experience in software development.") },
      // "\n" separa parágrafos dentro de um mesmo texto.
      { title: bi("Conhecimentos", "Knowledge"), text: bi(
        "Desenvolvimento web, lógica de programação, bancos de dados, integração de APIs e design de interfaces. Interesse contínuo em arquitetura de software e boas práticas de desenvolvimento.",
        "Web development, programming logic, databases, API integration, and interface design. Ongoing interest in software architecture and development best practices.") },
      { title: bi("Foco atual", "Current focus"), text: bi(
        "Aprofundando conhecimentos em JavaScript, TypeScript, React, Node.js e PostgreSQL, aplicando essas tecnologias na construção de aplicações e projetos práticos.",
        "Deepening knowledge of JavaScript, TypeScript, React, Node.js, and PostgreSQL, and applying these technologies to build applications and practical projects.") },
      { title: bi("Objetivos", "Goals"), text: bi(
        "Evoluir como desenvolvedor de software, contribuir com equipes de tecnologia e participar da construção de soluções eficientes, escaláveis e relevantes.",
        "To evolve as a software developer, contribute to technology teams, and participate in building efficient, scalable, and meaningful solutions.") },
    ],
  },

  contact: {
    email: "rnxribeiro@gmail.com",
    headline: bi("Vamos conversar.", "Let's talk."),
    // Título do convite de contato (fim da Home e da página Sobre). Mesmas marcações do hero.
    cta: bi("Vamos construir algo\n[notável.]", "Let's build something\n[remarkable.]"),
    text: bi("Projeto, vaga, colaboração ou só um papo: me chama que eu respondo.", "A project, a job, a collab or just a chat: drop me a line and I'll reply."),
    subject: bi("Contato pelo site RNX", "Message from the RNX site"),
  },

  github: { username: "rnxribeiro" },
};

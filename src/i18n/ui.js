// ──────────────────────────────────────────────────────────────
// RNX · textos da interface em dois idiomas.
// Para traduzir/ajustar algo, edite aqui. Textos de conteúdo (projetos, about…)
// ficam nos arquivos de src/data/ usando bi("pt", "en").
// ──────────────────────────────────────────────────────────────

export const ui = {
  "pt-BR": {
    "nav.home": "Início", "nav.about": "Sobre", "nav.projects": "Projetos",     "nav.github": "GitHub", "nav.contact": "Contato",

    "a11y.skip": "Pular para o conteúdo", "a11y.brand": "RNX — página inicial", "a11y.mainNav": "Principal",
    "theme.toDark": "Ativar tema escuro", "theme.toLight": "Ativar tema claro",
    "a11y.openMenu": "Abrir menu", "a11y.closeMenu": "Fechar menu", "a11y.mobileNav": "Menu mobile",
    "a11y.external": "Links externos", "a11y.toLight": "Mudar para o modo claro", "a11y.toDark": "Mudar para o modo escuro",
    "a11y.langGroup": "Idioma", "a11y.langPt": "Português (Brasil)", "a11y.langEn": "English (US)",

    "common.soon": "em breve", "common.comingSoon": "Em breve", "common.learnMore": "Saiba mais",
    "common.sendMessage": "Enviar mensagem", "common.backToTop": "Voltar ao topo", "common.email": "E-mail",
    "common.items": "{n} itens", "common.item": "{n} item", "common.all": "Todos",

    "footer.role": "Desenvolvedor · Criador · Estudante", "footer.built": "Feito com React.",

    "hero.photoEmpty": "Espaço reservado para sua foto",
    "hero.viewProjects": "Ver projetos", "hero.viewCv": "Ver currículo",
    "hero.contact": "Contato", "hero.scroll": "Role para explorar", "hero.portfolio": "Portfólio", "hero.findMe": "Me encontre em",
    "home.projectsCount": "Projeto {n} de {total}", "home.toolsTitle": "Ferramentas",

        "home.projectsSub": "Alguns projetos que já construí.", "home.viewAllProjects": "Ver todos os projetos",
    "home.githubMore": "Ver atividade completa",

    "projects.title": "Projetos selecionados", "projects.sub": "Apps, ferramentas e experimentos que fiz pelo caminho.",
    "projects.filter": "Filtrar projetos por categoria", "projects.list": "Lista de projetos",
    "card.stack": "Tecnologias", "card.shot": "Captura de tela do projeto {name}",
    "card.code": "Código de {name} no GitHub", "card.view": "Ver {name} online", "card.demo": "Demo", "card.codeLabel": "Código",

    "about.title": "Sobre", "about.summary": "Resumo", "about.details": "Detalhes",
    "about.headline": "Prazer, sou o Renan.", "about.moreTitle": "Um pouco mais sobre mim.",
    "about.nextTitle": "Bora ver o que eu construo?", "about.nextText": "Veja meus projetos ou mande uma mensagem.",

    "gh.sub": "Construindo em público.", "gh.activity": "Atividade",
    "gh.repos": "Repositórios", "gh.years": "Anos no GitHub", "gh.events": "Eventos públicos (90 dias)", "gh.followers": "Seguidores",
    "gh.gridLabel": "Mapa de atividade pública recente no GitHub",
    "gh.error": "API do GitHub indisponível agora — exibindo estrutura sem dados.",
    "gh.note": "Atividade pública recente (a API aberta cobre cerca de 90 dias).",
    "gh.less": "Menos", "gh.more": "Mais", "gh.featured": "Repositórios em destaque", "gh.viewOn": "Ver no GitHub",

    "nav.talk": "Bora conversar", "hero.chat": "Bora conversar", "hero.cv": "Ver currículo", "nav.cv": "Currículo",
    "home.aboutTag": "Sobre mim", "home.aboutTitle": "Curiosidade técnica, construída com [método].", "home.whoIs": "Quem é o [Renan Ribeiro]?", "hero.stack": "Stack do dia a dia", "hero.stackSub": "Ferramentas que uso para construir", "hero.follow": "Me siga em", "home.allServices": "Ver projetos",
    "home.servicesTag": "O que eu faço", "home.servicesTitle": "Como eu transformo [ideias em produto]", "home.servicesSub": "Um pouco de cada camada, com carinho em todas.",
    "home.projectsTag": "Projetos", "home.projectsTitle": "Coisas que eu *construí*.",
    "home.expTag": "Trajetória", "home.expHeading": "Por onde eu *passei*.",
    "home.ghTag": "GitHub", "home.ghTitle": "Construindo em *público*.",
    "cta.tag": "Contato",
    "stack.caption": "Uso no dia a dia",
    "about.tag": "Sobre", "about.headlineRich": "Prazer, sou o *Renan*.", "about.moreRich": "Como eu penso e [construo].",
    "about.toolsTag": "Stack", "about.toolsRich": "Ferramentas do *dia a dia*.",
    "projects.rich": "Coisas que eu *construí*.", "exp.rich": "Por onde eu *passei*.", "gh.rich": "Construindo em *público*.",
    "contact.rich": "Bora *conversar*?", "contact.or": "ou me encontre por aí",
    "footer.tagline": "Engenharia de software em São Paulo. Interfaces, sistemas e produtos digitais.", "footer.pages": "Seções", "nav.systems": "Sistemas", "footer.social": "Redes", "footer.more": "Mais", "footer.rights": "Feito com café.",
    "nav.stack": "Stack", "hero.explore": "Explorar projetos", "hero.aboutMe": "Sobre mim",
    "works.title": "Meus projetos", "works.sub": "Projetos reais, do problema à interface.", "works.view": "Ver projeto", "works.preview": "Tela do projeto", "works.prev": "Projeto anterior", "works.next": "Próximo projeto", "services.layer": "Camada", "common.of": "de", "nav.services": "Serviços", "journey.title": "Minha trajetória", "journey.sub": "Como tudo ~começou.~", "journey.where": "Onde estudo e trabalho", "tools.title": "Ferramentas que uso", "tools.sub": "E onde cada uma aparece.", "tools.inProjects": "Nos projetos", "tools.daily": "Faz parte do meu dia a dia de estudos e desenvolvimento.", "contact.kicker": "Vamos trabalhar juntos", "contact.title": "Traga o problema.\n~Eu trago o produto.~", "contact.bubble": "Oi! Me conta sua ideia, vaga ou projeto. Eu respondo por e-mail.", "contact.msgLabel": "Escreva sua mensagem", "contact.send": "Enviar por e-mail", "contact.demo": "Oi Renan! Tenho um projeto e queria conversar com você.", "footer.sign": "Projetado e construído por mim, ~do primeiro esboço ao produto no ar.~", "footer.menu": "Menu", "footer.contact": "Contato", "splash.welcome": "Bem-vindo!", "hero.scroll": "Role", "facts.projects": "Projetos no portfólio", "facts.tools": "Ferramentas no dia a dia", "facts.time": "Hora em São Paulo", "home.servicesLabel": "O que eu faço", "contact.channels": "Ou me encontre por aí", "hero.hello": "Prazer, sou o Renan.", "hero.stackStrip": "Tecnologias que uso", "hero.rulerNow": "Agora", "hero.rulerBase": "Base", "hero.rulerTime": "Hora local", "hero.rulerRole": "Função",
    "card.localBuild": "build local", "card.live": "Ver projeto", "card.inProgress": "Em desenvolvimento",
    "home.worksHint": "role para o lado", "home.worksLabel": "Trabalhos selecionados", "home.worksTitle": "Estudos de engenharia, construídos como [produtos].", "home.worksSub": "Projetos reais, do problema à interface — cada um com a sua stack e as suas decisões.",
    "home.stackLabel": "Arsenal técnico", "home.stackTitle": "As ferramentas com que eu [construo].", "home.stackSub": "O que uso no dia a dia, organizado por camada. Sem porcentagens: o que conta é o que já foi para produção.",
    "home.activity": "Atividade pública no GitHub",
    "home.systemsLabel": "Sistemas & arquitetura", "home.systemsTitle": "Pensando em sistemas, não só em [telas].", "home.systemsSub": "As camadas em que eu trabalho, da interface ao banco de dados — sempre pensando em como as peças se conectam.",
    "home.aboutLabel": "Sobre",
    "contact.online": "Me encontre online",
    "nav.experience": "Trajetória",
    "home.expLabel": "Trajetória", "home.expTitle": "Trajetória", "home.expSub": "Trabalho, estudo e o que aprendi em cada um.", "home.expMore": "Ver trajetória completa",
    "contact.dropHint": "Pegue, arraste e arremesse as etiquetas", "contact.copy": "Copiar e-mail", "contact.copied": "Copiado!", "contact.profile": "Ver perfil", "contact.write": "Escrever", "contact.send": "Mandar e-mail",
    "splash.loading": "Carregando", "cursor.view": "ver", "splash.compiling": "compilando componentes…", "splash.ready": "pronto — abrindo o portfólio", "splash.skip": "clique ou aperte qualquer tecla para pular", "links.external": "(abre em nova aba)", "links.avatarAlt": "Avatar de Renan Ribeiro",
  },

  "en-US": {
    "nav.home": "Home", "nav.about": "About", "nav.projects": "Projects",
    "nav.github": "GitHub", "nav.contact": "Contact",

    "a11y.skip": "Skip to content", "a11y.brand": "RNX — home page", "a11y.mainNav": "Main",
    "theme.toDark": "Switch to dark theme", "theme.toLight": "Switch to light theme",
    "a11y.openMenu": "Open menu", "a11y.closeMenu": "Close menu", "a11y.mobileNav": "Mobile menu",
    "a11y.external": "External links", "a11y.toLight": "Switch to light mode", "a11y.toDark": "Switch to dark mode",
    "a11y.langGroup": "Language", "a11y.langPt": "Português (Brasil)", "a11y.langEn": "English (US)",

    "common.soon": "coming soon", "common.comingSoon": "Coming soon", "common.learnMore": "Learn more",
    "common.sendMessage": "Send message", "common.backToTop": "Back to top", "common.email": "Email",
    "common.items": "{n} items", "common.item": "{n} item", "common.all": "All",

    "footer.role": "Developer · Creator · Student", "footer.built": "Built with React.",

    "hero.photoEmpty": "Space reserved for your photo",
    "hero.viewProjects": "View projects", "hero.viewCv": "View résumé",
    "hero.contact": "Contact", "hero.scroll": "Scroll to explore", "hero.portfolio": "Portfolio", "hero.findMe": "Find me on",
    "home.projectsCount": "Project {n} of {total}", "home.toolsTitle": "Tools",

        "home.projectsSub": "A few projects I've built.", "home.viewAllProjects": "View all projects",
    "home.githubMore": "See full activity",

    "projects.title": "Selected Projects", "projects.sub": "Apps, tools and experiments I've made along the way.",
    "projects.filter": "Filter projects by category", "projects.list": "Project list",
    "card.stack": "Technologies", "card.shot": "Screenshot of the {name} project",
    "card.code": "{name} source code on GitHub", "card.view": "View {name} online", "card.demo": "Demo", "card.codeLabel": "Code",

    "about.title": "About", "about.summary": "Summary", "about.details": "Details",
    "about.headline": "Nice to meet you, I'm Renan.", "about.moreTitle": "A little more about me.",
    "about.nextTitle": "Want to see what I build?", "about.nextText": "Check out my projects or send me a message.",

    "gh.sub": "Building in public.", "gh.activity": "Activity",
    "gh.repos": "Repositories", "gh.years": "Years on GitHub", "gh.events": "Public events (90 days)", "gh.followers": "Followers",
    "gh.gridLabel": "Recent public activity map on GitHub",
    "gh.error": "GitHub API unavailable right now — showing the structure without data.",
    "gh.note": "Recent public activity (the open API covers about 90 days).",
    "gh.less": "Less", "gh.more": "More", "gh.featured": "Featured repositories", "gh.viewOn": "View on GitHub",

    "nav.talk": "Let's talk", "hero.chat": "Let's talk", "hero.cv": "View résumé", "nav.cv": "Résumé",
    "home.aboutTag": "About me", "home.aboutTitle": "Technical curiosity, built with [method].", "home.whoIs": "Who is [Renan Ribeiro]?", "hero.stack": "Everyday stack", "hero.stackSub": "Tools I build with", "hero.follow": "Follow me on", "home.allServices": "View projects",
    "home.servicesTag": "What I do", "home.servicesTitle": "How I turn [ideas into products]", "home.servicesSub": "A bit of every layer, with care in all of them.",
    "home.projectsTag": "Projects", "home.projectsTitle": "Things I've *built*.",
    "home.expTag": "Experience", "home.expHeading": "Where I've *been*.",
    "home.ghTag": "GitHub", "home.ghTitle": "Building in *public*.",
    "cta.tag": "Contact",
    "stack.caption": "Everyday tool",
    "about.tag": "About", "about.headlineRich": "Nice to meet you, I'm *Renan*.", "about.moreRich": "How I think and [build].",
    "about.toolsTag": "Stack", "about.toolsRich": "Everyday *tools*.",
    "projects.rich": "Things I've *built*.", "exp.rich": "Where I've *been*.", "gh.rich": "Building in *public*.",
    "contact.rich": "Let's *talk*?", "contact.or": "or find me around",
    "footer.tagline": "Software engineering from São Paulo. Interfaces, systems and digital products.", "footer.pages": "Sections", "nav.systems": "Systems", "footer.social": "Social", "footer.more": "More", "footer.rights": "Made with coffee.",
    "nav.stack": "Stack", "hero.explore": "Explore projects", "hero.aboutMe": "About me",
    "works.title": "My work", "works.sub": "Real projects, from problem to interface.", "works.view": "View project", "works.preview": "Screen of", "works.prev": "Previous project", "works.next": "Next project", "services.layer": "Layer", "common.of": "of", "nav.services": "Services", "journey.title": "My journey", "journey.sub": "How it all ~started.~", "journey.where": "Where I study and work", "tools.title": "Tools I use", "tools.sub": "And where each one shows up.", "tools.inProjects": "In the projects", "tools.daily": "Part of my everyday studying and building.", "contact.kicker": "Let's work together", "contact.title": "Bring the problem.\n~I'll bring the product.~", "contact.bubble": "Hi! Tell me about your idea, role or project. I reply by email.", "contact.msgLabel": "Write your message", "contact.send": "Send by email", "contact.demo": "Hi Renan! I have a project and would love to talk.", "footer.sign": "Designed and built by me, ~from first sketch to live product.~", "footer.menu": "Menu", "footer.contact": "Contact", "splash.welcome": "Welcome!", "hero.scroll": "Scroll", "facts.projects": "Projects in the portfolio", "facts.tools": "Everyday tools", "facts.time": "Time in São Paulo", "home.servicesLabel": "What I do", "contact.channels": "Or find me around", "hero.hello": "Hi, I'm Renan.", "hero.stackStrip": "Technologies I use", "hero.rulerNow": "Now", "hero.rulerBase": "Base", "hero.rulerTime": "Local time", "hero.rulerRole": "Role",
    "card.localBuild": "local build", "card.live": "View project", "card.inProgress": "In development",
    "home.worksHint": "scroll sideways", "home.worksLabel": "Selected works", "home.worksTitle": "Engineering studies, built as [products].", "home.worksSub": "Real projects, from problem to interface — each with its own stack and decisions.",
    "home.stackLabel": "Technical arsenal", "home.stackTitle": "The tools I [build] with.", "home.stackSub": "What I use every day, organized by layer. No percentages: what counts is what has shipped.",
    "home.activity": "Public activity on GitHub",
    "home.systemsLabel": "Systems & architecture", "home.systemsTitle": "Thinking in systems, not just [screens].", "home.systemsSub": "The layers I work on, from interface to database — always thinking about how the pieces connect.",
    "home.aboutLabel": "About",
    "contact.online": "Find me online",
    "nav.experience": "Journey",
    "home.expLabel": "Experience", "home.expTitle": "Experience", "home.expSub": "Work, study and what I learned from each.", "home.expMore": "See full experience",
    "contact.dropHint": "Grab, drag and toss the tags", "contact.copy": "Copy email", "contact.copied": "Copied!", "contact.profile": "View profile", "contact.write": "Write", "contact.send": "Send an email",
    "splash.loading": "Loading", "cursor.view": "view", "splash.compiling": "compiling components…", "splash.ready": "ready — opening the portfolio", "splash.skip": "click or press any key to skip", "links.external": "(opens in a new tab)", "links.avatarAlt": "Avatar of Renan Ribeiro",
  },
};

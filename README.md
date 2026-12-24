# RNX — personal hub de Renan Ribeiro

React + Vite + React Router. CSS puro com variáveis (design system em `src/styles/index.css`). Sem backend, sem TypeScript.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (pasta dist/)
```

## O que editar (sem mexer em componentes)

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/site.js` | nome, textos do hero, foto, princípios de engenharia (`services`), caminho do currículo (`cv`), textos do About, e-mail e convite de contato |
| `src/data/stack.js` | ferramentas por grupo (Arsenal técnico) |
| `src/data/systems.js` | camadas e conexões do diagrama de arquitetura |
| `src/data/experience.js` | trajetória (período, cargo e local) mostrada na seção Sobre |
| `src/data/projects.js` | projetos, todos exibidos na seção Projetos (`imageInvert` inverte imagens de fundo branco no card) |
| `src/data/socials.js` | redes sociais (`placeholder: true` = link ainda não definido) |
| `src/data/github.js` | usuário e repositórios em destaque |

Procure por `TODO` nos arquivos de dados para ver o que ainda precisa do seu conteúdo real.

## Idioma (pt-BR principal, en-US opcional)
- O site abre em **pt-BR**. O botão `PT | EN` na navbar troca para **en-US** e a escolha fica salva no navegador.
- Textos da interface (menus, botões, rótulos): `src/i18n/ui.js` (um bloco por idioma).
- Textos de conteúdo nos arquivos de `src/data/`: use `bi("português", "english")`. Uma string simples vale para os dois idiomas (nomes de produtos, marcas etc.).
- Para adicionar um terceiro idioma: inclua o código em `LANGS` (`LanguageContext.jsx`), um bloco em `ui.js` e a opção em `LangSwitch.jsx`.

## Uma página só
- O site é uma página única: Hero, Sobre (`#about`), Projetos (`#works`), Stack (`#stack`), Sistemas (`#systems`) e Contato (`#contact`).
- Links para seções usam `SectionLink.jsx`: na Home rolam até a seção (com o scroll suave) e atualizam o `#`; fora dela (página 404) navegam para `/#seção`.
- O link ativo da navbar segue a seção que está na tela.
- Os endereços das antigas páginas (`/about`, `/experience`, `/projects`, `/github`, `/contact`) redirecionam para a seção equivalente: redirect permanente no `vercel.json` e, no próprio app, rotas com `<Navigate>`.

## Visual
- Direção: noir técnico — grafite profundo, tipografia precisa, linhas finas e luz controlada. Só tema escuro.
- Paleta (tokens no começo de `src/styles/index.css`): fundo `#08090B`, fundo secundário `#101216`, superfícies `#171A20`, texto `#F2F2F2` / `#8A8F98`, linhas `#252830`, dourado discreto `#B7A16A` (assinatura, índices, destaques) e azul frio `#7CA9D8` (detalhes técnicos, fluxo do diagrama, heatmap).
- Fontes: **Outfit** no texto e títulos, **Instrument Serif** (itálico) nos destaques dos títulos, **IBM Plex Mono** em rótulos técnicos, índices e metadados.
- Home, em ordem:
  1. Hero (`Hero.jsx`): rótulo `RNX / SOFTWARE ENGINEERING`, título, texto, dois botões e o núcleo geométrico em canvas 2D (`CoreVisual.jsx`, sem Three.js; pausa fora da tela e fica estático com "reduzir movimento"). Embaixo, uma régua com dados reais (agora, base, hora local de São Paulo, função).
  2. Trabalhos selecionados (`Works.jsx` + `ProjectCard.jsx`): o primeiro projeto em destaque e os demais em par assimétrico, cada preview numa "janela" com o domínio real.
  3. Arsenal técnico (`Arsenal.jsx`, dados em `stack.js`): ícones monocromáticos, sem níveis ou porcentagens; abaixo, a atividade pública no GitHub.
  4. Sistemas & arquitetura (`Systems.jsx`, dados em `src/data/systems.js`): diagrama SVG das camadas usadas nos projetos (no celular vira lista) e os princípios de `site.services`.
  5. Sobre (retrato, texto, trajetória resumida) e Contato (`ContactSection.jsx`).
- Cabeçalhos de seção: `SectionHead.jsx` (índice, rótulo em mono, título, subtítulo e ação opcional).
- Microinterações: progresso de leitura na navbar, luz sutil seguindo o cursor (`Spotlight.jsx`, só com mouse), brilho no preview dos projetos, reveal ao rolar.
- Textos do hero em `site.hero` (`label`, `headline`, `sub`, `now`, `role`).

### Títulos com marcações
Títulos aceitam marcações leves (componente `src/components/Rich.jsx`), em `src/data/` e `src/i18n/ui.js`:
- `[texto]` → palavra-chave com sublinhado fino dourado
- `*texto*` → palavra em dourado
- `~texto~` → tom cinza (segunda metade de um título em dois tons)
- `\n` → quebra de linha

## Contato
- No fim da página fica `ContactSection.jsx`: título de `site.contact.cta`, o e-mail em destaque (abre o app de e-mail) com botão de copiar e as redes reais em linhas. O e-mail vem de `site.contact.email`; os links, de `src/data/socials.js`.

## Tela de carregamento
- Ao abrir o site aparece uma tela curta ("RNX" e uma barra fina dourada) que some com um fade quando as fontes e imagens terminam de carregar, depois de no mínimo ~0,65s. Não aparece de novo ao trocar de página, nem para quem ativou "reduzir movimento" no sistema.
- Configuração em `site.splash` (`src/data/site.js`): `enabled`, `minMs`, `maxMs` e `excludePaths`. O componente é `src/components/Splash.jsx`.

## Animações
- O componente `src/components/Reveal.jsx` faz o conteúdo aparecer (sobe 18px com fade) quando entra na tela.
- O topo de cada página entra em sequência com a classe `.intro` + `style={{ "--d": "200ms" }}`.
- A duração e a curva ficam em `@keyframes rise` em `src/styles/index.css`.
- Animações de scroll em estilo HUD (`src/components/ScrollFx.jsx` + bloco "HUD · animações de scroll" no CSS): o hero sai com parallax (texto sobe, núcleo recua girando, grade deita), cada seção acende uma varredura de luz na borda, rótulos decodificam (`Decode.jsx`), títulos sobem linha a linha, previews dos projetos são revelados por uma linha de varredura com mira nos cantos, módulos do arsenal "ligam" em sequência, o diagrama desenha as conexões antes do fluxo e o retrato é revelado com os cantos travando.
- Scroll suave com inércia (Lenis, `src/lib/smoothScroll.js`): só com mouse/trackpad; no toque a rolagem é nativa. A "lentidão" se ajusta em `lerp` (menor = mais macio). Áreas com rolagem própria levam `data-lenis-prevent`.
- Parallax: qualquer elemento com `data-parallax` recebe `--sp` (-1…1) conforme a posição na tela.
- Na Home, em telas largas, uma leitura lateral (`ScrollHud.jsx`) mostra a porcentagem rolada e a seção atual.
- Com "reduzir movimento" ativo no sistema (ou sem JavaScript), nada disso roda e o conteúdo aparece direto.

## Imagens
- A foto (`src/assets/images/renan-portrait.webp`, em `site.portrait`) aparece em preto e branco, com marcas de canto, na seção Sobre.

Coloque os arquivos em `src/assets/{images,projects}`, importe no arquivo de dados
(`import shot from "../assets/projects/meu-projeto.webp"`) e use no campo `image`. Sem imagem, o card mostra um placeholder.

## GitHub
Usa a API pública (sem token): `/users`, `/repos` e `/events/public` (cerca de 90 dias de atividade).
O calendário oficial de contribuições exige token, por isso o grid mostra atividade pública recente.
Há cache de 30 min e fallback se a API falhar.

## Deploy
Como usa React Router, configure o host para redirecionar todas as rotas para `index.html`
(Vercel e Netlify fazem isso com um rewrite de SPA).

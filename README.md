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
| `src/data/site.js` | nome, selo e título do hero, tagline, foto, "O que eu faço" (`services`), caminho do currículo (`cv`), textos do About, e-mail e convite de contato |
| `src/data/stack.js` | ferramentas por grupo (página Sobre) e `strip`: os logos da faixa abaixo do hero |
| `src/data/experience.js` | "Trajetória" em cards. A Home mostra a versão resumida (`highlights`, com ✓) e a página `/experience` mostra a completa (`details`). Cada item tem `location` e aceita `tags` |
| `src/data/projects.js` | projetos (`featured` → Home; `imageInvert` inverte imagens de fundo branco no card) |
| `src/data/socials.js` | redes sociais (`placeholder: true` = link ainda não definido) |
| `src/data/github.js` | usuário e repositórios em destaque |

Procure por `TODO` nos arquivos de dados para ver o que ainda precisa do seu conteúdo real.

## Idioma (pt-BR principal, en-US opcional)
- O site abre em **pt-BR**. O botão `PT | EN` na navbar troca para **en-US** e a escolha fica salva no navegador.
- Textos da interface (menus, botões, rótulos): `src/i18n/ui.js` (um bloco por idioma).
- Textos de conteúdo nos arquivos de `src/data/`: use `bi("português", "english")`. Uma string simples vale para os dois idiomas (nomes de produtos, marcas etc.).
- Para adicionar um terceiro idioma: inclua o código em `LANGS` (`LanguageContext.jsx`), um bloco em `ui.js` e a opção em `LangSwitch.jsx`.

## Visual
- Layout: navbar em pílula escura; hero com o selo "Agora", o título com o nome em destaque, o retrato recortado (`src/assets/images/renan-cutout.webp`) sobre um semicírculo, redes e stack à esquerda, frase e tecnologias à direita, botões sobre a base da foto e um selo circular que gira; faixa escura em loop (`Marquee.jsx`); "O que eu faço" em acordeão (`Services.jsx`); "Sobre mim" numa faixa escura; projetos, trajetória, GitHub, convite de contato e rodapé em card.
- Cores: preto, cinza e branco, com um único destaque âmbar (`--accent` para preenchimentos e `--accent-ink` para texto). Tokens no começo de `src/styles/index.css`.
- Fontes: **Sora** nos títulos e **Inter** no texto.
- Textos do hero em `site.hero` (`badge`, `headline`, `role`, `tagline`, `tags` — as com `*` ficam em destaque — e `ring`); serviços em `site.services` (com `tags`); palavras da faixa em loop em `stack.strip`.

### Títulos com marcações
Títulos aceitam marcações leves (componente `src/components/Rich.jsx`), em `src/data/` e `src/i18n/ui.js`:
- `[texto]` → destaque na cor âmbar, com faíscas desenhadas no canto
- `*texto*` → palavra na cor de destaque
- `~texto~` → tom cinza
- `\n` → quebra de linha

## Tema (claro é o padrão, escuro opcional)
- O tema **claro** é o padrão. O botão de lua/sol alterna para o **escuro** e salva a escolha no navegador (chave `rnx:theme-v2`).
- A troca usa uma transição suave (View Transitions API, com fallback de cores); com `prefers-reduced-motion`, ela é instantânea.
- Cores ficam em variáveis CSS: `:root` (claro) e `:root[data-theme="dark"]` (escuro) no começo de `src/styles/index.css`. O atributo `data-theme` vem de um script em `index.html`, que roda antes do React para evitar "flash".

## Contato
- No fim da Home e da página Sobre há um convite (`ContactCTA`) com o título de `site.contact.cta`.
- Os botões (`ContactCard`): **Mandar e-mail** (abre o app de e-mail), **Copiar e-mail**, LinkedIn e GitHub. A página `/contact` mostra também o endereço em destaque e todas as redes. O e-mail vem de `site.contact.email`; os links, de `src/data/socials.js`.

## Tela de carregamento
- Ao abrir o site aparece uma tela simples ("rnx." e uma barra fina) que some com um fade quando as fontes e imagens terminam de carregar, depois de no mínimo ~1s. Não aparece de novo ao trocar de página, nem para quem ativou "reduzir movimento" no sistema.
- Configuração em `site.splash` (`src/data/site.js`): `enabled`, `minMs`, `maxMs` e `excludePaths`. O componente é `src/components/Splash.jsx`.

## Animações
- O componente `src/components/Reveal.jsx` faz o conteúdo aparecer (sobe 16px saindo de um leve desfoque) quando entra na tela.
- O topo de cada página entra em sequência com a classe `.intro` + `style={{ "--d": "200ms" }}`.
- A duração e a curva ficam em `@keyframes rise` em `src/styles/index.css`.
- Com "reduzir movimento" ativo no sistema, o conteúdo aparece direto, sem animação.

## Imagens
- O avatar em traço do hero (`src/assets/images/renan-avatar.webp`) aparece num círculo branco com o adesivo do nome, igual nos temas claro e escuro.
- A foto (`src/assets/images/renan-portrait.webp`, em `site.portrait`) aparece no card "Sobre mim" da Home e na página Sobre.

Coloque os arquivos em `src/assets/{images,projects}`, importe no arquivo de dados
(`import shot from "../assets/projects/meu-projeto.webp"`) e use no campo `image`. Sem imagem, o card mostra um placeholder.

## GitHub
Usa a API pública (sem token): `/users`, `/repos` e `/events/public` (cerca de 90 dias de atividade).
O calendário oficial de contribuições exige token, por isso o grid mostra atividade pública recente.
Há cache de 30 min e fallback se a API falhar.

## Deploy
Como usa React Router, configure o host para redirecionar todas as rotas para `index.html`
(Vercel e Netlify fazem isso com um rewrite de SPA).

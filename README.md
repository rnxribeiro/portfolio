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
- O site é uma página única: Hero, Sobre (`#about`), Projetos (`#works`), Stack (`#stack`), Trajetória (`#journey`), GitHub (`#github`) e Contato (`#contact`).
- Links para seções usam `SectionLink.jsx`: na Home levam à seção (no computador, trocando de tela) e atualizam o `#`; fora dela (página 404) navegam para `/#seção`.
- O link ativo da navbar segue a seção que está na tela.
- Os endereços das antigas páginas (`/about`, `/experience`, `/projects`, `/github`, `/contact`) redirecionam para a seção equivalente: redirect permanente no `vercel.json` e, no próprio app, rotas com `<Navigate>`.

## Visual
- Temas claro e escuro (botão na navbar, `ThemeToggle.jsx`; salvo no navegador, e na primeira visita segue o sistema).
- Direção: clara e minimalista — fundo off-white com grade fina, sans pesada e compacta, preto nas ações e vermelho de assinatura.
- Paleta (tokens no começo de `src/styles/index.css`): fundo `#F3F2EF`, cards `#FFFFFF`, texto `#131313` / `#55534F`, vermelho `#C8102E` (textos e botões) e `#E3262F` (linha e detalhes).
- Fontes: **Outfit** em tudo e **IBM Plex Mono** nos rótulos pequenos.
- Site em telas (`Deck.jsx`): no computador, cada seção `[data-slide]` ocupa a tela inteira e a rolagem (mouse, trackpad, teclado ou toque) troca de tela: a que sai cresce e desfoca, a que entra assenta saindo do desfoque. Nada é animado a cada frame de rolagem, por isso não trava. No celular, em janelas baixas ou com "reduzir movimento", vira uma página normal com rolagem.
- Linha vermelha (`Line.jsx`): cada tela tem o seu traçado, desenhado quando ela entra.
- Home, em ordem:
  1. Hero (`Hero.jsx`): nome grande, função (`site.hero.roleLine`, com o "&" em vermelho) e dois botões.
  2. Sobre (`#about`): foto, texto digitado e currículo.
  3. Meus projetos (`Works.jsx`): seção em etapas (`useSteps.js`); no modo telas a rolagem passa projeto a projeto antes da próxima seção; a lista também funciona como abas.
  4. Ferramentas que uso (`Tools.jsx`, dados em `stack.js`): ícones por grupo e um card com a ferramenta escolhida e os projetos em que ela aparece.
  5. Trajetória (`#journey`): linha do tempo com onde estudo e trabalho (`experience.js`).
  6. Atividade no GitHub (`#github`).
  7. Contato (`ContactSection.jsx`): canais reais e um card de conversa que abre um e-mail com a mensagem digitada.
  8. Rodapé (`Footer.jsx`) com o nome gigante.

### Títulos com marcações
Títulos aceitam marcações leves (componente `src/components/Rich.jsx`), em `src/data/` e `src/i18n/ui.js`:
- `[texto]` → palavra em vermelho
- `*texto*` → palavra em vermelho
- `~texto~` → trecho em vermelho (segunda linha de títulos)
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
- Animações de entrada (CSS em `index.css`, classe `is-in` da tela): títulos palavra por palavra, texto digitado na trajetória (`Typewriter.jsx`), troca de projeto com desfoque.
- Parallax: qualquer elemento com `data-parallax` recebe `--sp` (-1…1) conforme a posição na tela.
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

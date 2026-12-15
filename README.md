# Portfólio — Maicon Casagranda

Portfólio pessoal para apresentar meus serviços para pequenos negócios, meus projetos e minha formação como desenvolvedor web.

🔗 **Acesse:** [portifolio-maicon-sepia.vercel.app](https://portifolio-maicon-sepia.vercel.app)

![Prévia do portfólio: hero com nome, "Desenvolvedor web", botões "Ver serviços" e "Falar no WhatsApp" e foto à direita, sobre uma grade fina de fundo](docs/preview.png)

## Seções

- **Header** — nome à esquerda, menu que destaca a seção atual durante a rolagem, alternância de tema claro/escuro e menu hambúrguer no celular
- **Hero** — nome, cargo com efeito de digitação, foto à direita (centralizada no celular) e botões para os serviços e o WhatsApp; ao fundo, uma grade fina cujas linhas acendem perto do mouse
- **Sobre** — texto que acende palavra por palavra na rolagem e um cartão de código (`maicon.ts`) com formação, experiência, stack e disponibilidade, que se digita ao aparecer
- **Tecnologias** — grade com 24 logos oficiais em cinza que ganham a cor da marca no hover; no desktop as linhas acendem perto do mouse e no celular uma luz segue a rolagem, acendendo as células
- **Serviços** — sites, atendente virtual com IA, agendamento online e automações, com exemplos reais clicáveis e um diagrama com pulsos de luz
- **Projetos** — projetos principais em destaque, deitados no desktop, e os outros em cards compactos; no celular, uma faixa de arrastar para o lado. Cada um mostra o status (Online) e os links para a versão online e o código
- **Contato** — um card por canal (WhatsApp, e-mail e LinkedIn): o de e-mail abre o Gmail ou copia o endereço; selo de disponível e GitHub e Instagram na barra final

## Destaques técnicos

- **Acessibilidade:** navegação completa por teclado (link para pular ao conteúdo, foco visível e que não fica escondido atrás do menu fixo), textos para leitor de tela, contraste mínimo de 4,5:1 e áreas de toque de 44px
- **Menos movimento:** todas as animações respeitam a opção `prefers-reduced-motion` do sistema; os pulsos do diagrama rodam 3 vezes e param
- **Desempenho:** fontes em `.woff2` com preload das principais no build, imagens com dimensões definidas (as dos projetos em `.webp`) e animações em CSS; os efeitos que seguem a rolagem e o mouse só atualizam variáveis CSS, sem re-renderizar o React
- **Tema claro e escuro:** escolha salva no navegador e aplicada antes da primeira pintura, sem piscar
- **Consistência visual:** cores, raios e botões definidos uma vez no tema do Tailwind e reutilizados em todo o site

## Tecnologias

- React 19 e TypeScript
- Tailwind CSS 4
- React Router
- Vite
- Simple Icons (logos das tecnologias)
- Oxlint (lint)

## Estrutura

```text
src/
├── components/
│   ├── Header/      menu, tema e destaque da seção atual
│   ├── Hero/        apresentação inicial
│   ├── Skills/      Sobre mim, cartão de código e grade de Tecnologias
│   ├── Servicos/    cards de serviços e diagrama de automação
│   ├── Projects/    grade, cards e dados dos projetos
│   ├── Footer/      contato com cards por canal
│   └── ui/          botões, ícones e efeitos compartilhados
├── assets/          fontes, imagens e o logo do Playwright
├── hooks/           efeito de digitação
└── styles/          tema (cores, raios, fontes) e animações
```

## Rodando localmente

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/MaiconCasagrandaDev/portifolio-maicon.git
cd portifolio-maicon
npm install
```

Comandos disponíveis:

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos e build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | Verifica o código com o Oxlint |

## Autor

**Maicon Casagranda**
- GitHub: [@MaiconCasagrandaDev](https://github.com/MaiconCasagrandaDev)
- LinkedIn: [Maicon Casagranda](https://linkedin.com/in/maicon-casagranda-774922303/)

# Portfólio — Maicon Casagranda

Portfólio pessoal para apresentar meus serviços para pequenos negócios, meus projetos e minha formação como desenvolvedor web.

🔗 **Acesse:** [portifolio-maicon-sepia.vercel.app](https://portifolio-maicon-sepia.vercel.app)

![Prévia do portfólio: hero com foto, nome e botões "Ver serviços" e "Falar no WhatsApp"](docs/preview.png)

## Seções

- **Header** — nome à esquerda, menu que destaca a seção atual durante a rolagem, alternância de tema claro/escuro e menu hambúrguer no celular
- **Hero** — foto, nome, cargo com efeito de digitação e botões para os serviços e o WhatsApp, com entrada suave ao carregar
- **Sobre** — apresentação com texto que acende palavra por palavra na rolagem, fatos (formação, experiência, disponibilidade) e tecnologias agrupadas por área com os logos oficiais
- **Serviços** — sites, atendente virtual com IA e automações, com exemplos reais clicáveis, luz que segue o mouse nos cards e um diagrama animado
- **Projetos** — carrossel infinito com contador de posição, status de cada projeto e links para a versão online e o código
- **Contato** — chamada para conversar, botão para copiar o e-mail e lista de contatos

## Destaques técnicos

- **Acessibilidade:** navegação completa por teclado (link para pular ao conteúdo, foco visível, carrossel controlado pelas setas), textos para leitor de tela e áreas de toque de 44px
- **Menos movimento:** todas as animações respeitam a opção `prefers-reduced-motion` do sistema
- **Desempenho:** fontes em `.woff2`, imagens com dimensões definidas (as dos projetos em `.webp`) e animações em CSS; os efeitos que seguem a rolagem e o mouse só atualizam variáveis CSS, sem re-renderizar o React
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
│   ├── Skills/      Sobre mim e Tecnologias
│   ├── Servicos/    cards de serviços e diagrama de automação
│   ├── Projects/    carrossel e dados dos projetos
│   ├── Footer/      contato
│   └── ui/          botões, ícones e efeitos compartilhados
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

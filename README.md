# Portfólio — Teylon Oliveira

Portfólio pessoal desenvolvido em **HTML5, CSS3 e JavaScript puro** (sem dependências de build) apresentando projetos Full Stack, aplicativos nativos iOS, Case Studies técnicos, currículos ATS em Português e Inglês e terminal interativo.

**Acesse online:** [portifolio-teylonkkjk.vercel.app](https://portifolio-teylonkkjk.vercel.app)

---

## O que foi construído

- **Modo Bilíngue (`PT / EN`):** tradução instantânea de toda a página, projetos, Case Studies, trajetória e paleta de comandos salva em `localStorage`.
- **Currículos PDF ATS (`PT-BR` e `EN`):** download direto em 1 clique pelo Hero, seção de Contato, `Ctrl+K` e Mini Terminal (`cv/Teylon-Oliveira-CV-PT.pdf` e `cv/Teylon-Oliveira-CV-EN.pdf`).
- **Destaque Alternável & Mockups Visuais:** troca rápida entre **Vértice Finanças (Full-Stack Web)** e **Ubuntu 26.04 Mobile (OS para iOS)** com prévia visual e decisões de engenharia.
- **Modal de Case Studies:** visão aprofundada (*Problema → Arquitetura → Decisões Técnicas → Resultado*) para **Vértice Finanças**, **Ubuntu 26.04 Mobile** e **NexoFin iOS**.
- **Busca, Filtro por Tags e Categorias:** filtro por categoria (`Todos`, `Mobile & iOS`, `Web & Back-end`, `IA & Automação`), busca textual livre e clique direto em qualquer tag de tecnologia.
- **Mini Terminal Interativo (`>_`):** shell estilizado (`help`, `neofetch`, `ls`, `skills`, `now`, `cv`, `contact`, `theme`, `lang`) com histórico por setas e atalhos rápidos.
- **GitHub API Live Sync + Seção `/now`:** contagem de repositórios públicos e datas de atualização com cache de 1h em `localStorage`, além de painel **Agora** e cópia de resumo para recrutadores.
- **Identidade Social (Open Graph + Favicon SVG):** card editorial (`og-card.png`) e favicon vetorial (`favicon.svg`) configurados para prévias no LinkedIn e WhatsApp.

## Estrutura de arquivos

```text
Portifolio/
├── index.html
├── app.js
├── favicon.svg
├── og-card.png
├── README.md
└── cv/
    ├── Teylon-Oliveira-CV-PT.pdf
    └── Teylon-Oliveira-CV-EN.pdf
```

## Projetos listados

1. **Vértice Finanças** (`Next.js`, `TypeScript`, `Prisma`, `SQLite / PostgreSQL`, `Vitest`)
2. **Ubuntu 26.04 Mobile — OS para iOS** (`React`, `TypeScript`, `Capacitor`, `Swift / iOS`)
3. **NexoFin — Finanças Pessoais iOS** (`React`, `TypeScript`, `Capacitor`, `iOS IPA`)
4. **TechStore — E-Commerce Full-Stack** (`React`, `TypeScript`, `Node.js`, `Express`)
5. **Taskflow — Gestão Multi-Setor** (`Python`, `Django`, `PostgreSQL`)
6. **TT-ANABOLIC — E-Commerce** (`Python`, `Django`, `SQLite`)
7. **OSTREMBOLONO — Atlas Fitness** (`React`, `Vite`, `Tailwind CSS`)
8. **Terça Feira — Assistente de Voz** (`Python`, `Ollama`, `Whisper`, `ChromaDB`)
9. **Chatbot Local — Streaming LLM** (`Django`, `Ollama`, `SQLite`)
10. **NTO Overdrive — Simulador & Bot** (`Python`, `Tkinter`)

## Como rodar localmente

```bash
npx serve .
```

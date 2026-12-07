(function () {
  "use strict";

  var EMAIL = "oteylon84@gmail.com";
  var GITHUB_USER = "teylonkkjk";
  var CV_PT_URL = "./cv/Teylon-Oliveira-CV-PT.pdf";
  var CV_EN_URL = "./cv/Teylon-Oliveira-CV-EN.pdf";

  var currentLang = "pt";
  var activeCategory = "all";
  var activeTag = "";
  var activeFlagship = "vertice";
  var ghCachedRepos = {};

  try {
    var savedLang = localStorage.getItem("teylon_portfolio_lang");
    if (savedLang === "en" || savedLang === "pt") currentLang = savedLang;
  } catch (e) {}

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMockup(id) {
    var en = currentLang === "en";
    if (id === "vagapulse") {
      return (
        '<div class="mockup-frame" aria-label="VagaPulse Architecture">' +
          '<div class="mk-top"><span>vagapulse · 5 containers</span><span class="mk-dot">FastAPI · Celery</span></div>' +
          '<div class="mk-stat-row">' +
            '<div class="mk-stat"><small>' + (en ? 'MATCH ENGINE' : 'MOTOR DE MATCH') + '</small><strong>75% Skills · 25% TF-IDF</strong></div>' +
            '<div class="mk-stat"><small>' + (en ? 'ASYNC QUEUE' : 'FILA ASSÍNCRONA') + '</small><strong>Celery + Redis</strong></div>' +
          '</div>' +
          '<div class="mk-rows">' +
            '<div class="mk-row"><span>' + (en ? 'PDF parser · 90+ tech skills' : 'Parser PDF · 90+ skills técnicas') + '</span><span class="mk-row-badge">pypdf</span></div>' +
            '<div class="mk-row"><span>' + (en ? 'PostgreSQL + Alembic migrations' : 'PostgreSQL + migrations Alembic') + '</span><span class="mk-row-badge">ok</span></div>' +
            '<div class="mk-row"><span>Next.js 15 Kanban · Recharts · Pytest</span><span class="mk-row-badge">7/7</span></div>' +
          '</div>' +
        '</div>'
      );
    }
    if (id === "cortex") {
      return (
        '<div class="mockup-frame mockup-phone" aria-label="Cortex iOS Preview">' +
          '<div class="mk-top"><span>Cortex iOS · Offline</span><span class="mk-dot">Notion + Obsidian</span></div>' +
          '<div class="mk-stat-row">' +
            '<div class="mk-stat"><small>' + (en ? 'EDITOR' : 'EDITOR') + '</small><strong>' + (en ? '11 Slash Blocks' : '11 Blocos (/)') + '</strong></div>' +
            '<div class="mk-stat"><small>' + (en ? 'KNOWLEDGE' : 'CONHECIMENTO') + '</small><strong>[[Wikilinks]] + Graph</strong></div>' +
          '</div>' +
          '<div class="mk-rows">' +
            '<div class="mk-row"><span>' + (en ? 'Table · Kanban · List DBs' : 'Databases Tabela · Kanban · Lista') + '</span><span class="mk-row-badge">sync</span></div>' +
            '<div class="mk-row"><span>' + (en ? 'IndexedDB + .zip MD vault' : 'IndexedDB + export .zip/.md') + '</span><span class="mk-row-badge">PIN</span></div>' +
          '</div>' +
        '</div>'
      );
    }
    if (id === "ubuntu") {
      return (
        '<div class="mockup-frame mockup-phone" aria-label="Ubuntu Mobile iOS Preview">' +
          '<div class="mk-top"><span>Ubuntu 26.04 Mobile</span><span class="mk-dot">Swift · Fullscreen</span></div>' +
          '<div class="mk-ubuntu-body">' +
            '<div class="mk-term">' +
              '<div><span class="mk-prompt">ubuntu@iphone:~$</span> uname -a</div>' +
              '<div class="mk-dim">✓ Swift Browser Pro 2.0 · VFS IndexedDB</div>' +
              '<div class="mk-dim">✓ AES-256 Vault · 39 Apps · 36/36 Vitest</div>' +
            '</div>' +
            '<div class="mk-dock">' +
              '<span>🌐</span><span>&gt;_</span><span>📁</span><span>📝</span><span>🔐</span><span>⚙️</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
    if (id === "nexofin") {
      return (
        '<div class="mockup-frame mockup-phone" aria-label="NexoFin iOS Preview">' +
          '<div class="mk-top"><span>NexoFin iOS</span><span class="mk-dot">100% Offline</span></div>' +
          '<div class="mk-stat-row">' +
            '<div class="mk-stat"><small>' + (en ? 'METHOD' : 'MÉTODO') + '</small><strong>' + (en ? '50/30/20 · 5 Pillars' : '50/30/20 · 5 Pilares') + '</strong></div>' +
            '<div class="mk-stat"><small>' + (en ? 'PRIVACY' : 'SEGURANÇA') + '</small><strong>PIN + JSON / OFX</strong></div>' +
          '</div>' +
          '<div class="mk-rows">' +
            '<div class="mk-row"><span>' + (en ? 'Exact installment math (1x–48x)' : 'Rateio exato de parcelas (1x–48x)') + '</span><span class="mk-row-badge">ok</span></div>' +
            '<div class="mk-row"><span>' + (en ? 'Avalanche vs Snowball payoff' : 'Quitação Avalanche vs Bola de Neve') + '</span><span class="mk-row-badge">12m</span></div>' +
          '</div>' +
        '</div>'
      );
    }
    return (
      '<div class="mockup-frame" aria-label="Vértice Finanças Architecture">' +
        '<div class="mk-top"><span>vertice-financas · stack</span><span class="mk-dot">BigInt · Prisma</span></div>' +
        '<div class="mk-stat-row">' +
          '<div class="mk-stat"><small>' + (en ? 'PRECISION' : 'PRECISÃO') + '</small><strong>' + (en ? 'BigInt (cents)' : 'BigInt (centavos)') + '</strong></div>' +
          '<div class="mk-stat"><small>' + (en ? 'TAX API' : 'FISCAL') + '</small><strong>' + (en ? 'Brazil RTC API' : 'Receita Federal RTC') + '</strong></div>' +
        '</div>' +
        '<div class="mk-rows">' +
          '<div class="mk-row"><span>' + (en ? 'Tenant LGPD · HttpOnly + HMAC' : 'Isolamento LGPD · HttpOnly + HMAC') + '</span><span class="mk-row-badge">ok</span></div>' +
          '<div class="mk-row"><span>' + (en ? 'PDF · XLSX · CSV reports' : 'Relatórios PDF · XLSX · CSV') + '</span><span class="mk-row-badge">' + (en ? 'native' : 'nativo') + '</span></div>' +
          '<div class="mk-row"><span>Zod Route Handlers · Vitest</span><span class="mk-row-badge">ok</span></div>' +
        '</div>' +
      '</div>'
    );
  }

  var FLAGSHIPS = {
    vertice: {
      pt: {
        badge: "01.A · PROJETO PRINCIPAL WEB",
        title: "Vértice Finanças — Gestão Financeira & Calculadora RTC",
        desc: "Aplicação full stack de gestão financeira pessoal e cálculo tributário desenvolvida em Next.js, TypeScript e Prisma. Reúne controle de contas bancárias, cartões sem dupla contagem de fatura, orçamentos com alertas, metas, plano de dívidas (Avalanche vs Bola de Neve), investimentos, relatórios em PDF/XLSX/CSV e integração com a API oficial da Reforma Tributária da Receita Federal (CBS, IBS e IS).",
        arch: [
          "<strong>Precisão monetária:</strong> cálculos em centavos usando inteiros e <code>BigInt</code> no schema para evitar erro de ponto flutuante.",
          "<strong>API Receita Federal:</strong> cliente próprio comunicando com a API Java da Calculadora RTC para apurar CBS, IBS e Imposto Seletivo.",
          "<strong>Validação &amp; Testes:</strong> payloads validados com Zod nos Route Handlers e suíte de testes unitários em Vitest."
        ],
        tags: ["nextjs", "typescript", "prisma", "sqlite / postgres", "vitest"],
        repoUrl: "https://github.com/teylonkkjk/vertice-financas",
        repoLabel: "github.com/teylonkkjk/vertice-financas",
        caseId: "vertice"
      },
      en: {
        badge: "01.A · FLAGSHIP WEB PROJECT",
        title: "Vértice Finanças — Personal Finance & Tax Calculator",
        desc: "Full-stack personal finance and tax calculation platform built with Next.js, TypeScript, and Prisma. Combines multi-account tracking, credit cards without invoice double-counting, budget alerts, savings goals, debt payoff planners (Avalanche vs Snowball), PDF/XLSX/CSV exports, and direct integration with Brazil's Federal Revenue Tax Reform API (CBS, IBS, IS).",
        arch: [
          "<strong>Monetary precision:</strong> integer cent-based arithmetic backed by <code>BigInt</code> in Prisma to eliminate floating-point drift.",
          "<strong>Tax Reform API:</strong> custom server client communicating with the Federal Revenue Java RTC calculator for CBS, IBS &amp; Excise Tax.",
          "<strong>Validation &amp; Tests:</strong> strict Zod payload validation on Route Handlers paired with a Vitest unit test suite."
        ],
        tags: ["nextjs", "typescript", "prisma", "sqlite / postgres", "vitest"],
        repoUrl: "https://github.com/teylonkkjk/vertice-financas",
        repoLabel: "github.com/teylonkkjk/vertice-financas",
        caseId: "vertice"
      }
    },
    ubuntu: {
      pt: {
        badge: "01.B · PROJETO PRINCIPAL MOBILE iOS",
        title: "Ubuntu 26.04 Mobile — Sistema Operacional para iOS",
        desc: "Ambiente completo de desktop Ubuntu autossuficiente para iPhone em tela cheia real (sem status bar ou home indicator), construído em React 19 + Capacitor 8 + Swift. Inclui sistema de arquivos em IndexedDB, Terminal com Python/JS/SQL/Git/Docker, Browser Pro nativo, Cofre AES-256 e 39 aplicativos integrados.",
        arch: [
          "<strong>Swift Nativo &amp; Tela Cheia:</strong> <code>FullscreenContainerViewController</code> e <code>UbuntuWebBrowserViewController</code> em Swift com abas, Reader Mode e telemetria real do iPhone.",
          "<strong>Engines &amp; Segurança:</strong> interpretador Python/JS/SQLite no app, encriptação WebCrypto AES-256, Modo Convidado isolado e 36 testes em Vitest.",
          "<strong>CI/CD macOS Xcode:</strong> pipeline GitHub Actions compilando e empacotando o <code>.ipa</code> automaticamente a cada push."
        ],
        tags: ["typescript", "capacitor", "swift / ios", "react", "vitest"],
        repoUrl: "https://github.com/teylonkkjk/ubuntu-mobile-ios",
        repoLabel: "github.com/teylonkkjk/ubuntu-mobile-ios",
        caseId: "ubuntu"
      },
      en: {
        badge: "01.B · FLAGSHIP iOS PROJECT",
        title: "Ubuntu 26.04 Mobile — Self-Contained OS for iOS",
        desc: "Fullscreen self-contained Linux desktop environment for iPhone built with React 19, TypeScript, Capacitor 8, and native Swift plugins. Includes an IndexedDB virtual filesystem, Terminal with Python/JS/SQL/Git/Docker engines, native Swift Pro Browser, AES-256 Vault, and 39 built-in apps.",
        arch: [
          "<strong>Native Swift &amp; Fullscreen:</strong> custom <code>FullscreenContainerViewController</code> and <code>UbuntuWebBrowserViewController</code> with persistent tabs, Reader Mode &amp; live hardware telemetry.",
          "<strong>Engines &amp; Privacy:</strong> embedded code runners, WebCrypto AES-256 vault encryption, isolated Guest Mode, and 36 Vitest unit tests.",
          "<strong>macOS Xcode CI/CD:</strong> automated GitHub Actions pipeline building and packaging unsigned <code>.ipa</code> releases on push."
        ],
        tags: ["typescript", "capacitor", "swift / ios", "react", "vitest"],
        repoUrl: "https://github.com/teylonkkjk/ubuntu-mobile-ios",
        repoLabel: "github.com/teylonkkjk/ubuntu-mobile-ios",
        caseId: "ubuntu"
      }
    },
    vagapulse: {
      pt: {
        badge: "01.C · PROJETO PRINCIPAL PYTHON + DOCKER",
        title: "VagaPulse — Job Tracker & Analisador de Currículo",
        desc: "Plataforma full-stack conteinerizada em 5 serviços Docker (PostgreSQL, Redis, FastAPI, Celery Worker e Next.js 15) para gerenciar candidaturas em Kanban, extrair habilidades técnicas de currículos em PDF e calcular aderência (Match Score) e gaps por vaga.",
        arch: [
          "<strong>Motor de Matching &amp; PDF:</strong> extração via <code>pypdf</code> com catálogo de 90+ skills e cálculo ponderado (75% cobertura técnica + 25% similaridade TF-IDF).",
          "<strong>Filas Assíncronas:</strong> recálculo automático de vagas via <code>Celery + Redis</code> ao ativar novo currículo, com fallback <code>CELERY_ALWAYS_EAGER</code>.",
          "<strong>Arquitetura &amp; CI:</strong> FastAPI + SQLAlchemy 2.0 + Alembic + Pytest, integrados a painel Next.js 15 + Recharts e GitHub Actions."
        ],
        tags: ["python", "fastapi", "docker", "nextjs", "postgresql"],
        repoUrl: "https://github.com/teylonkkjk/vagapulse",
        repoLabel: "github.com/teylonkkjk/vagapulse",
        caseId: "vagapulse"
      },
      en: {
        badge: "01.C · FLAGSHIP PYTHON + DOCKER PROJECT",
        title: "VagaPulse — Job Tracker & Resume Match Analyzer",
        desc: "5-container Docker full-stack platform (PostgreSQL, Redis, FastAPI, Celery Worker, and Next.js 15) to manage applications on a Kanban board, parse PDF resumes for 90+ tech skills, and compute job compatibility scores and missing skill gaps.",
        arch: [
          "<strong>Matching Engine &amp; PDF:</strong> <code>pypdf</code> text extraction with 90+ tech skill taxonomy and weighted scoring (75% skill overlap + 25% TF-IDF cosine).",
          "<strong>Async Task Queues:</strong> automatic batch recalculation via <code>Celery + Redis</code> whenever a resume is activated, with local eager fallback.",
          "<strong>Architecture &amp; CI:</strong> FastAPI + SQLAlchemy 2.0 + Alembic + Pytest paired with Next.js 15 + Recharts analytics and GitHub Actions."
        ],
        tags: ["python", "fastapi", "docker", "nextjs", "postgresql"],
        repoUrl: "https://github.com/teylonkkjk/vagapulse",
        repoLabel: "github.com/teylonkkjk/vagapulse",
        caseId: "vagapulse"
      }
    }
  };

  var CASE_STUDIES = {
    vertice: {
      repo: "https://github.com/teylonkkjk/vertice-financas",
      mockup: "vertice",
      pt: {
        kicker: "CASE STUDY 01 · FINTECH & FISCAL",
        title: "Vértice Finanças — Gestão Financeira & Calculadora RTC",
        problem: "Aplicações financeiras comuns sofrem com erros de arredondamento de ponto flutuante, contabilizam faturas de cartão em duplicidade (compra + pagamento) e não oferecem simulação oficial da nova tributação brasileira (CBS/IBS/IS).",
        architecture: "Monolito modular Next.js App Router + Route Handlers validados com Zod, persistência relacional em PostgreSQL/SQLite via Prisma ORM com isolamento LGPD por tenant (sessões HttpOnly assinadas com HMAC-SHA256) e módulo fiscal desacoplado.",
        decisions: [
          "Representação de todos os valores em centavos (BigInt) eliminando imprecisões em parcelas e rendimentos.",
          "Cliente HTTP dedicado comunicando com a API Java da Calculadora RTC da Receita Federal.",
          "Geradores nativos de relatórios em PDF (pdf-lib), XLSX (ExcelJS) e CSV, além de suíte Vitest em regras críticas."
        ],
        impact: "Plataforma completa em produção local/cloud com Docker, zero erros de centavos em parcelamentos e cobertura automatizada das regras financeiras."
      },
      en: {
        kicker: "CASE STUDY 01 · FINTECH & TAX ENGINE",
        title: "Vértice Finanças — Personal Finance & RTC Tax Calculator",
        problem: "Conventional finance apps suffer from floating-point rounding bugs, double-count credit card expenses when bills are paid, and lack integration with Brazil's new tax reform rules (CBS/IBS/IS).",
        architecture: "Modular Next.js App Router + Zod-validated Route Handlers, PostgreSQL/SQLite persistence via Prisma ORM, strict per-user LGPD isolation (HttpOnly HMAC-SHA256 sessions), and a decoupled tax integration service.",
        decisions: [
          "Integer cent arithmetic using BigInt across the entire database schema and domain layer.",
          "Dedicated REST client communicating with Brazil's Federal Revenue RTC Calculator API.",
          "Built-in PDF (pdf-lib), XLSX (ExcelJS), and CSV reporting alongside Vitest unit verification."
        ],
        impact: "Production-ready Dockerized platform with exact installment splitting and automated test verification."
      }
    },
    ubuntu: {
      repo: "https://github.com/teylonkkjk/ubuntu-mobile-ios",
      mockup: "ubuntu",
      pt: {
        kicker: "CASE STUDY 02 · SISTEMAS & iOS NATIVO",
        title: "Ubuntu 26.04 Mobile — OS Linux Autossuficiente no iPhone",
        problem: "Trazer a experiência real de um desktop Ubuntu (gerenciador de arquivos, terminal com linguagens, IDE, navegador completo e utilitários criptografados) para dentro do iOS sem depender de jailbreak ou servidor externo.",
        architecture: "Core React 19 + TypeScript com System Store centralizado, VFS persistente em IndexedDB, WebCrypto AES-256 e camada nativa Swift (`SceneDelegate.swift`) expondo Browser Pro 2.0, telemetria de hardware, AVSpeechSynthesizer TTS e captura de tela.",
        decisions: [
          "Container UIKit dedicado (`FullscreenContainerViewController`) ocultando indicadores do iOS sem quebrar propriedades internas do Capacitor.",
          "Code splitting completo com `React.lazy()` garantindo 39 apps independentes com bundle enxuto.",
          "Modo Convidado com bloqueio total das persistências em disco para demonstrar o sistema com segurança."
        ],
        impact: "36 testes unitários passando no Vitest, Web CI verde no GitHub Actions e compilação nativa `.ipa` em 51s no macOS Xcode pronta para Sideloadly."
      },
      en: {
        kicker: "CASE STUDY 02 · OS & NATIVE iOS",
        title: "Ubuntu 26.04 Mobile — Self-Contained Linux OS for iPhone",
        problem: "Deliver a genuine desktop-like Ubuntu environment (persistent filesystem, multi-language terminal, code editor, full browser, and encrypted vault) inside iOS without jailbreak or mandatory cloud servers.",
        architecture: "React 19 + TypeScript OS store, IndexedDB Virtual Filesystem, WebCrypto AES-256 encryption, and a custom Swift bridge (`SceneDelegate.swift`) providing Browser Pro 2.0, hardware telemetry, native TTS, and screenshot capture.",
        decisions: [
          "Dedicated `FullscreenContainerViewController` hiding iOS status bar & home indicator safely.",
          "Lazy-loaded architecture keeping 39 apps isolated and fast on mobile hardware.",
          "Temporary Guest Mode guarding all disk persistence effects so user data stays untouched."
        ],
        impact: "36/36 passing Vitest unit tests, green Web CI, and automated 51-second macOS/Xcode `.ipa` builds on GitHub Actions."
      }
    },
    nexofin: {
      repo: "https://github.com/teylonkkjk/nexofin-ios",
      mockup: "nexofin",
      pt: {
        kicker: "CASE STUDY 03 · FINTECH MOBILE OFFLINE",
        title: "NexoFin — Controle Financeiro Nativo para iPhone",
        problem: "Aplicativos de finanças móveis frequentemente exigem assinatura paga, sincronização obrigatória na nuvem e exibem dados fictícios que confundem o usuário.",
        architecture: "SPA React 19 + TypeScript empacotada com Capacitor iOS, inicializando 100% zerada para dados reais do usuário, com cálculo de score financeiro em 5 pilares, importação CSV/OFX e autenticação por PIN de 4 dígitos.",
        decisions: [
          "Algoritmo exato de rateio de centavos entre parcelas (1x a 48x) sem perder R$ 0,01.",
          "Motor de simulação de quitação comparando estratégias Avalanche vs Bola de Neve em projeção de 12 meses.",
          "Pipeline automático de build `.ipa` para instalação local via Sideloadly."
        ],
        impact: "Funciona 100% offline no iPhone 16 com exportação JSON/CSV completa e privacidade total dos dados financeiros."
      },
      en: {
        kicker: "CASE STUDY 03 · OFFLINE MOBILE FINTECH",
        title: "NexoFin — Native Personal Finance App for iPhone",
        problem: "Mobile finance apps often lock basic tools behind subscriptions, force cloud accounts, and clutter onboarding with fake sample balances.",
        architecture: "React 19 + TypeScript app compiled for Capacitor iOS, starting completely clean at $0.00, featuring a 5-pillar health score (0–100), CSV/OFX import, and 4-digit PIN privacy lock.",
        decisions: [
          "Exact remainder-aware installment splitting across 1x–48x billing cycles.",
          "Built-in debt payoff simulator comparing Avalanche vs Snowball methods over a 12-month forecast.",
          "Automated `.ipa` build workflow for frictionless Sideloadly installation."
        ],
        impact: "Runs 100% offline on iPhone with full JSON backup/restore and zero external tracking."
      }
    },
    vagapulse: {
      repo: "https://github.com/teylonkkjk/vagapulse",
      mockup: "vagapulse",
      pt: {
        kicker: "CASE STUDY 04 · FULL STACK PYTHON + DOCKER",
        title: "VagaPulse — Job Tracker & Analisador de Currículo",
        problem: "Candidatos acompanham vagas em planilhas soltas e enviam o mesmo currículo sem saber quais tecnologias faltam ou qual é a aderência real da candidatura.",
        architecture: "Monorepo conteinerizado com Docker Compose (PostgreSQL 16, Redis 7, API FastAPI, Celery Worker e Next.js 15 standalone) com migrations Alembic e autenticação JWT via bcrypt.",
        decisions: [
          "Motor determinístico híbrido (75% cobertura de skills com suporte a aliases como C#, .NET e k8s + 25% cosseno TF-IDF em Python puro).",
          "Recálculo automático em background via Celery + Redis sempre que o usuário envia ou troca o currículo ativo.",
          "Dashboard analítico em Recharts cruzando funil de etapas com as tecnologias mais cobradas vs. gaps."
        ],
        impact: "Stack completa rodando em 5 containers saudáveis, 7/7 testes no Pytest, smoke test HTTP e build Next.js validados."
      },
      en: {
        kicker: "CASE STUDY 04 · FULL STACK PYTHON + DOCKER",
        title: "VagaPulse — Job Tracker & Resume Match Analyzer",
        problem: "Job seekers track applications in fragmented spreadsheets and submit generic resumes without knowing their technical match rate or skill gaps.",
        architecture: "Multi-container Docker Compose stack (PostgreSQL 16, Redis 7, FastAPI API, Celery Worker, and Next.js 15 standalone) with Alembic migrations and bcrypt/JWT auth.",
        decisions: [
          "Deterministic hybrid scoring engine (75% alias-aware skill coverage + 25% pure-Python TF-IDF cosine similarity).",
          "Background match recalculation via Celery + Redis whenever a new PDF/text resume is activated.",
          "Recharts analytics dashboard surfacing application funnel conversion and top missing market skills."
        ],
        impact: "Full 5-container stack verified end-to-end with 7/7 passing Pytest tests and clean Next.js production build."
      }
    },
    cortex: {
      repo: "https://github.com/teylonkkjk/cortex-ios",
      mockup: "cortex",
      pt: {
        kicker: "CASE STUDY 05 · KNOWLEDGE BASE iOS OFFLINE",
        title: "Cortex — Híbrido Notion + Obsidian para iPhone",
        problem: "Ferramentas de notas obrigam escolher entre a estruturação em blocos/databases do Notion ou o grafo de conhecimento e portabilidade Markdown do Obsidian.",
        architecture: "Aplicativo offline-first em React 19 + TypeScript + Capacitor 8 com reducer modular de vault, parser Markdown bidirecional, IndexedDB e empacotamento iOS (.ipa).",
        decisions: [
          "Editor de 11 tipos de bloco com menu `/` e alternância ao vivo entre Blocks e Markdown puro.",
          "Grafo interativo em Canvas HTML5 com zoom/pan a partir de `[[Wikilinks]]`, `#tags` e backlinks automáticos.",
          "Databases multi-visão (Tabela, Kanban e Lista), Daily Notes, 3 temas (Obsidian/Notion/OLED) e exportação .zip/.md."
        ],
        impact: "Suíte Vitest validando parser, grafo e vault reducer, além de build `.ipa` pronto para iPhone."
      },
      en: {
        kicker: "CASE STUDY 05 · OFFLINE iOS KNOWLEDGE BASE",
        title: "Cortex — Notion + Obsidian Hybrid for iPhone",
        problem: "Note-taking apps force users to choose between Notion's structured blocks/databases or Obsidian's bidirectional links, knowledge graph, and portable Markdown vaults.",
        architecture: "Offline-first React 19 + TypeScript + Capacitor 8 iOS application with modular vault reducer, bidirectional Markdown parser, IndexedDB persistence, and `.ipa` packaging.",
        decisions: [
          "11-block slash-command editor (`/`) with live lossless toggle between rich Blocks and raw Markdown.",
          "HTML5 Canvas force-directed knowledge graph driven by `[[Wikilinks]]`, `#tags`, and backlinks.",
          "Table/Kanban/List databases, Daily Notes calendar, 3 native themes (Obsidian/Notion/OLED), PIN lock, and `.zip` vault export."
        ],
        impact: "Automated Vitest coverage across Markdown, tree, and vault reducers with offline iPhone `.ipa` delivery."
      }
    }
  };

  var I18N_TEXT = {
    pt: {
      "nav-projects": "01.projetos",
      "nav-stack": "02.stack",
      "nav-now": "03.agora",
      "nav-traj": "04.trajetória",
      "nav-contact": "05.contato",
      "btn-term-label": "terminal",
      "btn-cmd-label": "atalhos",
      "hero-edu": "<strong>Teylon Oliveira</strong> · Ciência da Computação (UNINASSAU)",
      "hero-h1": 'Python no servidor.<br />Next.js na tela.<br /><span class="accent-mark">Dados no SQL.</span>',
      "hero-desc": 'Desenvolvo sistemas completos de ponta a ponta — de plataformas financeiras com cálculo fiscal da <strong>Receita Federal</strong> e aplicativos nativos para <strong>iOS com Capacitor e Swift</strong> até assistentes de voz com <strong>Ollama e Whisper</strong> rodando 100% offline.',
      "hero-explore": "Explorar projetos ↓",
      "hero-cv-pt": "CV PT ↓",
      "hero-cv-en": "CV EN ↓",
      "spec-backend-k": "Back-end",
      "spec-front-k": "Front &amp; iOS",
      "spec-db-k": "Persistência",
      "spec-ai-k": "IA &amp; Dados",
      "spec-gh-k": "GitHub",
      "proj-kicker": "01 // Portfólio",
      "proj-title": "Sistemas construídos e publicados",
      "filter-all": "Todos (12)",
      "filter-mobile": "Mobile &amp; iOS (3)",
      "filter-web": "Web &amp; Back-end (6)",
      "filter-ai": "IA &amp; Automação (3)",
      "search-ph": "Filtrar por nome, stack ou clique em qualquer tag...",
      "aside-eng": "Decisões de Engenharia",
      "btn-case-featured": "Ver Case Study ↗",
      "stack-kicker": "02 // Ferramentas",
      "stack-title": "Stack do dia a dia",
      "stack-c1": 'Back-end &amp; Dados <span class="mono">01</span>',
      "stack-c2": 'Front-end &amp; Mobile <span class="mono">02</span>',
      "stack-c3": 'IA Local, Testes &amp; Infra <span class="mono">03</span>',
      "now-kicker": "03 // Agora",
      "now-title": "O que estou construindo atualmente",
      "now-1-t": "Mobile &amp; iOS Nativo",
      "now-1-p": "Evoluindo integrações híbridas com Capacitor + Swift (WebView Pro, telemetria de hardware, TTS e pipelines automáticos de `.ipa` no macOS Xcode).",
      "now-2-t": "IA Local &amp; Agentes",
      "now-2-p": "Arquiteturas de Tool Calling, RAG vetorial e workflows autônomos com Ollama, Whisper e n8n preservando 100% da privacidade offline.",
      "now-3-t": "Ciência da Computação",
      "now-3-p": "Bacharelado em andamento na UNINASSAU (previsão 2028) focado em estruturas de dados, arquitetura de software e sistemas operacionais.",
      "traj-kicker": "04 // Trajetória",
      "traj-title": "Experiência &amp; Formação",
      "traj-p1": "Experiência &amp; Graduação",
      "traj-p2": "Especializações (Udemy)",
      "exp-1-r": "Analista de Dados",
      "exp-1-d": "Mar 2026 — Mai 2026",
      "exp-1-p": "Tratamento, higienização e estruturação de bases complexas, com criação de dashboards e relatórios gerenciais para apoiar decisões estratégicas.",
      "exp-2-r": "Técnico de TI",
      "exp-2-d": "Jan 2022 — Mar 2025",
      "exp-2-p": "Infraestrutura local, manutenção de hardware e redes LAN/WLAN, além de suporte contínuo aos sistemas de PDV.",
      "exp-3-r": "Bacharelado em Ciência da Computação",
      "exp-3-d": "Em andamento · 2028",
      "exp-3-p": "Estruturas de dados, algoritmos, engenharia de software, bancos relacionais e inteligência artificial.",
      "cert-1-t": "IA, APIs, RAG e Agentes Inteligentes",
      "cert-1-p": "Arquitetura RAG, integração de LLMs, Docker, protocolo MCP e automação.",
      "cert-2-t": "APIs REST com Python &amp; DRF",
      "cert-2-p": "Serializers, autenticação JWT, permissões, paginação e testes automatizados.",
      "cert-3-t": "Next.js &amp; React do Zero ao Avançado",
      "cert-3-p": "Hooks, Server Components, SSR, roteamento e integração com APIs.",
      "cert-4-t": "Desenvolvimento Web com Django + Python/JS",
      "cert-4-p": "ORM avançado, Class-Based Views, segurança, deploy e manipulação de DOM.",
      "cont-kicker": "05 // Contato",
      "cont-desc": "Disponível para vagas em desenvolvimento Full Stack, apps Mobile (iOS/Capacitor), criação de APIs e automações com IA.",
      "cont-pitch": "Copiar resumo p/ recrutador",
      "cont-wa": "Chamar no WhatsApp ↗",
      "footer-hint": "⌘K para comandos · >_ para abrir terminal"
    },
    en: {
      "nav-projects": "01.projects",
      "nav-stack": "02.stack",
      "nav-now": "03.now",
      "nav-traj": "04.background",
      "nav-contact": "05.contact",
      "btn-term-label": "terminal",
      "btn-cmd-label": "shortcuts",
      "hero-edu": "<strong>Teylon Oliveira</strong> · B.Sc. Computer Science (UNINASSAU)",
      "hero-h1": 'Python on the server.<br />Next.js on screen.<br /><span class="accent-mark">Data in SQL.</span>',
      "hero-desc": 'I build end-to-end software systems — from full-stack financial platforms with <strong>Federal Tax API integration</strong> and native <strong>iOS apps with Capacitor &amp; Swift</strong> to offline voice AI assistants using <strong>Ollama &amp; Whisper</strong>.',
      "hero-explore": "Explore projects ↓",
      "hero-cv-pt": "CV PT ↓",
      "hero-cv-en": "CV EN ↓",
      "spec-backend-k": "Back-end",
      "spec-front-k": "Front &amp; iOS",
      "spec-db-k": "Persistence",
      "spec-ai-k": "AI &amp; Data",
      "spec-gh-k": "GitHub",
      "proj-kicker": "01 // Portfolio",
      "proj-title": "Systems built and shipped",
      "filter-all": "All (12)",
      "filter-mobile": "Mobile &amp; iOS (3)",
      "filter-web": "Web &amp; Back-end (6)",
      "filter-ai": "AI &amp; Automation (3)",
      "search-ph": "Filter by name, stack or click any tag pill...",
      "aside-eng": "Engineering Decisions",
      "btn-case-featured": "Read Case Study ↗",
      "stack-kicker": "02 // Toolbox",
      "stack-title": "Daily tech stack",
      "stack-c1": 'Back-end &amp; Data <span class="mono">01</span>',
      "stack-c2": 'Front-end &amp; Mobile <span class="mono">02</span>',
      "stack-c3": 'Local AI, Testing &amp; Infra <span class="mono">03</span>',
      "now-kicker": "03 // Now",
      "now-title": "What I am focused on right now",
      "now-1-t": "Native iOS &amp; Mobile",
      "now-1-p": "Advancing hybrid mobile architecture with Capacitor + Swift (Pro WebView, hardware telemetry, TTS, and automated Xcode .ipa builds).",
      "now-2-t": "Local AI &amp; Agents",
      "now-2-p": "Designing Tool Calling pipelines, vector RAG stores, and autonomous workflows using Ollama, Whisper, and n8n with zero cloud dependency.",
      "now-3-t": "Computer Science",
      "now-3-p": "B.Sc. in progress at UNINASSAU (expected 2028), deepening knowledge in data structures, software architecture, and OS internals.",
      "traj-kicker": "04 // Background",
      "traj-title": "Experience &amp; Education",
      "traj-p1": "Experience &amp; Degree",
      "traj-p2": "Specializations (Udemy)",
      "exp-1-r": "Data Analyst",
      "exp-1-d": "Mar 2026 — May 2026",
      "exp-1-p": "Structured, cleaned, and standardized complex datasets, delivering executive dashboards and reports to guide strategic decisions.",
      "exp-2-r": "IT Technician",
      "exp-2-d": "Jan 2022 — Mar 2025",
      "exp-2-p": "Local infrastructure maintenance, hardware troubleshooting, LAN/WLAN networking, and continuous Tier 1/2 POS &amp; user support.",
      "exp-3-r": "B.Sc. in Computer Science",
      "exp-3-d": "In progress · 2028",
      "exp-3-p": "Data structures, algorithms, software engineering, relational databases, and artificial intelligence.",
      "cert-1-t": "AI, APIs, RAG &amp; Intelligent Agents",
      "cert-1-p": "RAG architecture, LLM tool integration, Docker, MCP protocol, and automation.",
      "cert-2-t": "REST APIs with Python &amp; DRF",
      "cert-2-p": "Serializers, JWT authentication, role permissions, pagination, and automated testing.",
      "cert-3-t": "Next.js &amp; React Zero to Advanced",
      "cert-3-p": "Hooks, Server Components, SSR, App Router, and API integration.",
      "cert-4-t": "Web Development with Django + Python/JS",
      "cert-4-p": "Advanced ORM queries, Class-Based Views, security hardening, deployment, and DOM.",
      "cont-kicker": "05 // Contact",
      "cont-desc": "Open to Full Stack Developer, Mobile (iOS/Capacitor), Back-end API, and AI Automation opportunities.",
      "cont-pitch": "Copy recruiter pitch",
      "cont-wa": "Message on WhatsApp ↗",
      "footer-hint": "⌘K for commands · >_ for interactive terminal"
    }
  };

  var CARDS_EN = {
    "vagapulse": {
      title: "VagaPulse — Job Tracker &amp; Match AI",
      desc: "5-container Docker full-stack platform to manage job applications in Kanban, extract 90+ skills from PDF resumes, and compute technical match scores &amp; gaps with TF-IDF.",
      drawer: "FastAPI + SQLAlchemy 2.0 + Alembic on PostgreSQL, async recalculation via Celery + Redis, <code>pypdf</code> parser, Next.js 15 + Recharts analytics dashboard, and Pytest + GitHub Actions CI."
    },
    "cortex-ios": {
      title: "Cortex — Notion + Obsidian (iOS)",
      desc: "Offline-first knowledge base for iPhone combining an 11-block slash editor (<code>/</code>) and databases (Table, Kanban, List) with <code>[[Wikilinks]]</code>, backlinks, and an interactive Canvas graph.",
      drawer: "IndexedDB persistence, 3 native themes (Obsidian Dark, Notion Light, OLED Black), Daily Notes, local PIN lock, <code>.md</code> import, <code>.zip</code> vault export, Vitest tests, and iOS <code>.ipa</code> build."
    },
    "ubuntu-mobile-ios": {
      title: "Ubuntu 26.04 Mobile — iOS OS",
      desc: "Self-contained fullscreen Linux desktop environment for iPhone with IndexedDB VFS, Terminal/Python/JS/SQL/Git/Docker engines, native Swift Pro Browser, AES-256 Vault, and 39 built-in apps.",
      drawer: "Hybrid React 19 + Capacitor 8 + native Swift architecture (<code>WKWebView</code>, hardware telemetry, TTS &amp; screenshot capture), isolated Guest Mode, 36 Vitest tests, and automated macOS/Xcode <code>.ipa</code> CI."
    },
    "nexofin-ios": {
      title: "NexoFin — Personal Finance iOS",
      desc: "100% offline native iPhone finance app featuring a 0–100 financial health score, credit cards &amp; installment tracking, 50/30/20 budgets, goals, debt payoff simulation, and 12-month projections.",
      drawer: "Built with React 19 + TypeScript + Capacitor iOS featuring exact cent installment splitting, CSV/OFX import with duplicate detection, 4-digit PIN lock, JSON backup, and CI-built Sideloadly <code>.ipa</code>."
    },
    "Tech-Store": {
      title: "TechStore — Full-Stack E-Commerce",
      desc: "Hardware &amp; peripherals SPA storefront with real-time catalog filtering, persistent stock-locked shopping cart, shipping calculator, and an admin analytics dashboard.",
      drawer: "React + TypeScript + Tailwind CSS + Context API (<code>useShop</code>) backed by a custom Node.js + Express REST API handling auth, order tracking, and real-time stock deductions."
    },
    "Gestao_Task_Setores": {
      title: "Taskflow — Multi-Department Manager",
      desc: "Enterprise platform coordinating tasks across company departments while strictly isolating visibility and permissions by user role.",
      drawer: "Custom Django RBAC middleware and decorators enforcing departmental isolation, normalized PostgreSQL schema, and full activity history."
    },
    "TT-ANABOLIC": {
      title: "TT-ANABOLIC — E-Commerce",
      desc: "Transactional online store featuring persistent cart state, real-time stock validation during checkout, and automated email confirmations.",
      drawer: "Uses <code>@transaction.atomic</code> database blocks and row-level locking on checkout to prevent overselling under concurrent requests, plus SMTP mail dispatch."
    },
    "ostrembolono": {
      title: "OSTREMBOLONO — Fitness Atlas",
      desc: "Fast resistance-training exercise reference with technique cues and instant muscle-group filtering.",
      drawer: "Lightweight React + Vite SPA with instant client-side search, clean component design, and responsive Tailwind CSS layout."
    },
    "terca-feira": {
      title: "Terça Feira — Voice Assistant",
      desc: "Personal voice assistant that listens, retrieves local vector memory, and replies via local LLM inference without sending data to the cloud.",
      drawer: "Local pipeline combining OpenAI Whisper speech transcription, ChromaDB RAG semantic search, and Llama 3.1 inference via Ollama."
    },
    "CHAT-BOT-LOCAL": {
      title: "Local Chatbot — Streaming LLM",
      desc: "Web chat interface connected to a local Ollama server rendering token-by-token streamed responses with persistent SQLite history.",
      drawer: "Django backend acting as an HTTP streaming proxy for local Ollama models with structured SQLite conversation storage."
    },
    "nto-overdrive-bot": {
      title: "NTO Overdrive — Simulator & Bot",
      desc: "Desktop Python application computing real-time DPS damage output, skill priority queues, and continuous monitoring.",
      drawer: "Tkinter UI cleanly decoupled from the cooldown scheduler and pure Python simulation engine."
    }
  };

  function syncThemeBtn() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var dark = document.documentElement.classList.contains("dark");
    btn.textContent = currentLang === "en"
      ? (dark ? "theme: dark" : "theme: light")
      : (dark ? "tema: escuro" : "tema: claro");
  }

  function renderFlagship() {
    var box = document.getElementById("featured-flagship");
    if (!box) return;
    var data = FLAGSHIPS[activeFlagship][currentLang];
    box.querySelector(".featured-badge").innerHTML = data.badge;
    box.querySelector("h3").innerHTML = data.title;
    box.querySelector(".featured-desc").innerHTML = data.desc;

    var tagsEl = box.querySelector(".tag-row");
    tagsEl.innerHTML = data.tags
      .map(function (t) {
        return '<button type="button" class="tag tag-btn' + (activeTag === t ? ' active' : '') + '" data-tag="' + escapeHtml(t) + '">' + escapeHtml(t) + '</button>';
      })
      .join("");

    var repoLink = box.querySelector(".repo-link");
    repoLink.href = data.repoUrl;
    repoLink.innerHTML = escapeHtml(data.repoLabel) + " <span>↗</span>";

    var csBtn = document.getElementById("featured-case-btn");
    if (csBtn) csBtn.setAttribute("data-case", data.caseId);

    var archList = box.querySelector(".arch-list");
    archList.innerHTML = data.arch.map(function (item) { return "<li>" + item + "</li>"; }).join("");

    var mockSlot = document.getElementById("featured-mockup");
    if (mockSlot) mockSlot.innerHTML = renderMockup(activeFlagship);

    document.querySelectorAll(".flagship-tab").forEach(function (tab) {
      tab.classList.toggle("active", tab.getAttribute("data-flagship") === activeFlagship);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = lang === "en"
      ? "Teylon Oliveira — Full Stack & Mobile iOS Developer"
      : "Teylon Oliveira — Desenvolvedor Full Stack & Mobile iOS";

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = lang === "en" ? "EN / pt" : "PT / en";

    var dict = I18N_TEXT[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    var searchInput = document.getElementById("proj-search");
    if (searchInput) searchInput.placeholder = dict["search-ph"];

    var cmdSearch = document.getElementById("cmd-search");
    if (cmdSearch) {
      cmdSearch.placeholder = lang === "en"
        ? "Jump to section, open terminal, copy CV, GitHub..."
        : "Ir para seção, abrir terminal, baixar CV, GitHub...";
    }

    // Highlight active CV download button
    var cvPtHero = document.getElementById("cv-pt-hero");
    var cvEnHero = document.getElementById("cv-en-hero");
    if (cvPtHero && cvEnHero) {
      cvPtHero.classList.toggle("btn-active-cv", lang === "pt");
      cvEnHero.classList.toggle("btn-active-cv", lang === "en");
    }

    // Translate grid cards preserving original PT copy cleanly
    document.querySelectorAll(".project-card").forEach(function (card) {
      var repo = card.getAttribute("data-repo");
      var titleEl = card.querySelector(".proj-title");
      var descEl = card.querySelector(".proj-desc");
      var drawerEl = card.querySelector(".proj-drawer");
      var btnEl = card.querySelector(".proj-details-btn");
      if (!card.dataset.ptTitle) {
        card.dataset.ptTitle = titleEl.innerHTML;
        card.dataset.ptDesc = descEl.innerHTML;
        card.dataset.ptDrawer = drawerEl.innerHTML;
      }
      if (lang === "en" && CARDS_EN[repo]) {
        titleEl.innerHTML = CARDS_EN[repo].title;
        descEl.innerHTML = CARDS_EN[repo].desc;
        drawerEl.innerHTML = CARDS_EN[repo].drawer;
      } else {
        titleEl.innerHTML = card.dataset.ptTitle;
        descEl.innerHTML = card.dataset.ptDesc;
        drawerEl.innerHTML = card.dataset.ptDrawer;
      }
      if (btnEl) {
        var isOpen = drawerEl.classList.contains("open");
        btnEl.textContent = lang === "en"
          ? (isOpen ? "- hide details" : "+ technical details")
          : (isOpen ? "- ocultar detalhes" : "+ detalhes técnicos");
      }
    });

    renderFlagship();
    renderGitHubBadges();
    syncThemeBtn();
    try { localStorage.setItem("teylon_portfolio_lang", lang); } catch (e) {}
  }

  function applyProjectFilters() {
    var searchEl = document.getElementById("proj-search");
    var q = searchEl ? searchEl.value.trim().toLowerCase() : "";
    var gridCards = document.querySelectorAll(".project-card");
    var featuredEl = document.getElementById("featured-flagship");
    var visibleCount = 0;

    if (featuredEl) {
      var featCat = activeFlagship === "ubuntu" ? "mobile" : "web";
      var featText = featuredEl.textContent.toLowerCase();
      var featTags = Array.from(featuredEl.querySelectorAll(".tag")).map(function (el) { return el.textContent.toLowerCase(); });
      var showFeat =
        (activeCategory === "all" || featCat === activeCategory) &&
        (!activeTag || featTags.indexOf(activeTag) !== -1) &&
        (!q || featText.indexOf(q) !== -1);
      featuredEl.classList.toggle("hidden", !showFeat);
    }

    gridCards.forEach(function (card) {
      var cat = card.getAttribute("data-cat");
      var tags = Array.from(card.querySelectorAll(".tag")).map(function (el) { return el.textContent.toLowerCase(); });
      var text = card.textContent.toLowerCase();
      var show =
        (activeCategory === "all" || cat === activeCategory) &&
        (!activeTag || tags.indexOf(activeTag) !== -1) &&
        (!q || text.indexOf(q) !== -1);
      card.classList.toggle("hidden", !show);
      if (show) visibleCount++;
    });

    var emptyEl = document.getElementById("proj-empty");
    if (emptyEl) {
      var featVisible = featuredEl && !featuredEl.classList.contains("hidden");
      emptyEl.style.display = (visibleCount === 0 && !featVisible) ? "block" : "none";
      emptyEl.textContent = currentLang === "en"
        ? "No projects match the current filter."
        : "Nenhum projeto encontrado com o filtro atual.";
    }

    var chipEl = document.getElementById("active-tag-chip");
    if (chipEl) {
      if (activeTag) {
        chipEl.style.display = "inline-flex";
        chipEl.innerHTML = "#" + escapeHtml(activeTag) + " &times;";
      } else {
        chipEl.style.display = "none";
      }
    }

    document.querySelectorAll(".tag-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tag") === activeTag);
    });
  }

  // Live GitHub API cache (1 hour TTL)
  function renderGitHubBadges() {
    var specEl = document.getElementById("gh-stats-val");
    if (specEl) {
      if (ghCachedRepos._publicRepos) {
        specEl.textContent = currentLang === "en"
          ? ghCachedRepos._publicRepos + " public repos · live API"
          : ghCachedRepos._publicRepos + " repos públicos · API ao vivo";
      } else {
        specEl.textContent = currentLang === "en"
          ? "github.com/teylonkkjk · open source"
          : "github.com/teylonkkjk · código aberto";
      }
    }

    document.querySelectorAll(".proj-gh-meta").forEach(function (el) {
      var repoName = el.getAttribute("data-repo");
      var info = ghCachedRepos[repoName];
      if (!info) return;
      var d = new Date(info.updatedAt);
      if (Number.isNaN(d.getTime())) return;
      var mm = String(d.getMonth() + 1).padStart(2, "0");
      var yyyy = d.getFullYear();
      var stars = info.stars > 0 ? " · ★ " + info.stars : "";
      el.textContent = (currentLang === "en" ? "updated " : "atualizado ") + mm + "/" + yyyy + stars;
    });
  }

  function loadGitHubStats() {
    var CACHE_KEY = "teylon_gh_stats_v1";
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.ts < 3600 * 1000 && parsed.data) {
          ghCachedRepos = parsed.data;
          renderGitHubBadges();
          return;
        }
      }
    } catch (e) {}

    if (typeof fetch !== "function") return;
    Promise.all([
      fetch("https://api.github.com/users/" + GITHUB_USER).then(function (r) { return r.ok ? r.json() : null; }),
      fetch("https://api.github.com/users/" + GITHUB_USER + "/repos?per_page=100&sort=updated").then(function (r) { return r.ok ? r.json() : null; })
    ])
      .then(function (res) {
        var user = res[0];
        var repos = res[1];
        var map = {};
        if (user && typeof user.public_repos === "number") {
          map._publicRepos = user.public_repos;
        }
        if (Array.isArray(repos)) {
          repos.forEach(function (r) {
            if (r && r.name) {
              map[r.name] = {
                updatedAt: r.pushed_at || r.updated_at,
                stars: r.stargazers_count || 0
              };
            }
          });
        }
        ghCachedRepos = map;
        renderGitHubBadges();
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: map })); } catch (e) {}
      })
      .catch(function () {});
  }

  // Case Study Modal
  var openCaseStudy = function () {};
  function initCaseStudyModal() {
    var modal = document.getElementById("cs-modal");
    var closeBtn = document.getElementById("cs-close");
    if (!modal) return;

    openCaseStudy = function (id) {
      var item = CASE_STUDIES[id];
      if (!item) return;
      var copy = item[currentLang];
      document.getElementById("cs-kicker").textContent = copy.kicker;
      document.getElementById("cs-title").textContent = copy.title;
      document.getElementById("cs-h-prob").textContent = currentLang === "en" ? "The Challenge" : "O Problema";
      document.getElementById("cs-h-arch").textContent = currentLang === "en" ? "Architecture" : "Arquitetura";
      document.getElementById("cs-h-dec").textContent = currentLang === "en" ? "Technical Decisions" : "Decisões Técnicas";
      document.getElementById("cs-h-imp").textContent = currentLang === "en" ? "Outcome & Verification" : "Resultado & Verificação";
      document.getElementById("cs-prob").textContent = copy.problem;
      document.getElementById("cs-arch").textContent = copy.architecture;
      document.getElementById("cs-imp").textContent = copy.impact;
      document.getElementById("cs-dec").innerHTML = copy.decisions.map(function (d) { return "<li>" + escapeHtml(d) + "</li>"; }).join("");
      document.getElementById("cs-mockup").innerHTML = renderMockup(item.mockup);
      var repoEl = document.getElementById("cs-repo");
      repoEl.href = item.repo;
      repoEl.textContent = currentLang === "en" ? "Open Repository on GitHub ↗" : "Abrir Repositório no GitHub ↗";
      modal.classList.add("open");
    };

    function close() { modal.classList.remove("open"); }
    if (closeBtn) closeBtn.addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-case]");
      if (!btn) return;
      openCaseStudy(btn.getAttribute("data-case"));
    });
  }

  // Mini Interactive Terminal
  var openTerminalModal = function () {};
  function initTerminalModal() {
    var modal = document.getElementById("term-modal");
    var openBtn = document.getElementById("open-term");
    var closeBtn = document.getElementById("term-close");
    var outEl = document.getElementById("term-output");
    var inputEl = document.getElementById("term-input");
    if (!modal || !outEl || !inputEl) return;

    var hist = [];
    var histIdx = 0;

    function println(htmlText) {
      var div = document.createElement("div");
      div.className = "term-line";
      div.innerHTML = htmlText;
      outEl.appendChild(div);
      outEl.scrollTop = outEl.scrollHeight;
    }

    function bootMessage() {
      outEl.innerHTML = "";
      println('<span class="term-accent">Ubuntu 26.04 Portfolio Shell</span> · ' + (currentLang === "en" ? "type" : "digite") + ' <strong>help</strong>');
    }

    function runCommand(raw) {
      var cmd = raw.trim();
      if (!cmd) return;
      hist.push(cmd);
      histIdx = hist.length;
      println('<span class="term-prompt">teylon@portfolio:~$</span> ' + escapeHtml(cmd));

      var low = cmd.toLowerCase();
      if (low === "help" || low === "?") {
        println(currentLang === "en"
          ? "Available: <span class='term-accent'>whoami</span>, <span class='term-accent'>neofetch</span>, <span class='term-accent'>ls</span>, <span class='term-accent'>skills</span>, <span class='term-accent'>now</span>, <span class='term-accent'>cv</span>, <span class='term-accent'>contact</span>, <span class='term-accent'>theme</span>, <span class='term-accent'>lang</span>, <span class='term-accent'>clear</span>, <span class='term-accent'>exit</span>"
          : "Comandos: <span class='term-accent'>whoami</span>, <span class='term-accent'>neofetch</span>, <span class='term-accent'>ls</span>, <span class='term-accent'>skills</span>, <span class='term-accent'>now</span>, <span class='term-accent'>cv</span>, <span class='term-accent'>contact</span>, <span class='term-accent'>theme</span>, <span class='term-accent'>lang</span>, <span class='term-accent'>clear</span>, <span class='term-accent'>exit</span>");
      } else if (low === "whoami") {
        println("Teylon Carvalho Oliveira — Full Stack &amp; iOS Developer · B.Sc. Computer Science @ UNINASSAU (2028) · Teresina, Brazil");
      } else if (low === "neofetch") {
        println("<pre class='term-pre'>" +
          "  _   _     OS: Portfolio Ubuntu Edition\n" +
          " (o_o)    Host: portifolio-sigma-khaki.vercel.app\n" +
          " // \\\\    Stack: Python · Django · Next.js · Swift\n" +
          " V_/_     Repos: 12 featured projects (Web, iOS, AI)\n" +
          "          CVs: PT-BR & EN PDFs ready" +
          "</pre>");
      } else if (low === "ls" || low === "projects" || low === "ls projetos") {
        println("01. Vértice Finanças (Next.js, Prisma, RTC API)<br>02. VagaPulse (FastAPI, Celery, Redis, Next.js, Docker)<br>03. Cortex iOS (React 19, Capacitor, Notion+Obsidian)<br>04. Ubuntu 26.04 Mobile (React 19, Capacitor, Swift iOS)<br>05. NexoFin iOS (React, Capacitor, Offline)<br>06-12. TechStore, Taskflow, TT-ANABOLIC, OSTREMBOLONO, Terça Feira, Chatbot Local, NTO Overdrive");
      } else if (low === "skills") {
        println("Back-end: Python, FastAPI, Django/DRF, Celery, Node.js, PostgreSQL, Redis, SQLite, Prisma<br>Front &amp; iOS: TypeScript, Next.js, React, Capacitor, Swift<br>AI &amp; DevOps: n8n, Ollama, Whisper, ChromaDB, Pytest, Vitest, Docker, GitHub Actions");
      } else if (low === "now") {
        println(currentLang === "en"
          ? "Focus: Native iOS apps via Capacitor+Swift, offline AI tool-calling workflows, and CS degree."
          : "Foco atual: Apps nativos iOS com Capacitor+Swift, agentes de IA offline e Ciência da Computação.");
      } else if (low === "cv") {
        println('<a class="term-accent" href="' + CV_PT_URL + '" target="_blank">→ Teylon-Oliveira-CV-PT.pdf</a> &nbsp;|&nbsp; <a class="term-accent" href="' + CV_EN_URL + '" target="_blank">→ Teylon-Oliveira-CV-EN.pdf</a>');
      } else if (low === "contact") {
        println("Email: " + EMAIL + " · GitHub: github.com/teylonkkjk · LinkedIn: linkedin.com/in/teylonoliveira");
      } else if (low === "theme") {
        document.getElementById("theme-toggle").click();
        println("✓ Tema alternado / Theme toggled.");
      } else if (low === "lang") {
        applyLanguage(currentLang === "pt" ? "en" : "pt");
        println("✓ Language: " + currentLang.toUpperCase());
      } else if (low === "clear") {
        outEl.innerHTML = "";
      } else if (low === "exit") {
        close();
      } else {
        println('<span style="color:#f87171;">bash: ' + escapeHtml(cmd) + ': command not found</span> (try <strong>help</strong>)');
      }
    }

    function open() {
      if (!outEl.children.length) bootMessage();
      modal.classList.add("open");
      inputEl.focus();
    }
    function close() { modal.classList.remove("open"); }
    openTerminalModal = open;

    if (openBtn) openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });

    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var val = inputEl.value;
        inputEl.value = "";
        runCommand(val);
      } else if (e.key === "ArrowUp" && histIdx > 0) {
        e.preventDefault();
        histIdx--;
        inputEl.value = hist[histIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (histIdx < hist.length - 1) {
          histIdx++;
          inputEl.value = hist[histIdx];
        } else {
          histIdx = hist.length;
          inputEl.value = "";
        }
      } else if (e.key === "Escape") {
        close();
      }
    });

    document.querySelectorAll(".term-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        runCommand(chip.getAttribute("data-tcmd"));
        inputEl.focus();
      });
    });
  }

  function copyRecruiterSummary(btn) {
    var text = currentLang === "en"
      ? "Teylon Carvalho Oliveira — Full Stack & Mobile iOS Developer\nStack: Python (FastAPI & Django), Celery, Redis, TypeScript, Next.js, React, Capacitor/Swift (iOS), PostgreSQL, Prisma, Docker, Ollama/n8n.\nPortfolio: https://portifolio-sigma-khaki.vercel.app\nCV (EN): https://portifolio-sigma-khaki.vercel.app/cv/Teylon-Oliveira-CV-EN.pdf\nGitHub: https://github.com/teylonkkjk | LinkedIn: https://www.linkedin.com/in/teylonoliveira/ | Email: oteylon84@gmail.com"
      : "Teylon Carvalho Oliveira — Desenvolvedor Full Stack & Mobile iOS\nStack: Python (FastAPI & Django), Celery, Redis, TypeScript, Next.js, React, Capacitor/Swift (iOS), PostgreSQL, Prisma, Docker, Ollama/n8n.\nPortfólio: https://portifolio-sigma-khaki.vercel.app\nCV (PT): https://portifolio-sigma-khaki.vercel.app/cv/Teylon-Oliveira-CV-PT.pdf\nGitHub: https://github.com/teylonkkjk | LinkedIn: https://www.linkedin.com/in/teylonoliveira/ | E-mail: oteylon84@gmail.com";
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    if (btn) {
      var orig = btn.textContent;
      btn.textContent = currentLang === "en" ? "✓ Summary copied!" : "✓ Resumo copiado!";
      setTimeout(function () {
        btn.textContent = I18N_TEXT[currentLang]["cont-pitch"] || orig;
      }, 2000);
    }
  }

  function initDom() {
    // Theme toggle
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", next);
        try { localStorage.setItem("teylon_portfolio_theme", next ? "dark" : "light"); } catch (e) {}
        syncThemeBtn();
      });
    }

    // Language toggle
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(currentLang === "pt" ? "en" : "pt");
      });
    }

    // Copy mail
    var mailBtn = document.getElementById("copy-mail-btn");
    var mailLabel = document.getElementById("copy-mail-label");
    if (mailBtn && mailLabel) {
      mailBtn.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(EMAIL);
        mailLabel.textContent = (currentLang === "en" ? "copied: " : "copiado: ") + EMAIL;
        setTimeout(function () { mailLabel.textContent = EMAIL; }, 1800);
      });
    }

    // Copy recruiter pitch
    var pitchBtn = document.getElementById("copy-recruiter-btn");
    if (pitchBtn) {
      pitchBtn.addEventListener("click", function () {
        copyRecruiterSummary(pitchBtn);
      });
    }

    // Clock + Scroll progress + Scroll spy
    var clockEl = document.getElementById("clock-label");
    function updateClock() {
      if (!clockEl) return;
      try {
        var t = new Date().toLocaleTimeString("pt-BR", {
          timeZone: "America/Fortaleza",
          hour: "2-digit",
          minute: "2-digit"
        });
        clockEl.textContent = (currentLang === "en" ? "Teresina, Brazil · " : "Teresina, Piauí · ") + t;
      } catch (e) {}
    }
    updateClock();
    setInterval(updateClock, 30000);

    var scrollBar = document.getElementById("scroll-bar");
    var navLinks = document.querySelectorAll(".nav-link");
    var sections = ["projetos", "stack", "agora", "trajetoria", "contato"].map(function (id) {
      return document.getElementById(id);
    });

    function onScroll() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0 && scrollBar) scrollBar.style.width = Math.min(100, (window.scrollY / h) * 100) + "%";
      var y = window.scrollY + 130;
      var active = "";
      sections.forEach(function (s) {
        if (s && s.offsetTop <= y) active = s.id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + active);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll reveal
    var reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (e) { e.classList.add("visible"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06 });
      reveals.forEach(function (e) { io.observe(e); });
    }

    // Dual Flagship Switcher
    document.querySelectorAll(".flagship-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeFlagship = tab.getAttribute("data-flagship");
        renderFlagship();
        applyProjectFilters();
      });
    });

    // Category filter buttons
    var filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        applyProjectFilters();
      });
    });

    // Search bar + Active Tag chip + Clickable tags
    var searchEl = document.getElementById("proj-search");
    if (searchEl) {
      searchEl.addEventListener("input", applyProjectFilters);
    }
    var chipEl = document.getElementById("active-tag-chip");
    if (chipEl) {
      chipEl.addEventListener("click", function () {
        activeTag = "";
        applyProjectFilters();
      });
    }
    document.addEventListener("click", function (e) {
      var tagBtn = e.target.closest(".tag-btn");
      if (!tagBtn) return;
      var clicked = tagBtn.getAttribute("data-tag");
      activeTag = activeTag === clicked ? "" : clicked;
      applyProjectFilters();
    });

    // Drawers
    document.querySelectorAll(".proj-details-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var drawer = btn.nextElementSibling;
        var open = drawer.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = currentLang === "en"
          ? (open ? "- hide details" : "+ technical details")
          : (open ? "- ocultar detalhes" : "+ detalhes técnicos");
      });
    });

    initCaseStudyModal();
    initTerminalModal();

    // Command Palette (Ctrl+K)
    var modal = document.getElementById("cmd-modal");
    var openCmdBtn = document.getElementById("open-cmd");
    var cmdInput = document.getElementById("cmd-search");
    var cmdList = document.getElementById("cmd-results");
    var selectedIdx = 0;

    function getCommands() {
      var en = currentLang === "en";
      return [
        { label: en ? "Open Interactive Terminal (>_)" : "Abrir Terminal Interativo (>_)", hint: "shell", run: function () { openTerminalModal(); } },
        { label: en ? "Toggle Language (PT / EN)" : "Alternar Idioma (PT / EN)", hint: "i18n", run: function () { applyLanguage(en ? "pt" : "en"); } },
        { label: en ? "Download Resume PDF (English)" : "Baixar Currículo PDF (Português)", hint: "pdf", run: function () { window.open(en ? CV_EN_URL : CV_PT_URL, "_blank"); } },
        { label: en ? "Download Resume PDF (Portuguese)" : "Baixar Currículo PDF (Inglês)", hint: "pdf", run: function () { window.open(en ? CV_PT_URL : CV_EN_URL, "_blank"); } },
        { label: en ? "Case Study: Vértice Finanças" : "Case Study: Vértice Finanças", hint: "case", run: function () { openCaseStudy("vertice"); } },
        { label: en ? "Case Study: VagaPulse (Python + Docker)" : "Case Study: VagaPulse (Python + Docker)", hint: "case", run: function () { openCaseStudy("vagapulse"); } },
        { label: en ? "Case Study: Cortex iOS (Notion + Obsidian)" : "Case Study: Cortex iOS (Notion + Obsidian)", hint: "case", run: function () { openCaseStudy("cortex"); } },
        { label: en ? "Case Study: Ubuntu 26.04 Mobile iOS" : "Case Study: Ubuntu 26.04 Mobile iOS", hint: "case", run: function () { openCaseStudy("ubuntu"); } },
        { label: en ? "Case Study: NexoFin iOS" : "Case Study: NexoFin iOS", hint: "case", run: function () { openCaseStudy("nexofin"); } },
        { label: en ? "Copy recruiter summary" : "Copiar resumo p/ recrutador", hint: "clipboard", run: function () { copyRecruiterSummary(document.getElementById("copy-recruiter-btn")); } },
        { label: en ? "Go to Projects" : "Ir para Projetos", hint: "#projetos", run: function () { location.hash = "#projetos"; } },
        { label: en ? "Go to Tech Stack" : "Ir para Stack técnica", hint: "#stack", run: function () { location.hash = "#stack"; } },
        { label: en ? "Go to /now" : "Ir para Agora (/now)", hint: "#agora", run: function () { location.hash = "#agora"; } },
        { label: en ? "Go to Background" : "Ir para Experiência & Formação", hint: "#trajetoria", run: function () { location.hash = "#trajetoria"; } },
        { label: en ? "Go to Contact" : "Ir para Contato", hint: "#contato", run: function () { location.hash = "#contato"; } },
        { label: en ? "Toggle Dark / Light Theme" : "Alternar tema claro / escuro", hint: "theme", run: function () { document.getElementById("theme-toggle").click(); } },
        { label: en ? "Copy e-mail (" + EMAIL + ")" : "Copiar e-mail (" + EMAIL + ")", hint: "clipboard", run: function () { document.getElementById("copy-mail-btn").click(); } },
        { label: "GitHub (teylonkkjk)", hint: "externo", run: function () { window.open("https://github.com/teylonkkjk", "_blank"); } },
        { label: "Vértice Finanças (GitHub)", hint: "repo", run: function () { window.open("https://github.com/teylonkkjk/vertice-financas", "_blank"); } },
        { label: "VagaPulse (GitHub)", hint: "repo", run: function () { window.open("https://github.com/teylonkkjk/vagapulse", "_blank"); } },
        { label: "Cortex iOS (GitHub)", hint: "repo", run: function () { window.open("https://github.com/teylonkkjk/cortex-ios", "_blank"); } },
        { label: "Ubuntu 26.04 Mobile (GitHub)", hint: "repo", run: function () { window.open("https://github.com/teylonkkjk/ubuntu-mobile-ios", "_blank"); } },
        { label: "NexoFin iOS (GitHub)", hint: "repo", run: function () { window.open("https://github.com/teylonkkjk/nexofin-ios", "_blank"); } },
        { label: "TechStore (GitHub)", hint: "repo", run: function () { window.open("https://github.com/teylonkkjk/Tech-Store", "_blank"); } },
        { label: "LinkedIn", hint: "externo", run: function () { window.open("https://www.linkedin.com/in/teylonoliveira/", "_blank"); } }
      ];
    }

    function getFilteredCmds() {
      var q = cmdInput.value.trim().toLowerCase();
      var list = getCommands();
      if (!q) return list;
      return list.filter(function (c) {
        return c.label.toLowerCase().indexOf(q) !== -1 || c.hint.toLowerCase().indexOf(q) !== -1;
      });
    }

    function renderCmds() {
      var items = getFilteredCmds();
      if (selectedIdx >= items.length) selectedIdx = 0;
      cmdList.innerHTML = "";
      if (!items.length) {
        cmdList.innerHTML = '<div class="cmd-item"><span>' + (currentLang === "en" ? "No command found" : "Nenhum comando encontrado") + '</span></div>';
        return;
      }
      items.forEach(function (cmd, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmd-item" + (idx === selectedIdx ? " selected" : "");
        btn.innerHTML = "<span>" + escapeHtml(cmd.label) + "</span><small>" + escapeHtml(cmd.hint) + "</small>";
        btn.addEventListener("click", function () {
          closeCmd();
          cmd.run();
        });
        cmdList.appendChild(btn);
      });
    }

    function openCmd() {
      modal.classList.add("open");
      cmdInput.value = "";
      selectedIdx = 0;
      renderCmds();
      cmdInput.focus();
    }
    function closeCmd() { modal.classList.remove("open"); }

    if (openCmdBtn) openCmdBtn.addEventListener("click", openCmd);
    if (modal) {
      modal.addEventListener("click", function (e) { if (e.target === modal) closeCmd(); });
    }
    if (cmdInput) {
      cmdInput.addEventListener("input", function () {
        selectedIdx = 0;
        renderCmds();
      });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        modal.classList.contains("open") ? closeCmd() : openCmd();
        return;
      }
      if (!modal.classList.contains("open")) return;
      var items = getFilteredCmds();
      if (e.key === "Escape") closeCmd();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = items.length ? (selectedIdx + 1) % items.length : 0;
        renderCmds();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = items.length ? (selectedIdx - 1 + items.length) % items.length : 0;
        renderCmds();
      } else if (e.key === "Enter" && items[selectedIdx]) {
        e.preventDefault();
        closeCmd();
        items[selectedIdx].run();
      }
    });

    applyLanguage(currentLang);
    applyProjectFilters();
    loadGitHubStats();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDom);
  } else {
    initDom();
  }
})();

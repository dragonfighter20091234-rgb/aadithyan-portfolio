export const services = [

  {

    title: "Software Development",

    description:

      "Reliable tools and systems designed around how your work actually gets done.",

    items: [

      "Custom software development",

      "Desktop applications",

      "Android applications",

      "API development and integration",

      "Database design and management",

      "Software automation",

      "Custom management systems",

      "Backend development",

    ],

  },

  {

    title: "Web Development",

    description:

      "Fast, responsive sites and web products made for real people and real goals.",

    items: [

      "Full-stack web development",

      "Frontend development",

      "Backend development",

      "Business websites",

      "Portfolio websites",

      "Landing pages",

      "E-commerce websites",

      "SaaS applications",

      "Custom web applications",

      "Interactive 3D websites",

      "Website optimization and maintenance",

    ],

  },

  {

    title: "AI Development",

    description:

      "Useful AI features grounded in your data, your workflows, and your users.",

    items: [

      "AI chatbot development",

      "Custom AI assistants and agents",

      "LLM integration",

      "RAG-based knowledge assistants and systems",

      "AI workflow automation",

      "AI API integration",

      "Document intelligence systems",

      "Local AI solutions",

      "Voice AI assistants",

    ],

  },

  {

    title: "Apps, Design, and Automation",

    description:

      "Connected experiences that make everyday work simpler across screens and teams.",

    items: [

      "iOS applications",

      "Cross-platform applications",

      "Dashboard applications",

      "Internal business tools",

      "Website and app interface design",

      "Interactive prototypes",

      "Design systems",

      "Website redesign",

      "Business workflow automation",

      "API integrations",

      "Telegram bots",

      "Discord bots",

      "Custom productivity tools",

    ],

  },

];



export const projects = [

  {

    title: "TaskFlow",

    summary: "A focused project workspace with a task board, progress views, and shared PostgreSQL-backed projects.",

    art: "art-aurora",

    artLabel: "OPEN SOURCE · GITHUB",

    year: "2026",

    role: "Product design & development",

    stack: "Next.js · TypeScript · Prisma · PostgreSQL",

    description: "TaskFlow brings project work into a clear board and list workspace. It includes task search and filtering, project and assignee assignment, browser-persisted demo data, and an authenticated PostgreSQL-backed mode with membership checks.",

    sourceUrl: "https://github.com/dragonfighter20091234-rgb/taskflow",

    liveUrl: "https://taskflow-zmux.netlify.app/",

  },

  {

    title: "RepoMind",

    summary: "A repository briefing tool that maps a public codebase’s stack, key paths, and project signals.",

    art: "art-grid",

    artLabel: "OPEN SOURCE · GITHUB",

    year: "2026",

    role: "Product design & development",

    stack: "Next.js · TypeScript · FastAPI · Python",

    description: "RepoMind turns a public GitHub repository into a navigable briefing with language data, detected frameworks, key paths, and transparent project signals. Its optional AI brief falls back to a clearly labelled metadata summary when no API key is configured.",

    sourceUrl: "https://github.com/dragonfighter20091234-rgb/repomind",

    liveUrl: "https://6b10efc91402a7173e3c2daf--repomind-xpna.netlify.app/",

  },

  {

    title: "Apiary API Playground",

    summary: "A local API workspace for composing requests, inspecting responses, and replaying a saved collection.",

    art: "art-orbit",

    artLabel: "OPEN SOURCE · GITHUB",

    year: "2026",

    role: "Product design & development",

    stack: "React · TypeScript · Express · Vitest",

    description: "Apiary provides a focused request builder for GET, POST, PUT, PATCH, and DELETE calls against a bundled demo service. It supports response inspection, local history, and validated collection import and export. Requests are limited to the local demo API.",

    sourceUrl: "https://github.com/dragonfighter20091234-rgb/api-playground",

    liveUrl: "https://api-playground-s7ym.netlify.app/",

  },

  {

    title: "CollabWrite",

    summary: "A real-time writing room with rich-text editing, live collaborator cursors, and restorable revisions.",

    art: "art-aurora",

    artLabel: "OPEN SOURCE · GITHUB",

    year: "2026",

    role: "Product design & development",

    stack: "Next.js · TypeScript · Tiptap · Yjs",

    description: "CollabWrite combines a document-first workspace with live multi-user editing, presence, shareable rooms, and named revision snapshots. It runs with in-memory history for local use and supports PostgreSQL persistence when configured.",

    sourceUrl: "https://github.com/dragonfighter20091234-rgb/collabwrite",

  },

  {
    title: "DocuChat",
    summary: "A local-first PDF workspace that answers questions with page-linked evidence.",
    art: "art-grid",
    artLabel: "OPEN SOURCE · GITHUB",
    year: "2026",
    role: "Product design & development",
    stack: "Next.js · TypeScript · FastAPI · SQLite FTS5",
    description: "DocuChat extracts text from uploaded PDFs, finds supporting passages with SQLite FTS5 or optional embeddings, and returns answers with page citations. Original PDF bytes are discarded after extraction; the single-user MVP is intended to run locally.",
    sourceUrl: "https://github.com/dragonfighter20091234-rgb/docuchat",
  },
  {
    title: "MiniDB",
    summary: "A compact SQL learning engine with persistent snapshots, sorted indexes, and rollbackable transactions.",
    art: "art-orbit",
    artLabel: "OPEN SOURCE · GITHUB",
    year: "2026",
    role: "Database design & development",
    stack: "Python · SQL parser · bisect indexes · JSON storage",
    description: "MiniDB implements a documented SQL subset with typed tables, constraints, filtered queries, equality and range indexes, EXPLAIN output, and explicit BEGIN/COMMIT/ROLLBACK transactions. It is a single-process educational engine with a Python API and CLI.",
    sourceUrl: "https://github.com/dragonfighter20091234-rgb/minidb",
  },
  {
    title: "ExpenseFlow",
    summary: "A thoughtful personal finance dashboard for clearer spending, category budgets, and month-to-month habits.",
    art: "art-aurora",
    artLabel: "OPEN SOURCE · GITHUB",
    year: "2026",
    role: "Product design & development",
    stack: "Next.js · TypeScript · Prisma · PostgreSQL",
    description: "ExpenseFlow tracks income and expenses, shows cumulative cash flow and category spending, monitors monthly budget progress, and exports searchable transactions to CSV. The demo persists in the browser, with an optional PostgreSQL API for a private single-user setup.",
    sourceUrl: "https://github.com/dragonfighter20091234-rgb/expenseflow",
  },
  {
    title: "SearchEngine",
    summary: "A compact information-retrieval lab for indexing a reading library and exploring relevance-ranked search.",
    art: "art-grid",
    artLabel: "OPEN SOURCE · GITHUB",
    year: "2026",
    role: "Search systems & product development",
    stack: "Python · FastAPI · SQLite · React · TypeScript",
    description: "SearchEngine indexes a curated document set, ranks keyword matches with BM25, and explains results with snippets and matched-term highlights. It includes prefix suggestions, category and year filters, and recent search history.",
    sourceUrl: "https://github.com/dragonfighter20091234-rgb/searchengine",
  },
  {
    title: "Markdown Studio",
    summary: "A calm Markdown workspace with live preview, document management, and portable exports.",
    art: "art-orbit",
    artLabel: "OPEN SOURCE · GITHUB",
    year: "2026",
    role: "Product design & development",
    stack: "React · TypeScript · CodeMirror · Tailwind CSS",
    description: "Markdown Studio pairs a syntax-aware editor with a sanitized live preview. It keeps drafts in the browser, supports multiple documents, and exports Markdown or standalone HTML.",
    sourceUrl: "https://github.com/dragonfighter20091234-rgb/markdown-studio",
  },
  {
    title: "SupportBot",
    summary: "A customer-support workspace with grounded answers, a searchable help center, and an actionable team inbox.",
    art: "art-aurora",
    artLabel: "OPEN SOURCE · GITHUB",
    year: "2026",
    role: "Product design & development",
    stack: "Python · FastAPI · Next.js · PostgreSQL · OpenAI API",
    description: "SupportBot retrieves policy passages for grounded answers, shows the sources it used, tracks conversation history and feedback, and provides a dashboard for support teams. It runs without an AI key in grounded demo mode and supports optional PostgreSQL persistence.",
    sourceUrl: "https://github.com/dragonfighter20091234-rgb/supportbot",
  },
];

export const technologies = [

  "JavaScript",

  "TypeScript",

  "Three.js",

  "Node.js",

  "React",

  "Python",

  "Figma",

  "GSAP",

  "PostgreSQL",

  "WebGL",

];



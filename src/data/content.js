/* ═══════════════════════════════════════════════════════════════════
   EDIT THIS FILE: everything on the site reads from here.
   The projects below are your real, live builds. The descriptions were
   written from the deployed apps themselves, so they should be accurate,
   but read them and correct anything I got wrong.
   ═══════════════════════════════════════════════════════════════════ */

export const profile = {
  name: "Hassam Ali",
  role: "AI & ML Engineer",
  tagline: ["I build AI that", "does the work."],
  // location and availability are not rendered anywhere at the moment.
  // The hero used to show them above the name. Kept so that line is one
  // edit away from coming back; About states the location in its own words.
  location: "Pakistan · GMT+5 · Working worldwide",
  // Save your headshot as public/portrait.jpg (square-ish crop, head and
  // shoulders, ~800px). Until it exists, the hero falls back to a monogram.
  portrait: "/portrait.jpg",
  summary:
    "BS Artificial Intelligence student and freelance engineer. I design agentic AI systems, train ML and deep learning models, and wire up the automation, scraping and APIs that turn them into something a business can actually run on. Everything below is live. Open it and click around.",
  availability: "Available for freelance work",
  links: {
    upwork: "https://www.upwork.com/freelancers/~012f46986568f142fd",
    github: "https://github.com/Hassamalidev",
    linkedin: "https://www.linkedin.com/in/hassam-ali-baig-a6449a338/",
    email: "hassammirza196@gmail.com",
    // Drop a resume.pdf into public/ to make this link live
    resume: "/resume.pdf",
  },
};

export const stats = [
  { value: "9", label: "Live projects you can open" },
  { value: "100", label: "ML models in one browser app" },
  { value: "3", label: "Clouds deployed on" },
  { value: "< 12h", label: "Average reply time" },
];

export const marquee = [
  "Python",
  "LangGraph",
  "PyTorch",
  "FastAPI",
  "React",
  "TensorFlow",
  "CrewAI",
  "Pandas",
  "n8n",
  "LangChain",
  ".NET",
  "NumPy",
  "Scrapy",
  "Pyodide",
  "Playwright",
  "Claude Agent SDK",
];

export const services = [
  {
    index: "01",
    title: "Agentic AI Systems",
    blurb:
      "Multi-agent workflows that research, decide and act, not just chat. Tool calling, memory, retries, and human checkpoints where they matter.",
    bullets: [
      "LangChain & LangGraph state machines",
      "CrewAI role-based agent teams",
      "RAG over your own documents",
      "n8n workflow orchestration",
    ],
    deliverable: "A running agent, documented, with a handover call",
  },
  {
    index: "02",
    title: "Machine Learning & Deep Learning",
    blurb:
      "From a messy CSV to a model you can trust. I handle framing the problem, the features, the training loop, and the honest evaluation.",
    bullets: [
      "Classification, regression, forecasting",
      "CNNs, transformers, fine-tuning",
      "TensorFlow & PyTorch",
      "Evaluation you can defend to a stakeholder",
    ],
    deliverable: "Trained model, metrics report, inference API",
  },
  {
    index: "03",
    title: "Data Analysis & Visualisation",
    blurb:
      "Cleaning, joining and interrogating data until it says something useful, then making that finding impossible to misread.",
    bullets: [
      "Pandas & NumPy pipelines",
      "Matplotlib & Seaborn reporting",
      "Exploratory analysis and statistical testing",
      "Dashboards and scheduled reports",
    ],
    deliverable: "Notebook, clean dataset, written findings",
  },
  {
    index: "04",
    title: "Scraping & Automation",
    blurb:
      "If a person is copying between two tabs, it should be a script. I build collectors and automations that keep running after I leave.",
    bullets: [
      "Scrapy, BeautifulSoup, Playwright",
      "Proxy rotation, retries, rate limits",
      "Scheduled jobs, audit logs and alerting",
      "Clean structured output: CSV, database or API",
    ],
    deliverable: "Scheduled scraper and a monitored data feed",
  },
  {
    index: "05",
    title: "APIs & Web Apps",
    blurb:
      "The layer that makes a model usable. Typed endpoints, sane errors, real auth, and a front end that stays out of the way.",
    bullets: [
      "FastAPI services with auth and docs",
      ".NET / ASP.NET backends",
      "React interfaces with role-based access",
      "Docker deployment",
    ],
    deliverable: "Deployed API, front end, OpenAPI docs",
  },
  {
    index: "06",
    title: "AI Consulting for Small Teams",
    blurb:
      "A short engagement to find where AI actually pays for itself in your business, and where it plainly does not.",
    bullets: [
      "Workflow audit",
      "Build versus buy recommendation",
      "Cost and latency estimates",
      "A prioritised roadmap",
    ],
    deliverable: "Written roadmap and a walkthrough session",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "C#", "JavaScript", "SQL", "TypeScript"],
  },
  {
    title: "Agentic AI",
    items: [
      "LangChain",
      "LangGraph",
      "CrewAI",
      "Claude Agent SDK",
      "n8n",
      "RAG",
      "Vector DBs",
    ],
  },
  {
    title: "ML & Deep Learning",
    items: [
      "TensorFlow",
      "PyTorch",
      "scikit-learn",
      "Keras",
      "Transformers",
      "OpenCV",
    ],
  },
  {
    title: "Data",
    items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Jupyter", "Parquet"],
  },
  {
    title: "Backend & Web",
    items: ["FastAPI", ".NET / ASP.NET", "React", "REST", "WebSockets", "PostgreSQL"],
  },
  {
    title: "Automation & Scraping",
    items: ["Scrapy", "BeautifulSoup", "Selenium", "Playwright", "Requests", "Cron"],
  },
  {
    title: "MLOps & Deploy",
    items: [
      "MLOps",
      "Docker",
      "Model serving",
      "Vercel",
      "Render",
      "Cloudflare Workers",
      "Git",
    ],
  },
];

/* Filter chips above the project list. "All" is added automatically. */
export const projectFilters = [
  "Agentic AI",
  "Machine Learning",
  "Data & Automation",
  "Full-Stack Apps",
];

export const projects = [
  {
    index: "01",
    title: "Local ML Studio",
    kind: "Machine Learning",
    year: "2025",
    summary:
      "A full machine learning workbench that runs entirely inside the browser tab: around 100 scikit-learn estimators, trained on your own file, with nothing uploaded anywhere.",
    problem:
      "Trying a model on your own data usually means installing Python, resolving dependencies, and handing your spreadsheet to somebody else's server. Most people stop at step one.",
    approach:
      "scikit-learn runs client-side through Pyodide and WebAssembly. The app covers classification, regression, clustering, dimensionality reduction and anomaly detection, and starts every run against a dummy baseline so you can see whether the real model actually beat guessing. Results come back as a confusion matrix, per-class scores and scaled coefficients rather than a single headline number.",
    outcome:
      "A zero-install, zero-upload ML environment: a file, a target column, and a trained model in the same tab.",
    stack: ["Pyodide", "WebAssembly", "scikit-learn", "React", "Cloudflare Workers"],
    metrics: [
      { k: "~100", v: "Estimators" },
      { k: "0", v: "Bytes uploaded" },
    ],
    link: "https://100trainedmodels.hassammirza196.workers.dev/",
  },
  {
    index: "02",
    title: "Inbox Agent",
    kind: "Agentic AI",
    year: "2025",
    summary:
      "An email triage agent that reads a mailbox, classifies and prioritises each message, drafts replies, and escalates what a human needs to see, with a dry-run mode so it can prove itself before it is trusted.",
    problem:
      "Shared inboxes eat hours. Full automation is the obvious fix and the obvious risk: nobody wants an agent sending mail on their behalf on day one.",
    approach:
      "Built on the Claude Agent SDK. A RAG knowledge corpus gives the agent company context, a rules layer defines escalation and routing policy, and every decision is written to an audit trail with its category, priority, matching rule, cost and model latency. Dry-run is the default: nothing leaves the mailbox until you switch it off, and drafts can be edited or approved by hand.",
    outcome:
      "Automation a cautious client can actually adopt, because they can watch it work before giving it the keys.",
    stack: ["Claude Agent SDK", "Python", "RAG", "FastAPI", "Render"],
    metrics: [
      { k: "Dry-run", v: "Default mode" },
      { k: "100%", v: "Decisions audited" },
    ],
    link: "https://gmail-agent-gxh7.onrender.com",
  },
  {
    index: "03",
    title: "Job Market Intelligence",
    kind: "Data & Automation",
    year: "2025",
    summary:
      "A scraping pipeline across multiple job boards feeding an analytics layer that tracks which skills are gaining ground, what they pay, and which one you should learn next.",
    problem:
      "Advice about which skills are in demand is mostly anecdote. The postings themselves are the evidence, but they are scattered, duplicated and inconsistently written.",
    approach:
      "Per-source scrapers with an audit log recording requests, fetches, duplicates and failures on every crawl, then deduplication and parsing of free-text locations and salary strings into annualised USD midpoints. On top of that: 30-day skill trend windows, salary distributions by seniority, and a recommender that takes your current stack and shows which single skill unlocks the most additional postings.",
    outcome:
      "A defensible read on the market, with the parsing limits stated openly rather than dressed up as precision.",
    stack: ["Python", "Scrapy", "Pandas", "FastAPI", "Render"],
    metrics: [
      { k: "Multi-source", v: "Deduplicated" },
      { k: "30-day", v: "Trend windows" },
    ],
    link: "https://job-scraping-project.onrender.com",
  },
  {
    index: "04",
    title: "Sketch to SQL",
    kind: "Full-Stack Apps",
    year: "2025",
    summary:
      "A canvas where you draw tables and drag joins between columns, and the SQL writes itself, in both directions. Paste a CREATE TABLE and the diagram appears; write a SELECT and it draws the query it describes.",
    problem:
      "Schema design happens on a whiteboard and then gets re-typed as SQL, where the two immediately drift apart.",
    approach:
      "A drawing surface backed by a parser and generator pair, so the diagram and the SQL are two views of one model rather than two documents. Filters, groups, aggregates and sort order are all set on the canvas. Connect a real database and queries run inside a read-only transaction with a row cap, and schema changes come out as a migration instead of a destructive edit.",
    outcome:
      "The diagram stops being documentation that rots and becomes the thing that generates the query.",
    stack: ["React", "SQL parsing", "Node API", "Canvas", "Vercel"],
    metrics: [
      { k: "Two-way", v: "Diagram ↔ SQL" },
      { k: "Read-only", v: "Safe execution" },
    ],
    link: "https://sketch-to-sql-v8sq-alpha.vercel.app/",
  },
  {
    index: "05",
    title: "Project Manager",
    kind: "Full-Stack Apps",
    year: "2025",
    summary:
      "A multi-tenant project management platform: organisations, role-based permissions, sprints, kanban boards and delivery insights, with the security work done properly.",
    problem:
      "Small software teams outgrow a shared spreadsheet but do not want a per-seat enterprise tool, and the free options tend to treat permissions as an afterthought.",
    approach:
      "Organisations with invitations and assignable roles, where every permission is checked server-side and a missing one tells you which role grants it. Boards, sprints and epics feed an insights view covering delivery pipeline and completion rhythm, scoped to a sprint or an epic. Auth includes account lockout, a twelve-character minimum, and session invalidation across devices on a password change. Everything writes to an audit log from day one.",
    outcome:
      "A working demonstration that I can build access control and multi-tenancy, not just CRUD.",
    stack: ["React", "REST API", "RBAC", "PostgreSQL", "Vercel"],
    metrics: [
      { k: "RBAC", v: "Server-enforced" },
      { k: "Full", v: "Audit trail" },
    ],
    link: "https://agentic-project-management-system-9.vercel.app/login",
  },
  {
    index: "06",
    title: "Spreadsheet Cleaner",
    kind: "Data & Automation",
    year: "2025",
    summary:
      "Drop in a spreadsheet and get back an honest data-quality report and a dashboard built from what the columns actually contain, all without the file leaving the browser.",
    problem:
      "Most dashboards are built on data nobody profiled first, so the chart looks fine and the number underneath it is wrong.",
    approach:
      "The file is profiled before anything is drawn: duplicate rows, missing values, mixed formats and inconsistent labels are surfaced first. Charts are then chosen from the inferred column types rather than picked by hand. Thirteen formats are accepted, from CSV and Excel through to Parquet and NDJSON, and parsing and querying happen entirely in the tab, which is also why large files stay fast.",
    outcome:
      "A dashboard that comes with its own caveats attached, and a privacy story that needs no explaining.",
    stack: ["React", "Client-side parsing", "Parquet", "Cloudflare Pages"],
    metrics: [
      { k: "13", v: "File formats" },
      { k: "0", v: "Bytes uploaded" },
    ],
    link: "https://excel-dashboard-8dx.pages.dev/",
  },
  {
    index: "07",
    title: "RAG System",
    kind: "Agentic AI",
    year: "2025",
    summary:
      "A retrieval-augmented question answering service over a private document set, with every past query kept and browsable.",
    problem:
      "A language model on its own will answer confidently about documents it has never read.",
    approach:
      "Documents are chunked, embedded and retrieved at query time so answers are grounded in the source material rather than in the model's memory, and a history view keeps what was asked and what came back.",
    outcome: "Answers tied to documents you control, with a record of every question.",
    stack: ["Python", "RAG", "Vector search", "React", "Vercel"],
    metrics: [
      { k: "Grounded", v: "Retrieval-first" },
      { k: "Saved", v: "Query history" },
    ],
    // ⚠️ Vercel Deployment Protection is ON for this project. The link
    // currently sends visitors to a Vercel login. Turn it off in
    // Project → Settings → Deployment Protection, or drop this project.
    link: "https://rag-system-git-main-hassam10.vercel.app/",
  },
  {
    index: "08",
    title: "Frontline Prep",
    kind: "Full-Stack Apps",
    year: "2025",
    summary:
      "A preparation platform for Pakistan Army, Air Force and Navy selection: initial test practice, physical standards, and a full ISSB simulation.",
    problem:
      "Candidates prepare for one of the most structured selection processes in the country using photocopied notes and hearsay about what the days actually involve.",
    approach:
      "Practice tests for the initial written stage, the physical standards laid out per branch, and a simulation that walks through the ISSB format itself, with an admin side for managing the question bank and candidates.",
    outcome:
      "Candidates get to rehearse the real structure instead of guessing at it.",
    stack: ["React", "REST API", "Auth", "Vercel"],
    metrics: [
      { k: "3", v: "Service branches" },
      { k: "ISSB", v: "Full simulation" },
    ],
    link: "https://frontend-prep-eta.vercel.app",
    // If you want clients to look inside, create a read-only DEMO account
    // and put it here, never the admin credentials:
    // demo: { user: "demo@frontlineprep.pk", pass: "..." },
  },
  {
    index: "09",
    title: "Habit Tracker",
    kind: "Full-Stack Apps",
    year: "2025",
    summary:
      "Habit tracking with a filling grid, weekly targets and shared groups, plus the analytics to tell you which day of the week you actually keep your promises.",
    problem:
      "Habit apps show you a streak and little else, so you never learn why the streak breaks.",
    approach:
      "Daily and count-up habits with weekly frequency targets, grouped so people can keep each other honest over a live connection. Analytics break completion down by day of the week and highlight the strongest one. Archiving hides a habit without deleting the history behind it, and everything you have ever logged exports to CSV. No lock-in.",
    outcome:
      "A tracker that answers the question the streak counter cannot: when do you actually fall off?",
    stack: ["React", "REST API", "WebSockets", "TanStack Query", "Render"],
    metrics: [
      { k: "CSV", v: "Full export" },
      { k: "Live", v: "Shared groups" },
    ],
    link: "https://habit-tracker-woad-phi-86.vercel.app/",
  },
];

export const process = [
  {
    step: "01",
    title: "Understand",
    body: "A short call to find the actual constraint. I would rather talk you out of the wrong build than take the money for it.",
  },
  {
    step: "02",
    title: "Scope",
    body: "A written plan: what gets built, what it costs, what it will not do, and when it lands. No moving targets.",
  },
  {
    step: "03",
    title: "Build in the open",
    body: "Working increments you can see and comment on, not a silent month followed by a surprise.",
  },
  {
    step: "04",
    title: "Hand over properly",
    body: "Documentation, a walkthrough, and code you could hire somebody else to maintain. Support window included.",
  },
];

export const faqs = [
  {
    q: "Are you available for long-term contracts?",
    a: "Yes, both fixed-scope builds and ongoing retainers. I am a student, so I am honest up front about my weekly hours, and I hold to them.",
  },
  {
    q: "Is the work in your portfolio actually live?",
    a: "All of it. Every project links to a running deployment you can open and use. No screenshots, no private repos you have to take on trust. Two are hosted on free tiers and may take a few seconds to wake up.",
  },
  {
    q: "How do you handle a project that is still vague?",
    a: "We start with a small paid discovery: I map the workflow, prototype the risky part, and give you a written scope. If it turns out AI is not the answer, I will say so.",
  },
  {
    q: "Who owns the code?",
    a: "You do, on final payment. Full repository, documentation and deployment instructions.",
  },
  {
    q: "Can you work with my existing stack?",
    a: "Usually. I am strongest in Python and .NET, comfortable in React, and happy to fit into what you already run rather than rewriting it.",
  },
];

export type SceneKey = "signals" | "speccheck" | "appsec" | "graph";

export type Fact = { value: string; label: string };

export type Project = {
  slug: string;
  /** Label in the navigation */
  short: string;
  kind: string;
  title: string;
  summary: string;
  /** Measured numbers shown under the summary */
  facts?: Fact[];
  stack: string[];
  live: string;
  repo: string;
  scene: SceneKey;
};

/** Featured projects: each gets a pinned panel with its own animated scene */
export const projects: Project[] = [
  {
    slug: "signalforge-ai",
    short: "SignalForge",
    kind: "LLM pipeline and evaluation",
    title: "SignalForge AI",
    summary:
      "A pipeline that runs itself every weekday: it collects prices and headlines for 25 stocks, has an LLM turn the news into structured, scored signals, and checks every call against the market 7 and 30 days later. A walk-forward evaluation compares it with a free momentum rule, and the dashboard publishes the honest result. You can also ask the stored news questions through a grounded RAG endpoint.",
    facts: [
      { value: "$0.004", label: "OpenAI cost of a daily run" },
      { value: "180", label: "pytest tests on real Postgres" },
      { value: "7 / 30 d", label: "outcomes tracked against SPY" },
    ],
    stack: [
      "Python",
      "OpenAI Structured Outputs",
      "pgvector RAG",
      "FastAPI",
      "PostgreSQL",
      "n8n",
      "GitHub Actions",
      "React",
    ],
    live: "https://signal-forge-ai.vercel.app",
    repo: "https://github.com/olegicks/SignalForge-AI",
    scene: "signals",
  },
  {
    slug: "speccheck",
    short: "SpecCheck",
    kind: "LLM agent with tool calling",
    title: "SpecCheck",
    summary:
      "An agent that checks hardware requirements against component datasheets hundreds of pages long. The model searches, reads and extracts through tools; a deterministic rule engine alone decides PASS, FAIL or UNCLEAR, and every result carries a page number and a quote verified against that page. The run streams live, and an engineer can override any result with a comment.",
    facts: [
      { value: "4", label: "agent tools, capped by budgets" },
      { value: "259", label: "backend tests" },
      { value: "96%", label: "backend coverage" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "OpenAI tool calling",
      "Pydantic",
      "BM25",
      "SSE",
      "React",
      "TypeScript",
    ],
    live: "https://spec-check-sigma.vercel.app/",
    repo: "https://github.com/olegicks/SpecCheck",
    scene: "speccheck",
  },
  {
    slug: "ai-appsec-reviewer",
    short: "AppSec Reviewer",
    kind: "Application and OT security",
    title: "AI AppSec Reviewer",
    summary:
      "Security assessment for application, container and industrial (OT/ICS) code. Deterministic engines decide what is found and how risky it is: Bandit, a secret scanner, OT and configuration rule packs and an OSV dependency check. The LLM confirms or disputes findings and writes the report, but never sets a risk score. Secrets are redacted before anything else runs.",
    facts: [
      { value: "5 × 5", label: "likelihood × impact risk matrix" },
      { value: "51", label: "labelled samples in the eval set" },
      { value: "ISO 27001", label: "and IEC 62443 mapping" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Bandit",
      "OSV.dev",
      "OpenAI",
      "React",
    ],
    live: "https://ai-appsec-reviewer-7qgg.vercel.app/",
    repo: "https://github.com/olegicks/ai-appsec-reviewer",
    scene: "appsec",
  },
  {
    slug: "github-project-analyst",
    short: "Repo Analyst",
    kind: "Developer tooling",
    title: "GitHub Project Analyst",
    summary:
      "Paste a public repository URL and get a compact technical overview: detected languages and technologies, an interactive dependency graph of the source files, and an AI analysis built only from facts the analyzer collected.",
    stack: ["Python", "FastAPI", "GitPython", "OpenAI", "React", "React Flow"],
    live: "https://github-project-analyst.vercel.app/",
    repo: "https://github.com/olegicks/github-project-analyst",
    scene: "graph",
  },
];

export type SideProject = {
  slug: string;
  kind: string;
  title: string;
  summary: string;
  fact: Fact;
  stack: string[];
  live: string;
  repo: string;
};

/** Smaller projects, shown as cards after the featured ones */
export const moreProjects: SideProject[] = [
  {
    slug: "car-price-predictor",
    kind: "Machine learning",
    title: "Car Price Predictor",
    summary:
      "A CatBoost regressor trained on 762,091 real used-car listings, served through FastAPI and a React interface.",
    fact: { value: "R² 0.90", label: "MAE about $3,200" },
    stack: ["Python", "pandas", "CatBoost", "FastAPI", "React"],
    live: "https://car-price-predictor-ebon.vercel.app/",
    repo: "https://github.com/olegicks/car-price-predictor",
  },
  {
    slug: "cloudops-dashboard",
    kind: "Cloud and DevOps",
    title: "CloudOps Dashboard",
    summary:
      "A FastAPI service in Docker on an Azure VM. Simulate a failure and watch Docker health checks bring the container back on their own.",
    fact: { value: "Self-healing", label: "via Docker health checks" },
    stack: ["Docker", "Azure VM", "Linux", "FastAPI", "React"],
    live: "https://cloudops-dashboard-wheat.vercel.app/",
    repo: "https://github.com/olegicks/cloudops-dashboard",
  },
];

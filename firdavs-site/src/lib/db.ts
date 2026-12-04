import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "firdavs.db");

const schema = `
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  problem TEXT NOT NULL DEFAULT '',
  features TEXT NOT NULL DEFAULT '[]',
  tech TEXT NOT NULL DEFAULT '[]',
  category TEXT NOT NULL DEFAULT 'other',
  status TEXT NOT NULL DEFAULT 'planned',
  demo_url TEXT NOT NULL DEFAULT '',
  github_url TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Notes',
  read_minutes INTEGER NOT NULL DEFAULT 5,
  cover_url TEXT NOT NULL DEFAULT '',
  published_at TEXT NOT NULL DEFAULT (date('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS experiments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  tags TEXT NOT NULL DEFAULT '[]',
  link TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'in-progress',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS technologies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL DEFAULT 'Learning',
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS milestones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  period TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);
`;

type Row = Record<string, unknown>;

function json(value: string, fallback: unknown[] = []): string[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : (fallback as string[]);
  } catch {
    return fallback as string[];
  }
}

function seed(db: DatabaseSync) {
  const count = db.prepare("SELECT COUNT(*) AS c FROM projects").get() as { c: number };
  if (count.c > 0) return;

  const insertProject = db.prepare(
    `INSERT INTO projects (slug, title, tagline, description, problem, features, tech, category, status, demo_url, github_url, image_url, featured, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );

  const projects: Row[] = [
    {
      slug: "focus-study-planner",
      title: "Focus — Study Planner",
      tagline: "A calm task planner built for students who juggle deadlines.",
      description:
        "Focus is a study planner that turns a messy list of deadlines into a realistic weekly plan. Courses, tasks and sessions live in one place, with a focus timer and a simple progress view that shows what actually got done. Built with a relational data model and server-rendered pages.",
      problem:
        "Students lose track of assignments across chats, notebooks and calendar apps, then panic in the last week of the semester. Existing planning tools are built for teams, not for a single student with five subjects.",
      features: [
        "Courses, assignments and study sessions in one workspace",
        "Weekly planning view with workload estimation",
        "Focus timer that logs real study time",
        "Progress overview per course",
        "Full keyboard navigation and dark-first UI",
      ],
      tech: ["Next.js", "TypeScript", "SQL", "Tailwind CSS"],
      category: "web",
      status: "in-progress",
      demo_url: "",
      github_url: "",
      featured: 1,
      sort_order: 1,
    },
    {
      slug: "telegram-study-bot",
      title: "Study Assistant Bot",
      tagline: "A Telegram bot that schedules reminders and quizzes for study groups.",
      description:
        "A Python Telegram bot for study groups. It schedules revision reminders, runs short multiple-choice quizzes from a question bank, and tracks participation. Data is stored in SQLite, with clear separation between handlers, services and storage.",
      problem:
        "Study groups coordinate in chat, so deadlines and revision plans get buried under messages. Nobody remembers who studied what.",
      features: [
        "Scheduled revision reminders per group",
        "Quiz mode with instant scoring",
        "Participation tracking without spreadsheets",
        "Admin commands restricted to group owners",
      ],
      tech: ["Python", "SQLite", "python-telegram-bot"],
      category: "telegram",
      status: "completed",
      demo_url: "https://t.me",
      github_url: "",
      featured: 1,
      sort_order: 2,
    },
    {
      slug: "campus-library-manager",
      title: "Campus Library Manager",
      tagline: "A console application for managing books, members and loans.",
      description:
        "A C++ console application written to practise data structures and file persistence. It manages a catalogue of books, members and borrowing records, with search, sorting and validation. Built without frameworks so every data structure is explicit.",
      problem:
        "Small libraries still track loans on paper, which makes overdue books and lost records hard to spot.",
      features: [
        "Book, member and loan records persisted to disk",
        "Search and sort across the catalogue",
        "Overdue detection with clear reports",
        "Input validation that never crashes the program",
      ],
      tech: ["C++", "STL", "File I/O"],
      category: "cpp",
      status: "completed",
      demo_url: "",
      github_url: "",
      featured: 1,
      sort_order: 3,
    },
    {
      slug: "ai-notes-summarizer",
      title: "AI Notes Summarizer",
      tagline: "Turns long lecture notes into structured summaries and flashcards.",
      description:
        "An experiment in using language models as a study aid. It takes lecture notes, produces a structured summary, and generates flashcards for self-testing. Currently a working prototype, with the interface and prompt pipeline finished and the export features next.",
      problem:
        "Rewriting notes into summaries and flashcards takes hours that could be spent actually practising recall.",
      features: [
        "Structured summaries from raw notes",
        "Automatic flashcard generation",
        "Editable output before export",
        "Token-aware chunking for long documents",
      ],
      tech: ["Python", "FastAPI", "LLM API", "TypeScript"],
      category: "ai",
      status: "planned",
      demo_url: "",
      github_url: "",
      featured: 0,
      sort_order: 4,
    },
    {
      slug: "python-automation-toolkit",
      title: "Automation Toolkit",
      tagline: "Small Python utilities that remove repetitive daily work.",
      description:
        "A growing collection of command-line utilities: file organisers, batch renamers, PDF mergers and a report generator. Each tool is small, documented and safe to run, with dry-run modes before anything is changed on disk.",
      problem:
        "Repetitive file and reporting chores quietly consume hours every week.",
      features: [
        "Dry-run mode for every destructive operation",
        "Composable commands with clear help output",
        "Configurable folder rules for organisation",
        "Consistent logging and error messages",
      ],
      tech: ["Python", "argparse", "pathlib"],
      category: "python",
      status: "in-progress",
      demo_url: "",
      github_url: "",
      featured: 0,
      sort_order: 5,
    },
    {
      slug: "firdavs-dev",
      title: "Firdavs.dev",
      tagline: "This portfolio and content platform, designed and built from scratch.",
      description:
        "A personal digital hub: project showcase, laboratory, journal and a private admin panel with real authentication. Everything is stored in a relational database and rendered server-side for speed and clarity.",
      problem:
        "A CV PDF cannot show how someone thinks. A portfolio should be a living, editable body of work.",
      features: [
        "Server-rendered pages with a fully bilingual interface",
        "Private admin panel with password authentication",
        "Projects, articles, experiments and timeline management",
        "Image uploads served from the server",
        "SEO metadata and responsive layouts",
      ],
      tech: ["Next.js", "React", "TypeScript", "SQL", "Tailwind CSS"],
      category: "web",
      status: "completed",
      demo_url: "",
      github_url: "",
      featured: 0,
      sort_order: 6,
    },
  ];

  for (const p of projects) {
    insertProject.run(
      p.slug as string,
      p.title as string,
      p.tagline as string,
      p.description as string,
      p.problem as string,
      JSON.stringify(p.features),
      JSON.stringify(p.tech),
      p.category as string,
      p.status as string,
      p.demo_url as string,
      p.github_url as string,
      "",
      p.featured as number,
      p.sort_order as number,
    );
  }

  const insertArticle = db.prepare(
    `INSERT INTO articles (slug, title, excerpt, body, category, read_minutes, cover_url, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  );

  const articles = [
    {
      slug: "why-i-started-with-cpp",
      title: "Why I Started With C++",
      excerpt:
        "Starting with a language that refuses to hide anything from you changes how you write code later.",
      body: `Most advice says to start with the easiest language available. I started with C++, and I would make that choice again.

## Nothing is hidden

In C++ you meet memory, types and lifetimes early. You allocate something, and you are responsible for it. That responsibility is uncomfortable for a beginner — and that is exactly why it teaches so much. Later, when a higher-level language does the work for you, you know what is happening underneath.

## Structure before speed

C++ forces you to think about structure: headers, translation units, ownership. My first projects were slow to write. They were also the first programs I could actually reason about.

## The trap

The trap is staying there. Fundamentals matter, but shipping matters too. Python taught me to finish things quickly; the web taught me to put them in front of people. C++ taught me to respect the machine. You need all three.

If you are starting: learn one language deeply, then move. Depth transfers. Syntax does not.`,
      category: "Learning",
      read_minutes: 4,
      published_at: "2026-09-14",
    },
    {
      slug: "building-a-telegram-bot-with-python",
      title: "Building a Telegram Bot With Python",
      excerpt:
        "A weekend project that taught me more about state, permissions and failure than any tutorial.",
      body: `A study group needed reminders and quizzes. A Telegram bot was the smallest tool that could help. Here is what the build actually taught me.

## Start with the data, not the handlers

My first version put everything in handlers. Then I added a second group, and the code collapsed. The rewrite started with three tables — groups, questions, attempts — and the handlers became thin.

## Permissions are a feature

Anyone can send a message to a bot. Deciding who may run admin commands is a real design decision, not an afterthought. I check the sender's role on the server, never in the client.

## Failure is normal

Networks drop, messages arrive twice, users send nonsense. Idempotent handlers and clear error replies made the bot feel reliable even when it was not.

## What I would do differently

- Write the scheduler as a separate worker from day one
- Add structured logging before the first deploy
- Model quiz attempts as events, not a counter

The bot is still running. The code is nothing special — but the lessons about state and permissions shaped everything I built after it.`,
      category: "Engineering",
      read_minutes: 6,
      published_at: "2026-10-02",
    },
    {
      slug: "notes-on-clean-structure-in-small-projects",
      title: "Notes on Clean Structure in Small Projects",
      excerpt:
        "Small projects do not need enterprise architecture. They need three clear boundaries.",
      body: `It is easy to over-engineer a small project. It is also easy to skip structure entirely and end up with a file nobody wants to open.

## Three boundaries are enough

1. **Data** — how records are shaped and queried
2. **Rules** — what the application allows
3. **Interface** — how it is presented

If those three live in separate places, the project stays understandable. Everything else is optional.

## Naming is structural work

A function called \`handle\` hides a decision. A function called \`archiveOverdueAssignments\` documents one. Renaming is cheap; misunderstanding is not.

## Boring beats clever

Clever code is a message to your future self that says "good luck". Boring code is a message that says "this still works". For anything you plan to maintain, choose boring.

## When to refactor

Refactor when the next feature hurts. Not before. A structure that anticipates every future need usually anticipates none of them correctly.`,
      category: "Craft",
      read_minutes: 5,
      published_at: "2026-10-21",
    },
  ];

  for (const a of articles) {
    insertArticle.run(a.slug, a.title, a.excerpt, a.body, a.category, a.read_minutes, "", a.published_at);
  }

  const insertExperiment = db.prepare(
    "INSERT INTO experiments (title, description, tags, link, status) VALUES (?, ?, ?, ?, ?)",
  );
  const experiments = [
    {
      title: "Markdown → PDF pipeline",
      description:
        "A small tool that converts study notes written in Markdown into clean, printable PDFs with consistent typography.",
      tags: ["Python", "Markdown", "Automation"],
      status: "completed",
    },
    {
      title: "Sorting visualiser",
      description:
        "An interactive canvas that animates how different sorting algorithms move data, built to make complexity intuitive.",
      tags: ["JavaScript", "Canvas", "Algorithms"],
      status: "in-progress",
    },
    {
      title: "C++ memory playground",
      description:
        "A set of annotated examples exploring pointers, stack versus heap, and ownership — used as personal revision material.",
      tags: ["C++", "Memory", "Learning"],
      status: "completed",
    },
    {
      title: "Prompt notebook",
      description:
        "A structured notebook for testing prompts against lecture notes, recording what worked and what produced noise.",
      tags: ["AI", "Research", "Notes"],
      status: "in-progress",
    },
  ];
  for (const e of experiments) {
    insertExperiment.run(e.title, e.description, JSON.stringify(e.tags), "", e.status);
  }

  const insertTech = db.prepare(
    "INSERT INTO technologies (name, note, level, sort_order) VALUES (?, ?, ?, ?)",
  );
  const technologies = [
    { name: "C++", note: "Fundamentals, STL and console applications.", level: "Learning", order: 1 },
    { name: "Python", note: "Automation, bots and small services.", level: "Learning", order: 2 },
    { name: "HTML", note: "Semantic, accessible page structure.", level: "Comfortable", order: 3 },
    { name: "CSS", note: "Responsive layouts and design systems.", level: "Comfortable", order: 4 },
    { name: "JavaScript", note: "Interactivity and modern browser APIs.", level: "Learning", order: 5 },
    { name: "TypeScript", note: "Typed application code and safer refactors.", level: "Learning", order: 6 },
    { name: "Git", note: "Branching, history hygiene and recovery.", level: "Comfortable", order: 7 },
    { name: "GitHub", note: "Pull requests, issues and collaboration.", level: "Comfortable", order: 8 },
    { name: "SQL", note: "Relational modelling and queries.", level: "Learning", order: 9 },
  ];
  for (const tech of technologies) {
    insertTech.run(tech.name, tech.note, tech.level, tech.order);
  }

  const insertMilestone = db.prepare(
    "INSERT INTO milestones (period, title, description, sort_order) VALUES (?, ?, ?, ?)",
  );
  const milestones = [
    {
      period: "2022",
      title: "First line of code",
      description: "Started with programming fundamentals and wrote my first small console programs.",
      order: 1,
    },
    {
      period: "2023",
      title: "C++ and data structures",
      description:
        "Went deeper into memory, pointers, STL and algorithms — the foundation everything else sits on.",
      order: 2,
    },
    {
      period: "2024",
      title: "Python and automation",
      description:
        "Built command-line tools and my first Telegram bot, learning how real users break assumptions.",
      order: 3,
    },
    {
      period: "2025",
      title: "The web, properly",
      description:
        "Moved from static pages to full-stack applications with databases, authentication and server rendering.",
      order: 4,
    },
    {
      period: "2026",
      title: "Building in public",
      description:
        "Started documenting projects, writing the journal and treating engineering as a long-term craft.",
      order: 5,
    },
  ];
  for (const m of milestones) {
    insertMilestone.run(m.period, m.title, m.description, m.order);
  }

  const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
  const settings = [
    ["name", "Firdavs"],
    ["headline", "Software Engineering Student · Developer"],
    ["email", "hello@firdavs.dev"],
    ["phone", "+998 94 661 14 02"],
    ["telegram", "https://t.me/firdavs_keldayev"],
    ["github", "https://github.com/firdavs"],
    ["linkedin", "https://www.linkedin.com/in/firdavs"],
    ["location", "Uzbekistan"],
    ["cv_url", ""],
  ];
  for (const [key, value] of settings) insertSetting.run(key, value);
}

export function getDb(): DatabaseSync {
  const globalStore = globalThis as unknown as { __firdavsDb?: DatabaseSync };
  if (globalStore.__firdavsDb) return globalStore.__firdavsDb;

  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(schema);
  seed(db);
  globalStore.__firdavsDb = db;
  return db;
}

export { json };

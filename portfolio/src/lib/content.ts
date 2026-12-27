const gh = "https://github.com/KushagraJaiswar02";
const ur = "https://github.com/geturbackend/urBackend";

export const openSource = {
  name: "urBackend",
  summary: "An open-source Backend-as-a-Service for MongoDB.",
  work: [
    "Added the official TypeScript SDK to the project, with auth, database and storage modules.",
    "Worked on the dashboard's collection views and onboarding flow.",
  ],
  snippet: `import urBackend from '@urbackend/sdk';

const client = urBackend({ apiKey: 'YOUR_API_KEY' });

await client.auth.login({ email, password });
await client.db.getAll('posts', { limit: 10 });`,
  links: [
    { label: "SDK source", href: `${ur}/tree/main/sdks/urbackend-sdk` },
    { label: "the SDK commit", href: `${ur}/commit/827754d` },
  ],
};

export const moreWork = [
  {
    name: "FloatChat",
    summary: "Ask questions about ARGO ocean float data in plain language and see the results plotted.",
    stack: "Python · Flask · Streamlit · PostgreSQL · Gemini",
    repo: `${gh}/Floatchat-p`,
  },
  {
    name: "Reference Heaven",
    summary: "A place to find visual references: browse artists and collections, search and save.",
    stack: "Next.js · TypeScript · Supabase",
    repo: `${gh}/Reference-Heaven-`,
  },
];

export const skills = [
  { group: "Languages", items: "TypeScript, JavaScript, Python, Java" },
  { group: "Frontend", items: "React, Next.js, Tailwind CSS, HTML, CSS" },
  { group: "Backend", items: "Node.js, Express, REST APIs, JWT, RBAC" },
  { group: "Data", items: "MongoDB, MySQL, Redis" },
  { group: "AI", items: "LLM integration, tool calling, Ollama, Playwright" },
  { group: "Tools", items: "Git, GitHub, Postman, Vercel, Render" },
];

export const achievements = [
  "Top 25 of about 800 teams, Tutedude National Hackathon",
  "Rank 676 of 4,459, HackerRank Orchestrate (December 2026)",
  "Open-source contributor, GirlScript Summer of Code",
];

export const education = {
  school: "Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore",
  degree: "B.Tech, Computer Science and Engineering",
  detail: "2023 to 2027 · CGPA 7.88",
};

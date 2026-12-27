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

export const hackathons: {
  event: string;
  result?: string;
  project?: string;
  about?: string;
  points?: string[];
  stack?: string[];
  repo?: string;
}[] = [
  {
    event: "Tutedude National Hackathon",
    result: "Top 25 of about 800 teams",
    project: "GullyBazaar",
    about: "A marketplace that connects local street vendors with suppliers of fresh and packed goods. Built with our team, bitBros.",
    points: [
      "Separate vendor and supplier flows, from product listing to order status",
      "Cart, Razorpay payment and reviews",
    ],
    stack: ["Node.js", "Express", "EJS", "MongoDB", "Razorpay", "Cloudinary"],
    repo: "https://github.com/yash-pouranik/gullybaza-bitbros",
  },
  {
    event: "Odoo Hackathon",
    project: "GearGuard",
    about: "A maintenance management system for tracking equipment, maintenance teams and repair requests. A team project.",
    points: [
      "Dashboards for employees, technicians and managers",
      "I worked on role-based access and the equipment logic",
    ],
    stack: ["React", "Express", "MySQL", "JWT"],
    repo: "https://github.com/KushagraJaiswar02/GearGuard",
  },
  {
    event: "HackerRank Orchestrate",
    result: "Top 15% of 4,000+ participants",
    about: "December 2026.",
  },
];

export const education = {
  school: "Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore",
  degree: "B.Tech, Computer Science and Engineering",
  detail: "2023 to 2027 · CGPA 7.88",
};

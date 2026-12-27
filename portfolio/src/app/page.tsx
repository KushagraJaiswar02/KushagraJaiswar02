import { Section } from "@/components/Section";
import { Trace } from "@/components/Trace";
import { site } from "@/lib/site";

const placeholders = [
  { id: "work", title: "Featured work", items: ["CompShop", "AgenticAI", "AscendPath"] },
  { id: "open-source", title: "Open source", items: ["urBackend TypeScript SDK"] },
  { id: "more", title: "More work", items: ["Reference Heaven", "FloatChat"] },
  { id: "about", title: "About", items: ["Skills, achievements and education"] },
];

export default function Home() {
  return (
    <main id="top" className="mx-auto w-full max-w-5xl flex-1 px-5">
      <div className="grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <p className="mb-3 font-mono text-sm text-accent">{site.role}</p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{site.name}</h1>
          <p className="mt-5 max-w-md leading-relaxed text-muted">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
            <a href="#work" className="rounded bg-accent px-4 py-2 text-bg">View work</a>
            <a href={site.github} className="rounded border border-line px-4 py-2 hover:border-accent">GitHub</a>
          </div>
        </div>
        <Trace />
      </div>

      {placeholders.map((section) => (
        <Section key={section.id} id={section.id} title={section.title}>
          <ul className="grid gap-3 sm:grid-cols-3">
            {section.items.map((item) => (
              <li key={item} className="rounded-lg border border-dashed border-line p-4">
                <p>{item}</p>
                <p className="mt-2 font-mono text-xs text-muted">coming soon</p>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section id="contact" title="Contact">
        <a href={`mailto:${site.email}`} className="break-all font-mono text-accent underline underline-offset-4">
          {site.email}
        </a>
      </Section>
    </main>
  );
}

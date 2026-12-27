import { moreWork, openSource } from "@/lib/content";
import { workflows } from "@/lib/workflows";
import { LastUnit } from "./LastUnit";
import { PermissionGate } from "./PermissionGate";
import { Reveal } from "./Reveal";
import { Flow } from "./Workflows";

const demos: Record<string, React.ReactNode> = {
  CompShop: <LastUnit />,
  AgenticAI: <PermissionGate />,
};

export function Projects() {
  return (
    <div className="space-y-28">
      {workflows.map((project, i) => (
        <article key={project.name} aria-labelledby={`p-${project.name}`} className="space-y-8">
          <Reveal className={demos[project.name] ? "grid gap-10 lg:grid-cols-2" : ""}>
            <div>
              <p className="font-mono text-sm text-accent">0{i + 1}</p>
              <h3 id={`p-${project.name}`} className="font-display text-5xl">{project.name}</h3>
              <p className="mt-2 font-mono text-sm text-muted">{project.summary}</p>
              <p className="mt-5 leading-relaxed">{project.about}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {project.highlights.map((line) => (
                  <li key={line} className="border-l-2 border-accent pl-3">{line}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
                {project.stack.map((item) => (
                  <li key={item} className="border border-line px-2 py-1">{item}</li>
                ))}
              </ul>
            </div>
            {demos[project.name] && <div>{demos[project.name]}</div>}
          </Reveal>
          <Reveal>
            <Flow flow={project} />
          </Reveal>
        </article>
      ))}

      <Reveal>
        <article className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm text-accent">04 · open source</p>
            <h3 className="font-display text-5xl">{openSource.name}</h3>
            <p className="mt-2 font-mono text-sm text-muted">{openSource.summary}</p>
            <ul className="mt-5 space-y-2">
              {openSource.work.map((line) => (
                <li key={line} className="border-l-2 border-accent pl-3">{line}</li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap gap-4 font-mono text-sm">
              {openSource.links.map((link) => (
                <a key={link.href} href={link.href} className="underline hover:text-accent">{link.label}</a>
              ))}
            </p>
          </div>
          <pre className="overflow-x-auto border border-line bg-surface p-5 font-mono text-xs leading-relaxed">
            <code>{openSource.snippet}</code>
          </pre>
        </article>
      </Reveal>

      <Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {moreWork.map((project, i) => (
            <li key={project.name} className="border border-line bg-surface p-6 transition duration-300 hover:-translate-y-2 hover:border-accent">
              <p className="font-mono text-sm text-accent">0{i + 5}</p>
              <h3 className="font-display text-3xl">{project.name}</h3>
              <p className="mt-3 text-sm">{project.summary}</p>
              <p className="mt-3 font-mono text-xs text-muted">{project.stack}</p>
              <a href={project.repo} aria-label={`${project.name} repository`} className="mt-4 inline-block font-mono text-xs underline">repo</a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

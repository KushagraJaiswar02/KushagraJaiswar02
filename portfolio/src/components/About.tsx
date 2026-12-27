import { education, hackathons } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <div className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed">
          <p>
            I&apos;m Kushagra, a Computer Science student from {site.location}. I like the part of software where
            something can go wrong: two people buying the last item, or a model asking to delete a file.
          </p>
          <p className="text-muted">
            Most of my recent work is AI tooling and full-stack apps in TypeScript and Python. I also contribute to
            open source, including the TypeScript SDK of urBackend and GirlScript Summer of Code.
          </p>
        </Reveal>
        <Reveal>
          <div className="border-l-4 border-accent bg-surface p-6">
            <p className="font-mono text-xs uppercase text-muted">College</p>
            <p className="mt-2 font-display text-2xl">{education.school}</p>
            <p className="mt-3 text-sm">{education.degree}</p>
            <p className="font-mono text-xs text-muted">{education.detail}</p>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <h3 className="mb-4 font-display text-3xl">Hackathons</h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {hackathons.map((h) => (
            <li key={h.name} className="border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-accent">
              <p className="font-display text-6xl text-accent">{h.result}</p>
              <p className="font-mono text-xs text-muted">{h.of}</p>
              <p className="mt-4 font-semibold">{h.name}</p>
              {h.when && <p className="font-mono text-xs text-muted">{h.when}</p>}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

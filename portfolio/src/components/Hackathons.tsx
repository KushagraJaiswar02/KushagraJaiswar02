import { hackathons } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Hackathons() {
  return (
    <ol className="space-y-6 border-l border-line pl-6">
      {hackathons.map((h) => (
        <li key={h.event} className="relative">
          <span aria-hidden="true" className="absolute -left-[1.85rem] top-7 h-3 w-3 rotate-45 bg-accent" />
          <Reveal>
            <article className="border border-line bg-surface p-6 transition duration-300 hover:border-accent">
              <p className="font-mono text-xs uppercase text-muted">{h.project ? h.event : "Hackathon"}</p>
              <h3 className="mt-1 font-display text-4xl">{h.project ?? h.event}</h3>
              {h.result && <p className="mt-3 inline-block bg-accent px-3 py-1 font-mono text-xs text-bg">{h.result}</p>}
              {h.about && <p className="mt-4 max-w-2xl">{h.about}</p>}
              {h.points && (
                <ul className="mt-4 space-y-2 text-sm">
                  {h.points.map((point) => (
                    <li key={point} className="border-l-2 border-accent pl-3">{point}</li>
                  ))}
                </ul>
              )}
              {h.stack && (
                <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                  {h.stack.map((item) => (
                    <li key={item} className="border border-line px-2 py-1">{item}</li>
                  ))}
                </ul>
              )}
              {h.repo && (
                <a href={h.repo} aria-label={`${h.project} repository`} className="mt-4 inline-block font-mono text-xs underline">repo</a>
              )}
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

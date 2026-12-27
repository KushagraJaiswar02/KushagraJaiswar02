"use client";

import { useEffect, useState } from "react";
import { sourceUrl, workflows } from "@/lib/workflows";

function Flow({ flow, number }: { flow: (typeof workflows)[number]; number: number }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = flow.steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (active < last) setActive(active + 1);
      if (active + 1 >= last) setPlaying(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, [playing, active, last]);

  return (
    <article className="border-2 border-fg bg-surface">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-4">
        <div>
          <h3 className="font-display text-xl font-bold">
            <span className="mr-2 font-mono text-sm text-accent">0{number}</span>
            {flow.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{flow.summary}</p>
        </div>
        <button
          type="button"
          aria-label={`Play ${flow.name} workflow`}
          onClick={() => {
            setActive(0);
            setPlaying(true);
          }}
          className="border border-fg px-3 py-2 font-mono text-sm hover:bg-fg hover:text-bg"
        >
          {playing ? "playing…" : "▶ play"}
        </button>
      </div>

      <ol className="grid gap-px bg-line md:grid-cols-5">
        {flow.steps.map((step, i) => (
          <li key={step.title} className="bg-surface">
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setPlaying(false);
                setActive(i);
              }}
              className={`h-full w-full border-t-4 p-3 text-left ${
                i === active ? "border-accent bg-bg" : i < active ? "border-fg" : "border-transparent"
              }`}
            >
              <span className="font-mono text-xs text-muted">{i + 1}</span>
              <span className="block text-sm font-semibold">{step.title}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="space-y-3 border-t border-line p-4 text-sm">
        <p className="min-h-10">{flow.steps[active].detail}</p>
        <p className="font-mono text-xs text-accent">↳ {flow.otherwise}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
          <a className="underline" href={flow.repo}>repo</a>
          <a className="underline" href={sourceUrl(flow.source.path)}>source: {flow.source.label}</a>
          {flow.live && <a className="underline" href={flow.live}>live site</a>}
        </p>
      </div>
    </article>
  );
}

export function Workflows() {
  return (
    <div className="space-y-6">
      {workflows.map((flow, i) => (
        <Flow key={flow.name} flow={flow} number={i + 1} />
      ))}
    </div>
  );
}

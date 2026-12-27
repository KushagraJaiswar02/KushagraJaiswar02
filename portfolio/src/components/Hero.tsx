"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const lines = ["AI agents that ask before they act.", "checkouts that never oversell.", "full-stack apps, end to end."];

function Typed() {
  const [state, setState] = useState({ line: 0, length: lines[0].length, deleting: false });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = lines[state.line].length;
    const done = !state.deleting && state.length === full;
    const timer = setTimeout(
      () => {
        setState((s) => {
          if (done) return { ...s, deleting: true };
          if (s.deleting && s.length === 0) return { line: (s.line + 1) % lines.length, length: 0, deleting: false };
          return { ...s, length: s.length + (s.deleting ? -1 : 1) };
        });
      },
      done ? 2000 : state.deleting ? 25 : 55,
    );
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <p className="min-h-14 font-mono text-base sm:text-lg">
      <span className="text-muted">I build </span>
      {lines[state.line].slice(0, state.length)}
      <span aria-hidden="true" className="cursor text-accent">▍</span>
    </p>
  );
}

export function Hero() {
  const [first, last] = site.name.split(" ");

  return (
    <div className="relative flex min-h-[85vh] flex-col justify-center py-16">
      <div aria-hidden="true" className="ember pointer-events-none absolute right-10 top-0 aspect-square w-[32rem] max-w-[80%] bg-[radial-gradient(closest-side,rgb(207_90_34/0.22),transparent)]" />
      <p className="rise font-mono text-sm text-accent">{site.role}</p>
      <h1 className="mt-4 font-display text-[clamp(4rem,17vw,12rem)] leading-[0.95]">
        <span className="rise block" style={{ animationDelay: "0.1s" }}>{first}</span>
        <span className="rise block text-transparent [-webkit-text-stroke:2px_var(--color-fg)]" style={{ animationDelay: "0.25s" }}>
          {last}
        </span>
      </h1>
      <div className="rise mt-8" style={{ animationDelay: "0.45s" }}>
        <Typed />
        <div className="mt-6 flex flex-wrap gap-3 font-mono text-sm">
          <a href="#work" className="bg-accent px-5 py-3 text-bg transition hover:-translate-y-1">See projects</a>
          <a href="#contact" className="border border-fg px-5 py-3 transition hover:-translate-y-1 hover:border-accent hover:text-accent">
            Contact me
          </a>
        </div>
      </div>
    </div>
  );
}

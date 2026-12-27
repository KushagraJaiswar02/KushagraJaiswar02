"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const templates = [
  {
    label: "Hiring",
    subject: "Opportunity for you",
    body: (who: string) => `Hi Kushagra,\n\nI saw your portfolio and would like to talk about a role.\n\nRole:\nCompany:\n\nRegards,\n${who}`,
  },
  {
    label: "Project",
    subject: "Let's build something",
    body: (who: string) => `Hi Kushagra,\n\nI have a project in mind and want your help.\n\nIdea:\nTimeline:\n\nRegards,\n${who}`,
  },
  {
    label: "Say hi",
    subject: "Hello from your portfolio",
    body: (who: string) => `Hi Kushagra,\n\nJust saying hello. I liked your work.\n\n${who}`,
  },
];

export function Contact() {
  const [index, setIndex] = useState(0);
  const [name, setName] = useState("");
  const [edited, setEdited] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState("");
  const template = templates[index];
  const body = edited ?? template.body(name.trim() || "[your name]");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(template.subject)}&body=${encodeURIComponent(body)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied("copied");
    } catch {
      setCopied("could not copy, select the address above");
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="border border-line bg-surface">
        <div className="flex flex-wrap gap-2 border-b border-line p-3">
          {templates.map((t, i) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setEdited(null);
              }}
              className={`px-4 py-2 font-mono text-sm transition ${i === index ? "bg-accent text-bg" : "border border-line hover:border-accent"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="space-y-4 p-5 font-mono text-sm">
          <p><span className="text-muted">to: </span><span className="break-all">{site.email}</span></p>
          <p><span className="text-muted">subject: </span>{template.subject}</p>
          <label className="block">
            <span className="text-muted">your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-1 block w-full border border-line bg-bg px-3 py-2" />
          </label>
          <label className="block">
            <span className="text-muted">message</span>
            <textarea value={body} onChange={(e) => setEdited(e.target.value)} rows={9} className="mt-1 block w-full border border-line bg-bg px-3 py-2 leading-relaxed" />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={mailto}
              onClick={() => setSending(true)}
              className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-bg"
            >
              Open in email app
              <span aria-hidden="true" onAnimationEnd={() => setSending(false)} className={`inline-block ${sending ? "sending" : ""}`}>➤</span>
            </a>
            <button type="button" onClick={copy} className="underline">copy email address</button>
            <span role="status" className="text-ok">{copied}</span>
          </div>
        </div>
      </div>

      <ul className="space-y-4">
        {[
          { label: "GitHub", href: site.github },
          { label: "LinkedIn", href: site.linkedin },
          { label: "LeetCode", href: site.leetcode },
        ].map((link) => (
          <li key={link.label}>
            <a href={link.href} className="group flex items-center justify-between border border-line p-6 transition hover:border-accent hover:bg-surface">
              <span className="font-display text-3xl">{link.label}</span>
              <span aria-hidden="true" className="text-2xl text-accent transition group-hover:translate-x-2 group-hover:-translate-y-2">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

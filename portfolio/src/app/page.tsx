import { LastUnit } from "@/components/LastUnit";
import { PermissionGate } from "@/components/PermissionGate";
import { Section } from "@/components/Section";
import { Workflows } from "@/components/Workflows";

import { achievements, education, moreWork, openSource, skills } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main id="top" className="mx-auto w-full max-w-5xl flex-1 px-5">
      <div className="grid gap-12 py-12 lg:grid-cols-2 lg:items-center lg:py-16">
        <div>
          <p className="mb-4 font-mono text-sm text-accent">{site.name} · {site.role}</p>
          <h1 className="font-display text-5xl font-bold leading-none tracking-tight sm:text-6xl">
            Don&apos;t just read my projects. <span className="text-accent">Try to break them.</span>
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-muted">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
            <a href="#work" className="bg-fg px-4 py-2 text-bg">View work</a>
            <a href={site.github} className="border border-fg px-4 py-2 hover:bg-surface">GitHub</a>
          </div>
        </div>
        <LastUnit />
      </div>

      <Section id="work" title="How my projects work">
        <Workflows />
        <PermissionGate />
      </Section>

      <Section id="open-source" title="Open source">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-bold">{openSource.name}</h3>
            <p className="mt-1 text-muted">{openSource.summary}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {openSource.work.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-4 flex flex-wrap gap-4 font-mono text-sm">
              {openSource.links.map((link) => (
                <a key={link.href} href={link.href} className="underline">{link.label}</a>
              ))}
            </p>
          </div>
          <pre className="overflow-x-auto bg-fg p-4 font-mono text-xs leading-relaxed text-bg">
            <code>{openSource.snippet}</code>
          </pre>
        </div>
      </Section>

      <Section id="more" title="More work">
        <ul className="grid gap-4 sm:grid-cols-2">
          {moreWork.map((project) => (
            <li key={project.name} className="border border-fg bg-surface p-5">
              <h3 className="font-display text-lg font-bold">{project.name}</h3>
              <p className="mt-2 text-sm">{project.summary}</p>
              <p className="mt-3 font-mono text-xs text-muted">{project.stack}</p>
              <a href={project.repo} aria-label={`${project.name} repository`} className="mt-3 inline-block font-mono text-xs underline">repo</a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="about" title="About">
        <div className="grid gap-10 md:grid-cols-2">
          <dl className="space-y-3">
            {skills.map((skill) => (
              <div key={skill.group} className="grid grid-cols-[6.5rem_1fr] gap-3">
                <dt className="font-mono text-xs uppercase text-muted">{skill.group}</dt>
                <dd className="text-sm">{skill.items}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h3 className="font-display font-bold">Achievements</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              {achievements.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <h3 className="mt-8 font-display font-bold">Education</h3>
            <p className="mt-3 text-sm">{education.school}</p>
            <p className="text-sm">{education.degree}</p>
            <p className="font-mono text-xs text-muted">{education.detail}</p>
          </div>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <a href={`mailto:${site.email}`} className="break-all font-display text-2xl font-bold text-accent underline underline-offset-4 sm:text-3xl">
          {site.email}
        </a>
        <p className="mt-5 flex flex-wrap gap-5 font-mono text-sm">
          <a className="underline" href={site.github}>GitHub</a>
          <a className="underline" href={site.linkedin}>LinkedIn</a>
          <a className="underline" href={site.leetcode}>LeetCode</a>
        </p>
      </Section>
    </main>
  );
}

import { Reveal } from "./Reveal";

export function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line py-20">
      <Reveal>
        <p className="font-mono text-sm text-accent">/{number}</p>
        <h2 id={`${id}-title`} className="mb-10 font-display text-5xl sm:text-7xl">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-16">
      <h2 id={`${id}-title`} className="mb-6 font-display text-2xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

const steps = [
  { label: "request", value: "Show me Kushagra's work" },
  { label: "tool call", value: "list_projects()" },
  { label: "permission", value: "allowed", tone: "text-accent" },
  { label: "result", value: "CompShop, AgenticAI, AscendPath", tone: "text-ok" },
];

export function Trace() {
  return (
    <figure className="rounded-lg border border-line bg-surface font-mono text-sm">
      <figcaption className="border-b border-line px-4 py-2 text-xs text-muted">
        execution trace
      </figcaption>
      <ol className="divide-y divide-line">
        {steps.map((step) => (
          <li key={step.label} className="grid grid-cols-[7rem_1fr] gap-3 px-4 py-3">
            <span className="text-muted">{step.label}</span>
            <span className={step.tone ?? "text-fg"}>{step.value}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

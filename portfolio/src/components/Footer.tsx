import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-5xl px-5 py-6 font-mono text-xs text-muted">
        {site.name}
      </p>
    </footer>
  );
}

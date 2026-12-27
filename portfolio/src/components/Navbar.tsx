import { nav, site } from "@/lib/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 font-mono text-sm"
      >
        <a href="#top" className="text-fg">
          <span className="text-accent">&gt;</span> {site.name}
        </a>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-muted">
          {nav.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="hover:text-accent">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

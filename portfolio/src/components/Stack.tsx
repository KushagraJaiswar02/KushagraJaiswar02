import {
  siCss, siExpress, siFlask, siGit, siGithub, siGooglegemini, siHtml5, siJavascript, siJsonwebtokens,
  siMongodb, siMysql, siNextdotjs, siNodedotjs, siOllama, siOpenjdk, siPostgresql, siPostman, siPython,
  siReact, siRedis, siRender, siSocketdotio, siSupabase, siTailwindcss, siTypescript, siVercel,
  type SimpleIcon,
} from "simple-icons";
import { Reveal } from "./Reveal";

const groups: { name: string; icons: SimpleIcon[] }[] = [
  { name: "Languages", icons: [siTypescript, siJavascript, siPython, siOpenjdk] },
  { name: "Frontend", icons: [siReact, siNextdotjs, siTailwindcss, siHtml5, siCss] },
  { name: "Backend", icons: [siNodedotjs, siExpress, siSocketdotio, siJsonwebtokens, siFlask] },
  { name: "Data", icons: [siMongodb, siMysql, siPostgresql, siRedis, siSupabase] },
  { name: "AI and tools", icons: [siOllama, siGooglegemini, siGit, siGithub, siPostman, siVercel, siRender] },
];

// Near-black brand colours would disappear on the dark background.
function colour(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 70 ? "#d6cfc2" : `#${hex}`;
}

function Icon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 fill-current">
      <path d={icon.path} />
    </svg>
  );
}

export function Marquee() {
  const all = groups.flatMap((g) => g.icons);
  return (
    <div aria-hidden="true" className="marquee-row -mx-5 overflow-hidden border-y border-line py-5">
      <div className="marquee flex w-max text-muted">
        {[...all, ...all].map((icon, i) => (
          <span key={i} className="px-7">
            <Icon icon={icon} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  let n = 0;
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <Reveal key={group.name} className="grid gap-3 md:grid-cols-[10rem_1fr] md:items-center">
          <h3 className="font-mono text-xs uppercase text-muted">{group.name}</h3>
          <ul className="flex flex-wrap gap-3">
            {group.icons.map((icon) => (
              <li key={icon.slug} className="float" style={{ animationDelay: `${(n++ % 7) * -0.5}s` }}>
                <div
                  className="flex h-24 w-24 flex-col items-center justify-center gap-2 border border-line bg-surface text-muted transition duration-300 hover:-translate-y-2 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                  style={{ "--brand": colour(icon.hex) } as React.CSSProperties}
                >
                  <Icon icon={icon} />
                  <span className="px-1 text-center font-mono text-[10px] text-fg">{icon.slug === "openjdk" ? "Java" : icon.title}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

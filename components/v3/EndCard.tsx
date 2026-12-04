import Link from "next/link";
import Fire from "./Fire";
import { initials } from "./bits";

// One shared piece for "end of the list" and "nothing here yet" moments.
// night: navy card with flames that light one by one (end of a feed).
// paper: soft card with a small stone-and-flame scene (empty states, 404).
type Action = { href: string; label: string };
type Props = {
  tone?: "night" | "paper";
  title: string;
  text?: string;
  waiting?: string[]; // names of people still waiting for prayer
  primary?: Action;
  secondary?: Action;
  as?: "h1" | "h2" | "p";
  art?: "flames" | "stones" | "bell";
};

export default function EndCard({ tone = "paper", title, text, waiting = [], primary, secondary, as = "p", art }: Props) {
  const H = as;
  const scene = art ?? (tone === "night" ? "flames" : "stones");
  return (
    <section className={`end-card end-${tone} rise`}>
      {scene === "flames" && <FlameArc />}
      {scene === "stones" && <StoneScene />}
      {scene === "bell" && <BellScene />}
      <H className="end-title">{title}</H>
      {text && <p className="end-text">{text}</p>}
      {waiting.length > 0 && (
        <p className="end-waiting">
          <span className="end-faces" aria-hidden="true">
            {waiting.slice(0, 4).map((n, i) => <span key={i} className="end-face">{initials(n)}</span>)}
          </span>
          {waiting.length === 1 ? `${waiting[0]} is still waiting for prayer` : `${waiting[0]} and ${waiting.length - 1} ${waiting.length === 2 ? "other" : "others"} are still waiting for prayer`}
        </p>
      )}
      {(primary || secondary) && (
        <div className="end-actions">
          {primary && <Link href={primary.href} className="end-btn press">{primary.label}</Link>}
          {secondary && <Link href={secondary.href} className="end-link">{secondary.label}</Link>}
        </div>
      )}
    </section>
  );
}

// Seven flames on a gentle arc around a check mark. They light left to right when the card scrolls in.
function FlameArc() {
  const n = 7;
  return (
    <div className="end-art end-arc" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1) - 0.5; // -0.5..0.5
        return (
          <span key={i} className="end-arc-f" style={{ ["--x" as string]: `${t * 200}px`, ["--y" as string]: `${Math.abs(t) * Math.abs(t) * 90}px`, ["--k" as string]: i }}>
            <Fire seed={i + 11} />
          </span>
        );
      })}
      <span className="end-seal">
        <svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" /></svg>
      </span>
    </div>
  );
}

// Three stacked stones (the Ebenezer motif) with one small flame on top.
function StoneScene() {
  return (
    <div className="end-art end-stones" aria-hidden="true">
      <svg viewBox="0 0 120 80" className="end-stone-svg">
        <ellipse cx="60" cy="72" rx="46" ry="6" className="s-shadow" />
        <path className="s1" d="M22 62c0-9 15-14 38-14s38 5 38 14-15 10-38 10-38-1-38-10z" />
        <path className="s2" d="M32 46c0-8 12-12 28-12s28 4 28 12-12 9-28 9-28-1-28-9z" />
        <path className="s3" d="M43 31c0-6 8-10 17-10s17 4 17 10-8 7-17 7-17-1-17-7z" />
      </svg>
      <span className="end-stone-fire"><Fire seed={4} /></span>
    </div>
  );
}

function BellScene() {
  return (
    <div className="end-art end-bell" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15L6 16z" /><path d="M10 20a2 2 0 004 0" /></svg>
      <span className="end-bell-fire"><Fire seed={8} /></span>
    </div>
  );
}

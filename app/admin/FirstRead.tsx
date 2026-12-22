import { hasSafetyFlag, type Flag } from "@/lib/firstRead";

const SHORT: Record<string, string> = { "self-harm": "Safety: self-harm", abuse: "Safety: abuse", money: "Money", phone: "Phone number", email: "Email address", link: "Link", medical: "Medical", named: "Names someone", promotion: "Promotion" };

export function FlagChips({ flags }: { flags: Flag[] }) {
  if (!flags.length) return <span className="fr-chips"><span className="fr-chip fr-ok">Nothing flagged</span></span>;
  return (
    <span className="fr-chips">
      {flags.map((f) => <span key={f.code} className={`fr-chip fr-${f.level}`}>{SHORT[f.code] ?? f.code}</span>)}
    </span>
  );
}

/** What the automatic first read noticed, with what to do about each. A person always decides. */
export function FirstRead({ flags }: { flags: Flag[] }) {
  if (!flags.length) return null;
  return (
    <div className={`fr-box${hasSafetyFlag(flags) ? " fr-box-safety" : ""}`}>
      <p className="fr-title">First read</p>
      <ul>
        {flags.map((f) => <li key={f.code}><b>{SHORT[f.code] ?? f.code}.</b> {f.label}</li>)}
      </ul>
      {hasSafetyFlag(flags) && <p className="body-s">Don’t publish yet. Follow the safeguarding steps in the team playbook: reply within 24 hours with care, share a helpline, and never post names.</p>}
    </div>
  );
}

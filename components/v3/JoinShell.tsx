import Link from "next/link";
import Fire from "./Fire";
import JoinQuotes, { type JoinQuote } from "./JoinQuotes";
import JoinWall from "./JoinWall";
import { site } from "@/lib/site";
import { AltarMark } from "../Mark";

// The frame shared by every first-time step (join, then "how should people see you?").
// Desktop: testimonies drift behind one floating card. Phone: one testimony card on top, the step below (Figma iPhone Join).
export default function JoinShell({ quotes, wall, children }: { quotes: JoinQuote[]; wall: JoinQuote[]; children: React.ReactNode }) {
  const logo = (cls: string) => (
    <Link href="/" className={cls} aria-label={`${site.name}, home`}>
      <AltarMark size={28} className="logo-mark" />
      <span aria-hidden="true">{site.name.replace(/\s+/g, "")}</span>
    </Link>
  );
  return (
    <div className="join">
      <JoinWall quotes={wall} />
      {logo("join-logo join-logo-top")}
      <section className="join-panel" aria-label="A testimony from the community">
        {logo("join-logo")}
        <p className="join-kicker">People are telling what God did, today.</p>
        <JoinQuotes quotes={quotes} />
        <div className="flame-field join-flames" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => <Fire key={i} seed={i} lit={(i * 7) % 5 !== 0} />)}
        </div>
        <p className="flame-note">Each flame is a prayer someone prayed.</p>
      </section>
      <section className="join-form">{children}</section>
    </div>
  );
}

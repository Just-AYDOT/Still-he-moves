import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Fire from "@/components/v3/Fire";
import { currentMember } from "@/lib/auth";

export const metadata: Metadata = { title: "Welcome", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Welcome() {
  const me = await currentMember();
  if (!me) redirect("/join");
  const first = me.name.split(" ")[0] || "friend";
  const steps = [
    { href: "/prayer-wall", title: "Pray for someone", text: "Someone is waiting right now. Tap “I prayed” and their flame grows.", fire: true },
    { href: "/stories", title: "Read what God did", text: "Testimonies from people like you, each one checked by our team." },
    { href: "/prayer-wall#post", title: "Post a prayer request", text: "Tell us what you are trusting God for. Others will pray with you." },
    { href: "/share", title: "Share your testimony", text: "Four short parts, about ten minutes. You can stay anonymous." },
  ];
  return (
    <div className="v3">
      <div className="wrap" style={{ maxWidth: 640, paddingBlock: "48px 80px", display: "grid", gap: 20 }}>
        <p style={{ fontSize: 40 }}><Fire seed={2} /></p>
        <h1 className="t-title">Welcome, {first}.</h1>
        <p className="muted">You are in. Here is where to start.</p>
        <div style={{ display: "grid", gap: 12 }}>
          {steps.map((s, i) => (
            <Link key={s.href + i} href={s.href} className="v3-card welcome-step rise press" style={{ ["--i" as string]: i }}>
              <b>{s.title} {s.fire && <Fire seed={i} />}</b>
              <span className="muted">{s.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

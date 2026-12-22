import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import PrefsForm from "@/components/v3/PrefsForm";
import { currentMember, memberEmail } from "@/lib/auth";
import { getPrefs } from "@/lib/prefs";

export const metadata: Metadata = { title: "Notification settings", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function NotificationSettings() {
  const me = await currentMember();
  if (!me) redirect("/join?next=/notifications/settings");
  const [prefs, email] = await Promise.all([getPrefs(me.uid), memberEmail(me.uid)]);
  return (
    <div className="v3">
      <div className="wrap" style={{ maxWidth: 640, paddingBlock: "32px 80px", display: "grid", gap: 16 }}>
        <Link href="/notifications" className="post-more">← Notifications</Link>
        <h1 className="t-title" style={{ fontSize: 38 }}>Notification settings</h1>
        <p className="muted">Choose what you hear from us. Changes save straight away.</p>
        <PrefsForm initial={prefs} email={!!email} />
      </div>
    </div>
  );
}

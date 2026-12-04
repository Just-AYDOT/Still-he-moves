"use client";

export default function SignOutButton() {
  return (
    <button className="ghost-btn press" onClick={async () => { const { signOutEverywhere } = await import("@/lib/firebaseClient"); await signOutEverywhere(); window.location.href = "/"; }}>
      Sign out
    </button>
  );
}

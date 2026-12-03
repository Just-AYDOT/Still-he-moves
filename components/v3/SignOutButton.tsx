"use client";
import { signOutEverywhere } from "@/lib/firebaseClient";

export default function SignOutButton() {
  return (
    <button className="ghost-btn press" onClick={async () => { await signOutEverywhere(); window.location.href = "/"; }}>
      Sign out
    </button>
  );
}

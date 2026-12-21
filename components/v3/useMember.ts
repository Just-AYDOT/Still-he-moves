"use client";
import { useEffect, useState } from "react";

export type MeState = { loaded: boolean; enabled: boolean; signedIn: boolean; name: string | null; hasProfile: boolean; mine: string[]; follows: string[] };
let cache: Promise<MeState> | null = null;

/** Who is signed in, from /api/me. Shared by the nav, the prayer wall and the share page. */
export function useMember(): MeState {
  const [me, setMe] = useState<MeState>({ loaded: false, enabled: false, signedIn: false, name: null, hasProfile: false, mine: [], follows: [] });
  useEffect(() => {
    cache ??= fetch("/api/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => ({ loaded: true, enabled: !!d.enabled, signedIn: !!d.signedIn, name: d.name ?? null, hasProfile: !!d.hasProfile, mine: d.mine ?? [], follows: d.follows ?? [] }))
      .catch(() => ({ loaded: true, enabled: false, signedIn: false, name: null, hasProfile: false, mine: [], follows: [] }));
    let live = true;
    cache.then((m) => live && setMe(m));
    return () => { live = false; };
  }, []);
  return me;
}

// Button taps we count, as daily totals only. No visitor id, no cookie, nothing about who tapped.
export const TAPS = {
  share_open: "Opened Share",
  share_whatsapp: "Shared to WhatsApp",
  share_image: "Saved share image",
  share_copy: "Copied link",
  share_more: "Used phone share menu",
  give_open: "Opened Donate",
  give_go: "Went to Paystack",
  today_share: "Shared Today’s verse",
  today_image: "Shared or saved a Today card",
  today_open: "Opened Today’s cards",
  install_open: "Saw Add to home screen",
  install_go: "Added to home screen",
  kit_download: "Downloaded a Gather card",
} as const;
export type Tap = keyof typeof TAPS;

/** Fire-and-forget from the browser. Never blocks or breaks the button it sits on. */
export function track(tap: Tap) {
  try {
    const body = JSON.stringify({ tap });
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) return;
    fetch("/api/track", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true }).catch(() => {});
  } catch {}
}

// Tag links we send out, so Vercel Analytics can show which post, share or email brought each visit.
// Only outgoing links get tags; pages keep their clean canonical address for Google.
export function tagged(url: string, source: string, medium: string, campaign: string) {
  try {
    const u = new URL(url);
    u.searchParams.set("utm_source", source);
    u.searchParams.set("utm_medium", medium);
    u.searchParams.set("utm_campaign", campaign);
    return u.toString();
  } catch {
    return url;
  }
}

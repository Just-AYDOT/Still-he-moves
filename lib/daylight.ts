// Day and night theme: dark from 7pm to 6am in the visitor's own time.
// A manual pick from the toggle lasts until the next switch (6am or 7pm), then the clock takes over again.
export const NIGHT_FROM = 19;
export const DAY_FROM = 6;

export function themeForNow(d = new Date()): "dark" | "light" {
  const h = d.getHours();
  return h >= NIGHT_FROM || h < DAY_FROM ? "dark" : "light";
}

export function nextSwitch(d = new Date()) {
  const n = new Date(d);
  const h = d.getHours();
  if (h < DAY_FROM) n.setHours(DAY_FROM, 0, 0, 0);
  else if (h < NIGHT_FROM) n.setHours(NIGHT_FROM, 0, 0, 0);
  else { n.setDate(n.getDate() + 1); n.setHours(DAY_FROM, 0, 0, 0); }
  return n.getTime();
}

export function currentTheme(): "dark" | "light" {
  try {
    const pick = JSON.parse(localStorage.getItem("theme-pick") || "null");
    if (pick && pick.until > Date.now() && (pick.t === "dark" || pick.t === "light")) return pick.t;
  } catch {}
  return themeForNow();
}

// Inline, before first paint, so nobody sees the wrong theme flash. Mirrors currentTheme().
export const themeHeadScript = `(function(){var r=document.documentElement,h=new Date().getHours(),t=h>=${NIGHT_FROM}||h<${DAY_FROM}?"dark":"light";try{var p=JSON.parse(localStorage.getItem("theme-pick")||"null");if(p&&p.until>Date.now()&&(p.t==="dark"||p.t==="light"))t=p.t}catch(e){}r.dataset.theme=t})();`;

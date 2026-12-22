// The automatic first read. Before a person reviews a post, this marks what to look at closely.
// It never publishes or rejects anything; a person always decides. It runs on the text alone, on our
// own server, so nothing is sent to any outside service.

export type Flag = { code: string; label: string; level: "safety" | "check" };

type Rule = { code: string; label: string; level: Flag["level"]; test: RegExp | ((text: string) => boolean) };

// A run of digits, spaces and dashes counts as a phone number only with 10 or more digits, so "2019 - 2021" is not one.
const hasPhone = (t: string) => (t.match(/\+?\d[\d\s().-]{8,}\d/g) ?? []).some((m) => m.replace(/\D/g, "").length >= 10);

const RULES: Rule[] = [
  {
    code: "self-harm",
    level: "safety",
    label: "May be at risk of self-harm. Follow the safeguarding steps before anything else.",
    test: /\b(kill(ing)? my ?self|end(ing)? (it all|my life)|take my (own )?life|suicid\w*|want(ed)? to die|wish i (was|were) dead|better off dead|no reason to live|self[- ]?harm|cut(ting)? myself|overdos\w*)\b/i,
  },
  {
    code: "abuse",
    level: "safety",
    label: "Mentions abuse or violence. Follow the safeguarding steps and never publish names.",
    test: /\b(abus(e|ed|ing|er)|rap(e|ed|ist)|molest\w*|defile(d|ment)?|assault(ed)?|beat(s|ing)? me|beaten by|domestic violence|touched me|trafficked|forced (me|to marry))\b/i,
  },
  {
    code: "money",
    level: "check",
    label: "Asks for money or gives bank details. Remove them, or don't publish.",
    test: /\b(account (number|no\.?|name)|acct\.? no|bank details|send (me )?(money|funds)|transfer to|support me financially|donate to (me|my)|gofundme|cash ?app|paypal|opay|palmpay|moniepoint)\b|\b\d{10}\b[^\n]{0,40}\b(bank|gtb|uba|access|zenith|first bank|fcmb|wema|kuda)\b|\b(bank|gtb|uba|access|zenith|first bank|fcmb|wema|kuda)\b[^\n]{0,40}\b\d{10}\b/i,
  },
  {
    code: "phone",
    level: "check",
    label: "Has a phone number. Take it out before publishing.",
    test: hasPhone,
  },
  {
    code: "email",
    level: "check",
    label: "Has an email address. Take it out before publishing.",
    test: /[\w.+-]+@[\w-]+\.[\w.]+/,
  },
  {
    code: "link",
    level: "check",
    label: "Has a link or social handle. Check where it goes, or take it out.",
    test: /(https?:\/\/|www\.|\b[\w-]+\.(com|ng|org|net|tv|live)\b|(^|\s)@[A-Za-z_]\w{2,})/i,
  },
  {
    code: "medical",
    level: "check",
    label: "Medical healing. Call the storyteller, and ask for a report or scan if they have one. Never tell anyone to stop treatment.",
    test: /\b(cancer|tumou?r|hiv|aids|diabet\w*|stroke|kidney|liver|heart (disease|failure|attack)|surgery|operation|diagnos\w*|scan|x-?ray|test results?|doctors?|hospital|blind|deaf|paraly[sz]\w*|barren|infertil\w*|fibroids?|seizures?|epilep\w*|sickle|covid|chemo\w*|dialysis|miscarr\w*|pregnan\w*|disabilit\w*|stopped (my|the) (drugs|medication))\b/i,
  },
  {
    code: "named",
    level: "check",
    label: "Names a person, minister or church. Check the storyteller is happy to name them, and that it's fair to them.",
    test: /\b([Dd]r|[Dd]octor|[Pp]astor|[Pp]st|[Bb]ishop|[Pp]rophet|[Pp]rophetess|[Aa]postle|[Rr]ev|[Rr]everend|[Ee]vangelist|[Mm]r|[Mm]rs|[Mm]iss|[Mm]s|[Dd]addy|[Mm]ummy|[Pp]apa|[Mm]ama)\.?\s+[A-Z][a-z]+|\b[A-Z][a-z]+ (Church|Chapel|Ministr(y|ies)|Assembly|Cathedral|Tabernacle)\b/,
  },
  {
    code: "promotion",
    level: "check",
    label: "May be promoting a ministry, product or event rather than telling what God did.",
    test: /\b(follow (me|my page|us)|subscribe to|my (ministry|channel|page|programme|program|crusade)|our (crusade|programme|program|conference)|anointing oil|prayer (mantle|handkerchief)|seed (of|offering)|sow a seed|dm me)\b/i,
  },
];

/** Flags for one post, safety first. Empty when nothing stands out. */
export function firstRead(...texts: (string | null | undefined)[]): Flag[] {
  const text = texts.filter(Boolean).join("\n");
  if (!text.trim()) return [];
  const out: Flag[] = [];
  for (const r of RULES) if (typeof r.test === "function" ? r.test(text) : r.test.test(text)) out.push({ code: r.code, label: r.label, level: r.level });
  return out.sort((a, b) => (a.level === b.level ? 0 : a.level === "safety" ? -1 : 1));
}

export function hasSafetyFlag(flags: Flag[]) {
  return flags.some((f) => f.level === "safety");
}

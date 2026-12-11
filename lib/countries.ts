// Country calling codes for the phone sign-in field: [ISO code, dial code, name]. Kept short and common;
// anyone else can pick "Other" and type their full number with its + code.
export const COUNTRIES: [string, string, string][] = [
  ["NG", "+234", "Nigeria"], ["GH", "+233", "Ghana"], ["KE", "+254", "Kenya"], ["ZA", "+27", "South Africa"], ["UG", "+256", "Uganda"],
  ["TZ", "+255", "Tanzania"], ["RW", "+250", "Rwanda"], ["ZM", "+260", "Zambia"], ["ZW", "+263", "Zimbabwe"], ["CM", "+237", "Cameroon"],
  ["ET", "+251", "Ethiopia"], ["MW", "+265", "Malawi"], ["SL", "+232", "Sierra Leone"], ["LR", "+231", "Liberia"], ["CI", "+225", "Côte d’Ivoire"],
  ["CD", "+243", "DR Congo"], ["EG", "+20", "Egypt"], ["GB", "+44", "United Kingdom"], ["IE", "+353", "Ireland"], ["US", "+1", "United States / Canada"],
  ["JM", "+1876", "Jamaica"], ["TT", "+1868", "Trinidad and Tobago"], ["BR", "+55", "Brazil"], ["MX", "+52", "Mexico"], ["CO", "+57", "Colombia"],
  ["DE", "+49", "Germany"], ["FR", "+33", "France"], ["NL", "+31", "Netherlands"], ["IT", "+39", "Italy"], ["ES", "+34", "Spain"],
  ["PT", "+351", "Portugal"], ["UA", "+380", "Ukraine"], ["IN", "+91", "India"], ["PK", "+92", "Pakistan"], ["PH", "+63", "Philippines"],
  ["ID", "+62", "Indonesia"], ["KR", "+82", "South Korea"], ["CN", "+86", "China"], ["SG", "+65", "Singapore"], ["AE", "+971", "United Arab Emirates"],
  ["AU", "+61", "Australia"], ["NZ", "+64", "New Zealand"], ["--", "+", "Other (type the full number)"],
];

/** A best guess at the visitor's country from their browser language (e.g. en-GB → +44). Nigeria if unsure. */
export function guessCountry(): string {
  try {
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const l of langs) {
      const region = new Intl.Locale(l).maximize().region;
      const hit = COUNTRIES.find((c) => c[0] === region);
      if (hit && l.includes("-")) return hit[1];
    }
  } catch {}
  return "+234";
}

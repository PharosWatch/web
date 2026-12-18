// One place for the project name, so renaming is a one-line change.
// "Pharoswatch" is the chosen name; the GitHub organisation is not created yet.
export const BRAND = {
  name: "Pharoswatch",
  first: "Pharos",
  second: "watch",
  tagline: "Open, read-only checks of public Zcash light-wallet servers.",
  github: process.env.NEXT_PUBLIC_GITHUB_ORG ?? "pharoswatch",
  year: 2026,
} as const;

export const gh = (path = "") => `https://github.com/${BRAND.github}${path ? `/${path}` : ""}`;

import type { SectionSlug } from "./projects";

/**
 * Brand sub-sections. To add work: put the project in projects.ts, then add its slug to a group here.
 * A group (or brand) with nothing in it shows "New work coming soon".
 */
export type BrandHub = {
  slug: string;
  name: string;
  /** Section pages this brand appears on. */
  showOn: SectionSlug[];
  groups: { name: string; projects: string[] }[];
};

export const brandHubs: BrandHub[] = [
  {
    slug: "don-lopez",
    name: "Don Lopez",
    showOn: ["commercial"],
    groups: [{ name: "Never Miss a Story", projects: ["don-lopez"] }],
  },
  {
    slug: "klean",
    name: "Klean",
    showOn: ["commercial"],
    groups: [
      { name: "Lookbooks", projects: [] },
      { name: "Reels", projects: ["klean-swim"] },
    ],
  },
  { slug: "beyond-body", name: "Beyond Body", showOn: ["commercial"], groups: [] },
  {
    slug: "identt",
    name: "Identt",
    showOn: ["commercial", "fashion", "creative"],
    groups: [{ name: "Taala Neshrab Shay", projects: ["taala-neshrab-shay"] }],
  },
];

export const hubsOn = (section: SectionSlug) => brandHubs.filter((h) => h.showOn.includes(section));

/** Projects already shown inside a brand on this page, so the main list doesn't repeat them. */
export const shownInHubs = (section: SectionSlug) => new Set(hubsOn(section).flatMap((h) => h.groups.flatMap((g) => g.projects)));

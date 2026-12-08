/**
 * Shared shape for every full case study (US-8: one reusable template,
 * driven by data, so adding a future project doesn't require new layout
 * code). Bonus fields are optional — CaseStudyLayout renders a
 * PlaceholderNote for any that are missing (US-6), never silently omitting
 * the section.
 */
export interface CaseStudyLink {
  label: string
  href: string
}

export interface CaseStudy {
  slug: string
  name: string
  emoji: string
  oneLineSummary: string

  // Core sections — always present (FR-2)
  problem: string
  targetUser: string
  competitors: string
  insight: string | PlaceholderContent
  solution: string

  // Bonus sections — optional (FR-2)
  distribution?: string | PlaceholderContent
  feedback?: string | PlaceholderContent
  impact?: ImpactStat[] | PlaceholderContent
  quotes?: string[] | PlaceholderContent

  /** Optional forward-looking pitch: "what if we took this further". */
  vision?: CaseStudyVision

  techStack: string[]
  links: CaseStudyLink[]
  /** Live demo / app link surfaced as a distinct "Try it" CTA (US-11). */
  tryItLink?: CaseStudyLink
}

export interface VisionTable {
  headers: string[]
  rows: string[][]
  /** Optional app icon per row (same order as rows), e.g. '/app-icons/x.png'. A lettered tile shows when missing. */
  icons?: (string | undefined)[]
}

export interface VisionSection {
  title: string
  paragraphs?: string[]
  table?: VisionTable
  bullets?: string[]
}

/** Text may contain inline [label](https://url) links. Forward-looking section. Anything not yet measured is labelled a target. */
export interface CaseStudyVision {
  heading: string
  intro: string
  sections: VisionSection[]
}

export interface ImpactStat {
  value: string
  label: string
}

/** Marks a section as intentionally left for the author to fill in later. */
export interface PlaceholderContent {
  placeholder: true
  note: string
}

export function isPlaceholder(value: unknown): value is PlaceholderContent {
  return typeof value === 'object' && value !== null && (value as PlaceholderContent).placeholder === true
}

export function placeholder(note: string): PlaceholderContent {
  return { placeholder: true, note }
}

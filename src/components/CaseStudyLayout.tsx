import type { ReactNode } from 'react'
import type { CaseStudy } from '../content/types'
import { isPlaceholder } from '../content/types'
import { PlaceholderNote } from './PlaceholderNote'
import { StatBlock } from './StatBlock'
import '../styles/case-study.css'

/**
 * The one reusable case-study template (US-8) — every full case study
 * (Vine to Wine, my-fitness-app, and any future project) renders through
 * this component. Always renders all 6 core sections (US-5). Any bonus
 * section that's missing or explicitly a placeholder renders a
 * PlaceholderNote instead of being silently omitted (US-6).
 */
export function CaseStudyLayout({ study }: { study: CaseStudy }) {
  return (
    <article className="container case-study" data-testid="case-study-layout">
      <div className="case-study__eyebrow-row">
        <span aria-hidden="true">{study.emoji}</span>
        <p className="eyebrow">Case Study</p>
      </div>
      <h1 className="case-study__title">{study.name}</h1>
      <p className="case-study__summary">{study.oneLineSummary}</p>

      <div className="case-study__cta-row">
        {study.tryItLink && (
          <a
            href={study.tryItLink.href}
            target="_blank"
            rel="noreferrer"
            className="pill-button pill-button--accent"
            data-testid="try-it-cta"
          >
            {study.tryItLink.label}
          </a>
        )}
        {study.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="pill-button pill-button--ghost"
          >
            {link.label}
          </a>
        ))}
      </div>

      <Section title="The Problem">{study.problem}</Section>
      <Section title="Target User">{study.targetUser}</Section>
      <Section title="Competitors">{study.competitors}</Section>
      <BonusSection title="Insight" content={study.insight} />
      <Section title="The Solution">{study.solution}</Section>

      {study.vision && <VisionBlock vision={study.vision} />}

      <section className="case-study__section">
        <h2>Tech Stack</h2>
        <div className="case-study__tech-chips">
          {study.techStack.map((tech) => (
            <span key={tech} className="tag-chip">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <hr className="rule" />

      <div className="case-study__bonus">
        <p className="eyebrow case-study__bonus-heading">Bonus</p>
        <BonusSection title="Distribution" content={study.distribution} />
        <BonusSection title="What Changed Based on Feedback" content={study.feedback} />
        <ImpactSection impact={study.impact} />
        <QuotesSection quotes={study.quotes} />
      </div>
    </article>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="case-study__section">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  )
}

/** Renders real content, or a PlaceholderNote when content is a placeholder
 * or missing entirely — a bonus section is never silently omitted (US-6). */
function BonusSection({
  title,
  content,
}: {
  title: string
  content?: string | { placeholder: true; note: string }
}) {
  return (
    <section className="case-study__section">
      <h2>{title}</h2>
      {content === undefined ? (
        <PlaceholderNote>{`${title} not written yet.`}</PlaceholderNote>
      ) : isPlaceholder(content) ? (
        <PlaceholderNote>{content.note}</PlaceholderNote>
      ) : (
        <p>{content}</p>
      )}
    </section>
  )
}

function ImpactSection({ impact }: { impact: CaseStudy['impact'] }) {
  return (
    <section className="case-study__section">
      <h2>Impact</h2>
      {impact === undefined ? (
        <PlaceholderNote>Impact numbers not available yet.</PlaceholderNote>
      ) : isPlaceholder(impact) ? (
        <PlaceholderNote>{impact.note}</PlaceholderNote>
      ) : (
        <div className="case-study__stats-row">
          {impact.map((stat) => (
            <StatBlock key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      )}
    </section>
  )
}

function QuotesSection({ quotes }: { quotes: CaseStudy['quotes'] }) {
  return (
    <section className="case-study__section">
      <h2>Real User Quotes</h2>
      {quotes === undefined ? (
        <PlaceholderNote>No quotes collected yet.</PlaceholderNote>
      ) : isPlaceholder(quotes) ? (
        <PlaceholderNote>{quotes.note}</PlaceholderNote>
      ) : (
        <ul className="case-study__quotes">
          {quotes.map((quote) => (
            <li key={quote}>
              <blockquote>&ldquo;{quote}&rdquo;</blockquote>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function VisionBlock({ vision }: { vision: NonNullable<CaseStudy['vision']> }) {
  return (
    <div className="case-study__vision" data-testid="case-study-vision">
      <p className="eyebrow">{vision.heading}</p>
      <p className="case-study__vision-intro">{vision.intro}</p>
      {vision.sections.map((section) => (
        <section key={section.title} className="case-study__section">
          <h2>{section.title}</h2>
          {section.paragraphs?.map((text) => (
            <p key={text}>
              <RichText text={text} />
            </p>
          ))}
          {section.bullets && (
            <ul className="case-study__bullets">
              {section.bullets.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          )}
          {section.table && (
            <div className="case-study__table-wrap">
              <table className="case-study__table">
                <thead>
                  <tr>
                    {section.table.headers.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, r) => (
                    <tr key={`${r}-${row[0]}`}>
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th key={`${i}-${cell}`} scope="row">
                            {section.table?.icons ? (
                              <span className="case-study__app-cell">
                                <AppIcon name={cell} src={section.table.icons[r]} />
                                {cell}
                              </span>
                            ) : (
                              cell
                            )}
                          </th>
                        ) : (
                          <td key={`${i}-${cell}`}>
                            <RichText text={cell} />
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  )
}

const LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g

/** Renders plain text with inline [label](https://url) links turned into anchors. */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(LINK_PATTERN)) {
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    parts.push(
      <a key={`${index}-${match[2]}`} href={match[2]} target="_blank" rel="noreferrer">
        {match[1]}
      </a>,
    )
    last = index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

function AppIcon({ name, src }: { name: string; src?: string }) {
  if (src) {
    const url = src.startsWith('/') ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${src}` : src
    return <img className="case-study__app-icon" src={url} alt="" width={28} height={28} loading="lazy" />
  }
  return (
    <span className="case-study__app-icon case-study__app-icon--fallback" aria-hidden="true">
      {name.charAt(0)}
    </span>
  )
}

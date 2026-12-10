import { placeholder, type CaseStudy } from '../types'

/**
 * Sourced from the real zrkidd-pixel/my-fitness-app repo (README.md and its
 * own aidlc-docs/inception/requirements/requirements.md), which is private
 * — no public repo link is shown. The deployed app itself is public
 * (Netlify), so that's used as the "Try it" link (US-11).
 */
export const myFitnessApp: CaseStudy = {
  slug: 'my-fitness-app',
  name: 'My Fitness App',
  emoji: '💪',
  oneLineSummary:
    'An AI-native fitness tracker that makes nutrition logging take seconds instead of minutes — describe a meal or snap a photo and it is logged — alongside training and body composition tracking, with open-weight models behind every AI feature and a local-first design.',

  problem:
    "Logging nutrition accurately is tedious enough that most people quit: manually searching and tapping for every ingredient is slow, so people either stop logging or start estimating by eye. The data that would tell them what is actually working never gets captured. On top of that, most fitness apps require an account and a subscription before they let you track anything.",
  targetUser:
    'Serious lifters and athletes who want to measure their own results and decide for themselves what works — people who already track training and want nutrition and body composition in the same place, without the logging tax. I built it first as that user.',
  competitors:
    'Mainstream fitness apps (Strong, Hevy, MyFitnessPal, Cronometer) — most require accounts and cloud sync, and several gate core features behind a subscription. The common manual workaround among serious lifters is a spreadsheet or a paper log for workouts, and estimating meals by eye instead of logging them at all because manual food search is too slow to sustain.',
  insight:
    "I built this to track my own results, based on what I thought was best — not what a generic app assumed. The insight: the bottleneck in tracking nutrition is not motivation, it is input friction. If describing a meal in plain language is all it takes, logging stops being a chore and the data finally gets captured. That makes AI the core of the product, not a feature bolted onto a food database.",
  solution:
    "A local-first app covering Training, Nutrition (log a meal by describing it, snapping a photo, or scanning a barcode), Progress, and Goals. On top sits the AI Coach, live in production: pick one of three coaches (Riley is encouraging, Nova explains the why, Cole is direct) and it proposes concrete changes to your plan that you apply or undo. A separate Coach View lets a human trainer work with a client through opt-in accounts. Deliberately did NOT build: a social layer, or any requirement to sign in for the core app.",

  distribution: placeholder('Add real distribution numbers here once available — e.g. social posts, view counts.'),
  feedback: placeholder('Add what changed based on real user feedback here — especially anything users did that surprised you.'),
  impact: placeholder('Add real usage numbers here once available — total users, weekly active users, etc.'),
  quotes: placeholder('Add real user quotes here — a text, a DM, a review, anything describing the value someone got from the app.'),

  vision: {
    heading: 'What if we took this further',
    intro:
      'Today this is a live product built around my own results. This section is the pitch for building it for everyone who has quit a food log. Every number is a target, not a result.',
    sections: [
      {
        title: 'The centerpiece: an AI coach that proposes, you decide',
        paragraphs: [
          'The AI Coach reads your training, nutrition, body and goals, but only the parts you switch on, and answers with a concrete change set you apply or undo. The model never edits your data on its own. Every proposal passes hard limits first (calories between 1,200 and 6,000, no single change over 25%), chats stay on your device, and a safety layer handles self-harm, pregnancy, disordered eating and under-18 users. Before launch, 63 safety-test replies across the three coaches produced no plan changes.',
        ],
        table: {
          headers: ['Agent', 'Job', 'What it may change'],
          rows: [
            ['Coach', 'Training', 'Exercises, sets, reps, days'],
            ['Fuel', 'Nutrition', 'Calorie, macro and meal plans'],
            ['Recon', 'Diagnosis', 'Nothing. It only explains'],
          ],
        },
      },
      {
        title: 'Why open-weight models',
        paragraphs: [
          "Every AI feature runs on an open-weight model: gpt-oss and Qwen for meal logging, [Amazon's Ergo](https://aws.amazon.com/ergo) for the coach. That means no vendor lock-in, the option to fine-tune on food data, and a path to private or on-device inference. Industry is moving the same way: a [Futurum Group survey](https://futurumgroup.com/insights/enterprises-embrace-open-weights-but-infrastructure-sellers-profit-most/) puts open-weight models at 34% of enterprise AI token usage, up from 23% a year earlier, and regulated fields like healthcare use them to keep data in-house, as in [TU Dresden's clinical AI work](https://ai.meta.com/blog/dresden-advancing-precision-oncology-built-with-llama/). The caveat: general-purpose vision models are [not yet precise enough](https://arxiv.org/html/2507.07048v1) for exact calorie counts, so the coach and meal logging keep the user in the loop.",
        ],
      },
      {
        title: 'Differentiation',
        table: {
          headers: ['App', 'How it handles meal logging', 'What AI logging costs'],
          rows: [
            ['MyFitnessPal', '[Meal Scan and Barcode Scan](https://www.myfitnesspal.com/premium-plus) are Premium features', 'Premium is $79.99 a year'],
            ['MacroFactor', '[Photo, text, voice and barcode logging](https://apps.apple.com/us/app/-/id1553503471)', 'Subscription only: $11.99 a month or $71.99 a year'],
            ['Cronometer', '[Photo logging is Gold-only](https://cronometer.com/blog/photo-logging/)', 'Requires a Gold subscription'],
            ['Hevy', '[Workout tracker, built for logging lifts](https://apps.apple.com/app/id1458862350), not meals', 'Free tier limits routines and history; Pro is $23.99 a year'],
            ['My Fitness App', 'Describe a meal, take a photo or scan a barcode, then an AI coach proposes plan changes you approve', 'No account needed to start, with training, nutrition and coaching in one app'],
          ],
          icons: ['/app-icons/myfitnesspal.png', '/app-icons/macrofactor.png', '/app-icons/cronometer.png', '/app-icons/hevy.png', undefined],
        },
      },
      {
        title: 'How I would measure it',
        paragraphs: [
          "North Star: active days per week. A day counts when you log a workout, a meal, or both. A tracker only works if it's kept, so this measures the habit across everything people come to the app for.",
        ],
        table: {
          headers: ['Area', 'Metric', 'Starting target'],
          rows: [
            ['Whole app', 'Active days per week', '5'],
            ['Whole app', 'Day 30 retention (still active around day 30)', '20%'],
            ['Training', 'Planned workouts actually done each week', '80%'],
            ['Training', 'Suggested weights used without changing them', '70%'],
            ['Nutrition', 'Median time to log a meal', '15 seconds'],
            ['Nutrition', 'AI, photo and barcode meals saved without edits', '60%'],
            ['AI coach', 'Coach changes approved', '50%'],
            ['AI coach', 'AI cost per active person per month', 'Under 50 cents'],
          ],
        },
      },
      {
        title: 'Roadmap',
        bullets: [
          'Now: text, photo and barcode logging; training, goals and body tracking; the AI Coach; and a human Coach View with opt-in accounts and sync.',
          'Next: an accuracy benchmark on labeled meals, an edit-and-learn loop for AI estimates, and a daily recap notification.',
          'Later: fine-tune an open-weight model on food and coaching data, end-to-end encrypted sync, and on-device inference.',
        ],
      },
    ],
  },

  techStack: [
    'Next.js',
    'TypeScript',
    'Redux Toolkit',
    'Dexie.js (IndexedDB)',
    'Tailwind CSS + shadcn/ui',
    'Groq (open-weight gpt-oss and Qwen)',
    'Amazon Bedrock (open-weight Ergo, AI Coach)',
    'Supabase (optional Coach View)',
    'Upstash Redis (rate limiting)',
    'Vitest',
    'fast-check (property-based testing)',
  ],
  links: [],
  tryItLink: { label: 'Try My Fitness App', href: 'https://my-fitness-log.netlify.app' },
}

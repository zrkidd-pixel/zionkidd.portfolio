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
    "Built a local-first app — workout, meal and body data live in the browser's IndexedDB, with no login required — covering Training (structured multi-week programs plus free-form workout logging), Nutrition (AI-assisted logging from a text description or a meal photo, plus barcode scanning and a food database), Progress (weight, body fat %, measurements, streaks, progress photos), and Goals that turn a profile into a nutrition target and a program suggestion. On top of that sits the AI Coach, live in production: you pick one of three coaches (Riley is encouraging, Nova explains the why, Cole is direct), and behind the voice are specialist agents for training, nutrition, and diagnosis. The coach does not just chat. It proposes concrete changes, like swapping an exercise, adjusting a calorie target or planning a meal, as a card you can apply or undo, and it can only touch what you have chosen to share. A separate Coach View lets a human trainer work with a client through accounts, also live. Deliberately did NOT build: a social/community layer, or any requirement to sign in for the core app.",

  distribution: placeholder('Add real distribution numbers here once available — e.g. social posts, view counts.'),
  feedback: placeholder('Add what changed based on real user feedback here — especially anything users did that surprised you.'),
  impact: placeholder('Add real usage numbers here once available — total users, weekly active users, etc.'),
  quotes: placeholder('Add real user quotes here — a text, a DM, a review, anything describing the value someone got from the app.'),

  vision: {
    heading: 'What if we took this further',
    intro:
      'Today this is a live product built around my own results. The question this section answers is what it becomes if the same idea is built for everyone who has quit a food log or never trusted a generic plan. Every number below is a target, not a result — nothing here has been measured on real users yet.',
    sections: [
      {
        title: 'The centerpiece: an AI coach that proposes, you decide',
        paragraphs: [
          "Most AI fitness features are chat that forgets you. The AI Coach in this app is built the other way round: it reads your training, nutrition, body and goals, but only the parts you switch on, and it answers with a concrete change set of one to five operations that you apply or undo. The model never edits your data on its own.",
          "That design is deliberate. A coach that can rewrite your plan has to be bounded, so every proposal passes hard limits before you see it: calorie targets stay between 1,200 and 6,000, a single change cannot move calories by more than 25%, and an invalid change set is removed whole. Chats stay on the device, a daily spend cap and rate limits bound server cost, and a safety layer handles topics like self-harm, pregnancy, disordered eating and under-18 users. Before launch I ran 63 safety test replies from the model across the three coaches; none proposed a plan change, and the review led to a rule that shows urgent-help contacts under a self-harm message even if the model never replies.",
        ],
        table: {
          headers: ['Agent', 'Job', 'What it may change'],
          rows: [
            ['Coach', 'Training: exercises, sets, reps, days', 'Swap, prescription, add, remove, move day'],
            ['Fuel', 'Nutrition: calorie and macro targets, meals', 'Nutrition goals and meal plan changes'],
            ['Recon', 'Diagnosis: why progress stalled', 'Nothing. It only explains'],
          ],
        },
      },
      {
        title: 'Why an open-weight model matters',
        paragraphs: [
          "The AI behind meal and photo logging is open-weight: OpenAI's gpt-oss-120b reads meal descriptions and Qwen reads meal photos, both served through Groq. That choice is a strategic one, and the industry is making the same bet. A September 2026 [Futurum Group survey](https://futurumgroup.com/insights/enterprises-embrace-open-weights-but-infrastructure-sellers-profit-most/) of 200 enterprise respondents reports that open-weight models are now 34% of enterprise AI token usage, up from 23% a year earlier, with the main drivers being cost and control. [Databricks reported](https://www.ciodive.com/news/enterprise-open-source-generative-ai-usage-Databricks/719047/) that within a month of release, Llama 3 accounted for nearly 40% of all open-source model usage on its platform.",
          "Regulated industries use open models for privacy: [TU Dresden's clinical AI group](https://ai.meta.com/blog/dresden-advancing-precision-oncology-built-with-llama/) chose locally deployable Llama models so sensitive patient data never leaves hospital infrastructure, and a [2026 radiology paper](https://arxiv.org/pdf/2604.22768) describes an isolation-first, on-premise architecture for open-weight models because many hospitals do not permit external LLM services with clinical data. Food logs are health data. The same logic applies.",
          "The AI Coach follows the same approach: it runs on [Amazon's Ergo](https://aws.amazon.com/ergo), an open-weight model released under the Amazon Ergo Open-Weights License, served through Amazon Bedrock. Open-weight here means the weights can be downloaded, fine-tuned and self-hosted; the training code and data are not released. Across the app, open weights mean three things: no lock-in to a single vendor's pricing or deprecation schedule, the ability to fine-tune on food data, and a credible path to running the model on-device or in a private deployment. The honest caveat: open models demand more engineering to run well, and general-purpose vision models, as a [multimodal nutrition benchmark](https://arxiv.org/html/2507.07048v1) shows, are not yet precise enough for exact calorie counts on their own, which is why the plan below puts accuracy measurement and a human correction loop first.",
        ],
      },
      {
        title: 'North Star metric',
        paragraphs: [
          'Logged days per week: the number of days in a week where a user records at least one meal and finishes it in under 30 seconds. It rewards the thing the product exists to fix — effortless logging — and it predicts the outcomes users care about, because a food log only works if it is kept.',
        ],
        bullets: ['Target: 5 logged days per week for active users.', 'Target: median time to log a meal under 15 seconds.'],
      },
      {
        title: 'Journey metrics',
        table: {
          headers: ['Stage', 'Key question', 'Metric', 'Target'],
          rows: [
            ['Activation', 'Do users reach value fast?', 'First meal logged in the first session', '70%'],
            ['Engagement', 'Do users keep logging?', 'Logged days per week', '5'],
            ['AI quality', 'Is the AI accurate enough to trust?', 'Meals accepted without edits', '60%'],
            ['AI quality', 'Are errors easy to fix?', 'Median seconds to correct an AI log', '10'],
            ['Retention', 'Does it become a habit?', 'Day 30 retention', '20%'],
            ['Expansion', 'Do users use the full product?', 'Users logging training and nutrition in the same week', '40%'],
          ],
        },
      },
      {
        title: 'Trade-offs',
        table: {
          headers: ['Decision', 'Chose', 'Why'],
          rows: [
            ['Closed frontier model vs. open-weight model', 'Open-weight everywhere', 'No vendor lock-in, fine-tunable on food data, and a path to private or on-device inference'],
            ['Cloud accounts vs. local-first', 'Local-first by default, accounts opt-in', 'Lower cost to serve and less to trust; accounts and sync exist only for the human Coach View'],
            ['Huge food database vs. AI estimation', 'AI estimation with barcode fallback', 'Removes the search-and-tap work that makes people quit'],
            ['Automatic logging vs. user confirmation', 'AI proposes, user confirms', 'Accuracy of vision models alone is not precise enough yet'],
            ['Broad social features vs. focused tracking', 'Focused tracking', 'Retention comes from a clear daily loop, not feature count'],
          ],
        },
      },
      {
        title: 'Differentiation',
        paragraphs: [
          'Prices and features below are as listed on each app\'s own pages when I checked, and they change often. Each row links to the source.',
        ],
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
        title: 'What I would test next',
        table: {
          headers: ['Test', 'Hypothesis', 'Primary metric'],
          rows: [
            ['Photo-first vs. text-first logging', 'Photo-first lowers time to log', 'Median seconds to log a meal'],
            ['Show estimate ranges vs. single numbers', 'Ranges build trust and reduce edits', 'Meals accepted without edits'],
            ['Daily summary notification', 'A same-day recap brings users back', 'Logged days per week'],
            ['Fine-tuned model vs. base model', 'Fine-tuning on food data improves accuracy', 'Calorie error against labeled meals'],
          ],
        },
      },
      {
        title: 'Roadmap',
        bullets: [
          'Now: text, photo, and barcode logging; training, goals, and body composition tracking; the AI Coach with three specialist agents; and a human Coach View with opt-in accounts and sync, all AI on open-weight models.',
          'Next: an accuracy benchmark on labeled meals, an edit-and-learn correction loop for AI estimates, and a daily recap notification.',
          'Later: fine-tune an open-weight model on food and coaching data, end-to-end encrypted sync, and on-device inference so the coach can run privately.',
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

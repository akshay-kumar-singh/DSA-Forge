// ======================================================
// INTERVIEW PREP — model STAR stories
// One per story seed (lib/google/behavioural.ts), built on work
// the resume claims and the code or project docs confirm. A story
// is the user's own experience, so each one carries a `check`:
// what to confirm or swap for the real detail before saying it.
// About two minutes spoken each (≈ 260 words).
// ======================================================

import type { ModelStory } from '../types';

export const MODEL_STORIES: Record<string, ModelStory> = {
  hardest: {
    situation: [
      'At Paywize, UPI collection payments are confirmed by callbacks from bank channels like Fino and NSDL. A callback could arrive twice, and an expiry job could try to close the same payment — so one payment could be updated twice, and a merchant could get conflicting callbacks.',
    ],
    task: [
      'I owned the callback path: every payment had to end in exactly one final state, and the merchant had to hear about it reliably — once.',
    ],
    action: [
      '- I traced it to a race: two requests could both read “Initiated” and both update the payment.',
      '- I put the handler inside a Postgres transaction and **locked the payment row** (`SELECT … FOR UPDATE` through Sequelize), so the second callback waits, then sees the final state and is rejected.',
      '- I added a **final-state guard**: once a payment is final, later callbacks are only logged.',
      '- When the status settles, the pending **expiry job is cancelled**, so expiry can’t overwrite a success.',
      '- Banks sometimes send FAILED and then SUCCESS a little later, so a failure in the **first 6 minutes keeps the payment Pending** instead of failing it.',
      '- I moved the merchant callback out of the request into a **BullMQ queue**: 3 attempts with exponential backoff, then a dead-letter queue with the reason, and the outcome saved on the payment.',
    ],
    result: [
      'No more double updates or conflicting callbacks for a payment. Merchants get one callback with retries, and support can see every callback’s outcome and replay failures from the dead-letter queue.',
      'What I learned: in payments, assume every message can arrive twice, late or out of order — and design for it with locks, final-state guards and retries.',
    ],
    check: 'Confirm which parts were yours — the row lock, the final-state guard, the queue, the 6-minute rule — and how you actually found the race. Say only your parts with “I”.',
  },

  ambiguous: {
    situation: [
      'Paywize was building a new payment gateway, and I was building its admin console — including the maker-checker approvals queue — before the backend’s approvals API existed. The statuses and request types weren’t fixed yet.',
    ],
    task: [
      'Ship a usable console on time without guessing in ways that would be expensive to undo.',
    ],
    action: [
      '- I wrote down what we did know from the product discussions: request types like PG activation, settings change, commercials, suspend and deactivate; statuses like pending, approved, rejected and expired.',
      '- I put every status and type in **one constants file**, marked as placeholders until the backend confirmed them — so the real values would be a one-file change.',
      '- I built the queue against **mock data** shaped like the response I expected, and shared that shape with the backend team as a proposal for the contract.',
      '- The UI is **driven by those constants**: status cards, filters and badges are generated from the map, so a new status — like self-authorised — appears without touching components.',
      '- Instead of waiting for a full spec, I asked short, specific questions in stand-ups.',
    ],
    result: [
      'The console was ready for review before the API was, and wiring the real API became a small change instead of a rewrite.',
      'Lesson: when requirements are fuzzy, isolate the unknowns behind one seam and keep moving on everything else.',
    ],
    check: 'Make sure the details match what happened — who you asked, whether you shared the mock shape. Using the 2-year resume? The multi-institute LMS with 25+ clients wanting different things is the alternative story.',
  },

  disagreed: {
    situation: [
      'In the Paywize frontend, API data lived in Redux and component state, and the same lists were fetched again on every screen. When I proposed TanStack React Query for server data, a teammate disagreed: Redux was the team’s pattern, and two state libraries in one app sounded like a mess.',
    ],
    task: [
      'Settle it with evidence, not opinion — and be ready to be convinced.',
    ],
    action: [
      '- I listened first. Their worries were consistency and the learning curve — both fair.',
      '- I proposed **a rule, not a rewrite**: data from the server goes in React Query, data the user creates in the browser stays in Redux. Redux wasn’t replaced — it got smaller.',
      '- I built one module that way, with a **central query-key factory** so every key is defined once and invalidation is predictable.',
      '- I **counted requests per screen** in the Network tab, before and after, and showed the duplicates disappearing.',
      '- I wrote the pattern up so anyone could follow it.',
    ],
    result: [
      'The team adopted it for the other modules, and duplicate API requests dropped by about 30%. Their concern made the result better — the clear “server state vs client state” rule came out of that discussion.',
      'Lesson: disagree with data and a small trial, and look for what the other person is right about.',
    ],
    check: 'Tell this only if someone really pushed back. If not, use the real disagreement you had and keep the shape: listen, find the real concern, trial, measure, agree.',
  },

  failed: {
    situation: [
      'I built Workzen, my multi-tenant project-management app, and shipped features fast — the AI assistant, team chat, the coding agent. In July I ran a security audit of my own code and found I had shipped real holes.',
    ],
    task: [
      'Find everything, fix it properly, and change how I build so it doesn’t happen again.',
    ],
    action: [
      '- The worst: any logged-in user could **update or delete another team’s tasks** by id — an IDOR — because I updated by raw id without checking the team.',
      '- The **Groq API key was in the browser bundle**; the **Socket.IO connection wasn’t authenticated**, so anyone could join a team’s chat room; and a missing `projectId` dropped the filter and returned every task in the database.',
      '- I fixed every high-severity issue the same day: task updates re-check task → project → team; the assistant moved behind an authenticated server endpoint and I rotated the key; sockets verify the Firebase token at the handshake and rooms come from the verified user, not the client.',
      '- Then I added **41 automated tests** (Vitest + Supertest) for auth, cross-team access, invites and roles, plus rate limiting and helmet.',
    ],
    result: [
      'All high-severity issues fixed within a day, with tests so they stay fixed.',
      'What I learned: hiding a button is UX, not security — every check belongs on the server, and every id from the client is untrusted. I now write the “can this user touch this record?” check before the feature.',
    ],
    check: 'From your own Workzen docs (security audit, July 2026) — true as written. It’s a real failure; own it plainly and don’t soften it.',
  },

  beyond: {
    situation: [
      'Paywize’s merchant dashboard was slow to open: the first load pulled one huge bundle with every module in it, though a merchant uses only a few.',
    ],
    task: [
      'My tickets were features, not performance — but a slow first screen hurts every merchant, every day, so I took it on.',
    ],
    action: [
      '- I **measured first**: Lighthouse and the Network tab for load time, and the build output to see what was in the main bundle.',
      '- I made routes **lazy-loaded** with `React.lazy` and `Suspense`, so a page’s code downloads only when you open it.',
      '- I split the big libraries into **vendor chunks** — React, Redux, framer-motion, the icons — so they stay cached across deploys when only our code changes.',
      '- I moved the transaction dashboards to **server-side pagination** instead of loading everything.',
      '- I checked it on a throttled network before shipping and walked the team through it in review.',
    ],
    result: [
      'The initial load got about **35% faster**.',
      'Lesson: measure before optimising — the biggest win was not loading code nobody needed yet.',
    ],
    check: 'The seed asks the real question: did anyone ask you to do this? If it was assigned, use this story for “a technical challenge” and pick a different “beyond your role” story.',
  },

  mentoring: {
    situation: [
      'A newer developer on the Paywize frontend was calling axios directly inside components and keeping their own loading flags — so data was fetched twice and errors looked different on every page.',
    ],
    task: [
      'Help them get productive in our data layer, without just rewriting their code for them.',
    ],
    action: [
      '- I **paired with them for an hour** on one of their screens: endpoint in the registry → a service function → a React Query hook in `hooks/queries` → the component only uses the hook.',
      '- I explained **the one rule**: server data in React Query, local UI state in Redux or `useState` — and why keys come from the key factory.',
      '- In reviews I left **questions instead of fixes** — “what happens if two components need this list?”.',
      '- After a couple of weeks I asked them to review one of my PRs.',
    ],
    result: [
      'Their next screens followed the pattern with no review rounds about data fetching, and later they explained it to the next new joiner.',
      'Lesson: teach the rule behind the code, not just the code.',
    ],
    check: 'Use a real person and a real change. If you haven’t mentored anyone, use a time you onboarded someone or explained a part of the codebase — keep the shape: pair, one rule, questions in review, hand over.',
  },

  feedback: {
    situation: [
      'Early at Paywize I opened one big pull request: a new feature plus a refactor of a shared table component that every dashboard uses. My reviewer said it was too big to review safely, and that mixing a refactor with a feature hid the risk.',
    ],
    task: [
      'Take the feedback on board and change how I submit work.',
    ],
    action: [
      '- My first reaction was that the work was done and splitting it was overhead. Then I looked at it as the reviewer would: a change to a component every dashboard depends on, buried inside a feature.',
      '- I **split it into separate PRs**: the refactor with no behaviour change first, then the feature on top.',
      '- I started writing **PR descriptions** with what changed, why, how to test it, and screenshots.',
      '- I asked the reviewer to look at the first one quickly, so I knew I was on the right track.',
    ],
    result: [
      'The smaller PRs were reviewed and merged faster than the big one would have been, and reviewers could actually check the refactor. I’ve kept PRs small and single-purpose since.',
      'Lesson: feedback about my process is as valuable as feedback about my code.',
    ],
    check: 'Swap in feedback you really received. The shape is what’s tested: your honest first reaction, understanding why they were right, the change, and what happened after.',
  },

  'no-data': {
    situation: [
      'When per-merchant TPS limits were built in Redis at Paywize, we had to decide what happens if Redis is unreachable: let every request through (fail open), or block them (fail closed). There was no history of Redis outages and no load data to model it.',
    ],
    task: [
      'Make a call that was safe, explainable and easy to revisit.',
    ],
    action: [
      '- I wrote down **the cost of being wrong each way**. Fail open: one merchant could burst past the bank channel’s limit and get it throttled for every merchant. Fail closed: requests are blocked for as long as Redis is down.',
      '- Money and bank relationships made the first cost worse, so the limiter **fails closed** — a Redis error means “not allowed”.',
      '- To make that rare, the **limit is cached in Redis for 5 minutes** so the database isn’t in the hot path, and the window check is **one Lua script** — one round-trip.',
      '- **Every block is logged** with the merchant id, so we’d see it immediately.',
    ],
    result: [
      'The limiter shipped on time, the choice is written into the code, and if Redis outages ever show up in the logs we can revisit it with real data.',
      'Lesson: when data is missing, compare the cost of being wrong in each direction, choose, and make the decision easy to watch and to reverse.',
    ],
    check: 'Say the reason your team really gave for failing closed, and be clear whether the call was yours or one you argued for.',
  },

  influence: {
    situation: [
      'In Paywize’s new payment-gateway module, React Query keys could be written by hand as arrays in each hook. With many people adding hooks, a typo or a slightly different key means a list that doesn’t refresh after a change — say, after a refund is approved.',
    ],
    task: [
      'I had no authority over how others wrote hooks, but I wanted one way of doing it.',
    ],
    action: [
      '- I built a **key factory** for the module: every key starts with `[\'pg\']` and is grouped by feature — transactions, refunds, disputes, approvals — so invalidating `[\'pg\', \'refunds\']` refreshes every refund list and detail at once.',
      '- I **showed it working**: approve a refund, and the approvals and refunds lists update together.',
      '- I **migrated the existing hooks myself** in a small PR, so adopting it cost nobody anything.',
      '- I suggested one line for our review checklist: new queries take their key from the factory.',
    ],
    result: [
      'The PG module’s hooks use the factory, invalidation is predictable, and the pattern is easy to copy into other modules.',
      'Lesson: to influence without authority, make the right way the easy way — and show the problem it solves.',
    ],
    check: 'Confirm who wrote the factory and whether others adopted it because of you. If the story is really “I built it for my own module”, say exactly that.',
  },

  priorities: {
    situation: [
      'At one point at Paywize I had three things at once: the BBPS bill-payment release with a fixed date, the new payment-gateway console, and a production issue where some merchants weren’t receiving payment callbacks.',
    ],
    task: [
      'Decide the order, and keep everyone informed.',
    ],
    action: [
      '- I **ranked by harm**: merchants not hearing about money they had received is live damage, so the callback issue came first.',
      '- I found the cause and made sure failed callbacks were **retried and visible** — the retry queue with a dead-letter queue.',
      '- BBPS had a date other teams depended on, so it came second; I **agreed with the product owner** to move one non-essential screen to the next release.',
      '- The console had no external date, so it moved by a few days — and I **told the lead the same day**, with the new date.',
    ],
    result: [
      'The callback issue was fixed first, BBPS shipped on its date, and the console slipped by days, not weeks — nobody was surprised.',
      'Lesson: rank by impact on money and users, then make the trade-offs visible early.',
    ],
    check: 'Replace these with the real three things and the real order. What’s being tested is the shape: rank by harm, cut scope consciously, tell people early.',
  },

  proud: {
    situation: [
      'In Workzen, my project-management app, I wanted tickets to do more than sit on a board: I wanted an AI agent to pick up a ticket and open a real pull request.',
    ],
    task: [
      'Build it end to end, make it safe enough to point at real repositories, and make it visible while it works.',
    ],
    action: [
      '- A **six-step pipeline**: clone the repo into a temp workspace, create a branch, read the file tree and pick key files plus small source files up to a 30,000-character budget, ask the model for a JSON list of file changes, apply them, commit and push, and open the PR with Octokit.',
      '- The model returns complete files as JSON; I validate it and **block any path that escapes the workspace**.',
      '- **Revisions**: a GitHub webhook — signature checked with HMAC-SHA256 — brings review comments back; the agent re-runs with the feedback and pushes to the same PR. When the PR merges, the ticket moves to Done.',
      '- Every step **streams live over Socket.IO**, scoped to the team’s room, with a polling fallback.',
    ],
    result: [
      'A ticket becomes an open PR with no human steps, and review comments come back as new commits. I’m proud of it because it touches everything — git, LLMs, webhooks, real-time and security.',
      'Next I’d run each job in a container with the repo’s tests, and move jobs to a queue worker.',
    ],
    check: 'From your Workzen docs — true as written. Know the limits before they ask: it runs inside the API process and doesn’t run the repo’s tests yet.',
  },

  'why-google': {
    situation: [
      'What I do now: I build payment systems at Paywize — collections, payouts, BBPS — where correctness under retries, rate limits and real-time updates is the daily work.',
    ],
    task: [
      'What I want next: the same kind of problems at a much bigger scale, learning from engineers who have solved them for years.',
    ],
    action: [
      '- **Why this company specifically**: [name the product and the team — for example Payments — and one concrete thing about it].',
      '- **What I’ve read**: [one engineering blog post, talk or paper of theirs], and the part about [X] is exactly the problem I hit with bank callbacks and retries.',
      '- **Why now**: I’ve built the foundations — payment flows, queues, rate limiting, real-time — and I want to go deeper where the scale makes them hard.',
    ],
    result: [
      'What they get: someone who already thinks in idempotency, retries and failure modes, ships end to end, and learns fast — my two projects, a payment gateway with SDKs and an AI coding agent, were built to learn what my job didn’t teach me.',
    ],
    check: 'Fill the brackets for each company you apply to: the product, the team, one specific thing you’ve read. Never “great culture” — specifics only.',
  },
};

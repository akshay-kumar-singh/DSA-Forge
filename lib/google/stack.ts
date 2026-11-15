// ======================================================
// INTERVIEW PREP — Work & Stack
// Questions about your own work (Paywize, Vision Infotech, the
// Payment Gateway and Workzen projects) and the stack behind it,
// taken from the current and the 2-year resume. One topic per
// session; the plan gives two sessions a week from W6 on, in this
// order (see addStackSessions in lib/google/plan.ts).
//
// Ids are stable: the plan task is `ws-<id>` and each saved answer
// is `<id>/<question number>`. Add new topics at the end and never
// reorder questions inside a topic, so old answers stay attached.
// The model answers (lib/google/answers) follow the same order.
// ======================================================

import type { GoogleState, StackGroup, StackTopic } from './types';

export const STACK_GROUPS: { id: StackGroup; title: string }[] = [
  { id: 'story', title: 'Your story' },
  { id: 'paywize', title: 'Paywize — your work' },
  { id: 'projects', title: 'Projects' },
  { id: 'frontend', title: 'Frontend' },
  { id: 'backend', title: 'Backend & data' },
  { id: 'infra', title: 'Messaging, real-time & cloud' },
  { id: 'payments', title: 'Payments' },
  { id: 'ai', title: 'AI & LLMs' },
  { id: 'craft', title: 'How you work' },
];

/** What the interviewer knows about you (no contact details) — handed to the AI so it can probe your real work. */
export const RESUME_CONTEXT = `Software Engineer at Paywize (fintech), Nov 2025 – present. Production features for Collections, Payouts, Connected Banking and BBPS: React frontends and Node.js services in a microservices platform. 35% faster initial load (route-level code splitting, vendor chunk splitting, paginated transaction dashboards). 30% fewer duplicate API requests (TanStack React Query, a centralised query-key factory, request deduplication, optimistic updates). 25% fewer redundant network calls (reusable debounce hooks on search, filters, paginated tables). Payment channels Fino, NSDL, CCAvenue and SabPaisa behind an adaptor factory, with per-merchant channel switching at runtime. Per-merchant TPS rate limiting with a Redis sliding window. BullMQ and AWS SQS workers for bank callbacks, UPI intents and report exports. BBPS bill payment (choose a biller, fetch the bill, pick a plan, pay via the Cashfree JS SDK or wallet; raise and track complaints). Building admin and merchant consoles for a new payment gateway: maker-checker approvals, risk rules, refunds. Collection, payout and GST reports with Chart.js and PDF/Excel export. Real-time dispute chat on Socket.IO (per-dispute rooms, typing indicators, read receipts, queued messages). Stack there: React, Node.js, Express, PostgreSQL, Prisma, Sequelize, Redis, Kafka, BullMQ, AWS SQS/S3, Socket.IO, Docker.
Earlier (only on the 2-year resume): Software Engineer at Vision Infotech, Jan 2024 – Mar 2025. A multi-institute Learning Management System built from scratch for 25+ clients and 5,000+ monthly active users; role-based dashboards for admin, instructor and student portals; 20% fewer redundant API calls through debouncing and throttling; Atomic Design component architecture; GrapesJS page builder with custom branded blocks (40% faster page creation). Stack: React, Next.js, Redux, TypeScript, Tailwind CSS, GrapesJS.
Projects: Payment Gateway (TypeScript) — a REST API for orders, payments and refunds, a hosted checkout page, a docs site and a demo store across five repositories; test cards and UPI IDs that simulate outcomes; two npm SDKs (a Node.js server SDK that holds the secret key and verifies HMAC-SHA256 signed webhooks, and a browser SDK that opens checkout as a popup, inline frame or redirect); checkout kept in an iframe on the gateway's domain, messages accepted only from that origin, the final status confirmed from the server. Workzen (MERN) — an autonomous AI coding agent that clones a repo, writes the code for a ticket, opens a GitHub PR and revises it from review comments via webhooks, streaming every step over Socket.IO; multi-tenant data isolation with role-based access control, plan limits, token-based email invitations and superadmin approval of new organisations; drag-and-drop Kanban with sprint charts; a Groq (Llama 3.3 70B) assistant that turns plain English into Kanban operations; Firebase Auth.
Skills listed: React, Next.js, JavaScript, TypeScript, Tailwind CSS, MUI, Chart.js; Redux, Zustand, TanStack React Query; Node.js, Express, REST, GraphQL, Socket.IO, WebSockets, webhooks, JWT, microservices; PostgreSQL, MongoDB, Mongoose, Redis, Prisma, Sequelize, Firebase, Strapi; Kafka, RabbitMQ, BullMQ, AWS (S3, SQS, Secrets Manager), Docker; RAG, Cashfree, Stripe, GrapesJS, LLM APIs (Claude, Gemini, Groq), AI agents; Git, Postman, Swagger, Linux, Vercel, Netlify.`;

export const STACK_TOPICS: StackTopic[] = [
  {
    id: 'pitch', title: 'Tell me about yourself', group: 'story',
    draw: 'The current resume: Software Engineer at Paywize since Nov 2025, payment modules end to end. Using the 2-year resume? Open with the Vision Infotech LMS, then Paywize.',
    questions: [
      'Tell me about yourself — the 90-second version.',
      'Walk me through your resume. What did you own at each place?',
      'What does Paywize do, and where does your work fit in?',
      'Why are you looking for a change now?',
      'Why fintech and payments?',
      'What kind of team and work are you looking for next?',
    ],
    covers: ['Present → past → future, in 90 seconds', 'One number from your own work', 'The systems you own, not just the screens', 'A reason to move that is about growth — never a complaint'],
  },
  {
    id: 'paywize-overview', title: 'Paywize: the platform and your part', group: 'paywize',
    draw: 'Collections, Payouts, Connected Banking and BBPS — React frontends and Node.js services in a microservices architecture.',
    questions: [
      'Explain Collections, Payouts, Connected Banking and BBPS to someone who has never worked in payments.',
      'Draw the architecture you work in. Which services exist, and how do they talk to each other?',
      'Take one feature you shipped end to end, from the ticket to production. What did you build on the frontend and on the backend?',
      'How do you work with the backend and DevOps teams? Who owns what?',
      'What is the hardest part of building payment software compared with other web apps?',
      'If you could change one thing in the current architecture, what would it be and why?',
    ],
    covers: ['Each module in one plain sentence', 'A boxes-and-arrows picture you can draw in a minute', 'Concrete ownership: "I built…", not "we have…"', 'One real problem money adds: states, retries, reconciliation'],
  },
  {
    id: 'react-query', title: 'Server state with React Query', group: 'paywize',
    draw: '30% fewer duplicate API requests — TanStack React Query with a centralised query-key factory, request deduplication and optimistic updates.',
    questions: [
      'Why did you move server state to React Query? What was wrong before?',
      'What is a query-key factory, and why does it matter for cache invalidation?',
      'How does React Query deduplicate requests? Walk through two components asking for the same data at the same time.',
      'Explain staleTime and gcTime. What values suit transaction data, and why?',
      'How do optimistic updates work, and how do you roll back when the server says no?',
      'How did you measure the 30%, and how would you know it still holds?',
    ],
    covers: ['The before and after, with one real screen', 'Query keys as the address of cached data', 'Roll back with the context returned from onMutate', 'A measurement you can explain (request counts per screen)'],
  },
  {
    id: 'js-core', title: 'JavaScript under the hood', group: 'frontend',
    draw: 'JavaScript (ES6+) — the base of everything you ship.',
    questions: [
      'Explain the event loop: call stack, microtasks and macrotasks. In what order do setTimeout, Promise.then and console.log print?',
      'What is a closure? Show where you used one in your own code (your debounce hook is a good example).',
      'How does `this` work in normal functions, arrow functions and class methods?',
      'Promise.all, allSettled, race and any — when would you use each?',
      '== vs ===, the falsy values, and how JavaScript compares objects.',
      'What happens to an unhandled promise rejection in the browser and in Node.js?',
    ],
    covers: ['Draw the queues', 'One real use for each idea', 'Precise words: microtask, lexical scope', 'A five-line example you could type'],
  },
  {
    id: 'load-time', title: 'The 35% faster first load', group: 'paywize',
    draw: '35% faster initial load — route-level code splitting, vendor chunk splitting and paginated transaction dashboards.',
    questions: [
      'How did you find out the first load was slow? What did you measure, and with which tools?',
      'Explain route-level code splitting with React.lazy and Suspense. What did the bundle look like before and after?',
      'Why split vendor chunks? How does that help caching across deploys?',
      'Why paginate the transaction dashboards on the server instead of loading everything and filtering in the browser?',
      'Which web vitals matter most for an internal dashboard, and why?',
      'What would you try next if the page were still slow?',
    ],
    covers: ['The numbers before and after', 'Bundle analyser, Lighthouse, the Network tab', 'What loads on the first screen and what waits', 'One next step: prefetching, virtualised lists, caching'],
  },
  {
    id: 'react-core', title: 'How React renders', group: 'frontend',
    draw: 'React.js at Paywize (and the LMS on the 2-year resume) — components, hooks, rendering.',
    questions: [
      'What triggers a re-render, and how does reconciliation decide what to change in the DOM?',
      'Why do keys matter in lists? What breaks when you use the array index?',
      'useEffect, useLayoutEffect, useMemo and useCallback — what does each one actually do?',
      'When does React.memo help, and when is it a waste?',
      'Talk through your debounce hook: what state does it keep, and how does it clean up?',
      'Controlled or uncontrolled inputs for the transaction filters — which, and why?',
    ],
    covers: ['Render phase → commit phase', 'Referential equality', 'Cleanup functions', 'A real hook you wrote'],
  },
  {
    id: 'channels', title: 'Payment channels behind an adaptor factory', group: 'paywize',
    draw: 'Fino, NSDL, CCAvenue and SabPaisa behind an adaptor factory, with per-merchant channel switching at runtime.',
    questions: [
      'What problem does an adaptor factory solve here? What would the code look like without it?',
      'Describe the common interface every channel adaptor implements. How do you handle a channel that does not support an operation?',
      'How does a merchant get switched to another channel at runtime — where is that setting stored, and who can change it?',
      'Each channel has its own status codes and callback format. How do you map them to one internal status?',
      'What happens to payments already in flight when a merchant is switched to another channel?',
      'How would you add a fifth channel, and what would you test before turning it on?',
    ],
    covers: ['The adapter and factory patterns by name', 'One interface, many implementations', 'A status-mapping table', 'Safe switching: only new payments use the new channel'],
  },
  {
    id: 'node-runtime', title: 'Node.js runtime', group: 'backend',
    draw: 'Node.js services at Paywize and in your projects.',
    questions: [
      'Node.js runs your code on one thread — so how does it handle thousands of requests at once?',
      'What are the phases of the event loop? Where do setImmediate and process.nextTick run?',
      'What blocks the event loop? How would you find and fix a slow synchronous task?',
      'Worker threads vs the cluster module vs more containers — when would you use each?',
      'What are streams, and when would you use them (think of PDF and Excel exports)?',
      'How do you handle errors in async code so a request never hangs and the process never crashes?',
    ],
    covers: ['libuv and its thread pool', 'One example of blocking code', 'Streams for big files', 'A central error handler plus process-level handlers'],
  },
  {
    id: 'rate-limit', title: 'Per-merchant TPS limits in Redis', group: 'paywize',
    draw: 'Per-merchant TPS rate limiting using a Redis sliding window.',
    questions: [
      'Why does a payment platform need per-merchant TPS limits?',
      'Fixed window vs sliding window vs token bucket — why a sliding window?',
      'Walk through what happens in Redis for one request: which data structure, and how the window is kept.',
      'How do you make the check-and-increment atomic when many service instances hit Redis at once?',
      'What does a merchant get back when they are over the limit? Which status code and headers?',
      'If Redis goes down, do you fail open or fail closed — and why?',
    ],
    covers: ['A sorted set (or counters) keyed by merchant and time', 'Atomicity with MULTI or a Lua script', '429 with Retry-After', 'A reasoned fail-open or fail-closed choice'],
  },
  {
    id: 'redis', title: 'Redis beyond caching', group: 'backend',
    draw: 'Redis at Paywize — rate limiting, and the queues (BullMQ runs on Redis).',
    questions: [
      'What makes Redis fast, and what are its main data structures? Give a use for each.',
      'Cache-aside vs write-through — how would you cache merchant settings safely?',
      'How do TTLs and eviction policies work? What happens when Redis runs out of memory?',
      'How would you build a distributed lock in Redis, and what can go wrong with it?',
      'RDB vs AOF persistence — would you keep payment data only in Redis?',
      'Why does BullMQ need Redis, and what does it keep there?',
    ],
    covers: ['In memory, one command at a time', 'A real use for each structure', 'Stale cache and invalidation', 'Redis is never the source of truth for money'],
  },
  {
    id: 'workers', title: 'BullMQ and SQS workers', group: 'paywize',
    draw: 'BullMQ and AWS SQS workers for bank callbacks, UPI intents and report exports.',
    questions: [
      'Why move bank callbacks and report exports out of the request and into workers?',
      'Walk through one bank callback from the moment it arrives to the moment the payment status changes.',
      'How do retries work in BullMQ? What backoff would you use, and when does a job give up?',
      'What stops a callback that arrives twice from updating a payment twice?',
      'Why both BullMQ and SQS? What decides which one a job goes to?',
      'How do you see failed jobs, and how do you replay them safely?',
    ],
    covers: ['Answer fast, process later', 'Idempotent handlers', 'Exponential backoff and a dead-letter queue', 'Monitoring: a dashboard and alerts'],
  },
  {
    id: 'queues', title: 'Kafka, RabbitMQ, BullMQ and SQS', group: 'infra',
    draw: 'All four are on your resume — Kafka and BullMQ are on the Paywize stack.',
    questions: [
      'Queue vs log: how is Kafka different from RabbitMQ or SQS?',
      'At-most-once, at-least-once, exactly-once — what do you actually get, and how do you cope?',
      'How does Kafka keep order? What are partitions and consumer groups?',
      'What is a dead-letter queue, and what do you do with the messages that land there?',
      'What is the SQS visibility timeout, and what happens when a worker takes longer than it?',
      'For a new feature — emailing merchants when a payout settles — which would you pick, and why?',
    ],
    covers: ['Be honest about which ones you used most', 'Ordering vs throughput', 'Idempotent consumers', 'A decision with a reason'],
  },
  {
    id: 'bbps', title: 'BBPS bill payments', group: 'paywize',
    draw: 'BBPS flow — choose a biller, fetch the bill, pick a plan, pay via the Cashfree JS SDK or wallet; raise and track complaints.',
    questions: [
      'What is BBPS, and who are the parties in a bill payment?',
      'Walk through the flow screen by screen and call by call. What happens at each step?',
      'How did you integrate the Cashfree JS SDK? What runs in the browser and what must run on your server?',
      'The user has paid but the biller confirmation is late or fails. What does the user see, and what does the system do?',
      'How does paying from the wallet differ from paying through Cashfree?',
      'How do raising and tracking a complaint work?',
    ],
    covers: ['BBPS basics: the central unit, operating units, billers, customers', 'Pending → success or failure, with timeouts', 'Never trust the browser for the final status', 'The complaint lifecycle'],
  },
  {
    id: 'payment-flow', title: 'How a payment moves', group: 'payments',
    draw: 'Everything you built at Paywize — and Stripe and Cashfree on your skills list.',
    questions: [
      "Walk through a UPI payment from the customer's tap to money in the merchant's account.",
      'What states can a payment be in? Draw the state machine, including timeouts.',
      'What are settlement and reconciliation, and why do they matter?',
      'Refund vs chargeback vs reversal — what is the difference?',
      "How do Stripe's and Cashfree's integrations differ from a developer's point of view?",
      'What would you log for every payment so support can answer "where is my money?"',
    ],
    covers: ['Payer app, PSP, NPCI and the banks, in order', 'created → pending → success or failed, plus expired', 'Settlement timing (T+1) and matching your records to the bank’s', 'Correlation ids in every log line'],
  },
  {
    id: 'dispute-chat', title: 'Real-time dispute chat', group: 'paywize',
    draw: 'Real-time dispute chat on Socket.IO — per-dispute rooms, typing indicators, read receipts and queued messages.',
    questions: [
      'Why build chat for disputes instead of email or a ticket form?',
      'How do per-dispute rooms work, and how do you stop someone joining a room they should not see?',
      'How do typing indicators and read receipts work without flooding the server?',
      "What does 'queued messages' mean here — what happens when someone is offline or the socket drops?",
      'How do you make sure messages show in the right order and are never lost?',
      'How would this work with three server instances behind a load balancer?',
    ],
    covers: ['Auth on connect, and a check on every room join', 'Throttled typing events', 'Save first, then emit', 'Redis adapter and sticky sessions for many instances'],
  },
  {
    id: 'realtime', title: 'WebSockets and Socket.IO at scale', group: 'infra',
    draw: "Socket.IO and WebSockets in the dispute chat and in Workzen's live agent stream.",
    questions: [
      'WebSockets vs Server-Sent Events vs long polling — when would you choose each?',
      'What does Socket.IO add on top of plain WebSockets?',
      'How do you authenticate a socket connection, and what happens when the token expires?',
      'How do reconnection and missed messages work after a network drop?',
      'How do you scale Socket.IO across several servers?',
      "Why did Workzen stream the agent's progress over Socket.IO instead of making the browser poll?",
    ],
    covers: ['One-way vs two-way', 'Rooms, acknowledgements, fallbacks', 'The Redis adapter', 'Resend from the database after a reconnect'],
  },
  {
    id: 'consoles', title: 'Maker-checker, risk rules and refunds', group: 'paywize',
    draw: 'Admin and merchant consoles for the new payment gateway — maker-checker approvals, risk rules and refunds.',
    questions: [
      'What is maker-checker, and why do payment companies insist on it?',
      'How would you model a maker-checker request in the database? What states does it go through?',
      'How do you stop the same person from making and approving a change?',
      'What kinds of risk rules can a merchant or an admin set, and where are they checked in the payment flow?',
      'Walk through a refund — partial vs full, who can start it, and what happens when the bank rejects it.',
      'What audit trail do you keep, and who can see it?',
    ],
    covers: ['Two people for any money-moving change', 'pending → approved or rejected', 'Role checks on the server', 'An append-only audit log'],
  },
  {
    id: 'idempotency', title: 'Idempotency and money safety', group: 'payments',
    draw: 'Bank callbacks, refunds and retries at Paywize; refunds in your Payment Gateway project.',
    questions: [
      "What is an idempotency key, and how would you implement one for a 'create payment' API?",
      'A client times out and retries a payout request. How do you make sure the money moves only once?',
      "Why is 'exactly-once' delivery mostly a myth, and what do you do instead?",
      'Why store money as integers (paise) and not floats?',
      'What is a ledger, and why is double-entry useful even for a small payment product?',
      'Two refund requests for the same payment arrive at the same moment. What stops you refunding more than was paid?',
    ],
    covers: ['The key stored with the first response', 'A unique constraint plus a transaction', 'At-least-once delivery and idempotent handlers', 'Row locks or a single atomic update'],
  },
  {
    id: 'reporting', title: 'Reports, charts and exports', group: 'paywize',
    draw: 'Collection, payout and GST reports — filterable dashboards with Chart.js and PDF/Excel export for transaction and settlement statements.',
    questions: [
      'How did you design the filters (date range, status, merchant) so they work on large data?',
      'Where does the aggregation happen — in the database, the service or the browser? Why?',
      'How do you export a statement with 100,000 rows without freezing the browser or the server?',
      'How did you keep Chart.js charts fast and readable with many data points?',
      'Reports must match the money exactly. How do you make sure the totals are right?',
      'What makes GST reports need extra care?',
    ],
    covers: ['Filtering and pagination on the server', 'Exports as background jobs (your SQS and BullMQ workers)', 'Streaming files', 'Totals that reconcile with the ledger'],
  },
  {
    id: 'postgres', title: 'PostgreSQL in practice', group: 'backend',
    draw: 'PostgreSQL at Paywize.',
    questions: [
      'How does an index work, and when does Postgres ignore it? How do you read EXPLAIN ANALYZE?',
      'What do ACID transactions give you? Describe a payment update that needs one.',
      'Explain isolation levels. What is a lost update, and how do SELECT … FOR UPDATE or optimistic locking prevent it?',
      'How would you design the tables for payments, refunds and payment status history?',
      'Offset vs keyset (cursor) pagination on a large transactions table — which, and why?',
      'How do you run a schema migration on a busy table without downtime?',
    ],
    covers: ['B-tree indexes and selectivity', 'One real transaction', 'Locking with a reason', 'Keyset pagination for big tables'],
  },
  {
    id: 'orms', title: 'Prisma and Sequelize', group: 'backend',
    draw: 'Prisma and Sequelize on the Paywize stack.',
    questions: [
      'Why use an ORM at all? When do you drop down to raw SQL?',
      'Prisma vs Sequelize — how are they different to work with?',
      'What is the N+1 query problem, and how do you spot and fix it with an ORM?',
      'How do you run a transaction across several writes in Prisma or Sequelize?',
      'How do migrations work, and how do you keep them safe in a team?',
      'How do you keep the ORM models and the real database from drifting apart?',
    ],
    covers: ['Type safety vs control', 'Joins/include instead of queries in a loop', 'Transactions in the ORM', 'Migrations reviewed like code'],
  },
  {
    id: 'api-design', title: 'REST APIs with Express', group: 'backend',
    draw: 'REST APIs with Express.js at Paywize and in the Payment Gateway; GraphQL on your skills list.',
    questions: [
      'Design REST endpoints for orders, payments and refunds — the URLs, methods and status codes.',
      'How does Express middleware work? What runs before your route handler in a real service?',
      'How do you validate input and return errors in one consistent shape?',
      'How do you version an API without breaking existing merchants?',
      'Offset vs cursor pagination in an API — which, and why?',
      'When would GraphQL be better than REST, and what new problems does it bring?',
    ],
    covers: ['Nouns, HTTP verbs, the right codes (201, 400, 404, 409, 422)', 'A central error handler', 'A versioning strategy', 'GraphQL trade-offs: N+1, caching'],
  },
  {
    id: 'auth', title: 'Auth, JWT and secrets', group: 'backend',
    draw: 'JWT on your skills list, Firebase Auth in Workzen, AWS Secrets Manager at Paywize.',
    questions: [
      'How does JWT authentication work? What goes inside the token, and what must never go there?',
      'Access tokens and refresh tokens — why both, and where do you keep them in the browser?',
      'How do you log someone out or revoke a token when JWTs are stateless?',
      'How do you implement role-based access control so it cannot be bypassed from the frontend?',
      'XSS, CSRF and SQL injection — how does your stack defend against each?',
      'How are API keys kept out of the code? What does AWS Secrets Manager give you?',
    ],
    covers: ['Signed, not encrypted', 'Short-lived access tokens and rotation', 'Checks on the server, always', 'Secrets never in the repo or the bundle'],
  },
  {
    id: 'gateway-api', title: 'Payment Gateway: API and hosted checkout', group: 'projects',
    draw: 'Payment Gateway — a REST API for orders, payments and refunds, a hosted checkout page, a docs site and a demo store; test cards and UPI IDs that simulate outcomes.',
    questions: [
      'Why build a payment gateway as a project, and why split it into five repositories?',
      'Walk through the API: create an order, take a payment, refund it. What are the resources and their states?',
      'How do the test cards and test UPI IDs simulate success, failure and pending?',
      'How does the hosted checkout page get the order details, and how does it report the result?',
      'What did you deploy where, and what broke when it went live?',
      'If this took real money, what would you have to add first?',
    ],
    covers: ['The order → payment → refund lifecycle', 'The simulation rules', 'The hosted checkout flow', 'An honest list of production gaps'],
  },
  {
    id: 'gateway-sdk', title: 'Payment Gateway: SDKs, webhooks and the iframe', group: 'projects',
    draw: 'Two TypeScript SDKs on npm — a Node.js server SDK that holds the secret key and verifies HMAC-SHA256 signed webhooks, and a browser SDK (popup, inline frame, redirect); messages accepted only from the gateway origin; final status confirmed from the server.',
    questions: [
      'Why two SDKs? What must the browser SDK never do, and why?',
      "How does HMAC-SHA256 webhook signing work? Walk through signing on the gateway and verifying on the merchant's server.",
      'Why compare signatures in constant time? What else stops a replayed webhook?',
      'Popup vs inline frame vs redirect — the trade-offs for the merchant and the customer.',
      "How does the checkout iframe talk to the merchant's page safely?",
      'Why confirm the final payment status from the server instead of trusting the browser?',
    ],
    covers: ['The secret key lives only on the server', 'HMAC over the raw body plus a timestamp', 'postMessage with an exact origin check', 'The browser can be tampered with; the server cannot'],
  },
  {
    id: 'webhooks', title: 'Webhooks done right', group: 'infra',
    draw: 'Signed webhooks in the Payment Gateway, GitHub webhooks in Workzen, bank callbacks at Paywize.',
    questions: [
      'What is a webhook, and how is it different from polling an API?',
      'Webhooks can arrive late, twice or out of order. How should the receiver handle each case?',
      'How should the sender retry — what backoff, for how long, and when does it stop?',
      'Why should the receiver answer 200 quickly and do the work in a background job?',
      'How do you test webhooks on your laptop?',
      'How did Workzen use GitHub webhooks to revise a PR from review comments?',
    ],
    covers: ['Verify → store → acknowledge → process', 'Idempotency by event id', 'Order by timestamps or versions', 'Tunnels and replays for testing'],
  },
  {
    id: 'workzen-agent', title: 'Workzen: the AI coding agent', group: 'projects',
    draw: "Workzen's autonomous AI coding agent — clones a repo, writes the code for a ticket, opens a GitHub PR, revises it from review comments via webhooks, and streams every step live over Socket.IO.",
    questions: [
      "Walk through the agent from 'ticket assigned' to 'PR opened'. What are the steps and the tools it calls?",
      "Where does the code run? How do you keep the cloned repo and the agent's commands isolated and safe?",
      "How does the agent decide which files to change, and how do you keep the model's context small enough?",
      'What happens when the model writes code that does not compile, or the tests fail?',
      'How do review comments reach the agent, and how does it make a revision?',
      'What did a ticket cost, and how would you make the agent cheaper and more reliable?',
    ],
    covers: ['A clear pipeline you can draw', 'Sandboxing and least-privilege tokens', 'A feedback loop: run → read the errors → fix', 'Honest limits'],
  },
  {
    id: 'llm', title: 'LLM APIs, RAG and agents', group: 'ai',
    draw: "LLM APIs (Claude, Gemini, Groq), RAG and AI agents on your skills list; Workzen's Groq assistant.",
    questions: [
      'How do you call an LLM API safely from a product — keys, timeouts, retries and cost?',
      'Why stream responses, and how do you stream them to the browser?',
      'What is RAG? Walk through embedding, retrieval and the prompt for questions over your own documents.',
      'How did the Groq assistant turn plain English into Kanban operations, and how do you stop it doing the wrong thing?',
      'How do you test or evaluate LLM output when there is no single right answer?',
      'Claude vs Gemini vs Groq (Llama) — how would you pick a model for a feature?',
    ],
    covers: ['Keys stay on the server', 'Structured output (JSON or tool calls), then validation', 'The RAG steps in order', 'Evaluation with a fixed set of examples'],
  },
  {
    id: 'workzen-saas', title: 'Workzen: tenants, roles and Kanban', group: 'projects',
    draw: 'Workzen — multi-tenant data isolation, role-based access control, plan limits, token-based email invitations, superadmin approval; drag-and-drop Kanban with sprint charts; Firebase Auth.',
    questions: [
      "How did you keep one organisation's data away from another's in MongoDB? Where is the tenant checked?",
      'How do roles and permissions work, and where is each check enforced?',
      'How do token-based email invitations work? What stops an invite link being reused or guessed?',
      'Why keep new organisations blocked until a superadmin approves them, and how is that enforced?',
      'How does drag-and-drop on the board save the new order without clashing when two people move cards?',
      'How do you compute the sprint charts — work left each day and work done per sprint?',
    ],
    covers: ['A tenant id on every query, set in middleware', 'Deny by default', 'Single-use, expiring, random tokens', 'Sprint charts computed from task history'],
  },
  {
    id: 'mongo', title: 'MongoDB and Mongoose', group: 'backend',
    draw: 'MongoDB and Mongoose in Workzen; MongoDB on your skills list.',
    questions: [
      "Embedding vs referencing — how do you decide? Use Workzen's tasks and comments as the example.",
      'How do indexes work in MongoDB, and which ones did Workzen need?',
      "What does the aggregation pipeline do? Describe one for 'tasks completed per sprint'.",
      'When would you choose PostgreSQL over MongoDB — and for payments specifically?',
      'Does MongoDB support transactions? When would you need one?',
      'What do Mongoose schemas, validation and middleware give you over the raw driver?',
    ],
    covers: ['Access patterns decide the schema', 'Compound indexes', '$match → $group → $sort', 'Relational databases for money'],
  },
  {
    id: 'typescript', title: 'TypeScript in practice', group: 'frontend',
    draw: 'TypeScript in the Payment Gateway SDKs, Workzen and the LMS.',
    questions: [
      'type vs interface — when do you use each?',
      'Explain generics with an example from an API client or the SDK you published.',
      'How does narrowing work? Show a discriminated union for a payment status.',
      'What are Partial, Pick, Omit and Record for?',
      'unknown vs any vs never — when does each appear?',
      'How did you publish typed npm packages — declaration files and the build setup?',
    ],
    covers: ['One real example for each', 'Typed API responses', 'Exhaustive checks with never', '.d.ts files from tsc'],
  },
  {
    id: 'state', title: 'Redux, Zustand or React Query?', group: 'frontend',
    draw: 'Redux (the LMS on the 2-year resume), Zustand and TanStack React Query on your skills list.',
    questions: [
      'Server state vs client state — what is the difference, and why does it matter?',
      'When is Redux the right tool, and what does Redux Toolkit fix?',
      'Zustand vs Redux vs React Context — how would you choose for a new app?',
      'Why can putting everything in Context slow the app down, and how do you avoid it?',
      'How do you keep filters in the URL so a page can be shared and reloaded?',
      'Where did each of your apps keep its state, and would you do it the same way again?',
    ],
    covers: ['API data belongs in React Query', 'Small global UI state in Zustand or Context', 'Selectors to limit re-renders', 'The URL as state'],
  },
  {
    id: 'nextjs', title: 'Next.js rendering', group: 'frontend',
    draw: 'Next.js — the LMS on the 2-year resume, and on your skills list.',
    questions: [
      'CSR, SSR, SSG and ISR — what are they, and when would you use each?',
      "App Router: what are server components, and what can't they do?",
      'How do data fetching and caching work in Next.js?',
      'How would you protect pages that need a login?',
      'When would you put a headless CMS like Strapi behind a Next.js site?',
      'What have you deployed on Vercel or Netlify, and how do preview deploys help a team?',
    ],
    covers: ['Rendering choices tied to SEO and freshness', 'Server vs client components', 'Middleware for auth', 'A real deploy story'],
  },
  {
    id: 'lms', title: 'Vision Infotech LMS (2-year resume)', group: 'projects',
    draw: 'Vision Infotech, Jan 2024 – Mar 2025 (2-year resume only): a multi-institute LMS built from scratch for 25+ clients and 5,000+ monthly users; role-based dashboards; 20% fewer redundant API calls; Atomic Design; GrapesJS with custom blocks (40% faster page creation).',
    questions: [
      'What made the LMS multi-institute? How did one codebase serve 25+ institutes with their own branding?',
      'How did the admin, instructor and student dashboards differ, and how were roles enforced?',
      'What is Atomic Design, and how did it change your component library?',
      'How did you integrate GrapesJS, and what did a custom branded block look like?',
      'How did debouncing and throttling cut redundant API calls by 20%? Use one screen as the example.',
      'What would you build differently if you started the LMS again today?',
    ],
    covers: ['Per-institute config: theme, logo, domain', 'Atoms → molecules → organisms → templates', "GrapesJS's block API", 'Debounce vs throttle, precisely'],
  },
  {
    id: 'cloud', title: 'AWS and Docker', group: 'infra',
    draw: 'AWS S3, SQS and Secrets Manager, and Docker, at Paywize.',
    questions: [
      'How should a user upload a large file safely — why pre-signed S3 URLs?',
      'SQS standard vs FIFO — which suits payment callbacks?',
      'What does AWS Secrets Manager give you over a .env file?',
      'Explain a Dockerfile for a Node service — base image, layers, and why their order matters.',
      'Image vs container, and what does docker-compose do for local development?',
      'How does a change get from a merged PR to running in production in your team?',
    ],
    covers: ['Pre-signed URLs that expire', 'FIFO order and de-duplication vs throughput', 'Secret rotation and access control', 'Small images: multi-stage builds, cache-friendly layers'],
  },
  {
    id: 'microservices', title: 'Microservices trade-offs', group: 'infra',
    draw: 'The microservices platform at Paywize.',
    questions: [
      'Why microservices over one big app? What did it cost?',
      'Synchronous HTTP calls or events between services — how do you choose?',
      'A payout touches three services and the second one fails. How do you keep the data consistent?',
      'How do you trace one request across services when debugging?',
      'What is an API gateway, and what does it do for the services behind it?',
      'When would you merge two services back into one?',
    ],
    covers: ['Independent deploys and scaling vs network calls and consistency', 'Sync vs async, with an example', 'Sagas with compensating steps, the outbox pattern', 'Correlation ids in every log'],
  },
  {
    id: 'craft', title: 'Debugging, testing and code review', group: 'craft',
    draw: 'How you work day to day at Paywize — debugging, testing, reviews, Git, Postman and Swagger, Agile.',
    questions: [
      'Tell me about the hardest production bug you fixed. How did you find the cause?',
      'What do you test with unit, integration and end-to-end tests? What is worth testing in a payment UI?',
      "What do you look for when you review someone's pull request?",
      'Describe your Git workflow — branches, PR size, and how you recover from a bad merge.',
      'How do you estimate a task, and what do you do when you are going to miss the estimate?',
      'How do Postman and Swagger fit into your work?',
    ],
    covers: ['A real incident: logs → hypothesis → fix → prevention', 'The test pyramid', 'A review checklist', 'Small pull requests'],
  },
];

export const STACK_BY_ID: Record<string, StackTopic> = Object.fromEntries(STACK_TOPICS.map(t => [t.id, t]));

/** Where one answer is saved in GoogleState.stack. */
export const answerKey = (topicId: string, n: number) => `${topicId}/${n}`;

/** How many of a topic's questions have the user's own written answer. */
export function stackProgress(topic: StackTopic, answers: Record<string, string>): { answered: number; total: number; done: boolean } {
  const answered = topic.questions.filter((_, i) => (answers[answerKey(topic.id, i + 1)] ?? '').trim()).length;
  return { answered, total: topic.questions.length, done: answered === topic.questions.length };
}

/** The plan task for a topic (see addStackSessions in plan.ts). */
export const stackTaskId = (topicId: string) => `ws-${topicId}`;

/**
 * A topic is done once it is marked learned — its plan task ticked, from Today
 * or from the topic page — or every question has the user's own answer.
 */
export function stackTopicDone(topic: StackTopic, state: Pick<GoogleState, 'stack' | 'planDone'>): boolean {
  return !!state.planDone[stackTaskId(topic.id)] || stackProgress(topic, state.stack).done;
}

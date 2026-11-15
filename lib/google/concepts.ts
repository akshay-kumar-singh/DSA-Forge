// ======================================================
// INTERVIEW PREP — system design concepts
// One note per concept, in the layout the user writes notes in:
// Definition and Purpose → How It Works → Common Techniques →
// Pros → Cons → Real-World Examples, plus where it shows up in
// their own work, a 20-second version to say aloud, and the
// follow-ups interviewers ask.
//
// The plan's four concept days (sd-concept-1 … 4) cover these in
// order; `day` says which. Ids are stable — deep links use
// `concept:<id>`.
// ======================================================

import type { ConceptNote } from './types';

export const CONCEPT_NOTES: ConceptNote[] = [
  // ── Day 1 ───────────────────────────────────────────
  {
    id: 'load-balancing', title: 'Load balancing', day: 1,
    definition: 'A load balancer sits in front of a group of servers and spreads incoming requests across them, so no single server does all the work.',
    purpose: [
      'Stop one server from getting overloaded while others sit idle.',
      'Handle more users by adding servers (scaling out) instead of buying one bigger machine.',
      'Keep the app up when a server dies — health checks take it out of rotation.',
      'Give clients one stable address while servers come and go behind it.',
    ],
    how: [
      'The client sends a request to one public address — a DNS name that points at the load balancer.',
      'The load balancer picks a healthy server using its algorithm.',
      'It forwards the request. Layer 4 just forwards the TCP connection; Layer 7 reads the HTTP request and can route by path, header or cookie.',
      'The server handles it and the response goes back through the load balancer.',
      'In the background it health-checks every server (for example `GET /health` every few seconds) and stops sending traffic to any that fail.',
    ],
    techniques: [
      ['Round robin', 'each server in turn. Simple; good when servers and requests are alike.'],
      ['Weighted round robin', 'bigger servers get a bigger share.'],
      ['Least connections', 'send to the server with the fewest open connections — good when requests take different times.'],
      ['IP hash / consistent hashing', 'the same client always lands on the same server — useful for caches or sticky sessions.'],
      ['Layer 4 vs Layer 7', 'L4 is faster and doesn’t read the request; L7 can route `/api` and `/static` differently, terminate TLS and use headers.'],
    ],
    pros: [
      'Better performance and more capacity.',
      'No single app server is a point of failure.',
      'Zero-downtime deploys: take one server out, update it, put it back.',
      'One place to terminate TLS.',
    ],
    cons: [
      'The load balancer can fail itself — run two (active-passive) or use a managed one like an AWS ALB.',
      'Sticky sessions make the spread uneven; better to keep servers stateless (sessions in Redis).',
      'One more hop, one more thing to configure and monitor.',
    ],
    examples: [
      ['E-commerce sale', 'requests spread over many servers, and more servers are added automatically when traffic spikes.'],
      ['AWS', 'an Application Load Balancer in front of containers on ECS.'],
      ['Nginx', 'in front of several Node.js processes on one machine.'],
    ],
    yourWork: [
      'At Paywize, the Kong API gateway is the single entry point and routes each path to its service — gateways and load balancers usually work together.',
      'The dispute chat is ready for more than one server: with `USE_REDIS_ADAPTER` on, Socket.IO’s Redis adapter shares room events between instances. Behind a load balancer it would also need sticky sessions for the polling transport.',
    ],
    say: 'A load balancer spreads requests over a pool of servers and health-checks them, so we can scale out and survive a server dying. I’d use least-connections when request times vary, keep the servers stateless so any server can take any request, and make the load balancer itself redundant — or use a managed one.',
    followUps: [
      ['What if the load balancer dies?', 'Run a pair with a floating IP (active-passive), or use a managed load balancer that is already spread across zones. DNS can fail over between regions.'],
      ['Layer 4 or Layer 7?', 'L4 forwards TCP without reading it — fastest. L7 reads HTTP, so it can route by path, terminate TLS and add headers, for a little more work per request.'],
      ['Why avoid sticky sessions?', 'They pin a user to one server, so load spreads unevenly and the session is lost when that server dies. Keep session state in Redis and any server can serve anyone.'],
    ],
  },
  {
    id: 'caching', title: 'Caching & eviction', day: 1,
    definition: 'A cache keeps a copy of data in a faster place — usually memory — so repeated reads don’t go back to the slow source, like the database or another service.',
    purpose: [
      'Faster responses: memory reads take microseconds, database queries take milliseconds.',
      'Less load on the database, so it can serve more users.',
      'Absorb read-heavy traffic on hot data.',
    ],
    how: [
      'The app needs data and checks the cache first, using a key like `merchant:42:settings`.',
      'Hit: return it straight away.',
      'Miss: read from the database, store a copy in the cache with a TTL (expiry time), return it.',
      'When the data changes, update or delete the cache key so nobody reads the old value.',
      'When the cache is full, an eviction policy decides what to throw out.',
    ],
    techniques: [
      ['Cache-aside (lazy loading)', 'the app reads the cache, falls back to the database and fills the cache. The most common pattern.'],
      ['Write-through', 'write to the cache and the database together — the cache is always fresh, writes are slower.'],
      ['Write-back (write-behind)', 'write to the cache and save to the database later — fast writes, risk of losing data.'],
      ['TTL', 'every key expires after a set time — the safety net for stale data.'],
      ['Eviction: LRU / LFU / FIFO', 'drop the least recently used, least frequently used, or oldest key. In Redis: `maxmemory-policy allkeys-lru`.'],
    ],
    pros: [
      'Big drop in response time.',
      'Takes pressure off the database.',
      'A cheap way to handle read-heavy traffic.',
    ],
    cons: [
      'Stale data — invalidation is the hard part.',
      'Cache stampede: a hot key expires and thousands of requests hit the database at once.',
      'More memory to pay for and one more system to run. Never the source of truth for money.',
    ],
    examples: [
      ['Product pages', 'cached in Redis so a sale doesn’t hit the database for every view.'],
      ['Sessions', 'user sessions kept in Redis so any server can read them.'],
      ['Browser', 'HTTP caching with `Cache-Control` headers; React Query is a cache in the browser too.'],
    ],
    yourWork: [
      'Paywize’s TPS limiter caches each merchant’s limit in Redis for 5 minutes (`tps_limit:<merchantId>`), so the database isn’t hit on every request; the cache is updated when the limit changes.',
      'Switching a merchant’s payment channel invalidates the merchant-config cache straight away.',
      'Frontend: React Query with `staleTime` 15 seconds for payment data and `gcTime` 5 minutes.',
    ],
    say: 'Caching keeps hot data in memory so we skip the slow source. I default to cache-aside with a TTL, delete the key when the data changes, and use LRU eviction. The two traps are stale data and a stampede when a hot key expires — and money data always comes from the database.',
    followUps: [
      ['How do you invalidate?', 'Delete the key when the data is written, so the next read loads the fresh value. The TTL is the backstop if a delete is ever missed.'],
      ['What is a cache stampede and how do you stop it?', 'A hot key expires and every request rebuilds it at once. Let only one request rebuild it (a lock) while the others wait or get the old value, refresh popular keys early, and add a little random jitter to TTLs.'],
      ['Why delete on write instead of updating the cache?', 'Two writers can race and leave the older value in the cache. Deleting forces the next read to load the truth.'],
    ],
  },
  {
    id: 'cdn', title: 'CDN', day: 1,
    definition: 'A CDN (Content Delivery Network) is a network of servers spread around the world that keeps copies of your static files — images, JavaScript, CSS, video — close to users, so they download from a nearby server instead of your own.',
    purpose: [
      'Lower latency: the data travels a shorter distance.',
      'Take load and bandwidth off your own servers (the origin).',
      'Absorb traffic spikes and some attacks (DDoS).',
    ],
    how: [
      'The user requests a file, for example `/assets/app.4f9c.js`.',
      'DNS sends them to the nearest CDN edge server.',
      'If the edge has the file (a hit), it serves it immediately.',
      'If not (a miss), the edge fetches it from the origin — your server or S3 — keeps a copy, and serves it.',
      'The copy stays at the edge until its `Cache-Control` time runs out or you purge it.',
    ],
    techniques: [
      ['Pull CDN', 'edges fetch from the origin on the first request. The common setup — CloudFront in front of S3.'],
      ['Push CDN', 'you upload files to the CDN ahead of time.'],
      ['Hashed file names', '`app.4f9c.js` changes name when its content changes, so files can be cached for a year and a deploy never needs a purge.'],
      ['Edge functions', 'redirects, headers and small bits of logic run at the edge.'],
    ],
    pros: [
      'Faster for users everywhere.',
      'Less load and bandwidth cost on the origin.',
      'Stays up even when traffic spikes.',
    ],
    cons: [
      'Stale content until the cache time ends or you purge it.',
      'Costs money; cache headers can be tricky to debug.',
      'Not for private, per-user data unless configured very carefully.',
    ],
    examples: [
      ['Netflix', 'keeps video on its own CDN boxes inside internet providers’ networks.'],
      ['Vercel / Netlify', 'serve a built Next.js or Vite app from their edge network.'],
      ['E-commerce images', 'product photos served through CloudFront.'],
    ],
    yourWork: [
      'The Paywize frontend build outputs hashed chunks (`vendor-react`, `vendor-redux`…), so browsers and CDNs can cache them for a long time and a deploy only changes the files that changed.',
      'DSA Forge (Vercel) and Job-Search (Netlify) are served from those platforms’ edge networks.',
    ],
    say: 'A CDN caches static files on servers near users: the edge serves hits and pulls misses from the origin. I give files hashed names so they can be cached for a year and every deploy gets new names, and I keep private data off the CDN.',
    followUps: [
      ['How do you update a file that is cached for a year?', 'You don’t — you ship a new file name (the content hash changes) and the HTML points to it. The HTML itself is cached briefly or not at all.'],
      ['Can a CDN cache API responses?', 'Public responses that are the same for everyone, yes, with short cache times. Never per-user or payment data.'],
    ],
  },

  // ── Day 2 ───────────────────────────────────────────
  {
    id: 'sql-nosql', title: 'SQL vs NoSQL', day: 2,
    definition: 'SQL (relational) databases store data in tables with a fixed schema and relationships, queried with SQL. NoSQL is a family of other models — document, key-value, wide-column and graph — usually with flexible schemas and built to scale out.',
    purpose: [
      'Pick the store that fits the shape of the data, how it is read and written, and how strict consistency must be.',
    ],
    how: [
      'List the access patterns: what you read and write, and how often.',
      'Need joins, constraints and transactions across rows (money, orders)? Lean SQL.',
      'Need flexible or nested documents, or a huge write volume with simple key lookups? Lean NoSQL.',
      'Check the scale: can one primary plus read replicas handle it? Most apps never outgrow PostgreSQL.',
      'Pick one, and say the trade-off out loud.',
    ],
    techniques: [
      ['Relational', 'PostgreSQL, MySQL — ACID transactions, joins, strong consistency.'],
      ['Document', 'MongoDB — JSON-like documents, nested data, flexible schema.'],
      ['Key-value', 'Redis, DynamoDB — very fast lookups by key.'],
      ['Wide-column', 'Cassandra — huge write volumes, data partitioned by a key (chat messages, time series).'],
      ['Graph', 'Neo4j — relationships first (social graphs, fraud rings).'],
    ],
    pros: [
      'SQL: strong consistency, joins, constraints the database enforces, mature tools, easy ad-hoc queries.',
      'NoSQL: flexible schema, scaling out built in, very fast for the access pattern it was designed for.',
    ],
    cons: [
      'SQL: scaling writes past one machine means sharding, which is hard; schema changes need migrations.',
      'NoSQL: weaker joins and transactions; you design the data around the queries, so new kinds of query hurt; often only eventually consistent.',
    ],
    examples: [
      ['Payments, ledgers, orders', 'PostgreSQL.'],
      ['Product catalogue with varied attributes', 'MongoDB.'],
      ['Chat history at WhatsApp scale', 'a Cassandra-style wide-column store.'],
      ['Sessions, rate-limit counters', 'Redis.'],
    ],
    yourWork: [
      'Paywize keeps payments in PostgreSQL (through Sequelize and Prisma) — transactions and row locks matter for money.',
      'Workzen uses MongoDB with Mongoose — tasks, comments and activity fit documents.',
      'Redis handles rate limiting and the BullMQ queues.',
    ],
    say: 'I choose from the access patterns. Money, and anything that needs joins, constraints or multi-row transactions, goes in Postgres. Flexible documents go in MongoDB, huge key-based write volume in a wide-column store, hot counters in Redis. And most systems never outgrow one Postgres primary with read replicas.',
    followUps: [
      ['Can MongoDB do transactions?', 'Yes, multi-document transactions since version 4.0, but they cost more — you design so that data which changes together lives in one document.'],
      ['When would you not use Postgres for payments?', 'Almost never for the payment records themselves. Around them — event streams in Kafka, caches in Redis, search in Elasticsearch — other stores make sense.'],
    ],
  },
  {
    id: 'sharding', title: 'Sharding & partitioning', day: 2,
    definition: 'Sharding splits one big dataset across several databases (shards), each holding a slice of the rows chosen by a shard key. Partitioning is the same idea, often inside one database — for example PostgreSQL table partitions.',
    purpose: [
      'Scale writes and storage beyond what one machine can do.',
      'Keep each shard’s indexes small and fast.',
      'Isolate failures — one shard down doesn’t take everything down.',
    ],
    how: [
      'Choose a shard key, for example `merchant_id` or `user_id`.',
      'A routing rule maps each key to a shard: by range, by hash, or with a lookup table.',
      'The app or a proxy sends each query to the right shard.',
      'Queries that include the shard key go to one shard; queries without it must ask every shard (scatter-gather), which is slow.',
      'When a shard fills up, split it and move data (resharding).',
    ],
    techniques: [
      ['Range-based', 'A–M and N–Z, or by month. Range queries are easy; the newest range can become a hot spot.'],
      ['Hash-based', '`hash(key) % N`. Even spread, but range queries hit every shard and changing N moves most keys — consistent hashing fixes that.'],
      ['Directory-based', 'a lookup table says where each key lives — flexible, but the table must stay available.'],
      ['Table partitioning', 'split a big table by month inside Postgres, so old months can be archived or dropped cheaply.'],
    ],
    pros: [
      'Writes and storage scale almost linearly with shards.',
      'Smaller indexes, faster queries.',
      'A failure affects only one shard.',
    ],
    cons: [
      'Joins and transactions across shards are hard.',
      'Hot shards: one huge customer or celebrity overloads a shard.',
      'Resharding is painful; there is more to operate.',
    ],
    examples: [
      ['Instagram', 'shards user data by user id.'],
      ['Payments table', 'partitioned by month so last year’s rows can be archived.'],
      ['Chat', 'messages sharded by conversation id.'],
    ],
    yourWork: [
      'In a payments platform like Paywize, almost every query includes the merchant, so `merchant_id` is the natural shard key. The risk is one very large merchant becoming a hot shard — the fix is to give it a shard of its own.',
      'Transaction tables that grow every day are good candidates for monthly partitions.',
    ],
    say: 'Sharding splits data across machines by a shard key. I pick a key that is in almost every query and spreads evenly — for payments, the merchant id. Hashing keeps the spread even, ranges keep range queries cheap. The costs are cross-shard queries, hot shards and resharding, so I only shard when a primary plus replicas can’t keep up.',
    followUps: [
      ['How do you choose a shard key?', 'It must appear in most queries, spread data and traffic evenly, and not change for a row. Then check the biggest customer won’t overload one shard.'],
      ['How do you run a query across all shards?', 'Scatter-gather: send it to every shard and merge the results — fine for rare admin reports, too slow for hot paths. For hot paths, keep a separate read model built for that query.'],
    ],
  },
  {
    id: 'consistent-hashing', title: 'Consistent hashing', day: 2,
    definition: 'Consistent hashing places both servers and keys on a ring of hash values; a key belongs to the first server clockwise from it. When a server is added or removed, only the keys next to it move — not almost all of them, as with `hash % N`.',
    purpose: [
      'Add or remove cache or database nodes without remapping most keys.',
      'Keep the load even, even when servers are uneven (with virtual nodes).',
    ],
    how: [
      'Hash each server’s name onto a ring, say from 0 to 2³².',
      'Hash each key onto the same ring.',
      'Walk clockwise from the key to the first server — that server owns the key.',
      'Add a server: it takes over only the keys between it and the server before it.',
      'Remove a server: only its keys move, to the next server clockwise.',
      'Give each server many points on the ring (virtual nodes) so the spread stays even.',
    ],
    techniques: [
      ['Virtual nodes', '100–200 points per server for an even spread; more points for bigger machines.'],
      ['Replication on the ring', 'store each key on the next N servers clockwise.'],
      ['Rendezvous hashing', 'an alternative with the same goal: each key picks the server with the highest score.'],
    ],
    pros: [
      'Adding or removing a server moves only about 1/N of the keys.',
      'No central lookup table.',
      'Works well with replication.',
    ],
    cons: [
      'Uneven without virtual nodes.',
      'More complex than `hash % N`.',
      'Spreads keys, not traffic: one very hot key is still hot.',
    ],
    examples: [
      ['Amazon DynamoDB and Apache Cassandra', 'partition data across nodes this way.'],
      ['Memcached clients', 'pick the cache server for a key with it.'],
      ['Load balancers', 'pin a user to a server so its local cache stays warm.'],
    ],
    yourWork: [
      'Not something you built — say so if asked. The nearest link: Redis Cluster splits keys into hash slots, a similar idea, so each merchant’s rate-limit key lives on one node.',
    ],
    say: 'With `hash % N`, adding one server remaps almost every key. Consistent hashing puts servers and keys on a ring and a key goes to the next server clockwise, so adding a server moves only about 1/N of the keys. Virtual nodes keep the spread even. DynamoDB and Cassandra use it.',
    followUps: [
      ['Why not just hash % N?', 'Change N from 4 to 5 and about 80% of keys land on a different server — for a cache that is almost a full cache flush, and the database gets hammered.'],
      ['What are virtual nodes for?', 'With one point per server the arcs are uneven, so some servers own far more keys. Many points per server average it out, and let bigger machines take more.'],
    ],
  },
  {
    id: 'replication', title: 'Replication & read replicas', day: 2,
    definition: 'Replication keeps copies of the same data on more than one database server. A read replica is a copy that serves reads while the primary handles the writes.',
    purpose: [
      'Scale reads by spreading SELECTs over replicas.',
      'High availability: promote a replica if the primary dies.',
      'Run backups and reports without slowing the primary.',
    ],
    how: [
      'Writes go to the primary.',
      'The primary records each change in its log (in Postgres, the WAL) and streams it to the replicas.',
      'Replicas replay the log and serve reads.',
      'Synchronous replication waits for a replica to confirm each write — no data loss, slower writes. Asynchronous doesn’t wait — faster, but replicas can lag behind.',
      'If the primary fails, a replica is promoted to primary (failover).',
    ],
    techniques: [
      ['Primary-replica (leader-follower)', 'one writer, many readers — the most common setup.'],
      ['Multi-leader', 'writes accepted in several places (multi-region) — needs conflict resolution.'],
      ['Leaderless (quorum)', 'write to W nodes, read from R, with W + R > N (Cassandra, DynamoDB).'],
      ['Read-your-writes', 'after a user writes, read their data from the primary for a short while so they see their own change.'],
    ],
    pros: [
      'More read capacity.',
      'Survives a server failure.',
      'Heavy reports can run on a replica.',
    ],
    cons: [
      'Replication lag means stale reads.',
      'Failover can lose the last asynchronous writes.',
      'Doesn’t scale writes — that needs sharding.',
      'More servers to pay for.',
    ],
    examples: [
      ['Dashboards and reports', 'read from a replica; payments are written to the primary.'],
      ['AWS RDS', 'read replicas for scale, a Multi-AZ standby for failover.'],
    ],
    yourWork: [
      'Paywize’s dispute service opens a second, read-only database connection next to the main one — the read-replica pattern.',
      'The rule to say: listings and reports can read from a replica, but the payment status check inside a bank callback must read from the primary (it locks the row there).',
    ],
    say: 'The primary takes the writes and streams its log to replicas that serve reads. Asynchronous replication is fast but replicas lag, so anything that must be fresh — like a payment’s status right after an update — reads from the primary. Replicas scale reads and give failover; they don’t scale writes — that’s sharding.',
    followUps: [
      ['A user updates their profile and the page still shows the old value. Why?', 'The write went to the primary and the read came from a lagging replica. Read that user’s data from the primary for a short time after a write (read-your-writes).'],
      ['Sync or async replication for payments?', 'Usually synchronous to at least one standby in another zone, so a failover never loses a committed payment; async replicas for reads.'],
    ],
  },

  // ── Day 3 ───────────────────────────────────────────
  {
    id: 'cap', title: 'CAP & consistency models', day: 3,
    definition: 'CAP says that when the network splits (a partition), a distributed system must choose between Consistency — every read sees the latest write — and Availability — every request gets an answer. Partitions will happen, so the real choice is C or A while one lasts.',
    purpose: [
      'Decide, feature by feature, whether it is worse to show stale data or to refuse a request.',
    ],
    how: [
      'In normal times you get both consistency and availability.',
      'A network partition cuts some nodes off from the others.',
      'A CP choice refuses or blocks requests that can’t be sure of the latest data — correct, but less available.',
      'An AP choice answers from whatever data the node has — available, but possibly stale; things are reconciled later.',
      'PACELC adds: even with no partition, you trade latency against consistency.',
    ],
    techniques: [
      ['Strong (linearizable)', 'every read sees the latest write, as if there were one machine.'],
      ['Read-your-writes', 'you always see your own changes.'],
      ['Monotonic reads', 'you never see data go back in time.'],
      ['Causal', 'things that depend on each other are seen in order — a reply after its question.'],
      ['Eventual', 'replicas agree eventually, once writes stop.'],
      ['Quorums', 'with W + R > N, reads overlap the latest write in leaderless stores.'],
    ],
    pros: [
      'CP for money keeps balances right.',
      'AP for feeds, likes and catalogues keeps the app up.',
    ],
    cons: [
      'CP means errors or waiting during failures.',
      'AP means users can see stale or conflicting data, so you need a way to resolve conflicts.',
    ],
    examples: [
      ['Bank balance, payment status', 'CP — better to say “try again” than show a wrong balance.'],
      ['Like counts, news feed, reviews', 'AP — a slightly old number is fine.'],
      ['DNS', 'eventually consistent; a single Postgres primary is strongly consistent.'],
    ],
    yourWork: [
      'Payment status at Paywize is CP-style: the bank-callback handler locks the payment row inside a Postgres transaction, so two callbacks can’t both win.',
      'The dispute chat leans AP: every message is saved in Postgres first, so even if live delivery fails, the message shows up when the chat reloads.',
    ],
    say: 'During a network partition you choose consistency or availability. For money I choose consistency — lock, check, and refuse if unsure. For feeds and counts I choose availability and reconcile later. And I name the model I need: strong for balances, read-your-writes for a user’s own edits, eventual for anything that can lag.',
    followUps: [
      ['Is a single Postgres database CP or AP?', 'CAP is about distributed systems. A single primary is consistent; when it is down, it is unavailable. Add async replicas and reads from them become eventually consistent.'],
      ['Give an example of eventual consistency a user can see.', 'A like count that differs between two devices for a few seconds, or a new post that a follower sees a moment later than its author.'],
    ],
  },
  {
    id: 'message-queues', title: 'Message queues', day: 3,
    definition: 'A message queue lets one service hand work to another without waiting: the producer puts a message on the queue, and consumers take it off and process it in their own time.',
    purpose: [
      'Decouple services — the producer doesn’t need the consumer to be up right now.',
      'Absorb spikes — the queue buffers work and consumers drain it at their own pace.',
      'Run slow work in the background (emails, exports, callbacks) so the API answers fast.',
      'Retry failed work safely.',
    ],
    how: [
      'The producer publishes a message, for example “send the callback for payment 123”.',
      'The broker stores it durably.',
      'A consumer receives it; while it is being processed, other consumers can’t see it (the SQS visibility timeout, a BullMQ job lock).',
      'On success the consumer acknowledges it and the message is deleted.',
      'On failure it is retried with a backoff; after N failures it moves to a dead-letter queue (DLQ).',
    ],
    techniques: [
      ['Point-to-point queue', 'SQS, a RabbitMQ queue, BullMQ — each message is handled by one consumer.'],
      ['Pub/sub', 'one message goes to many subscribers — SNS, a RabbitMQ fanout exchange, Redis pub/sub.'],
      ['Log / stream', 'Kafka keeps messages on disk, in order per partition; many consumer groups can read and replay them.'],
      ['Delivery guarantees', 'at-most-once, at-least-once (the usual), exactly-once only in narrow cases — so consumers must be idempotent.'],
      ['Dead-letter queue', 'parks messages that keep failing, with the reason, so they don’t block the rest.'],
    ],
    pros: [
      'Resilience: a slow or down consumer doesn’t break the producer.',
      'Smooths out spikes.',
      'Producers and consumers scale independently.',
      'Faster API responses.',
    ],
    cons: [
      'Eventual consistency — the work happens later.',
      'Duplicates and out-of-order messages must be handled.',
      'Harder to debug (you need ids that follow the message).',
      'One more system to run and monitor.',
    ],
    examples: [
      ['Order placed', 'one event; email, invoice and analytics services each do their part.'],
      ['Video upload', 'transcoding jobs wait on a queue for worker machines.'],
      ['Ride apps', 'trip events flow through Kafka to many teams’ systems.'],
    ],
    yourWork: [
      'Paywize collections: merchant callbacks go on a BullMQ `callback` queue — 3 attempts with exponential backoff from 5 seconds; after the last failure the job is copied to a `dlq` queue with the reason. Report exports run on an `export` queue. Bull Board shows every queue.',
      'An SQS consumer (long polling) picks up merchant API-credential updates sent by another service.',
      'Across the platform, RabbitMQ carries notifications and Kafka carries activity events.',
    ],
    say: 'A queue lets a service hand off work and move on. The consumer acknowledges when it’s done; failures retry with backoff and end up in a dead-letter queue. Delivery is at-least-once, so consumers must be idempotent. At Paywize, merchant callbacks and report exports run through BullMQ queues with three attempts and a DLQ.',
    followUps: [
      ['Queue or Kafka?', 'A queue for tasks — one consumer does the work and the message is gone. Kafka for event streams many systems read, in order per key, with replay.'],
      ['What happens if a consumer crashes mid-message?', 'It never acknowledged it, so the message becomes visible again (or the job’s lock expires) and another consumer retries it. That is why handlers must be safe to run twice.'],
    ],
  },
  {
    id: 'back-pressure', title: 'Back-pressure', day: 3,
    definition: 'Back-pressure is how a system tells whoever is sending it work to slow down when it can’t keep up, instead of silently piling up work until it crashes.',
    purpose: [
      'Keep a slow part from being flooded.',
      'Protect memory and keep latency predictable.',
      'Fail in a controlled way under overload.',
    ],
    how: [
      'Work arrives faster than a component can process it.',
      'Without back-pressure, queues and memory grow, latency climbs, then something crashes.',
      'With it, the component pushes back: it blocks the producer, rejects with 429 or 503, or slows its intake.',
      'Producers respond: wait, retry later with backoff, or drop low-priority work.',
      'Load returns to a level the system can handle.',
    ],
    techniques: [
      ['Bounded queues', 'when full, block or reject new work instead of growing forever.'],
      ['Rate limiting', 'return 429 with `Retry-After` at the edge.'],
      ['Concurrency limits', 'cap how many jobs or calls run at once (BullMQ `concurrency`, a worker pool).'],
      ['Streams', 'Node.js streams pause the reader when the writer’s buffer is full — `pipe` handles it for you.'],
      ['Load shedding', 'drop or delay low-priority work first.'],
      ['Circuit breakers', 'stop calling a failing dependency for a while so it can recover.'],
    ],
    pros: [
      'Stays stable under spikes.',
      'Predictable latency, no out-of-memory crashes.',
      'Failures are visible and explicit.',
    ],
    cons: [
      'Some requests get rejected or delayed.',
      'Limits need tuning.',
      'Producers must handle “slow down” correctly.',
    ],
    examples: [
      ['TCP', 'flow control — the receiver’s window tells the sender how much more it can take.'],
      ['Kafka', 'consumers read at their own pace; the log absorbs the difference.'],
      ['Flash sale', 'the API returns 429 instead of falling over.'],
    ],
    yourWork: [
      'Paywize’s callback worker runs at concurrency 2 with a BullMQ limiter of 10 jobs a second, so merchants’ servers aren’t flooded with callbacks.',
      'The TPS guard returns 429 when a merchant goes over its per-second limit.',
      'The dispute chat limits each user to 30 messages a minute.',
    ],
    say: 'Back-pressure is the “slow down” signal. Instead of letting queues grow until we run out of memory, we bound them and push back — block, return 429 with Retry-After, or shed low-priority work. At Paywize the callback worker is capped at 10 jobs a second, and the TPS guard returns 429 to a merchant over its limit.',
    followUps: [
      ['What happens without back-pressure?', 'An unbounded queue or buffer grows until the process runs out of memory — and before that, every request waits behind the backlog, so latency explodes for everyone.'],
      ['How does a client handle a 429?', 'Wait for the Retry-After time (or back off exponentially with jitter), then retry — and only retry requests that are safe to repeat.'],
    ],
  },

  // ── Day 4 ───────────────────────────────────────────
  {
    id: 'rate-limiting', title: 'Rate limiting', day: 4,
    definition: 'Rate limiting caps how many requests a client can make in a time window — per user, per API key, per IP or per merchant.',
    purpose: [
      'Protect services from overload and abuse: scrapers, brute-force logins, runaway scripts.',
      'Fairness — one client can’t starve the others.',
      'Stay within downstream partners’ limits (banks, third-party APIs) and control cost.',
    ],
    how: [
      'Identify the client: API key, merchant id, user id or IP.',
      'Look up its limit (usually cached).',
      'Count its requests in the current window in a shared store such as Redis — atomically.',
      'Under the limit: allow it and count it. Over: reject with 429 Too Many Requests, ideally with a `Retry-After` header.',
    ],
    techniques: [
      ['Fixed window', 'one counter per minute. Simple, but allows a 2× burst around the window edge.'],
      ['Sliding window log', 'store each request’s timestamp (a Redis sorted set), drop old ones, count. Exact, uses more memory.'],
      ['Sliding window counter', 'blend the previous window’s count with the current one. Nearly exact and cheap.'],
      ['Token bucket', 'tokens refill at a steady rate and each request spends one; short bursts allowed up to the bucket size.'],
      ['Leaky bucket', 'requests leave at a fixed rate — smooths traffic out.'],
    ],
    pros: [
      'Stability and fairness.',
      'Protection from abuse.',
      'Keeps partners’ limits safe.',
    ],
    cons: [
      'Badly tuned limits block real users.',
      'Counting across many servers needs a shared store and atomic operations.',
      'If that store goes down, you must choose: fail open or fail closed.',
    ],
    examples: [
      ['GitHub API', '5,000 requests an hour per token, with `X-RateLimit-*` headers.'],
      ['Login endpoints', 'a few attempts a minute per account to stop password guessing.'],
      ['Payment platforms', 'per-merchant TPS (transactions per second) limits.'],
    ],
    yourWork: [
      'Paywize’s collection service limits each merchant’s TPS in Redis: one sorted set per merchant (`tps_window:<merchantId>`). A Lua script drops entries older than 1 second (`ZREMRANGEBYSCORE`), counts (`ZCARD`), and if under the limit adds the request (`ZADD`) and sets a 2-second expiry — atomic, because Redis runs a script as one step.',
      'The limit is the merchant’s `tpsLimit`, cached in Redis for 5 minutes: null means unlimited, 0 means blocked. Over the limit returns 429; a Redis error fails closed (blocks).',
    ],
    say: 'Rate limiting caps requests per client per window, counted in a shared store. At Paywize each merchant’s TPS is limited with a sliding-window log in Redis — a Lua script that trims, counts and adds atomically — we return 429 when they’re over, and fail closed if Redis is down, because protecting the bank channels matters more than one merchant’s requests.',
    followUps: [
      ['Why a sliding window, not a fixed window?', 'A fixed window lets a client send the full limit at the end of one second and again at the start of the next. A sliding window holds the limit over any one-second span.'],
      ['How do you keep it correct across many servers?', 'The counter lives in Redis, not in each server’s memory, and the check-and-add runs as one Lua script so two servers can’t both slip under the limit.'],
      ['Fail open or fail closed?', 'Depends on what you protect. For bank-channel TPS, fail closed. For a search box, fail open — a few extra searches hurt nobody.'],
    ],
  },
  {
    id: 'idempotency', title: 'Idempotency', day: 4,
    definition: 'An operation is idempotent if doing it twice has the same effect as doing it once. In APIs, an idempotency key lets a client retry a request safely without the action happening twice.',
    purpose: [
      'Networks fail after the server did the work but before the client heard back — so clients retry.',
      'Webhooks and queue messages arrive more than once (at-least-once delivery).',
      'In payments, a duplicate costs real money.',
    ],
    how: [
      'The client generates a unique key per action (a UUID) and sends it in a header such as `Idempotency-Key`.',
      'The server tries to insert the key into a table with a unique constraint, in the same transaction as the work.',
      'A new key: do the work and save the response with the key.',
      'A key it has seen: return the saved response and don’t do the work again.',
      'The same key with a different request body: reject it (409 or 422). Keys expire after a while, for example 24 hours.',
    ],
    techniques: [
      ['Idempotency keys', 'stored with the first response and replayed on retries (Stripe’s model).'],
      ['Natural keys + unique constraints', 'for example one refund per `(payment_id, refund_reference)`.'],
      ['Status guards', 'only move PENDING → SUCCESS once; ignore events for a payment that is already final.'],
      ['Upserts and “set” instead of “increment”', 'writing the same final value twice is harmless.'],
      ['Dedupe by event id', 'for webhooks and queue messages.'],
    ],
    pros: [
      'Retries become safe.',
      'Correct even when messages are duplicated.',
      'Clients can be simple: on doubt, retry.',
    ],
    cons: [
      'Keys must be stored and cleaned up.',
      'Two identical requests at the same moment must be handled with a unique constraint or a lock.',
      'You have to define what counts as “the same request”.',
    ],
    examples: [
      ['Stripe', 'the `Idempotency-Key` header on every POST.'],
      ['Bank transfers', 'a client reference the bank refuses to accept twice.'],
      ['Queue consumers', 'skip message ids they have already processed.'],
    ],
    yourWork: [
      'Paywize’s bank-callback handler opens a Postgres transaction, locks the payment row (`SELECT … FOR UPDATE`, Sequelize `lock: true`) and rejects the callback if the payment is already final — so a callback that arrives twice can’t update a payment twice.',
      'Your Payment Gateway signs webhooks over a timestamp, and the SDK rejects anything older than 5 minutes — replay protection, a close cousin of idempotency.',
    ],
    say: 'Idempotent means safe to repeat. For a create-payment API the client sends an Idempotency-Key; the server stores it under a unique constraint in the same transaction as the work and replays the saved response on a retry. For callbacks I lock the row and only allow a final status once — that’s what Paywize’s callback handler does.',
    followUps: [
      ['Two requests with the same key arrive at the same moment. What happens?', 'Both try to insert the key; the unique constraint lets only one in. The other gets “in progress” (409) or waits, then gets the saved response.'],
      ['Is GET idempotent? Is POST?', 'GET, PUT and DELETE are idempotent by definition; POST isn’t, which is exactly why POSTs that move money need idempotency keys.'],
    ],
  },
  {
    id: 'indexing', title: 'Database indexing', day: 4,
    definition: 'An index is a separate sorted structure — usually a B-tree — that lets the database find rows without scanning the whole table, like the index at the back of a book.',
    purpose: [
      'Make reads fast on big tables — lookups, filters, sorting and joins — at the cost of extra space and slower writes.',
    ],
    how: [
      'You create an index on one or more columns, for example `(merchant_id, created_at)`.',
      'The database keeps a B-tree of those values, each pointing to its row.',
      'A query that filters on those columns walks the tree — O(log n) — instead of reading every row.',
      'Every insert, update and delete must update the index too.',
      '`EXPLAIN ANALYZE` shows whether the planner used the index (Index Scan) or read everything (Seq Scan).',
    ],
    techniques: [
      ['B-tree', 'the default: equality, ranges and ORDER BY.'],
      ['Composite index', 'column order matters — `(merchant_id, created_at)` serves “merchant X, newest first”, but not “all payments by date” on its own (the leftmost-prefix rule).'],
      ['Unique index', 'also forbids duplicates — references, idempotency keys.'],
      ['Partial index', 'only some rows, for example `WHERE status = \'PENDING\'`.'],
      ['Covering index', 'includes extra columns so the query never touches the table.'],
      ['Other types', 'GIN for JSONB and full-text search, BRIN for huge time-ordered tables, hash for equality only.'],
    ],
    pros: [
      'Huge speed-ups for reads.',
      'Enforces uniqueness.',
      'Faster sorting and joins.',
    ],
    cons: [
      'Slower writes and more storage.',
      'Too many indexes hurt.',
      'Columns with few distinct values (a boolean) rarely benefit.',
      'The planner may skip an index if it thinks a scan is cheaper.',
    ],
    examples: [
      ['Transaction list', '`(merchant_id, created_at DESC)` for “my latest payments”.'],
      ['Lookup by reference', 'a unique index on the payment reference or UTR.'],
      ['MongoDB', 'a compound index `{ projectId: 1, status: 1 }` for a Kanban board.'],
    ],
    yourWork: [
      'Every bank callback at Paywize looks a payment up by its reference (`irnId`) — that column needs an index, ideally unique.',
      'Transaction dashboards filter by merchant and date range, so a `(merchant_id, created_at)` index fits them.',
      'Workzen indexes the task key (WR-12) and expires invites with a TTL index.',
    ],
    say: 'An index is a B-tree on some columns, so a lookup is log n instead of a full scan. I index for the real queries — composite indexes in the order the query filters, unique indexes for references — check EXPLAIN ANALYZE, and remember that every index slows writes.',
    followUps: [
      ['Why isn’t my index being used?', 'The query returns a large share of the table, the column is wrapped in a function or cast, LIKE starts with %, the leading column of a composite index is missing, or statistics are stale.'],
      ['How do you add an index to a busy table?', 'In Postgres, `CREATE INDEX CONCURRENTLY` — it takes longer but doesn’t block writes.'],
    ],
  },
  {
    id: 'monitoring', title: 'Monitoring & SLOs', day: 4,
    definition: 'Monitoring is collecting signals — metrics, logs and traces — to see how a system behaves. An SLO (service level objective) is a target for something users feel, like “99.9% of payment API requests succeed within 500 ms over 30 days”.',
    purpose: [
      'Find problems before users report them.',
      'Find the cause quickly.',
      'Decide with data when reliability work comes before new features.',
    ],
    how: [
      'Pick SLIs (indicators) users feel: success rate, latency (p95/p99), freshness, correctness.',
      'Set SLOs on them, for example 99.9% success — which leaves an error budget of 0.1% (about 43 minutes a month).',
      'Collect metrics (counters and histograms), structured logs with a correlation id, and distributed traces.',
      'Build a dashboard per service; alert on symptoms (the error budget burning fast), not on every CPU spike.',
      'When the budget burns fast, page someone; when it is used up, slow releases and fix reliability.',
    ],
    techniques: [
      ['Golden signals', 'latency, traffic, errors, saturation.'],
      ['RED and USE', 'Rate, Errors, Duration for services; Utilisation, Saturation, Errors for resources.'],
      ['Percentiles, not averages', 'p99 shows the slow tail that averages hide.'],
      ['Burn-rate alerts and runbooks', 'alert on how fast the budget is going, with a written “what to do”.'],
      ['Tools', 'Prometheus + Grafana, Datadog, CloudWatch; OpenTelemetry for traces; Sentry for errors.'],
    ],
    pros: [
      'Faster detection and fixes.',
      'A shared language for reliability between product and engineering.',
      'Fewer noisy alerts.',
    ],
    cons: [
      'Takes effort and money to set up.',
      'Bad alerts cause alert fatigue.',
      'Too many detailed metrics get expensive.',
    ],
    examples: [
      ['Google SRE', '“99.95% of checkout requests succeed” as an SLO with an error budget.'],
      ['Payments', 'success rate per bank channel on a dashboard, with an alert when it drops.'],
      ['Queues', 'alerts on queue depth and dead-letter queue size.'],
    ],
    yourWork: [
      'Paywize’s collection logs carry the transaction reference (IRN) in every line — a correlation id that follows one payment across steps.',
      'Bull Board shows queue health; a service raises an alert when failed transactions spike; the dispute chat counts connections and rate-limit hits.',
    ],
    say: 'I monitor what users feel — success rate and p99 latency — set an SLO like 99.9% and treat the 0.1% as an error budget. Alerts fire when the budget burns fast, not on CPU. Every log line carries a correlation id; at Paywize it’s the transaction reference, so support can follow one payment across services.',
    followUps: [
      ['SLA vs SLO vs SLI?', 'SLI is the measurement (success rate). SLO is your internal target (99.9%). SLA is the contract with customers, with penalties — set looser than the SLO.'],
      ['Why p99 and not the average?', 'The average hides the slowest 1% — and the busiest customers often hit that tail most.'],
    ],
  },
];

export const CONCEPT_BY_ID: Record<string, ConceptNote> = Object.fromEntries(CONCEPT_NOTES.map(c => [c.id, c]));

/** The concepts each of the plan's four concept days covers, in order. */
export const CONCEPT_DAYS: ConceptNote[][] = [1, 2, 3, 4].map(d => CONCEPT_NOTES.filter(c => c.day === d));

/** Deep-link ids look like `concept:load-balancing`. */
export const conceptLinkId = (id: string) => `concept:${id}`;
export const conceptFromLinkId = (linkId?: string): ConceptNote | undefined =>
  linkId?.startsWith('concept:') ? CONCEPT_BY_ID[linkId.slice('concept:'.length)] : undefined;

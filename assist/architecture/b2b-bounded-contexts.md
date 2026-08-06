# Tirupur Connect B2B Bounded Contexts

Tirupur Connect follows modular DDD. Each capability owns its domain model, application use cases,
infrastructure adapters, HTTP contracts, persistence migration, seed policy, frontend projection,
and emitted queue events. Composition roots may register modules but may not contain business rules.

## Context map

- **Business Directory** owns buyer and supplier organisations, facilities, capabilities,
  certifications, verification evidence, public profiles, follows, and saved companies.
- **Product Discovery** owns knitted-garment categories, product listings, fabrics, processes,
  compliance attributes, media, and search projections.
- **Sourcing** owns buyer requirements, requirement lifecycle, supplier matches, invitations,
  quotations, samples, and commercial decision history.
- **Lead Management** owns buyer-seller leads, assignment, qualification, pipeline stage, follow-up,
  SLA, and conversion. Leads reference sourcing and directory identities without owning them.
- **Conversation** owns protected threads, participants, messages, attachments, read state, and
  moderation signals.
- **Order Collaboration** owns accepted sourcing outcomes, milestones, documents, inspection,
  dispatch, and completion. It is not an accounting ledger.
- **Events & Community** owns events, sessions, registrations, attendance, campaigns, and member
  engagement.
- **Trust & Safety** owns verification decisions, reports, risk signals, restrictions, and audit
  review. Identity continues to own users, roles, permissions, and assignments.

## Queue contract

Side effects use a transactional MariaDB outbox. A domain write and its queue message commit in the
same transaction. Workers claim pending jobs with an idempotency key, bounded retries, exponential
backoff, and dead-letter status. Queue payloads are versioned and contain stable UUID references,
not mutable display data or secrets.

Initial event: `sourcing.requirement.created` on `b2b.matchmaking`. Future consumers create supplier
matches, notifications, lead candidates, search projections, and analytics asynchronously. No HTTP
request waits for those fan-out operations.

## Surface ownership

- Public website reads published directory, discovery, requirements, and events projections.
- Client portal executes buyer and supplier use cases.
- Back office executes operational moderation, verification, lead routing, events, and support.
- Super admin governs platform policy, global access, trust, observability, and network health.

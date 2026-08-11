# Project Inventory

## Applications

- `src/platform/api`: Fastify API and composition root.
- `src/platform/web`: React application with one login and one desk.

## Modules

- Platform: user, role, permission, user-role, role-permission.
- Public marketplace: product and supplier discovery, buyer requirements, events, and registration.
- Client portal: marketplace, leads, conversations, events, saved opportunities, and company presence.
- Back office: lead operations, verification, requirements, events, support, and moderation.
- Super admin: members, trust and safety, intelligence, and global platform policy.
- B2B Sourcing Requirement API: domain, application, infrastructure, HTTP, migration, audit, and
  transactional matchmaking outbox.
- Business Directory API and web leaf: organizations, memberships, company profiles, facilities,
  capabilities, public discovery, owned persistence, seeds, events, and tests.
- Business Verification API and web leaf: evidence submissions, review decisions, evidence-backed
  states, owned persistence, seeds, events, and tests.
- Audit Log API owner: immutable action history, owned persistence, routes, seeds, and access rules.
- Supplier discovery reads published Business Directory profiles. The retired seeded supplier
  projection keeps its migration history but is not registered or seeded.

## Runtime Decisions

- MariaDB remains the only product database.
- The MariaDB transactional outbox is the durable queue baseline.
- Redis remains an optional delivery and cache layer.
- Deterministic matching precedes semantic matching.
- Historical Trades migrations remain upgrade history without module composition.
- Category Media owns root-level persistent catalog uploads and exposes public files through the
  `/storage` binding. Source `public/images` remains for packaged static artwork only.

## Shared Dependencies

- `packages/framework`: backend infrastructure and public module contracts.
- `packages/ui`: React components, layouts, and workspace primitives.

Only repository-root `node_modules` and `dist` directories are permitted.

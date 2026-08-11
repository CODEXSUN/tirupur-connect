# Repository Instructions

Read `assist/AGENT-GUIDE.md` completely before changing this repository. Then read
`assist/governance/engineering-rules.md`, `assist/documentation/project-inventory.md`, and the
closest owning module or composition point.

## Product Architecture

- Keep Tirupur Connect as one standalone product runtime with one MariaDB database.
- Keep each business capability in an independent module owner. The owner contains its domain rules, repository, service, routes, migration, seeder, events, workers, frontend leaf, and tests.
- Use MariaDB transactional outbox records as the durable queue baseline. Redis is an optional delivery and cache layer only.
- Build deterministic matching before semantic matching. Semantic matching must consume published deterministic-match contracts.
- Show verification states only when persisted evidence and a recorded decision support them.
- Preserve historical Trades migrations. Do not compose retired Trades modules into the runtime.
- Implement Business Directory and Business Verification before RFQ automation or AI features.
- Keep composition roots limited to dependency ordering, registration, and infrastructure wiring. Do not centralize business CRUD or workflows.

# Tirupur Connect

Tirupur Connect is a standalone B2B marketplace connecting global buyers with Tirupur-based
manufacturers across the knitted-garment value chain. Buyers can discover product categories,
evaluate verified suppliers, publish sourcing requirements, and follow orders. Manufacturers can
present their capabilities and respond to qualified international demand.

The Platform layer owns local users, roles, permissions, and access assignments. Marketplace
capabilities are composed as independent B2B bounded contexts with explicit persistence and queue
contracts.

## Marketplace scope

- Knitted garments, fabrics, processing, printing, embroidery and private-label manufacturing.
- Verified Tirupur suppliers with capabilities, capacity, certifications and export markets.
- Buyer requirements, quote discovery and buyer–seller order collaboration.
- A global-facing sourcing experience backed by local authentication and one MariaDB database.

## Product surfaces

- Public marketplace at `/` with discovery, suppliers, requirements, events, and registration.
- Buyer and seller client portal under `/app/connect/*` for leads, messages, orders, events,
  saved opportunities, and company presence.
- Back-office operations at `/backoffice` for leads, verification, requirements, events, support,
  and content review. Access is restricted to manager and administrator roles.
- Super-administration at `/sa` for member governance, trust and safety, network intelligence, and
  platform policy. Access is restricted to administrators.

## Architecture

Business capabilities follow modular DDD. The first persisted vertical slice is Sourcing
Requirement: domain invariants, application service, MariaDB repository, explicit HTTP schemas,
permission seeds, audit recording, and a transactional outbox job on `b2b.matchmaking`. See
`assist/architecture/b2b-bounded-contexts.md` for the context map and queue contract.

## Development

Copy `.env.example` to `.env`, configure MariaDB, JWT, and the initial administrator, then run:

```sh
npm install
npm run dev
```

Default endpoints are API `http://127.0.0.1:7320` and Web `http://127.0.0.1:7330`.

## Verification

```sh
npm run check
npm run build
npm run test:e2e:runtime
```

Read `assist/AGENT-GUIDE.md` before changing architecture or module ownership.

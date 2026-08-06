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

## Shared Dependencies

- `packages/framework`: backend infrastructure and public module contracts.
- `packages/ui`: React components, layouts, and workspace primitives.

Only repository-root `node_modules` and `dist` directories are permitted.

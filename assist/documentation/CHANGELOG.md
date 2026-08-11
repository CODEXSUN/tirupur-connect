# Changelog

Current version: 1.0.23
Release tag: v-1.0.23
Changelog label: v 1.0.23

## v-1.0.23

### [v 1.0.23] 2026-08-11 10:48 am - B2B foundation, catalog drill-down and media storage

#### Database Changes

- Database update: Yes (manual).
- Added module-owned migrations and repeatable seed data for Audit Log, Business
  Directory, Business Verification, product subcategories, and products.
- Added persisted business evidence and verification-decision records so the UI
  no longer relies on unsupported verification labels.
- Added category-to-subcategory and subcategory-to-product relationships, including
  product price ranges, without composing retired Trades modules.

#### App Codebase Changes

- Bumped workspace version to 1.0.23.
- Added independent API and web owners for Audit Log, Business Directory, Business
  Verification, product subcategories, and products, with repositories, services,
  routes, events, workers, and E2E coverage at their owning boundaries.
- Completed the category to subcategory to product drill-down, including separate
  list and upsert pages, card navigation, actions, and client data-entry flows.
- Moved catalog uploads to root-owned `storage/app/public/catalog` collections,
  exposed them through `/storage/catalog`, and bound persistent storage into local
  and Docker web runtimes without copying uploads into build output.
- Updated local and container startup so MariaDB remains authoritative, the outbox
  remains the durable queue, and Redis can be disabled for local development.
- Aligned `github:now`, version bumping, changelog parsing, and version validation
  with the reviewed CXApp release-helper pattern and retained interactive approval
  before pull, stage, commit, or push.
- Reworked the public marketplace, client portal navigation, supplier discovery,
  supplier profiles, enquiries, requirements, saved items, and development login
  bridges for the Tirupur Connect B2B workflow.

## v-1.0.22

### [v 1.0.22] 2026-08-01 11:38 am - Version update

#### Database Changes

- Database update: Yes.

#### App Codebase Changes

- Bumped repository version to 1.0.22.

## v-1.0.21

### [v 1.0.21] 2026-07-31 7:00 pm - Version update

#### Database Changes

- Database update: Yes.
- Consolidated generated `LEG-*` bank-account chains into their canonical accounts,
  preserving Deposit, Payment, ledger, and transfer links.

#### App Codebase Changes

- Bumped repository version to 1.0.21.
- Prevented linked Deposit and Payment bank labels from being re-imported as new
  legacy accounts during repeatable seeds, and normalized existing account links.

## v-1.0.20

### [v 1.0.20] 2026-07-31 6:04 pm - Version update

#### Database Changes

- Database update: Yes.

#### App Codebase Changes

- Bumped repository version to 1.0.20.
- Made Verify and Settle reversible, icon-only controls in the final list columns
  across Deposits, Payments, and Commissions, with immediate toggling and no confirmation popup.

## v-1.0.19

### [v 1.0.19] 2026-07-31 1:59 pm - Transaction identity and dependency refresh

#### Database Changes

- Database update: Yes.
- Made Deposit, Payment, and generated Commission names and references optional.
- Moved Deposit and Payment uniqueness from reference values to normalized TG codes,
  with migration guards for blank or duplicate persisted codes.
- Added in-place verification and settlement lifecycle columns for existing Deposit,
  Payment, and Commission records; existing rows default to not verified and not settled.

#### App Codebase Changes

- Bumped the repository and all Trades-owned workspace packages to 1.0.19.
- Updated Deposit, Payment, and Commission API and web behavior to handle optional
  names and references while retaining TG-code fallbacks in lists, messages, and ledger entries.
- Made Trades Overview the landing workspace for every authenticated user while
  preserving administrator access to Platform identity settings.
- Refreshed the Node, Fastify, React, UI, editor, and TypeScript tooling dependencies.
- Adapted the shared workspace editors to the TipTap 3 extension and content-update APIs.

## v-1.0.18

### [v 1.0.18] 2026-07-31 5:42 am - deploment rework

#### Database Changes

- Database update: No.

#### App Codebase Changes

- Bumped repository version to 1.0.18.

## v-1.0.17

### [v 1.0.17] 2026-07-30 11:22 pm - Trades conversion and CRUD stabilization

#### Database Changes

- Database update: Yes.
- Added and seeded the complete Trades permissions used by Bank Account, Deposit,
  Payment, ledger, reconciliation, and Commission lifecycle operations.
- Assigned the Trades business permissions to the local Platform roles.
- Verified the ordered Platform identity and Trades module migrations against
  `trades_db`.

#### App Codebase Changes

- Bumped repository version to 1.0.17.
- Corrected the Trades web client base URL to route requests through
  `/api/platform`.
- Removed the Frappe-dependent authentication path in favor of local Platform
  authentication and development auto-login.
- Stabilized the Vite React Refresh preamble used by the development loader.
- Verified create, list, read, update, activate, deactivate, settlement, statement,
  and force-delete behavior for Bank Accounts, Deposits, Payments, ledger entries,
  and Commissions.
- Confirmed that the CRUD verification removed its temporary records and restored
  the edited Commission variant.

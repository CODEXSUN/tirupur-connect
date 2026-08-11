# Data Strategy

Tirupur Connect uses one MariaDB database selected by `DB_NAME`.

Platform owns `users`, `roles`, `permissions`, `user_roles`, and `role_permissions`. Sourcing owns
`b2b_sourcing_requirements` and its transactional `b2b_queue_outbox`. `schema_migrations` records
lifecycle keys.

Business Directory owns organization, membership, profile, facility, and capability tables.
Business Verification owns verification application, evidence, and decision tables. Each owner
writes its domain events to `b2b_queue_outbox` in the same transaction as its aggregate change.

MariaDB is the durable queue baseline. Redis is optional and can provide delivery acceleration or
cache data. The application must start and preserve all business behavior when Redis is disabled.

Historical Trades migration keys remain in `schema_migrations`. The runtime does not register or
seed retired Trades modules.

Application media is stored outside source and build output under the repository-root
`storage/app` tree. Public media belongs under `storage/app/public/<owner>/<collection>` and private
media belongs under `storage/app/private/<owner>`. Local web development exposes the public root
through `src/platform/web/public/storage`; startup maintains this as a junction on Windows and a
symbolic link on Unix. Docker mounts the same persistent public root at `/storage` in the web
container. Runtime media must never be copied into the production image.

Authentication uses local password hashes and persisted role assignments. Database names and
endpoints come only from `.env`. Destructive reset requires `TRADES_DB_RESET_CONFIRM=DROP_DATABASE`
and production reset additionally requires `TRADES_ALLOW_PRODUCTION_DB_RESET=1`.

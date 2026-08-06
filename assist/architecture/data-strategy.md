# Data Strategy

Tirupur Connect uses one MariaDB database selected by `DB_NAME`.

Platform owns `users`, `roles`, `permissions`, `user_roles`, and `role_permissions`. Sourcing owns
`b2b_sourcing_requirements` and its transactional `b2b_queue_outbox`. `schema_migrations` records
lifecycle keys.

Authentication uses local password hashes and persisted role assignments. Database names and
endpoints come only from `.env`. Destructive reset requires `TRADES_DB_RESET_CONFIRM=DROP_DATABASE`
and production reset additionally requires `TRADES_ALLOW_PRODUCTION_DB_RESET=1`.

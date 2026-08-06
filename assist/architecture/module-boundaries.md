# Module Boundaries

The API composition root registers Platform identity modules followed by Tirupur Connect B2B
modules. It owns ordering and dependency injection only. The web desks compose public discovery,
client, back-office, and super-admin projections.

The `b2b.sourcing-requirement` module is the first DDD marketplace vertical slice. Its domain,
application, infrastructure, HTTP, migration, audit, and outbox responsibilities remain inside the
module. Follow `b2b-bounded-contexts.md` when adding Directory, Discovery, Leads, Conversation,
Order Collaboration, Events, or Trust and Safety.

Each backend leaf owns routes, application services, domain rules, repositories, migrations, seeds,
queue events, and types. Each frontend
leaf owns its workspace, form, list, services, hooks, schemas, and types. The Tirupur Connect desk
composes marketplace leaves and Platform administration.

External sales and identity integrations are outside this repository.

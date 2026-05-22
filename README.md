# Removing `default` on a `boolean` column produces no schema diff (Postgres)

## Repro

```bash
# in terminal 2
docker compose up -d

# in terminal 2
npm install
```

Then run these commands in terminal 2:

1. generate the initial migration and snapshot:

   ```
   npx mikro-orm migration:create --initial
   ```

   This writes `src/migrations/Migration<timestamp>.ts` and
   `src/migrations/.snapshot-postgres.json` (column `flag` is
   `boolean not null default true`).

2. Edit [`src/entity.ts`](src/entity.ts) and delete `default: true` from the
   `@Property` decorator on `flag`.

3. Try to generate a follow-up migration:

   ```
   npx mikro-orm migration:create
   ```

   Expected: a migration with `alter table "row" alter column "flag" drop default`.
   Actual: `No changes required, schema is up-to-date`.


import { Migrator } from "@mikro-orm/migrations";
import { defineConfig } from "@mikro-orm/postgresql";

import { Row } from "./entity.ts";

export default defineConfig({
  dbName: "postgres",
  host: "localhost",
  port: 1001,
  user: "postgres",
  password: "password",
  entities: [Row],
  extensions: [Migrator],
  migrations: {
    path: "src/migrations",
    snapshot: true,
    snapshotName: ".snapshot-postgres",
  },
});

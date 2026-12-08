import { Mastra } from "@mastra/core";
import { agent } from "./agents/agent";
import { LibSQLStore } from "@mastra/libsql";

export const mastra = new Mastra({
  agents: { agent },
  storage: new LibSQLStore({
    id: 'excelsior-storage',
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_DB_AUTH_TOKEN!
  })
})
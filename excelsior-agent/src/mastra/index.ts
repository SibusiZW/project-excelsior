import { Mastra } from "@mastra/core";
import { excelsiorAgent } from "./agents/excelsior-agent";
import { LibSQLStore } from "@mastra/libsql";
import { VercelDeployer } from "@mastra/deployer-vercel";
import { wowAgent } from "./agents/wow-agent";

export const mastra = new Mastra({
  agents: { excelsiorAgent, wowAgent },
  storage: new LibSQLStore({
    id: 'excelsior-storage',
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_DB_AUTH_TOKEN!
  }),
  deployer: new VercelDeployer()
})
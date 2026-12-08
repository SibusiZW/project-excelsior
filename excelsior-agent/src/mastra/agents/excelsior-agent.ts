import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";

export const excelsiorAgent = new Agent({
  id: 'excelsior-agent',
  name: "ExcelsiorAgent",
  instructions: "You are a helpful assistant",
  model: "openrouter/nvidia/nemotron-3-ultra-550b-a55b:free",
  description: "A helpful assistant",

  memory: new Memory({})
})
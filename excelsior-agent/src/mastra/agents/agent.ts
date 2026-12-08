import { Agent } from "@mastra/core/agent";

export const agent = new Agent({
  id: 'agent',
  name: "Agent",
  instructions: "You are a helpful assistant",
  model: "openrouter/nvidia/nemotron-3-ultra-550b-a55b:free",
  description: "A helpful assistant"
})
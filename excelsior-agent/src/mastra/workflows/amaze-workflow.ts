import { createStep, createWorkflow } from "@mastra/core/workflows";
import z from "zod";
import { wowAgent } from "../agents/wow-agent";

const intro = z.object({
    signal: z.number()
});

const outro = z.object({
    text: z.string()
});

const generatePrompt = createStep({
    id: "generate-prompt",
    description: "Generates random prompt for users with no idea",
    inputSchema: intro,
    outputSchema: outro,
    execute: async ({ inputData }) => {
        if (inputData.signal) {
            const response = await wowAgent.generate("generate a random prompt");
            return {
                text: response.text
            }
        } else {
            return {
                text: "Error............"
            }
        }
    }
});

export const amazeWorkflow = createWorkflow({
    id: 'amaze-workflow',
    description: "A workflow that generates a random prompt",

    inputSchema: intro,
    outputSchema: outro
})
    .then(generatePrompt)
    .commit();
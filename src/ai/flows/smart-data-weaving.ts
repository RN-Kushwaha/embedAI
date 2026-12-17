'use server';

/**
 * @fileOverview An AI agent that intelligently weaves in relevant data from the system into LLM prompts.
 *
 * - smartDataWeaving - A function that handles the process of incorporating external data into prompts.
 * - SmartDataWeavingInput - The input type for the smartDataWeaving function.
 * - SmartDataWeavingOutput - The return type for the smartDataWeaving function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartDataWeavingInputSchema = z.object({
  userQuery: z.string().describe('The user query to be answered.'),
});
export type SmartDataWeavingInput = z.infer<typeof SmartDataWeavingInputSchema>;

const SmartDataWeavingOutputSchema = z.object({
  response: z.string().describe('The response to the user query, incorporating relevant data.'),
});
export type SmartDataWeavingOutput = z.infer<typeof SmartDataWeavingOutputSchema>;

// Example tool to fetch relevant data (replace with actual implementation)
const fetchDataTool = ai.defineTool({
  name: 'fetchRelevantData',
  description: 'Fetches relevant data based on the user query.',
  inputSchema: z.object({
    query: z.string().describe('The user query to fetch data for.'),
  }),
  outputSchema: z.string().describe('The relevant data fetched from the system.'),
}, async (input) => {
  // Replace this with actual data fetching logic
  console.log(`Fetching data for query: ${input.query}`);
  return `Relevant data for ${input.query}: [Example Data]`;
});

const smartDataWeavingPrompt = ai.definePrompt({
  name: 'smartDataWeavingPrompt',
  input: {schema: SmartDataWeavingInputSchema},
  output: {schema: SmartDataWeavingOutputSchema},
  tools: [fetchDataTool],
  prompt: `You are a chatbot that answers user queries by weaving in relevant data.

  When answering the query, use the available tools to fetch relevant data.

  User Query: {{{userQuery}}}
  `,
});

const smartDataWeavingFlow = ai.defineFlow({
  name: 'smartDataWeavingFlow',
  inputSchema: SmartDataWeavingInputSchema,
  outputSchema: SmartDataWeavingOutputSchema,
}, async (input) => {
  const {output} = await smartDataWeavingPrompt(input);
  return output!;
});

export async function smartDataWeaving(input: SmartDataWeavingInput): Promise<SmartDataWeavingOutput> {
  return smartDataWeavingFlow(input);
}

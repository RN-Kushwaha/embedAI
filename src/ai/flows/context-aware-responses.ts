'use server';

/**
 * @fileOverview An AI agent that provides relevant and contextual responses to user queries.
 *
 * - getContextAwareResponse - A function that returns a context-aware response to a user query.
 * - ContextAwareResponseInput - The input type for the getContextAwareResponse function.
 * - ContextAwareResponseOutput - The return type for the getContextAwareResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextAwareResponseInputSchema = z.object({
  query: z.string().describe('The user query.'),
  context: z.string().optional().describe('The conversation context.'),
});
export type ContextAwareResponseInput = z.infer<typeof ContextAwareResponseInputSchema>;

const ContextAwareResponseOutputSchema = z.object({
  response: z.string().describe('The AI response to the query.'),
});
export type ContextAwareResponseOutput = z.infer<typeof ContextAwareResponseOutputSchema>;

export async function getContextAwareResponse(input: ContextAwareResponseInput): Promise<ContextAwareResponseOutput> {
  return contextAwareResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextAwareResponsePrompt',
  input: {schema: ContextAwareResponseInputSchema},
  output: {schema: ContextAwareResponseOutputSchema},
  prompt: `You are a helpful AI assistant. Respond to the user query based on the context.

Context: {{{context}}}

Query: {{{query}}}

Response:`,
});

const contextAwareResponseFlow = ai.defineFlow(
  {
    name: 'contextAwareResponseFlow',
    inputSchema: ContextAwareResponseInputSchema,
    outputSchema: ContextAwareResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

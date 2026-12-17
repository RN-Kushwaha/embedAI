'use server';

/**
 * @fileOverview Allows customization of the AI's initial prompt.
 *
 * - customizeInitialPrompt - A function that allows customization of the AI's initial prompt.
 * - CustomizeInitialPromptInput - The input type for the customizeInitialPrompt function.
 * - CustomizeInitialPromptOutput - The return type for the customizeInitialPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeInitialPromptInputSchema = z.object({
  initialPrompt: z
    .string()
    .describe('The customized initial prompt for the AI chatbot.'),
});

export type CustomizeInitialPromptInput = z.infer<
  typeof CustomizeInitialPromptInputSchema
>;

const CustomizeInitialPromptOutputSchema = z.object({
  response: z
    .string()
    .describe('The AI chatbot response based on the customized initial prompt.'),
});

export type CustomizeInitialPromptOutput = z.infer<
  typeof CustomizeInitialPromptOutputSchema
>;

export async function customizeInitialPrompt(
  input: CustomizeInitialPromptInput
): Promise<CustomizeInitialPromptOutput> {
  return customizeInitialPromptFlow(input);
}

const initialPrompt = ai.definePrompt({
  name: 'initialPrompt',
  input: {schema: CustomizeInitialPromptInputSchema},
  output: {schema: CustomizeInitialPromptOutputSchema},
  prompt: `{{initialPrompt}}`,
});

const customizeInitialPromptFlow = ai.defineFlow(
  {
    name: 'customizeInitialPromptFlow',
    inputSchema: CustomizeInitialPromptInputSchema,
    outputSchema: CustomizeInitialPromptOutputSchema,
  },
  async input => {
    const {output} = await initialPrompt(input);
    return output!;
  }
);

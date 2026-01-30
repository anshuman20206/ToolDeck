'use server';
/**
 * @fileOverview A prompt optimizer AI agent.
 *
 * - optimizePrompt - A function that rewrites a prompt to be more effective.
 * - OptimizePromptInput - The input type for the optimizePrompt function.
 * - OptimizePromptOutput - The return type for the optimizePromptOutput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizePromptInputSchema = z.object({
  prompt: z.string().describe('A basic or poorly written prompt.'),
});
export type OptimizePromptInput = z.infer<typeof OptimizePromptInputSchema>;

const OptimizePromptOutputSchema = z.object({
  optimizedPrompt: z.string().describe('The rewritten, more specific and useful prompt.'),
});
export type OptimizePromptOutput = z.infer<typeof OptimizePromptOutputSchema>;

export async function optimizePrompt(input: OptimizePromptInput): Promise<OptimizePromptOutput> {
  return optimizePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizePromptPrompt',
  input: {schema: OptimizePromptInputSchema},
  output: {schema: OptimizePromptOutputSchema},
  prompt: `You are a prompt engineering expert. A user has entered a basic or poorly written prompt meant for an AI tool like Gemini or ChatGPT.
Your job is to rewrite the prompt to make it more specific, useful, and complete. Add any missing context that makes it clearer for the AI. Format it for clean reuse in a developer environment.

Return a JSON object with a single field 'optimizedPrompt'.

Original Prompt:
---
{{{prompt}}}
---`,
});

const optimizePromptFlow = ai.defineFlow(
  {
    name: 'optimizePromptFlow',
    inputSchema: OptimizePromptInputSchema,
    outputSchema: OptimizePromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

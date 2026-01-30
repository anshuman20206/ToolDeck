'use server';

/**
 * @fileOverview A regex generator AI agent.
 *
 * - generateRegex - A function that handles the regex generation process.
 * - GenerateRegexInput - The input type for the generateRegex function.
 * - GenerateRegexOutput - The return type for the generateRegex function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRegexInputSchema = z.object({
  description: z.string().describe('A plain English description of the text pattern to match.'),
});
export type GenerateRegexInput = z.infer<typeof GenerateRegexInputSchema>;

const GenerateRegexOutputSchema = z.object({
  regex: z.string().describe('The regular expression that matches the described text pattern.'),
  explanation: z.string().describe('A short explanation of what the regex does.'),
});
export type GenerateRegexOutput = z.infer<typeof GenerateRegexOutputSchema>;

export async function generateRegex(input: GenerateRegexInput): Promise<GenerateRegexOutput> {
  return generateRegexFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRegexPrompt',
  input: {schema: GenerateRegexInputSchema},
  output: {schema: GenerateRegexOutputSchema},
  prompt: `You are an expert regular expression generator. You will take a plain English description of a text pattern and generate a regular expression that matches it, along with a short explanation. The regular expression should be as concise and efficient as possible.

Your response MUST be a JSON object with two fields: 'regex' and 'explanation'.

Description: {{{description}}}`,
});

const generateRegexFlow = ai.defineFlow(
  {
    name: 'generateRegexFlow',
    inputSchema: GenerateRegexInputSchema,
    outputSchema: GenerateRegexOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

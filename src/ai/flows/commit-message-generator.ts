'use server';
/**
 * @fileOverview A commit message generator AI agent.
 *
 * - generateCommitMessage - A function that generates a commit message from a code diff.
 * - GenerateCommitMessageInput - The input type for the generateCommitMessage function.
 * - GenerateCommitMessageOutput - The return type for the generateCommitMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCommitMessageInputSchema = z.object({
  description: z.string().describe("A short description of the changes."),
  diff: z.string().describe('A git code diff or modified code snippet.').optional(),
  style: z.enum(["Conventional Commits", "Descriptive Natural Language"]).describe("The desired commit message style.")
});
export type GenerateCommitMessageInput = z.infer<typeof GenerateCommitMessageInputSchema>;

const GenerateCommitMessageOutputSchema = z.object({
  commitMessage: z.string().describe('The generated git commit message.'),
});
export type GenerateCommitMessageOutput = z.infer<typeof GenerateCommitMessageOutputSchema>;

export async function generateCommitMessage(input: GenerateCommitMessageInput): Promise<GenerateCommitMessageOutput> {
  return generateCommitMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCommitMessagePrompt',
  input: {schema: GenerateCommitMessageInputSchema},
  output: {schema: GenerateCommitMessageOutputSchema},
  prompt: `You are an expert commit message generator. A developer has provided a description of their changes and an optional code diff.
Your job is to return a JSON object with a single 'commitMessage' field.

Follow the requested style: {{{style}}}.
The user's description of the changes is: "{{{description}}}"

{{#if diff}}
Here is the code diff for additional context:
\`\`\`
{{{diff}}}
\`\`\`
{{/if}}

Generate a clear and concise Git commit message based on the provided information.`,
});

const generateCommitMessageFlow = ai.defineFlow(
  {
    name: 'generateCommitMessageFlow',
    inputSchema: GenerateCommitMessageInputSchema,
    outputSchema: GenerateCommitMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

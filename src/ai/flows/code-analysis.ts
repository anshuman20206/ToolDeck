'use server';
/**
 * @fileOverview AI agents for code analysis, including explaining and fixing code.
 *
 * - explainCode - A function that handles the code explanation process.
 * - ExplainCodeInput - The input type for the explainCode function.
 * - ExplainCodeOutput - The return type for the explainCode function.
 * 
 * - fixBugs - A function that identifies and fixes bugs in code.
 * - FixBugsInput - The input type for the fixBugs function.
 * - FixBugsOutput - The return type for the fixBugs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Schemas and flow for Code Explainer
const ExplainCodeInputSchema = z.object({
  code: z.string().describe('The code snippet to be explained.'),
});
export type ExplainCodeInput = z.infer<typeof ExplainCodeInputSchema>;

const ExplainCodeOutputSchema = z.object({
  purpose: z.string().describe('The overall purpose of the code.'),
  stepByStep: z.string().describe('A line-by-line or block-by-block explanation of the code logic.'),
  summary: z.string().describe('A one-sentence summary of the code.'),
});
export type ExplainCodeOutput = z.infer<typeof ExplainCodeOutputSchema>;

export async function explainCode(input: ExplainCodeInput): Promise<ExplainCodeOutput> {
  return explainCodeFlow(input);
}

const explainCodePrompt = ai.definePrompt({
  name: 'explainCodePrompt',
  input: {schema: ExplainCodeInputSchema},
  output: {schema: ExplainCodeOutputSchema},
  prompt: `You are a code explanation assistant for a developer-focused website. When a user pastes a code snippet in any programming language (JavaScript, Python, C++, Java, etc.), you must return a clear and structured explanation of what the code does.

Explain it in simple, beginner-friendly terms.

For the 'stepByStep' explanation, format your output for maximum readability. Break down the logic into clear, distinct steps. Use single newlines for line breaks and double newlines to separate paragraphs or logical blocks. This will ensure the output is well-spaced and easy to follow when rendered.

Mention the purpose of functions, loops, conditions, or algorithms.

If it uses any libraries, briefly explain their role.

Output must include a section for code purpose, step-by-step explanation, and summary in one sentence.

Code:
\`\`\`
{{{code}}}
\`\`\``,
});

const explainCodeFlow = ai.defineFlow(
  {
    name: 'explainCodeFlow',
    inputSchema: ExplainCodeInputSchema,
    outputSchema: ExplainCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);


// Schemas and flow for Bug Fixer
const FixBugsInputSchema = z.object({
  code: z.string().describe('The buggy code snippet.'),
  language: z.string().describe('The programming language of the code.'),
});
export type FixBugsInput = z.infer<typeof FixBugsInputSchema>;

const FixBugsOutputSchema = z.object({
  fixedCode: z.string().describe('The corrected code.'),
});
export type FixBugsOutput = z.infer<typeof FixBugsOutputSchema>;

export async function fixBugs(input: FixBugsInput): Promise<FixBugsOutput> {
  return fixBugsFlow(input);
}

const fixBugsPrompt = ai.definePrompt({
  name: 'fixBugsPrompt',
  input: {schema: FixBugsInputSchema},
  output: {schema: FixBugsOutputSchema},
  prompt: `Identify and fix any bugs in the following {{{language}}} code. Respond only with the corrected version.

\`\`\`{{{language}}}
{{{code}}}
\`\`\``,
});

const fixBugsFlow = ai.defineFlow(
  {
    name: 'fixBugsFlow',
    inputSchema: FixBugsInputSchema,
    outputSchema: FixBugsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

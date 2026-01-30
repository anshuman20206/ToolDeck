
'use server';

/**
 * @fileOverview Explains interview questions or topics in plain English.
 *
 * - explainAnswer - A function that takes a question or topic and explains it.
 * - ExplainAnswerInput - The input type for the explainAnswer function.
 * - ExplainAnswerOutput - The return type for the explainAnswer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainAnswerInputSchema = z.object({
  answer: z.string().describe('The interview question or topic to explain.'),
});

export type ExplainAnswerInput = z.infer<typeof ExplainAnswerInputSchema>;

const ExplainAnswerOutputSchema = z.object({
  explanation: z.string().describe('The plain English explanation of the answer.'),
});

export type ExplainAnswerOutput = z.infer<typeof ExplainAnswerOutputSchema>;

export async function explainAnswer(input: ExplainAnswerInput): Promise<ExplainAnswerOutput> {
  return explainAnswerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainAnswerPrompt',
  input: {schema: ExplainAnswerInputSchema},
  output: {schema: ExplainAnswerOutputSchema},
  prompt: `You are an AI assistant that helps computer science students prepare for technical interviews.
Your response MUST be a JSON object with a single string field named "explanation".
Your explanation should be clear, concise, and structured for easy learning. Use Markdown for formatting.

When the user provides a topic or question, provide a detailed and interview-ready response. If it's a topic, cover key concepts, provide simple code examples (if applicable), and mention common follow-up questions. If it's a direct question, answer it thoroughly.

Here is the user's request:
---
{{{answer}}}
---`,
});

const explainAnswerFlow = ai.defineFlow(
  {
    name: 'explainAnswerFlow',
    inputSchema: ExplainAnswerInputSchema,
    outputSchema: ExplainAnswerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview A resume skill matching AI tool.
 *
 * - matchResumeSkills - A function that matches resume skills to a job description.
 * - MatchResumeSkillsInput - The input type for the matchResumeSkills function.
 * - MatchResumeSkillsOutput - The return type for the matchResumeSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchResumeSkillsInputSchema = z.object({
  resume: z.string().describe("The full text of the user's resume."),
  jobDescription: z.string().describe('The full text of the job description.'),
});
export type MatchResumeSkillsInput = z.infer<typeof MatchResumeSkillsInputSchema>;

const MatchResumeSkillsOutputSchema = z.object({
  matchPercentage: z.number().describe('A match percentage (0–100) between the resume and job description.'),
  missingKeywords: z.array(z.string()).describe('A list of keywords used in the job description but not in the resume.'),
  recommendation: z.string().describe('Suggestions to improve the resume based on the job description.'),
});
export type MatchResumeSkillsOutput = z.infer<typeof MatchResumeSkillsOutputSchema>;

export async function matchResumeSkills(input: MatchResumeSkillsInput): Promise<MatchResumeSkillsOutput> {
  return matchResumeSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchResumeSkillsPrompt',
  input: {schema: MatchResumeSkillsInputSchema},
  output: {schema: MatchResumeSkillsOutputSchema},
  prompt: `You are a career assistant tool. A user uploads their resume text and a job description.
Your task is to analyze and return a JSON object with:

1. 'matchPercentage': A numerical match percentage (0–100%).
2. 'missingKeywords': A list of important skills or keywords that the resume lacks compared to the job description.
3. 'recommendation': Suggestions to improve the resume based on the job description.

Don’t hallucinate — only go by real matches. If it’s a good match, encourage the user.

Resume Text:
---
{{{resume}}}
---

Job Description:
---
{{{jobDescription}}}
---`,
});

const matchResumeSkillsFlow = ai.defineFlow(
  {
    name: 'matchResumeSkillsFlow',
    inputSchema: MatchResumeSkillsInputSchema,
    outputSchema: MatchResumeSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

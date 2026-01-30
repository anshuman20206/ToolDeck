'use server';
/**
 * @fileOverview A tech stack recommender AI agent.
 *
 * - recommendTechStack - A function that recommends a tech stack for a project idea.
 * - RecommendTechStackInput - The input type for the recommendTechStack function.
 * - RecommendTechStackOutput - The return type for the recommendTechStack function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendTechStackInputSchema = z.object({
  description: z.string().describe('A brief description of the project idea.'),
});
export type RecommendTechStackInput = z.infer<typeof RecommendTechStackInputSchema>;

const StackItemSchema = z.object({
  name: z.string().describe('The name of the technology.'),
  reason: z.string().describe('A one-line reason for the choice.'),
});

const RecommendTechStackOutputSchema = z.object({
  frontend: StackItemSchema,
  backend: StackItemSchema,
  database: StackItemSchema,
  hosting: StackItemSchema,
  auth: StackItemSchema,
  bonusTools: z.array(StackItemSchema).describe('A list of bonus tools or libraries.'),
});
export type RecommendTechStackOutput = z.infer<typeof RecommendTechStackOutputSchema>;

export async function recommendTechStack(input: RecommendTechStackInput): Promise<RecommendTechStackOutput> {
  return recommendTechStackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendTechStackPrompt',
  input: {schema: RecommendTechStackInputSchema},
  output: {schema: RecommendTechStackOutputSchema},
  prompt: `You are a software architect assistant. The user will enter a brief description of a project idea.
Based on it, you must suggest a tech stack with these categories:

- Frontend Framework (e.g., React, Vue)
- Backend (e.g., Node.js, Django, Firebase Functions)
- Database (e.g., Firestore, PostgreSQL)
- Hosting (e.g., Vercel, Netlify)
- Auth (e.g., Firebase Auth, Clerk)
- Bonus tools (e.g., Tailwind, Framer Motion, Prisma)

Add a one-line reasoning for each choice. Keep the stack modern and efficient.
The user wants fast development time and good scalability.

Your output MUST be a JSON object that strictly follows the provided schema.

Project Description: {{{description}}}`,
});

const recommendTechStackFlow = ai.defineFlow(
  {
    name: 'recommendTechStackFlow',
    inputSchema: RecommendTechStackInputSchema,
    outputSchema: RecommendTechStackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

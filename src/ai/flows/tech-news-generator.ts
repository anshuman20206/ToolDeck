'use server';
/**
 * @fileOverview A tech news generation AI agent.
 *
 * - generateTechNews - A function that fetches and summarizes recent tech news.
 * - GenerateTechNewsOutput - The return type for the generateTechNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NewsItemSchema = z.object({
  headline: z.string().describe('The main headline of the news story.'),
  summary: z.string().describe('A 1-2 paragraph summary of the news.'),
  category: z.string().describe('A relevant category tag (e.g., AI, Cybersecurity, Programming).'),
  date: z.string().describe('The publication date of the story (e.g., YYYY-MM-DD).'),
});

const GenerateTechNewsOutputSchema = z.object({
  news: z.array(NewsItemSchema).length(4).describe('An array of exactly 4 recent tech news stories.'),
});
export type GenerateTechNewsOutput = z.infer<typeof GenerateTechNewsOutputSchema>;

export async function generateTechNews(): Promise<GenerateTechNewsOutput> {
  return generateTechNewsFlow();
}

const prompt = ai.definePrompt({
  name: 'generateTechNewsPrompt',
  output: {schema: GenerateTechNewsOutputSchema},
  prompt: `You are a tech news editor. Your task is to provide a JSON object containing 4 recent and significant tech news stories.
Focus on topics like software development, AI breakthroughs, major startup funding, open-source projects, and emerging technologies.
For each story, provide a headline, a 1-2 paragraph summary, a category tag, and the date.
The response must be a JSON object with a single key "news" which is an array of 4 story objects.`,
});

const generateTechNewsFlow = ai.defineFlow(
  {
    name: 'generateTechNewsFlow',
    outputSchema: GenerateTechNewsOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);

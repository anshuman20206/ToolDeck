'use server';
/**
 * @fileOverview Summarizes PDF slides into concise notes.
 *
 * - summarizePdfSlides - A function that handles the summarization process.
 * - SummarizePdfSlidesInput - The input type for the summarizePdfSlides function.
 * - SummarizePdfSlidesOutput - The return type for the summarizePdfSlides function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePdfSlidesInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      'The PDF file content as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type SummarizePdfSlidesInput = z.infer<typeof SummarizePdfSlidesInputSchema>;

const SummarizePdfSlidesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the PDF slides.'),
});
export type SummarizePdfSlidesOutput = z.infer<typeof SummarizePdfSlidesOutputSchema>;

export async function summarizePdfSlides(input: SummarizePdfSlidesInput): Promise<SummarizePdfSlidesOutput> {
  return summarizePdfSlidesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePdfSlidesPrompt',
  input: {schema: SummarizePdfSlidesInputSchema},
  output: {schema: SummarizePdfSlidesOutputSchema},
  prompt: `You are an expert summarizer, skilled at condensing information from PDF slides into concise and informative notes.

  Please summarize the content of the following PDF slides into bite-sized notes that are easy to understand and remember. Aim for a summary that captures the key points and main ideas presented in the slides.

  PDF Slides: {{media url=pdfDataUri}}`,
});

const summarizePdfSlidesFlow = ai.defineFlow(
  {
    name: 'summarizePdfSlidesFlow',
    inputSchema: SummarizePdfSlidesInputSchema,
    outputSchema: SummarizePdfSlidesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI agent for summarizing and refining raw testimonials into concise success stories.
 *
 * - summarizeTestimonial - A function that handles the testimonial summarization process.
 * - AdminTestimonialSummarizerInput - The input type for the summarizeTestimonial function.
 * - AdminTestimonialSummarizerOutput - The return type for the summarizeTestimonial function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminTestimonialSummarizerInputSchema = z.object({
  rawTestimonial: z
    .string()
    .describe(
      'The raw student testimonial or parent review text that needs to be summarized and refined.'
    ),
});
export type AdminTestimonialSummarizerInput = z.infer<
  typeof AdminTestimonialSummarizerInputSchema
>;

const AdminTestimonialSummarizerOutputSchema = z.object({
  summarizedStory: z
    .string()
    .describe(
      'A concise, impactful, and compelling success story refined from the raw testimonial, suitable for website display.'
    ),
});
export type AdminTestimonialSummarizerOutput = z.infer<
  typeof AdminTestimonialSummarizerOutputSchema
>;

export async function summarizeTestimonial(
  input: AdminTestimonialSummarizerInput
): Promise<AdminTestimonialSummarizerOutput> {
  return adminTestimonialSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminTestimonialSummarizerPrompt',
  input: {schema: AdminTestimonialSummarizerInputSchema},
  output: {schema: AdminTestimonialSummarizerOutputSchema},
  prompt: `You are an expert content editor and marketer for 'THE FORCES ACADEMY'.
Your task is to take raw student testimonials or parent reviews and transform them into concise, impactful success stories.
The goal is to create compelling social proof for the academy's website, inspiring prospective students and building trust with parents.

Ensure the summarized story highlights key achievements, positive experiences, and the overall benefit of the academy's programs.
The tone should be motivational, disciplined, professional, and trustworthy.
Keep the output to a maximum of 100 words.

Raw Testimonial:
"""{{{rawTestimonial}}}"""

Refined Success Story:`,
});

const adminTestimonialSummarizerFlow = ai.defineFlow(
  {
    name: 'adminTestimonialSummarizerFlow',
    inputSchema: AdminTestimonialSummarizerInputSchema,
    outputSchema: AdminTestimonialSummarizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

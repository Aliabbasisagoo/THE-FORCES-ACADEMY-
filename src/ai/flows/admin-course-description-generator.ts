'use server';
/**
 * @fileOverview An AI tool for administrators to generate concise and compelling course descriptions.
 *
 * - adminCourseDescriptionGenerator - A function that handles the generation of course descriptions.
 * - AdminCourseDescriptionGeneratorInput - The input type for the adminCourseDescriptionGenerator function.
 * - AdminCourseDescriptionGeneratorOutput - The return type for the adminCourseDescriptionGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminCourseDescriptionGeneratorInputSchema = z.object({
  title: z.string().describe('The title of the course.'),
  keyFeatures: z
    .array(z.string())
    .describe('A list of key features or highlights of the course.'),
});
export type AdminCourseDescriptionGeneratorInput = z.infer<
  typeof AdminCourseDescriptionGeneratorInputSchema
>;

const AdminCourseDescriptionGeneratorOutputSchema = z.object({
  description: z.string().describe('A concise and compelling course description.'),
});
export type AdminCourseDescriptionGeneratorOutput = z.infer<
  typeof AdminCourseDescriptionGeneratorOutputSchema
>;

export async function adminCourseDescriptionGenerator(
  input: AdminCourseDescriptionGeneratorInput
): Promise<AdminCourseDescriptionGeneratorOutput> {
  return adminCourseDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminCourseDescriptionGeneratorPrompt',
  input: {schema: AdminCourseDescriptionGeneratorInputSchema},
  output: {schema: AdminCourseDescriptionGeneratorOutputSchema},
  prompt: `As an expert copywriter for a military academy, generate a concise and compelling course description based on the provided title and key features.

The description should be professional, disciplined, motivational, and trustworthy. It is specifically for students preparing to join the Pakistan Armed Forces.

Course Title: {{{title}}}
Key Features: 
{{#each keyFeatures}}
- {{{this}}}
{{/each}}`,
});

const adminCourseDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'adminCourseDescriptionGeneratorFlow',
    inputSchema: AdminCourseDescriptionGeneratorInputSchema,
    outputSchema: AdminCourseDescriptionGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

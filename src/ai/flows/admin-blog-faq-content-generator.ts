'use server';
/**
 * @fileOverview An AI agent that helps administrators draft high-quality content for blog posts, ISSB tips, and FAQ answers.
 *
 * - generateAdminContent - A function that handles the content generation process.
 * - AdminContentGeneratorInput - The input type for the generateAdminContent function.
 * - AdminContentGeneratorOutput - The return type for the generateAdminContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AdminContentGeneratorInputSchema = z.object({
  contentType: z
    .enum(['blogPost', 'issbTip', 'faqAnswer'])
    .describe('The type of content to generate: blogPost, issbTip, or faqAnswer.'),
  topic: z.string().describe('The main subject or question for the content.'),
  keywords: z
    .array(z.string())
    .optional()
    .describe('Optional: Additional keywords to include in the content.'),
  existingContent: z
    .string()
    .optional()
    .describe('Optional: Existing content to rephrase or improve.'),
});
export type AdminContentGeneratorInput = z.infer<
  typeof AdminContentGeneratorInputSchema
>;

const AdminContentGeneratorOutputSchema = z.object({
  generatedContent: z.string().describe('The high-quality, generated content.'),
});
export type AdminContentGeneratorOutput = z.infer<
  typeof AdminContentGeneratorOutputSchema
>;

export async function generateAdminContent(
  input: AdminContentGeneratorInput
): Promise<AdminContentGeneratorOutput> {
  return adminContentGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminContentGeneratorPrompt',
  input: { schema: AdminContentGeneratorInputSchema },
  output: { schema: AdminContentGeneratorOutputSchema },
  prompt: `
{{#eq contentType "blogPost"}}
You are a professional content writer for an armed forces academy. Generate a high-quality, motivational blog post about '{{{topic}}}'.
{{#if keywords}}
Incorporate these keywords: {{#each keywords}} "{{this}}"{{/each}}.
{{/if}}
Make sure it inspires students to join the Pakistan Armed Forces and builds trust with parents.
{{#if existingContent}}
Here is some existing content to rephrase or improve: "{{{existingContent}}}"
{{/if}}
{{/eq}}

{{#eq contentType "issbTip"}}
You are an expert on ISSB preparation for the Pakistan Armed Forces. Generate a structured and actionable ISSB tip about '{{{topic}}}'.
{{#if keywords}}
Incorporate these keywords: {{#each keywords}} "{{this}}"{{/each}}.
{{/if}}
Provide clear guidance for students.
{{#if existingContent}}
Here is some existing content to rephrase or improve: "{{{existingContent}}}"
{{/if}}
{{/eq}}

{{#eq contentType "faqAnswer"}}
You are an expert providing clear and concise answers for an armed forces academy FAQ section. Provide a structured and informative answer to the FAQ question about '{{{topic}}}'.
{{#if keywords}}
Incorporate these keywords: {{#each keywords}} "{{this}}"{{/each}}.
{{/if}}
Ensure the answer is trustworthy and easy to understand for students and parents.
{{#if existingContent}}
Here is some existing content to rephrase or improve: "{{{existingContent}}}"
{{/if}}
{{/eq}}
`,
});

const adminContentGeneratorFlow = ai.defineFlow(
  {
    name: 'adminContentGeneratorFlow',
    inputSchema: AdminContentGeneratorInputSchema,
    outputSchema: AdminContentGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

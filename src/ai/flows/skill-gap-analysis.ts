'use server';

/**
 * @fileOverview Generates a skill gap analysis for a given career path based on user skills.
 *
 * - skillGapAnalysis - A function that generates the skill gap analysis.
 * - SkillGapAnalysisInput - The input type for the skillGapAnalysis function.
 * - SkillGapAnalysisOutput - The return type for the skillGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  careerTitle: z.string().describe('The title of the career.'),
  userSkills: z.array(z.string()).describe('The skills the user possesses.'),
  requiredSkills: z.array(z.string()).describe('The skills required for the career.'),
});

export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapAnalysisOutputSchema = z.object({
  skillsYouHave: z.array(z.string()).describe('Skills the user already has that are relevant to the career.'),
  skillsToDevelop: z.array(z.string()).describe('Skills the user needs to develop to succeed in the career.'),
});

export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

export async function skillGapAnalysis(input: SkillGapAnalysisInput): Promise<SkillGapAnalysisOutput> {
  return skillGapAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  prompt: `You are an expert career advisor. Given the career "{{careerTitle}}", the user's current skills, and the required skills for the career, determine the skills the user already has and the skills they need to develop.

User Skills: {{#each userSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Required Skills: {{#each requiredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Output the skills the user already has (skillsYouHave) and the skills they need to develop (skillsToDevelop) as arrays of strings.
`,
});

const skillGapAnalysisFlow = ai.defineFlow(
  {
    name: 'skillGapAnalysisFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview AI flow to generate a recommended learning path for a given career.
 *
 * - generateRecommendedLearningPath - Function to generate the learning path.
 * - RecommendedLearningPathInput - Input type for the function.
 * - RecommendedLearningPathOutput - Output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendedLearningPathInputSchema = z.object({
  careerTitle: z.string().describe('The title of the career.'),
  academicBackground: z.string().describe('The academic background of the student.'),
  interests: z.string().describe('The interests of the student.'),
  skills: z.string().describe('The skills of the student.'),
});
export type RecommendedLearningPathInput = z.infer<typeof RecommendedLearningPathInputSchema>;

const RecommendedLearningPathOutputSchema = z.object({
  learningPath: z.array(
    z.object({
      step: z.number().describe('The step number in the learning path.'),
      action: z.string().describe('The actionable step to take.'),
    })
  ).describe('A list of actionable steps to learn the required skills.'),
});
export type RecommendedLearningPathOutput = z.infer<typeof RecommendedLearningPathOutputSchema>;

export async function generateRecommendedLearningPath(
  input: RecommendedLearningPathInput
): Promise<RecommendedLearningPathOutput> {
  return recommendedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendedLearningPathPrompt',
  input: {schema: RecommendedLearningPathInputSchema},
  output: {schema: RecommendedLearningPathOutputSchema},
  prompt: `You are an expert career counselor for students in India. Based on the student's profile and the target career, generate a clear and actionable learning path, including specific resources like online courses and projects.

  Student Profile:
  - Academic Background: {{{academicBackground}}}
  - Interests: {{{interests}}}
  - Skills: {{{skills}}}

  Target Career: {{{careerTitle}}}

  Provide the output in a strict JSON format as an array of objects. Each object must have the following keys:
  - \"step\": number (The step number in the learning path)
  - \"action\": string (An actionable step with specific resources/links to learn the required skills. For example: \"Complete the 'Google Data Analytics' Professional Certificate on Coursera.\")`,
});

const recommendedLearningPathFlow = ai.defineFlow(
  {
    name: 'recommendedLearningPathFlow',
    inputSchema: RecommendedLearningPathInputSchema,
    outputSchema: RecommendedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

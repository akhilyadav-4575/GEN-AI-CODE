'use server';

/**
 * @fileOverview AI agent that generates personalized career paths for students.
 *
 * - generateCareerPaths - A function that generates personalized career paths.
 * - GenerateCareerPathsInput - The input type for the generateCareerPaths function.
 * - GenerateCareerPathsOutput - The return type for the generateCareerPaths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCareerPathsInputSchema = z.object({
  academics: z
    .string()
    .describe(
      'The academic qualifications of the student, including subjects and grades.'
    ),
  interests: z
    .string()
    .describe('The interests and hobbies of the student.'),
  skills: z
    .string()
    .describe('The self-assessed skills of the student.'),
});
export type GenerateCareerPathsInput = z.infer<typeof GenerateCareerPathsInputSchema>;

const CareerPathSchema = z.object({
  careerTitle: z.string().describe('The title of the career.'),
  careerDescription: z.string().describe('A brief description of the career.'),
  matchScore: z.number().describe('A percentage score (0-100) indicating how good a fit this is.'),
  skillGap: z.object({
    has: z.array(z.string()).describe('Skills the student already has.'),
    needs: z.array(z.string()).describe('Skills the student needs to develop.'),
  }).describe('Analysis of skills the student has and needs.'),
  learningPath: z.array(z.object({
    step: z.number().describe('The step number in the learning path.'),
    action: z.string().describe('A specific action to take in the learning path.'),
  })).describe('A list of actionable steps for learning.'),
});

const GenerateCareerPathsOutputSchema = z.array(CareerPathSchema);
export type GenerateCareerPathsOutput = z.infer<typeof GenerateCareerPathsOutputSchema>;

export async function generateCareerPaths(input: GenerateCareerPathsInput): Promise<GenerateCareerPathsOutput> {
  return generateCareerPathsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCareerPathsPrompt',
  input: {schema: GenerateCareerPathsInputSchema},
  output: {schema: GenerateCareerPathsOutputSchema},
  prompt: `You are an expert career counselor for students in India. Based on the following student profile, generate 3 diverse and personalized career path recommendations.

**Student Profile:**
- Academics: {{{academics}}}
- Interests: {{{interests}}}
- Self-Assessed Skills: {{{skills}}}

For each recommendation, provide the output in a strict JSON format as an array of objects. Each object must have the following keys:
- "careerTitle": string (e.g., "Data Scientist")
- "careerDescription": string (A brief, inspiring description of the role)
- "matchScore": number (A percentage score from 0-100 indicating how good a fit this is)
- "skillGap": { "has": ["Skill1", "Skill2"], "needs": ["Skill3", "Skill4"] }
- "learningPath": [
    {"step": 1, "action": "Action description"},
    {"step": 2, "action": "Action description"}
]

Analyze the profile considering the current Indian job market. Provide actionable and specific learning resources where possible.
`,
});

const generateCareerPathsFlow = ai.defineFlow(
  {
    name: 'generateCareerPathsFlow',
    inputSchema: GenerateCareerPathsInputSchema,
    outputSchema: GenerateCareerPathsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

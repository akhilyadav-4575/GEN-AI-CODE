import { type GenerateCareerPathsOutput } from '@/ai/flows/generate-career-paths';

export interface UserProfile {
  qualification: string;
  stream: string;
  degree: string;
  subjects: string;
  interests: string[];
  skills: Record<string, 'Beginner' | 'Intermediate' | 'Advanced' | ''>;
}

export type CareerPath = GenerateCareerPathsOutput[0];

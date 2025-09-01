"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/hooks/useAppContext";
import { useToast } from "@/hooks/use-toast";
import { generateCareerPaths } from "@/ai/flows/generate-career-paths";
import type { UserProfile, CareerPath } from "@/lib/types";
import { WandSparkles, Loader2 } from "lucide-react";
import { CareerCard } from "./CareerCard";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";

function formatProfileForAI(profile: UserProfile) {
  let academics = `Highest Qualification: ${profile.qualification}`;
  if (profile.stream) academics += `, Stream: ${profile.stream}`;
  if (profile.degree) academics += `, Degree: ${profile.degree}`;
  academics += `, Key Subjects & Performance: ${profile.subjects}`;

  const interests = profile.interests.join(", ");

  const skills = Object.entries(profile.skills)
    .filter(([, level]) => level)
    .map(([skill, level]) => `${skill}: ${level}`)
    .join(", ");

  return { academics, interests, skills };
}

function LoadingSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
        </div>
    )
}

export function Recommendations() {
  const { profile } = useAppContext();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<CareerPath[] | null>(null);

  const handleGenerate = async () => {
    if (!profile) {
      toast({
        variant: "destructive",
        title: "Profile not found",
        description: "Please complete your profile first.",
      });
      return;
    }
    setIsLoading(true);
    setResults(null);
    try {
      const formattedProfile = formatProfileForAI(profile);
      const recommendations = await generateCareerPaths(formattedProfile);
      setResults(recommendations);
    } catch (error) {
      console.error("Error generating career paths:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to generate career paths. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      {isLoading ? (
         <div className="text-center p-8 space-y-4">
             <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
             <h3 className="text-xl font-semibold">Our AI is analyzing your profile...</h3>
             <p className="text-muted-foreground">This may take a moment. We're forging your personalized career map!</p>
             <LoadingSkeleton />
         </div>
      ) : results ? (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Your Recommended Career Paths</h2>
          {results.map((career) => (
            <CareerCard key={career.careerTitle} career={career} />
          ))}
        </div>
      ) : (
        <div className="text-center p-8 border-2 border-dashed rounded-lg">
          <Image src="https://picsum.photos/400/300" alt="Future path" width={400} height={300} data-ai-hint="career path" className="mx-auto rounded-lg mb-6" />
          <h3 className="text-xl font-semibold">
            We're ready to build your personalized career map.
          </h3>
          <p className="text-muted-foreground mt-2 mb-6">
            Let's get started!
          </p>
          <Button onClick={handleGenerate} size="lg" className="bg-accent hover:bg-accent/80">
            <WandSparkles className="mr-2 h-5 w-5" />
            Generate My Career Path
          </Button>
        </div>
      )}
    </div>
  );
}

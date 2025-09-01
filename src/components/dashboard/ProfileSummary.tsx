"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppContext } from "@/hooks/useAppContext";
import { FilePenLine } from "lucide-react";
import { useRouter } from "next/navigation";

export function ProfileSummary() {
  const { profile } = useAppContext();
  const router = useRouter();

  if (!profile) return null;

  const { qualification, stream, degree, subjects, interests, skills } = profile;
  
  const getAcademicString = () => {
    if (qualification === "Class 12th") return `${qualification}, ${stream}`;
    if (qualification === "Graduate") return `${degree}`;
    return qualification;
  }

  const userSkills = Object.entries(skills).filter(([, level]) => level);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>My Profile</CardTitle>
                <CardDescription>Your information at a glance.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={() => router.push('/onboarding')}>
                <FilePenLine className="h-4 w-4" />
                <span className="sr-only">Edit Profile</span>
            </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold text-sm mb-2">Academics</h4>
          <p className="text-sm text-muted-foreground">{getAcademicString()}</p>
          <p className="text-sm text-muted-foreground">{subjects}</p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-2">Interests</h4>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <Badge key={interest} variant="secondary">{interest}</Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-2">Skills</h4>
           <div className="flex flex-wrap gap-2">
            {userSkills.length > 0 ? userSkills.map(([skill, level]) => (
              <Badge key={skill} variant="outline">{skill}: {level}</Badge>
            )) : <p className="text-sm text-muted-foreground">No skills rated yet.</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

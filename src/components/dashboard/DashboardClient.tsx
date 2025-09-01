"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/hooks/useAppContext";
import { ProfileSummary } from "./ProfileSummary";
import { Recommendations } from "./Recommendations";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export function DashboardClient() {
  const { profile } = useAppContext();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!profile) {
      toast({
        title: "Welcome!",
        description: "Let's start by creating your profile.",
      })
      router.push('/onboarding');
    }
  }, [profile, router, toast]);

  if (!profile) {
    return (
        <div className="container py-8 grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
                <Skeleton className="h-96 w-full" />
            </div>
            <div className="md:col-span-2">
                <Skeleton className="h-16 w-full" />
                 <Skeleton className="h-96 w-full mt-4" />
            </div>
        </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
        <aside className="md:col-span-1 lg:col-span-1">
          <ProfileSummary />
        </aside>
        <div className="md:col-span-2 lg:col-span-3">
          <Tabs defaultValue="recommendations" className="w-full">
            <TabsList>
              <TabsTrigger value="recommendations">My Recommendations</TabsTrigger>
              <TabsTrigger value="explore" disabled>Explore Careers</TabsTrigger>
            </TabsList>
            <TabsContent value="recommendations" className="mt-6">
              <Recommendations />
            </TabsContent>
            <TabsContent value="explore">
                <p className="text-muted-foreground p-8 text-center">This feature is coming soon!</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

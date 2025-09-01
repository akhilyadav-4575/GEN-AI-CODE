"use client";

import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { useAppContext } from "@/hooks/useAppContext";
import { useRouter } from "next/navigation";

export default function Home() {
  const { setAuthDialogOpen, user } = useAppContext();
  const router = useRouter();

  const handleGetStarted = () => {
    if (user) {
      router.push("/dashboard");
    } else {
      setAuthDialogOpen(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="relative h-[calc(100vh-3.5rem)] flex items-center justify-center">
          <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(hsl(var(--muted))_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-6 text-center">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary">
                  FutureForge AI
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Navigate Your Future. Personalized Career Guidance for Indian Students.
                </p>
              </div>
              <div className="space-y-2">
                <p className="mx-auto max-w-[600px] text-muted-foreground">
                  Tired of confusing career choices and generic advice? Let our AI analyze your unique profile to forge a clear, actionable path to your dream career.
                </p>
              </div>
              <Button size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground" onClick={handleGetStarted}>
                Find Your Path
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

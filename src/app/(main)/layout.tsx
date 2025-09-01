"use client";

import { Header } from "@/components/layout/Header";
import { useAppContext } from "@/hooks/useAppContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function MainAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, setAuthDialogOpen } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      // To prevent a flash of the login screen, we can redirect and also trigger the dialog
      // for a better UX on the homepage.
      router.push('/');
      setAuthDialogOpen(true);
    }
  }, [user, router, setAuthDialogOpen]);

  if (user === null) {
    return (
       <div className="flex flex-col min-h-screen">
        <Header />
        <div className="container flex-1 py-8">
            <div className="space-y-4">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
    </div>
  );
}

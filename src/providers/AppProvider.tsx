"use client";

import type { UserProfile } from "@/lib/types";
import { useRouter } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";
import { createContext, useState, useEffect } from "react";

interface AppContextType {
  user: { name: string } | null;
  login: (name: string) => void;
  logout: () => void;
  profile: UserProfile | null;
  saveProfile: (data: UserProfile) => void;
  authDialogOpen: boolean;
  setAuthDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedUser = localStorage.getItem('futureforge_user');
      const storedProfile = localStorage.getItem('futureforge_profile');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      if (storedProfile) {
        setProfile(JSON.parse(storedProfile));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
    }
  }, []);
  
  const login = (name: string) => {
    const newUser = { name };
    setUser(newUser);
    localStorage.setItem('futureforge_user', JSON.stringify(newUser));
    setAuthDialogOpen(false);
    router.push("/onboarding");
  };

  const logout = () => {
    setUser(null);
    setProfile(null);
    localStorage.removeItem('futureforge_user');
    localStorage.removeItem('futureforge_profile');
    router.push("/");
  };

  const saveProfile = (data: UserProfile) => {
    setProfile(data);
    localStorage.setItem('futureforge_profile', JSON.stringify(data));
    router.push("/dashboard");
  };

  if (!isMounted) {
    return null; // or a splash screen
  }

  return (
    <AppContext.Provider
      value={{ user, login, logout, profile, saveProfile, authDialogOpen, setAuthDialogOpen }}
    >
      {children}
    </AppContext.Provider>
  );
}

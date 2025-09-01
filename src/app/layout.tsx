import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/providers/AppProvider';
import { Toaster } from '@/components/ui/toaster';
import { AuthDialog } from '@/components/auth/AuthDialog';

export const metadata: Metadata = {
  title: 'FutureForge AI: Your AI Career Advisor',
  description: 'Navigate Your Future. Personalized Career Guidance for Indian Students.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AppProvider>
          {children}
          <AuthDialog />
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}

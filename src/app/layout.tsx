
"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import PageLoader from '@/components/PageLoader';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleStart = () => setIsLoading(true);
    const handleComplete = () => setIsLoading(false);
    
    // This is a simplified way to track navigation events in Next.js App Router
    // A more robust solution might involve listening to router events if available
    // or using a layout effect to track pathname changes.
    
    // For this implementation, we'll use a timeout to simulate loading on navigation.
    if (pathname !== '/') {
        handleStart();
        const timer = setTimeout(() => {
            handleComplete();
        }, 300);
        return () => clearTimeout(timer);
    } else {
        handleComplete();
    }
    
  }, [pathname]);

  useEffect(() => {
    const handleContextmenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextmenu);
    return function cleanup() {
      document.removeEventListener("contextmenu", handleContextmenu);
    };
  }, []);

  const showLoader = isLoading && pathname !== '/';

  return (
    <html lang="en">
      <head>
        <title>GamerBlitz</title>
        <meta name="description" content="Your one-stop shop for game top-ups" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased disable-select" suppressHydrationWarning={true}>
        {showLoader && <PageLoader />}
        {children}
        <Toaster />
      </body>
    </html>
  );
}

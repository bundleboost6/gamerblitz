
"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import PageLoader from '@/components/PageLoader';
import { usePageLoader } from '@/hooks/use-page-loader';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isLoading, setLoading } = usePageLoader();
  const pathname = usePathname();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    if (pathname === '/' && isInitialLoad) {
      setLoading(false);
      setIsInitialLoad(false);
      return;
    }
    
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [pathname, setLoading, isInitialLoad]);


  return (
    <html lang="en">
      <head>
        <title>GameBlitz</title>
        <meta name="description" content="Your one-stop shop for game top-ups" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {isLoading && <PageLoader />}
        {children}
        <Toaster />
      </body>
    </html>
  );
}

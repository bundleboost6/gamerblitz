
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
        <title>BGMI UC Top Up | Cheap BGMI UC Recharge in India - GamerBlitz</title>
        <meta name="description" content="Get the cheapest BGMI UC top-up and recharge in India. Instant delivery, secure payments, and 24/7 support for Battlegrounds Mobile India. Top up your BGMI UC now!" />
        <meta name="keywords" content="BGMI UC, BGMI UC top up, BGMI recharge, cheap BGMI UC, BGMI UC India, Battlegrounds Mobile India UC" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://gamerblitz.store/" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
        
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17477928558"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-17477928558');
            `,
          }}
        />
      </head>
      <body className="font-body antialiased disable-select" suppressHydrationWarning={true}>
        {showLoader && <PageLoader />}
        {children}
        <Toaster />
      </body>
    </html>
  );
}

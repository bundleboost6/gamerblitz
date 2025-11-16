
"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  useEffect(() => {
    const handleContextmenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextmenu);
    return function cleanup() {
      document.removeEventListener("contextmenu", handleContextmenu);
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <title>BGMI UC Top Up | Cheap BGMI UC Recharge in India - GamerBlitz</title>
        <meta name="description" content="Get the cheapest BGMI UC top-up and recharge in India. Instant delivery, secure payments, and 24/7 support for Battlegrounds Mobile India. Top up your BGMI UC now!" />
        <meta name="keywords" content="BGMI UC, BGMI UC top up, BGMI recharge, cheap BGMI UC, BGMI UC India, Battlegrounds Mobile India UC" />
        <meta name="robots" content="index, follow" />
        <link rel="icon" href="https://cdn6.aptoide.com/imgs/7/2/6/72611e980e7ecda20351623bbb018f49_icon.jpg" />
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
        {children}
        <Toaster />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

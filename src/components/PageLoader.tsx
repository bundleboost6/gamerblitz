
"use client";

import { Loader2 } from 'lucide-react';

const GBLogo = () => (
    <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
        <span className="font-bold text-3xl tracking-tighter">GB</span>
    </div>
)

const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-background/20 backdrop-blur-sm flex items-center justify-center z-[9999] transition-opacity duration-300 animate-in fade-in-0">
       <div className="animate-pulse">
        <GBLogo />
      </div>
    </div>
  );
};

export default PageLoader;

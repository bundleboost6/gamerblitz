
"use client";

import { Loader2 } from 'lucide-react';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-background/20 backdrop-blur-sm flex items-center justify-center z-[9999] transition-opacity duration-300 animate-in fade-in-0">
       <div className="relative h-16 w-16">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
            <div className="absolute inset-0 border-t-4 border-t-primary rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-headline font-light text-primary/80">gb</span>
            </div>
       </div>
    </div>
  );
};

export default PageLoader;


"use client";

import { Loader2 } from 'lucide-react';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-background/20 backdrop-blur-sm flex items-center justify-center z-[9999] transition-opacity duration-300 animate-in fade-in-0">
      <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
    </div>
  );
};

export default PageLoader;

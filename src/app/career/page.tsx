
"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function Career() {
  const router = useRouter();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-background text-foreground font-body">
        <div className="max-w-4xl mx-auto">
          <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
                <Button variant="default" size="icon" onClick={() => router.back()} className="h-8 w-8 rounded-full bg-primary hover:bg-primary/90">
                    <ChevronLeft className="h-5 w-5 text-black" />
                </Button>
                <h1 className="text-lg font-bold text-center flex-1 font-headline">Careers</h1>
                <div className="w-8"></div>
            </header>
          <div className="p-4 sm:p-6 space-y-4 text-sm text-muted-foreground">
              <p>We are always looking for talented individuals to join our team. If you are passionate about gaming and technology, we would love to hear from you.</p>
              <p>Please send your resume and a cover letter to <a href="mailto:careers@gamerzblitz.vercel.app" className="text-primary hover:underline">careers@gamerzblitz.vercel.app</a>. We are currently looking for roles in marketing, customer support, and software development.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

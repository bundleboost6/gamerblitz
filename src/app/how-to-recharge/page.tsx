
"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function HowToRecharge() {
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
                <h1 className="text-lg font-bold text-center flex-1 font-headline">How to Recharge</h1>
                <div className="w-8"></div>
            </header>
          <div className="p-4 sm:p-6 space-y-4 text-sm text-muted-foreground">
              <h2 className="text-base font-bold text-foreground font-headline pt-2">Follow these simple steps to top-up your game account:</h2>
              <ol className="list-decimal list-inside space-y-2 pl-4">
                  <li>Select the desired top-up package from our homepage.</li>
                  <li>Enter your in-game Player UID accurately in the order information page.</li>
                  <li>Choose your preferred payment method and complete the transaction.</li>
                  <li>Your top-up will be credited to your game account within minutes.</li>
              </ol>
               <p>If you encounter any issues, please contact our support team for assistance.</p>
               <div className="pt-4">
                    <h3 className="font-bold text-sm text-foreground mb-2">How to find your BGMI Player ID:</h3>
                    <Image src="https://staticg.sportskeeda.com/editor/2022/09/674fb-16640965562699-1920.jpg" alt="How to find your BGMI Player ID" width={600} height={300} className="rounded-lg border shadow-sm" data-ai-hint="game tutorial screenshot" />
                </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

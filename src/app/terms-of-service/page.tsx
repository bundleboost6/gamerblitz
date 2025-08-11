
"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function TermsOfService() {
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
                <h1 className="text-lg font-bold text-center flex-1 font-headline">Terms of Service</h1>
                <div className="w-8"></div>
            </header>
          <div className="p-4 sm:p-6 space-y-4 text-sm text-muted-foreground">
              <p>Welcome to GamerBlitz. These terms and conditions outline the rules and regulations for the use of GamerBlitz's Website.</p>
              
              <h2 className="text-base font-bold text-foreground font-headline pt-2">1. Introduction</h2>
              <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use GamerBlitz if you do not agree to take all of the terms and conditions stated on this page.</p>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">2. Intellectual Property Rights</h2>
              <p>Other than the content you own, under these Terms, GamerBlitz and/or its licensors own all the intellectual property rights and materials contained in this Website. You are granted limited license only for purposes of viewing the material contained on this Website.</p>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">3. Restrictions</h2>
              <p>You are specifically restricted from all of the following:</p>
              <ul className="list-disc list-inside space-y-1 pl-4">
                  <li>publishing any Website material in any other media;</li>
                  <li>selling, sublicensing and/or otherwise commercializing any Website material;</li>
                  <li>publicly performing and/or showing any Website material;</li>
                  <li>using this Website in any way that is or may be damaging to this Website;</li>
                  <li>using this Website contrary to applicable laws and regulations, or in any way may cause harm to the Website, or to any person or business entity;</li>
              </ul>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">4. Your Content</h2>
              <p>In these Website Standard Terms and Conditions, “Your Content” shall mean any audio, video text, images or other material you choose to display on this Website. By displaying Your Content, you grant GamerBlitz a non-exclusive, worldwide irrevocable, sub licensable license to use, reproduce, adapt, publish, translate and distribute it in any and all media.</p>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">5. No warranties</h2>
              <p>This Website is provided “as is,” with all faults, and GamerBlitz express no representations or warranties, of any kind related to this Website or the materials contained on this Website.</p>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">6. Governing Law & Jurisdiction</h2>
              <p>These Terms will be governed by and interpreted in accordance with the laws of the State, and you submit to the non-exclusive jurisdiction of the state and federal courts located in for the resolution of any disputes.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

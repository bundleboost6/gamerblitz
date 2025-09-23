
"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function RefundPolicy() {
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
                <h1 className="text-lg font-bold text-center flex-1 font-headline">Refund Policy</h1>
                <div className="w-8"></div>
            </header>
          <div className="p-4 sm:p-6 space-y-4 text-sm text-muted-foreground">
              <p>Thank you for shopping at GamerBlitz. We appreciate the fact that you like to buy the stuff we build. We also want to make sure you have a rewarding experience while you’re exploring, evaluating, and purchasing our products.</p>
              
              <h2 className="text-base font-bold text-foreground font-headline pt-2">1. General Policy</h2>
              <p>All sales are final. We do not offer refunds or exchanges for any products or services purchased through GamerBlitz once the order is completed and the product is sent.</p>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">2. Exceptions</h2>
              <p>In the rare event of a technical error resulting in a failed transaction or if the top-up was not credited to your account due to a fault on our end, we will investigate the matter. If the error is confirmed, we will process the top-up manually to your game account. A refund will only be considered if we are unable to deliver the product.</p>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">3. Incorrect Information</h2>
              <p>We are not responsible for any loss or damage resulting from incorrect information provided by you (e.g., wrong Player ID). Please double-check all information before confirming your purchase. No refunds will be issued for purchases made with incorrect details.</p>

              <h2 className="text-base font-bold text-foreground font-headline pt-2">4. Contact Us</h2>
              <p>If you have any questions about our Refund Policy, please contact us at <a href="mailto:support@gamerzblitz.vercel.app" className="text-primary hover:underline">support@gamerzblitz.vercel.app</a>. We will be happy to assist you and clarify any concerns you may have.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

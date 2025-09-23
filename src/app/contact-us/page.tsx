
"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function ContactUs() {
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
                <h1 className="text-lg font-bold text-center flex-1 font-headline">Contact Us</h1>
                <div className="w-8"></div>
            </header>
          <div className="p-4 sm:p-6 space-y-4 text-sm text-muted-foreground">
              <p>If you have any questions, need assistance, or want to provide feedback, please do not hesitate to contact our support team. We are available 24/7 to help you with any issues you may have.</p>
              <p>You can reach us via email at <a href="mailto:support@gamerzblitz.vercel.app" className="text-primary hover:underline">support@gamerzblitz.vercel.app</a> or through our live chat feature on the website.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';


export default function FAQ() {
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
                <h1 className="text-lg font-bold text-center flex-1 font-headline">FAQ</h1>
                <div className="w-8"></div>
            </header>
          <div className="p-4 sm:p-6 text-sm">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="font-bold text-base text-left">How long does it take to receive my top-up?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Most top-ups are processed instantly within a few minutes of a successful payment. You will receive a confirmation once the transaction is complete.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="font-bold text-base text-left">What payment methods do you accept?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    We accept a variety of payment methods, including UPI, QR code payments, credit/debit cards, and net banking.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="font-bold text-base text-left">Is it safe to top-up on GameBlitz?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Yes, your security is our top priority. We use industry-standard encryption and secure payment gateways to protect your information.
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-4">
                  <AccordionTrigger className="font-bold text-base text-left">What should I do if I entered the wrong Player ID?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Please double-check your Player ID before completing the payment. We are not responsible for top-ups sent to an incorrect ID. If you need help, please contact our support team immediately.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

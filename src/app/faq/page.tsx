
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


export default function FAQ() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-background text-foreground pt-14 font-body">
        <div className="max-w-4xl mx-auto">
          <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
              <Link href="/" className="flex items-center gap-2 text-primary hover:underline">
                  <ChevronLeft className="h-4 w-4" />
                  <span className="text-xs font-medium">Back</span>
              </Link>
              <h1 className="text-base font-bold text-center flex-1 font-headline">FAQ</h1>
              <div className="w-12"></div>
          </header>
          <div className="p-4 sm:p-6 text-xs">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="font-bold text-sm text-left">How long does it take to receive my top-up?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Most top-ups are processed instantly within a few minutes of a successful payment. You will receive a confirmation once the transaction is complete.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="font-bold text-sm text-left">What payment methods do you accept?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    We accept a variety of payment methods, including UPI, QR code payments, credit/debit cards, and net banking.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="font-bold text-sm text-left">Is it safe to top-up on Diamond Dash?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Yes, your security is our top priority. We use industry-standard encryption and secure payment gateways to protect your information.
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-4">
                  <AccordionTrigger className="font-bold text-sm text-left">What should I do if I entered the wrong Player UID?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Please double-check your Player UID before completing the payment. We are not responsible for top-ups sent to an incorrect UID. If you need help, please contact our support team immediately.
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

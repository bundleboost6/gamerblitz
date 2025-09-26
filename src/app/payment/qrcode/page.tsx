
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, XCircle, Download, Loader2, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

function QRCodePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const upi_link = searchParams.get('upi_link');
  const finalTotal = searchParams.get('finalTotal') || '0.00';
  
  useEffect(() => {
    if (sessionExpired) return;

    let timer: NodeJS.Timeout;
    const expiryTimeStr = sessionStorage.getItem('qrExpiryTime');
    let expiryTime = expiryTimeStr ? parseInt(expiryTimeStr, 10) : 0;

    if (!expiryTime || expiryTime < Date.now()) {
        expiryTime = Date.now() + 5 * 60 * 1000;
        sessionStorage.setItem('qrExpiryTime', expiryTime.toString());
    }

    const updateTimer = () => {
        const now = Date.now();
        const remaining = Math.round((expiryTime - now) / 1000);

        if (remaining <= 0) {
            setTimeLeft(0);
            setSessionExpired(true);
            sessionStorage.removeItem('qrExpiryTime');
            clearInterval(timer);
        } else {
            setTimeLeft(remaining);
        }
    };
    
    updateTimer(); 
    timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [sessionExpired]);

  const handleBack = () => {
      sessionStorage.removeItem('qrExpiryTime');
      router.back();
  }


  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const qrCodeUrl = upi_link ? `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(upi_link)}` : '';

  useEffect(() => {
      if(!upi_link) {
          toast({
              title: 'Error',
              description: 'Payment QR code for this product is not available.',
              variant: 'destructive',
          });
          router.back();
      }
  }, [upi_link, router, toast]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-black font-body">
      <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
          <Button variant="default" size="icon" onClick={() => setIsAlertOpen(true)} className="h-8 w-8 rounded-full bg-primary hover:bg-primary/90">
              <ChevronLeft className="h-5 w-5 text-black" />
          </Button>
          <h1 className="text-lg font-bold text-center flex-1 font-headline">Scan & Pay</h1>
          <div className="w-8"></div>
      </header>
       
      <main className="flex-1 flex flex-col items-center p-4 sm:p-6 text-center">
        {sessionExpired ? (
            <div className="m-auto flex flex-col items-center justify-center text-center text-destructive">
              <XCircle className="h-20 w-20 mb-4" />
              <h2 className="text-2xl font-bold font-headline">Payment Expired</h2>
              <p className="mt-2 text-sm text-muted-foreground">Your payment session has expired.</p>
              <Button onClick={() => router.back()} className="mt-6">
                  Try Again
              </Button>
            </div>
        ) : (
          <div className="w-full max-w-sm">
            <Card className="w-full shadow-lg overflow-hidden">
                <CardHeader className="bg-muted/30 p-4">
                    <CardTitle className="text-sm font-semibold text-center text-muted-foreground">Scan QR code to pay with any UPI app</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 bg-background">
                  <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
                     <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
                     {qrCodeUrl && (
                        <Image
                            src={qrCodeUrl}
                            alt="Payment URL QR Code"
                            width={256}
                            height={256}
                            className="rounded-lg border-4 border-primary p-1 bg-white relative z-10 animate-slow-blink"
                            data-ai-hint="qr code"
                        />
                     )}
                  </div>

                   <div className="mt-4 text-center">
                      <p className="text-sm text-muted-foreground">Total Amount</p>
                      <p className="text-4xl font-bold font-headline text-destructive">₹{finalTotal}</p>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-center gap-2 text-sm text-primary">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="font-semibold">Waiting for payment...</span>
                  </div>

                   {qrCodeUrl && (
                    <a href={qrCodeUrl} download="gamerblitz-payment-qr.png" className="mt-4 block">
                      <Button variant="outline" className="w-full">
                        <Download className="mr-2 h-4 w-4" />
                        Download QR Code
                      </Button>
                    </a>
                  )}
                </CardContent>
                <div className="bg-muted/20 p-3 text-center text-sm text-muted-foreground">
                    Expires in: <span className="font-bold text-foreground font-mono">{formatTime(timeLeft)}</span>
                </div>
                 <div className="flex items-center justify-center gap-2 p-3 text-teal-600 dark:text-teal-400 bg-background">
                      <ShieldCheck className="h-5 w-5" />
                      <span className="text-sm font-semibold">GamerBlitz Security Guarantee</span>
                  </div>
            </Card>

            <Accordion type="single" collapsible className="w-full mt-6">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm font-semibold">How to Pay?</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal list-inside space-y-2 text-xs text-left text-muted-foreground">
                    <li>Open your UPI app (like PhonePe, GPay, Paytm).</li>
                    <li>Find the option to 'Scan QR code'.</li>
                    <li>Scan the QR code shown on this screen.</li>
                    <li>Confirm the payment details and enter your UPI PIN to complete the payment.</li>
                    <li>Once payment is successful, this page will update automatically.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
             <p className="text-xs text-muted-foreground mt-8 text-center px-4">
                Payment will be confirmed automatically. Do not refresh or close this page.
            </p>
          </div>
        )}
      </main>

       <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Transaction?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this payment? This action cannot be undone and your transaction will be cancelled.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction onClick={handleBack} className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">Yes, Cancel</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}


export default function QRCodePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <QRCodePageContent />
        </Suspense>
    )
}

    

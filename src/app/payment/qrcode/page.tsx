
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, XCircle, Smartphone, ScanLine, IndianRupee } from 'lucide-react';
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

function QRCodePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const couponDiscount = parseFloat(searchParams.get('couponDiscount') || '0');
  const maxDiscount = parseFloat(searchParams.get('maxDiscount') || '0');
  const upi_link = searchParams.get('upi_link');
  
  const platformFee = 5.00;
  const total = parseFloat(price) * parseInt(quantity);
  const discountAmount = Math.min(total * (couponDiscount / 100), maxDiscount);
  const finalTotal = (total - discountAmount + platformFee).toFixed(2);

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

  const upiData = upi_link ? `${upi_link}&am=${finalTotal}` : '';
  const qrCodeUrl = upiData ? `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(upiData)}` : '';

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
                <CardHeader className="bg-primary/5 p-4">
                    <CardTitle className="text-sm font-semibold text-center text-muted-foreground">Scan QR code using any UPI app</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 bg-background">
                  <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center">
                     <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
                     {qrCodeUrl && (
                        <Image
                            src={qrCodeUrl}
                            alt="UPI QR Code"
                            width={256}
                            height={256}
                            className="rounded-lg border-4 border-primary p-1 bg-white relative z-10"
                            data-ai-hint="qr code"
                        />
                     )}
                  </div>

                   <div className="mt-4 text-center">
                      <p className="text-sm text-muted-foreground">Total Amount</p>
                      <p className="text-4xl font-bold font-headline text-destructive">₹{finalTotal}</p>
                  </div>
                </CardContent>
                <div className="bg-primary/5 p-3 text-center text-sm font-semibold">
                    Expires in: <span className="font-bold text-primary font-mono">{formatTime(timeLeft)}</span>
                </div>
            </Card>

            <div className="my-6">
                <p className="text-sm font-semibold mb-3">How to pay</p>
                <div className="flex justify-around items-start text-xs text-muted-foreground">
                    <div className="flex flex-col items-center gap-2 text-center w-24">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-secondary text-secondary-foreground">
                            <Smartphone className="h-5 w-5"/>
                        </div>
                        <p><span className="font-bold text-foreground">1.</span> Open any UPI app</p>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center w-24">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-secondary text-secondary-foreground">
                            <ScanLine className="h-5 w-5"/>
                        </div>
                        <p><span className="font-bold text-foreground">2.</span> Scan this QR code</p>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center w-24">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-secondary text-secondary-foreground">
                             <IndianRupee className="h-5 w-5"/>
                        </div>
                        <p><span className="font-bold text-foreground">3.</span> Complete payment</p>
                    </div>
                </div>
            </div>

             <p className="text-xs text-muted-foreground mt-6 text-center px-4">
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

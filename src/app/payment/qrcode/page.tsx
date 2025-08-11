
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, XCircle, Smartphone, ScanLine, IndianRupee } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const GPayIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.17 12.32h3.66v1.95h-3.66v-1.95Z" fill="#34a853"/>
        <path d="M12 5.37c1.84 0 3.33.68 4.4 1.7l3.1-3.1C17.5.91 14.93 0 12 0 7.24 0 3.18 2.72 1.23 6.62l3.25 2.52C5.45 7.12 8.48 5.37 12 5.37Z" fill="#ea4335"/>
        <path d="M5.45 9.14C4.83 10.45 4.5 12 4.5 13.6c0 1.6.33 3.15.95 4.46l-3.25 2.52C.8 18.52 0 16.16 0 13.6s.8-4.92 2.2-7.08l3.25 2.62Z" fill="#fbbc05"/>
        <path d="M22.77 15.67c.75-1.4 1.16-3 1.16-4.67a12.87 12.87 0 0 0-.6-3.83l-3.3 2.58c.2.6.31 1.23.31 1.88s-.1 1.28-.3 1.88l3.73 2.82ZM12 18.23c-3.52 0-6.55-1.75-8.5-4.13l-3.24 2.52C2.72 21.28 6.76 24 12 24c2.93 0 5.5-1.09 7.46-2.8l-3.73-2.82c-.93.53-2.07.85-3.27.85Z" fill="#4285f4"/>
    </svg>
)

const PhonePeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.64 12.35c.42.43 2.45 2.43 2.9.86.3-1.04.14-2.22 0-3.32-.2-.93-.82-1.28-1.57-1.12C4.1 8.94 4.22 11.92 4.64 12.35Z" fill="#fff"/>
        <path d="M17.81 12.59c-.43-.43-2.45-2.43-2.9-.86-.3 1.04-.14 2.22 0 3.32.2.93.82 1.28 1.57 1.12 1.87-.37 1.75-3.35 1.33-3.58Z" fill="#fff"/>
        <path d="M12 0a12 12 0 1 0 0 24A12 12 0 0 0 12 0Zm-2.8 15.11c-.13 1.43-1.3 2.14-2.6 1.86-1.3-.28-2.2-1.48-2.08-2.9.13-1.43 1.3-2.14 2.6-1.86 1.3.28 2.2 1.48 2.08 2.9Zm5.57.25c-.14 1.43-1.3 2.14-2.6 1.86-1.3-.28-2.2-1.48-2.08-2.9.13-1.43 1.3-2.14 2.6-1.86 1.3.28 2.21 1.48 2.08 2.9ZM11.1 7.23c.96.2 1.5.83 1.63 1.6.14.8-.08 2.37-.47 3.23-.38.86-1.2 1.28-2 .93-1-.42-1.1-1.63-1.2-2.58-.1-1 .3-2.07 1-2.4.4-.18.73-.1 1.12-.22a.93.93 0 0 0-.08.44Z" fill="#6739B7"/>
    </svg>
)

const PaytmIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.94 1.76h-4.3L3.11 11.41l5.52.01-3.23 9.07 10.02-9.08h-5.5l3-7.65Z" fill="#00baf2"/>
        <path d="M15.34 1.76h-2.4l-1.62 4.14 3.7.01-1.1-4.15h1.42Z" fill="#0d2e6e"/>
        <path d="M15.34 1.76h1.4l5.53 14.1-3.23.01-2.3-5.83h-5.5l-1.62 4.14h-2.4l5.52-12.46h2.5Z" fill="#0d2e6e"/>
    </svg>
)


function QRCodePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [sessionExpired, setSessionExpired] = useState(false);

  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const couponDiscount = parseFloat(searchParams.get('couponDiscount') || '0');
  const maxDiscount = parseFloat(searchParams.get('maxDiscount') || '0');
  
  const platformFee = 5.00;
  const total = parseFloat(price) * parseInt(quantity);
  const discountAmount = Math.min(total * (couponDiscount / 100), maxDiscount);
  const finalTotal = (total - discountAmount + platformFee).toFixed(2);

  const upiId = '8085099453@hdfcbank';
  const payeeName = 'GameBlitz';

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

  const upiData = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${finalTotal}&cu=INR`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(upiData)}`;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-black font-body">
      <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
          <Button variant="ghost" size="icon" onClick={handleBack} className="h-8 w-8">
              <ChevronLeft className="h-5 w-5" />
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
              <Button onClick={handleBack} className="mt-6">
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
                     <Image
                          src={qrCodeUrl}
                          alt="UPI QR Code"
                          width={256}
                          height={256}
                          className="rounded-lg border-4 border-primary p-1 bg-white relative z-10"
                          data-ai-hint="qr code"
                      />
                  </div>

                   <div className="mt-4 text-center">
                        <p className="font-semibold text-muted-foreground">Merchant</p>
                        <p className="font-bold text-lg">{payeeName}</p>
                        <p className="text-xs text-muted-foreground font-mono bg-muted inline-block px-2 py-1 rounded-md mt-1">{upiId}</p>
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

            <div className="flex justify-center items-center gap-4">
                <GPayIcon />
                <PhonePeIcon />
                <PaytmIcon />
            </div>

             <p className="text-xs text-muted-foreground mt-6 text-center px-4">
                Payment will be confirmed automatically. Do not refresh or close this page.
            </p>
          </div>
        )}
      </main>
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

    
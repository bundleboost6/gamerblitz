
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function QRCodePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [sessionExpired, setSessionExpired] = useState(false);

  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const platformFee = 5.00;
  const totalAmount = (parseFloat(price) * parseInt(quantity) + platformFee).toFixed(2);
  const upiId = '8085099453@hdfcbank';
  const payeeName = 'GameBlitz';

  useEffect(() => {
    if (sessionExpired) return;

    const getExpiry = () => {
        const storedExpiry = localStorage.getItem('qrCodeExpiry');
        if (storedExpiry) {
            return parseInt(storedExpiry, 10);
        }
        const newExpiry = Date.now() + 5 * 60 * 1000;
        localStorage.setItem('qrCodeExpiry', newExpiry.toString());
        return newExpiry;
    };

    const expiryTime = getExpiry();

    const updateTimer = () => {
        const now = Date.now();
        const remaining = Math.round((expiryTime - now) / 1000);

        if (remaining <= 0) {
            setTimeLeft(0);
            setSessionExpired(true);
            localStorage.removeItem('qrCodeExpiry');
        } else {
            setTimeLeft(remaining);
        }
    };

    updateTimer(); // Initial call
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [router, toast, sessionExpired]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      // Modern browsers show a generic message and don't use this text.
      e.returnValue = 'Are you sure you want to leave? Your payment session will be lost.';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const upiData = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${totalAmount}&cu=INR`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(upiData)}`;

  return (
    <div className="flex flex-col min-h-screen bg-background font-body relative overflow-hidden">
       <div className="absolute inset-0 z-0 flex items-center justify-center">
        <span className="text-9xl font-extrabold text-gray-500/10 dark:text-gray-500/5 -rotate-45 select-none whitespace-nowrap font-headline">
            GameBlitz
        </span>
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <header className="flex items-center p-4 border-b border-border bg-background/80 backdrop-blur-sm z-10 h-14">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
                <ChevronLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-bold text-center flex-1 font-headline">Scan to Pay</h1>
            <div className="w-8"></div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 text-center">
          {sessionExpired ? (
              <div className="flex flex-col items-center justify-center text-center text-destructive">
                <XCircle className="h-20 w-20 mb-4" />
                <h2 className="text-2xl font-bold font-headline">Payment Failed</h2>
                <p className="mt-2 text-sm">Your payment session has expired.</p>
                <Button onClick={() => router.back()} className="mt-6">
                    Try Again
                </Button>
              </div>
          ) : (
            <>
              <Card className="w-full max-w-sm p-4 sm:p-6 shadow-lg">
                <CardContent className="p-0">
                    <p className="text-sm text-muted-foreground">Scan the QR code to complete payment</p>
                    <p className="text-3xl font-bold font-headline mt-1">₹{totalAmount}</p>

                    <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto my-4 flex items-center justify-center">
                       <Image
                            src={qrCodeUrl}
                            alt="UPI QR Code"
                            width={256}
                            height={256}
                            className="rounded-lg border-4 border-primary p-1 bg-white"
                            data-ai-hint="qr code"
                        />
                    </div>

                     <div className="mt-4 text-sm text-muted-foreground">
                        Time left: <span className="font-bold text-foreground">{formatTime(timeLeft)}</span>
                    </div>
                </CardContent>
              </Card>
               <p className="text-xs text-muted-foreground mt-4 text-center px-4">
                  Payment will be confirmed automatically after transaction. Do not refresh or close this page.
              </p>
            </>
          )}
        </main>
      </div>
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

    
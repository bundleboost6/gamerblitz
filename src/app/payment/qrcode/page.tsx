
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const GBLogo = () => (
    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <span className="font-bold text-lg tracking-tighter">GB</span>
    </div>
)

function QRCodePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [copied, setCopied] = useState(false);

  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const platformFee = 5.00;
  const totalAmount = (parseFloat(price) * parseInt(quantity) + platformFee).toFixed(2);
  const upiId = '8085099453@hdfcbank';
  const payeeName = 'GameBlitz';

  useEffect(() => {
    if (timeLeft === 0) {
        toast({
            title: "Time Expired",
            description: "The payment session has expired. Please try again.",
            variant: "destructive",
        })
        router.back();
        return;
    };

    const timer = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, router, toast]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    toast({
        title: "Copied!",
        description: "UPI ID copied to clipboard."
    });
    setTimeout(() => setCopied(false), 2000);
  }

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
          <Card className="w-full max-w-sm p-6 sm:p-8 shadow-lg">
            <CardContent className="p-0">
                <p className="text-sm text-muted-foreground">Scan the QR code to complete payment</p>
                <p className="text-3xl font-bold font-headline mt-1">₹{totalAmount}</p>

                <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto my-6 flex items-center justify-center">
                   <Image
                        src={qrCodeUrl}
                        alt="UPI QR Code"
                        width={256}
                        height={256}
                        className="rounded-lg border-4 border-primary p-1 bg-white"
                        data-ai-hint="qr code"
                    />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-1 rounded-md">
                         <GBLogo />
                    </div>
                </div>

                <div>
                    <p className="text-sm text-muted-foreground">Or pay to UPI ID</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="font-semibold text-destructive">{upiId}</span>
                        <Button variant="ghost" size="icon" onClick={handleCopy} className="h-8 w-8">
                            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                </div>

                 <div className="mt-6 text-sm text-muted-foreground">
                    Time left: <span className="font-bold text-foreground">{formatTime(timeLeft)}</span>
                </div>
            </CardContent>
          </Card>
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

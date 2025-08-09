
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { ChevronLeft, User, Loader2, Gem, Gift, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

function OrderPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [uid, setUid] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [autoCoupon, setAutoCoupon] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(false);
  const [isUidVerified, setIsUidVerified] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const coupon = localStorage.getItem('coupon');
        if (coupon) {
            setAutoCoupon(coupon);
        }
    }
  }, []);
  
  const handleVerify = () => {
    if (!uid) {
        toast({
            title: "Error",
            description: "Please enter your Player ID.",
            variant: "destructive",
        })
        return;
    }
    setIsVerifying(true);
    setIsFirstTimeUser(false);
    setIsUidVerified(false);

    const timer = setTimeout(() => {
        const firstTime = Math.random() > 0.5;
        setIsFirstTimeUser(firstTime);
        setIsUidVerified(true);
        setIsVerifying(false);
        toast({
            title: "Success",
            description: "Player ID verified successfully.",
        });
    }, 1500);

    return () => clearTimeout(timer);
  }

  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const image = searchParams.get('image');

  const total = (parseFloat(price) * parseInt(quantity)).toFixed(2);

  const getTotalDiamonds = (productName: string) => {
    const parts = productName.split(' ');
    const baseDiamonds = parseInt(parts[0], 10) || 0;
    const bonusDiamonds = parseInt(parts[3], 10) || 0;
    if (!isNaN(baseDiamonds) && !isNaN(bonusDiamonds)) {
      return (baseDiamonds + bonusDiamonds).toLocaleString();
    }
    return null;
  }

  const totalDiamonds = getTotalDiamonds(name);

  const handleTopUp = () => {
    if (!uid) {
        toast({
            title: "Error",
            description: "Please enter your Player ID.",
            variant: "destructive",
        })
        return;
    }
    if (!isUidVerified) {
        toast({
            title: "Verification Needed",
            description: "Please verify your Player ID before proceeding.",
            variant: "destructive",
        });
        return;
    }
    setIsLoading(true);
    const params = new URLSearchParams(searchParams);
    params.set('uid', uid);
    if(image) params.set('image', image);
    
    if (autoCoupon === 'new-user-10-off') {
        params.set('coupon', 'new-user-10-off');
        params.set('couponDiscount', '10');
        params.set('couponName', 'New User 10% OFF Coupon');
    }

    router.push(`/payment?${params.toString()}`);
  }
  
  const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleTopUp();
  }
  
  const handleUidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setUid(e.target.value);
      setIsUidVerified(false);
      setIsFirstTimeUser(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10 h-14">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
            <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 font-headline">Order Information</h1>
        <div className="w-8"></div> {/* Spacer */}
      </header>

      <main className="p-4 sm:p-6 space-y-6 max-w-2xl mx-auto pb-28">
        <div className="p-4 border rounded-lg bg-card shadow-sm">
            <div className='flex items-center gap-4'>
                 {image && <Image src={image} alt={name} width={64} height={64} className="rounded-md object-cover border" data-ai-hint="diamond pack" />}
                <div>
                    <h2 className="font-bold text-base font-headline">{name}</h2>
                    <div className="flex justify-between items-center mt-2 text-sm text-muted-foreground">
                         {totalDiamonds && (
                           <div className="flex items-center gap-1.5">
                                <Gem className="h-4 w-4 text-blue-400"/>
                                <span>{totalDiamonds} total diamonds</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
             <div className="flex justify-between items-center mt-4 pt-4 border-t">
                <span className="text-sm text-muted-foreground">Quantity: {quantity}</span>
                <div className='text-right'>
                  <span className="text-sm font-medium">Total</span>
                  <p className="font-bold text-red-600 text-lg font-headline">₹{total}</p>
                </div>
            </div>
        </div>

        <form onSubmit={handleFormSubmit}>
          <label htmlFor="uid" className="text-sm font-medium text-destructive">Enter Player ID</label>
          <div className="flex items-center gap-2 mt-1">
            <div className="relative flex-grow">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="uid" 
                  name="uid"
                  placeholder="Please enter your Player ID" 
                  className="border-primary focus:ring-primary text-sm pl-10"
                  value={uid}
                  onChange={handleUidChange}
                  required
                />
            </div>
            <Button type="button" onClick={handleVerify} disabled={isVerifying || !uid} className="w-28">
                {isVerifying ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : isUidVerified ? (
                    <>
                        <CheckCircle2 className="h-4 w-4 mr-2"/>
                        Verified
                    </>
                ) : (
                    "Verify"
                )}
            </Button>
          </div>
          {isUidVerified && isFirstTimeUser && (
              <div className="mt-2 text-xs text-green-700 bg-green-100 dark:bg-green-900/20 dark:text-green-400 p-2 rounded-md flex items-center gap-2">
                <Gift className="h-4 w-4 flex-shrink-0" />
                <span>Congratulations! As a first-time user, you get double diamonds on this order!</span>
              </div>
          )}
          {isUidVerified && !isFirstTimeUser && (
              <p className="mt-2 text-xs text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 p-2 rounded-md">Profile verified. Welcome back!</p>
          )}

        </form>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t p-2 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div>
                 <p className="text-base sm:text-lg font-bold text-destructive font-headline">₹{total}</p>
            </div>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-10 px-6 sm:h-11 sm:px-8" onClick={handleTopUp} disabled={isLoading || isVerifying}>
                {(isLoading) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Top-up Now
            </Button>
        </div>
      </div>

    </div>
  );
}


export default function OrderPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OrderPageContent />
        </Suspense>
    )
}

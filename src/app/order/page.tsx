
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { ChevronLeft, User, Loader2, Gift, CheckCircle2, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { getProductById, type Product } from '@/lib/products';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


function OrderPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [uid, setUid] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(false);
  const [isUidVerified, setIsUidVerified] = useState(false);
  const [isFetchingProduct, setIsFetchingProduct] = useState(true);
  
  const id = searchParams.get('id');
  const quantity = parseInt(searchParams.get('quantity') || '1');

  useEffect(() => {
    if (!id) {
        toast({ title: "Error", description: "No product selected.", variant: "destructive" });
        router.push('/');
        return;
    }

    const fetchedProduct = getProductById(parseInt(id));

    if (!fetchedProduct) {
        toast({ title: "Error", description: "Could not find the selected product.", variant: "destructive" });
        router.push('/');
    } else {
        setProduct(fetchedProduct);
    }
    setIsFetchingProduct(false);
  }, [id, router, toast]);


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
        const firstTime = true; 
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
  
  const total = product ? (product.price * quantity).toFixed(2) : '0.00';

  const getProductDetail = (productName: string | undefined) => {
    if (!productName) return null;
    const lowerCaseName = productName.toLowerCase();
    if (lowerCaseName.includes('royale pass')) {
      return "Includes Elite Pass rewards";
    }
    if (lowerCaseName.includes('elite pass plus')) {
      return "Includes Elite Pass Plus rewards";
    }

    const parts = productName.split(' ');
    const baseUC = parseInt(parts[0], 10) || 0;
    const bonusUC = parseInt(parts[2], 10) || 0;
    if (!isNaN(baseUC)) {
      return `${(baseUC + bonusUC).toLocaleString()} total UC`;
    }
    return null;
  }

  const productDetailText = getProductDetail(product?.name);

  const handleTopUp = () => {
    if (!uid) {
        toast({ title: "Error", description: "Please enter your Player ID.", variant: "destructive" });
        return;
    }
    if (!isUidVerified) {
        toast({ title: "Verification Needed", description: "Please verify your Player ID before proceeding.", variant: "destructive" });
        return;
    }
     if (!product) {
        toast({ title: "Error", description: "Product data is not loaded yet.", variant: "destructive" });
        return;
    }
    setIsLoading(true);
    const params = new URLSearchParams();
    params.set('id', product.id.toString());
    params.set('uid', uid);
    params.set('quantity', quantity.toString());
    
    router.push(`/payment?${params.toString()}`);
  }
  
  const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleTopUp();
  }
  
  const handleUidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setUid(e.target.value);
      if (isUidVerified) {
        setIsUidVerified(false);
      }
      setIsFirstTimeUser(false);
  }

  if (isFetchingProduct) {
       return (
        <div className="min-h-screen bg-background text-foreground font-body">
            <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
                <Button variant="default" size="icon" onClick={() => router.push('/')} className="h-8 w-8 rounded-full bg-primary hover:bg-primary/90">
                    <ChevronLeft className="h-5 w-5 text-black" />
                </Button>
                <h1 className="text-lg font-bold text-center flex-1 font-headline">Order Information</h1>
                <div className="w-8"></div> 
            </header>
            <main className="p-4 sm:p-6 space-y-6 max-w-2xl mx-auto pb-28">
                <div className="p-4 border rounded-lg bg-card shadow-sm space-y-4">
                    <div className='flex items-center gap-4'>
                        <Skeleton className="w-16 h-16 rounded-md" />
                        <div className="space-y-2">
                            <Skeleton className="h-6 w-48" />
                            <Skeleton className="h-5 w-32" />
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t">
                        <Skeleton className="h-5 w-20" />
                        <div className='text-right space-y-1'>
                            <Skeleton className="h-4 w-12 ml-auto" />
                            <Skeleton className="h-7 w-24" />
                        </div>
                    </div>
                </div>
                 <Skeleton className="h-10 w-full" />
                 <Skeleton className="h-32 w-full" />
            </main>
        </div>
       )
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
        <Button variant="default" size="icon" onClick={() => router.push('/')} className="h-8 w-8 rounded-full bg-primary hover:bg-primary/90">
            <ChevronLeft className="h-5 w-5 text-black" />
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 font-headline">Order Information</h1>
        <div className="w-8"></div> 
      </header>

      <main className="p-4 sm:p-6 space-y-6 max-w-2xl mx-auto pb-28">
        <div className="p-4 border rounded-lg bg-card shadow-sm">
            <div className='flex items-center gap-4'>
                 {product?.image && <Image src={product.image} alt={`${product.name} product image`} width={64} height={64} className={`rounded-md object-${product.objectFit || 'cover'} border`} data-ai-hint="diamond pack" />}
                <div>
                    <h2 className="font-bold text-base font-headline">{product?.name}</h2>
                    {productDetailText && (
                        <div className="mt-2">
                           <div className="flex items-center gap-1.5 text-base font-bold text-destructive font-headline">
                                <span>{productDetailText}</span>
                            </div>
                        </div>
                    )}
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
          <label htmlFor="uid" className="text-sm font-medium text-destructive">Enter Player ID *</label>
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
                <span>Congratulations! As a first-time user, you get a bonus on this order!</span>
              </div>
          )}
          
        </form>
        <div className="text-xs text-muted-foreground space-y-2 mt-4 p-3 bg-card rounded-lg border">
            <h4 className="font-bold text-sm text-foreground mb-2 flex items-center gap-2">
                <Info className="h-4 w-4" />
                Additional Information
            </h4>
            <p>1. Please make sure you enter the correct Player ID. We are not responsible for any issues arising from incorrect ID.</p>
            <p>2. This service is only available for the India server.</p>
            <p>3. After successful payment, the top-up will be credited to your account. You can log in to the game to check.</p>
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-primary hover:underline">
                  How to find my Player ID?
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>How to find your BGMI Player ID</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Follow these steps to find your Player ID in the game:</p>
                  <Image src="https://staticg.sportskeeda.com/editor/2022/09/674fb-16640965562699-1920.jpg" alt="How to find your BGMI Player ID" width={600} height={300} className="rounded-lg border shadow-sm" data-ai-hint="game tutorial screenshot" />
                  <ol className="list-decimal list-inside space-y-2 pl-4 text-sm text-muted-foreground">
                    <li>Open BGMI on your device.</li>
                    <li>Go to your profile section.</li>
                    <li>Your Player ID is displayed near your profile name.</li>
                  </ol>
                </div>
              </DialogContent>
            </Dialog>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t p-2 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div>
                 <p className="text-base sm:text-lg font-bold text-destructive font-headline">₹{total}</p>
            </div>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-10 px-6 sm:h-11 sm:px-8" onClick={handleTopUp} disabled={isLoading || isVerifying || isFetchingProduct}>
                {(isLoading || isFetchingProduct) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Top-up Now
            </Button>
        </div>
      </div>

    </div>
  );
}


export default function OrderPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
            <OrderPageContent />
        </Suspense>
    )
}

    

    
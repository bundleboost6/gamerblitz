
"use client";

import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function OrderPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [uid, setUid] = useState('');

  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const image = searchParams.get('image');

  const total = (parseFloat(price) * parseInt(quantity)).toFixed(2);

  const handleTopUp = () => {
    if (!uid) {
        toast({
            title: "Error",
            description: "Please enter your Player UID.",
            variant: "destructive",
        })
        return;
    }
    const params = new URLSearchParams(searchParams);
    params.set('uid', uid);
    if(image) params.set('image', image);
    router.push(`/payment?${params.toString()}`);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10">
        <Link href="/" className="flex items-center gap-2">
          <ChevronLeft className="h-6 w-6" />
        </Link>
        <h1 className="text-xl font-bold text-center flex-1">Order Information</h1>
      </header>

      <main className="p-6 space-y-6">
        <div className="p-4 border rounded-lg">
          <h2 className="font-bold text-lg">{name}</h2>
          <div className="flex justify-between items-center mt-2">
            <span>Quantity: {quantity}</span>
            <span className="font-bold text-primary">₹{total}</span>
          </div>
        </div>

        <div>
          <label htmlFor="uid" className="text-sm font-medium text-muted-foreground">*UID</label>
          <Input 
            id="uid" 
            placeholder="Please fill in the game UID" 
            className="mt-1 border-primary focus:ring-primary"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            />
          <p className="mt-2 text-sm text-yellow-600 bg-yellow-100 p-2 rounded-md">Profile will be verified at Top-up Now</p>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6" onClick={handleTopUp}>
          Top-up Now
        </Button>
      </main>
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

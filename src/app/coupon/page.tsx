
"use client";

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Check, ChevronLeft } from 'lucide-react';
import Image from 'next/image';

const CouponCard = ({ selected, onSelect, coupon }: { selected: boolean, onSelect: () => void, coupon: any }) => {
    return (
        <Card 
            className={`relative border rounded-lg overflow-hidden cursor-pointer ${selected ? 'border-primary ring-2 ring-primary bg-primary/5' : 'border-border'}`}
            onClick={onSelect}
        >
            <div className="flex">
                <div className="p-3 sm:p-4 flex-1">
                    <h3 className="font-bold text-orange-500">{coupon.title} <span className="text-xs text-muted-foreground font-normal">(Up to ₹{coupon.maxDiscount.toFixed(2)})</span></h3>
                    <p className="text-xs text-muted-foreground mt-1">Valid for orders over ₹{coupon.minOrder.toFixed(2)}</p>
                    <p className="text-sm font-bold mt-3 text-foreground">{coupon.name}</p>
                    <hr className="my-2 border-dashed" />
                    <p className="text-xs text-muted-foreground">Expires in {coupon.expiresIn} days</p>
                </div>
                <div className="relative w-24 bg-yellow-100/50 flex items-center justify-center overflow-hidden">
                     <Image src={coupon.image} alt={coupon.name} width={80} height={80} className="object-contain" data-ai-hint="gift box discount" />
                </div>
            </div>
             {selected && (
                <div className="absolute top-1.5 right-1.5 bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center">
                    <Check className="h-3.5 w-3.5" />
                </div>
            )}
        </Card>
    )
}

const coupons = [
    {
        id: 'new-user-10-off',
        title: '10% OFF',
        maxDiscount: 100.00,
        minOrder: 50.00,
        name: 'New User 10% OFF Coupon',
        expiresIn: 9,
        discountValue: 10.00, // Fixed discount for simplicity
        image: 'https://bricktanks.co.uk/cdn/shop/articles/10-discount-code-up-running-again-791248_1296x.jpg?v=1594940971'
    }
]

function CouponPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [redeemCode, setRedeemCode] = useState('');
  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(searchParams.get('coupon') || null);

  const handleConfirm = () => {
    const params = new URLSearchParams(searchParams.toString());
    const selectedCoupon = coupons.find(c => c.id === selectedCouponId);

    if (selectedCoupon) {
      params.set('coupon', selectedCoupon.id);
      params.set('couponDiscount', selectedCoupon.discountValue.toString());
      params.set('couponName', selectedCoupon.name);
    } else {
        params.delete('coupon');
        params.delete('couponDiscount');
        params.delete('couponName');
    }
    router.push(`/payment?${params.toString()}`);
  };

  const handleSelectCoupon = (couponId: string) => {
    setSelectedCouponId(prevId => prevId === couponId ? null : couponId);
  }

  const discountAmount = coupons.find(c => c.id === selectedCouponId)?.discountValue || 0;

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10 h-14">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
            <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 font-headline">Coupon</h1>
        <div className="w-8"></div>
      </header>

      <main className="p-4 sm:p-6 space-y-4 pb-28 max-w-2xl mx-auto">
        <Tabs defaultValue="valid" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="valid">Valid ({coupons.length})</TabsTrigger>
            <TabsTrigger value="invalid" disabled>Invalid (0)</TabsTrigger>
          </TabsList>
          <TabsContent value="valid" className="mt-4 space-y-4">
            <div className="flex gap-2">
                <Input 
                    placeholder="Please enter the redeem code."
                    value={redeemCode}
                    onChange={(e) => setRedeemCode(e.target.value)}
                    className="text-sm"
                />
                <Button>Redeem</Button>
            </div>
            
            {coupons.map(coupon => (
                 <CouponCard 
                    key={coupon.id}
                    coupon={coupon}
                    selected={selectedCouponId === coupon.id}
                    onSelect={() => handleSelectCoupon(coupon.id)}
                 />
            ))}

          </TabsContent>
        </Tabs>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-2.5 sm:p-4 z-50">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
            <div>
                <span className="text-sm">Discount Amount</span>
                <p className="font-bold text-lg text-orange-500">₹{discountAmount.toFixed(2)}</p>
            </div>
            <Button onClick={handleConfirm} className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base px-8 py-5">
                Confirm
            </Button>
        </div>
      </div>
    </div>
  );
}


export default function CouponPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CouponPageContent />
        </Suspense>
    )
}

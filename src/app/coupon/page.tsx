
"use client";

import { Suspense, useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Check, ChevronLeft, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
            </div>
             {selected && (
                <div className="absolute top-1.5 right-1.5 bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center">
                    <Check className="h-3.5 w-3.5" />
                </div>
            )}
        </Card>
    )
}

const InvalidCouponCard = ({ coupon }: { coupon: any }) => {
    return (
        <Card className="relative border rounded-lg overflow-hidden bg-muted/30 opacity-60 cursor-not-allowed">
            <div className="flex">
                <div className="p-3 sm:p-4 flex-1">
                    <h3 className="font-bold text-muted-foreground">{coupon.title}</h3>
                    <p className="text-sm font-bold mt-3 text-muted-foreground">{coupon.name}</p>
                    <hr className="my-2 border-dashed" />
                    <p className="text-xs text-destructive font-semibold">{coupon.reason}</p>
                </div>
            </div>
        </Card>
    )
}

const allCoupons = [
    {
        id: 'new-user-10-off',
        title: '10% OFF',
        maxDiscount: 100.00,
        minOrder: 50.00,
        name: 'New User 10% OFF Coupon',
        expiresIn: 9,
        discountPercentage: 10,
    },
    {
        id: '15-off-over-800',
        title: '15% OFF',
        maxDiscount: 200.00,
        minOrder: 800.00,
        name: '15% OFF for orders over ₹800',
        expiresIn: 15,
        discountPercentage: 15,
    }
]

const permanentlyInvalidCoupons = [
    {
        id: 'credit-card-offer',
        title: '15% OFF',
        name: 'Credit Card Exclusive Offer',
        reason: 'Expired'
    },
    {
        id: 'bitcoin-deal',
        title: '₹200 OFF',
        name: 'Bitcoin Payment Offer',
        reason: 'Unavailable'
    },
    {
        id: 'phonepe-wallet',
        title: '5% Cashback',
        name: 'PhonePe Wallet Cashback',
        reason: 'Expired'
    },
    {
        id: 'airtel-jio-wallet',
        title: '₹50 OFF',
        name: 'Airtel & Jio Wallet Offer',
        reason: 'Unavailable'
    },
    {
        id: 'international-promo',
        title: '20% OFF',
        name: 'International User Promo',
        reason: 'Region-locked'
    }
]


function CouponPageContent() {
  const router = useRouter();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [redeemCode, setRedeemCode] = useState('');
  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(null);
  const [isRedeeming, setIsRedeeming] = useState(false);

  const price = parseFloat(searchParams.get('price') || '0');
  const quantity = parseInt(searchParams.get('quantity') || '1');
  const total = price * quantity;

  const { validCoupons, invalidForThisOrderCoupons } = useMemo(() => {
    const valid: typeof allCoupons = [];
    const invalid: (typeof allCoupons[0] & { reason: string })[] = [];
    allCoupons.forEach(c => {
        if (total >= c.minOrder) {
            valid.push(c);
        } else {
            invalid.push({ ...c, reason: `Valid for orders over ₹${c.minOrder.toFixed(2)}` });
        }
    });
    return { validCoupons: valid, invalidForThisOrderCoupons: invalid };
  }, [total]);

  const allInvalidCoupons = useMemo(() => {
      return [...invalidForThisOrderCoupons, ...permanentlyInvalidCoupons];
  }, [invalidForThisOrderCoupons]);

  useEffect(() => {
    const couponFromUrl = searchParams.get('coupon');
    if (couponFromUrl) {
      const isValid = validCoupons.some(c => c.id === couponFromUrl);
      if (isValid) {
          setSelectedCouponId(couponFromUrl);
      }
    } else {
        const defaultCoupon = validCoupons.find(c => c.id === 'new-user-10-off') || (validCoupons.length > 0 ? validCoupons[0] : null);
        if (defaultCoupon) {
            setSelectedCouponId(defaultCoupon.id);
        }
    }
  }, [searchParams, validCoupons]);
  
  const handleConfirm = () => {
    const params = new URLSearchParams(searchParams.toString());
    const selectedCoupon = allCoupons.find(c => c.id === selectedCouponId);

    if (selectedCoupon) {
      params.set('coupon', selectedCoupon.id);
      params.set('couponDiscount', selectedCoupon.discountPercentage.toString());
      params.set('couponName', selectedCoupon.name);
      params.set('maxDiscount', selectedCoupon.maxDiscount.toString());
    } else {
        params.delete('coupon');
        params.delete('couponDiscount');
        params.delete('couponName');
        params.delete('maxDiscount');
    }
    router.replace(`/payment?${params.toString()}`);
  };

  const handleSelectCoupon = (couponId: string) => {
    setSelectedCouponId(prevId => prevId === couponId ? null : couponId);
  }

  const handleRedeem = () => {
      if (!redeemCode) {
          toast({
              title: "Error",
              description: "Please enter a redeem code.",
              variant: "destructive"
          });
          return;
      }
      setIsRedeeming(true);
      setTimeout(() => {
          toast({
              title: "Invalid Code",
              description: "The redeem code you entered is invalid.",
              variant: "destructive"
          });
          setIsRedeeming(false);
      }, 1500);
  }
  
  const handleRedeemSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleRedeem();
  }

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
            <TabsTrigger value="valid">Valid ({validCoupons.length})</TabsTrigger>
            <TabsTrigger value="invalid">Invalid ({allInvalidCoupons.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="valid" className="mt-4 space-y-4">
            <form onSubmit={handleRedeemSubmit} className="flex gap-2">
                <Input 
                    placeholder="Please enter the redeem code."
                    value={redeemCode}
                    onChange={(e) => setRedeemCode(e.target.value)}
                    className="text-sm"
                />
                <Button type="submit" disabled={isRedeeming}>
                    {isRedeeming && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Redeem
                </Button>
            </form>
            
            {validCoupons.length > 0 ? (
                validCoupons.map(coupon => (
                     <CouponCard 
                        key={coupon.id}
                        coupon={coupon}
                        selected={selectedCouponId === coupon.id}
                        onSelect={() => handleSelectCoupon(coupon.id)}
                     />
                ))
            ) : (
                <div className="text-center text-muted-foreground py-10">
                    No valid coupons available for this order amount.
                </div>
            )}

          </TabsContent>
          <TabsContent value="invalid" className="mt-4 space-y-4">
            {allInvalidCoupons.map(coupon => (
                <InvalidCouponCard key={coupon.id} coupon={coupon} />
            ))}
          </TabsContent>
        </Tabs>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-2.5 sm:p-4 z-50">
        <div className="max-w-2xl mx-auto">
            <Button onClick={handleConfirm} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-10 px-6 sm:h-11 sm:px-8">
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


"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { X, HelpCircle } from 'lucide-react';

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  
  const orderId = searchParams.get('id');

  const backUrl = orderId ? `/?selectedProduct=${orderId}` : '/';

  const priceFloat = parseFloat(price);
  const quantityInt = parseInt(quantity);
  const total = (priceFloat * quantityInt);
  const coupon = total > 500 ? 50 : 0;
  // This is a sample calculation, you might want to adjust it to your needs
  const paymentFee = (total - coupon) * 0.035 + 0.15;
  const finalAmount = total - coupon + paymentFee;

  return (
    <div className="min-h-screen bg-background text-foreground pb-28">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10">
        <Link href={backUrl} className="flex items-center gap-2">
          <X className="h-6 w-6" />
        </Link>
        <h1 className="text-xl font-bold text-center flex-1">Price Details</h1>
      </header>

      <main className="p-6">
        <div className="space-y-6">
          {/* Product */}
          <div className="flex justify-between items-center text-lg">
            <div>
              <p className="text-muted-foreground">Product</p>
              <p className="font-semibold">{name}</p>
            </div>
            <span className="text-muted-foreground">x{quantity}</span>
          </div>
          <hr className="border-border" />

          {/* Price Breakdown */}
          <div className="space-y-4 text-lg">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Price</span>
              <span className="font-semibold">₹{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Coupon</span>
              <span className="font-semibold text-red-500">-₹{coupon.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Payment Fee (3.5%+₹0.15)</span>
                <HelpCircle className="h-4 w-4 text-muted-foreground" />
              </div>
              <span className="font-semibold">+₹{paymentFee.toFixed(2)}</span>
            </div>
          </div>
          <hr className="border-border" />
          
          {/* Total */}
          <div className="flex justify-between items-center">
            <span className="font-bold text-xl">Total Amount</span>
            <span className="text-primary font-bold text-2xl">₹{finalAmount.toFixed(2)}</span>
          </div>
        </div>
      </main>

       {/* Sticky Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg p-4 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div>
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="text-xl font-bold text-primary">₹{finalAmount.toFixed(2)}</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg">
                    Pay Now
                </Button>
            </div>
        </div>
    </div>
  );
}


export default function PaymentPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PaymentPageContent />
        </Suspense>
    )
}

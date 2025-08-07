
"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ChevronLeft, Minus, Plus, Pencil } from 'lucide-react';
import Image from 'next/image';

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const uid = searchParams.get('uid') || '';

  const priceFloat = parseFloat(price);
  const quantityInt = parseInt(quantity);
  const total = (priceFloat * quantityInt);
  const coupon = total > 500 ? 50 : 0;
  const paymentFee = (total - coupon) * 0.025;
  const finalAmount = total - coupon + paymentFee;

  const orderPageUrl = `/order?${searchParams.toString()}`;

  return (
    <div className="min-h-screen bg-background text-foreground pb-28">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10">
        <Link href={orderPageUrl} className="flex items-center gap-2">
          <ChevronLeft className="h-6 w-6" />
        </Link>
        <h1 className="text-xl font-bold text-center flex-1">Payment</h1>
      </header>

      <main className="p-4 space-y-4">
        {/* Product Details */}
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image src="https://placehold.co/80x80.png" alt={name} width={80} height={80} className="rounded-lg" data-ai-hint="game character" />
              <div>
                <h2 className="font-bold text-lg">{name}</h2>
                <div className="flex items-center gap-2">
                    <p className="text-muted-foreground">UID: {uid}</p>
                    <Link href={orderPageUrl}>
                        <Pencil className="h-4 w-4 text-primary cursor-pointer"/>
                    </Link>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" disabled><Minus/></Button>
                <span className="font-bold text-lg w-10 text-center">{quantity}</span>
                <Button variant="outline" size="icon" disabled><Plus/></Button>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border border-primary rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Image src="https://placehold.co/80x30.png" data-ai-hint="upi logo" alt="UPI Logo" width={80} height={30} />
                    <span className="font-semibold">UPI</span>
                </div>
                <div className="w-5 h-5 rounded-full bg-primary border-2 border-background ring-2 ring-primary"/>
            </div>
          </CardContent>
        </Card>

        {/* Payment Details */}
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Payment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Price</span>
                    <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Coupon</span>
                    <span className="text-red-500">-₹{coupon.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Fee (2.5%)</span>
                    <span>+₹{paymentFee.toFixed(2)}</span>
                </div>
                <hr className="my-2 border-border"/>
                <div className="flex justify-between font-bold text-lg">
                    <span>Total Amount</span>
                    <span className="text-primary">₹{finalAmount.toFixed(2)}</span>
                </div>
            </CardContent>
        </Card>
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

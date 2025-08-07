
"use client";

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Pencil, IndianRupee } from 'lucide-react';

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const uid = searchParams.get('uid') || 'N/A';
  const id = searchParams.get('id');

  const total = (parseFloat(price) * parseInt(quantity)).toFixed(2);

  const handleEditUid = () => {
    const params = new URLSearchParams();
    if (id) params.set('id', id);
    params.set('name', name);
    params.set('price', price);
    params.set('quantity', quantity);
    router.push(`/order?${params.toString()}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-foreground">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10">
        <h1 className="text-xl font-bold text-center flex-1">Payment</h1>
      </header>

      <main className="p-4 space-y-6 pb-28">
        <Card>
          <CardHeader>
            <CardTitle>Player Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Avatar>
                        <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="player avatar" />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-bold">Player UID</p>
                        <p className="text-muted-foreground">{uid}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={handleEditUid}>
                    <Pencil className="h-5 w-5" />
                </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50 border-yellow-200">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-white rounded-md border">
                            <IndianRupee className="h-6 w-6 text-yellow-500" />
                        </div>
                        <div>
                            <p className="font-bold">UPI</p>
                            <p className="text-sm text-muted-foreground">Pay with any UPI app</p>
                        </div>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-primary border-4 border-background ring-2 ring-primary"></div>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex justify-between">
                    <span>{name} x{quantity}</span>
                    <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Convenience Fee</span>
                    <span>₹5.00</span>
                </div>
            </CardContent>
        </Card>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div>
                <p className="text-lg font-bold">Total: ₹{(parseFloat(total) + 5.00).toFixed(2)}</p>
            </div>
            <Button className="bg-primary text-primary-foreground px-8 py-6 text-lg">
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

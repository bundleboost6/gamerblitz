
"use client";

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Pencil, IndianRupee, ChevronRight, X, ChevronLeft, QrCode } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


function PaymentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const uid = searchParams.get('uid') || 'N/A';
  const id = searchParams.get('id');
  const image = searchParams.get('image');

  const total = (parseFloat(price) * parseInt(quantity));
  const platformFee = 5.00;
  const couponDiscount = 0.00;
  const finalTotal = (total + platformFee - couponDiscount);


  const handleEditUid = () => {
    const params = new URLSearchParams();
    if (id) params.set('id', id);
    params.set('name', name);
    params.set('price', price);
    params.set('quantity', quantity);
    if(image) params.set('image', image);
    router.push(`/order?${params.toString()}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background text-foreground font-body">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ChevronLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold text-center flex-1 font-headline">Payment</h1>
        <div className="w-10"></div> {/* Spacer to balance the header */}
      </header>

      <main className="p-4 space-y-6 pb-32 max-w-2xl mx-auto">
        <Card className="shadow-sm">
            <CardHeader>
                <div className="flex justify-between items-center">
                <CardTitle className="text-lg font-headline">Player Information</CardTitle>
                <Button variant="ghost" size="sm" onClick={handleEditUid} className="flex items-center gap-1 text-primary">
                    <Pencil className="h-4 w-4" /> Edit
                </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 text-base">
                <div className="flex items-center gap-4">
                    {image && <Image src={image} alt={name} width={64} height={64} className="rounded-md object-cover border" data-ai-hint="diamond pack" />}
                    <div className="grid grid-cols-2 flex-1 gap-x-4 gap-y-2">
                        <span className="text-muted-foreground">Product</span>
                        <span className="font-semibold text-right">{name}</span>
                        <span className="text-muted-foreground">Price</span>
                        <span className="font-semibold text-right">₹{parseFloat(price).toFixed(2)}</span>
                    </div>
                </div>
                <div className="flex justify-between items-center border-t pt-4 mt-4">
                    <span className="text-muted-foreground">Player UID</span>
                    <span className="font-semibold">{uid}</span>
                </div>
            </CardContent>
        </Card>

        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="text-lg font-headline">Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="upi" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="upi" className="text-sm">
                            <IndianRupee className="mr-2 h-4 w-4"/> UPI
                        </TabsTrigger>
                        <TabsTrigger value="qrcode" className="text-sm">
                            <QrCode className="mr-2 h-4 w-4"/> QR Code
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="upi">
                       <div className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-50/10 border-yellow-200 dark:border-yellow-900/50 mt-4">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-white rounded-md border">
                                    <IndianRupee className="h-6 w-6 text-yellow-500" />
                                </div>
                                <div>
                                    <p className="font-bold text-base">UPI</p>
                                    <p className="text-sm text-muted-foreground">Pay with any UPI app</p>
                                </div>
                            </div>
                            <div className="w-5 h-5 rounded-full bg-primary border-4 border-background ring-2 ring-primary"></div>
                        </div>
                    </TabsContent>
                    <TabsContent value="qrcode">
                        <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-gray-100 dark:bg-gray-800 mt-4">
                            <Image src="https://placehold.co/200x200.png" alt="QR Code" width={160} height={160} data-ai-hint="qr code" className="rounded-md"/>
                            <p className="mt-4 text-sm text-muted-foreground">Scan the QR code to pay</p>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>

        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="text-lg font-headline">Price Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Price</span>
                    <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                     <span className="text-muted-foreground">Coupon</span>
                    <span className="text-red-500">-₹{couponDiscount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                     <span className="text-muted-foreground">Platform Fee</span>
                    <span>+₹{platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-3 mt-3">
                    <span>Total Amount</span>
                    <span className="text-red-600">₹{finalTotal.toFixed(2)}</span>
                </div>
            </CardContent>
        </Card>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-3 sm:p-4 z-50">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div>
                     <div className="flex items-center gap-1">
                        <p className="text-muted-foreground text-base">Total</p>
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="link" className="p-0 h-auto text-primary text-base">Details <ChevronRight className="h-4 w-4" /></Button>
                            </SheetTrigger>
                            <SheetContent side="bottom" className="rounded-t-lg max-w-2xl mx-auto font-body">
                                <SheetHeader className="text-left">
                                    <SheetTitle>
                                        <div className="flex justify-between items-center text-lg">
                                            Price Details
                                            <SheetClose>
                                                <X className="h-5 w-5" />
                                            </SheetClose>
                                        </div>
                                    </SheetTitle>
                                </SheetHeader>
                                <div className="mt-4 space-y-4 text-base">
                                    <div className="flex justify-between items-center border-b pb-4">
                                        <div>
                                            <p className="text-muted-foreground">Product</p>
                                            <p className="font-semibold">{name}</p>
                                        </div>
                                        <p>x{quantity}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-muted-foreground">Price</p>
                                        <p>₹{total.toFixed(2)}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                         <p className="text-muted-foreground">Coupon</p>
                                        <p className="text-red-500">-₹{couponDiscount.toFixed(2)}</p>
                                    </div>
                                    <div className="flex justify-between items-center border-b pb-4">
                                         <p className="text-muted-foreground">Platform Fee</p>
                                        <p>+₹{platformFee.toFixed(2)}</p>
                                    </div>
                                    <div className="flex justify-between items-center font-bold text-lg">
                                        <p>Total Amount</p>
                                        <p className="text-red-600">₹{finalTotal.toFixed(2)}</p>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                    <p className="text-2xl font-bold text-red-600">₹{finalTotal.toFixed(2)}</p>
                </div>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-bold">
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

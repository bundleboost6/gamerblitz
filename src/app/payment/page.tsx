
"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { IndianRupee, ChevronRight, X, ChevronLeft, QrCode, Tag, Edit, Save, ShieldCheck, Loader2, Check, CreditCard } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const DiamondIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 4.5L17 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [uid, setUid] = useState(searchParams.get('uid') || '');
  const [isPaying, setIsPaying] = useState(false);

  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const id = searchParams.get('id');
  const image = searchParams.get('image');
  const couponId = searchParams.get('coupon');
  const couponName = searchParams.get('couponName');
  const couponDiscountPercentage = parseFloat(searchParams.get('couponDiscount') || '0');
  const maxDiscount = parseFloat(searchParams.get('maxDiscount') || '0');

  const total = (parseFloat(price) * parseInt(quantity));
  const platformFee = 5.00;
  
  const discountAmount = Math.min(total * (couponDiscountPercentage / 100), maxDiscount) ;
  
  const finalTotal = (total - discountAmount + platformFee);
  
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
  
  const handleBackToOrder = () => {
    const params = new URLSearchParams();
    if (id) params.set('id', id);
    params.set('name', name);
    params.set('price', price);
    params.set('quantity', quantity);
    if (image) params.set('image', image);
    // Use replace to not add to history
    router.replace(`/order?${params.toString()}`);
  }

  const handlePayNow = () => {
    if (!uid) {
        toast({
            title: "Error",
            description: "Please enter your Player ID.",
            variant: "destructive",
        })
        return;
    }
    setIsPaying(true);

    if (paymentMethod === 'upi') {
        const upiId = '8085099453@hdfcbank';
        const payeeName = 'GameBlitz';
        const transactionNote = `Top-up for ${name}`;
        
        const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${finalTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
        
        window.location.href = upiUrl;

        // Give user time to switch to UPI app
        setTimeout(() => {
            setIsPaying(false);
            toast({
                title: "Payment Initiated",
                description: "Please complete the payment in your UPI app.",
            });
        }, 3000);

    } else if (paymentMethod === 'qrcode') {
        const params = new URLSearchParams(searchParams.toString());
        router.replace(`/payment/qrcode?${params.toString()}`);
    } else {
        // Fallback for other methods
        setTimeout(() => {
            toast({
                title: "Payment Processing",
                description: "Your payment is being processed.",
            });
            setIsPaying(false);
        }, 2000);
    }
  }

  const handleCouponClick = () => {
      const params = new URLSearchParams(searchParams.toString());
      router.push(`/coupon?${params.toString()}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background text-foreground font-body">
      <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
        <Button variant="ghost" size="icon" onClick={handleBackToOrder} className="h-8 w-8 hover:bg-accent hover:text-accent-foreground">
            <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 font-headline">Payment</h1>
        <div className="w-8"></div> 
      </header>

      <main className="p-4 sm:p-6 space-y-4 pb-28 max-w-2xl mx-auto">
        <Card className="shadow-sm">
            <CardContent className="p-4">
                <div className="flex items-center gap-4">
                    {image && <Image src={image} alt={name} width={64} height={64} className="rounded-md object-cover border" />}
                    <div className="flex-1">
                        <h2 className="font-bold text-base font-headline">{name}</h2>
                         {totalDiamonds && (
                            <div className="flex items-center gap-1.5 text-sm font-bold text-destructive font-headline mt-1">
                                <span>{totalDiamonds} total diamonds</span>
                            </div>
                        )}
                        <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-muted-foreground">Quantity: {quantity}</span>
                            <span className="font-semibold text-sm font-headline">₹{parseFloat(price).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <Card className="shadow-sm">
            <CardHeader className="p-4">
                <CardTitle className="text-base font-headline">Player Information</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-sm">
                 <div className="border-t pt-3">
                    <div className="flex justify-between items-center h-8">
                        <Label htmlFor="uid" className="text-muted-foreground flex-shrink-0">Player ID</Label>
                        <div className="flex items-center gap-2">
                             <div className="flex items-center gap-2">
                                {uid ? (
                                    <>
                                        <span className="font-normal font-headline text-muted-foreground" style={{fontWeight: 400}}>{uid}</span>
                                        <ShieldCheck className="h-4 w-4 text-green-500" />
                                    </>
                                ) : (
                                    <span className="text-muted-foreground">Not set</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="shadow-sm">
            <div onClick={handleCouponClick} className="cursor-pointer hover:bg-accent/50">
                <CardContent className="p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Tag className="h-6 w-6 text-muted-foreground" />
                        <div>
                            {couponId ? (
                                <>
                                    <p className="font-bold text-sm">{couponName || `${couponDiscountPercentage}% OFF`}</p>
                                    <p className="text-xs text-muted-foreground">Maximum Deduction ₹{maxDiscount.toFixed(2)}</p>
                                </>
                            ) : (
                                 <p className="font-semibold text-sm">Coupon</p>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {couponId ? (
                            <span className="font-semibold text-sm text-orange-500">-₹{discountAmount.toFixed(2)}</span>
                        ): (
                            <span className="text-xs text-muted-foreground">Apply coupon</span>
                        )}
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                </CardContent>
            </div>
        </Card>


        <Card className="shadow-sm">
            <CardHeader className="p-4">
                <CardTitle className="text-base font-headline">Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <RadioGroup defaultValue="upi" value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                    <Label htmlFor="upi" className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors hover:border-primary/50 ${paymentMethod === 'upi' ? 'border-primary ring-1 ring-primary' : ''}`}>
                         <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-white rounded-md border flex items-center justify-center w-8 h-8">
                                <span className="text-xs font-bold text-black">UPI</span>
                            </div>
                            <div>
                                <p className="font-bold text-sm">UPI</p>
                                <p className="text-xs text-muted-foreground">Pay with any UPI app</p>
                            </div>
                        </div>
                        <RadioGroupItem value="upi" id="upi" />
                    </Label>
                     <Label htmlFor="qrcode" className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors hover:border-primary/50 ${paymentMethod === 'qrcode' ? 'border-primary ring-1 ring-primary' : ''}`}>
                         <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-white rounded-md border flex items-center justify-center w-8 h-8">
                                <QrCode className="h-5 w-5 text-gray-800" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">QR Code</p>
                                <p className="text-xs text-muted-foreground">Scan and pay</p>
                            </div>
                        </div>
                        <RadioGroupItem value="qrcode" id="qrcode" />
                    </Label>
                    <Label htmlFor="card" className="flex items-center justify-between p-3 border rounded-lg cursor-not-allowed opacity-50">
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-white rounded-md border flex items-center justify-center w-8 h-8">
                                <CreditCard className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-muted-foreground">Credit & Debit Card</p>
                                <p className="text-xs text-muted-foreground">Not available in India</p>
                            </div>
                        </div>
                        <RadioGroupItem value="card" id="card" disabled />
                    </Label>
                </RadioGroup>
            </CardContent>
        </Card>

        <Card className="shadow-sm">
            <CardHeader className="p-4">
                <CardTitle className="text-base font-headline">Price Details</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-headline">₹{total.toFixed(2)}</span>
                </div>
                 {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600">
                        <span className="text-muted-foreground">Discount</span>
                        <span className="font-headline">-₹{discountAmount.toFixed(2)}</span>
                    </div>
                )}
                <div className="flex justify-between">
                     <span className="text-muted-foreground">Platform Fee</span>
                    <span className="font-headline">+₹{platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                    <span>Total Amount</span>
                    <span className="text-red-600 font-headline">₹{finalTotal.toFixed(2)}</span>
                </div>
            </CardContent>
        </Card>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t p-2 z-50">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
            <div className="flex items-baseline gap-2">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="link" className="p-0 h-auto text-muted-foreground text-sm hover:underline">Details <ChevronRight className="h-3.5 w-3.5" /></Button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="rounded-t-lg max-w-2xl mx-auto font-body p-4">
                        <SheetHeader className="text-left">
                            <SheetTitle>
                                <div className="flex justify-between items-center text-base">
                                    Price Details
                                </div>
                            </SheetTitle>
                        </SheetHeader>
                        <div className="mt-4 space-y-3 text-sm">
                            <div className="flex justify-between items-center border-b pb-3">
                                <div>
                                    <p className="text-muted-foreground">Product</p>
                                    <p className="font-semibold">{name}</p>
                                </div>
                                <p>x{quantity}</p>
                            </div>
                            <div className="flex justify-between items-center">
                                <p className="text-muted-foreground">Price</p>
                                <p className="font-headline">₹{total.toFixed(2)}</p>
                            </div>
                             {discountAmount > 0 && (
                                <div className="flex justify-between items-center text-green-600">
                                    <p className="text-muted-foreground">Discount</p>
                                    <p className="font-headline">-₹{discountAmount.toFixed(2)}</p>
                                </div>
                            )}
                            <div className="flex justify-between items-center border-b pb-3">
                                 <p className="text-muted-foreground">Platform Fee</p>
                                <p className="font-headline">+₹{platformFee.toFixed(2)}</p>
                            </div>
                            <div className="flex justify-between items-center font-bold text-base">
                                <p>Total Amount</p>
                                <p className="text-red-600 font-headline">₹{finalTotal.toFixed(2)}</p>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
                 <p className="text-base sm:text-lg font-bold text-destructive font-headline">₹{finalTotal.toFixed(2)}</p>
            </div>
            <Button onClick={handlePayNow} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-10 px-6 sm:h-11 sm:px-8" disabled={isPaying}>
                {isPaying && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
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

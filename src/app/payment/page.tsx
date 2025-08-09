

"use client";

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { IndianRupee, ChevronRight, X, ChevronLeft, QrCode, Tag, Edit, Save, ShieldCheck, Loader2, Check, Gem } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';


function PaymentPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [uid, setUid] = useState(searchParams.get('uid') || '');
  const [isEditingUid, setIsEditingUid] = useState(false);
  const [tempUid, setTempUid] = useState(uid);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'verified'>('idle');
  const [isPaying, setIsPaying] = useState(false);

  const name = searchParams.get('name') || 'Product';
  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const id = searchParams.get('id');
  const image = searchParams.get('image');
  const couponName = searchParams.get('couponName');
  const couponDiscountPercentage = parseFloat(searchParams.get('couponDiscount') || '0');

  const total = (parseFloat(price) * parseInt(quantity));
  const platformFee = 5.00;
  
  // Apply coupon discount as a percentage, not a fixed amount
  const couponDiscount = total * (couponDiscountPercentage / 100);

  const finalTotal = (total + platformFee - couponDiscount);
  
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

  const handleCouponClick = () => {
    const params = new URLSearchParams(searchParams);
    if(uid) params.set('uid', uid);
    router.push(`/coupon?${params.toString()}`);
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
      // Here you would proceed with the payment logic.
      // For now, we can just show a success toast.
      setTimeout(() => {
        toast({
            title: "Payment Processing",
            description: "Your payment is being processed.",
        });
        // On success, you might redirect to a success page
        // For now, just stop loading
        setIsPaying(false);
      }, 2000);
  }

  const handleUidVerification = () => {
    if (!tempUid) {
        toast({
            title: "Error",
            description: "Player ID cannot be empty.",
            variant: "destructive"
        })
        return;
    }
    setSaveState('saving');
    setTimeout(() => {
        setSaveState('verified');
        setTimeout(() => {
            setUid(tempUid);
            setIsEditingUid(false);
            setSaveState('idle');
            const params = new URLSearchParams(searchParams.toString());
            params.set('uid', tempUid);
            router.replace(`/payment?${params.toString()}`, {scroll: false});
             toast({
                title: "Success",
                description: "Player ID has been updated.",
            });
        }, 1000);
    }, 1000);
  }

  const handleUidKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
          handleUidVerification();
      }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background text-foreground font-body">
      <header className="flex items-center p-4 border-b border-border sticky top-0 bg-background z-10 h-14">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8 hover:bg-accent hover:text-accent-foreground">
            <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 font-headline">Payment</h1>
        <div className="w-8"></div> {/* Spacer to balance the header */}
      </header>

      <main className="p-4 sm:p-6 space-y-4 pb-28 max-w-2xl mx-auto">
        <Card className="shadow-sm">
            <CardHeader className="p-4">
                <CardTitle className="text-base font-headline">Player Information</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-sm">
                 <div className="space-y-3">
                    <div className="flex items-center gap-4">
                        {image && <Image src={image} alt={name} width={48} height={48} className="rounded-md object-cover border" data-ai-hint="diamond pack" />}
                        <div className="grid grid-cols-[auto_1fr] flex-1 items-center gap-x-4 gap-y-1">
                            <span className="text-muted-foreground">Product</span>
                            <span className="font-semibold text-right">{name}</span>
                            {totalDiamonds && (
                               <>
                                 <span className="text-muted-foreground flex items-center gap-1.5"><Gem className="h-4 w-4 text-blue-400"/> Total Diamonds</span>
                                 <span className="font-semibold text-right">{totalDiamonds}</span>
                               </>
                            )}
                            <span className="text-muted-foreground">Price</span>
                            <span className="font-semibold text-right font-headline">₹{parseFloat(price).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between items-center h-8">
                        <Label htmlFor="uid" className="text-muted-foreground flex-shrink-0">Player ID</Label>
                        <div className="flex items-center gap-2">
                            {isEditingUid ? (
                                <div className="relative flex items-center gap-2">
                                <Input 
                                    id="uid"
                                    value={tempUid}
                                    onChange={(e) => setTempUid(e.target.value)}
                                    onKeyDown={handleUidKeyDown}
                                    placeholder="Please enter your Player ID"
                                    className="h-8 text-right border-x-0 border-t-0 border-b-primary rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 pr-2 bg-transparent"
                                    autoFocus
                                    disabled={saveState !== 'idle'}
                                />
                                <Button variant="ghost" size="icon" onClick={handleUidVerification} className="h-8 w-8 hover:bg-transparent" disabled={saveState !== 'idle'}>
                                     {saveState === 'idle' && <Check className="h-4 w-4 text-green-500 hover:text-green-500" />}
                                     {saveState === 'saving' && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                                     {saveState === 'verified' && <Check className="h-4 w-4 text-green-500 font-bold" strokeWidth={3} />}
                                </Button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    {uid ? (
                                        <>
                                            <span className="font-semibold font-headline bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">{uid}</span>
                                            <ShieldCheck className="h-4 w-4 text-blue-500" />
                                        </>
                                    ) : (
                                        <span className="text-muted-foreground">Not set</span>
                                    )}
                                </div>
                            )}

                            {!isEditingUid && (
                                <Button variant="ghost" size="icon" onClick={() => { setIsEditingUid(true); setTempUid(uid); }} className="h-8 w-8 hover:bg-transparent">
                                    <Edit className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="shadow-sm">
            <CardContent className="p-4">
                <button onClick={handleCouponClick} className="w-full flex justify-between items-center group">
                    <div className="flex items-center gap-3">
                        <Tag className="h-5 w-5 text-primary" />
                        <span className="text-sm font-semibold">Coupon</span>
                    </div>
                    <div className="flex items-center gap-2">
                        {couponName ? (
                            <span className="text-sm text-red-500 font-semibold">{couponName}</span>
                        ) : (
                             <span className="text-sm text-muted-foreground">Select Coupon</span>
                        )}
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                </button>
            </CardContent>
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
                                <QrCode className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">QR Code</p>
                                <p className="text-xs text-muted-foreground">Scan and pay</p>
                            </div>
                        </div>
                        <RadioGroupItem value="qrcode" id="qrcode" />
                    </Label>
                </RadioGroup>

                {paymentMethod === 'qrcode' && (
                    <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-gray-100 dark:bg-gray-800 mt-4">
                        <Image src="https://placehold.co/200x200.png" alt="QR Code" width={128} height={128} data-ai-hint="qr code" className="rounded-md"/>
                        <p className="mt-3 text-xs text-muted-foreground">Scan the QR code to pay</p>
                    </div>
                )}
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
                <div className="flex justify-between">
                     <span className="text-muted-foreground">Coupon</span>
                    <span className="text-red-500 font-headline">-₹{couponDiscount.toFixed(2)}</span>
                </div>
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
                            <div className="flex justify-between items-center">
                                 <p className="text-muted-foreground">Coupon</p>
                                <p className="text-red-500 font-headline">-₹{couponDiscount.toFixed(2)}</p>
                            </div>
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

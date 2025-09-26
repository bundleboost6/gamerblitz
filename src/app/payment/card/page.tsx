
"use client";

import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Loader2, CreditCard, User, Calendar, Lock, ShieldCheck, Info } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Link from 'next/link';

const cardSchema = z.object({
  cardNumber: z.string().regex(/^\d{16}$/, "Card number must be 16 digits."),
  cardHolder: z.string().min(2, "Card holder name is required."),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Expiry date must be in MM/YY format."),
  cvv: z.string().regex(/^\d{3,4}$/, "CVV must be 3 or 4 digits."),
});

type CardFormValues = z.infer<typeof cardSchema>;

function CardPaymentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [isPaying, setIsPaying] = useState(false);

  const price = searchParams.get('price') || '0';
  const quantity = searchParams.get('quantity') || '1';
  const platformFee = 5.00;
  const couponDiscount = parseFloat(searchParams.get('couponDiscount') || '0');
  const maxDiscount = parseFloat(searchParams.get('maxDiscount') || '0');

  const total = parseFloat(price) * parseInt(quantity);
  const discountAmount = Math.min(total * (couponDiscount / 100), maxDiscount);
  const finalTotal = (total - discountAmount + platformFee).toFixed(2);
  
  const form = useForm<CardFormValues>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      cardNumber: '',
      cardHolder: '',
      expiryDate: '',
      cvv: '',
    },
    disabled: true,
  });

  const onSubmit = (data: CardFormValues) => {
    toast({
        title: "Unavailable",
        description: "This payment method is currently not available in India.",
        variant: "destructive",
    });
  };
  
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove all non-digit characters
    if (value.length > 16) {
      value = value.slice(0, 16);
    }
    form.setValue('cardNumber', value);
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) {
      value = value.slice(0, 4);
    }
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    form.setValue('expiryDate', value);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) {
      value = value.slice(0, 4);
    }
    form.setValue('cvv', value);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background text-foreground font-body">
      <header className="flex items-center p-4 border-b border-border bg-background z-10 h-14">
        <Button variant="default" size="icon" onClick={() => router.back()} className="h-8 w-8 rounded-full bg-primary hover:bg-primary/90">
          <ChevronLeft className="h-5 w-5 text-black" />
        </Button>
        <h1 className="text-lg font-bold text-center flex-1 font-headline">Card Payment</h1>
        <div className="w-8"></div>
      </header>

      <main className="p-4 sm:p-6 max-w-md mx-auto space-y-6 pb-28">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-base font-headline">Enter Card Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 rounded-md bg-destructive/10 text-destructive text-sm font-medium flex items-center gap-2">
                <Info className="h-5 w-5" />
                Currently not available in India.
            </div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <fieldset disabled>
                    <div className="space-y-4">
                        <FormField
                        control={form.control}
                        name="cardNumber"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Card Number</FormLabel>
                            <FormControl>
                                <div className="relative">
                                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input {...field} placeholder="0000 0000 0000 0000" className="pl-10" onChange={handleCardNumberChange} />
                                </div>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="cardHolder"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Card Holder Name</FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input {...field} placeholder="John Doe" className="pl-10" />
                                </div>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <div className="flex gap-4">
                        <FormField
                            control={form.control}
                            name="expiryDate"
                            render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormLabel>Expiry Date</FormLabel>
                                <FormControl>
                                <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input {...field} placeholder="MM/YY" className="pl-10" onChange={handleExpiryDateChange} />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="cvv"
                            render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormLabel>CVV</FormLabel>
                                <FormControl>
                                <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input {...field} placeholder="123" className="pl-10" type="password" onChange={handleCvvChange} />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        </div>
                    </div>
                </fieldset>
                 <Button type="submit" className="w-full mt-6 font-bold" disabled>
                    Pay ₹{finalTotal}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <Card className="bg-transparent shadow-none border-none">
            <CardContent className="p-0 text-xs text-muted-foreground text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-green-500" />
                    <p className="font-semibold text-sm text-foreground">100% Secure Payments</p>
                </div>
                <p>
                    All transactions are secured and encrypted. By completing this purchase, you agree to our <Link href="/terms-of-service" className="underline hover:text-primary">Terms of Service</Link> and <Link href="/privacy-policy" className="underline hover:text-primary">Privacy Policy</Link>.
                </p>
            </CardContent>
        </Card>

      </main>
       <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t p-2 z-50">
            <div className="max-w-md mx-auto flex justify-between items-center">
                 <p className="text-base sm:text-lg font-bold text-destructive font-headline">Total: ₹{finalTotal}</p>
                 <Button onClick={form.handleSubmit(onSubmit)} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-10 px-6 sm:h-11 sm:px-8" disabled>
                    Pay Now
                </Button>
            </div>
      </div>
    </div>
  );
}


export default function CardPaymentPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CardPaymentPageContent />
        </Suspense>
    )
}

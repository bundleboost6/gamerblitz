
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Gem, Mail, Phone, User } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [loginId, setLoginId] = useState('');

  const handleContinue = () => {
    // In a real app, this would involve authentication logic.
    // For this prototype, we'll use localStorage.
    if (typeof window !== 'undefined') {
        const isNewUser = !localStorage.getItem('loginId');
        localStorage.setItem('loginId', loginId);
        // If it's a new user, automatically apply the coupon.
        if(isNewUser) {
            const params = new URLSearchParams();
            params.set('coupon', 'new-user-10-off');
            params.set('couponDiscount', '10'); // 10%
            params.set('couponName', 'New User 10% OFF Coupon');
            // We can't push to payment page directly, user needs to select product.
            // So we will just store a flag that coupon is applied.
            // For now, let's assume we want to redirect to a page with products.
            localStorage.setItem('hasVisited', 'true'); // To prevent coupon for every login
        }
    }
    router.push('/');
  };

  const handleGuestLogin = () => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('loginId', 'Guest');
    }
    router.push('/');
  };

  const isEmail = loginId.includes('@');

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 font-body">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-8">
            <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                <Gem className="h-8 w-8 text-primary" />
            </Link>
            <h1 className="text-2xl font-bold font-headline mt-4">Welcome to Diamond Dash</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to continue</p>
        </div>
        
        <div className="space-y-4">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {isEmail ? <Mail className="h-4 w-4 text-muted-foreground" /> : <Phone className="h-4 w-4 text-muted-foreground" />}
                </div>
                <Input
                    type="text"
                    placeholder="Enter email or phone number"
                    className="pl-10 text-sm"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                />
            </div>

            <Button className="w-full font-bold" onClick={handleContinue} disabled={!loginId}>
                Continue
            </Button>
        </div>

        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                Or
                </span>
            </div>
        </div>

        <Button variant="outline" className="w-full" onClick={handleGuestLogin}>
            <User className="mr-2 h-4 w-4" />
            Continue as Guest
        </Button>
      </div>
      <footer className="absolute bottom-4 text-xs text-muted-foreground text-center">
        By continuing, you agree to our <br />
        <Link href="/terms-of-service" className="underline hover:text-primary">Terms of Service</Link> & <Link href="/privacy-policy" className="underline hover:text-primary">Privacy Policy</Link>
      </footer>
    </div>
  );
}
